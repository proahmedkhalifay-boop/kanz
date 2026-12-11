-- أسئلة مبدئية لأي كورس لسه من غير أسئلة، عشان الشهادات تفضل شغالة.
-- آمن لو اتشغّل أكتر من مرة. آخر سطر بيرجع 1.
insert into public.quiz_questions (course_slug, position, question, options, correct_index)
select c.slug, v.pos, v.q, v.opts::jsonb, v.a
from public.courses c
cross join (values
  (1, 'إيه أهم حاجة تبدأ بيها الدرس؟', '["تحدد هدفك","تفتح الفيديو وتقعد","تشتري كورس تاني"]', 0),
  (2, 'أفضل طريقة تثبت المعلومة؟', '["تسمعها مرة","تطبقها بإيدك","تقراها بسرعة"]', 1),
  (3, 'لو وقفت في نقطة مش فاهمها؟', '["تسيب الكورس","تسأل أو تراجع الدرس","تكمّل وتنساها"]', 1)
) as v(pos, q, opts, a)
where not exists (select 1 from public.quiz_questions q where q.course_slug = c.slug);
select case when (select count(*) from public.quiz_questions) > 0 then 1 else 0 end as quiz_seeded;
