-- ============================================================
--  كنوز — المرحلة ١ : قاعدة البيانات على Supabase (الخطة المجانية)
--  شغّل الملف ده كله مرة واحدة في: Supabase > SQL Editor > New query
-- ============================================================

-- 1) المجالات
create table if not exists public.categories (
  slug        text primary key,
  name_ar     text not null,
  icon        text not null default 'grid',
  color       text not null default '#2563EB',
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

-- 2) الكورسات
create table if not exists public.courses (
  id               uuid primary key default gen_random_uuid(),
  slug             text unique not null,
  category_slug    text not null references public.categories(slug) on update cascade on delete restrict,
  title            text not null,
  description      text,
  instructor_name  text not null,
  instructor_bio   text,
  price_egp        int  not null default 0,        -- 0 = مجاني
  rating           numeric(2,1) not null default 0,
  students_count   int  not null default 0,
  duration_hours   numeric(4,1) not null default 1,
  level            text not null default 'مبتدئ',
  published        boolean not null default true,
  created_at       timestamptz not null default now()
);
create index if not exists courses_category_idx on public.courses (category_slug);

-- 3) الدروس (الفيديو على يوتيوب غير مدرج — بنحفظ الـ ID بس)
create table if not exists public.lessons (
  id               uuid primary key default gen_random_uuid(),
  course_id        uuid not null references public.courses(id) on delete cascade,
  position         int  not null,
  title            text not null,
  youtube_id       text not null,
  duration_minutes int  not null default 10,
  is_free_preview  boolean not null default false,
  unique (course_id, position)
);
create index if not exists lessons_course_idx on public.lessons (course_id, position);

-- 4) بيانات الطالب (بتتكرير تلقائياً مع كل حساب جديد)
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  created_at timestamptz not null default now()
);

-- 5) تسجيل الطالب في كورس
create table if not exists public.enrollments (
  user_id     uuid not null references auth.users(id) on delete cascade,
  course_slug text not null references public.courses(slug) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (user_id, course_slug)
);

-- 6) تقدم الطالب في الدروس
create table if not exists public.lesson_progress (
  user_id         uuid not null references auth.users(id) on delete cascade,
  course_slug     text not null references public.courses(slug) on delete cascade,
  lesson_position int  not null,
  completed_at    timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_position)
);

-- ============================================================
--  الأمان (Row Level Security)
-- ============================================================
alter table public.categories      enable row level security;
alter table public.courses         enable row level security;
alter table public.lessons         enable row level security;
alter table public.profiles        enable row level security;
alter table public.enrollments     enable row level security;
alter table public.lesson_progress enable row level security;

-- الكل يقرا المجالات والكورسات المنشورة والدروس
drop policy if exists "read categories" on public.categories;
create policy "read categories" on public.categories for select using (true);

drop policy if exists "read published courses" on public.courses;
create policy "read published courses" on public.courses for select using (published = true);

drop policy if exists "read lessons" on public.lessons;
create policy "read lessons" on public.lessons for select using (true);

-- الطالب بيقرا ويعدّل بياناته هو بس
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for select using (auth.uid() = id);
drop policy if exists "insert own profile" on public.profiles;
create policy "insert own profile" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles for update using (auth.uid() = id);

drop policy if exists "own enrollments" on public.enrollments;
create policy "own enrollments" on public.enrollments for select using (auth.uid() = user_id);
drop policy if exists "insert own enrollment" on public.enrollments;
create policy "insert own enrollment" on public.enrollments for insert with check (auth.uid() = user_id);

drop policy if exists "own progress" on public.lesson_progress;
create policy "own progress" on public.lesson_progress for select using (auth.uid() = user_id);
drop policy if exists "insert own progress" on public.lesson_progress;
create policy "insert own progress" on public.lesson_progress for insert with check (auth.uid() = user_id);
drop policy if exists "update own progress" on public.lesson_progress;
create policy "update own progress" on public.lesson_progress for update using (auth.uid() = user_id);

-- ============================================================
--  إنشاء ملف شخصي تلقائي لكل حساب جديد
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
--  التصريح للـ API (RLS لوحدها مش كفاية — لازم grant)
-- ============================================================
grant usage on schema public to anon, authenticated;
grant select on public.categories to anon, authenticated;
grant select on public.courses    to anon, authenticated;
grant select on public.lessons    to anon, authenticated;
grant select, insert, update on public.profiles        to authenticated;
grant select, insert         on public.enrollments     to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
