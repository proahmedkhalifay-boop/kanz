-- شهادات كنوز: تتخزن في القاعدة وتتحقق من أي جهاز.
-- آمن لو اتشغّل أكتر من مرة. آخر سطر بيرجع 1 لو كله اتعمل.
create table if not exists public.certificates (
  code text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  full_name text,
  course_title text,
  issued_at timestamptz not null default now(),
  unique (user_id, course_slug)
);
alter table public.certificates enable row level security;
revoke all on public.certificates from anon, authenticated;

create or replace function public.issue_certificate(p_slug text)
returns jsonb language plpgsql security definer set search_path = public as $f$
declare
  uid uuid := auth.uid();
  cid uuid; ctitle text; nm text; total int; finished int; rec jsonb;
begin
  if uid is null then raise exception 'login_required'; end if;
  select id, title into cid, ctitle from public.courses where slug = p_slug;
  if cid is null then raise exception 'course_not_found'; end if;
  select count(*) into total from public.lessons where course_id = cid;
  select count(distinct lesson_position) into finished from public.lesson_progress where user_id = uid and course_slug = p_slug;
  if total = 0 or finished < total then raise exception 'not_completed'; end if;
  select coalesce(nullif(p.full_name, ''), 'طالب كنوز') into nm from public.profiles p where p.id = uid;
  insert into public.certificates (code, user_id, course_slug, full_name, course_title)
  values ('KZ-' || upper(substr(md5(uid::text || p_slug || clock_timestamp()::text), 1, 6)), uid, p_slug, coalesce(nm, 'طالب كنوز'), ctitle)
  on conflict (user_id, course_slug) do update set full_name = excluded.full_name, course_title = excluded.course_title
  returning to_jsonb(certificates) into rec;
  return rec;
end $f$;

create or replace function public.my_certificate(p_slug text)
returns jsonb language sql security definer set search_path = public as $f$
  select to_jsonb(c) from public.certificates c
  where c.user_id = auth.uid() and c.course_slug = p_slug;
$f$;

create or replace function public.verify_certificate(p_code text)
returns jsonb language sql security definer set search_path = public as $f$
  select jsonb_build_object('full_name', c.full_name, 'course_title', c.course_title, 'issued_at', c.issued_at)
  from public.certificates c where c.code = upper(btrim(p_code));
$f$;

revoke all on function public.issue_certificate(text) from public, anon;
revoke all on function public.my_certificate(text) from public, anon;
grant execute on function public.issue_certificate(text) to authenticated;
grant execute on function public.my_certificate(text) to authenticated;
grant execute on function public.verify_certificate(text) to anon, authenticated;

select case when (select count(*) from information_schema.tables where table_schema = 'public' and table_name = 'certificates')
  + (select count(*) from pg_proc where proname in ('issue_certificate', 'my_certificate', 'verify_certificate')) = 4 then 1 else 0 end as certs_ready;
