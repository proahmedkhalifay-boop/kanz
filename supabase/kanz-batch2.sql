-- ============================================================
-- كنوز — ملف واحد للدفعة الجديدة:
-- 1) تقييمات وتعليقات الكورسات
-- 2) إشعارات جوه التطبيق
-- 3) صفحة معلم عامة (صورة + نبذة)
-- 4) عدّاد مشاهدات الكورس (للإحصائيات)
-- 5) كوبونات الخصم
-- شغّل الملف ده مرة واحدة في Supabase ← SQL Editor. آمن لو اتشغّل أكتر من مرة.
-- ملاحظة: لو نسخة قديمة وقفت عند الكوبونات، شغّل النسخة دي كلها تاني — مش هتكرر حاجة.
-- ============================================================

-- 1) التقييمات والتعليقات -------------------------------------
create table if not exists public.course_reviews (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null references public.courses(slug) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  stars int not null check (stars between 1 and 5),
  body text,
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  unique (course_slug, user_id)
);
create index if not exists course_reviews_slug_idx on public.course_reviews (course_slug);
alter table public.course_reviews enable row level security;
grant select on public.course_reviews to anon;
grant select, insert, update, delete on public.course_reviews to authenticated;

drop policy if exists "reviews read" on public.course_reviews;
create policy "reviews read" on public.course_reviews for select using (
  hidden = false or user_id = auth.uid() or public.is_owner()
);
drop policy if exists "reviews insert own" on public.course_reviews;
create policy "reviews insert own" on public.course_reviews for insert to authenticated
  with check (
    user_id = auth.uid()
    and exists (select 1 from public.enrollments e where e.user_id = auth.uid() and e.course_slug = course_slug)
  );
drop policy if exists "reviews update own" on public.course_reviews;
create policy "reviews update own" on public.course_reviews for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "owner moderate reviews" on public.course_reviews;
create policy "owner moderate reviews" on public.course_reviews for update to authenticated
  using (public.is_owner()) with check (public.is_owner());
drop policy if exists "reviews delete" on public.course_reviews;
create policy "reviews delete" on public.course_reviews for delete to authenticated
  using (user_id = auth.uid() or public.is_owner());

-- ملخص التقييمات لكورس واحد
create or replace function public.course_rating(p_slug text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'avg', coalesce(round(avg(stars)::numeric, 1), 0),
    'count', count(*)
  )
  from public.course_reviews
  where course_slug = p_slug and hidden = false;
$$;
revoke all on function public.course_rating(text) from public;
grant execute on function public.course_rating(text) to anon, authenticated;

-- ملخص كل الكورسات مرة واحدة (بيستخدمه التطبيق في القوايم)
create or replace function public.course_ratings()
returns table (course_slug text, avg numeric, cnt bigint)
language sql stable security definer set search_path = public as $$
  select r.course_slug, round(avg(r.stars)::numeric, 1) as avg, count(*) as cnt
  from public.course_reviews r
  where r.hidden = false
  group by r.course_slug;
$$;
revoke all on function public.course_ratings() from public;
grant execute on function public.course_ratings() to anon, authenticated;

-- قايمة تعليقات الكورس بأسماء أصحابها (من غير ما نفتح بيانات الحسابات)
create or replace function public.course_reviews_public(p_slug text)
returns table (id uuid, name text, stars int, body text, created_at timestamptz, mine boolean)
language sql stable security definer set search_path = public as $$
  select r.id,
         coalesce(nullif(split_part(coalesce(p.full_name, ''), ' ', 1), ''), 'طالب') as name,
         r.stars, r.body, r.created_at, (r.user_id = auth.uid()) as mine
  from public.course_reviews r
  left join public.profiles p on p.id = r.user_id
  where r.course_slug = p_slug and r.hidden = false
  order by r.created_at desc
  limit 100;
$$;
revoke all on function public.course_reviews_public(text) from public;
grant execute on function public.course_reviews_public(text) to anon, authenticated;

-- تقييمي أنا على الكورس (لو موجود) عشان الفورم يفتح على قيمتي
create or replace function public.my_review(p_slug text)
returns jsonb language sql stable security definer set search_path = public as $$
  select to_jsonb(r) from public.course_reviews r
  where r.course_slug = p_slug and r.user_id = auth.uid()
  limit 1;
$$;
revoke all on function public.my_review(text) from public;
grant execute on function public.my_review(text) to authenticated;

-- 2) الإشعارات ------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  title text not null,
  body text,
  link text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);
alter table public.notifications enable row level security;
grant select, update, delete on public.notifications to authenticated;

drop policy if exists "my notifications" on public.notifications;
create policy "my notifications" on public.notifications for select to authenticated using (user_id = auth.uid());
drop policy if exists "mark my notifications" on public.notifications;
create policy "mark my notifications" on public.notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "delete my notifications" on public.notifications;
create policy "delete my notifications" on public.notifications for delete to authenticated using (user_id = auth.uid());

-- درس جديد في كورس → إشعار لكل الطلبة المسجلين
create or replace function public.notify_new_lesson()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_slug text; v_title text;
begin
  select c.slug, c.title into v_slug, v_title from public.courses c where c.id = new.course_id;
  if v_slug is null then return new; end if;
  insert into public.notifications (user_id, kind, title, body, link)
  select e.user_id, 'lesson', 'درس جديد في ' || v_title, new.title, '#/course/' || v_slug
  from public.enrollments e
  where e.course_slug = v_slug;
  return new;
end $$;
drop trigger if exists on_new_lesson on public.lessons;
create trigger on_new_lesson after insert on public.lessons
  for each row execute function public.notify_new_lesson();

-- قبول أو رفض كورس المعلم → إشعار للمعلم
create or replace function public.notify_course_status()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_msg text;
begin
  if new.instructor_id is null then return new; end if;
  if new.status is not distinct from old.status then return new; end if;
  if new.status = 'published' then
    v_msg := 'اتوافق على كورسك «' || new.title || '» وهو منشور للطلبة دلوقتي.';
  elsif new.status = 'rejected' then
    v_msg := 'كورسك «' || new.title || '» اترفض. شوف ملاحظة الإدارة وعدّله وابعته تاني.';
  elsif new.status = 'needs_changes' then
    v_msg := 'إدارة كنوز طلبت تعديل في كورس «' || new.title || '».';
  else
    return new;
  end if;
  insert into public.notifications (user_id, kind, title, body, link)
  values (new.instructor_id, 'course_' || new.status, 'حالة كورسك اتغيرت', v_msg, '#/teacher/course/' || new.slug);
  return new;
end $$;
drop trigger if exists on_course_status on public.courses;
create trigger on_course_status after update on public.courses
  for each row execute function public.notify_course_status();

-- 3) صفحة معلم عامة ------------------------------------------
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists avatar_path text;

create or replace function public.teacher_public(p_id uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', p.id,
    'name', coalesce(nullif(p.full_name, ''), 'معلم في كنوز'),
    'bio', p.bio,
    'avatar_path', p.avatar_path
  )
  from public.profiles p
  where p.id = p_id and (p.role = 'teacher' or exists (select 1 from public.courses c where c.instructor_id = p.id));
$$;
revoke all on function public.teacher_public(uuid) from public;
grant execute on function public.teacher_public(uuid) to anon, authenticated;

-- 4) مشاهدات الكورس (للإحصائيات) -----------------------------
create table if not exists public.course_views (
  id bigserial primary key,
  course_slug text not null references public.courses(slug) on delete cascade,
  day date not null default current_date,
  user_id uuid,
  created_at timestamptz not null default now()
);
create index if not exists course_views_slug_idx on public.course_views (course_slug, day);
alter table public.course_views enable row level security;
grant select on public.course_views to authenticated;
grant insert on public.course_views to anon, authenticated;

drop policy if exists "views insert anyone" on public.course_views;
create policy "views insert anyone" on public.course_views for insert to anon, authenticated with check (true);
drop policy if exists "views read owner" on public.course_views;
create policy "views read owner" on public.course_views for select to authenticated using (public.is_owner());

-- 5) كوبونات الخصم -------------------------------------------
create table if not exists public.coupons (
  code text primary key,
  percent int not null check (percent between 1 and 100),
  max_uses int,
  uses int not null default 0,
  active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.coupons enable row level security;
grant select, insert, update, delete on public.coupons to authenticated;

drop policy if exists "owner manage coupons" on public.coupons;
create policy "owner manage coupons" on public.coupons for all to authenticated
  using (public.is_owner()) with check (public.is_owner());

-- استخدام الكوبون: بيتحقق ويحسب الخصم ويزوّد العدّاد في خطوة واحدة
create or replace function public.redeem_coupon(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.coupons;
begin
  select * into r from public.coupons where lower(code) = lower(trim(p_code)) for update;
  if r.code is null then return jsonb_build_object('ok', false, 'reason', 'not_found'); end if;
  if not r.active then return jsonb_build_object('ok', false, 'reason', 'inactive'); end if;
  if r.expires_at is not null and r.expires_at < now() then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if r.max_uses is not null and r.uses >= r.max_uses then return jsonb_build_object('ok', false, 'reason', 'used_up'); end if;
  update public.coupons set uses = uses + 1 where code = r.code;
  return jsonb_build_object('ok', true, 'percent', r.percent, 'code', r.code);
end $$;

revoke all on function public.redeem_coupon(text) from public;
grant execute on function public.redeem_coupon(text) to authenticated;

-- صلاحية العدّاد التلقائي لجدول المشاهدات (من غيرها الإدخال بيرفض)
grant usage, select on sequence public.course_views_id_seq to anon, authenticated;

-- فحص سريع: كل حاجة اتعملت؟
select case when
  (select count(*) from information_schema.tables where table_schema='public'
     and table_name in ('course_reviews','notifications','course_views','coupons')) = 4
  and (select count(*) from information_schema.columns where table_schema='public'
     and table_name='profiles' and column_name in ('bio','avatar_path')) = 2
  and (select count(*) from pg_proc where proname in ('course_rating','course_ratings','course_reviews_public','my_review','teacher_public','redeem_coupon')) = 6
  then 'تم ✅ — كل حاجة جاهزة' else 'ناقص ⚠️ — شغّل الملف تاني' end as batch2_ready;
