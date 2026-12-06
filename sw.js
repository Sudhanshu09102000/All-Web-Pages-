/* Mock Portal service worker — makes the portal + reader open offline.
   App files: network first (so updates show up), cache as fallback.
   lib/ files: cache first.
   Same-site PDFs: cached after the first full download (cache first, handles range requests,
   re-checked in the background so a replaced PDF is picked up).  Other sites: untouched. */
var CACHE = 'mockportal-v3';
var PDFC = 'mockportal-pdfs-v1', PDF_MAX = 150 * 1048576, PDF_KEEP = 12;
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
    return Promise.all(ks.filter(function (k) { return k !== CACHE && k !== PDFC; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function rangeOf(res, hdr) {                       /* answer a Range request from a cached full file */
  var m = /bytes=(\d*)-(\d*)/.exec(hdr || '');
  if (!m || (m[1] === '' && m[2] === '')) return res;
  return res.blob().then(function (b) {
    var size = b.size, s, en;
    if (m[1] === '') { s = Math.max(0, size - parseInt(m[2], 10)); en = size - 1; }
    else { s = parseInt(m[1], 10); en = m[2] === '' ? size - 1 : Math.min(parseInt(m[2], 10), size - 1); }
    if (!(s >= 0) || s >= size || en < s) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    return new Response(b.slice(s, en + 1), { status: 206, statusText: 'Partial Content', headers: {
      'Content-Type': 'application/pdf', 'Content-Length': String(en - s + 1),
      'Content-Range': 'bytes ' + s + '-' + en + '/' + size, 'Accept-Ranges': 'bytes' } });
  });
}
var checked = {};
function revalidate(c, key, hit) {                 /* once per worker life: drop the copy if the file on the server changed */
  if (checked[key]) return; checked[key] = 1;
  fetch(key, { method: 'HEAD', cache: 'no-cache' }).then(function (h) {
    if (!h.ok) return;
    var sa = hit.headers.get('content-length'), sb = h.headers.get('content-length');
    var la = hit.headers.get('last-modified'), lb = h.headers.get('last-modified');
    if ((sa && sb && sa !== sb) || (la && lb && la !== lb)) return c.delete(key);
  }).catch(function () {});
}
function trim(c) {
  return c.keys().then(function (ks) {
    return Promise.all(ks.slice(0, Math.max(0, ks.length - PDF_KEEP)).map(function (k) { return c.delete(k); }));
  });
}
function pdfResponse(r, u) {
  var key = u.href, isRange = r.headers.has('range');
  return caches.open(PDFC).then(function (c) {
    return c.match(key).then(function (hit) {
      if (hit) { revalidate(c, key, hit); return isRange ? rangeOf(hit, r.headers.get('range')) : hit; }
      if (isRange) return fetch(r);               /* not saved yet: normal network chunk */
      return fetch(r).then(function (res) {
        var len = parseInt(res.headers.get('content-length') || '0', 10);
        if (res.ok && res.status === 200 && (!len || len <= PDF_MAX)) c.put(key, res.clone()).then(function () { return trim(c); }).catch(function () {});
        return res;
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.pdf$/i.test(u.pathname)) { e.respondWith(pdfResponse(r, u)); return; }
  if (r.headers.has('range')) return;
  if (/\/lib\//.test(u.pathname)) {
    e.respondWith(caches.match(r).then(function (hit) { return hit || fetch(r).then(function (res) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); return res; }); }));
    return;
  }
  e.respondWith(fetch(r).then(function (res) {
    if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
    return res;
  }).catch(function () { return caches.match(r).then(function (hit) { return hit || (r.mode === 'navigate' ? caches.match('index.html') : undefined); }); }));
});