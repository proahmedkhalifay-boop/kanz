alter table public.profiles add column if not exists suspended_until timestamptz;
create or replace function public.owner_suspend_user(target uuid, until timestamptz) returns boolean
language plpgsql security definer set search_path = public as $f$
begin
  if not public.is_owner() then raise exception 'owner_only'; end if;
  if target = auth.uid() then raise exception 'cannot_suspend_self'; end if;
  update auth.users set banned_until = until where id = target;
  update public.profiles set suspended_until = until where id = target;
  return true;
end $f$;
create or replace function public.owner_reactivate_user(target uuid) returns boolean
language plpgsql security definer set search_path = public as $f$
begin
  if not public.is_owner() then raise exception 'owner_only'; end if;
  update auth.users set banned_until = null where id = target;
  update public.profiles set suspended_until = null where id = target;
  return true;
end $f$;
revoke all on function public.owner_suspend_user(uuid, timestamptz) from public;
revoke all on function public.owner_reactivate_user(uuid) from public;
grant execute on function public.owner_suspend_user(uuid, timestamptz) to authenticated;
grant execute on function public.owner_reactivate_user(uuid) to authenticated;
select case when (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'profiles' and column_name = 'suspended_until')
     + (select count(*) from pg_proc where proname in ('owner_suspend_user', 'owner_reactivate_user')) = 3 then 1 else 0 end as suspension_ready;
