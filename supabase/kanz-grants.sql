-- ============================================================
--  كنوز — تصريح الوصول للجداول (خطوة ناقصة من الملف الأول)
--  Supabase > SQL Editor > New query > الصق كله > Run
--  آمن لو اتشغّل أكتر من مرة.
-- ============================================================

grant usage on schema public to anon, authenticated;

-- كل الزوار يقرأوا المجالات والكورسات والدروس
grant select on public.categories to anon, authenticated;
grant select on public.courses    to anon, authenticated;
grant select on public.lessons    to anon, authenticated;

-- الطلاب بس (وقواعد الأمان RLS هي اللي بتحدد مين يشوف إيه)
grant select, insert, update on public.profiles        to authenticated;
grant select, insert         on public.enrollments     to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;

-- تحديث كاش الـ API بعد التصريح
notify pgrst, 'reload schema';
