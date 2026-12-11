-- حذف حساب من لوحة المالك (المالك بس، ومش حساب نفسه)
create or replace function public.owner_delete_user(target uuid) returns boolean
language plpgsql security definer set search_path = public as $f$
begin
  if not public.is_owner() then raise exception 'owner_only'; end if;
  if target = auth.uid() then raise exception 'cannot_delete_self'; end if;
  delete from auth.users where id = target;
  return true;
end $f$;
revoke all on function public.owner_delete_user(uuid) from public;
grant execute on function public.owner_delete_user(uuid) to authenticated;
select proname as function_ready from pg_proc where proname = 'owner_delete_user';
