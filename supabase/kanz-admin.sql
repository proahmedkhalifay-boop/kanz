-- ============================================================
--  كنوز — صلاحيات المالك ولوحة التحكم (المرحلة ٢)
--  الطريقة: Supabase > SQL Editor > New query > الصق الملف كله > Run
--  آمن لو اتشغّل أكتر من مرة.
-- ============================================================

-- 1) جدول الصلاحيات: مقفول على التطبيق تماماً
--    (مفيش أي صلاحية قراءة أو كتابة للـ anon أو authenticated)
create table if not exists public.staff_roles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  role       text not null default 'owner' check (role in ('owner', 'assistant')),
  created_at timestamptz not null default now()
);
alter table public.staff_roles enable row level security;
revoke all on public.staff_roles from anon, authenticated;

-- 2) دالة بتقول هل الحساب الحالي مالك ولا لأ
--    security definer: بتقرا الجدول المقفول من غير ما تفتحه للعميل
create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.staff_roles
    where user_id = auth.uid() and role = 'owner'
  );
$$;
revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon, authenticated;

-- 3) تصاريح الكتابة على المحتوى (RLS هي اللي بتحدد مين فعلاً)
grant insert, update, delete on public.courses    to authenticated;
grant insert, update, delete on public.lessons    to authenticated;
grant insert, update, delete on public.categories to authenticated;

-- 4) سياسات المالك: كل عمليات الكتابة مقصورة على المالك
drop policy if exists "owner write courses" on public.courses;
create policy "owner write courses" on public.courses
  for all to authenticated using (public.is_owner()) with check (public.is_owner());

drop policy if exists "owner write lessons" on public.lessons;
create policy "owner write lessons" on public.lessons
  for all to authenticated using (public.is_owner()) with check (public.is_owner());

drop policy if exists "owner write categories" on public.categories;
create policy "owner write categories" on public.categories
  for all to authenticated using (public.is_owner()) with check (public.is_owner());

-- المالك بيشوف كل الكورسات (حتى المسودات) وكل الطلبة والاشتراكات
drop policy if exists "owner read profiles" on public.profiles;
create policy "owner read profiles" on public.profiles
  for select to authenticated using (public.is_owner());

drop policy if exists "owner read enrollments" on public.enrollments;
create policy "owner read enrollments" on public.enrollments
  for select to authenticated using (public.is_owner());

drop policy if exists "owner read progress" on public.lesson_progress;
create policy "owner read progress" on public.lesson_progress
  for select to authenticated using (public.is_owner());

-- 5) اربط حسابك كمالك
--    >>> غيّر الإيميل اللي تحت لإيميل حسابك على كنوز <<<
insert into public.staff_roles (user_id, role)
select id, 'owner' from auth.users where lower(email) = lower('pro.ahmed.khalifa.y@gmail.com')
on conflict (user_id) do update set role = 'owner';

-- 6) تأكيد: المفروض يظهر إيميلك ودوره owner
select u.email, s.role, s.created_at
from public.staff_roles s join auth.users u on u.id = s.user_id;

-- تحديث كاش الـ API
notify pgrst, 'reload schema';
