(function () {
      'use strict';

      /* ==================================================================
         1.  YOUR FILES  —  edit  portalData.js  (NOT this file)
         ------------------------------------------------------------------
         portalData.js must define  BOOKS_DATA  (a list of books) and,
         optionally,  BOOKS_FOLDER  (default 'PDFs/').
         ================================================================== */
      var bkFolder = 'PDFs/';
      var bkData = [];
      function readBooksConfig() {
        /* plain global lookups: work whether portalData.js uses  const / let / var / window.  */
        var d = (typeof BOOKS_DATA !== 'undefined') ? BOOKS_DATA : [];
        var f = (typeof BOOKS_FOLDER !== 'undefined') ? BOOKS_FOLDER : '';
        bkData = Array.isArray(d) ? d : [];
        if (typeof f === 'string' && f) bkFolder = f;
      }

      /* ==================================================================
         2.  Everything below is the engine – no need to edit
         ================================================================== */
      var DEMO = [
        { title: 'Sample · Class IX Biology – Diseases: Cause and Control', file: '', category: 'Biology', uploaded: todayStr(-2),
          credits: 'Concise Biology', description: 'Demo card. Add your real files in portalData.js (BOOKS_DATA) and these demo cards disappear.', tags: ['demo'], pages: '' , demo: true },
        { title: 'Sample · SSC CGL Maths Formula Sheet', file: '', category: 'Maths', uploaded: todayStr(-20),
          credits: 'Your name here', description: 'Demo card showing how a file looks in the list.', tags: ['demo'], pages: '', demo: true },
        { title: 'Sample · English Vocabulary Notes', file: '', category: 'English', uploaded: todayStr(-60),
          credits: 'Compiled notes', description: 'Demo card showing how a file looks in the list.', tags: ['demo'], pages: '', demo: true }
      ];

      var $ = function (id) { return document.getElementById(id); };
      var view = $('booksView'), listEl = $('bkList'), searchEl = $('bkSearch'), catsEl = $('bkCats');
      var sortEl = $('bkSort'), noteEl = $('bkNote'), countEl = $('bkCount'), clearBtn = $('bkClear');
      var backdrop = $('bkBackdrop'), win = $('bkWin'), bar = $('bkBar'), body = $('bkBody');
      var activeCat = 'All', items = [], lockedHtml = '';

      function pad(n) { return (n < 10 ? '0' : '') + n; }
      function todayStr(offsetDays) {
        var d = new Date(); d.setDate(d.getDate() + (offsetDays || 0));
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      }
      function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
      function regEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

      function parseDate(s) {
        var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || '');
        return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
      }
      function fmtDate(d) {
        try { return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
        catch (e) { return d.toDateString(); }
      }
      function ago(d) {
        var days = Math.round((new Date().setHours(0, 0, 0, 0) - d.getTime()) / 864e5);
        if (days <= 0) return 'today';
        if (days === 1) return 'yesterday';
        if (days < 30) return days + ' days ago';
        if (days < 365) return Math.round(days / 30) + ' mo ago';
        return Math.round(days / 365) + ' yr ago';
      }
      function extOf(f) { var m = /\.([a-z0-9]+)(?:[?#].*)?$/i.exec(f || ''); return m ? m[1].toLowerCase() : ''; }
      function kindOf(ext) {
        if (ext === 'pdf') return 'pdf';
        if (/^(png|jpe?g|webp|gif|svg|bmp|avif)$/.test(ext)) return 'image';
        if (/^(mp4|webm|mov|m4v)$/.test(ext)) return 'video';
        if (/^(mp3|wav|ogg|m4a|aac)$/.test(ext)) return 'audio';
        if (/^(txt|html?|md)$/.test(ext)) return 'frame';
        return 'other';
      }
      var ICON = { pdf: '📕', image: '🖼️', video: '🎬', audio: '🎧', frame: '📄', other: '📎' };
      var GRAD = ['#0ea5e9,#6366f1', '#f97316,#e11d48', '#10b981,#0ea5e9', '#a855f7,#ec4899', '#f59e0b,#ef4444', '#14b8a6,#3b82f6'];
      function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
      function urlOf(f) {
        if (!f) return '';
        if (/^(https?:)?\/\//i.test(f)) return f;
        return bkFolder + f.split('/').map(encodeURIComponent).join('/');
      }

      function prepare() {
        var src = (bkData && bkData.length) ? bkData : DEMO;
        items = src.map(function (b, i) {
          var ext = extOf(b.file);
          var d = parseDate(b.uploaded);
          var hay = [b.title, b.file, b.category, b.credits, b.description, (b.tags || []).join(' '), b.uploaded, ext].join(' ').toLowerCase();
          return { i: i, b: b, ext: ext, kind: kindOf(ext), date: d, hay: hay, url: urlOf(b.file),
                   cat: b.category || 'General' };
        });
      }

      function buildCats() {
        var cats = ['All'];
        items.forEach(function (it) { if (cats.indexOf(it.cat) < 0) cats.push(it.cat); });
        if (cats.indexOf(activeCat) < 0) activeCat = 'All';
        catsEl.innerHTML = cats.length > 2 ? cats.map(function (c) {
          return '<button type="button" class="bk-cat' + (c === activeCat ? ' on' : '') + '" data-c="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('') : '';
      }

      function highlight(text, toks) {
        var out = esc(text);
        toks.forEach(function (t) {
          if (!t) return;
          out = out.replace(new RegExp('(' + regEsc(esc(t)) + ')(?![^<]*>)', 'ig'), '<mark>$1</mark>');
        });
        return out;
      }

      function render() {
        var q = searchEl.value.trim().toLowerCase();
        var toks = q.split(/\s+/).filter(Boolean);
        clearBtn.style.display = q ? 'block' : 'none';
        var out = items.filter(function (it) {
          if (activeCat !== 'All' && it.cat !== activeCat) return false;
          return toks.every(function (t) { return it.hay.indexOf(t) >= 0; });
        });
        var s = sortEl.value;
        out.sort(function (a, b) {
          if (s === 'az') return a.b.title.localeCompare(b.b.title);
          var da = a.date ? a.date.getTime() : 0, db = b.date ? b.date.getTime() : 0;
          return s === 'old' ? da - db : db - da;
        });

        countEl.textContent = items.length + (items.length === 1 ? ' FILE' : ' FILES');
        var demo = !(bkData && bkData.length);
        noteEl.textContent = demo ? 'Showing demo cards — add your files in portalData.js (BOOKS_DATA) to replace them.'
          : (q || activeCat !== 'All') ? out.length + ' of ' + items.length + ' files match' : '';

        if (!out.length) {
          listEl.innerHTML = '<div class="bk-empty"><b>No files found</b>Try another word, or choose “All”.</div>';
          return;
        }
        listEl.innerHTML = out.map(function (it) {
          var b = it.b, g = GRAD[hash(it.cat) % GRAD.length];
          var isNew = it.date && (Date.now() - it.date.getTime()) < 14 * 864e5;
          var fname = b.file || '—';
          return '<button type="button" class="bk-item" data-i="' + it.i + '" aria-label="Open ' + esc(b.title) + '">' +
            '<div class="bk-cover" style="background:linear-gradient(135deg,' + g + ')"><b>' + ICON[it.kind] + '</b><span>' + esc((it.ext || 'file').toUpperCase()) + '</span></div>' +
            '<div class="bk-main">' +
              '<h3 class="bk-name">' + highlight(b.title, toks) + '</h3>' +
              (b.description ? '<p class="bk-desc">' + highlight(b.description, toks) + '</p>' : '') +
              '<div class="bk-tags"><span class="bk-tag cat">' + esc(it.cat) + '</span>' +
                (isNew ? '<span class="bk-tag new">NEW</span>' : '') +
                (b.tags || []).slice(0, 3).map(function (t) { return '<span class="bk-tag">#' + esc(t) + '</span>'; }).join('') + '</div>' +
              '<div class="bk-open">Open in reader →</div>' +
            '</div>' +
            '<div class="bk-info">' +
              '<div class="bk-sec"><i>📁</i><div><small>File name</small><span>' + esc(fname) + (b.pages ? ' <em>· ' + esc(b.pages) + '</em>' : '') + '</span></div></div>' +
              '<div class="bk-sec"><i>🗓️</i><div><small>Uploaded</small><span>' + (it.date ? esc(fmtDate(it.date)) + ' <em>· ' + esc(ago(it.date)) + '</em>' : '—') + '</span></div></div>' +
              '<div class="bk-sec"><i>✍️</i><div><small>Credits</small><span>' + esc(b.credits || '—') + '</span></div></div>' +
            '</div></button>';
        }).join('');
      }

      /* ---------- open / close library ---------- */
      function openLibrary() {
        readBooksConfig();
        prepare(); buildCats(); render();
        view.classList.add('open');
        lockedHtml = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        view.scrollTop = 0;
        setTimeout(function () { if (!window.pdfjsLib) ensurePdf(function () {}); }, 300);   /* load pdf.js now, not on first tap */
      }
      function closeLibrary() {
        closeViewer();
        view.classList.remove('open');
        document.documentElement.style.overflow = lockedHtml;
      }
      window.openBooks = openLibrary;
      window.closeBooks = closeLibrary;

      var cta = $('bkOpenCta');
      if (cta) {
        cta.addEventListener('click', openLibrary);
        cta.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLibrary(); } });
      }
      $('bkBack').addEventListener('click', closeLibrary);
      $('bkLocal').addEventListener('click', function () { $('bkLocalIn').value = ''; $('bkLocalIn').click(); });
      $('bkLocalIn').addEventListener('change', function () {
        var f = this.files && this.files[0]; if (!f) return;
        var ext = extOf(f.name);
        if (!ext && /pdf/i.test(f.type)) ext = 'pdf';
        var url = URL.createObjectURL(f);
        openViewer({ i: -1, b: { title: f.name.replace(/\.[^.]+$/, ''), file: f.name, credits: 'Opened from this device' },
                     ext: ext, kind: kindOf(ext), url: url, cat: 'Local', date: null });
      });

      var st;
      searchEl.addEventListener('input', function () { clearTimeout(st); st = setTimeout(render, 80); });
      clearBtn.addEventListener('click', function () { searchEl.value = ''; render(); searchEl.focus(); });
      sortEl.addEventListener('change', render);
      catsEl.addEventListener('click', function (e) {
        var t = e.target.closest('.bk-cat'); if (!t) return;
        activeCat = t.getAttribute('data-c'); buildCats(); render();
      });
      listEl.addEventListener('click', function (e) {
        var t = e.target.closest('.bk-item'); if (!t) return;
        openViewer(items[+t.getAttribute('data-i')]);
      });

      /* keep portal shortcuts (1-4, arrows, space…) from firing while the library is open */
      ['keydown', 'keyup', 'keypress'].forEach(function (ev) {
        view.addEventListener(ev, function (e) { e.stopPropagation(); });
        backdrop.addEventListener(ev, function (e) { e.stopPropagation(); });
      });

      /* ---------- viewer window: geometry ---------- */
      var KEY = 'bkWinRect', MINW = 300, MINH = 240, maxed = false, prevRect = null;
      function vw() { return window.innerWidth; }
      function vh() { return window.innerHeight; }
      function setRect(r) {
        var w = Math.max(MINW, Math.min(r.w, vw())), h = Math.max(MINH, Math.min(r.h, vh()));
        var x = Math.max(0, Math.min(r.x, vw() - Math.min(w, vw()))), y = Math.max(0, Math.min(r.y, vh() - Math.min(h, vh())));
        win.style.left = x + 'px'; win.style.top = y + 'px'; win.style.width = w + 'px'; win.style.height = h + 'px';
      }
      function getRect() { return { x: win.offsetLeft, y: win.offsetTop, w: win.offsetWidth, h: win.offsetHeight }; }
      function defaultRect() {
        var small = vw() < 700;
        var w = small ? vw() - 12 : Math.min(1100, vw() - 48), h = small ? vh() - 12 : Math.min(vh() - 40, 900);
        return { x: Math.round((vw() - w) / 2), y: Math.round((vh() - h) / 2), w: w, h: h };
      }
      function loadRect() {
        try { var r = JSON.parse(localStorage.getItem(KEY) || 'null');
          if (r && r.w > 0 && r.h > 0) return r; } catch (e) {}
        return defaultRect();
      }
      function saveRect() { if (maxed) return; try { localStorage.setItem(KEY, JSON.stringify(getRect())); } catch (e) {} }

      function setMax(on) {
        if (on && !maxed) { prevRect = getRect(); maxed = true; win.classList.add('max'); setRect({ x: 0, y: 0, w: vw(), h: vh() }); }
        else if (!on && maxed) { maxed = false; win.classList.remove('max'); setRect(prevRect || defaultRect()); }
        scheduleRerender();
      }
      $('bkMax').addEventListener('click', function () { setMax(!maxed); });
      bar.addEventListener('dblclick', function (e) { if (!e.target.closest('button')) setMax(!maxed); });

      /* drag by title bar */
      bar.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button') || maxed) return;
        e.preventDefault();
        var sx = e.clientX, sy = e.clientY, r = getRect();
        bar.setPointerCapture(e.pointerId);
        function mv(ev) { setRect({ x: r.x + ev.clientX - sx, y: r.y + ev.clientY - sy, w: r.w, h: r.h }); }
        function up() { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up);
          bar.removeEventListener('pointercancel', up); saveRect(); }
        bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
      });

      /* resize from any edge / corner (mouse + touch) */
      Array.prototype.forEach.call(win.querySelectorAll('.bk-rz'), function (h) {
        h.addEventListener('pointerdown', function (e) {
          if (maxed) return;
          e.preventDefault(); e.stopPropagation();
          var d = h.getAttribute('data-d'), sx = e.clientX, sy = e.clientY, r = getRect();
          h.setPointerCapture(e.pointerId);
          function mv(ev) {
            var dx = ev.clientX - sx, dy = ev.clientY - sy, x = r.x, y = r.y, w = r.w, hh = r.h;
            if (d.indexOf('e') >= 0) w = r.w + dx;
            if (d.indexOf('s') >= 0) hh = r.h + dy;
            if (d.indexOf('w') >= 0) { w = r.w - dx; if (w < MINW) { w = MINW; } x = r.x + (r.w - w); }
            if (d.indexOf('n') >= 0) { hh = r.h - dy; if (hh < MINH) { hh = MINH; } y = r.y + (r.h - hh); }
            setRect({ x: x, y: y, w: w, h: hh });
            scheduleRerender();
          }
          function up() { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up);
            h.removeEventListener('pointercancel', up); saveRect(); }
          h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
        });
      });
      window.addEventListener('resize', function () {
        if (!backdrop.classList.contains('open')) return;
        if (maxed) setRect({ x: 0, y: 0, w: vw(), h: vh() }); else setRect(getRect());
        scheduleRerender();
      });

      /* ---------- viewer: content ---------- */
      var pdfDoc = null, pdfDocUrl = '', docCache = {}, docOrder = [], lastView = {}, zoom = 1, fitMode = true, token = 0, observer = null, pageEls = [], firstVp = null, rtimer = 0;
      var renderTasks = {}, rendered = {}, curItem = null;

      function msg(html) { body.innerHTML = '<div class="bk-msg">' + html + '</div>'; }
      function setZoomUi(show) { $('bkZoomGrp').style.display = show ? 'inline-flex' : 'none'; }

      function openViewer(it) {
        if (!it) return;
        curItem = it; token++;
        var b = it.b;
        $('bkWinTitle').textContent = b.title;
        $('bkWinSub').textContent = [b.file, b.credits].filter(Boolean).join('  ·  ');
        $('bkPg').textContent = '';
        backdrop.classList.add('open');
        maxed = false; win.classList.remove('max');
        setRect(loadRect());
        zoom = 1; fitMode = true; cleanupPdf();
        setZoomUi(false);

        if (b.demo || !it.url) {
          msg('<div style="font-size:42px">📚</div><b>This is a demo card</b><div style="max-width:380px;opacity:.85">Add your real file to the <code>PDFs</code> folder and register it in <code>BOOKS_DATA</code> inside <code>portalData.js</code> — it will open here, in this resizable window.</div>');
          return;
        }
        if (it.kind === 'pdf') return openPdf(it);
        if (it.kind === 'image') { body.innerHTML = '<div class="bk-media"><img alt="' + esc(b.title) + '" src="' + esc(it.url) + '" draggable="false"></div>'; wireError(body.querySelector('img'), it); return; }
        if (it.kind === 'video') { body.innerHTML = '<div class="bk-media"><video controls playsinline controlslist="nodownload" src="' + esc(it.url) + '"></video></div>'; return; }
        if (it.kind === 'audio') { body.innerHTML = '<div class="bk-media"><audio controls controlslist="nodownload" src="' + esc(it.url) + '"></audio></div>'; return; }
        if (it.kind === 'frame') { body.innerHTML = '<iframe class="bk-frame" src="' + esc(it.url) + '" title="' + esc(b.title) + '"></iframe>'; return; }
        msg('<div style="font-size:42px">📎</div><b>' + esc((it.ext || 'This').toUpperCase()) + ' files can’t be previewed in the browser</b>' +
            '<a href="' + esc(it.url) + '" target="_blank" rel="noopener">Open file</a>');
      }
      function wireError(img, it) {
        if (!img) return;
        img.addEventListener('error', function () { notFound(it); });
      }
      function notFound(it) {
        msg('<div style="font-size:42px">🔍</div><b>File not found</b><div style="max-width:420px;opacity:.85">Could not load <code>' + esc(it.b.file) +
            '</code>. Check that it is inside the <code>' + esc(bkFolder) + '</code> folder and that the name matches exactly (capital letters count).</div>');
      }
      function closeViewer() {
        token++; cleanupPdf();
        backdrop.classList.remove('open');
        body.innerHTML = '';
        curItem = null;
      }
      $('bkClose').addEventListener('click', closeViewer);

      /* ---------- viewer: PDF via PDF.js (works on phones too) ---------- */
      function ensurePdf(cb) {
        if (window.pdfjsLib) return cb(true);
        if (typeof window.__gpEnsurePdf === 'function') {
          var done = false, t = setTimeout(function () { if (!done) { done = true; cb(!!window.pdfjsLib); } }, 12000);
          window.__gpEnsurePdf(function () { if (done) return; done = true; clearTimeout(t); cb(!!window.pdfjsLib); });
        } else cb(false);
      }
      function cleanupPdf() {
        if (observer) { observer.disconnect(); observer = null; }
        Object.keys(renderTasks).forEach(function (k) { try { renderTasks[k].cancel(); } catch (e) {} });
        renderTasks = {}; rendered = {}; pageEls = []; firstVp = null;
        if (pdfDoc) {                                   /* keep the loaded document so re-opening is instant (no re-download) */
          try { lastView[pdfDocUrl] = { top: body.scrollTop, zoom: zoom, fit: fitMode }; saveLast(pdfDocUrl, lastView[pdfDocUrl]); } catch (e) {}
          docCache[pdfDocUrl] = pdfDoc;
          docOrder = docOrder.filter(function (u) { return u !== pdfDocUrl; }); docOrder.push(pdfDocUrl);
          while (docOrder.length > 3) { var old = docOrder.shift(); try { docCache[old].destroy(); } catch (e) {} delete docCache[old]; delete lastView[old]; }
          pdfDoc = null;
        }
      }
      function iframeFallback(it, why) {
        cleanupPdf(); setZoomUi(false);
        body.innerHTML = '<iframe class="bk-frame" src="' + esc(it.url) + '" title="' + esc(it.b.title) + '"></iframe>';
      }

      var LAST_KEY = 'bkLastRead';
      function loadLast(u) { if (!u || /^blob:/.test(u)) return null; try { return (JSON.parse(localStorage.getItem(LAST_KEY) || '{}'))[u] || null; } catch (e) { return null; } }
      function saveLast(u, v) {
        if (!u || /^blob:/.test(u) || !v) return;
        try { var m = JSON.parse(localStorage.getItem(LAST_KEY) || '{}'); m[u] = v; var ks = Object.keys(m); if (ks.length > 40) delete m[ks[0]]; localStorage.setItem(LAST_KEY, JSON.stringify(m)); } catch (e) {}
      }
      function startDoc(it, doc, my) {
        pdfDoc = doc; pdfDocUrl = it.url;
        return doc.getPage(1).then(function (p) {
          if (my !== token) return;
          firstVp = p.getViewport({ scale: 1 });
          var lv = lastView[it.url] || loadLast(it.url);
          if (lv) { zoom = lv.zoom; fitMode = lv.fit; }
          buildPages();
          if (lv) body.scrollTop = lv.top;
        });
      }
      /* Saves the whole PDF in the browser (via sw.js) once page 1 is showing, so the next open,
         download and "download with notes" are instant and work offline. */
      var warmed = {};
      function warmCache(it) {
        try {
          if (!('caches' in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller) return;
          var u = new URL(it.url, location.href);
          if (u.origin !== location.origin || warmed[u.href]) return;
          var nc = navigator.connection;
          if (nc && (nc.saveData || /2g$/.test(nc.effectiveType || ''))) return;
          warmed[u.href] = 1;
          setTimeout(function () {
            caches.open('mockportal-pdfs-v1').then(function (c) { return c.match(u.href); }).then(function (hit) {
              if (hit) return;
              return fetch(u.href).then(function (r) {
                if (!r.ok || !r.body) return;
                var rd = r.body.getReader();
                return (function pump() { return rd.read().then(function (d) { return d.done ? null : pump(); }); })();
              });
            }).catch(function () { delete warmed[u.href]; });
          }, 1500);
        } catch (e) {}
      }
      function openPdf(it) {
        var my = token;
        if (docCache[it.url]) {                           /* already downloaded earlier → open straight away */
          var cd = docCache[it.url]; delete docCache[it.url];
          docOrder = docOrder.filter(function (u) { return u !== it.url; });
          return startDoc(it, cd, my).catch(function () { iframeFallback(it); });
        }
        msg('<div class="bk-spin"></div><div id="bkOpenTxt">Opening…</div>');
        ensurePdf(function (ok) {
          if (my !== token) return;
          if (!ok) return iframeFallback(it);
          var task = pdfjsLib.getDocument({ url: it.url, disableAutoFetch: true, rangeChunkSize: 1048576, isEvalSupported: false });
          var lastMove = Date.now(), dead = false;
          task.onProgress = function (pr) {
            lastMove = Date.now();
            var t = document.getElementById('bkOpenTxt');
            if (t && pr && pr.total) t.textContent = 'Opening… ' + Math.min(99, Math.round(pr.loaded / pr.total * 100)) + '%  (' + (pr.total / 1048576).toFixed(1) + ' MB)';
            else if (t && pr && pr.loaded) t.textContent = 'Opening… ' + (pr.loaded / 1048576).toFixed(1) + ' MB';
          };
          /* watchdog: if nothing arrives for 25 s, stop waiting and let the browser's own viewer take over */
          var wd = setInterval(function () {
            if (my !== token) { clearInterval(wd); return; }
            if (Date.now() - lastMove > 25000) { dead = true; clearInterval(wd); try { task.destroy(); } catch (e) {} iframeFallback(it); }
          }, 2000);
          task.promise.then(function (doc) {
            clearInterval(wd);
            if (dead) return;
            if (my !== token) { try { doc.destroy(); } catch (e) {} return; }
            return startDoc(it, doc, my).then(function () { warmCache(it); });
          }).catch(function (err) {
            clearInterval(wd);
            if (dead || my !== token) return;
            var name = err && err.name;
            if (name === 'MissingPDFException') return notFound(it);
            iframeFallback(it);        /* e.g. opened from file:// → let the browser's own viewer try */
          });
        });
      }

      function pageWidth() { return Math.max(160, (fitMode ? body.clientWidth - 24 : (body.clientWidth - 24) * zoom)); }

      function buildPages() {
        var n = pdfDoc.numPages, w = pageWidth(), h = w * firstVp.height / firstVp.width;
        body.innerHTML = '<div class="bk-pages" id="bkPages"></div>';
        var host = $('bkPages'), frag = document.createDocumentFragment();
        pageEls = [];
        for (var i = 1; i <= n; i++) {
          var el = document.createElement('div');
          el.className = 'bk-page'; el.setAttribute('data-p', i);
          el.style.width = w + 'px'; el.style.height = h + 'px';
          el.innerHTML = '<span class="bk-pn">Page ' + i + '</span>';
          frag.appendChild(el); pageEls.push(el);
        }
        host.appendChild(frag);
        setZoomUi(true);
        updatePg();
        observePages();
      }

      function observePages() {
        if (observer) observer.disconnect();
        observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) renderPage(+en.target.getAttribute('data-p')); });
        }, { root: body, rootMargin: '700px 0px' });
        pageEls.forEach(function (el) { observer.observe(el); });
      }

      function renderPage(num) {
        if (rendered[num] || !pdfDoc) return;
        rendered[num] = true;
        var my = token, doc = pdfDoc, el = pageEls[num - 1], w = pageWidth();
        doc.getPage(num).then(function (page) {
          if (my !== token || doc !== pdfDoc) return;
          var vp1 = page.getViewport({ scale: 1 });
          var cssScale = w / vp1.width;
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          var maxSide = 4096, k = Math.min(dpr, maxSide / (vp1.width * cssScale), maxSide / (vp1.height * cssScale));
          var vp = page.getViewport({ scale: cssScale * k });
          var cv = document.createElement('canvas');
          cv.width = Math.floor(vp.width); cv.height = Math.floor(vp.height);
          el.style.width = w + 'px'; el.style.height = (w * vp1.height / vp1.width) + 'px';
          var rt = page.render({ canvasContext: cv.getContext('2d'), viewport: vp });
          renderTasks[num] = rt;
          return rt.promise.then(function () {
            if (my !== token || doc !== pdfDoc) return;
            var old = el.querySelector('canvas'); if (old) old.remove();
            var pn = el.querySelector('.bk-pn'); if (pn) pn.remove();
            el.appendChild(cv);
            delete renderTasks[num];
          });
        }).catch(function () { rendered[num] = false; });
      }

      function rerender() {
        if (!pdfDoc || !firstVp) return;
        var ratio = body.scrollHeight ? body.scrollTop / body.scrollHeight : 0;
        Object.keys(renderTasks).forEach(function (k) { try { renderTasks[k].cancel(); } catch (e) {} });
        renderTasks = {}; rendered = {};
        var w = pageWidth(), h = w * firstVp.height / firstVp.width;
        pageEls.forEach(function (el, i) {
          var c = el.querySelector('canvas');
          el.style.width = w + 'px'; el.style.height = h + 'px';
          if (c) { c.style.width = '100%'; }          /* old bitmap stays, scaled, until the sharp one replaces it */
          if (!c && !el.querySelector('.bk-pn')) el.innerHTML = '<span class="bk-pn">Page ' + (i + 1) + '</span>';
        });
        body.scrollTop = ratio * body.scrollHeight;
        observePages();
      }
      function scheduleRerender() {
        if (!pdfDoc) return;
        clearTimeout(rtimer);
        rtimer = setTimeout(rerender, 140);
      }

      function setZoom(z, fit) {
        fitMode = !!fit; zoom = Math.max(.5, Math.min(4, z));
        rerender();
      }
      $('bkZin').addEventListener('click', function () { setZoom((fitMode ? 1 : zoom) + .25, false); });
      $('bkZout').addEventListener('click', function () { setZoom((fitMode ? 1 : zoom) - .25, false); });
      $('bkZfit').addEventListener('click', function () { setZoom(1, true); });

      function updatePg() {
        if (!pdfDoc || !pageEls.length) return;
        var mid = body.scrollTop + body.clientHeight / 3, cur = 1;
        for (var i = 0; i < pageEls.length; i++) {
          var el = pageEls[i];
          if (el.offsetTop + el.offsetHeight > mid) { cur = i + 1; break; }
          cur = i + 1;
        }
        $('bkPg').textContent = cur + ' / ' + pdfDoc.numPages;
      }
      var raf = 0, svT = 0;
      body.addEventListener('scroll', function () {
        clearTimeout(svT); svT = setTimeout(function () { if (pdfDoc) saveLast(pdfDocUrl, { top: body.scrollTop, zoom: zoom, fit: fitMode }); }, 600);
        if (raf) return;
        raf = requestAnimationFrame(function () { raf = 0; updatePg(); });
      }, { passive: true });

      /* ---------- download the PDF with the pen ink baked in ---------- */
      var _pdfLibP = null;
      function loadPdfLib() {
        if (window.PDFLib) return Promise.resolve();
        if (_pdfLibP) return _pdfLibP;
        return (_pdfLibP = new Promise(function (res, rej) {
          var s = document.createElement('script');
          s.src = 'lib/pdf-lib.min.js';
          s.onload = res;
          s.onerror = function () {                           /* local copy missing → CDN */
            var s2 = document.createElement('script'); s2.src = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
            s2.onload = res; s2.onerror = function () { _pdfLibP = null; rej(new Error('pdf-lib could not load')); };
            document.head.appendChild(s2);
          };
          document.head.appendChild(s);
        }));
      }
      function saveBlob(blob, name) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }
      function dlName(it) {
        var n = (it.b.file || it.b.title || 'document').split('/').pop().replace(/\.pdf$/i, '');
        return n + ' (with notes).pdf';
      }
      function plainDownload(it) {
        var a = document.createElement('a'); a.href = it.url; a.download = (it.b.file || 'file').split('/').pop();
        document.body.appendChild(a); a.click(); a.remove();
      }
      function inkBBox(it) {                         /* rough content-space box of one ink item, or null if unknown */
        var xs = [], ys = [], pad = (it.size || 4) * 4 + 12;
        if (it.pts && it.pts.length) it.pts.forEach(function (q) { xs.push(q.x); ys.push(q.y); });
        else if (it.a && it.b) { xs.push(it.a.x, it.b.x); ys.push(it.a.y, it.b.y); }
        else if (it.t === 'text' && it.x != null) { var w = (it.fs || 16) * Math.max(8, String(it.text || it.s || '').length) ; xs.push(it.x, it.x + w); ys.push(it.y, it.y + (it.fs || 16) * 6); pad = 40; }
        else return null;
        return { x0: Math.min.apply(null, xs) - it.o0.x - pad, x1: Math.max.apply(null, xs) - it.o0.x + pad,
                 y0: Math.min.apply(null, ys) - it.o0.y - pad, y1: Math.max.apply(null, ys) - it.o0.y + pad };
      }
      function isBlank(cv) {
        var t = document.createElement('canvas'); t.width = 48; t.height = Math.max(1, Math.round(48 * cv.height / cv.width));
        var c = t.getContext('2d'); c.drawImage(cv, 0, 0, t.width, t.height);
        var d = c.getImageData(0, 0, t.width, t.height).data;
        for (var i = 3; i < d.length; i += 4) if (d[i] > 8) return false;
        return true;
      }
      var dlBusy = false;
      $('bkDl').addEventListener('click', function () {
        var it = curItem; if (!it || !it.url || dlBusy) return;
        var ink = (window.__spInk && pdfDoc) ? window.__spInk.list(body) : [];
        var free = (window.__spInk && pdfDoc) ? window.__spInk.list(null) : [];
        var all = ink.concat(free);
        if (!pdfDoc || !all.length) { plainDownload(it); return; }       /* nothing written → the original file */
        dlBusy = true;
        var btn = $('bkDl'), old = btn.textContent; btn.textContent = '…'; btn.disabled = true;
        var br = body.getBoundingClientRect();
        Promise.all([loadPdfLib(), fetch(it.url).then(function (r) { if (!r.ok) throw new Error('fetch'); return r.arrayBuffer(); })])
          .then(function (res) {
            var PL = window.PDFLib;
            return PL.PDFDocument.load(res[1], { ignoreEncryption: true }).then(function (out) {
              var outPages = out.getPages(), chain = Promise.resolve(), added = 0;
              pageEls.forEach(function (el, idx) {
                chain = chain.then(function () {
                  var pr = el.getBoundingClientRect();
                  var cx = pr.left - br.left - body.clientLeft + body.scrollLeft, cy = pr.top - br.top - body.clientTop + body.scrollTop;
                  var mine = [];
                  ink.forEach(function (g) { var bb = inkBBox(g); if (!bb || (bb.y1 >= cy && bb.y0 <= cy + pr.height && bb.x1 >= cx && bb.x0 <= cx + pr.width)) mine.push({ it: g, ox: -cx, oy: -cy }); });
                  free.forEach(function (g) { mine.push({ it: g, ox: -pr.left, oy: -pr.top }); });
                  if (!mine.length || !outPages[idx]) return;
                  var k = Math.min(3, 3000 / pr.width);
                  var cv = document.createElement('canvas'); cv.width = Math.round(pr.width * k); cv.height = Math.round(pr.height * k);
                  var c = cv.getContext('2d'); c.scale(k, k);
                  mine.forEach(function (m) { window.__spInk.paint(c, [m.it], m.ox, m.oy); });
                  if (isBlank(cv)) return;
                  return new Promise(function (r) { cv.toBlob(r, 'image/png'); }).then(function (bl) { return bl.arrayBuffer(); })
                    .then(function (buf) { return out.embedPng(buf); })
                    .then(function (img) {
                      var pg = outPages[idx], sz = pg.getSize();
                      pg.drawImage(img, { x: 0, y: 0, width: sz.width, height: sz.height }); added++;
                    });
                });
              });
              return chain.then(function () { return out.save(); });
            });
          })
          .then(function (bytes) { saveBlob(new Blob([bytes], { type: 'application/pdf' }), dlName(it)); })
          .catch(function () { plainDownload(it); })
          .then(function () { dlBusy = false; btn.textContent = old; btn.disabled = false; });
      });

      /* ---------- Esc + phone/browser Back button ---------- */
      document.addEventListener('keydown', function (e) {
        if (!view.classList.contains('open')) return;
        if (e.key === 'Escape') {
          e.stopPropagation();
          if (backdrop.classList.contains('open')) closeViewer(); else closeLibrary();
        } else if (backdrop.classList.contains('open') && pdfDoc && (e.key === '+' || e.key === '=')) {
          $('bkZin').click();
        } else if (backdrop.classList.contains('open') && pdfDoc && e.key === '-') {
          $('bkZout').click();
        }
      }, true);

      /* registered before the portal's own back-guard, so it can claim the event first */
      window.addEventListener('popstate', function (e) {
        if (!view.classList.contains('open')) return;
        history.pushState({ appGuard: true }, '', location.pathname);   /* keep the guard's history entry */
        if (backdrop.classList.contains('open')) closeViewer(); else closeLibrary();
        e.stopImmediatePropagation();
      });
    })();