-- ============================================================
--  كنوز — إصلاح وتأكيد صلاحيات المعلمين
--  Supabase > SQL Editor > New query > الصق الملف كله > Run
--  آمن لو اتشغّل أكتر من مرة.
-- ============================================================

-- 1) الدالة اللي بتحمي النشر (نسخة أقوى: مبتضيّعش صاحب الكورس)
create or replace function public.courses_before_write()
returns trigger language plpgsql security definer set search_path = public as $$
declare owner_ok boolean := public.is_owner();
begin
  if tg_op = 'INSERT' then
    if owner_ok then
      if new.status is null or new.status = 'draft' then
        new.status := case when coalesce(new.published, false) then 'published' else 'draft' end;
      end if;
    else
      new.status := 'draft';
      if auth.uid() is not null then new.instructor_id := auth.uid(); end if;
      new.review_note := null;
    end if;
    if new.status = 'pending' then new.submitted_at := now(); end if;
  else
    if not owner_ok then
      new.instructor_id := old.instructor_id;
      new.review_note := old.review_note;
      if new.status is distinct from old.status and new.status not in ('draft', 'pending') then
        raise exception 'نشر الكورس من صلاحيات إدارة كنوز';
      end if;
      if new.status = 'pending' and old.status is distinct from 'pending' then
        new.submitted_at := now();
      end if;
    end if;
  end if;
  new.published := (new.status = 'published');
  return new;
end; $$;

drop trigger if exists courses_before_write on public.courses;
create trigger courses_before_write
  before insert or update on public.courses
  for each row execute function public.courses_before_write();

-- 2) الدالة اللي بتقول الحساب ده معلم
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;
revoke all on function public.is_teacher() from public;
grant execute on function public.is_teacher() to authenticated;

-- 3) سياسات الكورسات (إعادة إنشائها من الأول)
drop policy if exists "owner read all courses" on public.courses;
create policy "owner read all courses" on public.courses
  for select to authenticated using (public.is_owner());

drop policy if exists "teacher read own courses" on public.courses;
create policy "teacher read own courses" on public.courses
  for select to authenticated using (instructor_id = auth.uid());

drop policy if exists "teacher insert courses" on public.courses;
create policy "teacher insert courses" on public.courses
  for insert to authenticated
  with check (public.is_teacher() and instructor_id = auth.uid() and status in ('draft', 'pending'));

drop policy if exists "teacher update courses" on public.courses;
create policy "teacher update courses" on public.courses
  for update to authenticated
  using (instructor_id = auth.uid()) with check (instructor_id = auth.uid());

-- 4) سياسات الدروس والاشتراكات
drop policy if exists "read lessons" on public.lessons;
create policy "read lessons" on public.lessons for select using (
  exists (select 1 from public.courses c where c.id = lessons.course_id
    and (c.published or c.instructor_id = auth.uid() or public.is_owner()))
);

drop policy if exists "teacher write own lessons" on public.lessons;
create policy "teacher write own lessons" on public.lessons
  for all to authenticated
  using (exists (select 1 from public.courses c where c.id = lessons.course_id and c.instructor_id = auth.uid()))
  with check (exists (select 1 from public.courses c where c.id = lessons.course_id and c.instructor_id = auth.uid()));

drop policy if exists "teacher read own enrollments" on public.enrollments;
create policy "teacher read own enrollments" on public.enrollments
  for select to authenticated
  using (exists (select 1 from public.courses c where c.slug = enrollments.course_slug and c.instructor_id = auth.uid()));

-- 5) تصاريح
grant select, insert, update, delete on public.courses to authenticated;
grant select, insert, update, delete on public.lessons to authenticated;

notify pgrst, 'reload schema';

-- 6) تأكيد: كل الأرقام دي المفروض تطلع أكبر من صفر
select
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'courses'
     and policyname in ('teacher insert courses', 'teacher update courses', 'teacher read own courses', 'owner read all courses')) as courses_policies,
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'lessons'
     and policyname in ('read lessons', 'teacher write own lessons')) as lessons_policies,
  (select count(*) from pg_trigger where tgrelid = 'public.courses'::regclass and tgname = 'courses_before_write' and not tgisinternal) as status_trigger,
  (select count(*) from public.profiles where role = 'teacher') as teacher_profiles;
