-- أسئلة الاختبارات + محاولات بتتصحح على السيرفر + ملاحظات الدرس في الحساب + ملفات الدروس.
-- آمن لو اتشغّل أكتر من مرة. آخر سطر بيرجع 1 لو كله تمام.

-- ١) أسئلة الاختبارات
create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null references public.courses(slug) on delete cascade,
  position int not null default 1,
  question text not null,
  options jsonb not null default '[]'::jsonb,
  correct_index int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists quiz_questions_course_idx on public.quiz_questions (course_slug, position);
alter table public.quiz_questions enable row level security;

create or replace function public.can_edit_course(p_slug text)
returns boolean language sql security definer set search_path = public as $f$
  select public.is_owner() or exists (
    select 1 from public.courses c where c.slug = p_slug and c.instructor_id = auth.uid());
$f$;

drop policy if exists "quiz read" on public.quiz_questions;
create policy "quiz read" on public.quiz_questions for select to authenticated using (public.can_edit_course(course_slug));
drop policy if exists "quiz write" on public.quiz_questions;
create policy "quiz write" on public.quiz_questions for all to authenticated
  using (public.can_edit_course(course_slug)) with check (public.can_edit_course(course_slug));
grant select, insert, update, delete on public.quiz_questions to authenticated;

create or replace function public.get_quiz(p_slug text)
returns jsonb language sql security definer set search_path = public as $f$
  select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'question', q.question, 'options', q.options) order by q.position, q.created_at), '[]'::jsonb)
  from public.quiz_questions q where q.course_slug = p_slug;
$f$;
grant execute on function public.get_quiz(text) to anon, authenticated;

-- ٢) محاولات الاختبار + التصحيح على السيرفر
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  score int not null,
  total int not null,
  passed boolean not null,
  created_at timestamptz not null default now()
);
alter table public.quiz_attempts enable row level security;
grant select on public.quiz_attempts to authenticated;
drop policy if exists "my attempts" on public.quiz_attempts;
create policy "my attempts" on public.quiz_attempts for select to authenticated using (user_id = auth.uid());

create or replace function public.submit_quiz(p_slug text, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $f$
declare
  uid uuid := auth.uid(); total int; right_count int; pct int; ok boolean;
begin
  if uid is null then raise exception 'login_required'; end if;
  select count(*) into total from public.quiz_questions where course_slug = p_slug;
  if total = 0 then raise exception 'no_quiz'; end if;
  select count(*) into right_count from public.quiz_questions q
  where q.course_slug = p_slug and coalesce((p_answers ->> q.id::text)::int, -1) = q.correct_index;
  pct := round(right_count * 100.0 / total);
  ok := pct >= 60;
  insert into public.quiz_attempts (user_id, course_slug, score, total, passed) values (uid, p_slug, right_count, total, ok);
  return jsonb_build_object('score', right_count, 'total', total, 'percent', pct, 'passed', ok);
end $f$;
grant execute on function public.submit_quiz(text, jsonb) to authenticated;

-- ٣) الشهادة بقت بشرطين: الدروس كاملة + محاولة ناجحة
create or replace function public.issue_certificate(p_slug text)
returns jsonb language plpgsql security definer set search_path = public as $f$
declare
  uid uuid := auth.uid(); cid uuid; ctitle text; nm text; total int; finished int; rec jsonb;
begin
  if uid is null then raise exception 'login_required'; end if;
  select id, title into cid, ctitle from public.courses where slug = p_slug;
  if cid is null then raise exception 'course_not_found'; end if;
  select count(*) into total from public.lessons where course_id = cid;
  select count(distinct lesson_position) into finished from public.lesson_progress where user_id = uid and course_slug = p_slug;
  if total = 0 or finished < total then raise exception 'not_completed'; end if;
  if not exists (select 1 from public.quiz_attempts where user_id = uid and course_slug = p_slug and passed) then
    raise exception 'quiz_required';
  end if;
  select coalesce(nullif(p.full_name, ''), 'طالب كنوز') into nm from public.profiles p where p.id = uid;
  insert into public.certificates (code, user_id, course_slug, full_name, course_title)
  values ('KZ-' || upper(substr(md5(uid::text || p_slug || clock_timestamp()::text), 1, 6)), uid, p_slug, coalesce(nm, 'طالب كنوز'), ctitle)
  on conflict (user_id, course_slug) do update set full_name = excluded.full_name, course_title = excluded.course_title
  returning to_jsonb(certificates) into rec;
  return rec;
end $f$;

-- ٤) ملاحظات الدرس في حساب الطالب
create table if not exists public.lesson_notes (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  lesson_position int not null,
  body text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_position)
);
alter table public.lesson_notes enable row level security;
grant select, insert, update, delete on public.lesson_notes to authenticated;
drop policy if exists "my notes" on public.lesson_notes;
create policy "my notes" on public.lesson_notes for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ٥) ملفات الدروس (Supabase Storage — الحد المجاني: ١ جيجا مساحة و٥٠ ميجا للملف)
insert into storage.buckets (id, name, public, file_size_limit)
values ('lesson-files', 'lesson-files', false, 52428800)
on conflict (id) do update set file_size_limit = 52428800;

create table if not exists public.lesson_files (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null references public.courses(slug) on delete cascade,
  lesson_position int not null,
  path text not null unique,
  name text not null,
  size bigint,
  created_at timestamptz not null default now()
);
alter table public.lesson_files enable row level security;
grant select on public.lesson_files to anon, authenticated;
grant insert, delete on public.lesson_files to authenticated;
drop policy if exists "files read" on public.lesson_files;
create policy "files read" on public.lesson_files for select using (true);
drop policy if exists "files write" on public.lesson_files;
create policy "files write" on public.lesson_files for all to authenticated
  using (public.can_edit_course(course_slug)) with check (public.can_edit_course(course_slug));

drop policy if exists "lesson files read" on storage.objects;
create policy "lesson files read" on storage.objects for select using (bucket_id = 'lesson-files');
drop policy if exists "lesson files write" on storage.objects;
create policy "lesson files write" on storage.objects for insert to authenticated
  with check (bucket_id = 'lesson-files' and public.can_edit_course(split_part(name, '/', 1)));
drop policy if exists "lesson files delete" on storage.objects;
create policy "lesson files delete" on storage.objects for delete to authenticated
  using (bucket_id = 'lesson-files' and public.can_edit_course(split_part(name, '/', 1)));

select case when (select count(*) from information_schema.tables where table_schema = 'public' and table_name in ('quiz_questions','quiz_attempts','lesson_notes','lesson_files'))
  + (select count(*) from pg_proc where proname in ('get_quiz','submit_quiz','can_edit_course'))
  + (select count(*) from storage.buckets where id = 'lesson-files') = 8 then 1 else 0 end as quiz_notes_files_ready;
