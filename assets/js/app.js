/* كنوز — الواجهة (SPA بسيطة بالـ hash router) */
(function () {
  const app = document.getElementById('app');
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/>',
    books: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>',
    quiz: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 3.5h6"/><path d="M9 11h6M9 15h4"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.4 4-5 7.5-5s6.3 1.6 7.5 5"/>',
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2.5H4.5L6 16Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    chart: '<path d="M4 19V9"/><path d="M10 19V5"/><path d="M16 19v-6"/><path d="M3 19h18"/>',
    tag: '<path d="M20.5 13.5 13 21a2 2 0 0 1-2.8 0L3 13.8V4h9.8l7.7 7.7a1.4 1.4 0 0 1 0 1.8Z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H1a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 2.6 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 7 2.6h.1A1.7 1.7 0 0 0 8.3 1V1a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 2.6c.5.2 1.1.1 1.5-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.2 1.5V7c.2.5.6 1 1.2 1.2H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1.2Z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M4 4l16 16"/><path d="M9.9 5.9A9.9 9.9 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.3 4.1"/><path d="M6.2 7.8A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5c1.2 0 2.3-.2 3.3-.6"/><path d="M10 10a3 3 0 0 0 4 4"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5 10.5 19"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 4 5.4 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.4-4-8.5s1.4-6.1 4-8.5Z"/>',
    pencil: '<path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m14.5 5.5 4 4"/>',
    megaphone: '<path d="M4 10v4l10 5V5L4 10Z"/><path d="M14 8.5a3.5 3.5 0 0 1 0 7"/><path d="M6 14v5"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 11h2M12 11h2M16 11h.01M8 15h2M12 15h2M16 15h.01M8 18h6"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.4-3.3 3.8-5 7-5s5.6 1.7 7 5"/>',
    brush: '<path d="M4 20c2.5 0 4-1.5 4-4 0-1.4-1.1-2.5-2.5-2.5S3 14.6 3 16c0 1.5-.5 2.5-1 3 .7.4 1.3.6 2 1Z"/><path d="m9.5 13.5 8.5-8.5a2.1 2.1 0 0 1 3 3l-8.5 8.5"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    play: '<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 13 4.5 4.5L19 7"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    star: '<path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9L12 3.6Z" fill="currentColor" stroke="none"/>',
    back: '<path d="m10 5 7 7-7 7"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="m8.2 10.8 6.6-3.6M8.2 13.2l6.6 3.6"/>',
    bookmark: '<path d="M7 4h10v16l-5-3.5L7 20V4Z"/>',
    logout: '<path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="m14 8 4 4-4 4M18 12H9"/>',
    download: '<path d="M12 4v10m0 0 3.5-3.5M12 14l-3.5-3.5"/><path d="M5 17v2h14v-2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    trash: '<path d="M4 7h16M9 7V5h6v2M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/>',
    grip: '<path d="M8 7h8M8 12h8M8 17h8"/>',
    shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.9-3.2 3.2-5 6-5s5.1 1.8 6 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c-.2-1.6-.7-3-1.6-4"/>',
    tag: '<path d="M4 12.5V5a1 1 0 0 1 1-1h7.5L20 11.5 12.5 19 4 12.5Z"/><circle cx="8.5" cy="8.5" r="1.3"/>',
    cap: '<path d="M2.6 8.6 12 4.4l9.4 4.2-9.4 4.2z"/><path d="M6.2 10.6v4.1c0 1.5 2.6 2.6 5.8 2.6s5.8-1.1 5.8-2.6v-4.1"/><path d="M21.4 8.6v4.6"/>',
    board: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/><path d="M7 11l2.5-3 2 2L15 7"/>'
  };
  const ic = (n, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || '') + '</svg>';
  /* أسهم ترتيب الدروس — بتظهر في قايمة الدروس للمالك وللمعلم */
  const mvBtns = (slug, id, i, total, teacher) => {
    const a = (dir, label) => '<button class="icon-btn" title="' + label + '" onclick="event.preventDefault();event.stopPropagation();KANZUI.moveLesson(\'' + esc(slug) + '\',\'' + esc(id) + '\',\'' + dir + '\')" style="font-size:15px;line-height:1"' + (dir === 'up' ? (i === 0 ? ' disabled' : '') : (i === total - 1 ? ' disabled' : '')) + '>' + (dir === 'up' ? '↑' : '↓') + '</button>';
    return '<span style="display:inline-flex;gap:2px">' + a('up', 'طلّعه فوق') + a('down', 'نزّله تحت') + '</span>';
  };
  const logo = () => '<div class="appicon"><svg viewBox="0 0 24 24" width="22" height="22"><rect x="3.6" y="6.4" width="16.8" height="5.2" rx="2.2" fill="#101B32"/><rect x="3.6" y="12.7" width="16.8" height="5.4" rx="2.2" fill="#101B32"/><rect x="10.5" y="9.4" width="3" height="6.2" rx="1.5" fill="#D6AC55"/></svg></div>';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = (p) => (p > 0 && !(window.KANZ_CONFIG && window.KANZ_CONFIG.ALL_COURSES_FREE) ? p + ' ج.م' : 'مجاني');
  const toast = (m) => {
    const t = document.getElementById('toast');
    t.textContent = m; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200);
  };

  const state = { user: null, cats: [], covers: {}, ratings: {}, notifs: [], mode: 'demo', owner: false, role: 'student', signupRole: 'student' };

  /* ---------------- helpers ---------------- */
  const teacherTab = (active) => {
    const items = [['#/home', 'home', 'الرئيسية'], ['#/teacher', 'grid', 'كورساتي'], ['#/teacher/students', 'users', 'الطلبة'], ['#/account', 'user', 'حسابي']];
    return '<nav class="tabbar">' + items.map(([h, i, t]) =>
      '<a href="' + h + '" class="' + (active === h ? 'on' : '') + '">' + ic(i) + '<span>' + t + '</span></a>').join('') + '</nav>';
  };
  const tabbar = (active) => {
    if (state.role === 'teacher' && !state.owner) return teacherTab(active);
    const items = [['#/home', 'home', 'الرئيسية'], ['#/courses', 'books', 'الكورسات'], ['#/quizzes', 'quiz', 'الاختبارات'], ['#/account', 'user', 'حسابي']];
    if (state.owner) items[2] = ['#/admin', 'grid', 'لوحة التحكم'];
    return '<nav class="tabbar">' + items.map(([h, i, t]) =>
      '<a href="' + h + '" class="' + (active === h ? 'on' : '') + '">' + ic(i) + '<span>' + t + '</span></a>').join('') + '</nav>';
  };
  const topbar = (right, left) => '<div class="topbar">' + right + (left || '<span style="width:44px;display:inline-block"></span>') + '</div>';
  const brandBlock = () => '<div class="brand">' + logo() + '<div class="brand-txt"><div class="brand-name">كنوز</div><div class="brand-sub">كورسات في كل المجالات</div></div></div>';
  const catBySlug = (s) => state.cats.find(c => c.slug === s) || { name: 'مجال', color: '#247C75', icon: 'grid' };
  const catIcon = (c, on) => '<div class="tile" style="background:' + (on ? '' : 'rgba(' + hexRgb(c.color) + ',.12)') + ';color:' + c.color + '">' + ic(c.icon) + '</div>';
  const hexRgb = (h) => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); };
  const first = (n) => (n || '').trim().split(' ')[0];
  const unlocked = (course, idx, enrolled) => course.price === 0 || enrolled || idx === 0;

  const logoSvg = () => '<svg viewBox="0 0 24 24"><rect x="3.6" y="6.4" width="16.8" height="5.2" rx="2.2" fill="#101B32"/><rect x="3.6" y="12.7" width="16.8" height="5.4" rx="2.2" fill="#101B32"/><rect x="10.5" y="9.4" width="3" height="6.2" rx="1.5" fill="#D6AC55"/></svg>';
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
  window.addEventListener('appinstalled', () => { installEvt = null; toast('تمام، كنوز اتثبتت على جهازك'); });

  /* ---------------- شاشة الترحيب ---------------- */
  async function viewWelcome() {
    let nCourses = 0, nLessons = 0;
    try {
      const cs = await KANZ.allCourses();
      nCourses = cs.length;
      nLessons = cs.reduce((a, c) => a + c.lessons.length, 0);
    } catch (e) {}
    return '<div class="welcome fade-in">' +
      '<div class="w-hero"><div class="rings"><i></i><i></i><i></i></div>' +
      '<div class="w-logo">' + logoSvg() + '</div>' +
      '<div class="w-name">كنوز</div>' +
      '<div class="w-tag">كورسات في كل المجالات</div>' +
      '<div class="w-chip"><i></i> منصة كورسات عربية</div></div>' +
      '<div class="w-sheet">' +
      '<h1>اتعلّم اللي يفيدك، من موبايلك</h1>' +
      '<p>برمجة، لغات، تصميم، تسويق، محاسبة، تنمية بشرية، وحرف ومهن. شرح عربي بسيط ودروس فيديو قصيرة.</p>' +
      '<ul class="w-feats">' +
      '<li><span class="fi">' + ic('check') + '</span> دروس فيديو قصيرة تشوفها في أي وقت</li>' +
      '<li><span class="fi p">' + ic('bookmark') + '</span> تقدمك محفوظ على حسابك</li>' +
      '<li><span class="fi b">' + ic('download') + '</span> تشتغل على أي موبايل، وتتثبت زي التطبيقات</li>' +
      '</ul>' +
      '<div class="w-stats"><div><b>' + nCourses + '</b><span>كورس</span></div><div><b>' + nLessons + '</b><span>درس</span></div><div><b>' + state.cats.length + '</b><span>مجالات</span></div></div>' +
      '<button class="btn w-enter" onclick="KANZUI.enter()">يلا نبدأ</button>' +
      (standalone() ? '' : '<button class="install" onclick="KANZUI.install()"><span class="ic">' + ic('download') + '</span><span class="txt"><b>ثبّت كنوز على موبايلك</b><span>بضغطة واحدة، من غير متجر</span></span><span class="go">تثبيت</span></button>') +
      '<div class="w-login">عندك حساب بالفعل؟ <a href="#/login">تسجيل الدخول</a></div>' +
      '<div class="w-foot">كنوز · الإصدار 1.0</div>' +
      '</div></div>';
  }

  /* ---------------- لوحة التحكم ---------------- */
  const num = (n) => (n == null ? '0' : Number(n).toLocaleString('en-US'));
  const spacer = '<span style="width:44px;display:inline-block"></span>';
  const statCell = (n, l, c) => '<div class="stat"><i class="dot" style="background:' + c + '"></i><b>' + num(n) + '</b><span>' + l + '</span></div>';
  const menuRow = (href, icon, color, title, sub) => '<a href="' + href + '"><span class="ic ' + color + '">' + ic(icon) + '</span><span class="row-txt"><b>' + title + '</b><div class="sub">' + sub + '</div></span><span class="arrow">' + ic('back') + '</span></a>';
  const adminErr = (e) => '<div class="screen fade-in">' + topbar(brandBlock()) + '<div class="empty" style="padding-top:50px">' + ic('lock') + '<p style="margin:14px 0">' + esc(e.message || 'حصلت مشكلة.') + '</p><button class="btn sm" style="max-width:220px;margin:0 auto" onclick="location.hash=\'#/admin\'">رجوع للوحة التحكم</button></div></div>';
  /* غلاف الكورس: لو المالك أو المعلم رفع صورة بنعرضها، وإلا بنرجع لرسمة المجال */
  const coverOf = (slug, courseSlug) => {
    const c = catBySlug(slug);
    const img = courseSlug ? (state.covers || {})[courseSlug] : '';
    if (img) return '<div class="cover has-img"><img src="' + esc(img) + '" alt="" loading="lazy"></div>';
    return '<div class="cover" style="background:linear-gradient(135deg,' + c.color + ',#D6AC55)">' + ic(c.icon) + '</div>';
  };
  async function reviewsSection(slug, enrolled) {
    let list = [], mine = null;
    try { list = await KANZ.reviews(slug); } catch (e) { list = []; }
    if (state.user) { try { mine = await KANZ.myReview(slug); } catch (e) { mine = null; } }
    const r = rateInfo(slug);
    const stars = (n, cls) => Array.from({ length: 5 }, (_, i) => '<span class="' + (cls || '') + (i < n ? ' on' : '') + '">' + ic('star') + '</span>').join('');
    const canRate = !!enrolled && !!state.user;
    return '<div class="sec"><h2>تقييمات الطلبة</h2><span class="link">' + (r.count || 0) + '</span></div>' +
      '<div class="revs">' +
      (r.count
        ? '<div class="rev-avg"><b>' + r.avg + '</b><div class="rev-stars">' + stars(Math.round(r.avg)) + '</div><span>' + r.count + ' تقييم</span></div>'
        : '<div class="empty-sm">لسه مفيش تقييمات على الكورس ده.</div>') +
      (canRate
        ? '<div class="rev-form"><div class="rev-pick" id="rev-pick">' + [1, 2, 3, 4, 5].map(n =>
            '<button type="button" class="' + (mine && mine.stars >= n ? 'on' : '') + '" onclick="KANZUI.pickStar(' + n + ')">' + ic('star') + '</button>').join('') + '</div>' +
          '<input type="hidden" id="rev-stars" value="' + (mine ? mine.stars : 0) + '">' +
          '<textarea id="rev-body" class="note-box" placeholder="اكتب رأيك في الكورس...">' + esc(mine && mine.body ? mine.body : '') + '</textarea>' +
          '<button class="btn" onclick="KANZUI.saveReview(\'' + slug + '\')">' + (mine ? 'حدّث تقييمك' : 'ابعت التقييم') + '</button></div>'
        : (state.user ? '' : '<div class="note" style="margin:10px 0">سجّل دخول واشترك في الكورس عشان تقيّمه.</div>')) +
      (list.length ? list.map(x => '<div class="rev"><div class="rev-top"><b>' + esc(x.name) + '</b><div class="rev-stars sm">' + stars(x.stars) + '</div></div>' +
        (x.body ? '<p>' + esc(x.body) + '</p>' : '') + '</div>').join('') : '') +
      '</div>';
  }

  const coverBlock = (c, isNew) => {
    if (isNew) return '<div class="note" style="margin-bottom:14px">تحب تحط صورة للكورس؟ احفظ الكورس الأول، وبعدها من تعديل الكورس هتقدر ترفع صورة وتغيّرها.</div>';
    const url = (state.covers || {})[c.slug] || '';
    return '<div class="asec"><h3>صورة الكورس</h3>' +
      (url ? '<img class="cover-prev" src="' + esc(url) + '" alt="صورة الكورس">' : '<div class="note">مفيش صورة مرفوعة — الكورس بياخد رسمة المجال.</div>') +
      '<input type="file" id="f-cover" accept="image/*" style="display:none" onchange="KANZUI.pickCover(\'' + esc(c.slug) + '\', this)">' +
      '<div style="display:flex;gap:8px;margin-top:10px">' +
      '<button class="btn line" onclick="document.getElementById(\'f-cover\').click()">' + ic('plus') + ' ' + (url ? 'تغيير الصورة' : 'ارفع صورة') + '</button>' +
      (url ? '<button class="btn ghost2" style="flex:0 0 auto;white-space:nowrap;padding-left:14px;padding-right:14px" onclick="KANZUI.removeCover(\'' + esc(c.slug) + '\')">' + ic('trash') + ' شيل الصورة</button>' : '') +
      '</div><div class="note">صورة JPG أو PNG أو WEBP، أقصى حجم ٨ ميجا. لو مفيش صورة، الكورس بياخد رسمة المجال.</div></div>';
  }
  /* تقييم حقيقي من تعليقات الطلبة — لو مفيش تعليقات بنقول "جديد" بدل رقم مزيف */
  const rateInfo = (slug) => (state.ratings || {})[slug] || { avg: 0, count: 0 };
  const rateChip = (slug) => {
    const r = rateInfo(slug);
    if (!r.count) return '<span class="pill grey">جديد</span>';
    return '<span class="pill rate-pill">★ ' + r.avg + ' <span style="opacity:.75">(' + r.count + ')</span></span>';
  };

  /* جرس الإشعارات — الرقم بيظهر لو فيه حاجات مش مقروءة */
  const unreadCount = () => (state.notifs || []).filter(n => !n.read).length;
  const bellBtn = () => {
    const n = unreadCount();
    return '<button class="icon-btn bell" onclick="location.hash=\'#/notifs\'" title="الإشعارات" style="position:relative">' + ic('bell') +
      (n ? '<span class="bell-dot">' + (n > 9 ? '9+' : n) + '</span>' : '') + '</button>';
  };

  const adminTile = (href, icon, label) =>
    '<a class="at" href="' + href + '"><span class="ai">' + ic(icon) + '</span><b>' + label + '</b></a>';

  const adminGroup = (title, tiles) =>
    '<div class="agroup"><h3><i></i>' + title + '</h3><div class="agrid">' + tiles.join('') + '</div></div>';

  const adminSoon = (title, note) =>
    '<div class="screen fade-in">' +
    topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button>' +
      '<div class="brand-txt"><div class="brand-name">' + title + '</div><div class="brand-sub">لوحة التحكم</div></div></div>') +
    '<div class="soon"><div class="ic">' + ic('shield') + '</div><b>' + title + '</b><p>' + note + '</p></div></div>' + tabbar('#/admin');

  async function viewAdmin() {
    let s = { courses: 0, lessons: 0, students: 0, cats: state.cats.length, today: { students: 0, done: 0, enrolls: 0 } };
    let statsErr = null;
    try { s = await KANZ.adminStats(); } catch (e) { statsErr = e; }
    let pend = 0;
    try { pend = (await KANZ.pendingCourses()).length; } catch (e) { if (!statsErr) statsErr = e; }
    const nnum = (v) => (statsErr ? '—' : num(v));
    const name = first((state.user && state.user.name) || 'أ');
    return '<div class="fade-in"><div class="ahero">' +
      '<div class="ahero-top"><div class="abrand">' + logo() + '<div><b>لوحة التحكم</b><span>' + esc(name) + ' · مالك المنصة</span></div></div>' +
      '<span class="owner-chip">★ مالك</span></div>' +
      '<div class="astats"><div><b>' + nnum(s.students) + '</b><span>طالب</span></div>' +
      '<div><b>' + nnum(s.courses) + '</b><span>كورس</span></div>' +
      '<div><b>' + nnum(s.lessons) + '</b><span>درس</span></div>' +
      '<div><b>' + nnum(s.cats) + '</b><span>مجال</span></div></div></div>' +
      '<div class="abody">' +
      (statsErr ? '<div class="loadwarn">' + ic('globe') + '<span>مقدرناش نجيب الأرقام دلوقتي — اللي فوق مش محدث.<button class="linkbtn" onclick="KANZUI.retry()">حاول تاني</button></span></div>' : '') +
      '<button class="btn" style="padding:14px;font-size:14px;margin-bottom:' + (pend ? '10px' : '18px') + '" onclick="location.hash=\'#/admin/course/new\'">' + ic('plus') + ' إضافة كورس جديد</button>' +
      (pend ? '<a class="btn navy" style="padding:13px;font-size:13.5px;margin-bottom:18px" href="#/admin/pending">' + ic('shield') + ' عندك ' + num(pend) + ' كورس بانتظار موافقتك</a>' : '') +
      adminGroup('المحتوى', [
        adminTile('#/admin/courses', 'books', 'الكورسات'),
        adminTile('#/admin/pending', 'shield', 'الموافقات'),
        adminTile('#/admin/categories', 'grid', 'التصنيفات'),
        adminTile('#/admin/lessons', 'play', 'الدروس'),
        adminTile('#/admin/quizzes', 'quiz', 'الاختبارات'),
        adminTile('#/admin/reviews', 'star', 'التعليقات'),
        adminTile('#/admin/coupons', 'tag', 'الكوبونات'),
        adminTile('#/admin/stats', 'chart', 'الإحصائيات')
      ]) +
      adminGroup('المستخدمون', [
        adminTile('#/admin/students', 'users', 'الطلبة'),
        adminTile('#/admin/instructors', 'user', 'المعلمون')
      ]) +
      adminGroup('النظام والتواصل', [
        adminTile('#/admin/settings', 'settings', 'الإعدادات')
      ]) +
      '<div class="today"><div><b>' + nnum(s.today.students) + '</b><span>تسجيل جديد</span></div><div><b>' + nnum(s.today.done) + '</b><span>درس اتكمّل</span></div><div><b>' + nnum(s.today.enrolls) + '</b><span>اشتراك</span></div></div>' +
      '</div></div>' + tabbar('#/admin');
  }

  async function viewTeacherPublic(id) {
    let t = null, list = [];
    try { t = await KANZ.teacherPublic(id); } catch (e) { t = null; }
    if (!t) return notFound();
    try {
      const all = await KANZ.allCourses();
      list = (all || []).filter(c => c.instructor && c.instructor.id === id) || [];
    } catch (e) { list = []; }
    const shareUrl = location.origin + location.pathname + '#/t/' + id;
    const initial = (t.name || 'م').trim().charAt(0);
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="history.length>1?history.back():location.hash=\'#/home\'">' + ic('back') + '</button>' +
        '<div class="brand-txt"><div class="brand-name">صفحة المعلم</div><div class="brand-sub">كنوز</div></div></div>',
        '<button class="icon-btn" title="شارك الصفحة" onclick="KANZUI.shareTeacher(\'' + esc(shareUrl) + '\')">' + ic('share') + '</button>') +
      '<div class="tpub">' +
      (t.avatar_url ? '<img class="tpub-img" src="' + esc(t.avatar_url) + '" alt="">' : '<div class="tpub-img ph">' + esc(initial) + '</div>') +
      '<h2>' + esc(t.name) + '</h2>' +
      (t.bio ? '<p>' + esc(t.bio) + '</p>' : '<p class="muted">معلم على منصة كنوز.</p>') +
      '<span class="pill purple">' + list.length + ' كورس</span>' +
      '</div>' +
      '<div class="sec"><h2>كورساته</h2><span class="link">' + list.length + '</span></div>' +
      (list.length ? list.map(courseCard).join('') : '<div class="empty">مفيش كورسات منشورة لسه.</div>') +
      '</div>';
  }

  async function teacherProfileSection() {
    if (!state.user) return '';
    let t = null;
    try { t = await KANZ.teacherPublic(state.user.id); } catch (e) { t = null; }
    const bio = (t && t.bio) || '';
    const img = (t && t.avatar_url) || '';
    const link = location.origin + location.pathname + '#/t/' + state.user.id;
    return '<div class="asec" style="margin:0 0 16px"><h3>صفحتي العامة</h3>' +
      '<div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">' +
      (img ? '<img class="tpub-img sm" src="' + esc(img) + '" alt="">' : '<div class="tpub-img sm ph">' + esc(((state.user.name || 'م').trim().charAt(0))) + '</div>') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<input type="file" id="f-avatar" accept="image/*" style="display:none" onchange="KANZUI.pickAvatar(this)">' +
      '<button class="btn line" style="width:auto;padding:8px 12px;font-size:12px" onclick="document.getElementById(\'f-avatar\').click()">' + ic('plus') + ' ' + (img ? 'تغيير الصورة' : 'ارفع صورة') + '</button>' +
      (img ? '<button class="btn ghost2" style="width:auto;padding:8px 12px;font-size:12px" onclick="KANZUI.removeAvatar()">' + ic('trash') + ' شيلها</button>' : '') +
      '</div></div>' +
      '<textarea id="f-bio" class="note-box" placeholder="اكتب نبذة قصيرة عنك للطلبة...">' + esc(bio) + '</textarea>' +
      '<div style="display:flex;gap:8px;margin-top:8px">' +
      '<button class="btn" onclick="KANZUI.saveTeacherProfile()">حفظ النبذة</button>' +
      '<button class="btn ghost2" style="flex:0 0 auto;padding-inline:14px" onclick="location.hash=\'#/t/' + state.user.id + '\'">شوف صفحتي</button>' +
      '</div><div class="note">الصفحة دي ليها لينك تبعته لأي حد: ' + esc(link) + '</div></div>';
  }

  async function viewAdminCoupons() {
    let list = [], cErr = null;
    try { list = await KANZ.coupons(); } catch (e) { cErr = e; }
    const rows = list.map(c => '<div class="lrow"><span class="num">' + c.percent + '%</span>' +
      '<span class="txt"><b>' + esc(c.code) + '</b><span>' + (c.uses || 0) + ' استخدام' + (c.max_uses ? ' من ' + c.max_uses : '') + (c.active ? '' : ' · موقوف') + '</span></span>' +
      '<button class="icon-btn del" title="حذف" onclick="KANZUI.delCoupon(\'' + esc(c.code) + '\')">' + ic('trash') + '</button></div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">كوبونات الخصم</div><div class="brand-sub">' + list.length + ' كوبون</div></div></div>') +
      '<div class="asec"><h3>كوبون جديد</h3>' +
      '<div class="field"><label>الكود</label><input id="c-code" placeholder="مثال: KANZ20"></div>' +
      '<div class="field"><label>نسبة الخصم %</label><input id="c-percent" type="number" inputmode="numeric" placeholder="20"></div>' +
      '<div class="field"><label>أقصى عدد استخدامات (اختياري)</label><input id="c-max" type="number" inputmode="numeric" placeholder="100"></div>' +
      '<button class="btn" onclick="KANZUI.saveCoupon()">حفظ الكوبون</button>' +
      '<div class="note">الكوبونات بتشتغل على الكورسات المدفوعة. كل الكورسات دلوقتي مجانية، فأول ما تحدد سعر لكورس الكوبون هيبان في صفحته.</div></div>' +
      '<div class="sec"><h2>الكوبونات</h2><span class="link">' + list.length + '</span></div>' +
      (cErr ? '<div class="loadwarn">' + ic('globe') + '<span>مقدرناش نحمّل الكوبونات.<button class="linkbtn" onclick="KANZUI.retry()">حاول تاني</button></span></div>'
        : (list.length ? rows : '<div class="empty-sm">مفيش كوبونات لسه. أول كوبون بتعمله من الفورم اللي فوق.</div>')) + '</div>';
  }

  async function viewAdminStats() {
    let s = { students: 0, courses: 0, lessons: 0, views: 0, top: [] };
    try { s = await KANZ.stats(); } catch (e) { return loadErr(e); }
    const topRows = (s.top || []).map(t => '<div class="lrow"><span class="num">' + t.n + '</span>' +
      '<span class="txt"><b>' + esc(t.title) + '</b><span>' + esc(t.slug) + '</span></span></div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الإحصائيات</div><div class="brand-sub">نظرة سريعة على المنصة</div></div></div>') +
      '<div class="astats" style="margin:6px 0 14px"><div><b>' + num(s.students) + '</b><span>طالب</span></div>' +
      '<div><b>' + num(s.courses) + '</b><span>كورس</span></div>' +
      '<div><b>' + num(s.lessons) + '</b><span>درس</span></div>' +
      '<div><b>' + num(s.views) + '</b><span>مشاهدة</span></div></div>' +
      '<div class="sec"><h2>أكتر كورس بيتشاف</h2><span class="link">' + (s.top || []).length + '</span></div>' +
      (topRows || '<div class="empty-sm">مفيش مشاهدات متسجلة لسه. العداد بيبدأ يشتغل مع أول زيارة لكل كورس.</div>') + '</div>';
  }

  async function viewNotifs() {
    if (!state.user) return '<div class="screen fade-in">' + topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/home\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الإشعارات</div></div></div>') +
      '<div class="empty">سجّل دخول عشان تشوف إشعاراتك.</div></div>';
    let list = [];
    try { list = await KANZ.notifications(); state.notifs = list; } catch (e) { list = []; }
    const rows = list.map(n => '<a class="notif' + (n.read ? '' : ' unread') + '" href="' + esc(n.link || '#/home') + '">' +
      '<span class="ndot"></span><span class="txt"><b>' + esc(n.title) + '</b>' +
      (n.body ? '<span>' + esc(n.body) + '</span>' : '') + '</span></a>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/home\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الإشعارات</div><div class="brand-sub">' + (unreadCount() || 'مفيش جديد') + '</div></div></div>',
        list.length ? '<button class="icon-btn" title="علّم الكل مقروء" onclick="KANZUI.markAllRead()">' + ic('check') + '</button>' : '') +
      (list.length ? rows : '<div class="empty">' + ic('bell') + '<p>مفيش إشعارات لسه. لما يبقى فيه درس جديد في كورس مشترك أو رد على كورسك، هتلاقيه هنا.</p></div>') +
      '</div>';
  }

  async function viewAdminReviews() {
    let list = [];
    try { list = await KANZ.allReviews(); } catch (e) { list = []; }
    const rows = list.map(r => '<div class="lrow"><span class="num">' + (r.stars || 0) + '★</span>' +
      '<span class="txt"><b>' + esc(r.course_slug) + '</b><span>' + esc((r.body || '').slice(0, 60)) + '</span></span>' +
      '<button class="icon-btn ' + (r.hidden ? '' : 'del') + '" title="' + (r.hidden ? 'رجّعه ظاهر' : 'اخفيه') + '" onclick="KANZUI.hideReview(\'' + esc(r.id) + '\',' + (r.hidden ? 'false' : 'true') + ')">' + ic(r.hidden ? 'eye' : 'trash') + '</button></div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">التعليقات</div><div class="brand-sub">' + list.length + ' تعليق</div></div></div>') +
      '<div class="sec"><h2>آخر التعليقات</h2><span class="link">' + list.length + '</span></div>' +
      (list.length ? rows : '<div class="empty">مفيش تعليقات لسه.</div>') + '</div>';
  }

  async function viewAdminCourses() {
    let list;
    try { list = await KANZ.adminCourses(); } catch (e) { return adminErr(e); }
    const rows = list.map(c => {
      const cat = catBySlug(c.category_slug);
      return '<div class="a-course" style="cursor:pointer" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '\'">' + coverOf(c.category_slug, c.slug) +
        '<div class="body"><h3>' + esc(c.title) + '</h3>' +
        '<div class="meta">' + esc(cat.name) + ' · ' + (c.lessons_count || 0) + ' درس · ' + money(c.price_egp) + '</div></div>' +
        '<span class="pill ' + (c.published ? 'free' : 'grey') + '">' + (c.published ? 'منشور' : 'مسودة') + '</span>' +
        '<button class="icon-btn" title="تعديل" onclick="event.stopPropagation();location.hash=\'#/admin/course/' + esc(c.slug) + '/edit\'">' + ic('pencil') + '</button>' +
        '<button class="icon-btn del" title="حذف الكورس" onclick="event.stopPropagation();KANZUI.deleteCourse(\'' + esc(c.slug) + '\')">' + ic('trash') + '</button></div>';
    }).join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الكورسات</div><div class="brand-sub">' + list.length + ' كورس</div></div></div>',
        '<button class="icon-btn" onclick="location.hash=\'#/admin/course/new\'">' + ic('plus') + '</button>') +
      '<button class="btn" style="padding:13px;font-size:14px;margin:6px 0 16px" onclick="location.hash=\'#/admin/course/new\'">' + ic('plus') + ' إضافة كورس جديد</button>' +
      (rows || '<div class="empty-sm">مفيش كورسات لسه.</div>') +
      '</div>';
  }

  async function viewAdminCourse(slug) {
    let c;
    try { c = await KANZ.adminCourse(slug); } catch (e) { return adminErr(e); }
    if (!c) return notFound();
    const cat = catBySlug(c.category_slug);
    const lessons = (c.lessons || []).slice().sort((a, b) => a.position - b.position).map((l, i, arr) =>
      '<a class="lrow" href="#/admin/course/' + esc(c.slug) + '/lesson/' + esc(l.id) + '">' +
      '<span class="num">' + l.position + '</span>' +
      '<span class="txt"><b>' + esc(l.title) + '</b><span>' + l.duration_minutes + ' دقيقة' + (l.is_free_preview ? ' · معاينة مجانية' : '') + '</span></span>' +
      mvBtns(c.slug, l.id, i, arr.length, false) +
      '<span class="edit">' + ic('pencil') + '</span></a>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin/courses\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">إدارة الكورس</div><div class="brand-sub">' + (c.lessons || []).length + ' درس</div></div></div>',
        '<button class="icon-btn" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '/lesson/new\'">' + ic('plus') + '</button>') +
      '<div class="a-head"><div class="top">' + coverOf(c.category_slug, c.slug) +
      '<div style="flex:1;min-width:0"><h2>' + esc(c.title) + '</h2><div class="meta">' + esc(cat.name) + ' · ' + (c.lessons || []).length + ' درس · ' + money(c.price_egp) + '</div></div>' +
      '<span class="pill ' + (c.published ? 'free' : 'grey') + '">' + (c.published ? 'منشور' : 'مسودة') + '</span></div>' +
      '<div class="acts"><button class="btn" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '/edit\'">تعديل بيانات الكورس</button>' +
      '<button class="btn" style="flex:0 0 92px" onclick="location.hash=\'#/course/' + esc(c.slug) + '\'">معاينة</button></div>' +
      '<button class="btn ghost" style="margin-top:10px" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '/quiz\'">' + ic('quiz') + ' أسئلة الاختبار</button></div>' +
      '<div class="sec"><h2>الدروس</h2><span class="link">' + (c.lessons || []).length + '</span></div>' +
      (lessons || '<div class="empty-sm">مفيش دروس في الكورس ده لسه.</div>') +
      '</div><div class="sticky-cta"><button class="btn" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '/lesson/new\'">' + ic('plus') + ' إضافة درس جديد</button></div>';
  }

  const fileSize = (n) => {
    const b = Number(n || 0);
    if (!b) return 'ملف';
    if (b < 1024) return b + ' بايت';
    if (b < 1024 * 1024) return Math.round(b / 1024) + ' كيلو';
    return (b / (1024 * 1024)).toFixed(1) + ' ميجا';
  };
  const field = (id, label, val, type, ph, hint) => '<div class="field"><label>' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + (ph || '') + '"' + (type === 'number' ? ' inputmode="numeric"' : '') + '>' + (hint ? '<div class="hint">' + hint + '</div>' : '') + '</div>';
  const selField = (id, label, val, opts) => '<div class="field"><label>' + label + '</label><select id="' + id + '">' + opts.map(o => '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div>';

  async function viewCourseForm(slug, mode) {
    const teacher = mode === 'teacher';
    const isNew = !slug;
    let c = { title: '', category_slug: (state.cats[0] || {}).slug, instructor_name: (state.user && state.user.name) || '', instructor_bio: '', price_egp: 0, level: 'مبتدئ', duration_hours: 1, description: '', published: false, slug: '' };
    if (!isNew) {
      try { c = await KANZ.adminCourse(slug); } catch (e) { return adminErr(e); }
      if (!c) return notFound();
    }
    const backTo = isNew ? (teacher ? '#/teacher' : '#/admin/courses') : (teacher ? '#/teacher/course/' + esc(c.slug) : '#/admin/course/' + esc(c.slug));
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'' + backTo + '\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">' + (isNew ? 'كورس جديد' : 'تعديل الكورس') + '</div><div class="brand-sub">' + (teacher ? 'مش بيتنشر غير بعد موافقة الإدارة' : 'بيانات الكورس') + '</div></div></div>') +
      '<div class="form-card">' +
      (isNew ? '' : '<input type="hidden" id="f-cur" value="' + esc(c.slug) + '">') +
      coverBlock(c, isNew) +
      field('f-title', 'اسم الكورس', c.title, 'text', 'مثال: أساسيات البرمجة') +
      selField('f-cat', 'المجال', c.category_slug, state.cats.map(x => [x.slug, x.name])) +
      field('f-inst', 'اسم المدرب', c.instructor_name, 'text', 'مثال: م. كريم فؤاد') +
      field('f-bio', 'نبذة عن المدرب', c.instructor_bio, 'text', 'اختياري') +
      field('f-price', 'السعر بالجنيه (0 = مجاني)', c.price_egp, 'number') +
      selField('f-level', 'المستوى', c.level, [['مبتدئ', 'مبتدئ'], ['متوسط', 'متوسط'], ['متقدم', 'متقدم']]) +
      field('f-hours', 'عدد الساعات', c.duration_hours, 'number') +
      '<div class="field"><label>وصف الكورس</label><textarea id="f-desc">' + esc(c.description || '') + '</textarea></div>' +
      (isNew ? field('f-slug', 'رابط الكورس (اختياري)', '', 'text', 'حروف إنجليزي وأرقام', 'لو سيبته فاضي هيتعمل تلقائي') : '') +
      (teacher
        ? '<div class="note">الكورس بيفضل مسودة لحد ما تبعتيه للمراجعة من صفحته، والنشر بيحصل بموافقة إدارة كنوز.</div>'
        : '<label class="check"><input type="checkbox" id="f-pub"' + (c.published ? ' checked' : '') + '> منشور للطلبة</label>') +
      '</div>' +
      '<div class="form-actions"><button class="btn" onclick="KANZUI.saveCourse(' + (isNew ? 'true' : 'false') + ',\'' + (teacher ? 'teacher' : 'admin') + '\')">' + (isNew ? 'إنشاء الكورس' : 'حفظ التعديلات') + '</button></div>' +
      (isNew || teacher ? '' : '<button class="btn ghost2" style="margin-bottom:20px" onclick="KANZUI.delCourse(\'' + esc(c.slug) + '\',\'admin\')">' + ic('trash') + ' حذف الكورس</button>') +
      (teacher && !isNew ? '<div class="note" style="margin-bottom:20px">محتاج تحذف الكورس؟ ابعت لإدارة كنوز وهي تشيله.</div>' : '') +
      '</div>';
  }

  async function viewLessonForm(slug, lessonId, mode) {
    const teacher = mode === 'teacher';
    const base = teacher ? '#/teacher/course/' : '#/admin/course/';
    const isNew = !lessonId || lessonId === 'new';
    let c;
    try { c = await KANZ.adminCourse(slug); } catch (e) { return adminErr(e); }
    if (!c) return notFound();
    let l = { title: '', youtube_id: '', duration_minutes: 10, is_free_preview: false, id: '' };
    if (!isNew) { l = (c.lessons || []).find(x => x.id === lessonId) || null; if (!l) return notFound(); }
    let files = [];
    if (!isNew) { try { files = await KANZ.lessonFiles(c.slug, l.position); } catch (e) { files = []; } }
    const filesBlock = isNew ? '' : '<div class="asec"><h3>ملفات الدرس</h3>' +
      (files.length ? files.map(f => '<div class="lrow"><span class="num">' + ic('download') + '</span>' +
        '<span class="txt"><b>' + esc(f.name) + '</b><span>' + fileSize(f.size) + '</span></span>' +
        '<button class="icon-btn del" title="حذف الملف" onclick="KANZUI.delFile(\'' + esc(f.id) + '\',\'' + esc(f.path) + '\')">' + ic('trash') + '</button></div>').join('')
        : '<div class="empty-sm">مفيش ملفات على الدرس ده.</div>') +
      '<input type="file" id="f-file" style="margin:10px 0;font-size:12px;width:100%">' +
      '<button class="btn line" onclick="KANZUI.uploadFile(\'' + esc(c.slug) + '\',' + l.position + ')">' + ic('plus') + ' رفع ملف</button>' +
      '<div class="note">أقصى حجم للملف ٥٠ ميجا، والمساحة الكلية للمنصة ١ جيجا (الباقة المجانية). ارفع PDF أو صور أو ملفات مضغوطة.</div></div>';
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'' + base + esc(c.slug) + '\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">' + (isNew ? 'درس جديد' : 'تعديل الدرس') + '</div><div class="brand-sub">' + esc(c.title) + '</div></div></div>') +
      '<div class="form-card">' +
      field('f-title', 'اسم الدرس', l.title, 'text', 'مثال: مقدمة في بايثون') +
      field('f-yt', 'كود الفيديو على يوتيوب', l.youtube_id, 'text', 'مثال: kqtD5dpn9C8', 'من لينك اليوتيوب: youtube.com/watch?v=<b>الكود ده</b>') +
      field('f-min', 'مدة الدرس بالدقايق', l.duration_minutes, 'number') +
      '<label class="check"><input type="checkbox" id="f-free"' + (l.is_free_preview ? ' checked' : '') + '> معاينة مجانية قبل الاشتراك</label>' +
      '</div>' +
      '<div class="form-actions"><button class="btn" onclick="KANZUI.saveLesson(\'' + esc(c.slug) + '\',' + (isNew ? 'true' : 'false') + ',\'' + esc(l.id || '') + '\',\'' + (teacher ? 'teacher' : 'admin') + '\')">' + (isNew ? 'إضافة الدرس' : 'حفظ التعديلات') + '</button></div>' +
      (isNew ? '' : '<button class="btn ghost2" style="margin-bottom:20px" onclick="KANZUI.delLesson(\'' + esc(c.slug) + '\',\'' + esc(l.id) + '\',\'' + (teacher ? 'teacher' : 'admin') + '\')">' + ic('trash') + ' حذف الدرس</button>') +
      filesBlock +
      '</div>';
  }

  async function viewAdminLessons() {
    let list;
    try { list = await KANZ.adminCourses(); } catch (e) { return adminErr(e); }
    let total = 0;
    const body = list.map(c => {
      const rows = (c.lessons || []);
      total += rows.length;
      return '<div class="asec"><div style="display:flex;align-items:center;gap:8px"><h3 style="flex:1">' + esc(c.title) + '</h3>' +
        '<button class="icon-btn" title="إضافة درس" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '/lesson/new\'">' + ic('plus') + '</button></div>' +
        (rows.length ? rows.map((l, i) => '<div class="lrow" style="cursor:pointer" onclick="location.hash=\'#/admin/course/' + esc(c.slug) + '/lesson/' + esc(l.id) + '\'">' +
          '<span class="num">' + (i + 1) + '</span><span class="txt"><b>' + esc(l.title || l.t || 'درس') + '</b><span>' + (l.duration_minutes || l.m || 0) + ' دقيقة</span></span>' +
          mvBtns(c.slug, l.id, i, rows.length, false) +
          '<span class="edit">' + ic('pencil') + '</span>' +
          '<button class="icon-btn del" title="حذف الدرس" onclick="event.stopPropagation();KANZUI.delLesson(\'' + esc(c.slug) + '\',\'' + esc(l.id) + '\',\'admin\')">' + ic('trash') + '</button></div>').join('')
          : '<div class="empty-sm">مفيش دروس في الكورس ده لسه — دوس + وضيف أول درس.</div>') + '</div>';
    }).join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الدروس</div><div class="brand-sub">' + total + ' درس في ' + list.length + ' كورس</div></div></div>') +
      (body || '<div class="empty">مفيش دروس لسه.</div>') +
      '<div class="note">دوس على أي درس تعدّله، والسلة بتحذفه بعد تأكيد.</div></div>' + tabbar('#/admin');
  }

  async function viewAdminQuizzes() {
    const cs = await KANZ.allCourses();
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الاختبارات</div><div class="brand-sub">' + cs.length + ' اختبار</div></div></div>') +
      cs.map(c => '<div class="lrow"><span class="num">' + ic('quiz') + '</span><span class="txt"><b>' + esc(c.title) + '</b><span>' + quizOf(c.slug).length + ' أسئلة · النجاح من ٦٠٪</span></span></div>').join('') +
      '<div class="note">الأسئلة دلوقتي جاهزة لكل كورس (٣ أسئلة عامة، و٤ لمادة التسويق الرقمي) والنجاح من ٦٠٪. إضافة أسئلة خاصة بكل كورس من لوحة التحكم محتاجة جدول أسئلة في قاعدة البيانات — قولّي لو تحب أبنيها.</div>' +
      '</div>' + tabbar('#/admin');
  }

  const suspInfo = (u) => {
    const d = u.suspended_until ? new Date(u.suspended_until) : null;
    if (!d || d <= new Date()) return null;
    return { forever: d.getFullYear() > 2900, date: d.toLocaleDateString('ar-EG') };
  };
  const userActions = (u, name) => {
    const si = suspInfo(u);
    if (u.id === (state.user && state.user.id)) return '<span class="pill grey">إنت</span>';
    return '<div style="display:flex;gap:6px;align-items:center">' +
      (si ? '<button class="btn line" style="width:auto;padding:7px 10px;font-size:11px" onclick="KANZUI.reactivate(\'' + esc(u.id) + '\')">إرجاع</button>'
          : '<button class="icon-btn" title="إيقاف مؤقت" onclick="KANZUI.suspendSheet(\'' + esc(u.id) + '\',\'' + esc(String(name).replace(/'/g, '')) + '\')">' + ic('lock') + '</button>') +
      '<button class="icon-btn del" title="حذف الحساب" onclick="KANZUI.delUser(\'' + esc(u.id) + '\',\'' + esc(String(name).replace(/'/g, '')) + '\')">' + ic('trash') + '</button></div>';
  };
  const suspPill = (u) => {
    const si = suspInfo(u);
    if (!si) return '';
    return '<span class="pill warn">' + (si.forever ? 'موقوف' : 'موقوف لحد ' + si.date) + '</span>';
  };

  async function viewQuizAdmin(slug, mode) {
    const teacher = mode === 'teacher';
    let list = [];
    try { list = await KANZ.quizQuestions(slug); } catch (e) { return adminErr(e); }
    let c = null;
    try { c = await KANZ.adminCourse(slug); } catch (e) { }
    const back = teacher ? '#/teacher/course/' + slug : '#/admin/course/' + slug;
    const rows = list.map((q, i) => '<div class="asec" style="padding:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">' +
      '<span class="num">' + (i + 1) + '</span><b style="flex:1;font-size:12.5px;line-height:1.5">' + esc(q.question) + '</b></div>' +
      (q.options || []).map((o, k) => '<div style="font-size:11px;color:' + (k === q.correct_index ? '#1E6B65' : '#6E7688') + ';padding:2px 0">' +
        (k === q.correct_index ? ic('check') + ' ' : '· ') + esc(o) + '</div>').join('') +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
      '<button class="icon-btn" title="فوق" onclick="KANZUI.moveQ(\'' + q.id + '\',\'up\')">↑</button>' +
      '<button class="icon-btn" title="تحت" onclick="KANZUI.moveQ(\'' + q.id + '\',\'down\')">↓</button>' +
      '<button class="icon-btn" title="تعديل" onclick="KANZUI.quizSheet(\'' + esc(slug) + '\',\'' + q.id + '\')">' + ic('pencil') + '</button>' +
      '<button class="icon-btn del" title="حذف" onclick="KANZUI.delQ(\'' + q.id + '\')">' + ic('trash') + '</button></div></div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'' + back + '\'">' + ic('back') + '</button>' +
        '<div class="brand-txt"><div class="brand-name">أسئلة الاختبار</div><div class="brand-sub">' + esc(c ? c.title : slug) + '</div></div></div>') +
      '<button class="btn" style="padding:13px;font-size:14px;margin:6px 0 14px" onclick="KANZUI.quizSheet(\'' + esc(slug) + '\',null)">' + ic('plus') + ' سؤال جديد</button>' +
      (rows || '<div class="empty-sm">مفيش أسئلة في الكورس ده لسه. ضيف أول سؤال، والطالب مش هيقدر يفتح الاختبار غير لما يكون فيه أسئلة.</div>') +
      '<div class="note">النجاح من ٦٠٪. الطالب مش بيشوف الإجابة الصح — التصحيح بيتم على السيرفر، والشهادة بتتأكد من محاولة ناجحة فعلًا.</div>' +
      '</div>' + tabbar(teacher ? '#/teacher' : '#/admin');
  }

  async function viewAdminRefresh() {
    const plan = window.KANZ_REFRESH;
    if (!plan) return notFound();
    let current = [];
    try { current = await KANZ.adminCourses(); } catch (e) { }
    const before = {};
    (current || []).forEach(c => { before[c.slug] = (c.lessons || []).length; });
    const totalLessons = (plan.courses || []).reduce((n, c) => n + (c.lessons || []).length, 0);
    const rows = (plan.courses || []).map(c => {
      const b = before[c.slug];
      return '<div class="lrow"><span class="num">' + (c.lessons || []).length + '</span>' +
        '<span class="txt"><b>' + esc(c.instructor_name) + '</b><span>' + esc(c.slug) + (b === undefined ? '' : ' · كان ' + b + ' درس') + '</span></span></div>';
    }).join('');
    const gone = (plan.remove || []).map(s2 => '<span class="pill warn" style="margin:2px">' + esc(s2) + '</span>').join(' ');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button>' +
        '<div class="brand-txt"><div class="brand-name">تحديث المحتوى</div><div class="brand-sub">خطوة واحدة</div></div></div>') +
      '<div class="asec"><h3>هيحصل إيه</h3>' +
      '<p style="font-size:12.5px;line-height:1.9;color:#3A4256">' +
      '• ' + (plan.courses || []).length + ' كورس: اسم المدرب الحقيقي + نبذة، ودروسهم بتتظبط على الدروس العربية المرخّصة CC BY (' + totalLessons + ' درس).<br>' +
      '• الدروس اللي موجودة بتتحدّث في مكانها — مش بتتمسح وتترجع تاني، فمفيش كورس هيفضل فاضي في أي حالة.<br>' +
      '• ' + (plan.remove || []).length + ' كورس بيتشالوا خلاص من المنصة، وده بيحصل في الآخر لوحده بعد ما كل حاجة فوق تنجح:</p><div style="margin:-4px 0 8px">' + gone + '</div>' +
      '<div class="note">ده بيستخدم حسابك إنت وصلاحياتك. مفيش درس بيتمسح إلا لو مش موجود في الخطة الجديدة، والحذف بيحصل بعد ما الجديد يتحفظ.</div></div>' +
      rows +
      '<div class="form-actions"><button class="btn" id="refresh-btn" onclick="KANZUI.runRefresh()">ابدأ التحديث</button></div>' +
      '<div id="refresh-out"></div>' +
      '</div>' + tabbar('#/admin');
  }

  async function viewAdminStudents() {
    let list;
    try { list = await KANZ.adminStudents(); } catch (e) { return adminErr(e); }
    const rows = list.map((u, i) => '<div class="lrow"><span class="num">' + (i + 1) + '</span><span class="txt"><b>' + esc(u.full_name || 'بدون اسم') + ' ' + suspPill(u) + '</b><span>' + esc(u.email || '') + (u.created_at ? ' · ' + new Date(u.created_at).toLocaleDateString('ar-EG') : '') + '</span></span>' +
      userActions(u, u.full_name || 'الحساب') + '</div>').join('');
    return '<div class="screen fade-in">' + topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الطلبة</div><div class="brand-sub">' + list.length + ' طالب</div></div></div>', spacer) +
      (rows || '<div class="empty-sm">مفيش طلبة مسجلين لسه.</div>') + '</div>';
  }

  async function viewAdminCategories() {
    let list;
    try { list = await KANZ.adminCategories(); } catch (e) { return adminErr(e); }
    const rows = list.map(c => '<a class="a-course" href="#/admin/category/' + esc(c.slug) + '/edit">' +
      '<div class="cover" style="background:linear-gradient(135deg,' + esc(c.color) + ',#D6AC55)">' + ic(c.icon) + '</div>' +
      '<div class="body"><h3>' + esc(c.name_ar) + '</h3><div class="meta">' + num(c.count) + ' كورس</div></div>' +
      '<span class="edit">' + ic('pencil') + '</span></a>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">المجالات</div><div class="brand-sub">' + list.length + ' مجال</div></div></div>',
        '<button class="icon-btn" onclick="location.hash=\'#/admin/category/new\'">' + ic('plus') + '</button>') +
      '<button class="btn" style="padding:13px;font-size:14px;margin:6px 0 14px" onclick="location.hash=\'#/admin/category/new\'">' + ic('plus') + ' إضافة مجال جديد</button>' +
      (rows || '<div class="empty-sm">مفيش مجالات لسه. ضيف أول مجال.</div>') +
      '<div class="note">دوس على أي مجال تعدّل اسمه أو أيقونته أو لونه. المجال اللي فيه كورسات مش بيتحذف غير لما تنقل كورساته.</div>' +
      '</div>' + tabbar('#/admin');
  }

  const CAT_ICONS = ['code', 'globe', 'brush', 'megaphone', 'calc', 'person', 'books', 'cap', 'board', 'tag', 'star', 'grid'];
  const CAT_COLORS = ['#247C75', '#D6AC55', '#101B32', '#8A6A22', '#C0563B', '#3B6EA5'];

  async function viewCategoryForm(slug) {
    const isNew = !slug;
    let c = { slug: '', name_ar: '', icon: 'grid', color: CAT_COLORS[0], sort_order: 0 };
    if (!isNew) {
      let list = [];
      try { list = await KANZ.adminCategories(); } catch (e) { return adminErr(e); }
      c = list.find(x => x.slug === slug);
      if (!c) return notFound();
    }
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin/categories\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">' + (isNew ? 'مجال جديد' : 'تعديل المجال') + '</div><div class="brand-sub">' + (isNew ? 'هيظهر في الرئيسية' : esc(c.name_ar)) + '</div></div></div>') +
      '<div class="form-card">' +
      field('c-name', 'اسم المجال', c.name_ar, 'text', 'مثال: برمجة') +
      (isNew ? field('c-slug', 'الرابط بالحروف الإنجليزية', '', 'text', 'programming', 'حروف إنجليزي صغيرة وأرقام وشرطات') : '<input type="hidden" id="c-slug" value="' + esc(c.slug) + '">') +
      '<div class="field"><label>الأيقونة</label><div class="iconpick" id="c-icons">' +
        CAT_ICONS.map(k => '<button type="button" class="ipick' + (k === c.icon ? ' on' : '') + '" data-k="' + k + '" onclick="KANZUI.pickCat(\'icon\',\'' + k + '\')">' + ic(k) + '</button>').join('') +
      '</div></div>' +
      '<div class="field"><label>اللون</label><div class="iconpick" id="c-colors">' +
        CAT_COLORS.map(k => '<button type="button" class="cpick' + (k === c.color ? ' on' : '') + '" data-k="' + k + '" style="background:' + k + '" onclick="KANZUI.pickCat(\'color\',\'' + k + '\')"></button>').join('') +
      '</div></div>' +
      field('c-sort', 'الترتيب في الرئيسية (الأصغر الأول)', c.sort_order || 0, 'number') +
      '</div>' +
      '<div class="form-actions"><button class="btn" onclick="KANZUI.saveCategory(' + (isNew ? 'true' : 'false') + ')">' + (isNew ? 'إنشاء المجال' : 'حفظ التعديلات') + '</button></div>' +
      (isNew ? '' : '<button class="btn ghost2" onclick="KANZUI.delCategory(\'' + esc(c.slug) + '\')">' + ic('trash') + ' حذف المجال</button>') +
      '<div style="height:86px"></div>' +
      '</div>' + tabbar('#/admin');
  }

  function viewAdminVersion() {
    const v = (window.KANZ_CONFIG && window.KANZ_CONFIG.APP_VERSION) || '1.0.0';
    return '<div class="note" style="margin-top:14px">نسخة الموقع: <b>' + esc(v) + '</b> — تحديث الملفات: <b>v66</b>. لو الأرقام دي قديمة عندك، اقفل التطبيق وافتحه تاني.</div>';
  }

  function viewAdminSettings() {
    return '<div class="screen fade-in">' + topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الصلاحيات والحساب</div><div class="brand-sub">حساب المالك</div></div></div>', spacer) +
      '<div class="profile"><div class="avatar">' + esc(first((state.user && state.user.name) || 'أ')[0] || 'أ') + '<span class="dot"></span></div>' +
      '<div><b>' + esc((state.user && state.user.name) || '') + '</b><span>' + esc((state.user && state.user.email) || '') + '</span></div></div>' +
      '<div class="menu"><a href="#/account"><span class="ic">' + ic('user') + '</span><span class="row-txt"><b>حسابي</b><div class="sub">بياناتك وتقدمك</div></span><span class="arrow">' + ic('back') + '</span></a></div>' +
      '<div class="note">' + ic('shield') + ' <b>إنت المالك الوحيد للمنصة.</b><br>الصلاحية دي متسجلة في جدول مقفول جوه قاعدة البيانات، ومحدش يقدر يعدّله من التطبيق. أي طالب تاني بيسجل بيدخل كطالب عادي، ولو حاول يفتح صفحات الإدارة قاعدة البيانات نفسها بترفض طلبه.</div>' +
      viewAdminVersion() +
      '</div>';
  }

  /* ---------------- views ---------------- */
  async function viewHome() {
    const cats = state.cats;
    const cont = await KANZ.continueCourse();
    const cs = await KANZ.allCourses();
    const picks = ['python-from-zero', 'english-basics', 'graphic-design-start'].map(s => cs.find(c => c.slug === s)).filter(Boolean);
    return '<div class="screen fade-in">' +
      topbar(brandBlock(), state.user ? bellBtn() : '') +
      '<div class="greet"><h1>أهلاً ' + esc(first(state.user ? state.user.name : 'بيك')) + '</h1><p>' + (state.user ? 'كمّل من حيث ما وقفت' : 'اختار كورس وابدأ دلوقتي — كله مجاني') + '</p></div>' +
      '<div class="search"><button class="go" onclick="KANZUI.searchNow()">' + ic('sliders') + '</button>' +
        '<input id="q" placeholder="دور على كورس أو مجال" onkeydown="if(event.key===\'Enter\')KANZUI.searchNow()">' +
        ic('search', 'glass') + '</div>' +
      '<div class="sec"><h2>المجالات</h2><a href="#/courses">كل المجالات</a></div>' +
      '<div class="cats">' + cats.map((c, i) =>
        '<a class="cat ' + (i === 0 ? 'on' : '') + '" href="#/category/' + c.slug + '">' + catIcon(c, i === 0) +
        '<b>' + esc(c.name) + '</b><span>' + c.count + ' كورس</span></a>').join('') +
        '<a class="cat more" href="#/courses"><div class="tile">' + ic('plus') + '</div><b>كل المجالات</b><span>&nbsp;</span></a>' +
      '</div>' +
      (cont ? '<a class="continue" href="#/lesson/' + cont.course.slug + '/' + cont.nextIdx + '">' +
        '<div class="lbl">كمّل اللي بدأته</div><h3>' + esc(cont.course.title) + '</h3>' +
        '<div class="row"><div class="playbtn">' + ic('play') + '</div>' +
        '<div class="bar"><i style="width:' + cont.percent + '%"></i></div>' +
        '<div class="cnt">' + cont.done.length + ' من ' + cont.total + '</div></div></a>' : '') +
      '<div class="sec"><h2>كورسات تبدأ بيها</h2><a href="#/courses">الكل</a></div>' +
      (picks.length ? picks.map(courseCard).join('') : '<div class="empty">مفيش كورسات لسه.</div>') +
      '</div>' + tabbar('#/home');
  }

  async function viewCourses() {
    const cs = await KANZ.allCourses();
    if (!cs.length) return '<div class="screen fade-in">' + topbar(brandBlock()) +
      '<div class="empty">مفيش كورسات منشورة لسه.<br>أول ما ينزل كورس هتلاقيه هنا.</div></div>' + tabbar('#/courses');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand-txt"><div class="brand-name">الكورسات</div><div class="brand-sub">' + cs.length + ' كورس في ' + state.cats.length + ' مجالات</div></div>') +
      state.cats.map(c => {
        const list = cs.filter(x => x.cat === c.slug);
        return '<div class="sec"><h2>' + esc(c.name) + '</h2><a href="#/category/' + c.slug + '">' + list.length + ' كورس</a></div>' +
          (list.length ? list.slice(0, 2).map(courseCard).join('') : '<div class="empty-sm">مفيش كورسات في المجال ده لسه.</div>');
      }).join('') + '</div>' + tabbar('#/courses');
  }

  const courseCard = (c) => {
    const cat = catBySlug(c.cat);
    return '<a class="course-card" href="#/course/' + c.slug + '">' +
      (state.covers && state.covers[c.slug] ? '<div class="cover has-img"><img src="' + esc(state.covers[c.slug]) + '" alt="" loading="lazy"></div>' : '<div class="cover">' + ic(cat.icon) + '</div>') +
      '<div class="body"><h3>' + esc(c.title) + '</h3>' +
      '<div class="meta">' + esc(c.instructor.name) + ' · ' + c.lessons.length + ' درس · ' + c.hours + ' ساعات</div>' +
      '<div class="foot">' + rateChip(c.slug) +
      '<span class="pill ' + (c.price ? 'paid' : 'free') + '">' + money(c.price) + '</span></div></div></a>';
  };

  async function viewCategory(slug) {
    const cat = state.cats.find(c => c.slug === slug) || catBySlug(slug);
    const list = await KANZ.courses(slug);
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="history.length>1?history.back():location.hash=\'#/home\'">' + ic('back') + '</button>' +
        '<div class="brand-txt"><div class="brand-name">' + esc(cat.name) + '</div><div class="brand-sub">' + list.length + ' كورس متاح</div></div></div>') +
      '<div class="cat-hero"><div class="lbl">المجال</div><h3>' + esc(cat.name) + '</h3>' +
      '<div class="sub">كل الكورسات المفتوحة في المجال ده، وبتزيد كل شهر.</div>' +
      '<div class="cat-stats"><div><b>' + list.length + '</b><span>كورس</span></div>' +
      '<div><b>' + list.reduce((n, c) => n + c.lessons.length, 0) + '</b><span>درس</span></div>' +
      '<div><b>' + list.reduce((n, c) => n + (c.students || 0), 0) + '</b><span>طالب</span></div></div></div>' +
      '<div class="sec"><h2>الكورسات</h2><span class="link">' + list.length + ' كورس</span></div>' +
      (list.length ? list.map(courseCard).join('') : '<div class="empty">مفيش كورسات في المجال ده لسه.</div>') +
      '</div>' + tabbar('#/courses');
  }

  const mapAdminCourse = (raw) => ({
    slug: raw.slug, cat: raw.category_slug, title: raw.title, desc: raw.description || '',
    price: 0, rating: raw.rating || 0, hours: raw.duration_hours || 1, level: raw.level || 'مبتدئ',
    instructor: { name: raw.instructor_name || 'كنوز', bio: raw.instructor_bio || '', initial: (raw.instructor_name || 'ك').trim()[0], color: '#247C75' },
    lessons: (raw.lessons || []).slice().sort((a, b) => a.position - b.position)
      .map(l => ({ t: l.title, yt: l.youtube_id, m: l.duration_minutes }))
  });

  async function viewCourse(slug, preview) {
    if (!preview) { try { KANZ.recordView(slug); } catch (e) { } }
    let c;
    if (preview) {
      const raw = await KANZ.adminCourse(slug);
      if (!raw) return notFound();
      c = mapAdminCourse(raw);
    } else {
      c = await KANZ.course(slug);
      if (!c) return notFound();
    }
    const p = preview ? { done: [], total: c.lessons.length, nextIdx: 0, percent: 0 } : await KANZ.progressOf(slug);
    const enrolled = preview ? true : await KANZ.isEnrolled(slug);
    const cat = catBySlug(c.cat);
    const go = (i) => preview ? '#/preview/' + slug + '/' + i : '#/lesson/' + slug + '/' + i;
    const locked = (i) => !unlocked(c, i, enrolled);
    return '<div class="fade-in">' +
      '<div class="hero' + (state.covers && state.covers[c.slug] ? ' has-cover' : '') + '"' + (state.covers && state.covers[c.slug] ? ' style="background-image:linear-gradient(180deg,rgba(11,18,32,.55),rgba(11,18,32,.86)),url(\'' + esc(state.covers[c.slug]) + '\');background-size:cover;background-position:center"' : '') + '><div class="rings"><i style="width:210px;height:210px;top:-40px;left:-60px"></i><i style="width:300px;height:300px;top:-90px;left:-110px"></i></div>' +
      '<div class="hero-top"><div style="display:flex;gap:8px"><button class="round" onclick="KANZUI.toast(\'اللينك اتنسخ\')">' + ic('share') + '</button>' +
      '<button class="round" onclick="KANZUI.toast(\'الكورس اتحفظ\')">' + ic('bookmark') + '</button></div>' +
      '<div class="hero-brand">' + '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="3.6" y="6.4" width="16.8" height="5.2" rx="2.2" fill="#101B32"/><rect x="3.6" y="12.7" width="16.8" height="5.4" rx="2.2" fill="#101B32"/><rect x="10.5" y="9.4" width="3" height="6.2" rx="1.5" fill="#D6AC55"/></svg> كنوز</div>' +
      '<button class="round solid" onclick="location.hash=\'#/category/' + c.cat + '\'">' + ic('back') + '</button></div>' +
      '<div class="hero-play"><a class="big" href="' + go(p.nextIdx) + '">' + ic('play') + '</a></div>' +
      '<div class="hero-chips"><span class="chip">' + c.lessons.length + ' درس</span><span class="chip">' + c.hours + ' ساعات</span><span class="chip">شهادة إتمام</span></div></div>' +
      '<div class="sheet"><div class="top"><span class="pill purple">' + esc(cat.name) + ' · ' + esc(c.level) + '</span>' +
      (rateInfo(c.slug).count ? '<span class="rate">' + rateInfo(c.slug).avg + ' ' + ic('star') + ' <span style="font-size:11px;opacity:.7">(' + rateInfo(c.slug).count + ')</span></span>' : '') + '</div>' +
      '<h1>' + esc(c.title) + '</h1>' +
      '<div class="instructor"><div class="avatar sm" style="background:linear-gradient(135deg,' + c.instructor.color + ',#247C75)">' + esc(c.instructor.initial) + '<i class="dot"></i></div>' +
      '<div class="who"><b>' + esc(c.instructor.name) + '</b><span>' + esc(c.instructor.bio) + '</span></div>' +
      '<span class="pill ' + (c.price ? 'paid' : 'free') + '" style="margin-inline-start:auto">' + money(c.price) + '</span></div>' +
      (preview ? '' : '<div class="prog"><div class="lbls"><span>' + p.done.length + ' من ' + p.total + ' درس</span><span>تقدمك في الكورس</span></div>' +
      '<div class="bar"><i style="width:' + p.percent + '%"></i></div></div>') +
      '<div class="tabs"><button class="on">الدروس</button><button onclick="KANZUI.toast(\'الاختبارات في المرحلة الجاية\')">الاختبارات</button><button onclick="KANZUI.toast(\'الملفات في المرحلة الجاية\')">الملفات</button></div>' +
      '<div style="padding-top:12px">' + c.lessons.map((l, i) => {
        const done = p.done.includes(i);
        const isCur = i === p.nextIdx && !done;
        const lk = locked(i);
        const st = done ? '<div class="state done">' + ic('check') + '</div>' : lk ? '<div class="state">' + ic('lock') + '</div>' : isCur ? '<div class="state play">' + ic('play') + '</div>' : '<div class="state">' + ic('play') + '</div>';
        return '<a class="lesson-item ' + (isCur ? 'cur' : '') + (lk ? ' locked' : '') + '" href="' + (lk ? 'javascript:KANZUI.toast(\'الدرس ده بعد الاشتراك في الكورس\')' : go(i)) + '">' +
          '<span class="num">الدرس ' + (i + 1) + '</span>' +
          '<div class="txt"><b>' + esc(l.t) + '</b><span>' + (lk ? 'بعد الاشتراك' : l.m + ' دقيقة') + '</span></div>' + st + '</a>';
      }).join('') + '</div>' + (preview ? '' : await reviewsSection(slug, enrolled)) + '</div></div>' +
      '<div class="sticky-cta">' + (preview
        ? '<button class="btn navy" onclick="location.hash=\'#/admin/pending\'">رجوع للمراجعة</button>'
        : '<button class="btn" onclick="KANZUI.courseCta(\'' + slug + '\',' + p.nextIdx + ')">' +
          (!enrolled ? (c.price > 0 ? 'اشترك في الكورس · ' + money(c.price) : 'ابدأ الكورس مجانًا') : 'كمّل الدرس') + ' ' + ic('play') + '</button>') + '</div>';
  }

  async function viewLesson(slug, idx, preview) {
    let c;
    if (preview) {
      const raw = await KANZ.adminCourse(slug);
      if (!raw) return notFound();
      c = mapAdminCourse(raw);
    } else {
      c = await KANZ.course(slug);
      if (!c) return notFound();
    }
    const i = Math.max(0, Math.min(idx, c.lessons.length - 1));
    const l = c.lessons[i];
    const p = preview ? { done: [], total: c.lessons.length, nextIdx: 0, percent: 0 } : await KANZ.progressOf(slug);
    const enrolled = preview ? true : await KANZ.isEnrolled(slug);
    const backTo = preview ? '#/preview/' + slug : '#/course/' + slug;
    const goL = (n) => preview ? '#/preview/' + slug + '/' + n : '#/lesson/' + slug + '/' + n;
    if (!unlocked(c, i, enrolled)) return '<div class="screen fade-in">' + topbar('<button class="icon-btn" onclick="history.back()">' + ic('back') + '</button>') +
      '<div class="empty" style="padding-top:60px">' + ic('lock') + '<p>الدرس ده بعد الاشتراك في الكورس.</p>' +
      '<button class="btn" onclick="KANZUI.enroll(\'' + slug + '\')">' + (c.price > 0 ? 'اشترك · ' + money(c.price) : 'ابدأ مجانًا') + '</button></div></div>';
    const done = p.done.includes(i);
    const next = i + 1 < c.lessons.length ? i + 1 : null;
    let files = [], filesErr = null;
    try { files = await KANZ.lessonFiles(slug, i); } catch (e) { filesErr = e; }
    let note = '';
    if (state.user) { try { note = await KANZ.note(slug, i); } catch (e) { note = ''; } }
    if (!note) { try { note = localStorage.getItem('kanz:note:' + slug + ':' + i) || ''; } catch (e) { } }
    return '<div class="fade-in">' +
      '<div class="lesson-top"><div class="brand"><button class="icon-btn light" onclick="location.hash=\'' + backTo + '\'">' + ic('back') + '</button>' +
      '<div class="brand-txt"><div class="brand-name">' + esc(l.t) + '</div><div class="brand-sub">الدرس ' + (i + 1) + ' من ' + c.lessons.length + '</div></div></div>' +
      (done ? '<span class="done-chip">' + ic('check') + '</span>' : '') + '</div>' +
      '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/' + l.yt + '?rel=0&modestbranding=1" title="' + esc(l.t) + '" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen></iframe></div>' +
      '<div class="lesson-body"><h1>' + esc(l.t) + '</h1>' +
      '<div class="credit">' + ic('globe') + ' <span>الفيديو من قناة <b>' + esc((c.instructor && c.instructor.name) || 'يوتيوب') + '</b>' +
      (/CC BY/i.test((c.instructor && c.instructor.bio) || '') ? ' · ترخيص Creative Commons (CC BY)' : '') +
      ' · <a href="https://www.youtube.com/watch?v=' + esc(l.yt) + '" target="_blank" rel="noopener">المصدر على يوتيوب</a></span></div>' +
      '<div class="meta">' + esc(c.title) + ' · ' + l.m + ' دقيقة</div>' +
      '<div class="lesson-tabs"><button class="ltab on" data-p="desc" onclick="KANZUI.lessonTab(this)">الوصف</button>' +
      '<button class="ltab" data-p="files" onclick="KANZUI.lessonTab(this)">المرفقات</button>' +
      '<button class="ltab" data-p="notes" onclick="KANZUI.lessonTab(this)">ملاحظاتي</button></div>' +
      '<div class="lpane" data-p="desc"><p>' + esc(c.desc) + '</p></div>' +
      '<div class="lpane hide" data-p="files">' + (files.length
        ? files.map(f => '<div class="lrow"><span class="num">' + ic('download') + '</span><span class="txt"><b>' + esc(f.name) + '</b><span>' + fileSize(f.size) + '</span></span>' +
          '<button class="btn line" style="width:auto;padding:7px 12px;font-size:11px" onclick="KANZUI.openFile(\'' + esc(f.path) + '\')">تحميل</button></div>').join('')
        : (filesErr ? '<div class="empty-sm">مقدرناش نحمّل المرفقات دلوقتي. <a href="javascript:KANZUI.retry()" style="color:#247C75">حاول تاني</a></div>'
          : '<div class="empty-sm">مفيش مرفقات على الدرس ده لسه.</div>')) + '</div>' +
      '<div class="lpane hide" data-p="notes"><textarea class="note-box" placeholder="اكتب ملاحظاتك على الدرس هنا..." oninput="KANZUI.saveNote(\'' + slug + '\',' + i + ',this.value)">' + esc(note) + '</textarea></div>' +
      (next != null ? '<button class="btn navy" onclick="location.hash=\'' + goL(next) + '\'">الدرس التالي</button><div style="height:10px"></div>' : '') +
      (preview ? '<div class="note">دي معاينة للمالك: الدرس بيتعرض زي ما الطالب هيشوفه بالظبط، ومفيش تقدم بيتسجل.</div>'
        : (!state.user ? '<a class="btn" href="#/login">سجّل دخول عشان نحفظ تقدمك</a>'
        : '<button class="btn ghost" onclick="KANZUI.complete(\'' + slug + '\',' + i + ')" ' + (done ? 'disabled' : '') + '>' + (done ? 'اتممته ✓' : 'علّم إنك خلصت الدرس') + '</button>')) +
      '<div class="sec"><h2>باقي الدروس</h2><a href="' + backTo + '">الكورس</a></div>' +
      c.lessons.map((x, j) => '<a class="lesson-item' + (j === i ? ' on' : '') + '" href="' + goL(j) + '">' +
        '<span class="num">الدرس ' + (j + 1) + '</span>' +
        '<div class="txt"><b>' + esc(x.t) + '</b><span>' + x.m + ' دقيقة</span></div>' +
        (p.done.includes(j) ? '<div class="state done">' + ic('check') + '</div>' : '<div class="state">' + ic('play') + '</div>') + '</a>').join('') +
      '</div></div>' + tabbar('#/home');
  }

  /* ---------------- الاختبارات والشهادات (بيانات المرحلة ١) ---------------- */
  const QUIZZES = {
    'digital-marketing': [
      { q: 'أول حاجة تعملها قبل أي حملة إعلانية؟', o: ['تحدد جمهورك', 'تظبط الميزانية', 'تختار الصورة'], a: 0 },
      { q: 'إيه أهم مقياس في التسويق بالمحتوى؟', o: ['عدد البوستات', 'تفاعل الجمهور', 'طول البوست'], a: 1 },
      { q: 'الإعلان المدفوع بيفرق عن المحتوى العادي في إيه؟', o: ['بيدفع فيه فلوس للوصول', 'مابيتكتبش', 'مابيتشافش'], a: 0 },
      { q: 'لما حملة تفشل، أول حاجة تراجعها؟', o: ['الجمهور والرسالة', 'توقف كل حاجة', 'تزود الميزانية'], a: 0 }
    ]
  };
  const QUIZ_FALLBACK = [
    { q: 'إيه أهم حاجة تبدأ بيها الدرس؟', o: ['تحدد هدفك', 'تفتح الفيديو وتقعد', 'تشتري كورس تاني'], a: 0 },
    { q: 'أفضل طريقة تثبت المعلومة؟', o: ['تسمعها مرة', 'تطبقها بإيدك', 'تقراها بسرعة'], a: 1 },
    { q: 'لو وقفت في نقطة مش فاهمها؟', o: ['تسيب الكورس', 'تسأل أو تراجع الدرس', 'تكمّل وتنساها'], a: 1 }
  ];
  const quizOf = (slug) => QUIZZES[slug] || QUIZ_FALLBACK;

  let quizRun = null;
  async function loadQuiz(slug) {
    let qs = null, qErr = null;
    try { qs = await KANZ.quiz(slug); } catch (e) { qErr = e; }
    if (qErr && KANZ.mode === 'live') return { error: qErr };
    if (qs === null) return { list: quizOf(slug).map((q, i) => ({ id: 'local-' + i, question: q.q, options: q.o })), local: true };
    return { list: qs, local: false };
  }

  async function viewQuizzes() {
    const cs = await KANZ.allCourses();
    if (!cs.length) return '<div class="screen fade-in">' + topbar(brandBlock()) +
      '<div class="empty">مفيش كورسات لسه، فأكيد مفيش اختبارات.</div></div>' + tabbar('#/quizzes');
    return '<div class="screen fade-in">' + topbar(brandBlock()) +
      '<div class="greet" style="padding-bottom:6px"><h1>الاختبارات</h1><p>اختبر نفسك بعد كل كورس، ولو عدّيت بتاخد شهادة.</p></div>' +
      cs.map(c => '<a class="quiz-row" href="#/quiz/' + c.slug + '"><div class="ic">' + ic('quiz') + '</div>' +
        '<div class="txt"><b>' + esc(c.title) + '</b><span>النجاح من ٦٠٪ · كذا محاولة مسموحة</span></div>' +
        '<span class="arrow">' + ic('back') + '</span></a>').join('') +
      '</div>' + tabbar('#/quizzes');
  }

  async function viewQuiz(slug) {
    const c = await KANZ.course(slug);
    if (!c) return notFound();
    const q = await loadQuiz(slug);
    if (q.error) return loadErr(q.error);
    const head = topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/course/' + slug + '\'">' + ic('back') + '</button>' +
      '<div class="brand-txt"><div class="brand-name">اختبار الكورس</div><div class="brand-sub">' + esc(c.title) + '</div></div></div>');
    if (!q.list.length) {
      return '<div class="screen fade-in">' + head +
        '<div class="empty">الاختبار ده لسه مش جاهز.<br>المعلم بيجهّز أسئلته دلوقتي، وتقدر تكمّل دروس الكورس في الوقت ده.</div>' +
        '<a class="btn" href="#/course/' + slug + '">رجوع للكورس</a></div>';
    }
    quizRun = { slug, list: q.list, local: q.local, answers: {} };
    return '<div class="screen fade-in">' + head + '<div id="quiz-box">' + quizStepHtml(0) + '</div></div>';
  }

  function quizStepHtml(i) {
    const run = quizRun; const q = run.list[i];
    return '<div class="quiz-head"><span>سؤال ' + (i + 1) + ' من ' + run.list.length + '</span>' +
      '<div class="qbar"><i style="width:' + Math.round((i / run.list.length) * 100) + '%"></i></div></div>' +
      '<h2 class="qtext">' + esc(q.question) + '</h2>' +
      (q.options || []).map((o, k) => '<button class="qopt" onclick="KANZUI.answer(' + i + ',' + k + ')">' +
        '<span class="dot"></span>' + esc(o) + '</button>').join('') +
      '<div class="note">مفيش رجوع لورا، جاوب اللي تعرفه.</div>';
  }

  async function quizResultHtml() {
    const run = quizRun;
    let score = 0, total = run.list.length, percent = 0, passed = false;
    if (run.local) {
      const hard = quizOf(run.slug);
      score = run.list.reduce((n, q, i) => n + (run.answers[q.id] === (hard[i] || {}).a ? 1 : 0), 0);
      percent = total ? Math.round((score / total) * 100) : 0;
      passed = percent >= 60;
    } else {
      if (!state.user) {
        return '<div class="quiz-result fail"><h2>سجّل دخول الأول</h2>' +
          '<p>عشان نحسب محاولتك وتقدر تاخد شهادة، لازم تكون داخل بحسابك.</p>' +
          '<a class="btn" href="#/login">تسجيل الدخول</a></div>';
      }
      try {
        const r = await KANZ.submitQuiz(run.slug, run.answers);
        score = r.score; total = r.total; percent = r.percent; passed = r.passed;
      } catch (e) {
        return '<div class="quiz-result fail"><h2>مقدرناش نحسب المحاولة</h2>' +
          '<p>' + esc(e.message || 'جرب تاني.') + '</p>' +
          '<a class="btn" href="#/quiz/' + run.slug + '">جرب تاني</a></div>';
      }
    }
    let done = 0, lessons = 0;
    try {
      const c = await KANZ.course(run.slug);
      lessons = (c && c.lessons ? c.lessons.length : 0);
      done = (await KANZ.done(run.slug)).length;
    } catch (e) { }
    const finished = lessons > 0 && done >= lessons;
    const head = '<div class="quiz-result ' + (passed ? 'pass' : 'fail') + '">' +
      '<div class="score"><b>' + percent + '٪</b><span>' + score + ' من ' + total + ' صح</span></div>' +
      '<h2>' + (passed ? 'عدّيت!' : 'محاولة كويسة') + '</h2>';
    if (!passed) return head + '<p>راجع الدروس وجرب تاني، النجاح من ٦٠٪.</p><a class="btn ghost" href="#/course/' + run.slug + '">رجوع للكورس</a></div>';
    if (!finished) return head + '<p>فاضل ' + (lessons - done) + ' درس في الكورس (خلّصت ' + done + ' من ' + lessons + '). الشهادة بتطلع بعد ما تخلص كل الدروس — ومحاولتك الناجحة محفوظة لك.</p>' +
      '<a class="btn" href="#/course/' + run.slug + '">كمّل الدروس</a><div style="height:10px"></div><a class="btn ghost" href="#/cert/' + run.slug + '">شوف صفحة الشهادة</a></div>';
    return head + '<p>خد شهادتك دلوقتي، وفيها كود تقدر تبعته لأي حد يتأكد منه.</p>' +
      '<button class="btn" onclick="KANZUI.issueCert(\'' + run.slug + '\')">خد الشهادة</button><div style="height:10px"></div>' +
      '<a class="btn ghost" href="#/course/' + run.slug + '">رجوع للكورس</a></div>';
  }

  async function viewCert(slug) {
    const c = await KANZ.course(slug);
    if (!c) return notFound();
    let rec = null, certErr = null;
    try { rec = await KANZ.certificate(slug); } catch (e) { certErr = e; }
    if (!rec && certErr && /اتصال|الشبكة/i.test(certErr.message || '')) return loadErr(certErr);
    if (!rec) {
      let done = 0;
      try { done = (await KANZ.done(slug)).length; } catch (e) { }
      const total = (c.lessons || []).length;
      return '<div class="screen fade-in">' + topbar(brandBlock()) +
        '<div class="empty">مفيش شهادة للكورس ده لسه.<br>خلّصت ' + done + ' من ' + total + ' درس — الشهادة بتطلع بعد ما تخلص كل الدروس وتعدّي الاختبار.</div>' +
        '<a class="btn" href="#/course/' + slug + '">كمّل الكورس</a></div>' + tabbar('#/home');
    }
    const name = rec.full_name || rec.name || 'طالب كنوز';
    const title = rec.course_title || rec.title || c.title;
    const when = new Date(rec.issued_at || rec.date || Date.now());
    const dateStr = when.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
    return '<div class="screen fade-in cert-screen">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/course/' + slug + '\'">' + ic('back') + '</button>' +
        '<div class="brand-txt"><div class="brand-name">شهادة إتمام</div><div class="brand-sub">كنوز</div></div></div>') +
      '<div class="cert-card"><div class="cert-brand">' + logo() + '</div>' +
      '<div class="cert-kicker">شهادة إتمام</div>' +
      '<h2 class="cert-name">' + esc(name) + '</h2>' +
      '<p class="cert-line">أتم بنجاح كورس</p>' +
      '<h3 class="cert-course">' + esc(title) + '</h3>' +
      '<div class="cert-foot"><div><span>التاريخ</span><b>' + dateStr + '</b></div><div><span>كود التحقق</span><b class="code">' + esc(rec.code) + '</b></div></div>' +
      '<div class="cert-seal">' + ic('star') + '</div></div>' +
      '<div class="cert-actions"><button class="btn" onclick="location.hash=\'#/cert/' + esc(slug) + '/print\'">' + ic('download') + ' حمّل الشهادة PDF</button>' +
      '<div style="height:10px"></div><button class="btn navy" onclick="KANZUI.shareCert(\'' + esc(rec.code) + '\')">' + ic('share') + ' شارك الشهادة</button>' +
      '<div style="height:10px"></div><a class="btn ghost" href="#/verify/' + esc(rec.code) + '">صفحة التحقق من الشهادة</a></div>' +
      '<div class="note">أي حد معاه الكود ده يقدر يتأكد من الشهادة من صفحة التحقق، من أي جهاز.</div></div>' + tabbar('#/account');
  }

  async function viewCertPrint(slug) {
    let c = null, rec = null, certErr = null;
    try { c = await KANZ.course(slug); } catch (e) { }
    try { rec = await KANZ.certificate(slug); } catch (e) { certErr = e; }
    if (!rec) return certErr ? loadErr(certErr) : notFound();
    const name = rec.full_name || rec.name || 'طالب كنوز';
    const title = rec.course_title || rec.title || (c && c.title) || '';
    const when = new Date(rec.issued_at || rec.date || Date.now());
    const dateStr = when.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
    const vurl = location.origin + location.pathname + '#/verify/' + rec.code;
    return '<div class="print-page"><div class="print-cert">' +
      '<div class="pc-brand">' + logo() + '</div>' +
      '<div class="pc-kicker">شهادة إتمام</div>' +
      '<h1 class="pc-name">' + esc(name) + '</h1>' +
      '<p class="pc-line">أتم بنجاح كورس</p>' +
      '<h2 class="pc-course">' + esc(title) + '</h2>' +
      '<div class="pc-foot"><div><span>التاريخ</span><b>' + dateStr + '</b></div>' +
      '<div><span>كود التحقق</span><b class="code">' + esc(rec.code) + '</b></div></div>' +
      '<div class="pc-url">' + esc(vurl) + '</div>' +
      '<div class="pc-seal">' + ic('star') + '</div></div>' +
      '<div class="print-hint">لو نافذة الطباعة مفتحتش، اضغط الزرار ده.<button class="btn navy" onclick="window.print()">حفظ PDF</button></div></div>';
  }

  async function viewVerify(code) {
    const clean = String(code || '').trim().toUpperCase();
    let rec = null;
    if (clean) { try { rec = await KANZ.verifyCertificate(clean); } catch (e) { rec = { unavailable: true }; } }
    let box = '';
    if (clean) {
      if (rec && rec.unavailable) {
        box = '<div class="verify-bad">' + ic('lock') + '<div><b>التحقق مش شغال دلوقتي</b><span>جرب تاني بعد شوية.</span></div></div>';
      } else if (rec) {
        const when = new Date(rec.issued_at || rec.date || Date.now()).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
        box = '<div class="verify-ok">' + ic('check') + '<div><b>شهادة صحيحة</b><span>' + esc(rec.full_name || rec.name || '') + ' · ' + esc(rec.course_title || rec.title || '') + '</span><span>' + when + '</span></div></div>';
      } else {
        box = '<div class="verify-bad">' + ic('lock') + '<div><b>مفيش شهادة بالكود ده</b><span>اتأكد من الكود تاني.</span></div></div>';
      }
    }
    return '<div class="screen fade-in">' + topbar(brandBlock()) +
      '<div class="greet"><h1>التحقق من شهادة</h1><p>اكتب كود الشهادة اللي وصلك.</p></div>' +
      '<div class="field"><label>كود الشهادة</label><input id="f-code" placeholder="KZ-XXXXXX" value="' + esc(clean) + '"></div>' +
      '<button class="btn" onclick="location.hash=\'#/verify/\'+((document.getElementById(\'f-code\')||{}).value||\'\').trim()">تحقق</button>' +
      box + '</div>';
  }

  async function viewSearch(q) {
    const r = await KANZ.search(q);
    return '<div class="screen fade-in">' + topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/home\'">' + ic('back') + '</button>' +
      '<div class="brand-txt"><div class="brand-name">نتيجة البحث</div><div class="brand-sub">' + esc(q) + '</div></div></div>') +
      '<div class="sec"><h2>كورسات</h2><span class="link">' + r.courses.length + '</span></div>' +
      (r.courses.length ? r.courses.map(courseCard).join('') : '<div class="empty">مفيش كورس بالاسم ده.</div>') +
      '<div class="sec"><h2>دروس</h2><span class="link">' + r.lessons.length + '</span></div>' +
      (r.lessons.length ? r.lessons.map(x => '<a class="lesson-row" href="#/lesson/' + x.course.slug + '/' + x.idx + '">' +
        '<div class="thumb">' + ic('play') + '</div><div class="txt"><b>' + esc(x.lesson.t) + '</b><span>' + esc(x.course.title) + '</span></div></a>').join('')
        : '<div class="empty">مفيش درس بالاسم ده.</div>') + '</div>' + tabbar('#/home');
  }

  function authForm(kind) {
    const signup = kind === 'signup';
    const role = state.signupRole || 'student';
    const roleCard = (k, ico, t, d) => '<div class="rolecard' + (role === k ? ' on' : '') + '" id="rc-' + k + '" onclick="KANZUI.setRole(\'' + k + '\')">' +
      '<span class="tick">' + ic('check') + '</span><span class="rico">' + ic(ico) + '</span><b>' + t + '</b><span class="rdesc">' + d + '</span></div>';
    return '<div class="screen auth fade-in">' +
      '<div class="logo-lg">' + logo() + '</div>' +
      '<h1>' + (signup ? 'اعمل حساب في كنوز' : 'أهلاً بيك تاني') + '</h1>' +
      '<p class="sub">' + (signup ? 'اختار نوع حسابك الأول — كل نوع له شاشته وصلاحياته.' : 'سجّل دخولك وكمّل اللي بدأته.') + '</p>' +
      (signup ? '<div class="roles">' +
        roleCard('student', 'cap', 'طالب', 'بتتعلم، بتحل اختبارات، وبتاخد شهادة') +
        roleCard('teacher', 'board', 'معلم', 'بتعمل كورسات، بترفع دروسك، وبتتابع طلابك') + '</div>' : '') +
      '<form id="authform" onsubmit="return false">' +
      (signup ? '<div class="field"><label>الاسم</label><input id="f-name" placeholder="اسمك بالكامل" autocomplete="name"></div>' : '') +
      '<div class="field"><label>الإيميل</label><input id="f-email" type="email" placeholder="name@mail.com" autocomplete="email"></div>' +
      '<div class="field"><label>الباسورد</label>' +
        '<div class="pw"><input id="f-pass" type="password" placeholder="٦ حروف أو أرقام على الأقل" autocomplete="' + (signup ? 'new-password' : 'current-password') + '">' +
        '<button type="button" class="pw-eye" aria-label="إظهار الباسورد" onclick="KANZUI.togglePw(\'f-pass\',this)">' + ic('eye') + '</button></div></div>' +
      (signup ? '' : '<label class="check remember"><input type="checkbox" id="f-remember" checked> تذكرني على الجهاز ده</label>' +
        '<div class="forgot"><a href="#/forgot">نسيت كلمة السر؟</a></div>') +
      '<div id="auth-err"></div>' +
      '<button class="btn" onclick="KANZUI.auth(\'' + kind + '\')">' + (signup ? 'إنشاء الحساب' : 'دخول') + '</button>' +
      '</form>' +
      (signup ? '<div class="tn">حساب المعلم: أول كورس بيتراجع من إدارة كنوز قبل ما يظهر على الموقع، والموافقة بتوصلك في حسابك.</div>' : '') +
      '<div class="switch">' + (signup ? 'عندك حساب؟ <a href="#/login">سجّل دخول</a>' : 'لسه معندكش حساب؟ <a href="#/signup">اعمل حساب جديد</a>') + '</div>' +
      (state.mode === 'demo' ? '<div class="note">إحنا لسه في وضع التجربة: الحساب هنا بيتحفظ على جهازك بس. أول ما نوصّل قاعدة البيانات هيتحفظ في السحابة ويفتح على أي موبايل.</div>' : '') +
      '</div>';
  }

  function viewForgot() {
    return '<div class="screen auth fade-in">' +
      '<div class="logo-lg">' + logo() + '</div>' +
      '<h1>نسيت كلمة السر؟</h1>' +
      '<p class="sub">اكتب إيميلك وإحنا نبعتلك لينك تعمل بيه كلمة سر جديدة.</p>' +
      '<form id="authform" onsubmit="return false">' +
      '<div class="field"><label>الإيميل</label><input id="f-email" type="email" placeholder="name@mail.com" autocomplete="email"></div>' +
      '<div id="auth-err"></div>' +
      '<button class="btn" onclick="KANZUI.forgot()">ابعت اللينك</button>' +
      '</form>' +
      '<div class="switch"><a href="#/login">رجوع لتسجيل الدخول</a></div>' +
      '</div>';
  }

  function viewReset() {
    return '<div class="screen auth fade-in">' +
      '<div class="logo-lg">' + logo() + '</div>' +
      '<h1>كلمة سر جديدة</h1>' +
      '<p class="sub">اكتب كلمة السر الجديدة مرتين، وبعدها هتدخل على حسابك على طول.</p>' +
      '<form id="authform" onsubmit="return false">' +
      '<div class="field"><label>كلمة السر الجديدة</label>' +
        '<div class="pw"><input id="f-pass" type="password" placeholder="٦ حروف أو أرقام على الأقل" autocomplete="new-password">' +
        '<button type="button" class="pw-eye" aria-label="إظهار الباسورد" onclick="KANZUI.togglePw(\'f-pass\',this)">' + ic('eye') + '</button></div></div>' +
      '<div class="field"><label>تأكيد كلمة السر</label>' +
        '<div class="pw"><input id="f-pass2" type="password" placeholder="اكتبها تاني" autocomplete="new-password">' +
        '<button type="button" class="pw-eye" aria-label="إظهار الباسورد" onclick="KANZUI.togglePw(\'f-pass2\',this)">' + ic('eye') + '</button></div></div>' +
      '<div id="auth-err"></div>' +
      '<button class="btn" onclick="KANZUI.savePassword()">احفظ كلمة السر</button>' +
      '</form>' +
      '<div class="switch"><a href="#/login">رجوع لتسجيل الدخول</a></div>' +
      '</div>';
  }

  async function viewAccount() {
    if (!state.user) { location.hash = '#/login'; return ''; }
    const enr = await KANZ.enrolls();
    const rows = [];
    for (const s of enr) { const p = await KANZ.progressOf(s); if (p) rows.push(p); }
    const totalDone = rows.reduce((a, p) => a + p.done.length, 0);
    return '<div class="screen fade-in">' + topbar(brandBlock()) +
      '<div class="profile"><div class="avatar">' + esc(first(state.user.name)[0] || 'أ') + '</div>' +
      '<div><b>' + esc(state.user.name) + '</b><span>' + esc(state.user.email) + '</span></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">' +
      '<div class="profile" style="margin:0;flex-direction:column;align-items:flex-start;gap:2px;padding:14px"><span>كورساتي</span><b style="font-size:22px">' + rows.length + '</b></div>' +
      '<div class="profile" style="margin:0;flex-direction:column;align-items:flex-start;gap:2px;padding:14px"><span>دروس خلصتها</span><b style="font-size:22px">' + totalDone + '</b></div></div>' +
      '<div class="sec"><h2>كورساتي</h2><a href="#/courses">زوّد</a></div>' +
      (rows.length ? '' : '<div class="empty-sm">لسه مشترك في كورس. اختار كورس وابدأ من «كل الكورسات».</div>') +
      rows.map(p => '<a class="course-card" href="#/course/' + p.course.slug + '">' +
        '<div class="cover" style="background:linear-gradient(135deg,' + catBySlug(p.course.cat).color + ',#D6AC55)">' + ic(catBySlug(p.course.cat).icon) + '</div>' +
        '<div class="body"><h3>' + esc(p.course.title) + '</h3><div class="meta">' + p.done.length + ' من ' + p.total + ' درس</div>' +
        '<div class="prog" style="margin-top:6px"><div class="bar"><i style="width:' + p.percent + '%"></i></div></div></div></a>').join('') +
      '<div class="menu"><button onclick="KANZUI.nameSheet()"><span class="ic">' + ic('pencil') + '</span>تعديل اسمي<span class="arrow">' + ic('back') + '</span></button>' +
      '<button onclick="KANZUI.install()"><span class="ic">' + ic('download') + '</span>تثبيت كنوز على الموبايل<span class="arrow">' + ic('back') + '</span></button>' +
      '<a href="#/courses"><span class="ic">' + ic('books') + '</span>كل الكورسات<span class="arrow">' + ic('back') + '</span></a>' +
      '<button onclick="KANZUI.logout()"><span class="ic">' + ic('logout') + '</span>تسجيل الخروج<span class="arrow">' + ic('back') + '</span></button></div>' +
      '<div class="note">' + (state.mode === 'demo'
        ? 'وضع التجربة: البيانات محفوظة على الجهاز ده. أول ما نربط Supabase، حسابك وتقدمك هيتحفظوا في السحابة.'
        : 'متصل بقاعدة البيانات. تقدمك محفوظ في حسابك.') + '</div>' +
      '</div>' + tabbar('#/account');
  }

  async function adminOk() {
    if (!state.user) { toast('سجّل دخول الأول'); location.hash = '#/login'; return false; }
    if (!state.owner) { toast('الصفحة دي للمالك بس'); location.hash = '#/home'; return false; }
    return true;
  }

  const INNER = ['course', 'lesson', 'preview', 'quiz', 'cert', 'verify', 'search', 'category', 'forgot', 'reset'];
  const fabFor = (page, parts) => {
    const inner = INNER.indexOf(page) > -1 || ((page === 'admin' || page === 'teacher') && parts[1]);
    if (!inner) return '';
    return '<a class="fab-home" href="#/home" aria-label="الرئيسية" title="الرئيسية">' + ic('home') + '</a>';
  };
  const notFound = () => '<div class="screen fade-in">' + topbar(brandBlock()) + '<div class="empty">الصفحة مش موجودة. <a href="#/home" style="color:#247C75">الرئيسية</a></div></div>';

  /* شاشة فشل التحميل: بتفرّق بين «الصفحة مش موجودة» و«مقدرناش نوصل للسيرفر» */
  const loadErr = (e) => {
    const msg = (e && e.message) || 'حصلت مشكلة في الاتصال.';
    const offline = /اتصال|الشبكة|fetch|network/i.test(msg);
    return '<div class="screen fade-in">' + topbar(brandBlock()) +
      '<div class="empty" style="padding-top:46px">' + ic(offline ? 'globe' : 'lock') +
      '<h2 style="margin:12px 0 6px;font-size:17px">' + (offline ? 'مفيش اتصال بالنت' : 'مقدرناش نحمّل الصفحة') + '</h2>' +
      '<p style="margin:0 0 18px;line-height:1.8">' + esc(msg) + '</p>' +
      '<button class="btn" style="max-width:230px;margin:0 auto" onclick="KANZUI.retry()">حاول تاني</button>' +
      '<div style="height:10px"></div><a class="btn ghost2" href="#/home" style="max-width:230px;margin:0 auto">رجوع للرئيسية</a></div></div>';
  };

  /* ---------------- المعلمون ---------------- */
  async function teacherOk() {
    if (!state.user) { toast('سجّل دخول الأول'); location.hash = '#/login'; return false; }
    if (state.role === 'teacher') return true;
    if (state.owner) { toast('إنت مالك المنصة: كورساتك بتتدار من لوحة التحكم'); location.hash = '#/admin'; return false; }
    toast('الصفحة دي للمعلمين بس');
    location.hash = '#/home';
    return false;
  }

  const statusPill = (st) => {
    const m = { draft: ['grey', 'مسودة'], pending: ['gold', 'قيد مراجعة المالك'], published: ['free', 'منشور'], needs_changes: ['warn', 'محتاج تعديل'] };
    const x = m[st] || m.draft;
    return '<span class="pill ' + x[0] + '">' + x[1] + '</span>';
  };

  async function viewTeacher() {
    let s = { total: 0, published: 0, pending: 0, students: 0 }, list = [];
    try { s = await KANZ.teacherStats(); list = await KANZ.teacherCourses(); } catch (e) { return adminErr(e); }
    const name = first((state.user && state.user.name) || 'معلم');
    const rows = list.map(c => '<a class="a-course" href="#/teacher/course/' + esc(c.slug) + '">' + coverOf(c.category_slug, c.slug) +
      '<div class="body"><h3>' + esc(c.title) + '</h3><div class="meta">' + (c.lessons_count || 0) + ' درس' +
      (c.status === 'published' ? ' · ' + num(c.students_count || 0) + ' طالب' : '') + '</div></div>' +
      statusPill(c.status) + '</a>').join('');
    const steps = [['١', 'ارفع الكورس ودروسه من هنا.'], ['٢', 'اضغط «إرسال للمراجعة» في صفحة الكورس.'],
      ['٣', 'إدارة كنوز تراجع المحتوى وتوافق أو تطلب تعديل.'], ['٤', 'بعد الموافقة الكورس يظهر على الموقع والطلبة يسجلوا فيه.']];
    return '<div class="fade-in"><div class="ahero">' +
      '<div class="ahero-top"><div class="abrand">' + logo() + '<div><b>لوحة المعلم</b><span>' + esc(name) + ' · معلم في كنوز</span></div></div>' +
      '<span class="owner-chip">معلم</span></div>' +
      '<div class="astats"><div><b>' + num(s.total) + '</b><span>كورساتي</span></div>' +
      '<div><b>' + num(s.published) + '</b><span>منشور</span></div>' +
      '<div><b>' + num(s.pending) + '</b><span>قيد المراجعة</span></div>' +
      '<div><b>' + num(s.students) + '</b><span>طالب</span></div></div></div>' +
      '<div class="abody">' +
      '<button class="btn" style="padding:14px;font-size:14px;margin-bottom:16px" onclick="location.hash=\'#/teacher/course/new\'">' + ic('plus') + ' أضف كورس جديد</button>' +
      await teacherProfileSection() +
      '<div class="sec"><h2>كورساتي</h2><span class="link">' + num(list.length) + '</span></div>' +
      (rows || '<div class="empty-sm">مفيش كورسات لسه. ابدأ بأول كورس.</div>') +
      '<div class="tcard"><h3><i></i>الكورس بيظهر للطلبة إزاي</h3>' +
      steps.map(x => '<div class="tstep"><span class="n">' + x[0] + '</span><div>' + x[1] + '</div></div>').join('') +
      '</div></div>' + tabbar('#/teacher');
  }

  async function viewTeacherCourse(slug) {
    let c;
    try { c = await KANZ.adminCourse(slug); } catch (e) { return adminErr(e); }
    if (!c) return notFound();
    const st = c.status || (c.published ? 'published' : 'draft');
    const base = '#/teacher/course/' + esc(c.slug);
    const lessons = (c.lessons || []).slice().sort((a, b) => a.position - b.position).map((l, i, arr) =>
      '<a class="lrow" href="' + base + '/lesson/' + esc(l.id) + '">' +
      '<span class="num">' + l.position + '</span>' +
      '<span class="txt"><b>' + esc(l.title) + '</b><span>' + l.duration_minutes + ' دقيقة</span></span>' +
      mvBtns(c.slug, l.id, i, arr.length, true) +
      '<span class="edit">' + ic('pencil') + '</span></a>').join('');
    const canSubmit = st === 'draft' || st === 'needs_changes';
    let reqs = [];
    try { reqs = (await KANZ.myRequests()).filter(r => r.course_slug === slug); } catch (e) { }
    const pendReq = reqs.filter(r => r.status === 'pending')[0];
    const lastReq = reqs[0];
    const reqCard = pendReq
      ? '<div class="tcard" style="background:#fff;border-color:var(--line)"><h3><i></i>طلبك عند الإدارة</h3>' +
        '<div class="tstep"><span class="n">' + (pendReq.kind === 'delete' ? '×' : '✎') + '</span><div>' +
        (pendReq.kind === 'delete' ? 'طلب حذف الكورس' : 'طلب تعديل بيانات الكورس') +
        (pendReq.note ? '<br><span style="color:#6E7688">' + esc(pendReq.note) + '</span>' : '') + '</div></div>' +
        '<div class="tstep"><span class="n">…</span><div>مستني رد إدارة كنوز. الكورس شغال زي ما هو لحد ما ترد.</div></div></div>'
      : (lastReq ? '<div class="note">آخر طلب: ' + (lastReq.kind === 'delete' ? 'حذف' : 'تعديل') + ' — ' +
        (lastReq.status === 'approved' ? 'اتوافق عليه' : 'مترفض') + '</div>' : '');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/teacher\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">كورسي</div><div class="brand-sub">' + (c.lessons || []).length + ' درس</div></div></div>',
        '<button class="icon-btn" onclick="location.hash=\'' + base + '/lesson/new\'">' + ic('plus') + '</button>') +
      '<div class="a-head"><div class="top">' + coverOf(c.category_slug, c.slug) +
      '<div style="flex:1;min-width:0"><h2>' + esc(c.title) + '</h2><div class="meta">' + (c.lessons || []).length + ' درس</div></div>' + statusPill(st) + '</div>' +
      (st === 'needs_changes' && c.review_note ? '<div class="anote">ملاحظة الإدارة: ' + esc(c.review_note) + '</div>' : '') +
      (st === 'pending' ? '<div class="note">كورسك عند إدارة كنوز دلوقتي. أول ما يتراجع هتلاقي الرد هنا.</div>' : '') +
      '<div class="acts"><button class="btn" onclick="location.hash=\'' + base + '/edit\'">تعديل بيانات الكورس</button></div>' +
      '<button class="btn ghost" style="margin-top:8px" onclick="location.hash=\'' + base + '/quiz\'">' + ic('quiz') + ' أسئلة الاختبار</button>' +
      (canSubmit ? '<div class="acts" style="margin-top:8px"><button class="btn navy" onclick="KANZUI.submitCourse(\'' + esc(c.slug) + '\')">إرسال للمراجعة</button></div>' : '') +
      (st === 'published' && !pendReq ? '<div class="arow" style="margin-top:9px">' +
        '<button class="btn line" onclick="KANZUI.askRequest(\'' + esc(c.slug) + '\',\'edit\')">طلب تعديل</button>' +
        '<button class="btn ghost2" onclick="KANZUI.askRequest(\'' + esc(c.slug) + '\',\'delete\')">طلب حذف</button></div>' : '') +
      '</div>' + reqCard +
      '<div class="sec"><h2>الدروس</h2><span class="link">' + (c.lessons || []).length + '</span></div>' +
      (lessons || '<div class="empty-sm">مفيش دروس لسه. ضيف أول درس.</div>') +
      '</div><div class="sticky-cta"><button class="btn" onclick="location.hash=\'' + base + '/lesson/new\'">' + ic('plus') + ' إضافة درس جديد</button></div>';
  }

  async function viewTeacherStudents() {
    let list = [];
    try { list = await KANZ.teacherCourses(); } catch (e) { return adminErr(e); }
    const rows = list.map(c => '<div class="a-course">' + coverOf(c.category_slug, c.slug) +
      '<div class="body"><h3>' + esc(c.title) + '</h3><div class="meta">' + num(c.students_count || 0) + ' طالب مشترك</div></div>' +
      statusPill(c.status) + '</div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/teacher\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">طلبة كورساتي</div><div class="brand-sub">أرقام الاشتراك في كل كورس</div></div></div>') +
      (rows || '<div class="empty-sm">لسه مفيش كورسات.</div>') + '</div>' + tabbar('#/teacher/students');
  }

  async function viewAdminTeachers() {
    let list;
    try { list = await KANZ.adminTeachers(); } catch (e) { return adminErr(e); }
    const rows = list.map(t => '<div class="a-course">' +
      '<div class="cover" style="background:linear-gradient(135deg,#247C75,#D6AC55)">' + ic('user') + '</div>' +
      '<div class="body"><h3>' + esc(t.full_name || 'معلم') + '</h3>' +
      '<div class="meta">' + (t.email ? esc(t.email) + ' · ' : '') + num(t.courses || 0) + ' كورس · ' + num(t.published || 0) + ' منشور · ' + num(t.pending || 0) + ' قيد المراجعة ' + suspPill(t) + '</div></div>' +
      userActions(t, t.full_name || 'المعلم') + '</div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">المعلمون</div><div class="brand-sub">' + list.length + ' معلم</div></div></div>') +
      (rows || '<div class="empty-sm">مفيش معلمين مسجلين لسه. أي حد يعمل حساب ويختار «معلم» هيظهر هنا.</div>') +
      '</div>' + tabbar('#/admin');
  }

  async function viewAdminPending(tab) {
    tab = tab || 'courses';
    let courses = [], reqs = [];
    try { courses = await KANZ.pendingCourses(); } catch (e) { return adminErr(e); }
    try { reqs = await KANZ.pendingRequests(); } catch (e) { reqs = []; }
    const tabs = '<div class="tabs" style="margin:6px 0 12px">' +
      '<button class="' + (tab === 'courses' ? 'on' : '') + '" onclick="location.hash=\'#/admin/pending\'">كورسات جديدة (' + courses.length + ')</button>' +
      '<button class="' + (tab === 'requests' ? 'on' : '') + '" onclick="location.hash=\'#/admin/requests\'">طلبات تعديل وحذف (' + reqs.length + ')</button></div>';
    if (tab === 'requests') {
      const rrows = reqs.map(r => '<div class="a-course" style="align-items:flex-start;' + (r.kind === 'delete' ? 'border:1px solid rgba(192,86,59,.35)' : '') + '">' +
        coverOf('') +
        '<div class="body"><div style="display:flex;align-items:center;gap:6px"><h3 style="flex:1">' + esc(r.course_title) + '</h3>' +
        '<span class="pill ' + (r.kind === 'delete' ? 'warn' : 'gold') + '">' + (r.kind === 'delete' ? 'طلب حذف' : 'طلب تعديل') + '</span></div>' +
        (r.note ? '<div class="meta" style="color:#3B4358">' + esc(r.note) + '</div>' : '') +
        '<div class="arow">' +
        '<button class="btn" onclick="KANZUI.approveRequest(\'' + esc(r.id) + '\',\'' + esc(r.kind) + '\',\'' + esc(r.course_slug) + '\')">' + (r.kind === 'delete' ? 'موافقة على الحذف' : 'موافقة على التعديل') + '</button>' +
        '<button class="btn line" onclick="KANZUI.rejectRequest(\'' + esc(r.id) + '\')">رفض</button>' +
        '</div></div></div>').join('');
      return '<div class="screen fade-in">' +
        topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الموافقات</div><div class="brand-sub">' + reqs.length + ' طلب</div></div></div>') +
        tabs + (rrows || '<div class="empty-sm">مفيش طلبات تعديل أو حذف مستنية.</div>') + '</div>' + tabbar('#/admin');
    }
    const list = courses;
    const rows = list.map(c => '<div class="a-course" style="align-items:flex-start">' + coverOf(c.category_slug, c.slug) +
      '<div class="body"><h3>' + esc(c.title) + '</h3>' +
      '<div class="meta">' + esc(c.instructor_name) + ' · ' + (c.lessons_count || 0) + ' درس</div>' +
      '<div class="arow">' +
      '<button class="btn" onclick="KANZUI.reviewCourse(\'' + esc(c.slug) + '\',\'published\')">موافقة ونشر</button>' +
      '<button class="btn line" onclick="KANZUI.reviewCourse(\'' + esc(c.slug) + '\',\'needs_changes\')">محتاج تعديل</button>' +
      '</div>' +
      '<div class="arow">' +
      '<button class="btn line" onclick="location.hash=\'#/preview/' + esc(c.slug) + '\'">' + ic('eye') + ' معاينة الكورس</button>' +
      '<button class="btn ghost2" onclick="KANZUI.deleteCourse(\'' + esc(c.slug) + '\')">' + ic('trash') + ' حذف</button>' +
      '</div></div></div>').join('');
    return '<div class="screen fade-in">' +
      topbar('<div class="brand"><button class="icon-btn" onclick="location.hash=\'#/admin\'">' + ic('back') + '</button><div class="brand-txt"><div class="brand-name">الموافقات</div><div class="brand-sub">' + list.length + ' كورس</div></div></div>') +
      tabs + (rows || '<div class="empty-sm">مفيش كورسات مستنية موافقة دلوقتي.</div>') + '</div>' + tabbar('#/admin');
  }

  /* ---------------- router ---------------- */
  let loadTimer = null;
  async function render() {
    clearTimeout(loadTimer);
    loadTimer = setTimeout(() => {
      const box = document.getElementById('app');
      if (box && !box.querySelector('.screen')) box.innerHTML = '<div class="screen"><div class="skeleton" style="margin-top:60px"></div><div class="skeleton"></div></div>';
    }, 220);
    const slowTimer = setTimeout(() => { document.body.classList.add('is-loading'); }, 240);
    const hash = location.hash.replace(/^#/, '') || '/home';
    const parts = hash.split('/').filter(Boolean);
    const page = parts[0] || 'home';
    let html = '';
    try {
      if (page === 'home') html = await viewHome();
      else if (page === 'courses') html = await viewCourses();
      else if (page === 'category') html = await viewCategory(parts[1] || 'programming');
      else if (page === 'course') html = await viewCourse(parts[1]);
      else if (page === 'lesson') html = await viewLesson(parts[1], parseInt(parts[2] || '0', 10));
      else if (page === 'preview') html = (parts[2] === undefined) ? await viewCourse(parts[1], true) : await viewLesson(parts[1], parseInt(parts[2] || '0', 10), true);
      else if (page === 'search') html = await viewSearch(decodeURIComponent(parts[1] || ''));
      else if (page === 'login') html = authForm('login');
      else if (page === 'signup') html = authForm('signup');
      else if (page === 'quiz') html = await viewQuiz(parts[1] || '');
      else if (page === 'cert') html = (parts[2] === 'print') ? await viewCertPrint(parts[1] || '') : await viewCert(parts[1] || '');
      else if (page === 'verify') html = await viewVerify(parts[1] || '');
      else if (page === 'forgot') html = viewForgot();
      else if (page === 'reset' || /(^|&)type=recovery/.test(hash)) html = viewReset();
      else if (page === 'account') html = await viewAccount();
      else if (page === 'notifs') html = await viewNotifs();
      else if (page === 't') html = await viewTeacherPublic(parts[1] || '');
      else if (page === 'welcome') html = await viewWelcome();
      else if (page === 'admin') {
        if (!(await adminOk())) { html = ''; }
        else {
          const sub = parts[1] || '';
          if (!sub) html = await viewAdmin();
          else if (sub === 'courses') html = await viewAdminCourses();
          else if (sub === 'students') html = await viewAdminStudents();
          else if (sub === 'pending') html = await viewAdminPending('courses');
          else if (sub === 'requests') html = await viewAdminPending('requests');
          else if (sub === 'categories') html = await viewAdminCategories();
          else if (sub === 'category') {
            const slug = decodeURIComponent(parts[2] || '');
            if (!slug || slug === 'new') html = await viewCategoryForm(null);
            else html = await viewCategoryForm(slug);
          }
          else if (sub === 'settings') html = viewAdminSettings();
          else if (sub === 'lessons') html = await viewAdminLessons();
          else if (sub === 'quizzes') html = await viewAdminQuizzes();
          else if (sub === 'reviews') html = await viewAdminReviews();
          else if (sub === 'coupons') html = await viewAdminCoupons();
          else if (sub === 'stats') html = await viewAdminStats();
          else if (sub === 'instructors') html = await viewAdminTeachers();
          else if (sub === 'refresh') html = await viewAdminRefresh();
          else if (sub === 'course' && parts[3] === 'quiz') html = await viewQuizAdmin(decodeURIComponent(parts[2] || ''), 'admin');
          else if (sub === 'course') {
            const slug = decodeURIComponent(parts[2] || '');
            const tail = parts[3] || '';
            if (!slug || slug === 'new') html = await viewCourseForm(null);
            else if (tail === 'edit') html = await viewCourseForm(slug);
            else if (tail === 'lesson') html = await viewLessonForm(slug, parts[4] || 'new');
            else html = await viewAdminCourse(slug);
          } else html = notFound();
        }
      }
      else if (page === 'teacher') {
        if (!(await teacherOk())) { html = ''; }
        else {
          const sub = parts[1] || '';
          if (!sub) html = await viewTeacher();
          else if (sub === 'students') html = await viewTeacherStudents();
          else if (sub === 'course') {
            const slug = decodeURIComponent(parts[2] || '');
            const tail = parts[3] || '';
            if (!slug || slug === 'new') html = await viewCourseForm(null, 'teacher');
            else if (tail === 'edit') html = await viewCourseForm(slug, 'teacher');
            else if (tail === 'lesson') html = await viewLessonForm(slug, parts[4] || 'new', 'teacher');
            else if (tail === 'quiz') html = await viewQuizAdmin(slug, 'teacher');
            else html = await viewTeacherCourse(slug);
          } else html = notFound();
        }
      }
      else if (page === 'quizzes') html = await viewQuizzes();
      else html = notFound();
    } catch (e) {
      const msg = (e && e.message) || 'حصلت مشكلة.';
      const offline = /اتصال|الشبكة/.test(msg);
      html = '<div class="screen">' + topbar(brandBlock()) +
        '<div class="empty" style="padding-top:50px">' + ic(offline ? 'globe' : 'lock') +
        '<p style="margin:14px 0">' + esc(msg) + '</p>' +
        (offline ? '<button class="btn sm" style="max-width:200px;margin:0 auto" onclick="location.reload()">حاول تاني</button>' : '') +
        '</div></div>';
    }
    clearTimeout(loadTimer);
    clearTimeout(slowTimer);
    document.body.classList.remove('is-loading');
    app.innerHTML = (html || '') + fabFor(page, parts);
    window.scrollTo(0, 0);
    if (page === 'cert' && parts[2] === 'print') setTimeout(function () { try { window.print(); } catch (e) { } }, 600);
  }

  /* ---------------- actions ---------------- */
  const UI = {
    toast,
    retry() { render(); },
    async answer(i, k) {
      if (!quizRun) return;
      quizRun.answers[quizRun.list[i].id] = k;
      const box = document.getElementById('quiz-box');
      if (i + 1 < quizRun.list.length) { box.innerHTML = quizStepHtml(i + 1); }
      else {
        box.innerHTML = '<div class="skeleton" style="margin-top:20px"></div>';
        box.innerHTML = await quizResultHtml();
      }
    },
    async issueCert(slug) {
      try {
        await KANZ.issueCertificate(slug);
        location.hash = '#/cert/' + slug;
      } catch (e) {
        toast(e.message || 'مقدرناش نصدر الشهادة دلوقتي.');
      }
    },
    async shareCert(code) {
      const url = location.origin + location.pathname + '#/verify/' + encodeURIComponent(code);
      const text = 'شهادة إتمام من كنوز — كود التحقق: ' + code;
      try {
        if (navigator.share) { await navigator.share({ title: 'شهادة كنوز', text: text, url: url }); return; }
      } catch (e) { }
      try {
        await navigator.clipboard.writeText(text + '\n' + url);
        toast('لينك التحقق والكود اتنسخوا');
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text + '\n' + url; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); toast('لينك التحقق والكود اتنسخوا'); } catch (e2) { toast('الكود: ' + code); }
        ta.remove();
      }
    },
    lessonTab(btn) {
      const wrap = btn.closest('.lesson-body');
      if (!wrap) return;
      wrap.querySelectorAll('.ltab').forEach(b => b.classList.toggle('on', b === btn));
      wrap.querySelectorAll('.lpane').forEach(p => p.classList.toggle('hide', p.dataset.p !== btn.dataset.p));
    },
    saveNote(slug, i, v) {
      try { localStorage.setItem('kanz:note:' + slug + ':' + i, v); } catch (e) { }
      if (!state.user) return;
      clearTimeout(UI._noteT);
      UI._noteT = setTimeout(async () => {
        try {
          const ok = await KANZ.saveNote(slug, i, v);
          if (!ok) toast('مقدرناش نحفظ الملاحظة في حسابك دلوقتي.');
        } catch (e) { toast(e.message || 'مقدرناش نحفظ الملاحظة.'); }
      }, 900);
    },
    togglePw(id, btn) {
      const el = document.getElementById(id);
      if (!el) return;
      const show = el.type === 'password';
      el.type = show ? 'text' : 'password';
      btn.classList.toggle('on', show);
      btn.innerHTML = ic(show ? 'eyeoff' : 'eye');
      btn.setAttribute('aria-label', show ? 'إخفاء الباسورد' : 'إظهار الباسورد');
    },
    async forgot() {
      const email = (document.getElementById('f-email') || {}).value || '';
      const box = document.getElementById('auth-err');
      try {
        await KANZ.resetPassword(email);
        box.innerHTML = '<div class="ok" style="background:#ECFDF5;border-right-color:#247C75;color:#0E6B4F;font-size:12px;padding:10px 12px;border-radius:12px;margin-bottom:12px">بعتنالك لينك على إيميلك. افتحه واكتب كلمة السر الجديدة. لو مش لاقيه، بص في الـ Spam.</div>';
      } catch (e) {
        box.innerHTML = '<div class="err">' + esc(e.message) + '</div>';
      }
    },
    async savePassword() {
      const p1 = (document.getElementById('f-pass') || {}).value || '';
      const p2 = (document.getElementById('f-pass2') || {}).value || '';
      const box = document.getElementById('auth-err');
      if (p1 !== p2) { box.innerHTML = '<div class="err">كلمتين السر مش زي بعض.</div>'; return; }
      try {
        await KANZ.setPassword(p1);
        toast('تم تغيير كلمة السر');
        location.hash = '#/home';
      } catch (e) {
        box.innerHTML = '<div class="err">' + esc(e.message) + '</div>';
      }
    },
    async auth(kind) {
      const name = (document.getElementById('f-name') || {}).value;
      const email = document.getElementById('f-email').value;
      const pass = document.getElementById('f-pass').value;
      const err = document.getElementById('auth-err');
      const role = kind === 'signup' ? (state.signupRole || 'student') : null;
      const rem = document.getElementById('f-remember');
      if (rem) KANZ.setRemember(!!rem.checked);
      try {
        const u = kind === 'signup' ? await KANZ.signUp({ name, email, password: pass, role: role }) : await KANZ.signIn({ email, password: pass });
        if (u && u.needsConfirm) {
          err.innerHTML = '<div class="ok" style="background:#ECFDF5;border-right-color:#247C75;color:#0E6B4F;font-size:12px;padding:10px 12px;border-radius:12px;margin-bottom:12px">تم إنشاء حسابك. افتح إيميلك واضغط لينك التأكيد، وبعدها ارجع سجّل دخول.</div>';
          return;
        }
        state.user = u;
        try { state.owner = !!(await KANZ.isOwner()); } catch (e) { state.owner = false; }
        try { const pf = await KANZ.profile(); state.role = (pf && pf.role) || 'student'; } catch (e) { state.role = 'student'; }
        toast(kind === 'signup' ? 'تم إنشاء الحساب، أهلاً بيك!' : 'أهلاً بيك تاني');
        location.hash = (!state.owner && state.role === 'teacher') ? '#/teacher' : '#/home';
      } catch (e) {
        err.innerHTML = '<div class="err">' + esc(e.message) + '</div>';
      }
    },
    async logout() { await KANZ.signOut(); state.user = null; state.owner = false; state.role = 'student'; toast('تم تسجيل الخروج'); location.hash = '#/login'; },
    setRole(k) {
      state.signupRole = k === 'teacher' ? 'teacher' : 'student';
      ['student', 'teacher'].forEach(x => { const el = document.getElementById('rc-' + x); if (el) el.classList.toggle('on', x === state.signupRole); });
    },
    async submitCourse(slug) {
      if (!confirm('تبعت الكورس لإدارة كنوز للمراجعة؟')) return;
      try { await KANZ.submitCourse(slug); toast('اتبعت للمراجعة'); render(); } catch (e) { toast(e.message); }
    },
    pickCat(kind, v) {
      const box = document.getElementById(kind === 'icon' ? 'c-icons' : 'c-colors');
      if (box) box.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === v));
      state['cat_' + kind] = v;
    },
    /* بعد الحفظ أو الحذف: لو إحنا أصلاً على قائمة المجالات، لازم نعيد رسمها فوراً
       (تغيير الهاش لنفس الصفحة مابيعملش تحديث) */
    goList() {
      if (location.hash === '#/admin/categories') render();
      else location.hash = '#/admin/categories';
    },
    async saveCategory(isNew) {
      const v = (id) => ((document.getElementById(id) || {}).value || '').trim();
      const name = v('c-name');
      if (name.length < 2) return toast('اكتب اسم المجال');
      const slug = isNew ? v('c-slug').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') : v('c-slug');
      if (!slug) return toast('اكتب رابط المجال بالحروف الإنجليزية');
      const iconOn = document.querySelector('#c-icons .ipick.on');
      const colorOn = document.querySelector('#c-colors .cpick.on');
      const payload = { name_ar: name, slug: slug,
        icon: iconOn ? iconOn.dataset.k : 'grid',
        color: colorOn ? colorOn.dataset.k : '#247C75',
        sort_order: parseInt(v('c-sort') || '0', 10) || 0 };
      try {
        await KANZ.saveCategory(payload, isNew);
        state.cats = await KANZ.categories();
        toast(isNew ? 'تمت إضافة المجال' : 'تم حفظ التعديلات');
        goList();
      } catch (e) { toast(e.message); }
    },
    async delCategory(slug) {
      if (!confirm('هتحذف المجال ده؟')) return;
      try { await KANZ.deleteCategory(slug); state.cats = await KANZ.categories(); toast('اتحذف'); goList(); }
      catch (e) { toast(e.message); }
    },
    async askRequest(slug, kind) {
      const q = kind === 'delete' ? 'اكتب سبب حذف الكورس (هيوصل لإدارة كنوز):' : 'اكتب التعديل اللي عايزه (هيوصل لإدارة كنوز):';
      const note = prompt(q) || '';
      if (!note.trim()) return toast('اكتب السبب الأول');
      try { await KANZ.requestCourse(slug, kind, note.trim()); toast('طلبك اتبعت لإدارة كنوز'); render(); }
      catch (e) { toast(e.message); }
    },
    async approveRequest(id, kind, slug) {
      if (kind === 'delete' && !confirm('هتحذف الكورس ودروسه خالص؟')) return;
      try {
        if (kind === 'delete') { await KANZ.deleteCourse(slug); }
        else { await KANZ.reviewCourse(slug, 'draft', null); }
        await KANZ.decideRequest(id, 'approved');
        toast(kind === 'delete' ? 'اتوافق على الحذف واتحذف الكورس' : 'اتوافق على التعديل، والمعلم يقدر يعدّل دلوقتي');
        render();
      } catch (e) { toast(e.message); }
    },
    async rejectRequest(id) {
      const note = prompt('سبب الرفض (هيوصل للمعلم):') || '';
      try { await KANZ.decideRequest(id, 'rejected', note.trim()); toast('اترفض'); render(); } catch (e) { toast(e.message); }
    },
    async runRefresh() {
      const plan = window.KANZ_REFRESH;
      if (!plan) return;
      if (!confirm('هيتم تحديث ' + plan.courses.length + ' كورس وحذف ' + plan.remove.length + ' كورس. نكمل؟')) return;
      const btn = document.getElementById('refresh-btn');
      const out = document.getElementById('refresh-out');
      if (btn) { btn.disabled = true; btn.textContent = 'بيشتغل...'; }
      try {
        const r = await KANZ.applyRefresh(plan, (p) => {
          if (out) out.innerHTML = '<div class="note">تم تحديث ' + p.courses + ' كورس · ' + p.lessons + ' درس · اتحذف ' + p.removed + ' كورس</div>';
        });
        if (out) out.innerHTML = '<div class="verify-ok">' + ic('check') + '<div><b>خلص التحديث</b><span>اتحدث ' + r.courses + ' كورس، واتكتب ' + r.lessons + ' درس، واتشال ' + r.removed + ' كورس.</span></div></div>' +
          '<a class="btn ghost" href="#/admin/courses" style="margin-top:10px">شوف الكورسات</a>';
        if (btn) { btn.textContent = 'تم'; }
      } catch (e) {
        if (out) out.innerHTML = '<div class="verify-bad">' + ic('lock') + '<div><b>وقف في النص</b><span>' + esc(e.message || 'حصلت مشكلة') + '</span></div></div>';
        if (btn) { btn.disabled = false; btn.textContent = 'جرب تاني'; }
      }
    },
    async quizSheet(slug, id) {
      let list = [];
      try { list = await KANZ.quizQuestions(slug); } catch (e) { return toast(e.message || 'مقدرناش نفتح الأسئلة'); }
      const q = id ? (list || []).find(x => x.id === id) : null;
      const opts = (q && q.options && q.options.length ? q.options : ['', '', '']);
      const html = '<div class="modal" id="qmodal" onclick="if(event.target.id===\'qmodal\')KANZUI.closeModal()"><div class="card">' +
        '<h3>' + (q ? 'تعديل السؤال' : 'سؤال جديد') + '</h3>' +
        '<div class="field"><label>السؤال</label><input id="q-text" value="' + esc(q ? q.question : '') + '"></div>' +
        opts.map((o, i) => '<div class="field"><label>اختيار ' + (i + 1) + '</label><input id="q-o' + i + '" value="' + esc(o) + '"></div>').join('') +
        '<div class="field"><label>الإجابة الصح</label><select id="q-correct">' +
        opts.map((o, i) => '<option value="' + i + '"' + (q && q.correct_index === i ? ' selected' : '') + '>اختيار ' + (i + 1) + '</option>').join('') +
        '</select></div>' +
        '<button class="btn" onclick="KANZUI.saveQ(\'' + esc(slug) + '\',' + (q ? '\'' + q.id + '\'' : 'null') + ',' + opts.length + ')">حفظ</button>' +
        '<button class="btn ghost2" onclick="KANZUI.closeModal()">إلغاء</button></div></div>';
      document.body.insertAdjacentHTML('beforeend', html);
    },
    async uploadFile(slug, pos) {
      const inp = document.getElementById('f-file');
      const f = inp && inp.files && inp.files[0];
      if (!f) return toast('اختار ملف الأول');
      if (f.size > 50 * 1024 * 1024) return toast('أقصى حجم للملف ٥٠ ميجا');
      toast('بنرفع الملف...');
      try { await KANZ.uploadLessonFile(slug, pos, f); toast('الملف اترفع'); render(); }
      catch (e) { toast(e.message || 'مقدرناش نرفع الملف'); }
    },
    async delFile(id, path) {
      if (!confirm('تحذف الملف ده من الدرس؟')) return;
      try { await KANZ.deleteLessonFile({ id: id, path: path }); toast('اتحذف'); render(); } catch (e) { toast(e.message); }
    },
    async openFile(path) {
      try {
        const url = await KANZ.fileLink(path);
        if (!url) return toast('مقدرناش نفتح الملف دلوقتي.');
        window.open(url, '_blank');
      } catch (e) { toast(e.message || 'مقدرناش نفتح الملف.'); }
    },
    async saveQ(slug, id, count) {
      const text = ((document.getElementById('q-text') || {}).value || '').trim();
      const options = [];
      for (let i = 0; i < count; i++) {
        const v = ((document.getElementById('q-o' + i) || {}).value || '').trim();
        if (v) options.push(v);
      }
      const correct = Number(((document.getElementById('q-correct') || {}).value || 0));
      if (text.length < 5) return toast('اكتب السؤال الأول');
      if (options.length < 2) return toast('اكتب اختيارين على الأقل');
      if (correct >= options.length) return toast('اختار الإجابة الصح من الاختيارات المكتوبة');
      KANZUI.closeModal();
      try {
        await KANZ.saveQuizQuestion({ id: id || undefined, course_slug: slug, question: text, options: options, correct_index: correct }, !id);
        toast(id ? 'السؤال اتعدّل' : 'السؤال اتضاف');
        render();
      } catch (e) { toast(e.message || 'مقدرناش نحفظ السؤال'); }
    },
    async delQ(id) {
      if (!confirm('تحذف السؤال ده؟')) return;
      try { await KANZ.deleteQuizQuestion(id); toast('اتحذف'); render(); } catch (e) { toast(e.message); }
    },
    async moveQ(id, dir) {
      try { await KANZ.moveQuizQuestion(id, dir); render(); } catch (e) { toast(e.message); }
    },
    async saveCoupon() {
      const g = (id) => ((document.querySelector('#' + id) || {}).value || '').trim();
      try {
        await KANZ.saveCoupon({ code: g('c-code'), percent: parseInt(g('c-percent'), 10) || 0, max_uses: parseInt(g('c-max'), 10) || null }, true);
        toast('الكوبون اتحفظ'); render();
      } catch (e) { toast(e.message || 'مقدرناش نحفظ الكوبون'); }
    },
    async delCoupon(code) {
      if (!confirm('تحذف الكوبون ' + code + '؟')) return;
      try { await KANZ.deleteCoupon(code); toast('اتحذف'); render(); } catch (e) { toast(e.message || 'مقدرناش نحذف'); }
    },
    async applyCoupon(slug) {
      const code = ((document.querySelector('#coupon-in') || {}).value || '').trim();
      if (!code) return toast('اكتب كود الكوبون');
      try {
        const r = await KANZ.redeemCoupon(code);
        toast('الكوبون ساري: خصم ' + r.percent + '%');
      } catch (e) { toast(e.message || 'الكوبون مش صالح'); }
    },
    shareTeacher(url) {
      try { if (navigator.share) { navigator.share({ title: 'صفحة معلم على كنوز', url: url }); return; } } catch (e) { }
      try { navigator.clipboard.writeText(url); toast('اللينك اتنسخ'); } catch (e) { toast(url); }
    },
    async pickAvatar(input) {
      const f = input && input.files && input.files[0];
      if (!f) return;
      toast('بنرفع الصورة…');
      try { await KANZ.uploadAvatar(f); toast('اتحفظت صورتك'); render(); }
      catch (e) { toast(e.message || 'مقدرناش نرفع الصورة'); }
    },
    async removeAvatar() {
      try { await KANZ.removeAvatar(); toast('اتشالت'); render(); }
      catch (e) { toast(e.message || 'مقدرناش نشيلها'); }
    },
    async saveTeacherProfile() {
      const bio = (document.querySelector('#f-bio') || {}).value || '';
      try { await KANZ.saveTeacherProfile({ bio: bio }); toast('اتحفظت نبذتك'); render(); }
      catch (e) { toast(e.message || 'مقدرناش نحفظ'); }
    },
    async markAllRead() {
      try {
        await KANZ.markNotifsRead(null);
        state.notifs = (state.notifs || []).map(n => ({ ...n, read: true }));
        toast('اتعلّموا مقروءين');
        render();
      } catch (e) { toast(e.message || 'مقدرناش'); }
    },
    pickStar(n) {
      const h = document.querySelector('#rev-stars'); if (h) h.value = n;
      document.querySelectorAll('#rev-pick button').forEach((b, i) => b.classList.toggle('on', i < n));
    },
    async saveReview(slug) {
      const st = parseInt(((document.querySelector('#rev-stars') || {}).value) || '0', 10);
      const body = (document.querySelector('#rev-body') || {}).value || '';
      if (!st) return toast('اختار النجوم الأول');
      try {
        await KANZ.saveReview(slug, st, body);
        state.ratings = await KANZ.ratings();
        toast('شكرًا! تقييمك اتسجل');
        render();
      } catch (e) { toast(e.message || 'مقدرناش نحفظ التقييم'); }
    },
    async hideReview(id, hidden) {
      try { await KANZ.hideReview(id, hidden); toast(hidden ? 'التعليق اتخبى' : 'التعليق رجع ظاهر'); render(); }
      catch (e) { toast(e.message || 'مش مسموح'); }
    },
    async pickCover(slug, input) {
      const f = input && input.files && input.files[0];
      if (!f) return;
      toast('بنرفع الصورة…');
      try {
        const url = await KANZ.uploadCover(slug, f);
        state.covers[slug] = url;
        render(); toast('اتحفظت صورة الكورس');
      } catch (e) { toast(e.message || 'مقدرناش نرفع الصورة'); }
    },
    async removeCover(slug) {
      if (!confirm('تشيل صورة الكورس؟ هترجع رسمة المجال.')) return;
      try {
        await KANZ.deleteCover(slug);
        delete state.covers[slug];
        render(); toast('اتشالت — رجعت رسمة المجال');
      } catch (e) { toast(e.message || 'مقدرناش نشيل الصورة'); }
    },
    async moveLesson(slug, id, dir) {
      try { const ok = await KANZ.moveLesson(slug, id, dir); if (ok === false) return; render(); }
      catch (e) { toast(e.message || 'مقدرناش نرتّب الدرس'); }
    },
    nameSheet() {
      const cur = (state.user && state.user.name) || '';
      const html = '<div class="modal" id="namemodal" onclick="if(event.target.id===\'namemodal\')KANZUI.closeModal()"><div class="card">' +
        '<h3>اسمك على الشهادة</h3>' +
        '<p>الاسم ده هو اللي بيظهر على شهاداتك. اكتبه زي ما تحب يطلع.</p>' +
        '<div class="field"><label>الاسم</label><input id="f-newname" value="' + esc(cur) + '"></div>' +
        '<button class="btn" onclick="KANZUI.saveName()">حفظ</button>' +
        '<button class="btn close" onclick="KANZUI.closeModal()">إلغاء</button></div></div>';
      document.body.insertAdjacentHTML('beforeend', html);
    },
    async saveName() {
      const v = ((document.getElementById('f-newname') || {}).value || '').trim();
      if (v.length < 2) return toast('اكتب اسمك كامل');
      KANZUI.closeModal();
      try {
        await KANZ.updateName(v);
        state.user = { ...(state.user || {}), name: v };
        toast('الاسم اتغير');
        render();
      } catch (e) { toast(e.message || 'مقدرناش نحفظ الاسم'); }
    },
    suspendSheet(id, name) {
      const opts = [['٢٤ ساعة', '24'], ['٣ أيام', '72'], ['أسبوع', '168'], ['شهر', '720'], ['لحد ما ترجّعه بنفسك', 'forever']];
      const html = '<div class="modal" id="suspmodal" onclick="if(event.target.id===\'suspmodal\')KANZUI.closeModal()"><div class="card">' +
        '<h3>إيقاف «' + name + '» مؤقتًا</h3>' +
        '<p>الحساب مش هيقدر يدخل الموقع طول المدة، وتقدر ترجّعه في أي وقت من نفس الشاشة.</p>' +
        opts.map(o => '<button class="btn line" style="margin-bottom:8px" onclick="KANZUI.doSuspend(\'' + id + '\',\'' + o[1] + '\')">' + o[0] + '</button>').join('') +
        '<button class="btn close" onclick="KANZUI.closeModal()">إلغاء</button></div></div>';
      document.body.insertAdjacentHTML('beforeend', html);
    },
    async doSuspend(id, hours) {
      KANZUI.closeModal();
      const until = hours === 'forever' ? '2999-12-31T00:00:00Z' : new Date(Date.now() + Number(hours) * 3600e3).toISOString();
      try { await KANZ.suspendUser(id, until); toast('الحساب اتوقف'); render(); } catch (e) { toast(e.message); }
    },
    async reactivate(id) {
      if (!confirm('ترجّع الحساب يشتغل تاني؟')) return;
      try { await KANZ.reactivateUser(id); toast('الحساب رجع شغال'); render(); } catch (e) { toast(e.message); }
    },
    async delUser(id, name) {
      if (!confirm('هتحذف حساب «' + name + '» وكل بياناته (كورساته واشتراكاته وتقدمه). متأكد؟')) return;
      try { await KANZ.deleteUser(id); toast('اتحذف الحساب'); render(); }
      catch (e) { toast(e.message); }
    },
    async deleteCourse(slug) {
      if (!confirm('هتحذف الكورس ودروسه خالص. متأكد؟')) return;
      try { await KANZ.deleteCourse(slug); toast('اتحذف'); render(); } catch (e) { toast(e.message); }
    },
    async reviewCourse(slug, status) {
      let note = '';
      if (status === 'needs_changes') {
        note = prompt('اكتب للمعلم إيه اللي محتاج تعديل') || '';
        if (!note.trim()) return toast('اكتب ملاحظة الأول');
      } else if (!confirm('تنشر الكورس ويظهر للطلبة؟')) return;
      try { await KANZ.reviewCourse(slug, status, note.trim()); toast(status === 'published' ? 'تم النشر' : 'اتبعت للمعلم'); render(); }
      catch (e) { toast(e.message); }
    },
    async enroll(slug) {
      if (!state.user) { toast('سجّل دخول الأول'); location.hash = '#/login'; return; }
      try { await KANZ.enroll(slug); toast('تم الاشتراك، يلا نبدأ'); render(); }
      catch (e) { toast(e.message || 'مقدرناش نسجل اشتراكك. جرب تاني.'); }
    },
    async courseCta(slug, nextIdx) {
      try {
        const c = await KANZ.course(slug);
        const enrolled = await KANZ.isEnrolled(slug);
        if (!enrolled && c && c.price > 0) return UI.enroll(slug);
        location.hash = '#/lesson/' + slug + '/' + nextIdx;
      } catch (e) { toast(e.message || 'مقدرناش نفتح الدرس. جرب تاني.'); }
    },
    async complete(slug, idx) {
      if (!state.user) { toast('سجّل دخول الأول'); location.hash = '#/login'; return; }
      try { await KANZ.complete(slug, idx); toast('تمام، اتسجل إنك خلصت الدرس'); render(); }
      catch (e) { toast(e.message || 'مقدرناش نسجل إنك خلصت الدرس. جرب تاني.'); }
    },
    searchNow() {
      const q = (document.getElementById('q') || {}).value || '';
      location.hash = '#/search/' + encodeURIComponent(q.trim() || 'برمجة');
    },
    enter() { try { localStorage.setItem('kanz:welcome', '1'); } catch (e) { } location.hash = '#/home'; },
    closeModal() { const m = document.getElementById('installmodal'); if (m) m.remove(); },
    install() {
      if (standalone()) { toast('كنوز متثبتة بالفعل على الجهاز ده'); return; }
      if (installEvt) {
        const ev = installEvt; installEvt = null;
        ev.prompt();
        ev.userChoice.then((r) => { if (r && r.outcome === 'accepted') toast('تمام، كنوز هتظهر على شاشتك'); }).catch(() => { });
        return;
      }
      const ua = navigator.userAgent || '';
      const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const steps = ios
        ? ['اضغط زرار المشاركة (المربع اللي فيه سهم) تحت في Safari.', 'اختار «إضافة إلى الشاشة الرئيسية».', 'اضغط «إضافة» فوق.']
        : ['اضغط النقط التلاتة ⋮ فوق في المتصفح.', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'اضغط «تثبيت».'];
      const html = '<div class="modal" id="installmodal" onclick="if(event.target.id===\'installmodal\')KANZUI.closeModal()"><div class="card">' +
        '<h3>ثبّت كنوز على موبايلك</h3>' +
        '<p>خطوتين وتبقى أيقونة على شاشتك زي أي تطبيق، وتفتح من غير شريط المتصفح.</p><ol>' +
        steps.map(x => '<li>' + x + '</li>').join('') + '</ol>' +
        '<button class="btn close" onclick="KANZUI.closeModal()">تمام</button></div></div>';
      document.body.insertAdjacentHTML('beforeend', html);
    },
    async saveCourse(isNew, mode) {
      const teacher = mode === 'teacher';
      const v = (id) => ((document.getElementById(id) || {}).value || '').trim();
      const title = v('f-title');
      if (title.length < 3) return toast('اكتب اسم الكورس');
      const payload = {
        title: title, category_slug: v('f-cat'), instructor_name: v('f-inst') || 'كنوز',
        instructor_bio: v('f-bio'), price_egp: parseInt(v('f-price') || '0', 10) || 0,
        level: v('f-level') || 'مبتدئ', duration_hours: parseFloat(v('f-hours') || '1') || 1,
        description: v('f-desc')
      };
      if (!teacher) {
        const pub = !!((document.getElementById('f-pub') || {}).checked);
        payload.published = pub;
        payload.status = pub ? 'published' : 'draft';
      }
      try {
        if (isNew) {
          let slug = v('f-slug').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
          if (!slug) slug = 'course-' + Date.now().toString(36);
          payload.slug = slug;
          if (teacher) { payload.status = 'draft'; if (state.user) payload.instructor_id = state.user.id; }
          await KANZ.saveCourse(payload, true);
          toast('تم إنشاء الكورس');
          location.hash = (teacher ? '#/teacher/course/' : '#/admin/course/') + slug;
        } else {
          payload.slug = v('f-cur');
          await KANZ.saveCourse(payload, false);
          toast('تم حفظ التعديلات');
          location.hash = (teacher ? '#/teacher/course/' : '#/admin/course/') + payload.slug;
        }
      } catch (e) { toast(e.message); }
    },
    async delCourse(slug, mode) {
      if (!confirm('هتحذف الكورس وكل دروسه. متأكد؟')) return;
      try { await KANZ.deleteCourse(slug); toast('اتحذف'); location.hash = mode === 'teacher' ? '#/teacher' : '#/admin/courses'; }
      catch (e) { toast(e.message); }
    },
    async saveLesson(slug, isNew, id, mode) {
      const v = (x) => ((document.getElementById(x) || {}).value || '').trim();
      const title = v('f-title'); const yt = v('f-yt');
      if (title.length < 3) return toast('اكتب اسم الدرس');
      if (!yt) return toast('حط كود فيديو يوتيوب');
      const payload = { title: title, youtube_id: yt, duration_minutes: parseInt(v('f-min') || '10', 10) || 10,
        is_free_preview: !!((document.getElementById('f-free') || {}).checked) };
      try {
        if (isNew) await KANZ.saveLesson({ ...payload, course_slug: slug }, true);
        else await KANZ.saveLesson({ ...payload, id: id }, false);
        toast(isNew ? 'تمت إضافة الدرس' : 'تم حفظ الدرس');
        location.hash = (mode === 'teacher' ? '#/teacher/course/' : '#/admin/course/') + slug;
      } catch (e) { toast(e.message); }
    },
    async delLesson(slug, id, mode) {
      if (!confirm('هتحذف الدرس ده. متأكد؟')) return;
      try { await KANZ.deleteLesson({ course_slug: slug, id: id }); toast('اتحذف'); location.hash = (mode === 'teacher' ? '#/teacher/course/' : '#/admin/course/') + slug; }
      catch (e) { toast(e.message); }
    }
  };

  /* ---------------- boot ---------------- */
  (async function boot() {
    state.mode = KANZ.mode;
    try {
      await KANZ.init();
      state.user = await KANZ.user();
      state.cats = await KANZ.categories();
      try { state.covers = await KANZ.covers(); } catch (e) { state.covers = {}; }
      try { state.ratings = await KANZ.ratings(); } catch (e) { state.ratings = {}; }
      if (state.user) { try { state.notifs = await KANZ.notifications(); } catch (e) { state.notifs = []; } }
      try { state.owner = state.user ? !!(await KANZ.isOwner()) : false; } catch (e) { state.owner = false; }
      try { const pf = state.user ? await KANZ.profile() : null; state.role = (pf && pf.role) || 'student'; } catch (e) { state.role = 'student'; }
      if (state.user) {
        let pf = null;
        try { pf = await KANZ.profile(); } catch (e) { }
        if (pf && pf.suspended_until && new Date(pf.suspended_until) > new Date()) {
          const d = new Date(pf.suspended_until);
          const txt = d.getFullYear() > 2900 ? 'لحد ما ترجعه إدارة كنوز' : 'لحد ' + d.toLocaleDateString('ar-EG');
          app.innerHTML = '<div class="screen fade-in"><div class="empty" style="padding-top:70px">' + ic('lock') +
            '<h2 style="margin:12px 0 6px">حسابك موقوف</h2><p style="color:#6E7688;line-height:1.9">حسابك على كنوز متوقف ' + txt +
            '. لو ده مش صح كلّم إدارة كنوز.</p><button class="btn sm" style="max-width:200px;margin:18px auto 0" onclick="KANZUI.logout()">خروج</button></div></div>';
          return;
        }
      }
      /* لو شال علامة «تذكرني» المرة اللي فاتت، الجلسة متكملش بعد قفل التطبيق */
      let remember = '1'; try { remember = localStorage.getItem('kanz:remember') || '1'; } catch (e) { }
      if (remember === '0' && state.user) { try { await KANZ.signOut(); } catch (e) { } state.user = null; state.owner = false; state.role = 'student'; }
    } catch (e) {
      app.innerHTML = '<div class="screen">' + topbar(brandBlock()) +
        '<div class="empty" style="padding-top:50px">' + ic('lock') +
        '<p style="margin:14px 0">' + esc(e.message || 'حصلت مشكلة في الاتصال.') + '</p>' +
        '<button class="btn sm" style="max-width:220px;margin:0 auto" onclick="location.reload()">حاول تاني</button></div></div>';
      return;
    }
    /* شريط «مفيش نت» + تحديث تلقائي أول ما الشبكة ترجع */
    const netbar = () => {
      let b = document.getElementById('netbar');
      if (navigator.onLine === false) {
        if (!b) { b = document.createElement('div'); b.id = 'netbar'; b.className = 'netbar'; b.textContent = 'مفيش اتصال بالنت — أول ما الشبكة ترجع الصفحة هتتحدث لوحدها'; document.body.appendChild(b); }
      } else if (b) { b.remove(); }
    };
    window.addEventListener('online', () => { netbar(); render(); });
    window.addEventListener('offline', netbar);
    netbar();
    window.addEventListener('hashchange', render);
    if (!location.hash) {
      let seen = false;
      try { seen = !!localStorage.getItem('kanz:welcome'); } catch (e) { }
      location.hash = (!seen && !standalone()) ? '#/welcome' : '#/home';
    }
    await render();
  })();

  window.KANZUI = UI;
})();
