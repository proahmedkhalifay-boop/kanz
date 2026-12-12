/* كنوز — كاش بسيط عشان التطبيق يفتح بسرعة وبدون إنترنت للواجهة */
const CACHE = 'kanz-v48';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/css/app.css',
  './assets/js/config.js', './assets/js/data.js', './assets/js/store.js', './assets/js/app.js', './assets/js/refresh.js', './refresh.html',
  './assets/fonts/cairo-arabic.woff2', './assets/fonts/cairo-latin.woff2',
  './assets/img/icon-192.png', './assets/img/icon-512.png', './assets/img/favicon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  /* الشبكة الأول: أي تحديث بيوصل على طول، والكاش بديل لو مفيش إنترنت */
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
});
