# كنوز — شيك ليست الهجرة (المرحلة ١)

**مهم:** الملف ده خطة مكتوبة بس. مفيش أي حاجة فيه اتشغّلت على قاعدة البيانات.
كل خطوة بتتنفذ يدويًا في Supabase > SQL Editor بعد موافقة أحمد.

---

## الحالة الحالية (اللي شغال دلوقتي)

| الحاجة | الحالة |
|---|---|
| الجداول الأساسية (profiles, categories, courses, lessons, enrollments) | موجودة من `supabase/kanz-setup.sql` |
| صلاحيات RLS الأساسية | متطبقة |
| المالك (`staff_roles` + `is_owner()`) | **لسه متطبقة** — مستنية إيميل أحمد في `supabase/kanz-admin.sql` |
| الواجهة | بتقرأ من القاعدة في وضع لايف (مفاتيح publishable في `assets/js/config.js`) |

---

## الخطوة ٠ — قبل أي حاجة (نسخة احتياطية)

في Supabase: **Database > Backups** → خد نسخة يدوية. لو الخطة المجانية مش بتسمح، نزّل نسخة من الجداول:

```sql
-- تشغيلها في SQL Editor وتنزيل الناتج كـ CSV من زر Download
select * from public.profiles;
select * from public.categories;
select * from public.courses;
select * from public.lessons;
select * from public.enrollments;
```

---

## الخطوة ١ — تثبيت المالك (مستنية إيميل أحمد)

بعد ما يعمل حساب على الموقع بنفسه (إحنا مش بنعمل حساب له)، نحط إيميله في `supabase/kanz-admin.sql` بدل `PUT_YOUR_EMAIL_HERE`:

```sql
-- الجزء اللي بيتغير في آخر الملف
insert into public.staff_roles (user_id, role)
select id, 'owner' from auth.users where email = 'PUT_YOUR_EMAIL_HERE'
on conflict (user_id) do update set role = 'owner';
```

بعد التشغيل، التأكيد:

```sql
select u.email, r.role from public.staff_roles r join auth.users u on u.id = r.user_id;
-- المتوقع: صف واحد بس، إيميل أحمد، role = owner
```

لو رجع صفر صفوف: الإيميل مش متسجل في `auth.users` (غالبًا الحساب اتعمل بإيميل تاني أو التأكيد لسه ما تمّش).

---

## الخطوة ٢ — جداول المرحلة ١ الجديدة

الترتيب مهم لأن فيه مفاتيح أجنبية. كل جزء آمن لو اتشغّل مرتين (`if not exists`).

### ٢-أ أدوار وهيئات

```sql
create table if not exists public.instructor_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  bio text,
  specialty text,
  sample_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  review_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.instructor_applications enable row level security;

drop policy if exists "app: own read" on public.instructor_applications;
create policy "app: own read" on public.instructor_applications
  for select using (user_id = auth.uid() or public.is_owner());

drop policy if exists "app: own insert" on public.instructor_applications;
create policy "app: own insert" on public.instructor_applications
  for insert with check (user_id = auth.uid() and status = 'pending');

drop policy if exists "app: owner update" on public.instructor_applications;
create policy "app: owner update" on public.instructor_applications
  for update using (public.is_owner()) with check (public.is_owner());
```

### ٢-ب حالة الكورس والأقسام والدروس والملفات

```sql
alter table public.courses add column if not exists status text not null default 'draft';
alter table public.courses drop constraint if exists courses_status_check;
alter table public.courses add constraint courses_status_check
  check (status in ('draft','pending_review','published','archived'));
alter table public.courses add column if not exists instructor_id uuid references auth.users(id);
alter table public.courses add column if not exists reject_reason text;

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.sections enable row level security;

create table if not exists public.attachments (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  title text not null,
  storage_path text not null,
  kind text not null default 'pdf' check (kind in ('pdf','link','file')),
  created_at timestamptz not null default now()
);
alter table public.attachments enable row level security;

alter table public.lessons add column if not exists section_id uuid references public.sections(id) on delete set null;
alter table public.lessons add column if not exists is_free boolean not null default true;
alter table public.lessons add column if not exists youtube_id text;
```

**ملاحظة مجانية:** كل الكورسات مجانية على الواجهة حاليًا (`ALL_COURSES_FREE` في `config.js`). حقل `price_egp` بيفضل موجود ومش بيتعرض للطالب، فمش محتاجين تغيير في القاعدة.

### ٢-ج الاختبارات

```sql
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  pass_score int not null default 60,
  created_at timestamptz not null default now()
);
alter table public.quizzes enable row level security;

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question text not null,
  options jsonb not null default '[]'::jsonb,
  correct_index int not null default 0,
  position int not null default 0
);
alter table public.quiz_questions enable row level security;

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  score int not null default 0,
  passed boolean not null default false,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.quiz_attempts enable row level security;

drop policy if exists "attempts: own" on public.quiz_attempts;
create policy "attempts: own" on public.quiz_attempts
  for all using (user_id = auth.uid() or public.is_owner())
  with check (user_id = auth.uid());
```

**تحذير أمني:** `correct_index` في `quiz_questions` مايتقريش من العميل أبدًا. الحل: عمود `correct_index` يتشال من صلاحية القراءة (نعمل view بدون العمود)، أو التصحيح يحصل في دالة `security definer` اسمها `submit_quiz()`. الأنسب في المرحلة ١: دالة واحدة بتاخد إجابات الطالب وبترجع النتيجة، والجدول نفسه مقفول للقراءة.

### ٢-د الشهادات

```sql
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  code text not null unique,
  issued_at timestamptz not null default now(),
  revoked boolean not null default false,
  unique (user_id, course_id)
);
alter table public.certificates enable row level security;

drop policy if exists "cert: own read" on public.certificates;
create policy "cert: own read" on public.certificates
  for select using (user_id = auth.uid() or public.is_owner());

-- التحقق العام بكود الشهادة من غير تسجيل دخول
create or replace function public.verify_certificate(p_code text)
returns table (student_name text, course_title text, issued_at timestamptz, valid boolean)
language sql stable security definer set search_path = public as $$
  select p.full_name, c.title, cert.issued_at, not cert.revoked
  from public.certificates cert
  join public.profiles p on p.id = cert.user_id
  join public.courses c on c.id = cert.course_id
  where cert.code = p_code;
$$;
grant execute on function public.verify_certificate(text) to anon, authenticated;
```

### ٢-هـ التقييمات والمفضلة والدعم

```sql
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  body text,
  status text not null default 'visible' check (status in ('visible','hidden')),
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);
alter table public.reviews enable row level security;

create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, course_id)
);
alter table public.favorites enable row level security;

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  body text not null,
  status text not null default 'open' check (status in ('open','answered','closed')),
  reply text,
  created_at timestamptz not null default now(),
  answered_at timestamptz
);
alter table public.support_tickets enable row level security;
```

### ٢-و الإشعارات وإعدادات الصفحة الرئيسية

```sql
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text,
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.notifications enable row level security;

drop policy if exists "notif: own" on public.notifications;
create policy "notif: own" on public.notifications
  for select using (user_id = auth.uid() or public.is_owner());
drop policy if exists "notif: own update" on public.notifications;
create policy "notif: own update" on public.notifications
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  title text,
  payload jsonb not null default '{}'::jsonb,
  position int not null default 0,
  visible boolean not null default true
);
alter table public.homepage_sections enable row level security;

create table if not exists public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.settings enable row level security;
-- settings: قراءة عامة، كتابة للمالك بس
drop policy if exists "settings: public read" on public.settings;
create policy "settings: public read" on public.settings for select using (true);
drop policy if exists "settings: owner write" on public.settings;
create policy "settings: owner write" on public.settings for all using (public.is_owner()) with check (public.is_owner());

create table if not exists public.audit_logs (
  id bigserial primary key,
  actor_id uuid references auth.users(id),
  action text not null,
  target text,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.audit_logs enable row level security;
drop policy if exists "audit: owner read" on public.audit_logs;
create policy "audit: owner read" on public.audit_logs for select using (public.is_owner());
```

---

## الخطوة ٣ — سياسات الكتابة للمالك على المحتوى

```sql
-- الكورسات: المالك بيضيف/يعدل/يحذف، الطالب بيشوف المنشور بس
drop policy if exists "courses: owner write" on public.courses;
create policy "courses: owner write" on public.courses
  for all using (public.is_owner()) with check (public.is_owner());

drop policy if exists "courses: public read published" on public.courses;
create policy "courses: public read published" on public.courses
  for select using (published = true or public.is_owner());

-- الدروس
drop policy if exists "lessons: owner write" on public.lessons;
create policy "lessons: owner write" on public.lessons
  for all using (public.is_owner()) with check (public.is_owner());

-- الأقسام والملفات والاختبارات: نفس النمط
do $$
declare t text;
begin
  foreach t in array array['sections','attachments','quizzes','quiz_questions','homepage_sections'] loop
    execute format('drop policy if exists "%s: owner write" on public.%I', t, t);
    execute format('create policy "%s: owner write" on public.%I for all using (public.is_owner()) with check (public.is_owner())', t, t);
    execute format('drop policy if exists "%s: public read" on public.%I', t, t);
    execute format('create policy "%s: public read" on public.%I for select using (true)', t, t);
  end loop;
end $$;
```

---

## الخطوة ٤ — اختبار الإثبات (إجباري قبل ما نقول «خلصنا»)

بعد تطبيق كل اللي فوق، بنعمل حساب طالب مؤقت ونجرب الآتي من الـ REST API بمفتاح anon:

| المحاولة | المتوقع |
|---|---|
| `POST /rest/v1/courses` (إضافة كورس) | 401/403 — مرفوض |
| `PATCH /rest/v1/lessons?id=eq.<id>` (تعديل درس) | مرفوض |
| `DELETE /rest/v1/lessons?id=eq.<id>` (حذف درس) | مرفوض |
| `GET /rest/v1/enrollments` (كل التسجيلات) | مصفوفة فاضية |
| `GET /rest/v1/profiles` | صف الطالب نفسه بس |
| `POST /rest/v1/staff_roles` (ترقية نفسه مالك) | مرفوض |
| فتح `#/admin` كطالب | يترمي على الرئيسية |

بعد كده بنشغّل نفس الاختبار من حساب المالك: لازم كل العمليات تنجح.

---

## الخطوة ٥ — التراجع (لو حصلت مشكلة)

```sql
-- إرجاع المالك لو اتغلط
delete from public.staff_roles where role = 'owner';

-- شيل الجداول الجديدة (بالترتيب)
drop table if exists public.audit_logs, public.settings, public.homepage_sections,
  public.notifications, public.support_tickets, public.favorites, public.reviews,
  public.certificates, public.quiz_attempts, public.quiz_questions, public.quizzes,
  public.attachments, public.sections cascade;

-- شيل الأعمدة اللي اتضافت على الكورسات
alter table public.courses drop column if exists status, drop column if exists instructor_id,
  drop column if exists reject_reason;
```

الجداول القديمة (profiles, courses, lessons, enrollments) مش بتتمسح في أي خطوة، فالتراجع بيرجّع الموقع لحالته قبل الهجرة من غير فقد بيانات.

---

## اللي برّه المرحلة ١ (متعمّد)

- المدفوعات والكوبونات والاشتراكات — مؤجلة، والسعر محفوظ في القاعدة للمستقبل.
- الحصص المباشرة (Live) — مش مطلوبة، الفيديو العادي (يوتيوب unlisted) كفاية.
- تطبيق Flutter / Play Store — القرار: ويب قابل للتثبيت (PWA) بس.
- إشعارات Push حقيقية — المرحلة ١ إشعارات داخل الموقع بس.
