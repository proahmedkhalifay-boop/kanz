-- ============================================================
--  كنوز — إغلاق ثغرات الصلاحيات (بعد مراجعة الأمان)
--  Supabase > SQL Editor > New query > الصق الملف كله > Run
--  آمن لو اتشغّل أكتر من مرة.
--
--  الثغرات اللي بيسدّها:
--  ١) الطالب كان يقدر يغيّر كورس تقييمه بعد ما يكتبه، فيقيّم كورس
--     هو مش مشترك فيه (التحقق على الإضافة بس، مش على التعديل).
--  ٢) الطالب كان يقدر يرجّع تعليقه اللي إنت خفيته (hidden).
--  ٣) الطالب كان يقدر يشترك في كورس لسه مسودة.
--  ٤) كود الكوبون كان أي حساب يقدر يستنفد حد استخداماته بتكرار الاستخدام.
--  ٥) المعلم كان يقدر يحط سعر لكورسه.
-- ============================================================

-- ١+٢) تقييمات: الكورس والإخفاء بيتغيروا من المالك بس
create or replace function public.reviews_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_owner() then
    new.course_slug := old.course_slug;
    new.user_id := old.user_id;
    new.hidden := old.hidden;
  end if;
  return new;
end; $$;
drop trigger if exists reviews_guard on public.course_reviews;
create trigger reviews_guard
  before update on public.course_reviews
  for each row execute function public.reviews_guard();
revoke all on function public.reviews_guard() from public;

-- ٣) الاشتراك في الكورسات المنشورة بس
drop policy if exists "insert own enrollment" on public.enrollments;
create policy "insert own enrollment" on public.enrollments for insert to authenticated
  with check (
    auth.uid() = user_id
    and exists (select 1 from public.courses c where c.slug = course_slug and c.published)
  );

-- ٤) الكوبون: استخدام واحد لكل حساب، والحد الأقصى بيتحسب من الاستخدامات الحقيقية
create table if not exists public.coupon_redemptions (
  id         uuid primary key default gen_random_uuid(),
  code       text not null references public.coupons(code) on delete cascade on update cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (code, user_id)
);
alter table public.coupon_redemptions enable row level security;
grant select on public.coupon_redemptions to authenticated;
drop policy if exists "my redemptions" on public.coupon_redemptions;
create policy "my redemptions" on public.coupon_redemptions for select to authenticated
  using (user_id = auth.uid() or public.is_owner());

create or replace function public.redeem_coupon(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.coupons; uid uuid := auth.uid(); used int;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'login_required'); end if;
  select * into r from public.coupons where lower(code) = lower(trim(p_code)) for update;
  if r.code is null then return jsonb_build_object('ok', false, 'reason', 'not_found'); end if;
  if not r.active then return jsonb_build_object('ok', false, 'reason', 'inactive'); end if;
  if r.expires_at is not null and r.expires_at < now() then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if exists (select 1 from public.coupon_redemptions where code = r.code and user_id = uid) then
    return jsonb_build_object('ok', true, 'percent', r.percent, 'code', r.code, 'repeat', true);
  end if;
  select count(*) into used from public.coupon_redemptions where code = r.code;
  if r.max_uses is not null and used >= r.max_uses then return jsonb_build_object('ok', false, 'reason', 'used_up'); end if;
  insert into public.coupon_redemptions (code, user_id) values (r.code, uid);
  update public.coupons set uses = (select count(*) from public.coupon_redemptions where code = r.code) where code = r.code;
  return jsonb_build_object('ok', true, 'percent', r.percent, 'code', r.code);
end $$;
revoke all on function public.redeem_coupon(text) from public;
grant execute on function public.redeem_coupon(text) to authenticated;


-- ٥) سعر الكورس بيتحدد من المالك بس (المعلم ميقدرش يحط سعر لكورسه)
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
      new.price_egp := 0;
    end if;
    if new.status = 'pending' then new.submitted_at := now(); end if;
  else
    if not owner_ok then
      new.instructor_id := old.instructor_id;
      new.review_note := old.review_note;
      new.price_egp := old.price_egp;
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

-- فحص سريع: المفروض يطلع 1
select case when
  (select count(*) from pg_trigger where tgrelid = 'public.course_reviews'::regclass
     and tgname = 'reviews_guard' and not tgisinternal) = 1
  and (select count(*) from pg_policies where schemaname='public' and tablename='enrollments'
     and policyname='insert own enrollment') = 1
  and (select count(*) from information_schema.tables where table_schema='public'
     and table_name='coupon_redemptions') = 1
  then 1 else 0 end as security_fixes_ready;
