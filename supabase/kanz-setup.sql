-- ============================================================
--  كنوز — ملف الإعداد الكامل (قاعدة البيانات + البيانات الأولية)
--  الطريقة: Supabase > SQL Editor > New query > الصق الملف كله > Run
--  الملف آمن لو اتشغّل أكتر من مرة.
-- ============================================================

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
--  بيانات البداية
-- ============================================================

-- كنوز — بيانات البداية (المجالات والكورسات والدروس)
-- شغّله بعد schema.sql

insert into public.categories (slug,name_ar,icon,color,sort_order) values
  ('programming','برمجة','code','#2563EB',1),
  ('languages','لغات','globe','#8B5CF6',2),
  ('design','تصميم','pencil','#8B5CF6',3),
  ('marketing','تسويق','megaphone','#10B981',4),
  ('accounting','محاسبة','calc','#2563EB',5),
  ('selfdev','تنمية بشرية','person','#8B5CF6',6),
  ('crafts','حرف ومهن','brush','#10B981',7)
on conflict (slug) do update set name_ar=excluded.name_ar, icon=excluded.icon, color=excluded.color, sort_order=excluded.sort_order;

insert into public.courses (slug,category_slug,title,description,instructor_name,instructor_bio,price_egp,rating,students_count,duration_hours,level,published) values
  ('python-from-zero','programming','أساسيات البرمجة — بايثون من الصفر','تبدأ من الصفر خالص: تعرف إيه هي البرمجة، وتكتب أول سطر كود، وتوصل لبناء برنامج صغير كامل بنفسك.','م. كريم فؤاد','مدرب برمجة · 128 طالب',0,4.8,128,4,'مبتدئ',true),
  ('web-frontend','programming','تطوير الويب — HTML و CSS من الأول','تبني أول صفحة ويب بإيدك: هيكل HTML، تنسيق CSS، وتصميم يشتغل على الموبايل.','أ. منى سيد','مدربة تطوير ويب · 210 طالب',150,4.7,210,3,'مبتدئ',true),
  ('js-first-steps','programming','جافاسكريبت — أول خطوة','تخلي صفحتك تتحرك وتتفاعل مع المستخدم: متغيرات، شروط، دوال، وأحداث.','م. كريم فؤاد','مدرب برمجة · 128 طالب',120,4.6,94,2,'مبتدئ',true),
  ('english-basics','languages','الإنجليزية من الصفر — المستوى الأول','أساسيات النطق والكلمات والجمل اللي تحتاجها كل يوم، بشرح عربي بسيط.','أ. سارة علي','مدربة لغات · 340 طالب',100,4.9,340,2,'مبتدئ',true),
  ('english-conversation','languages','محادثة إنجليزي — تتكلم بثقة','تدريبات محادثة قصيرة تخليك تتكلم من غير خوف، مع تصحيح للأخطاء الشائعة.','أ. سارة علي','مدربة لغات · 340 طالب',0,4.7,156,1.5,'متوسط',true),
  ('graphic-design-start','design','مبادئ التصميم الجرافيكي','تعرف أدوات المصمم، الألوان، والخطوط، وتعمل أول تصميم ليك على كانفا.','أ. متى حسن','مدرب تصميم · 176 طالب',0,4.8,176,2,'مبتدئ',true),
  ('social-design','design','تصميم بوستات السوشيال ميديا','بوستات وكوفرات وشعارات بسيطة تشتغل عليها على الموبايل في دقايق.','أ. متى حسن','مدرب تصميم · 176 طالب',130,4.5,88,1.5,'مبتدئ',true),
  ('digital-marketing','marketing','التسويق الرقمي من الصفر','من أول فكرة لحد حملة إعلانية شغالة: الجمهور، المحتوى، والإعلانات المدفوعة.','أ. يوسف عبد الرحمن','مدرب تسويق · 265 طالب',200,4.7,265,2.5,'مبتدئ',true),
  ('content-marketing','marketing','التسويق بالمحتوى','تكتب محتوى الناس تحبه وتتابعه، وتخطط لبوستات شهر كامل في ساعة.','أ. يوسف عبد الرحمن','مدرب تسويق · 265 طالب',0,4.4,71,1,'مبتدئ',true),
  ('accounting-basics','accounting','المحاسبة المالية للمبتدئين','من الصفر: القيود، الحسابات، والميزان، بأمثلة من شغل حقيقي.','أ. هدى سيد','مدربة محاسبة · 140 طالب',180,4.8,140,3,'مبتدئ',true),
  ('excel-accounting','accounting','الإكسل للمحاسب','معادلات وجداول تخلي شغلك المحاسبي أسرع وأقل أخطاء.','أ. هدى سيد','مدربة محاسبة · 140 طالب',0,4.6,96,1.5,'مبتدئ',true),
  ('self-confidence','selfdev','الثقة بالنفس و تقدير الذات','تفهم سبب اهتزاز ثقتك، وتطلع بخطوات عملية ترفع تقديرك لنفسك.','د. محمد الخالدي','مدرب تنمية بشرية · 410 طالب',0,4.9,410,1.5,'عام',true),
  ('time-management','selfdev','إدارة الوقت وتنظيم يومك','أدوات بسيطة ترتب بيها يومك وتخلص شغلك من غير ما تتوتر.','د. محمد الخالدي','مدرب تنمية بشرية · 410 طالب',90,4.5,132,1,'عام',true),
  ('sewing-basics','crafts','الخياطة للمبتدئين — الباترون','من إمساك المقص لأول باترون كامل، خطوة بخطوة وبأدوات بسيطة.','أ. نور الهدى سيد','مدربة خياطة · 58 طالب',120,4.8,58,2,'مبتدئ',true),
  ('woodwork-start','crafts','النجارة — أول مشروع','تتعرف على أدوات النجارة وتعمل مشروع خشب صغير بإيدك.','أ. نور الهدى سيد','مدربة خياطة · 58 طالب',100,4.6,41,1.5,'مبتدئ',true),
  ('phone-repair','crafts','صيانة الموبايل — الأساسيات','تشخيص أعطال الموبايل وتغيير الشاشة والبطارية بأمان.','أ. نور الهدى سيد','مدربة خياطة · 58 طالب',150,4.7,63,2,'مبتدئ',true)
on conflict (slug) do update set title=excluded.title, description=excluded.description, price_egp=excluded.price_egp, instructor_name=excluded.instructor_name;

-- الدروس
-- أساسيات البرمجة — بايثون من الصفر
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'مقدمة في بايثون','kqtD5dpn9C8',18,true),
    (2,'المتغيرات وأنواع البيانات','rfscVS0vtbw',22,false),
    (3,'الشروط والحلقات','PkZNo7MFNFg',18,false),
    (4,'الدوال والمكتبات','HXV3zeQKqGY',16,false),
    (5,'القوائم والقواميس','7S_tz1z_5bA',20,false),
    (6,'الملفات والمدخلات','W6NZfCO5SIk',17,false),
    (7,'الأخطاء ومعالجتها','hdI2bqOjy3c',15,false),
    (8,'البرمجة الكائنية','Ke90Tje7VS0',24,false),
    (9,'مشروع: آلة حاسبة','zJSY8tbf_ys',26,false),
    (10,'مشروع: تنظيم الملفات','mU6anWqZJcc',22,false),
    (11,'مقدمة في قواعد البيانات','HXV3zeQKqGY',20,false),
    (12,'خطوتك الجاية في البرمجة','aircAruvnKk',12,false)
  ) as v(pos,title,yt,mins,free)
where slug='python-from-zero'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- تطوير الويب — HTML و CSS من الأول
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'شكل صفحة الويب','UB1O30fR-EE',22,true),
    (2,'تنسيق الصفحة بـ CSS','yfoY53QXEnI',20,false),
    (3,'التخطيط والمسافات','mU6anWqZJcc',28,false),
    (4,'تصميم متوافق مع الموبايل','zJSY8tbf_ys',25,false),
    (5,'ألوان وخطوط','hdI2bqOjy3c',19,false),
    (6,'صفحة كاملة من الأول للآخر','W6NZfCO5SIk',30,false)
  ) as v(pos,title,yt,mins,free)
where slug='web-frontend'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- جافاسكريبت — أول خطوة
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'إيه هي جافاسكريبت','PkZNo7MFNFg',18,true),
    (2,'المتغيرات والشروط','W6NZfCO5SIk',21,false),
    (3,'الدوال والأحداث','hdI2bqOjy3c',19,false),
    (4,'مشروع صغير: قائمة مهام','zJSY8tbf_ys',24,false)
  ) as v(pos,title,yt,mins,free)
where slug='js-first-steps'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- الإنجليزية من الصفر — المستوى الأول
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'النطق والحروف','-w78TA8VHFk',22,true),
    (2,'كلمات كل يوم','hWU8VZPBEoQ',20,false),
    (3,'جمل التعارف','-w78TA8VHFk',18,false),
    (4,'أسئلة وأجوبة بسيطة','hWU8VZPBEoQ',19,false)
  ) as v(pos,title,yt,mins,free)
where slug='english-basics'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- محادثة إنجليزي — تتكلم بثقة
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'تبدأ المحادثة إزاي','hWU8VZPBEoQ',17,true),
    (2,'في الشغل والمقابلة','-w78TA8VHFk',21,false),
    (3,'على التليفون','hWU8VZPBEoQ',16,false)
  ) as v(pos,title,yt,mins,free)
where slug='english-conversation'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- مبادئ التصميم الجرافيكي
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'تعمل تصميم منين','7ZUqRRyOaDI',15,true),
    (2,'أساسيات كانفا','-vUzoYx3CT4',24,false),
    (3,'الألوان والخطوط','GQS7wPujL2k',20,false),
    (4,'أول تصميم كامل','-vUzoYx3CT4',22,false)
  ) as v(pos,title,yt,mins,free)
where slug='graphic-design-start'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- تصميم بوستات السوشيال ميديا
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'مقاسات السوشيال','GQS7wPujL2k',18,true),
    (2,'بوست إعلاني','-vUzoYx3CT4',20,false),
    (3,'شعار بسيط','7ZUqRRyOaDI',17,false)
  ) as v(pos,title,yt,mins,free)
where slug='social-design'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- التسويق الرقمي من الصفر
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'التسويق الرقمي إيه','6PMFfbxq8nc',18,true),
    (2,'تعرف جمهورك','4ricNvHHL5o',22,false),
    (3,'السوشيال ميديا ماركتنج','EKoZPW2klRs',20,false),
    (4,'الإعلانات المدفوعة','aw5k-eCRTUY',24,false),
    (5,'تقيس النتيجة','nU-IIXBWlS4',19,false)
  ) as v(pos,title,yt,mins,free)
where slug='digital-marketing'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- التسويق بالمحتوى
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'خطة محتوى شهر','nU-IIXBWlS4',16,true),
    (2,'كتابة بوست يجيب تفاعل','4ricNvHHL5o',18,false)
  ) as v(pos,title,yt,mins,free)
where slug='content-marketing'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- المحاسبة المالية للمبتدئين
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'مدخل للمحاسبة','zz3vxKV2L8A',20,true),
    (2,'تسجيل القيود','19-pkAAmGVE',24,false),
    (3,'الحسابات والميزان','4orOBPXwkiw',22,false),
    (4,'قوائم مالية بسيطة','A7M2AwuPdOI',26,false)
  ) as v(pos,title,yt,mins,free)
where slug='accounting-basics'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- الإكسل للمحاسب
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'المعادلات الأساسية','19-pkAAmGVE',18,true),
    (2,'جدول مصروفات','4orOBPXwkiw',17,false),
    (3,'تقرير شهري','A7M2AwuPdOI',19,false)
  ) as v(pos,title,yt,mins,free)
where slug='excel-accounting'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- الثقة بالنفس و تقدير الذات
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'ليه ثقتك بتتهز','DGAKF5_QHOM',24,true),
    (2,'تكلم نفسك صح','DGAKF5_QHOM',20,false),
    (3,'خطة ٣٠ يوم','DGAKF5_QHOM',18,false)
  ) as v(pos,title,yt,mins,free)
where slug='self-confidence'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- إدارة الوقت وتنظيم يومك
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'تحدد أولوياتك','DGAKF5_QHOM',15,true),
    (2,'خطة الأسبوع','DGAKF5_QHOM',17,false)
  ) as v(pos,title,yt,mins,free)
where slug='time-management'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- الخياطة للمبتدئين — الباترون
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'الباترون إيه','4JVEJ1d1M5Q',21,true),
    (2,'أساسيات الخياطة','Cj7tKZYv18Y',24,false),
    (3,'أول قطعة كاملة','Cj7tKZYv18Y',26,false)
  ) as v(pos,title,yt,mins,free)
where slug='sewing-basics'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- النجارة — أول مشروع
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'أدوات النجارة','N6A1_LcbDRs',22,true),
    (2,'أول مشروع خشب','N6A1_LcbDRs',25,false)
  ) as v(pos,title,yt,mins,free)
where slug='woodwork-start'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;

-- صيانة الموبايل — الأساسيات
insert into public.lessons (course_id,position,title,youtube_id,duration_minutes,is_free_preview)
select id, v.pos, v.title, v.yt, v.mins, v.free from public.courses,
  (values
    (1,'أدوات الصيانة','2C6ABUcZTCc',20,true),
    (2,'تشخيص العطل','DR7oe8NtVFg',24,false),
    (3,'تغيير شاشة','2C6ABUcZTCc',22,false)
  ) as v(pos,title,yt,mins,free)
where slug='phone-repair'
on conflict (course_id,position) do update set title=excluded.title, youtube_id=excluded.youtube_id, duration_minutes=excluded.duration_minutes;



-- تم. بعد كده افتح Authentication واقفل Confirm email لو عايز الطالب يدخل على طول.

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
notify pgrst, 'reload schema';
