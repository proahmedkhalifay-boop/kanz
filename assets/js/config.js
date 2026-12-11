/* إعدادات الاتصال بـ Supabase.
   القيمتين دول مفتاحين عامين (publishable) وآمنين في الواجهة:
   الحماية الحقيقية في قواعد الأمان (RLS) اللي في supabase/kanz-setup.sql.
   سيبهم فاضيين لو عايز ترجع لوضع التجربة (بيانات محلية). */
window.KANZ_CONFIG = {
  SUPABASE_URL: 'https://lkzorexopberfvravdjv.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_sC7bQfcOKapedX7hoLDFnQ_hMe5kSSY',
  SUPPORT_CONTACT: 'واتساب الدعم',
  APP_VERSION: '1.0.0 — مرحلة ١'
};
