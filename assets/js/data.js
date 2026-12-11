/* كنوز — بيانات التجربة (seed). تُستبدل ببيانات Supabase لما تتوصل. */
window.KANZ_DATA = (function () {
  const categories = [
    { slug: 'programming', name: 'برمجة',        icon: 'code',      color: '#247C75', count: 24 },
    { slug: 'languages',   name: 'لغات',         icon: 'globe',     color: '#D6AC55', count: 18 },
    { slug: 'design',      name: 'تصميم',        icon: 'pencil',    color: '#D6AC55', count: 12 },
    { slug: 'marketing',   name: 'تسويق',        icon: 'megaphone', color: '#247C75', count: 9  },
    { slug: 'accounting',  name: 'محاسبة',       icon: 'calc',      color: '#247C75', count: 7  },
    { slug: 'selfdev',     name: 'تنمية بشرية',  icon: 'person',    color: '#D6AC55', count: 11 },
    { slug: 'crafts',      name: 'حرف ومهن',     icon: 'brush',     color: '#247C75', count: 6  }
  ];

  const L = (t, yt, m) => ({ t, yt, m });

  const courses = [
    {
      slug: 'python-from-zero', cat: 'programming',
      title: 'أساسيات البرمجة — بايثون من الصفر',
      instructor: { name: 'م. كريم فؤاد', bio: 'مدرب برمجة · 128 طالب', initial: 'ك', color: '#D6AC55' },
      rating: 4.8, students: 128, hours: 4, price: 0, level: 'مبتدئ',
      desc: 'تبدأ من الصفر خالص: تعرف إيه هي البرمجة، وتكتب أول سطر كود، وتوصل لبناء برنامج صغير كامل بنفسك.',
      lessons: [
        L('مقدمة في بايثون', 'kqtD5dpn9C8', 18),
        L('المتغيرات وأنواع البيانات', 'rfscVS0vtbw', 22),
        L('الشروط والحلقات', 'PkZNo7MFNFg', 18),
        L('الدوال والمكتبات', 'HXV3zeQKqGY', 16),
        L('القوائم والقواميس', '7S_tz1z_5bA', 20),
        L('الملفات والمدخلات', 'W6NZfCO5SIk', 17),
        L('الأخطاء ومعالجتها', 'hdI2bqOjy3c', 15),
        L('البرمجة الكائنية', 'Ke90Tje7VS0', 24),
        L('مشروع: آلة حاسبة', 'zJSY8tbf_ys', 26),
        L('مشروع: تنظيم الملفات', 'mU6anWqZJcc', 22),
        L('مقدمة في قواعد البيانات', 'HXV3zeQKqGY', 20),
        L('خطوتك الجاية في البرمجة', 'aircAruvnKk', 12)
      ]
    },
    {
      slug: 'web-frontend', cat: 'programming',
      title: 'تطوير الويب — HTML و CSS من الأول',
      instructor: { name: 'أ. منى سيد', bio: 'مدربة تطوير ويب · 210 طالب', initial: 'م', color: '#247C75' },
      rating: 4.7, students: 210, hours: 3, price: 150, level: 'مبتدئ',
      desc: 'تبني أول صفحة ويب بإيدك: هيكل HTML، تنسيق CSS، وتصميم يشتغل على الموبايل.',
      lessons: [
        L('شكل صفحة الويب', 'UB1O30fR-EE', 22),
        L('تنسيق الصفحة بـ CSS', 'yfoY53QXEnI', 20),
        L('التخطيط والمسافات', 'mU6anWqZJcc', 28),
        L('تصميم متوافق مع الموبايل', 'zJSY8tbf_ys', 25),
        L('ألوان وخطوط', 'hdI2bqOjy3c', 19),
        L('صفحة كاملة من الأول للآخر', 'W6NZfCO5SIk', 30)
      ]
    },
    {
      slug: 'js-first-steps', cat: 'programming',
      title: 'جافاسكريبت — أول خطوة',
      instructor: { name: 'م. كريم فؤاد', bio: 'مدرب برمجة · 128 طالب', initial: 'ك', color: '#D6AC55' },
      rating: 4.6, students: 94, hours: 2, price: 120, level: 'مبتدئ',
      desc: 'تخلي صفحتك تتحرك وتتفاعل مع المستخدم: متغيرات، شروط، دوال، وأحداث.',
      lessons: [
        L('إيه هي جافاسكريبت', 'PkZNo7MFNFg', 18),
        L('المتغيرات والشروط', 'W6NZfCO5SIk', 21),
        L('الدوال والأحداث', 'hdI2bqOjy3c', 19),
        L('مشروع صغير: قائمة مهام', 'zJSY8tbf_ys', 24)
      ]
    },
    {
      slug: 'english-basics', cat: 'languages',
      title: 'الإنجليزية من الصفر — المستوى الأول',
      instructor: { name: 'أ. سارة علي', bio: 'مدربة لغات · 340 طالب', initial: 'س', color: '#D6AC55' },
      rating: 4.9, students: 340, hours: 2, price: 100, level: 'مبتدئ',
      desc: 'أساسيات النطق والكلمات والجمل اللي تحتاجها كل يوم، بشرح عربي بسيط.',
      lessons: [
        L('النطق والحروف', '-w78TA8VHFk', 22),
        L('كلمات كل يوم', 'hWU8VZPBEoQ', 20),
        L('جمل التعارف', '-w78TA8VHFk', 18),
        L('أسئلة وأجوبة بسيطة', 'hWU8VZPBEoQ', 19)
      ]
    },
    {
      slug: 'english-conversation', cat: 'languages',
      title: 'محادثة إنجليزي — تتكلم بثقة',
      instructor: { name: 'أ. سارة علي', bio: 'مدربة لغات · 340 طالب', initial: 'س', color: '#D6AC55' },
      rating: 4.7, students: 156, hours: 1.5, price: 0, level: 'متوسط',
      desc: 'تدريبات محادثة قصيرة تخليك تتكلم من غير خوف، مع تصحيح للأخطاء الشائعة.',
      lessons: [
        L('تبدأ المحادثة إزاي', 'hWU8VZPBEoQ', 17),
        L('في الشغل والمقابلة', '-w78TA8VHFk', 21),
        L('على التليفون', 'hWU8VZPBEoQ', 16)
      ]
    },
    {
      slug: 'graphic-design-start', cat: 'design',
      title: 'مبادئ التصميم الجرافيكي',
      instructor: { name: 'أ. متى حسن', bio: 'مدرب تصميم · 176 طالب', initial: 'م', color: '#D6AC55' },
      rating: 4.8, students: 176, hours: 2, price: 0, level: 'مبتدئ',
      desc: 'تعرف أدوات المصمم، الألوان، والخطوط، وتعمل أول تصميم ليك على كانفا.',
      lessons: [
        L('تعمل تصميم منين', '7ZUqRRyOaDI', 15),
        L('أساسيات كانفا', '-vUzoYx3CT4', 24),
        L('الألوان والخطوط', 'GQS7wPujL2k', 20),
        L('أول تصميم كامل', '-vUzoYx3CT4', 22)
      ]
    },
    {
      slug: 'social-design', cat: 'design',
      title: 'تصميم بوستات السوشيال ميديا',
      instructor: { name: 'أ. متى حسن', bio: 'مدرب تصميم · 176 طالب', initial: 'م', color: '#D6AC55' },
      rating: 4.5, students: 88, hours: 1.5, price: 130, level: 'مبتدئ',
      desc: 'بوستات وكوفرات وشعارات بسيطة تشتغل عليها على الموبايل في دقايق.',
      lessons: [
        L('مقاسات السوشيال', 'GQS7wPujL2k', 18),
        L('بوست إعلاني', '-vUzoYx3CT4', 20),
        L('شعار بسيط', '7ZUqRRyOaDI', 17)
      ]
    },
    {
      slug: 'digital-marketing', cat: 'marketing',
      title: 'التسويق الرقمي من الصفر',
      instructor: { name: 'أ. يوسف عبد الرحمن', bio: 'مدرب تسويق · 265 طالب', initial: 'ي', color: '#247C75' },
      rating: 4.7, students: 265, hours: 2.5, price: 200, level: 'مبتدئ',
      desc: 'من أول فكرة لحد حملة إعلانية شغالة: الجمهور، المحتوى، والإعلانات المدفوعة.',
      lessons: [
        L('التسويق الرقمي إيه', '6PMFfbxq8nc', 18),
        L('تعرف جمهورك', '4ricNvHHL5o', 22),
        L('السوشيال ميديا ماركتنج', 'EKoZPW2klRs', 20),
        L('الإعلانات المدفوعة', 'aw5k-eCRTUY', 24),
        L('تقيس النتيجة', 'nU-IIXBWlS4', 19)
      ]
    },
    {
      slug: 'content-marketing', cat: 'marketing',
      title: 'التسويق بالمحتوى',
      instructor: { name: 'أ. يوسف عبد الرحمن', bio: 'مدرب تسويق · 265 طالب', initial: 'ي', color: '#247C75' },
      rating: 4.4, students: 71, hours: 1, price: 0, level: 'مبتدئ',
      desc: 'تكتب محتوى الناس تحبه وتتابعه، وتخطط لبوستات شهر كامل في ساعة.',
      lessons: [
        L('خطة محتوى شهر', 'nU-IIXBWlS4', 16),
        L('كتابة بوست يجيب تفاعل', '4ricNvHHL5o', 18)
      ]
    },
    {
      slug: 'accounting-basics', cat: 'accounting',
      title: 'المحاسبة المالية للمبتدئين',
      instructor: { name: 'أ. هدى سيد', bio: 'مدربة محاسبة · 140 طالب', initial: 'ه', color: '#247C75' },
      rating: 4.8, students: 140, hours: 3, price: 180, level: 'مبتدئ',
      desc: 'من الصفر: القيود، الحسابات، والميزان، بأمثلة من شغل حقيقي.',
      lessons: [
        L('مدخل للمحاسبة', 'zz3vxKV2L8A', 20),
        L('تسجيل القيود', '19-pkAAmGVE', 24),
        L('الحسابات والميزان', '4orOBPXwkiw', 22),
        L('قوائم مالية بسيطة', 'A7M2AwuPdOI', 26)
      ]
    },
    {
      slug: 'excel-accounting', cat: 'accounting',
      title: 'الإكسل للمحاسب',
      instructor: { name: 'أ. هدى سيد', bio: 'مدربة محاسبة · 140 طالب', initial: 'ه', color: '#247C75' },
      rating: 4.6, students: 96, hours: 1.5, price: 0, level: 'مبتدئ',
      desc: 'معادلات وجداول تخلي شغلك المحاسبي أسرع وأقل أخطاء.',
      lessons: [
        L('المعادلات الأساسية', '19-pkAAmGVE', 18),
        L('جدول مصروفات', '4orOBPXwkiw', 17),
        L('تقرير شهري', 'A7M2AwuPdOI', 19)
      ]
    },
    {
      slug: 'self-confidence', cat: 'selfdev',
      title: 'الثقة بالنفس و تقدير الذات',
      instructor: { name: 'د. محمد الخالدي', bio: 'مدرب تنمية بشرية · 410 طالب', initial: 'م', color: '#D6AC55' },
      rating: 4.9, students: 410, hours: 1.5, price: 0, level: 'عام',
      desc: 'تفهم سبب اهتزاز ثقتك، وتطلع بخطوات عملية ترفع تقديرك لنفسك.',
      lessons: [
        L('ليه ثقتك بتتهز', 'DGAKF5_QHOM', 24),
        L('تكلم نفسك صح', 'DGAKF5_QHOM', 20),
        L('خطة ٣٠ يوم', 'DGAKF5_QHOM', 18)
      ]
    },
    {
      slug: 'time-management', cat: 'selfdev',
      title: 'إدارة الوقت وتنظيم يومك',
      instructor: { name: 'د. محمد الخالدي', bio: 'مدرب تنمية بشرية · 410 طالب', initial: 'م', color: '#D6AC55' },
      rating: 4.5, students: 132, hours: 1, price: 90, level: 'عام',
      desc: 'أدوات بسيطة ترتب بيها يومك وتخلص شغلك من غير ما تتوتر.',
      lessons: [
        L('تحدد أولوياتك', 'DGAKF5_QHOM', 15),
        L('خطة الأسبوع', 'DGAKF5_QHOM', 17)
      ]
    },
    {
      slug: 'sewing-basics', cat: 'crafts',
      title: 'الخياطة للمبتدئين — الباترون',
      instructor: { name: 'أ. نور الهدى سيد', bio: 'مدربة خياطة · 58 طالب', initial: 'ن', color: '#247C75' },
      rating: 4.8, students: 58, hours: 2, price: 120, level: 'مبتدئ',
      desc: 'من إمساك المقص لأول باترون كامل، خطوة بخطوة وبأدوات بسيطة.',
      lessons: [
        L('الباترون إيه', '4JVEJ1d1M5Q', 21),
        L('أساسيات الخياطة', 'Cj7tKZYv18Y', 24),
        L('أول قطعة كاملة', 'Cj7tKZYv18Y', 26)
      ]
    },
    {
      slug: 'woodwork-start', cat: 'crafts',
      title: 'النجارة — أول مشروع',
      instructor: { name: 'أ. نور الهدى سيد', bio: 'مدربة خياطة · 58 طالب', initial: 'ن', color: '#247C75' },
      rating: 4.6, students: 41, hours: 1.5, price: 100, level: 'مبتدئ',
      desc: 'تتعرف على أدوات النجارة وتعمل مشروع خشب صغير بإيدك.',
      lessons: [
        L('أدوات النجارة', 'N6A1_LcbDRs', 22),
        L('أول مشروع خشب', 'N6A1_LcbDRs', 25)
      ]
    },
    {
      slug: 'phone-repair', cat: 'crafts',
      title: 'صيانة الموبايل — الأساسيات',
      instructor: { name: 'أ. نور الهدى سيد', bio: 'مدربة خياطة · 58 طالب', initial: 'ن', color: '#247C75' },
      rating: 4.7, students: 63, hours: 2, price: 150, level: 'مبتدئ',
      desc: 'تشخيص أعطال الموبايل وتغيير الشاشة والبطارية بأمان.',
      lessons: [
        L('أدوات الصيانة', '2C6ABUcZTCc', 20),
        L('تشخيص العطل', 'DR7oe8NtVFg', 24),
        L('تغيير شاشة', '2C6ABUcZTCc', 22)
      ]
    }
  ];

  /* تقدّم تجريبي للطالب في وضع التجربة */
  const demoProgress = {
    'python-from-zero': [0, 1, 2, 3],
    'english-basics': [0]
  };
  const demoUser = { id: 'demo-user', name: 'أحمد', email: 'ahmed@example.com' };

  return { categories, courses, demoProgress, demoUser };
})();
