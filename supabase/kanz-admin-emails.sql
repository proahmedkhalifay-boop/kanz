-- إيميلات المستخدمين للمالك: الإيميل في auth.users مش في profiles، والدالة دي بتقراه للمالك بس.
-- آمن لو اتشغّل أكتر من مرة. آخر سطر بيرجع 1.
create or replace function public.admin_users()
returns jsonb language sql security definer set search_path = public as $f$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', u.id,
      'full_name', p.full_name,
      'email', u.email,
      'role', coalesce(p.role, 'student'),
      'suspended_until', p.suspended_until,
      'created_at', p.created_at) order by p.created_at desc), '[]'::jsonb)
  from auth.users u
  left join public.profiles p on p.id = u.id
  where public.is_owner();
$f$;
revoke all on function public.admin_users() from public, anon;
grant execute on function public.admin_users() to authenticated;
select case when exists (select 1 from pg_proc where proname = 'admin_users') then 1 else 0 end as admin_users_ready;
