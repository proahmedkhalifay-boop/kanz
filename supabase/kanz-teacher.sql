-- ============================================================
--  كنوز — المعلمون وموافقة المالك (المرحلة ٣)
--  الطريقة: Supabase > SQL Editor > New query > الصق الملف كله > Run
--  آمن لو اتشغّل أكتر من مرة.
-- ============================================================

-- 1) نوع الحساب: طالب أو معلم
--    (المالك مش هنا — المالك بيتحدد من جدول staff_roles)
alter table public.profiles add column if not exists role text not null default 'student';
do $$ begin
  alter table public.profiles add constraint profiles_role_check check (role in ('student','teacher'));
exception when duplicate_object then null; end $$;

-- 2) الحساب الجديد بياخد نوعه من بيانات التسجيل
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
          case when new.raw_user_meta_data->>'role' = 'teacher' then 'teacher' else 'student' end)
  on conflict (id) do nothing;
  return new;
end; $$;

-- 3) دالة بتقول: الحساب الحالي معلم؟
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;
revoke all on function public.is_teacher() from public;
grant execute on function public.is_teacher() to authenticated;

-- 4) حالة الكورس: مسودة / قيد المراجعة / منشور / محتاج تعديل
alter table public.courses add column if not exists status text not null default 'draft';
do $$ begin
  alter table public.courses add constraint courses_status_check
    check (status in ('draft', 'pending', 'published', 'needs_changes'));
exception when duplicate_object then null; end $$;
alter table public.courses add column if not exists instructor_id uuid references auth.users(id) on delete set null;
alter table public.courses add column if not exists review_note text;
alter table public.courses add column if not exists submitted_at timestamptz;
update public.courses set status = 'published' where published = true and status <> 'published';
create index if not exists courses_status_idx on public.courses (status);
create index if not exists courses_instructor_idx on public.courses (instructor_id);

-- 5) القاعدة اللي بتحمي النشر: المعلم مش يقدر ينشر، والمالك بس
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
      new.instructor_id := auth.uid();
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

-- 6) الصلاحيات
--    المالك بيشوف كل الكورسات (حتى المسودات)
drop policy if exists "owner read all courses" on public.courses;
create policy "owner read all courses" on public.courses
  for select to authenticated using (public.is_owner());

--    المعلم بيشوف كورساته كلها
drop policy if exists "teacher read own courses" on public.courses;
create policy "teacher read own courses" on public.courses
  for select to authenticated using (instructor_id = auth.uid());

--    المعلم بيعمل كورس باسمه هو
drop policy if exists "teacher insert courses" on public.courses;
create policy "teacher insert courses" on public.courses
  for insert to authenticated
  with check (public.is_teacher() and instructor_id = auth.uid() and status in ('draft', 'pending'));

--    المعلم بيعدّل كورساته هو بس
drop policy if exists "teacher update courses" on public.courses;
create policy "teacher update courses" on public.courses
  for update to authenticated
  using (instructor_id = auth.uid()) with check (instructor_id = auth.uid());

--    الدروس: المنشور للكل، والباقي لصاحبه وللمالك
drop policy if exists "read lessons" on public.lessons;
create policy "read lessons" on public.lessons for select using (
  exists (select 1 from public.courses c where c.id = lessons.course_id
    and (c.published or c.instructor_id = auth.uid() or public.is_owner()))
);

--    المعلم بيكتب دروس كورساته
drop policy if exists "teacher write own lessons" on public.lessons;
create policy "teacher write own lessons" on public.lessons
  for all to authenticated
  using (exists (select 1 from public.courses c where c.id = lessons.course_id and c.instructor_id = auth.uid()))
  with check (exists (select 1 from public.courses c where c.id = lessons.course_id and c.instructor_id = auth.uid()));

--    المعلم بيشوف اشتراكات كورساته (عشان يعرف عدد طلابه)
drop policy if exists "teacher read own enrollments" on public.enrollments;
create policy "teacher read own enrollments" on public.enrollments
  for select to authenticated
  using (exists (select 1 from public.courses c where c.slug = enrollments.course_slug and c.instructor_id = auth.uid()));

--    تصريح الكتابة (RLS لوحدها مش كفاية)
grant select, insert, update, delete on public.courses to authenticated;
grant select, insert, update, delete on public.lessons to authenticated;

-- 7) تأكيد: المفروض يظهر ٤ أعمدة جديدة، وعدد الكورسات المنشورة
select column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'courses'
  and column_name in ('status', 'instructor_id', 'review_note', 'submitted_at')
order by column_name;

select status, count(*) from public.courses group by status order by status;

notify pgrst, 'reload schema';
