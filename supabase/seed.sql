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

