-- ============================================================
--  كنوز — قفل تعديل نوع الحساب والإيقاف من صاحب الحساب نفسه
--  Supabase > SQL Editor > New query > الصق الملف كله > Run
--  آمن لو اتشغّل أكتر من مرة.
--
--  المشكلة: جدول profiles مسموح لصاحبه يعدّله (عشان يغيّر اسمه)،
--  والتصريح ده بيشمل كل الأعمدة. يعني أي طالب يقدر يغيّر role
--  لـ teacher من غير إذن، وأي حساب موقوف يقدر يشيل الإيقاف عن نفسه.
--
--  الحل: تريجر بيمنع غير المالك من تغيير role أو suspended_until،
--  وبيسيب باقي الأعمدة (الاسم مثلًا) زي ما هي.
-- ============================================================

create or replace function public.profiles_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_owner() then
    new.role := old.role;
    new.suspended_until := old.suspended_until;
  end if;
  return new;
end; $$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard
  before update on public.profiles
  for each row execute function public.profiles_guard();

revoke all on function public.profiles_guard() from public;

-- تأكيد: المفروض يطلع 1
select case when exists (
  select 1 from pg_trigger where tgrelid = 'public.profiles'::regclass
    and tgname = 'profiles_guard' and not tgisinternal
) then 1 else 0 end as profiles_guard_ready;
