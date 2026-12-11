-- طلبات المعلمين (تعديل/حذف كورس بعد النشر)
create table if not exists public.course_requests (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null references public.courses(slug) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('edit','delete')),
  note text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
alter table public.course_requests enable row level security;
grant select, insert, update, delete on public.course_requests to authenticated;
drop policy if exists "teacher create request" on public.course_requests;
create policy "teacher create request" on public.course_requests for insert to authenticated
with check (teacher_id = auth.uid() and exists (select 1 from public.courses c where c.slug = course_slug and c.instructor_id = auth.uid()));
drop policy if exists "read own requests" on public.course_requests;
create policy "read own requests" on public.course_requests for select to authenticated
using (teacher_id = auth.uid() or public.is_owner());
drop policy if exists "owner decide requests" on public.course_requests;
create policy "owner decide requests" on public.course_requests for update to authenticated
using (public.is_owner()) with check (public.is_owner());
drop policy if exists "owner delete requests" on public.course_requests;
create policy "owner delete requests" on public.course_requests for delete to authenticated
using (public.is_owner());
notify pgrst, 'reload schema';
select count(*) as requests_table_ready from information_schema.tables where table_schema='public' and table_name='course_requests';
