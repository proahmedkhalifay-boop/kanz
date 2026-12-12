/* كنوز — طبقة البيانات.
   وضعين: تجربة (localStorage + بيانات data.js) و لايف (Supabase).
   كل الدوال بترجع Promise عشان الشاشات متفرقش. */
window.KANZ = (function () {
  const cfg = window.KANZ_CONFIG || {};
  const LIVE = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const K = { user: 'kanz:user', prog: 'kanz:progress', enr: 'kanz:enroll' };
  const D = window.KANZ_DATA;

  const read = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch (e) { return fb; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const fail = (m) => { throw new Error(m); };

  /* ---------------- وضع التجربة ---------------- */
  const demo = {
    init() {
      if (!localStorage.getItem(K.prog)) write(K.prog, D.demoProgress);
      if (!localStorage.getItem(K.enr)) write(K.enr, ['python-from-zero', 'english-basics']);
      /* وضع التجربة بيدخل بحساب جاهز عشان تقدر تشوف الشاشات على طول.
         زوّد ?guest في اللينك عشان تشوف شاشة الدخول. */
      if (!localStorage.getItem(K.user) && location.search.indexOf('guest') === -1) write(K.user, D.demoUser);
    },
    user() { return read(K.user, null); },
    async signUp({ name, email, password, role }) {
      if (!name || name.trim().length < 3) fail('اكتب اسمك بالكامل (٣ حروف على الأقل).');
      if (!/^\S+@\S+\.\S+$/.test(email || '')) fail('الإيميل مش مظبوط. اكتبه بالشكل ده: name@mail.com');
      if (!password || password.length < 6) fail('الباسورد لازم ٦ حروف أو أرقام على الأقل.');
      try { localStorage.setItem('kanz:role', role === 'teacher' ? 'teacher' : 'student'); } catch (e) { }
      const u = { id: 'demo-' + Date.now(), name: name.trim(), email: email.trim(), role: role === 'teacher' ? 'teacher' : 'student', created: new Date().toISOString() };
      write(K.user, u);
      return u;
    },
    async signIn({ email, password }) {
      const u = read(K.user, null);
      if (!u) fail('مفيش حساب مسجل على الجهاز ده. اعمل حساب جديد الأول.');
      if (u.email !== (email || '').trim()) fail('الإيميل ده مش هو اللي سجلت بيه.');
      if (!password || password.length < 6) fail('الباسورد لازم ٦ حروف أو أرقام على الأقل.');
      return u;
    },
    signOut() { localStorage.removeItem(K.user); },
    async resetPassword() { fail('إرسال لينك الاستعادة محتاج قاعدة البيانات متوصلة. جرّب تاني بعد ما نفعّل Supabase.'); },
    async setPassword() { fail('تغيير الباسورد محتاج قاعدة البيانات متوصلة.'); },
    categories() { return D.categories.map(c => ({ ...c, count: D.courses.filter(x => x.cat === c.slug).length || c.count })); },
    courses(cat) { return D.courses.filter(c => !cat || c.cat === cat); },
    course(slug) { return D.courses.find(c => c.slug === slug) || null; },
    enrolls() { return read(K.enr, []); },
    isEnrolled(slug) { return read(K.enr, []).includes(slug); },
    enroll(slug) { const e = read(K.enr, []); if (!e.includes(slug)) { e.push(slug); write(K.enr, e); } },
    done(slug) { return read(K.prog, {})[slug] || []; },
    complete(slug, idx) {
      const p = read(K.prog, {}); const a = p[slug] || [];
      if (!a.includes(idx)) { a.push(idx); p[slug] = a; write(K.prog, p); }
      const e = read(K.enr, []); if (!e.includes(slug)) { e.push(slug); write(K.enr, e); }
    },
    /* ---------- لوحة التحكم (وضع التجربة) ---------- */
    adminRows() {
      let rows = read('kanz:admin', null);
      if (!rows) {
        rows = D.courses.map((c, i) => ({
          id: 'demo-' + i, slug: c.slug, category_slug: c.cat, title: c.title, description: c.desc,
          instructor_name: c.instructor.name, instructor_bio: c.instructor.bio, price_egp: c.price, price: FREE ? 0 : c.price,
          rating: c.rating, students_count: c.students, duration_hours: c.hours, level: c.level,
          published: true, status: 'published', instructor_id: null, created_at: new Date().toISOString(),
          lessons: c.lessons.map((l, j) => ({ id: 'demo-' + i + '-' + j, position: j + 1, title: l.t, youtube_id: l.yt, duration_minutes: l.m, is_free_preview: j === 0 }))
        }));
        write('kanz:admin', rows);
      }
      return rows;
    },
    isOwner() { return location.search.indexOf('owner') > -1; },
    async adminStats() {
      const rows = demo.adminRows();
      return { courses: rows.length, lessons: rows.reduce((a, c) => a + c.lessons.length, 0),
        students: 2468, cats: D.categories.length,
        today: { students: 36, done: 412, enrolls: 58 } };
    },
    async adminCourses() { return demo.adminRows().map(c => ({ ...c, lessons_count: c.lessons.length })); },
    async adminCourse(slug) { const c = demo.adminRows().find(x => x.slug === slug); return c ? JSON.parse(JSON.stringify(c)) : null; },
    async saveCourse(payload, isNew) {
      const rows = demo.adminRows();
      if (isNew) { rows.unshift({ ...payload, created_at: new Date().toISOString(), lessons: [], rating: 0, students_count: 0, id: 'demo-' + Date.now() }); }
      else { const i = rows.findIndex(x => x.slug === payload.slug); if (i > -1) rows[i] = { ...rows[i], ...payload }; }
      write('kanz:admin', rows); return true;
    },
    async deleteCourse(slug) { write('kanz:admin', demo.adminRows().filter(x => x.slug !== slug)); },
    async saveLesson(payload, isNew) {
      const rows = demo.adminRows(); const c = rows.find(x => x.slug === payload.course_slug);
      if (!c) fail('الكورس مش موجود.');
      if (isNew) { c.lessons.push({ ...payload, id: 'demo-l' + Date.now(), position: c.lessons.length + 1 }); }
      else { const i = c.lessons.findIndex(x => x.id === payload.id); if (i > -1) c.lessons[i] = { ...c.lessons[i], ...payload }; }
      write('kanz:admin', rows); return true;
    },
    async deleteLesson(payload) {
      const rows = demo.adminRows(); const c = rows.find(x => x.slug === payload.course_slug);
      if (c) { c.lessons = c.lessons.filter(x => x.id !== payload.id).map((x, i) => ({ ...x, position: i + 1 })); write('kanz:admin', rows); }
    },
    async deleteUser() { fail('حذف الحسابات بيشتغل على قاعدة البيانات بس.'); },
    async suspendUser() { fail('الإيقاف بيشتغل على قاعدة البيانات بس.'); },
    async reactivateUser() { fail('الإيقاف بيشتغل على قاعدة البيانات بس.'); },
    async adminStudents() {
      const now = Date.now();
      return [{ id: 's1', full_name: 'منة محمود', created_at: new Date(now - 3e6).toISOString() },
        { id: 's2', full_name: 'يوسف عادل', created_at: new Date(now - 9e6).toISOString() },
        { id: 's3', full_name: 'سلمى حسن', created_at: new Date(now - 26e6).toISOString() }];
    },
    async adminCategories() {
      return D.categories.map(c => ({ slug: c.slug, name_ar: c.name, icon: c.icon, color: c.color,
        count: demo.adminRows().filter(x => x.category_slug === c.slug).length }));
    },
    /* ---------- المعلمون (وضع التجربة) ---------- */
    profile() {
      let role = 'student'; try { role = localStorage.getItem('kanz:role') || 'student'; } catch (e) { }
      return { full_name: (demo.user() || {}).name || 'طالب كنوز', role: role };
    },
    async updateName(name) {
      const u = demo.user(); if (!u) fail('سجّل دخول الأول.');
      write(K.user, { ...u, name: String(name || '').trim() });
      return true;
    },
    /* ---------- ملفات الدروس (وضع التجربة) ---------- */
    async lessonFiles() { return []; },
    /* ---------- غلاف الكورس (وضع التجربة: الصورة بتتحفظ في المتصفح) ---------- */
    /* ---------- الكوبونات والإحصائيات (وضع التجربة) ---------- */
    async coupons() { try { return JSON.parse(localStorage.getItem('kanz:coupons') || '[]'); } catch (e) { return []; } },
    async saveCoupon(row, isNew) {
      const list = await demo.coupons();
      const code = String(row.code || '').trim().toUpperCase();
      if (!code) fail('اكتب كود الكوبون.');
      if (!row.percent || row.percent < 1 || row.percent > 100) fail('نسبة الخصم من ١ لـ ١٠٠.');
      const i = list.findIndex(x => x.code === code);
      const rec = { code: code, percent: row.percent, max_uses: row.max_uses || null, uses: i > -1 ? list[i].uses : 0, active: row.active !== false, expires_at: row.expires_at || null };
      if (i > -1) list[i] = rec; else list.push(rec);
      localStorage.setItem('kanz:coupons', JSON.stringify(list));
      return true;
    },
    async deleteCoupon(code) {
      const list = (await demo.coupons()).filter(x => x.code !== code);
      localStorage.setItem('kanz:coupons', JSON.stringify(list));
      return true;
    },
    async redeemCoupon(code) {
      const list = await demo.coupons();
      const c = list.find(x => x.code === String(code || '').trim().toUpperCase());
      if (!c) fail('الكود ده مش موجود.');
      if (!c.active) fail('الكوبون ده موقوف.');
      if (c.max_uses && c.uses >= c.max_uses) fail('الكوبون خلص.');
      return { ok: true, percent: c.percent, code: c.code };
    },
    async recordView() { return true; },
    async stats() { return { students: 0, courses: 0, lessons: 0, views: 0, top: [] }; },
    /* ---------- صفحة المعلم العامة (وضع التجربة) ---------- */
    async teacherPublic(id) {
      try { const m = JSON.parse(localStorage.getItem('kanz:teachers') || '{}'); return m[id] || null; } catch (e) { return null; }
    },
    async saveTeacherProfile(fields) {
      const u = demo.user(); if (!u) fail('سجّل دخول الأول.');
      const m = JSON.parse(localStorage.getItem('kanz:teachers') || '{}');
      m[u.id] = { ...(m[u.id] || { id: u.id, name: u.name || 'معلم' }), ...fields };
      localStorage.setItem('kanz:teachers', JSON.stringify(m));
      return true;
    },
    async uploadAvatar(file) {
      const u = demo.user(); if (!u) fail('سجّل دخول الأول.');
      if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '')) fail('اختار صورة JPG أو PNG أو WEBP.');
      if (file.size > 5 * 1024 * 1024) fail('أقصى حجم للصورة ٥ ميجا.');
      const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('مقدرناش نقرا الصورة')); r.readAsDataURL(file); });
      const m = JSON.parse(localStorage.getItem('kanz:teachers') || '{}');
      m[u.id] = { ...(m[u.id] || { id: u.id, name: u.name || 'معلم' }), avatar_path: url };
      localStorage.setItem('kanz:teachers', JSON.stringify(m));
      return url;
    },
    async removeAvatar() { const u = demo.user(); if (!u) return false; const m = JSON.parse(localStorage.getItem('kanz:teachers') || '{}'); if (m[u.id]) delete m[u.id].avatar_path; localStorage.setItem('kanz:teachers', JSON.stringify(m)); return true; },
    /* ---------- الإشعارات (وضع التجربة: المتصفح) ---------- */
    async notifications() {
      try { return JSON.parse(localStorage.getItem('kanz:notifs') || '[]'); } catch (e) { return []; }
    },
    async markNotifsRead(ids) {
      const list = await demo.notifications();
      const set = ids && ids.length ? ids : null;
      list.forEach(n => { if (!set || set.indexOf(n.id) > -1) n.read = true; });
      localStorage.setItem('kanz:notifs', JSON.stringify(list));
      return true;
    },
    /* ---------- تقييمات الكورسات (وضع التجربة: المتصفح) ---------- */
    async ratings() {
      const out = {}; try {
        const all = JSON.parse(localStorage.getItem('kanz:reviews') || '{}');
        Object.keys(all).forEach(k => {
          const list = (all[k] || []).filter(r => !r.hidden);
          if (list.length) out[k] = { avg: Math.round(list.reduce((a, r) => a + r.stars, 0) / list.length * 10) / 10, count: list.length };
        });
      } catch (e) { }
      return out;
    },
    async reviews(slug) {
      try {
        const all = JSON.parse(localStorage.getItem('kanz:reviews') || '{}');
        const u = demo.user();
        return (all[slug] || []).filter(r => !r.hidden).map(r => ({ id: r.id, name: r.name || 'طالب', stars: r.stars, body: r.body, created_at: r.created_at, mine: !!(u && r.user_id === u.id) }));
      } catch (e) { return []; }
    },
    async myReview(slug) {
      const u = demo.user(); if (!u) return null;
      try { const all = JSON.parse(localStorage.getItem('kanz:reviews') || '{}'); return (all[slug] || []).find(r => r.user_id === u.id) || null; } catch (e) { return null; }
    },
    async saveReview(slug, stars, body) {
      const u = demo.user(); if (!u) fail('سجّل دخول الأول.');
      const n = Math.max(1, Math.min(5, parseInt(stars, 10) || 0));
      if (!n) fail('اختار عدد النجوم الأول.');
      const all = JSON.parse(localStorage.getItem('kanz:reviews') || '{}');
      const list = all[slug] || [];
      const i = list.findIndex(r => r.user_id === u.id);
      const row = { id: 'rv' + Date.now(), user_id: u.id, name: u.name || 'طالب', stars: n, body: (body || '').trim(), created_at: new Date().toISOString(), hidden: false };
      if (i > -1) list[i] = { ...list[i], stars: n, body: row.body }; else list.push(row);
      all[slug] = list; localStorage.setItem('kanz:reviews', JSON.stringify(all));
      return true;
    },
    async hideReview(id, hidden) {
      const all = JSON.parse(localStorage.getItem('kanz:reviews') || '{}');
      Object.keys(all).forEach(k => { const r = (all[k] || []).find(x => x.id === id); if (r) r.hidden = !!hidden; });
      localStorage.setItem('kanz:reviews', JSON.stringify(all));
      return true;
    },
    async allReviews() {
      const all = JSON.parse(localStorage.getItem('kanz:reviews') || '{}'); const out = [];
      Object.keys(all).forEach(k => (all[k] || []).forEach(r => out.push({ ...r, course_slug: k })));
      return out.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    },
    async covers() {
      const out = {}; try { const m = JSON.parse(localStorage.getItem('kanz:covers-demo') || '{}'); Object.keys(m).forEach(k => { out[k] = m[k]; }); } catch (e) { }
      return out;
    },
    async uploadCover(slug, file) {
      const ok = /^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '');
      if (!ok) fail('اختار صورة JPG أو PNG أو WEBP.');
      if (file.size > 8 * 1024 * 1024) fail('أقصى حجم للصورة ٨ ميجا.');
      const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('مقدرناش نقرا الصورة')); r.readAsDataURL(file); });
      const m = JSON.parse(localStorage.getItem('kanz:covers-demo') || '{}'); m[slug] = url; localStorage.setItem('kanz:covers-demo', JSON.stringify(m));
      return url;
    },
    async deleteCover(slug) {
      const m = JSON.parse(localStorage.getItem('kanz:covers-demo') || '{}'); delete m[slug]; localStorage.setItem('kanz:covers-demo', JSON.stringify(m));
      return true;
    },
    async uploadLessonFile() { fail('رفع الملفات محتاج قاعدة البيانات متوصلة.'); },
    async deleteLessonFile() { fail('حذف الملفات محتاج قاعدة البيانات متوصلة.'); },
    async fileLink() { return ''; },
    /* ---------- ملاحظات الدرس (وضع التجربة) ---------- */
    async note(slug, i) { try { return localStorage.getItem('kanz:note:' + slug + ':' + i) || ''; } catch (e) { return ''; } },
    async saveNote(slug, i, body) { try { localStorage.setItem('kanz:note:' + slug + ':' + i, body); return true; } catch (e) { return false; } },
    async applyRefresh() { fail('التحديث ده بيشتغل على قاعدة البيانات بس.'); },
    /* ---------- أسئلة الاختبارات (وضع التجربة) ---------- */
    quiz(slug) { return null; },
    quizQuestions(slug) {
      const key = 'kanz:quiz:' + slug;
      let list = read(key, null);
      if (!list) {
        list = [
          { id: 'dq1', course_slug: slug, position: 1, question: 'إيه أهم حاجة تبدأ بيها الدرس؟', options: ['تحدد هدفك', 'تفتح الفيديو وتقعد', 'تشتري كورس تاني'], correct_index: 0 },
          { id: 'dq2', course_slug: slug, position: 2, question: 'أفضل طريقة تثبت المعلومة؟', options: ['تسمعها مرة', 'تطبقها بإيدك', 'تقراها بسرعة'], correct_index: 1 },
          { id: 'dq3', course_slug: slug, position: 3, question: 'لو وقفت في نقطة مش فاهمها؟', options: ['تسيب الكورس', 'تسأل أو تراجع الدرس', 'تكمّل وتنساها'], correct_index: 1 }
        ];
        write(key, list);
      }
      return list;
    },
    async saveQuizQuestion(row, isNew) {
      const key = 'kanz:quiz:' + row.course_slug;
      const list = demo.quizQuestions(row.course_slug);
      if (isNew) {
        list.push({ ...row, id: 'dq' + Date.now(), position: list.length + 1 });
      } else {
        const i = list.findIndex(x => x.id === row.id);
        if (i > -1) list[i] = { ...list[i], ...row };
      }
      write(key, list); return true;
    },
    async deleteQuizQuestion(id) {
      const keys = Object.keys(localStorage).filter(k => k.indexOf('kanz:quiz:') === 0);
      keys.forEach(k => write(k, read(k, []).filter(x => x.id !== id)));
      return true;
    },
    async moveLesson(courseSlug, lessonId, dir) {
      const c = (D.courses || []).find(x => x.slug === courseSlug);
      if (!c || !c.lessons) return false;
      const list = c.lessons.slice().sort((a, b) => a.position - b.position);
      const i = list.findIndex(x => x.id === lessonId); const j = i + (dir === 'up' ? -1 : 1);
      if (i < 0 || j < 0 || j >= list.length) return false;
      const a = list[i].position; list[i].position = list[j].position; list[j].position = a;
      c.lessons = list.sort((x, y) => x.position - y.position);
      return true;
    },
    async moveQuizQuestion(id, dir) {
      const keys = Object.keys(localStorage).filter(k => k.indexOf('kanz:quiz:') === 0);
      keys.forEach(k => {
        const list = read(k, []); const i = list.findIndex(x => x.id === id); const j = i + (dir === 'up' ? -1 : 1);
        if (i > -1 && j > -1 && j < list.length) { const a = list[i].position; list[i].position = list[j].position; list[j].position = a; list.sort((x, y) => x.position - y.position); write(k, list); }
      });
      return true;
    },
    async submitQuiz() { return null; },
    /* ---------- الشهادات (وضع التجربة) ---------- */
    async certificate(slug) {
      const u = demo.user(); if (!u) return null;
      return read('kanz:certs', []).find(x => x.slug === slug) || null;
    },
    async issueCertificate(slug) {
      const u = demo.user(); if (!u) fail('سجّل دخول الأول عشان تقدر تاخد شهادتك.');
      const c = D.courses.find(x => x.slug === slug); if (!c) fail('الكورس مش موجود.');
      const list = read('kanz:certs', []);
      let rec = list.find(x => x.slug === slug);
      if (!rec) {
        rec = { code: 'KZ-' + Math.random().toString(36).slice(2, 8).toUpperCase(), slug: slug, name: u.name, email: u.email, title: c.title, date: new Date().toISOString() };
        list.push(rec); write('kanz:certs', list);
      }
      return rec;
    },
    async verifyCertificate(code) {
      const k = String(code || '').trim().toUpperCase();
      return read('kanz:certs', []).find(x => x.code === k) || null;
    },
    teacherCourses() { return demo.adminRows().filter(x => !!x.instructor_id).map(c => ({ ...c, lessons_count: (c.lessons || []).length })); },
    async teacherStats() {
      const cs = demo.teacherCourses();
      return { total: cs.length, published: cs.filter(x => x.status === 'published').length,
        pending: cs.filter(x => x.status === 'pending').length,
        students: cs.reduce((a, c) => a + (c.students_count || 0), 0) };
    },
    async submitCourse(slug) {
      const rows = demo.adminRows(); const c = rows.find(x => x.slug === slug);
      if (c) { c.status = 'pending'; c.published = false; write('kanz:admin', rows); }
      return true;
    },
    async saveCategory(payload, isNew) {
      const list = D.categories;
      if (isNew) { if (list.some(c => c.slug === payload.slug)) fail('الرابط ده مستخدم.'); list.push({ slug: payload.slug, name: payload.name_ar, icon: payload.icon, color: payload.color }); }
      else { const c = list.find(x => x.slug === payload.slug); if (c) { c.name = payload.name_ar; c.icon = payload.icon; c.color = payload.color; } }
      return true;
    },
    async deleteCategory(slug) {
      const n = D.courses.filter(c => c.cat === slug).length;
      if (n) fail('المجال ده فيه ' + n + ' كورس. انقل الكورسات لمجال تاني الأول.');
      const i = D.categories.findIndex(c => c.slug === slug); if (i > -1) D.categories.splice(i, 1);
      return true;
    },
    async adminTeachers() { return [{ id: 't1', full_name: 'كريم فؤاد', email: 'karim@example.com', created_at: new Date().toISOString(), courses: demo.adminRows().filter(x => x.instructor_id).length, pending: 1, published: 0 }]; },
    async pendingCourses() {
      return demo.adminRows().filter(x => x.status === 'pending')
        .map(c => ({ ...c, lessons_count: (c.lessons || []).length, instructor_name: c.instructor_name || 'معلم' }));
    },
    async requestCourse(slug, kind, note) {
      const list = read('kanz:requests', []);
      list.push({ id: 'r' + Date.now(), course_slug: slug, kind: kind, note: note || '', status: 'pending', created_at: new Date().toISOString() });
      write('kanz:requests', list); return true;
    },
    async myRequests() { return read('kanz:requests', []); },
    async pendingRequests() {
      const rows = demo.adminRows();
      return read('kanz:requests', []).filter(r => r.status === 'pending').map(r => {
        const c = rows.find(x => x.slug === r.course_slug);
        return { ...r, course_title: c ? c.title : r.course_slug };
      });
    },
    async decideRequest(id, status) {
      const list = read('kanz:requests', []);
      const r = list.find(x => x.id === id); if (r) { r.status = status; r.decided_at = new Date().toISOString(); }
      write('kanz:requests', list); return true;
    },
    async reviewCourse(slug, status, note) {
      const rows = demo.adminRows(); const c = rows.find(x => x.slug === slug);
      if (c) { c.status = status; c.review_note = note || null; c.published = status === 'published'; write('kanz:admin', rows); }
      return true;
    }
  };

  /* ألوان هوية كنوز: كحلي/ذهبي/أخضر مائي — تتطبق على أي بيانات جاية من القاعدة */
  const FREE = !(window.KANZ_CONFIG && window.KANZ_CONFIG.ALL_COURSES_FREE === false);
  const BRAND_COLORS = ['#247C75', '#D6AC55'];
  const brandColor = (i) => BRAND_COLORS[i % BRAND_COLORS.length];

  /* ---------------- وضع Supabase ---------------- */
  let sb = null;
  const loadSupabase = () => new Promise((res, rej) => {
    if (sb) return res(sb);
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    s.onload = () => {
      let store = window.localStorage;
      try { if (localStorage.getItem('kanz:remember') === '0') store = window.sessionStorage; } catch (e) { }
      sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: { storage: store, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      res(sb);
    };
    s.onerror = () => rej(new Error('مش قادر أوصل للسيرفر. اتأكد من الإنترنت.'));
    document.head.appendChild(s);
  });

  /* لو الشبكة قطعت، لازم الشاشة تقول للمستخدم كده — مش تعرض صفر كورس كأن المنصة فاضية */
  const netFail = (error) => {
    const m = String((error && error.message) || '');
    if (/failed to fetch|networkerror|load failed|network request failed|fetch failed/i.test(m)) fail('مفيش اتصال بالإنترنت. اتأكد من الشبكة وجرب تاني.');
  };
  const live = {
    async init() { await loadSupabase(); },
    async user() {
      const c = await loadSupabase();
      /* الجلسة المحفوظة على الجهاز أولاً: مش بتحتاج إنترنت، فالشبكة الضعيفة مش بتطلّعه برّه حسابه */
      let u = null;
      try { const { data } = await c.auth.getSession(); u = (data && data.session && data.session.user) || null; } catch (e) { }
      if (!u) { try { const { data } = await c.auth.getUser(); u = (data && data.user) || null; } catch (e) { } }
      if (!u) return null;
      const meta = u.user_metadata || {};
      return { id: u.id, email: u.email, name: meta.full_name || (u.email || '').split('@')[0] };
    },
    setRemember(flag) {
      try { localStorage.setItem('kanz:remember', flag ? '1' : '0'); } catch (e) { }
    },
    async signUp({ name, email, password, role }) {
      if (!name || name.trim().length < 3) fail('اكتب اسمك بالكامل (٣ حروف على الأقل).');
      const c = await loadSupabase();
      const r = role === 'teacher' ? 'teacher' : 'student';
      const { data, error } = await c.auth.signUp({ email, password, options: { data: { full_name: name.trim(), role: r } } });
      if (error) fail(arError(error.message));
      /* البروفايل بيتعمل تلقائي في القاعدة، والسطر ده بيضمن النوع والاسم */
      try { await c.from('profiles').upsert({ id: data.user.id, full_name: name.trim(), role: r }, { onConflict: 'id' }); } catch (e) { }
      return { id: data.user.id, email, name: name.trim(), role: r, needsConfirm: !data.session };
    },
    async signIn({ email, password }) {
      const c = await loadSupabase();
      const { error } = await c.auth.signInWithPassword({ email, password });
      if (error) fail(arError(error.message));
      return await live.user();
    },
    async signOut() { const c = await loadSupabase(); await c.auth.signOut(); },
    async resetPassword(email) {
      const c = await loadSupabase();
      if (!/^\S+@\S+\.\S+$/.test(email || '')) fail('الإيميل مش مظبوط. اكتبه بالشكل ده: name@mail.com');
      const redirectTo = location.origin + location.pathname;
      const { error } = await c.auth.resetPasswordForEmail(email.trim(), { redirectTo });
      if (error) fail(arError(error.message));
      return true;
    },
    async setPassword(password) {
      const c = await loadSupabase();
      if (!password || password.length < 6) fail('الباسورد لازم ٦ حروف أو أرقام على الأقل.');
      const { error } = await c.auth.updateUser({ password });
      if (error) fail(arError(error.message));
      return true;
    },
    async categories() {
      const c = await loadSupabase();
      const { data, error } = await c.from('categories').select('*, courses(count)').order('sort_order');
      if (error) fail(arError(error.message, error.code));
      return (data || []).map((x, i) => ({ slug: x.slug, name: x.name_ar, icon: x.icon, color: x.color || brandColor(i),
        count: (x.courses && x.courses[0] && x.courses[0].count) || 0 }));
    },
    async courses(cat) {
      const c = await loadSupabase();
      let q = c.from('courses').select('*, lessons(position, title, duration_minutes, youtube_id)').eq('published', true);
      if (cat) q = q.eq('category_slug', cat);
      const { data, error } = await q.order('created_at', { ascending: false });
      netFail(error);
      return (data || []).map(x => {
        const out = mapCourse(x);
        out.lessons = (x.lessons || []).slice().sort((a, b) => a.position - b.position)
          .map(l => ({ t: l.title, yt: l.youtube_id, m: l.duration_minutes }));
        return out;
      });
    },
    async course(slug) {
      const c = await loadSupabase();
      const { data, error } = await c.from('courses').select('*, lessons(*)').eq('slug', slug).eq('published', true).maybeSingle();
      netFail(error);
      if (!data) return null;
      const out = mapCourse(data);
      out.lessons = (data.lessons || []).sort((a, b) => a.position - b.position)
        .map(l => ({ t: l.title, yt: l.youtube_id, m: l.duration_minutes }));
      return out;
    },
    async enrolls() {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return [];
      const { data, error } = await c.from('enrollments').select('course_slug').eq('user_id', u.id);
      netFail(error);
      return (data || []).map(x => x.course_slug);
    },
    async isEnrolled(slug) { return (await live.enrolls()).includes(slug); },
    async enroll(slug) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      const { error } = await c.from('enrollments').insert({ user_id: u.id, course_slug: slug });
      if (error && !/duplicate/i.test(error.message)) fail(arError(error.message));
    },
    async done(slug) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return [];
      const { data, error } = await c.from('lesson_progress').select('lesson_position').eq('user_id', u.id).eq('course_slug', slug);
      netFail(error);
      return (data || []).map(x => x.lesson_position);
    },
    async complete(slug, idx) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      const { error } = await c.from('lesson_progress')
        .upsert({ user_id: u.id, course_slug: slug, lesson_position: idx, completed_at: new Date().toISOString() },
          { onConflict: 'user_id,course_slug,lesson_position' });
      if (error) fail(arError(error.message, error.code));
      /* أول درس يخلصه في كورس = بيتسجل في كورساته، عشان يظهر في «كورساتي» و«كمّل اللي بدأته».
         insert مش upsert: الطالب معندوش صلاحية update على جدول الاشتراكات، والتكرار بيترفض بهدوء. */
      await c.from('enrollments').insert({ user_id: u.id, course_slug: slug });
    },
    /* ---------- لوحة التحكم (Supabase) ---------- */
    async updateName(name) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      const n = String(name || '').trim();
      if (n.length < 3) fail('اكتب اسمك بالكامل (٣ حروف على الأقل).');
      const { error } = await c.from('profiles').upsert({ id: u.id, full_name: n }, { onConflict: 'id' });
      if (error) fail(arError(error.message, error.code));
      /* الاسم اللي بيتعرض في التطبيق جاي من بيانات الحساب نفسها، فلازم يتحدّث هنا كمان
         وإلا الشاشة تفضل بتقول الاسم القديم بعد ما تحفظ. */
      try { await c.auth.updateUser({ data: { full_name: n } }); } catch (e) { }
      return true;
    },
    /* ---------- تحديث المحتوى بضغطة واحدة (للمالك) ---------- */
    async applyRefresh(plan, cb) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      if (!(await live.isOwner())) fail('التحديث ده للمالك بس.');
      const out = { courses: 0, lessons: 0, updated: 0, added: 0, removedLessons: 0, removed: 0 };
      for (const item of (plan.courses || [])) {
        const { data: course, error: e1 } = await c.from('courses').select('id').eq('slug', item.slug).maybeSingle();
        if (e1) fail(arError(e1.message, e1.code));
        if (!course) continue;
        const up = await c.from('courses').update({ instructor_name: item.instructor_name, instructor_bio: item.instructor_bio }).eq('slug', item.slug);
        if (up.error) fail(arError(up.error.message, up.error.code));
        /* الدروس بتتحدّث في مكانها. مش بنمسح قبل ما نكتب، عشان لو حصل خطأ في النص
           الكورس يفضل فيه دروسه — مش كورس فاضي. الحذف آخر خطوة وبس للزيادة. */
        const { data: cur, error: e2 } = await c.from('lessons').select('id, position, title, youtube_id, duration_minutes, is_free_preview').eq('course_id', course.id).order('position');
        if (e2) fail(arError(e2.message, e2.code));
        const have = cur || [];
        const target = (item.lessons || []).map((l, i) => ({ position: i + 1, title: l.t, youtube_id: l.yt, duration_minutes: l.m, is_free_preview: i === 0 }));
        const byPos = {}; have.forEach(x => { byPos[x.position] = x; });
        for (const t of target) {
          const old = byPos[t.position];
          if (old) {
            const same = (old.title || '') === t.title
              && (old.youtube_id || '') === t.youtube_id
              && Number(old.duration_minutes) === Number(t.duration_minutes)
              && !!old.is_free_preview === !!t.is_free_preview;
            if (same) continue;
            const r = await c.from('lessons').update({ title: t.title, youtube_id: t.youtube_id, duration_minutes: t.duration_minutes, is_free_preview: t.is_free_preview }).eq('id', old.id);
            if (r.error) fail(arError(r.error.message, r.error.code));
            out.updated++;
          } else {
            const r = await c.from('lessons').insert({ course_id: course.id, position: t.position, title: t.title, youtube_id: t.youtube_id, duration_minutes: t.duration_minutes, is_free_preview: t.is_free_preview });
            if (r.error) fail(arError(r.error.message, r.error.code));
            out.added++;
          }
        }
        const extra = have.filter(x => x.position > target.length).map(x => x.id);
        if (extra.length) {
          const r = await c.from('lessons').delete().in('id', extra);
          if (r.error) fail(arError(r.error.message, r.error.code));
          out.removedLessons += extra.length;
        }
        out.courses++; out.lessons += target.length;
        if (cb) cb(out);
      }
      /* حذف الكورسات خطوة لوحدها في الآخر، ومش بتتنفذ غير لو كل اللي فوق نجح */
      for (const slug of (plan.remove || [])) {
        const r = await c.from('courses').delete().eq('slug', slug).select('slug');
        if (r.error) fail(arError(r.error.message, r.error.code));
        if (r.data && r.data.length) out.removed++;
        if (cb) cb(out);
      }
      return out;
    },
    /* ---------- ملفات الدروس (Supabase Storage) ---------- */
    async lessonFiles(slug, pos) {
      const c = await loadSupabase();
      const { data, error } = await c.from('lesson_files').select('*').eq('course_slug', slug).eq('lesson_position', pos).order('created_at', { ascending: true });
      netFail(error);
      return data || [];
    },
    /* ---------- الكوبونات ---------- */
    async coupons() {
      const c = await loadSupabase();
      const { data, error } = await c.from('coupons').select('code, percent, max_uses, uses, active, expires_at, created_at').order('created_at', { ascending: false }).limit(200);
      if (error) return [];
      return data || [];
    },
    async saveCoupon(row, isNew) {
      const c = await loadSupabase();
      const code = String(row.code || '').trim().toUpperCase();
      if (!code) fail('اكتب كود الكوبون.');
      if (!row.percent || row.percent < 1 || row.percent > 100) fail('نسبة الخصم من ١ لـ ١٠٠.');
      const payload = { code: code, percent: Number(row.percent), max_uses: row.max_uses ? Number(row.max_uses) : null, active: row.active !== false };
      if (row.expires_at) payload.expires_at = row.expires_at;
      const { error } = isNew
        ? await c.from('coupons').insert(payload)
        : await c.from('coupons').update(payload).eq('code', code);
      if (error) {
        if (/duplicate key/i.test(error.message || '')) fail('الكود ده مستخدم قبل كده.');
        fail(arError(error.message, error.code));
      }
      return true;
    },
    async deleteCoupon(code) {
      const c = await loadSupabase();
      const { data, error } = await c.from('coupons').delete().eq('code', code).select('code');
      if (error) fail(arError(error.message, error.code));
      if (!data || !data.length) fail('مقدرناش نحذف الكوبون.');
      return true;
    },
    async redeemCoupon(code) {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('redeem_coupon', { p_code: String(code || '').trim() });
      if (error) fail(arError(error.message, error.code));
      if (!data || !data.ok) {
        const why = (data && data.reason) || '';
        if (why === 'not_found') fail('الكود ده مش موجود.');
        if (why === 'inactive') fail('الكوبون ده موقوف.');
        if (why === 'expired') fail('الكوبون ده انتهت مدته.');
        if (why === 'used_up') fail('الكوبون ده خلص.');
        fail('الكوبون مش صالح.');
      }
      return data;
    },
    /* ---------- مشاهدات وإحصائيات ---------- */
    async recordView(slug) {
      const c = await loadSupabase();
      try {
        const key = 'kanz:viewed:' + slug;
        if (sessionStorage.getItem(key)) return true;
        sessionStorage.setItem(key, '1');
        const u = await live.user();
        await c.from('course_views').insert({ course_slug: slug, user_id: u ? u.id : null });
      } catch (e) { }
      return true;
    },
    async stats() {
      const c = await loadSupabase();
      const out = { students: 0, courses: 0, lessons: 0, views: 0, top: [] };
      const [{ count: students }, { count: courses }, { count: lessons }] = await Promise.all([
        c.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
        c.from('courses').select('*', { count: 'exact', head: true }),
        c.from('lessons').select('*', { count: 'exact', head: true })
      ]);
      out.students = students || 0; out.courses = courses || 0; out.lessons = lessons || 0;
      const { data: views } = await c.from('course_views').select('course_slug').limit(5000);
      if (views && views.length) {
        out.views = views.length;
        const tally = {};
        views.forEach(v => { tally[v.course_slug] = (tally[v.course_slug] || 0) + 1; });
        const top = Object.keys(tally).map(k => ({ slug: k, n: tally[k] })).sort((a, b) => b.n - a.n).slice(0, 5);
        const { data: cs } = await c.from('courses').select('slug, title').in('slug', top.map(t => t.slug));
        const titles = {}; (cs || []).forEach(x => { titles[x.slug] = x.title; });
        out.top = top.map(t => ({ slug: t.slug, title: titles[t.slug] || t.slug, n: t.n }));
      }
      return out;
    },
    /* ---------- صفحة المعلم العامة ---------- */
    async teacherPublic(id) {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('teacher_public', { p_id: id });
      if (error || !data) return null;
      let url = '';
      if (data.avatar_path) {
        const { data: sg } = await c.storage.from('lesson-files').createSignedUrl(data.avatar_path, 31536000);
        url = (sg && sg.signedUrl) || '';
      }
      return { ...data, avatar_url: url };
    },
    async saveTeacherProfile(fields) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      const row = { id: u.id };
      if (fields && fields.bio !== undefined) row.bio = String(fields.bio || '').trim().slice(0, 600);
      const { error } = await c.from('profiles').upsert(row, { onConflict: 'id' });
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async uploadAvatar(file) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      if (!file) fail('اختار صورة الأول.');
      if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '')) fail('اختار صورة JPG أو PNG أو WEBP.');
      if (file.size > 5 * 1024 * 1024) fail('أقصى حجم للصورة ٥ ميجا. صغّرها وجرب تاني.');
      const safe = String(file.name || 'avatar.jpg').replace(/[^\w.\-]+/g, '_');
      /* صلاحية الرفع مربوطة بفولدر كورس بيقدر المستخدم يعدله؛ المالك مسموح له بأي فولدر،
         والمعلم بنحط صورته جوه فولدر أول كورس ليه. */
      let seg = 'avatars/' + u.id;
      if (!(await live.isOwner())) {
        const { data: mine } = await c.from('courses').select('slug').eq('instructor_id', u.id).limit(1);
        const slug = (mine && mine[0] && mine[0].slug) || '';
        if (!slug) fail('لازم يكون عندك كورس الأول عشان ترفع صورة.');
        seg = slug + '/avatar';
      }
      const path = seg + '/' + Date.now() + '-' + safe;
      const up = await c.storage.from('lesson-files').upload(path, file, { upsert: false, contentType: file.type });
      if (up.error) fail(arError(up.error.message, up.error.code));
      const { error } = await c.from('profiles').upsert({ id: u.id, avatar_path: path }, { onConflict: 'id' });
      if (error) fail(arError(error.message, error.code));
      const { data: sg } = await c.storage.from('lesson-files').createSignedUrl(path, 31536000);
      return (sg && sg.signedUrl) || '';
    },
    async removeAvatar() {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return false;
      const { data } = await c.from('profiles').select('avatar_path').eq('id', u.id).maybeSingle();
      const path = data && data.avatar_path;
      if (path) { await c.storage.from('lesson-files').remove([path]); }
      const { error } = await c.from('profiles').update({ avatar_path: null }).eq('id', u.id);
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    /* ---------- الإشعارات ---------- */
    async notifications() {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return [];
      const { data, error } = await c.from('notifications')
        .select('id, kind, title, body, link, read, created_at')
        .eq('user_id', u.id).order('created_at', { ascending: false }).limit(50);
      if (error) return [];
      return data || [];
    },
    async markNotifsRead(ids) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return false;
      let q = c.from('notifications').update({ read: true }).eq('user_id', u.id);
      if (ids && ids.length) q = q.in('id', ids); else q = q.eq('read', false);
      const { error } = await q;
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    /* ---------- تقييمات الكورسات ---------- */
    async ratings() {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('course_ratings');
      if (error || !data) return {};
      const out = {};
      data.forEach(r => { out[r.course_slug] = { avg: Number(r.avg) || 0, count: Number(r.cnt) || 0 }; });
      return out;
    },
    async reviews(slug) {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('course_reviews_public', { p_slug: slug });
      if (error) return [];
      return data || [];
    },
    async myReview(slug) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return null;
      const { data, error } = await c.rpc('my_review', { p_slug: slug });
      if (error) return null;
      return data || null;
    },
    async saveReview(slug, stars, body) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      const n = Math.max(1, Math.min(5, parseInt(stars, 10) || 0));
      if (!n) fail('اختار عدد النجوم الأول.');
      const { error } = await c.from('course_reviews').upsert(
        { course_slug: slug, user_id: u.id, stars: n, body: (String(body || '').trim() || null) },
        { onConflict: 'course_slug,user_id' });
      if (error) {
        const m = String(error.message || '');
        if (/row-level security/i.test(m)) fail('التقييم للطلبة المسجلين في الكورس بس.');
        if (/could not find the table|schema cache|does not exist/i.test(m)) fail('التقييمات لسه بتتفعّل. جرّب تاني بعد شوية.');
        fail(arError(m, error.code));
      }
      return true;
    },
    async hideReview(id, hidden) {
      const c = await loadSupabase();
      const { data, error } = await c.from('course_reviews').update({ hidden: !!hidden }).eq('id', id).select('id');
      if (error) fail(arError(error.message, error.code));
      if (!data || !data.length) fail('مش مسموح بالخطوة دي.');
      return true;
    },
    async allReviews() {
      const c = await loadSupabase();
      const { data, error } = await c.from('course_reviews')
        .select('id, course_slug, stars, body, hidden, created_at').order('created_at', { ascending: false }).limit(200);
      if (error) return [];
      return data || [];
    },
    /* ---------- غلاف الكورس ----------
       الغلاف بيتحفظ في نفس الباكيت (lesson-files) تحت فولدر الكورس نفسه:
       <slug>/cover/<filename> — كده نفس صلاحيات الملفات بتنطبق عليه بالظبط،
       والسطر في lesson_files بيتسجل بـ lesson_position = -1 عشان ميتلخبطش مع دروس. */
    async covers() {
      const c = await loadSupabase();
      const { data, error } = await c.from('lesson_files').select('course_slug, path').eq('lesson_position', -1);
      if (error) return {};
      const rows = data || [];
      if (!rows.length) return {};
      let cache = {}; try { cache = JSON.parse(localStorage.getItem('kanz:covers') || '{}'); } catch (e) { }
      const need = rows.filter(r => !cache[r.course_slug] || cache[r.course_slug].path !== r.path);
      if (need.length) {
        const { data: signed } = await c.storage.from('lesson-files').createSignedUrls(need.map(r => r.path), 31536000);
        (signed || []).forEach(x => {
          if (!x || !x.signedUrl) return;
          const hit = need.find(r => r.path === x.path);
          if (hit) cache[hit.course_slug] = { path: hit.path, url: x.signedUrl };
        });
        try { localStorage.setItem('kanz:covers', JSON.stringify(cache)); } catch (e) { }
      }
      const out = {};
      rows.forEach(r => { const v = cache[r.course_slug]; if (v && v.path === r.path) out[r.course_slug] = v.url; });
      return out;
    },
    async uploadCover(slug, file) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      if (!file) fail('اختار صورة الأول.');
      if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '')) fail('اختار صورة JPG أو PNG أو WEBP.');
      if (file.size > 8 * 1024 * 1024) fail('أقصى حجم للصورة ٨ ميجا. صغّر الصورة وجرب تاني.');
      await live.deleteCover(slug);
      const safe = String(file.name || 'cover.jpg').replace(/[^\w.\-]+/g, '_');
      const path = slug + '/cover/' + Date.now() + '-' + safe;
      const up = await c.storage.from('lesson-files').upload(path, file, { upsert: false, contentType: file.type });
      if (up.error) fail(arError(up.error.message, up.error.code));
      const { error } = await c.from('lesson_files').insert({ course_slug: slug, lesson_position: -1, path: path, name: 'غلاف الكورس', size: file.size });
      if (error) fail(arError(error.message, error.code));
      const { data: signed } = await c.storage.from('lesson-files').createSignedUrl(path, 31536000);
      const url = (signed && signed.signedUrl) || '';
      try {
        const cache = JSON.parse(localStorage.getItem('kanz:covers') || '{}');
        cache[slug] = { path: path, url: url };
        localStorage.setItem('kanz:covers', JSON.stringify(cache));
      } catch (e) { }
      return url;
    },
    async deleteCover(slug) {
      const c = await loadSupabase();
      const { data } = await c.from('lesson_files').select('id, path').eq('course_slug', slug).eq('lesson_position', -1);
      const rows = data || [];
      if (rows.length) {
        await c.storage.from('lesson-files').remove(rows.map(r => r.path));
        const { error } = await c.from('lesson_files').delete().eq('course_slug', slug).eq('lesson_position', -1);
        if (error) fail(arError(error.message, error.code));
      }
      try { const cache = JSON.parse(localStorage.getItem('kanz:covers') || '{}'); delete cache[slug]; localStorage.setItem('kanz:covers', JSON.stringify(cache)); } catch (e) { }
      return true;
    },
    async uploadLessonFile(slug, pos, file) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      if (!file) fail('اختار ملف الأول.');
      if (file.size > 50 * 1024 * 1024) fail('أقصى حجم للملف ٥٠ ميجا. اضغط الملف أو قسّمه.');
      const safe = String(file.name).replace(/[^\w.\-]+/g, '_');
      const path = slug + '/' + pos + '/' + Date.now() + '-' + safe;
      const up = await c.storage.from('lesson-files').upload(path, file, { upsert: false });
      if (up.error) fail(arError(up.error.message, up.error.code));
      const { error } = await c.from('lesson_files').insert({ course_slug: slug, lesson_position: pos, path: path, name: file.name, size: file.size });
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async deleteLessonFile(row) {
      const c = await loadSupabase();
      await c.storage.from('lesson-files').remove([row.path]);
      const { error } = await c.from('lesson_files').delete().eq('id', row.id);
      if (error) fail(arError(error.message, error.code));
    },
    async fileLink(path) {
      const c = await loadSupabase();
      const { data, error } = await c.storage.from('lesson-files').createSignedUrl(path, 3600);
      if (error || !data) return '';
      return data.signedUrl;
    },
    /* ---------- ملاحظات الدرس في الحساب (Supabase) ---------- */
    async note(slug, i) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return '';
      const { data, error } = await c.from('lesson_notes').select('body').eq('user_id', u.id).eq('course_slug', slug).eq('lesson_position', i).maybeSingle();
      netFail(error);
      return (data && data.body) || '';
    },
    async saveNote(slug, i, body) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return false;
      const { error } = await c.from('lesson_notes').upsert({ user_id: u.id, course_slug: slug, lesson_position: i, body: body, updated_at: new Date().toISOString() },
        { onConflict: 'user_id,course_slug,lesson_position' });
      if (error) { netFail(error); return false; }
      return true;
    },
    /* ---------- أسئلة الاختبارات والتصحيح (Supabase) ---------- */
    async quiz(slug) {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('get_quiz', { p_slug: slug });
      if (error) return null;          /* الدالة مش موجودة = نرجع للأسئلة الجاهزة */
      return Array.isArray(data) ? data : [];
    },
    async submitQuiz(slug, answers) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول عشان محاولتك تتحسب.');
      const { data, error } = await c.rpc('submit_quiz', { p_slug: slug, p_answers: answers });
      if (error) fail(arError(error.message, error.code));
      return data;
    },
    async quizQuestions(slug) {
      const c = await loadSupabase();
      const { data, error } = await c.from('quiz_questions').select('*').eq('course_slug', slug).order('position', { ascending: true });
      if (error) fail(arError(error.message, error.code));
      return data || [];
    },
    async saveQuizQuestion(row, isNew) {
      const c = await loadSupabase();
      if (isNew) {
        const { data: last } = await c.from('quiz_questions').select('position').eq('course_slug', row.course_slug).order('position', { ascending: false }).limit(1);
        const pos = (last && last[0] ? last[0].position : 0) + 1;
        const { error } = await c.from('quiz_questions').insert({ ...row, position: pos });
        if (error) fail(arError(error.message, error.code));
        return true;
      }
      const { id, ...rest } = row;
      const { error } = await c.from('quiz_questions').update(rest).eq('id', id);
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async deleteQuizQuestion(id) {
      const c = await loadSupabase();
      const { data, error } = await c.from('quiz_questions').delete().eq('id', id).select('id');
      if (error) fail(arError(error.message, error.code));
      if (!data || !data.length) fail('السؤال ده مش بيتحذف من الحساب ده.');
    },
    async moveLesson(courseSlug, lessonId, dir) {
      const c = await loadSupabase();
      const { data: course } = await c.from('courses').select('id').eq('slug', courseSlug).maybeSingle();
      if (!course) fail('الكورس مش موجود.');
      const { data: all, error } = await c.from('lessons').select('id, position').eq('course_id', course.id).order('position', { ascending: true });
      if (error) fail(arError(error.message, error.code));
      const i = (all || []).findIndex(x => x.id === lessonId); const j = i + (dir === 'up' ? -1 : 1);
      if (i < 0 || j < 0 || j >= (all || []).length) return false;
      /* position فريد لكل كورس، فبننقل الأول لمكان مؤقت سالب قبل التبديل */
      const r1 = await c.from('lessons').update({ position: -(1000 + j) }).eq('id', all[i].id);
      if (r1.error) fail(arError(r1.error.message, r1.error.code));
      const r2 = await c.from('lessons').update({ position: all[i].position }).eq('id', all[j].id);
      if (r2.error) fail(arError(r2.error.message, r2.error.code));
      const r3 = await c.from('lessons').update({ position: all[j].position }).eq('id', all[i].id);
      if (r3.error) fail(arError(r3.error.message, r3.error.code));
      return true;
    },
    async moveQuizQuestion(id, dir) {
      const c = await loadSupabase();
      const { data: one } = await c.from('quiz_questions').select('*').eq('id', id).maybeSingle();
      if (!one) return false;
      const { data: all } = await c.from('quiz_questions').select('id, position').eq('course_slug', one.course_slug).order('position', { ascending: true });
      const i = (all || []).findIndex(x => x.id === id); const j = i + (dir === 'up' ? -1 : 1);
      if (i < 0 || j < 0 || j >= (all || []).length) return false;
      await c.from('quiz_questions').update({ position: all[j].position }).eq('id', all[i].id);
      await c.from('quiz_questions').update({ position: all[i].position }).eq('id', all[j].id);
      return true;
    },
    /* ---------- الشهادات (Supabase) ---------- */
    async certificate(slug) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return null;
      const { data, error } = await c.rpc('my_certificate', { p_slug: slug });
      if (error) return null;
      const r = Array.isArray(data) ? data[0] : data;
      return r || null;
    },
    async issueCertificate(slug) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول عشان تقدر تاخد شهادتك.');
      const { data, error } = await c.rpc('issue_certificate', { p_slug: slug });
      if (error) fail(arError(error.message, error.code));
      const r = Array.isArray(data) ? data[0] : data;
      if (!r) fail('مقدرناش نصدر الشهادة. جرب تاني.');
      return r;
    },
    async verifyCertificate(code) {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('verify_certificate', { p_code: String(code || '').trim().toUpperCase() });
      if (error) return { unavailable: true };
      const r = Array.isArray(data) ? data[0] : data;
      return r || null;
    },
    async isOwner() {
      const c = await loadSupabase();
      const { data, error } = await c.rpc('is_owner');
      if (error) return false;
      return data === true;
    },
    async adminStats() {
      const c = await loadSupabase();
      const cnt = async (t, fn) => {
        let q = c.from(t).select('*', { count: 'exact', head: true });
        if (fn) q = fn(q);
        const { count, error } = await q;
        netFail(error);
        return count || 0;
      };
      const d = new Date(); d.setHours(0, 0, 0, 0); const iso = d.toISOString();
      const r = await Promise.all([
        cnt('courses'), cnt('lessons'), cnt('profiles'), cnt('categories'),
        cnt('profiles', q => q.gte('created_at', iso)),
        cnt('lesson_progress', q => q.gte('completed_at', iso)),
        cnt('enrollments', q => q.gte('created_at', iso))
      ]);
      return { courses: r[0], lessons: r[1], students: r[2], cats: r[3],
        today: { students: r[4], done: r[5], enrolls: r[6] } };
    },
    async adminCourses() {
      const c = await loadSupabase();
      const { data, error } = await c.from('courses').select('*, lessons(id)').order('created_at', { ascending: false });
      if (error) fail(arError(error.message, error.code));
      return (data || []).map(x => ({ ...x, lessons_count: (x.lessons || []).length }));
    },
    async adminCourse(slug) {
      const c = await loadSupabase();
      const { data, error } = await c.from('courses').select('*, lessons(*)').eq('slug', slug).single();
      if (error || !data) return null;
      data.lessons = (data.lessons || []).sort((a, b) => a.position - b.position);
      return data;
    },
    async saveCourse(payload, isNew) {
      const c = await loadSupabase();
      if (isNew) {
        const { error } = await c.from('courses').insert(payload);
        if (error) fail(arError(error.message, error.code));
        return true;
      }
      const { slug, ...row } = payload;
      const { error } = await c.from('courses').update(row).eq('slug', slug);
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async deleteCourse(slug) {
      const c = await loadSupabase();
      const { data, error } = await c.from('courses').delete().eq('slug', slug).select('slug');
      if (error) fail(arError(error.message, error.code));
      /* لو محدش اتحذف، السيرفر بيرجع نجاح فاضي — لازم نقولها بصراحة بدل ما الشاشة تعلّم محذوف */
      if (!data || !data.length) fail('الكورس ده مش بيتحذف من الحساب ده. الحذف من صلاحيات إدارة كنوز.');
    },
    async saveLesson(payload, isNew) {
      const c = await loadSupabase();
      if (isNew) {
        const { course_slug, position, ...row } = payload;
        const { data: course } = await c.from('courses').select('id').eq('slug', course_slug).single();
        if (!course) fail('الكورس مش موجود.');
        const { data: last } = await c.from('lessons').select('position').eq('course_id', course.id).order('position', { ascending: false }).limit(1);
        const pos = (last && last[0] ? last[0].position : 0) + 1;
        const { error } = await c.from('lessons').insert({ ...row, course_id: course.id, position: pos });
        if (error) fail(arError(error.message, error.code));
        return true;
      }
      const { id, ...row } = payload;
      const { error } = await c.from('lessons').update(row).eq('id', id);
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async deleteLesson(payload) {
      const c = await loadSupabase();
      const { data, error } = await c.from('lessons').delete().eq('id', payload.id).select('id');
      if (error) fail(arError(error.message, error.code));
      if (!data || !data.length) fail('الدرس ده مش بيتحذف من الحساب ده.');
    },
    /* الإيميل مش في profiles — بييجي من دالة admin_users (بتقرا من auth.users للمالك بس).
       لو الدالة لسه مش متعملة، الشاشة بتشتغل من غير إيميل بدل ما توقع. */
    async adminUsers() {
      const c = await loadSupabase();
      const rpc = await c.rpc('admin_users');
      if (!rpc.error && Array.isArray(rpc.data)) return rpc.data;
      const { data, error } = await c.from('profiles').select('id, full_name, role, suspended_until, created_at').order('created_at', { ascending: false }).limit(200);
      if (error) fail(arError(error.message, error.code));
      return data || [];
    },
    async suspendUser(id, until) {
      const c = await loadSupabase();
      const { error } = await c.rpc('owner_suspend_user', { target: id, until: until });
      if (error) {
        const m = String(error.message || '');
        if (/owner_only/.test(m)) fail('الإيقاف للمالك بس.');
        if (/cannot_suspend_self/.test(m)) fail('مش هينفع توقف حسابك إنت.');
        fail(arError(m, error.code));
      }
      return true;
    },
    async reactivateUser(id) {
      const c = await loadSupabase();
      const { error } = await c.rpc('owner_reactivate_user', { target: id });
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async deleteUser(id) {
      const c = await loadSupabase();
      const { error } = await c.rpc('owner_delete_user', { target: id });
      if (error) {
        const m = String(error.message || '');
        if (/owner_only/.test(m)) fail('الحذف للمالك بس.');
        if (/cannot_delete_self/.test(m)) fail('مش هينفع تحذف حسابك إنت.');
        fail(arError(m, error.code));
      }
      return true;
    },
    async requestCourse(slug, kind, note) {
      const c = await loadSupabase(); const u = await live.user(); if (!u) fail('سجّل دخول الأول.');
      const { error } = await c.from('course_requests').insert({ course_slug: slug, teacher_id: u.id, kind: kind, note: note || null });
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async myRequests() {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return [];
      const { data, error } = await c.from('course_requests').select('*').eq('teacher_id', u.id).order('created_at', { ascending: false });
      if (error) return [];
      return data || [];
    },
    async pendingRequests() {
      const c = await loadSupabase();
      const { data, error } = await c.from('course_requests').select('*, courses(title)').eq('status', 'pending').order('created_at', { ascending: true });
      if (error) fail(arError(error.message, error.code));
      return (data || []).map(x => ({ ...x, course_title: (x.courses && x.courses.title) || x.course_slug }));
    },
    async decideRequest(id, status, note) {
      const c = await loadSupabase();
      const { error } = await c.from('course_requests').update({ status: status, decided_at: new Date().toISOString(), note: note || null }).eq('id', id);
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async adminStudents() { return await live.adminUsers(); },
    async adminCategories() {
      const c = await loadSupabase();
      const { data, error } = await c.from('categories').select('*, courses(count)').order('sort_order');
      if (error) fail(arError(error.message, error.code));
      return (data || []).map((x, i) => ({ slug: x.slug, name_ar: x.name_ar, icon: x.icon, color: x.color || brandColor(i), sort_order: x.sort_order || 0,
        count: (x.courses && x.courses[0] && x.courses[0].count) || 0 }));
    },
    async saveCategory(payload, isNew) {
      const c = await loadSupabase();
      if (isNew) {
        const { error } = await c.from('categories').insert(payload);
        if (error) fail(arError(error.message, error.code));
      } else {
        const { slug, ...row } = payload;
        const { data, error } = await c.from('categories').update(row).eq('slug', slug).select('slug');
        if (error) fail(arError(error.message, error.code));
        /* التحديث اللي مالوش صفوف بيرجع من غير غلط — لازم نتأكد إن حاجة اتغيرت فعلاً */
        if (!data || !data.length) fail('التعديل ماحصلش: المجال ده مش موجود أو الحساب مش مسموح له يعدّله.');
      }
      return true;
    },
    async deleteCategory(slug) {
      const c = await loadSupabase();
      const { count } = await c.from('courses').select('*', { count: 'exact', head: true }).eq('category_slug', slug);
      if (count) fail('المجال ده فيه ' + count + ' كورس. انقل الكورسات لمجال تاني الأول.');
      const { data, error } = await c.from('categories').delete().eq('slug', slug).select('slug');
      if (error) fail(arError(error.message, error.code));
      if (!data || !data.length) fail('المجال ده مش بيتحذف من الحساب ده.');
      return true;
    },
    /* ---------- المعلمون ---------- */
    async profile() {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return null;
      const { data } = await c.from('profiles').select('full_name, role, suspended_until').eq('id', u.id).maybeSingle();
      return { full_name: (data && data.full_name) || u.name, role: (data && data.role) || 'student',
        suspended_until: (data && data.suspended_until) || null };
    },
    async teacherCourses() {
      const c = await loadSupabase(); const u = await live.user(); if (!u) return [];
      const { data, error } = await c.from('courses').select('*, lessons(id)').eq('instructor_id', u.id).order('created_at', { ascending: false });
      if (error) fail(arError(error.message, error.code));
      return (data || []).map(x => ({ ...x, lessons_count: (x.lessons || []).length }));
    },
    async teacherStats() {
      const cs = await live.teacherCourses();
      let students = 0;
      if (cs.length) {
        const c = await loadSupabase();
        const { count } = await c.from('enrollments').select('*', { count: 'exact', head: true }).in('course_slug', cs.map(x => x.slug));
        students = count || 0;
      }
      return { total: cs.length, published: cs.filter(x => x.status === 'published').length,
        pending: cs.filter(x => x.status === 'pending').length, students: students };
    },
    async submitCourse(slug) {
      const c = await loadSupabase();
      const { error } = await c.from('courses').update({ status: 'pending' }).eq('slug', slug);
      if (error) fail(arError(error.message, error.code));
      return true;
    },
    async adminTeachers() {
      const c = await loadSupabase();
      const all = await live.adminUsers();
      const ps = (all || []).filter(u => (u.role || 'student') === 'teacher');
      const { data: cs } = await c.from('courses').select('slug, title, status, instructor_id').not('instructor_id', 'is', null);
      return (ps || []).map(t => {
        const mine = (cs || []).filter(x => x.instructor_id === t.id);
        return { ...t, courses: mine.length, pending: mine.filter(x => x.status === 'pending').length,
          published: mine.filter(x => x.status === 'published').length };
      });
    },
    async pendingCourses() {
      const c = await loadSupabase();
      const { data, error } = await c.from('courses')
        .select('slug, title, status, submitted_at, instructor_id, description, lessons(id)')
        .eq('status', 'pending').order('submitted_at', { ascending: true });
      if (error) fail(arError(error.message, error.code));
      const ids = []; (data || []).forEach(x => { if (x.instructor_id && ids.indexOf(x.instructor_id) === -1) ids.push(x.instructor_id); });
      const names = {};
      if (ids.length) {
        const { data: ps } = await c.from('profiles').select('id, full_name').in('id', ids);
        (ps || []).forEach(p => { names[p.id] = p.full_name; });
      }
      return (data || []).map(x => ({ ...x, lessons_count: (x.lessons || []).length,
        instructor_name: names[x.instructor_id] || 'معلم' }));
    },
    async reviewCourse(slug, status, note) {
      const c = await loadSupabase();
      const { error } = await c.from('courses').update({ status: status, review_note: note || null }).eq('slug', slug);
      if (error) fail(arError(error.message, error.code));
      return true;
    }
  };

  const mapCourse = (x) => ({
    slug: x.slug, cat: x.category_slug || (x.categories && x.categories.slug),
    title: x.title, desc: x.description, price: FREE ? 0 : (x.price_egp || 0),
    rating: x.rating || 0, students: x.students_count || 0, hours: x.duration_hours || 1, level: x.level || 'مبتدئ',
    instructor: { name: x.instructor_name, bio: x.instructor_bio, initial: (x.instructor_name || '؟').trim()[0], color: '#247C75' },
    lessons: []
  });

  const arError = (m, code) => {
    const msg = String(m || '');
    if (/failed to fetch|networkerror|load failed|network request failed/i.test(msg)) return 'مفيش اتصال بالإنترنت. اتأكد من الشبكة وجرب تاني.';
    if (/jwt expired|invalid jwt|refresh token/i.test(msg)) return 'الجلسة انتهت. سجّل دخول تاني وهترجع لنفس المكان.';
    if (/duplicate key|already exists/i.test(msg) && /slug|key/i.test(msg)) return 'الاسم أو الرابط ده مستخدم قبل كده. جرّب رابط تاني.';
    if (/invalid input syntax|invalid uuid/i.test(msg)) return 'في بيانات مكتوبة بشكل غلط في الفورم. راجعها وجرب تاني.';
    if (/violates not-null/i.test(msg)) return 'في خانة مطلوبة فاضية. كمّلها وجرب تاني.';
    if (/violates foreign key/i.test(msg)) return 'الحاجة دي مربوطة بحاجة تانية، مش هينفع تتم العملية كده.';
    if (/timeout|timed out/i.test(msg)) return 'السيرفر اتأخر في الرد. جرّب تاني بعد لحظة.';
    if (code === 'PGRST205' || /could not find the table/i.test(m)) return 'قاعدة البيانات لسه مش متظبطة: الجداول مش موجودة. لازم ملف kanz-setup.sql يتشغّل مرة واحدة في Supabase (SQL Editor).';
    if (/publish_owner_only/i.test(m)) return 'نشر الكورس من صلاحيات إدارة كنوز.';
    if (/row-level security/i.test(m)) return 'الحساب ده مش مسموح له يعمل التعديل ده.';
    if (/permission denied for function/i.test(m)) return 'سجّل دخول بحسابك الأول، وبعدها جرّب تاني.';
    if (code === '42501' || /permission denied for table/i.test(m)) return 'الجداول اتعملت بس لسه محتاجة تصريح الوصول. شغّل ملف kanz-grants.sql مرة واحدة في Supabase (SQL Editor).';
    if (/email not confirmed/i.test(m)) return 'لازم تأكد إيميلك الأول من اللينك اللي وصلك، وبعدها سجّل دخول.';
    if (/rate limit|too many requests/i.test(m)) return 'محاولات كتير في وقت قصير. استنى شوية وجرب تاني.';
    if (/banned|suspended/i.test(msg)) return 'الحساب ده موقوف. كلّم إدارة كنوز لو ده مش صح.';
    if (/could not find the function|function .* does not exist|pgrst202/i.test(msg + ' ' + String(code || ''))) return 'الشهادات لسه بتتفعّل من إدارة كنوز. جرب تاني بعد شوية.';
    if (/not_completed/i.test(msg)) return 'الشهادة بتطلع بعد ما تخلص كل دروس الكورس. كمّل الدروس وجرب تاني.';
    if (/login_required|سجّل دخول/i.test(msg)) return 'سجّل دخول الأول عشان تقدر تاخد شهادتك.';
    if (/invalid login/i.test(m)) return 'الإيميل أو الباسورد غلط.';
    if (/already registered/i.test(m)) return 'الإيميل ده متسجل قبل كده. جرّب تسجيل الدخول.';
    if (/password/i.test(m)) return 'الباسورد لازم ٦ حروف أو أرقام على الأقل.';
    return 'حصلت مشكلة: ' + msg;
  };

  const api = LIVE ? live : demo;
  const mode = LIVE ? 'live' : 'demo';

  /* ---------- دوال مشتركة فوق الوضعين ---------- */
  return {
    mode,
    init: () => api.init(),
    user: () => api.user(),
    setRemember: (f) => { try { if (api.setRemember) api.setRemember(f); } catch (e) { } },
    signUp: (d) => api.signUp(d),
    signIn: (d) => api.signIn(d),
    signOut: () => api.signOut(),
    resetPassword: (e) => api.resetPassword(e),
    setPassword: (p) => api.setPassword(p),
    categories: () => api.categories(),
    courses: (cat) => api.courses(cat),
    course: (slug) => api.course(slug),
    enrolls: () => api.enrolls(),
    isEnrolled: (s) => api.isEnrolled(s),
    enroll: (s) => api.enroll(s),
    done: (s) => api.done(s),
    complete: (s, i) => api.complete(s, i),
    isOwner: () => api.isOwner(),
    updateName: (n) => api.updateName(n),
    applyRefresh: (plan, cb) => api.applyRefresh(plan, cb),
    lessonFiles: (s, p) => api.lessonFiles(s, p),
    uploadLessonFile: (s, p, f) => api.uploadLessonFile(s, p, f),
    deleteLessonFile: (r) => api.deleteLessonFile(r),
    coupons: () => api.coupons(),
    saveCoupon: (r, isNew) => api.saveCoupon(r, isNew),
    deleteCoupon: (code) => api.deleteCoupon(code),
    redeemCoupon: (code) => api.redeemCoupon(code),
    recordView: (slug) => api.recordView(slug),
    stats: () => api.stats(),
    teacherPublic: (id) => api.teacherPublic(id),
    saveTeacherProfile: (f) => api.saveTeacherProfile(f),
    uploadAvatar: (f) => api.uploadAvatar(f),
    removeAvatar: () => api.removeAvatar(),
    notifications: () => api.notifications(),
    markNotifsRead: (ids) => api.markNotifsRead(ids),
    ratings: () => api.ratings(),
    reviews: (s) => api.reviews(s),
    myReview: (s) => api.myReview(s),
    saveReview: (s, st, b) => api.saveReview(s, st, b),
    hideReview: (id, h) => api.hideReview(id, h),
    allReviews: () => api.allReviews(),
    covers: () => api.covers(),
    uploadCover: (s, f) => api.uploadCover(s, f),
    deleteCover: (s) => api.deleteCover(s),
    fileLink: (p) => api.fileLink(p),
    note: (s, i) => api.note(s, i),
    saveNote: (s, i, b) => api.saveNote(s, i, b),
    quiz: (s) => api.quiz(s),
    submitQuiz: (s, a) => api.submitQuiz(s, a),
    quizQuestions: (s) => api.quizQuestions(s),
    saveQuizQuestion: (r, isNew) => api.saveQuizQuestion(r, isNew),
    deleteQuizQuestion: (id) => api.deleteQuizQuestion(id),
    moveQuizQuestion: (id, dir) => api.moveQuizQuestion(id, dir),
    certificate: (slug) => api.certificate(slug),
    issueCertificate: (slug) => api.issueCertificate(slug),
    verifyCertificate: (code) => api.verifyCertificate(code),
    adminStats: () => api.adminStats(),
    adminCourses: () => api.adminCourses(),
    adminCourse: (slug) => api.adminCourse(slug),
    saveCourse: (p, isNew) => api.saveCourse(p, isNew),
    deleteCourse: (slug) => api.deleteCourse(slug),
    saveLesson: (p, isNew) => api.saveLesson(p, isNew),
    deleteLesson: (p) => api.deleteLesson(p),
    moveLesson: (s, id, dir) => api.moveLesson(s, id, dir),
    adminStudents: () => api.adminStudents(),
    adminCategories: () => api.adminCategories(),
    profile: () => api.profile(),
    teacherCourses: () => api.teacherCourses(),
    teacherStats: () => api.teacherStats(),
    submitCourse: (s) => api.submitCourse(s),
    pendingCourses: () => api.pendingCourses(),
    adminTeachers: () => api.adminTeachers(),
    deleteUser: (id) => api.deleteUser(id),
    suspendUser: (id, until) => api.suspendUser(id, until),
    reactivateUser: (id) => api.reactivateUser(id),
    saveCategory: (p, isNew) => api.saveCategory(p, isNew),
    deleteCategory: (s) => api.deleteCategory(s),
    reviewCourse: (s, st, n) => api.reviewCourse(s, st, n),
    requestCourse: (s, k, n) => api.requestCourse(s, k, n),
    myRequests: () => api.myRequests(),
    pendingRequests: () => api.pendingRequests(),
    decideRequest: (id, st, n) => api.decideRequest(id, st, n),

    async allCourses() { return await api.courses(); },
    async latest(n) {
      const cs = await api.courses();
      const rows = [];
      cs.forEach(c => c.lessons.forEach((l, i) => rows.push({ course: c, lesson: l, idx: i })));
      return rows.slice(0, n || 3);
    },
    async progressOf(slug) {
      const c = await api.course(slug); if (!c) return null;
      const d = await api.done(slug);
      const total = c.lessons.length;
      const nextIdx = Math.min(d.length, total - 1);
      return { course: c, done: d, total, nextIdx, percent: total ? Math.round((d.length / total) * 100) : 0 };
    },
    async continueCourse() {
      const enr = await api.enrolls();
      for (const slug of enr) {
        const p = await this.progressOf(slug);
        if (p && p.done.length > 0 && p.done.length < p.total) return p;
      }
      const first = enr[0];
      return first ? await this.progressOf(first) : null;
    },
    async search(q) {
      const raw = (q || '').trim();
      if (!raw) return { courses: [], lessons: [] };
      /* توحيد الحروف: أ إ آ → ا، ى → ي، ة → ه، وتشيل التشكيل — عشان البحث يلاقي مهما كتب */
      const norm = (t) => String(t || '')
        .replace(/[\u064B-\u0652\u0670]/g, '')
        .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
        .toLowerCase();
      const s = norm(raw);
      const [cs, cats] = await Promise.all([api.courses(), api.categories()]);
      const catName = {}; (cats || []).forEach(c => { catName[c.slug] = c.name; });
      const hit = (t) => norm(t).indexOf(s) > -1;
      const courses = cs.filter(c => hit(c.title) || hit(c.desc) || hit(catName[c.cat]) || hit(c.instructor && c.instructor.name));
      const lessons = [];
      cs.forEach(c => c.lessons.forEach((l, i) => { if (hit(l.t)) lessons.push({ course: c, lesson: l, idx: i }); }));
      return { courses, lessons: lessons.slice(0, 12) };
    }
  };
})();
