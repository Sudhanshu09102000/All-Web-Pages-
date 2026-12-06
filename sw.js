/* Mock Portal service worker — makes the portal + reader open offline.
   App files: network first (so updates show up), cache as fallback.
   lib/ files: cache first.  PDFs / range requests / other sites: untouched. */
var CACHE = 'mockportal-v2';
var CORE = ['./', 'index.html', 'books.css', 'books.js', 'portalData.js',
            'lib/pdf.min.js', 'lib/pdf.worker.min.js', 'lib/pdf-lib.min.js',
            'lib/firebase/firebase-app-compat.js', 'lib/firebase/firebase-database-compat.js', 'lib/firebase/firebase-auth-compat.js'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || /\.pdf$/i.test(u.pathname)) return;
  if (/\/lib\//.test(u.pathname)) {
    e.respondWith(caches.match(r).then(function (hit) { return hit || fetch(r).then(function (res) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); return res; }); }));
    return;
  }
  e.respondWith(fetch(r).then(function (res) {
    if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
    return res;
  }).catch(function () { return caches.match(r).then(function (hit) { return hit || (r.mode === 'navigate' ? caches.match('index.html') : undefined); }); }));
});
