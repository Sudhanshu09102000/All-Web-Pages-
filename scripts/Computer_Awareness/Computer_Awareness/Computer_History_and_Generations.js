/* ═══ SNIPPET 1 — put first in every file ═══ */
/* ── STYLE SNIPPET: hides the thumbnail box and the "Open Thumbnail & YouTube Kit" link on page 1 (the chapter icon still opens the studio) ── */
(function () {
  function hide(el) {
    if (!el || el.getAttribute("data-hidden")) return;
    el.setAttribute("data-hidden", "1");
    el.style.setProperty("display", "none", "important");
  }
  function sweep() {
    document.querySelectorAll("img.cp-thumb-img").forEach(function (img) {
      var p = img.parentElement;
      hide(p && !p.querySelector("p,.cp-lead,.cp-stats") ? p : img);
    });
    document.querySelectorAll("button,a,[role=button]").forEach(function (el) {
      if (/open thumbnail/i.test(el.textContent || "")) hide(el);
    });
  }
  try { new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  sweep();
})();

/* ═══ SNIPPET 2 — put right after SNIPPET 1 ═══ */
/* ── MISSING-IMAGE SNIPPET: when an image file is not uploaded yet, a small "Copy prompt" button appears in its place ── */
(function () {
  var T = function (a, o) {
    return "Create a 16:9 landscape background image for a YouTube thumbnail, 1920×1080 px, ultra-sharp, in a premium, classic, refined editorial style (NOT cartoonish: no cartoon, toy-like, clip-art, comic or glossy cartoon-3D look). Deep midnight-navy and near-black base with a smooth, subtle gradient in the accent colour " + a + " and restrained champagne-gold highlights; soft cinematic lighting with a gentle glow behind the right-centre of the frame, where a teacher's photo will be placed later; fine dark vignette, very subtle fine grain, realistic shallow depth of field. Place only these elegant, realistic, softly blurred objects, mostly on the right and in the back: " + o + ", rendered matte or brushed-metal with natural reflections. Do NOT add any star, starburst or explosion sticker. Add ONE blank premium emblem: a refined, classic round seal with a thin champagne-gold rim, fine engraved double border and a smooth, completely EMPTY dark centre with a faint glow, realistic brushed-metal / enamel finish, about 20% of the frame height, placed near the lower centre (about 60% from the left and 72% from the top) so I can write my own text inside it later. Keep the LEFT 62% of the frame calm, dark and uncluttered because a banner and big title lines will be overlaid there later. Absolutely no text, letters, numbers, logos, watermarks, channel names or human faces anywhere (the emblem stays blank). Sophisticated, balanced, high-contrast, professional composition.";
  };
  var F = function (d) {
    return "Create a 16:9 image, 1200×675 px: a clean flat vector diagram on a dark navy background. " + d + " Use very few labels in exact short English, VERY LARGE bold text, thick lines and simple shapes, so it stays readable when shown small (about 420 px wide).";
  };
  function getPrompt(src) {
    var p = (window.IMG_PROMPTS || {})[src];
    if (!p) return "";
    return typeof p === "string" ? p : (p.t === "thumb" ? T(p.accent, p.objects) : F(p.about));
  }
  /* ── Premium "missing image" card ──
     Always a self-contained dark glass card with its own explicit colours, so it is perfectly readable
     in BOTH light and dark mode (nothing is inherited from the page theme). */
  var CSS = [
    ".cpm{position:relative!important;z-index:6;display:flex!important;flex-direction:column!important;align-items:center!important;gap:11px;box-sizing:border-box;width:calc(100% - 24px);max-width:430px;margin:12px auto!important;padding:16px 16px 15px;border-radius:20px;text-align:center;overflow:hidden;isolation:isolate;color:#f1f5f9!important;font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif!important;font-size:13px;line-height:1.45;letter-spacing:0;text-transform:none;",
    "background:radial-gradient(120% 90% at 0% 0%,rgba(99,102,241,.30),transparent 55%),radial-gradient(110% 90% at 100% 100%,rgba(236,72,153,.22),transparent 58%),linear-gradient(160deg,#121a3c,#0a0f26 72%)!important;",
    "border:1px solid rgba(226,190,100,.42)!important;box-shadow:0 22px 44px -14px rgba(2,6,23,.75),0 0 38px -8px rgba(129,140,248,.45),inset 0 1px 0 rgba(255,255,255,.14)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}",
    ".cpm::before{content:'';position:absolute;top:0;left:14%;right:14%;height:1px;background:linear-gradient(90deg,transparent,#f6dc95,transparent);opacity:.9;pointer-events:none}",
    ".cpm *{box-sizing:border-box;margin:0;font-family:inherit;letter-spacing:0;text-transform:none;text-shadow:none}",
    ".cpm-head{display:flex;align-items:center;gap:11px;max-width:100%;text-align:left}",
    ".cpm-ico{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;color:#fff!important;background:linear-gradient(135deg,#6366f1,#a855f7 60%,#ec4899);box-shadow:0 8px 18px -6px rgba(168,85,247,.7),inset 0 1px 0 rgba(255,255,255,.35)}",
    ".cpm-ico svg{width:19px;height:19px}",
    ".cpm-txt{min-width:0}",
    ".cpm-title{display:block;font-size:14.5px;font-weight:800;line-height:1.25;color:#fff!important}",
    ".cpm-sub{display:block;margin-top:2px;font-size:11.5px;font-weight:500;color:#a9b4d0!important}",
    ".cpm-path{display:block;max-width:100%;padding:8px 11px;border-radius:11px;background:rgba(2,6,23,.6);border:1px dashed rgba(148,163,184,.5);color:#d6deef!important;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;font-size:11px;font-weight:500;line-height:1.5;overflow-wrap:break-word;word-break:normal;text-align:center;user-select:text;-webkit-user-select:text}",
    ".cpm-path b{color:#f6dc95!important;font-weight:700}",
    ".cpm-file{display:inline-block;max-width:100%;white-space:nowrap}",
    ".cpm-btn{position:relative;overflow:hidden;display:inline-flex!important;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:0 24px;border:0!important;border-radius:999px;cursor:pointer;color:#fff!important;font-family:inherit!important;font-size:13.5px;font-weight:700;line-height:1;white-space:nowrap;background:linear-gradient(135deg,#6366f1,#a855f7 55%,#ec4899)!important;box-shadow:0 12px 26px -8px rgba(168,85,247,.8),inset 0 0 0 1px rgba(255,255,255,.2)!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none;outline:none}",
    ".cpm-btn::after{content:'';position:absolute;top:0;left:-70%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:cpm-shine 3.8s ease-in-out infinite;pointer-events:none}",
    "@keyframes cpm-shine{0%,62%{left:-70%}100%{left:140%}}",
    ".cpm-btn:hover{transform:translateY(-1px);filter:brightness(1.08);box-shadow:0 16px 30px -8px rgba(168,85,247,.9),inset 0 0 0 1px rgba(255,255,255,.28)!important}",
    ".cpm-btn:active{transform:scale(.97)}",
    ".cpm-btn:focus-visible{box-shadow:0 0 0 3px rgba(246,220,149,.85),0 12px 26px -8px rgba(168,85,247,.8)!important}",
    ".cpm-btn svg{width:17px;height:17px;flex:none;pointer-events:none}",
    ".cpm-btn *{pointer-events:none}",
    ".cpm-btn.ok{background:linear-gradient(135deg,#059669,#34d399)!important;box-shadow:0 12px 26px -8px rgba(16,185,129,.8),inset 0 0 0 1px rgba(255,255,255,.25)!important}",
    ".cpm-btn.err{background:linear-gradient(135deg,#d97706,#ef4444)!important;box-shadow:0 12px 26px -8px rgba(239,68,68,.7),inset 0 0 0 1px rgba(255,255,255,.25)!important}",
    ".cpm-ta{display:block;width:100%;min-height:96px;resize:vertical;padding:10px 12px;border-radius:12px;border:1px solid rgba(129,140,248,.55);background:rgba(2,6,23,.75);color:#e2e8f0!important;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;font-size:12px;line-height:1.5;text-align:left;user-select:text;-webkit-user-select:text}",
    ".cpm-abs{position:absolute!important;inset:0;margin:auto!important;height:fit-content}",
    ".cpm-tight{gap:8px;padding:11px 12px}",
    ".cpm-tight .cpm-sub,.cpm-tight .cpm-full{display:none}",
    ".cpm:not(.cpm-tight) .cpm-short{display:none}",
    ".cpm-tight .cpm-ico{width:30px;height:30px;border-radius:10px}.cpm-tight .cpm-ico svg{width:16px;height:16px}",
    ".cpm-tight .cpm-btn{min-height:38px;padding:0 20px}",
    ".cpm-cmd{display:flex;align-items:center;gap:8px;width:100%;max-width:100%;padding:6px 6px 6px 12px;border-radius:12px;background:linear-gradient(180deg,rgba(2,6,23,.88),rgba(10,16,40,.88));border:1px solid rgba(246,220,149,.38);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 8px 18px -10px rgba(2,6,23,.9)}",
    ".cpm-cmd-p{flex:none;color:#34d399!important;font-weight:800;font-size:12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;user-select:none;-webkit-user-select:none}",
    ".cpm-cmd-t{flex:1;min-width:0;text-align:left;color:#e6edf8!important;font-size:10.5px;line-height:1.45;word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;background:transparent!important;border:0!important;padding:0!important}",
    ".cpm-cmd-t b{color:#f6dc95!important;font-weight:700}",
    ".cpm-cmd-b{flex:none;display:grid!important;place-items:center;width:32px;height:32px;padding:0!important;border-radius:9px;cursor:pointer;color:#f6dc95!important;background:linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.03))!important;border:1px solid rgba(246,220,149,.45)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);transition:transform .15s,filter .15s,background .15s}",
    ".cpm-cmd-b svg{width:16px;height:16px;pointer-events:none}",
    ".cpm-cmd-b *{pointer-events:none}",
    ".cpm-cmd-b:hover{transform:translateY(-1px);filter:brightness(1.25)}",
    ".cpm-cmd-b:active{transform:scale(.92)}",
    ".cpm-cmd-b:focus-visible{outline:2px solid #f6dc95;outline-offset:2px}",
    ".cpm-cmd-b.ok{color:#fff!important;background:linear-gradient(135deg,#059669,#34d399)!important;border-color:rgba(255,255,255,.35)!important}",
    ".cpm-cmd-b.err{color:#fff!important;background:linear-gradient(135deg,#d97706,#ef4444)!important;border-color:rgba(255,255,255,.35)!important}",
    ".cpm-tight .cpm-cmd{padding:4px 4px 4px 10px}.cpm-tight .cpm-cmd-b{width:28px;height:28px}",
    "/* ── LIGHT MODE: the portal forces black text inside the studio / concept page, which made the dark card unreadable. In Light Mode the card becomes a plain white card with black text and a black button. ── */",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm{background:#fff!important;background-image:none!important;border:2px solid #000!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#000!important;-webkit-text-fill-color:#000!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm::before{display:none!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm *{color:#000!important;-webkit-text-fill-color:#000!important;border-color:#000!important;background-image:none!important;text-shadow:none!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-title{color:#000!important;-webkit-text-fill-color:#000!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-sub{color:#374151!important;-webkit-text-fill-color:#374151!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-ico{background:#000!important;background-color:#000!important;border:1px solid #000!important;box-shadow:none!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-ico,html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-ico *{color:#fff!important;-webkit-text-fill-color:#fff!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-path{background:#f3f4f6!important;background-color:#f3f4f6!important;border:1px dashed #000!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn{background:#000!important;background-color:#000!important;border:2px solid #000!important;box-shadow:none!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn::after{display:none!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn,html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn *{color:#fff!important;-webkit-text-fill-color:#fff!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn:hover{background:#262626!important;background-color:#262626!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn.ok{background:#166534!important;background-color:#166534!important;border-color:#166534!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn.err{background:#b91c1c!important;background-color:#b91c1c!important;border-color:#b91c1c!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-btn:focus-visible{outline:3px solid #2563eb!important;outline-offset:2px}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-ta{background:#fff!important;background-color:#fff!important;border:1px solid #000!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-cmd{background:#f3f4f6!important;background-color:#f3f4f6!important;border:1px solid #000!important;box-shadow:none!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-cmd-p{color:#166534!important;-webkit-text-fill-color:#166534!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-cmd-b{background:#000!important;background-color:#000!important;border:1px solid #000!important;box-shadow:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-cmd-b *{color:#fff!important;-webkit-text-fill-color:#fff!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-cmd-b.ok{background:#166534!important;background-color:#166534!important;border-color:#166534!important}",
    "html.lite-mode :is(#conceptBox,#ytStudio,body) .cpm .cpm-cmd-b.err{background:#b91c1c!important;background-color:#b91c1c!important;border-color:#b91c1c!important}",
    "@media (max-width:480px){.cpm{width:calc(100% - 16px);padding:14px 12px 13px;border-radius:18px}.cpm-title{font-size:13.5px}.cpm-path{font-size:10.5px}.cpm-cmd-t{font-size:10px}}",
    "@media (prefers-reduced-motion:reduce){.cpm-btn::after{animation:none}.cpm-btn{transition:none}}"
  ].join("");
  function addCss() {
    if (document.getElementById("cpm-style")) return;
    var s = document.createElement("style");
    s.id = "cpm-style";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  addCss();

  var SV = function (p) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  };
  var ICON_IMG = SV('<rect x="3" y="3" width="18" height="18" rx="3.5"/><circle cx="9" cy="9" r="1.9"/><path d="m21 15-4.6-4.6L6 21"/>');
  var ICON_COPY = SV('<rect x="9" y="9" width="12" height="12" rx="2.6"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>');
  var ICON_OK = SV('<path d="m5 12.5 4.5 4.5L19 7.5"/>');
  var ICON_WARN = SV('<path d="M12 8v5M12 17h.01"/><path d="M10.3 3.9 2.4 17.5a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>');
  var STATES = {
    idle: ["Copy prompt", ICON_COPY, ""],
    ok: ["Copied!", ICON_OK, " ok"],
    err: ["Copy from the box below", ICON_WARN, " err"],
    none: ["No prompt found", ICON_WARN, " err"]
  };
  function setBtn(b, st) {
    var s = STATES[st];
    b.className = "cpm-btn" + s[2];
    b.innerHTML = s[1] + '<span class="cpm-lbl">' + s[0] + "</span>";
    clearTimeout(b._t);
    if (st !== "idle") b._t = setTimeout(function () { setBtn(b, "idle"); }, st === "ok" ? 1800 : 4500);
  }

  var CMD_ST = { idle: [ICON_COPY, ""], ok: [ICON_OK, " ok"], err: [ICON_WARN, " err"] };
  function setCmdBtn(b, st) {
    var x = CMD_ST[st];
    b.className = "cpm-cmd-b" + x[1];
    b.innerHTML = x[0];
    b.title = st === "ok" ? "Copied!" : "Copy command";
    b.setAttribute("aria-label", b.title);
    clearTimeout(b._t);
    if (st !== "idle") b._t = setTimeout(function () { setCmdBtn(b, "idle"); }, st === "ok" ? 1800 : 3500);
  }

  /* Copy strategy (most reliable first):
     1) synchronous execCommand inside the click gesture, with our own "copy" listener so pages that
        block copy events / user-select:none cannot interfere;
     2) async Clipboard API; 3) caller shows a visible, pre-selected text box for manual copy. */
  function copy(text, done, fail, host) {
    function onCopy(ev) {
      try {
        if (ev.clipboardData) ev.clipboardData.setData("text/plain", text);
        ev.preventDefault();
        ev.stopImmediatePropagation();
      } catch (e) {}
    }
    function legacy() {
      var ok = false, prev = document.activeElement, ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;width:2em;height:2em;opacity:0;pointer-events:none;font-size:16px;-webkit-user-select:text!important;user-select:text!important";
      (host || document.body).appendChild(ta);
      try { window.addEventListener("copy", onCopy, true); } catch (e) {}
      try { ta.focus(); ta.select(); ta.setSelectionRange(0, text.length); } catch (e) {}
      try { ok = document.execCommand("copy"); } catch (e) {}
      try { window.removeEventListener("copy", onCopy, true); } catch (e) {}
      if (ta.parentNode) ta.parentNode.removeChild(ta);
      try { if (prev && prev.focus) prev.focus(); } catch (e) {}
      return ok;
    }
    if (legacy()) { done(); return; }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fail);
        return;
      }
    } catch (e) {}
    fail();
  }
  function manual(box, text) {
    var ta = box.querySelector(".cpm-ta");
    if (!ta) {
      ta = document.createElement("textarea");
      ta.className = "cpm-ta";
      ta.readOnly = true;
      ta.rows = 5;
      ta.addEventListener("focus", function () { ta.select(); });
      ta.addEventListener("click", function () { ta.select(); });
      box.appendChild(ta);
      fit(box);
    }
    ta.value = text;
    try { ta.focus(); ta.select(); ta.setSelectionRange(0, text.length); } catch (e) {}
  }

  /* Keeps the card inside its frame: centred when the frame is taller, compact when the frame is small (phones). */
  function fit(box) {
    if (!box || !box.parentElement) return;
    var p = box.parentElement;
    box.classList.remove("cpm-abs", "cpm-tight");
    if (box.querySelector(".cpm-ta")) return;
    var cs = window.getComputedStyle(p);
    if (cs.position === "static") return;
    var ph = p.clientHeight;
    if (ph > 0 && box.offsetHeight > ph - 14) box.classList.add("cpm-tight");
    if (ph > box.offsetHeight + 30) box.classList.add("cpm-abs");
  }
  function fitAll() {
    var all = document.querySelectorAll(".cpm");
    for (var i = 0; i < all.length; i++) fit(all[i]);
  }

  /* Shows a path so it only wraps AFTER a "/" and the file name (e.g. thumbnail.png) never splits in the middle. */
  function fillPath(el, text) {
    var segs = String(text).split("/"), i, last;
    for (i = 0; i < segs.length; i++) {
      last = i === segs.length - 1;
      if (last) {
        var f = document.createElement("span");
        f.className = "cpm-file";
        f.textContent = segs[i];
        el.appendChild(f);
      } else {
        el.appendChild(document.createTextNode(segs[i] + "/"));
        el.appendChild(document.createElement("wbr"));
      }
    }
  }

  function swap(img) {
    if (img.getAttribute("data-ph")) return;
    var src = img.getAttribute("src") || "";
    if (!getPrompt(src)) return;
    img.setAttribute("data-ph", "1");
    var hid = img.closest("[data-hidden]");
    if (hid) { hid.removeAttribute("data-hidden"); hid.style.removeProperty("display"); }
    var parts = src.split("/");
    var short = parts.length > 2 ? "…/" + parts.slice(-2).join("/") : src;
    var box = document.createElement("div");
    box.className = "cpm cp-missing";
    box.setAttribute("translate", "no");
    box.innerHTML =
      '<div class="cpm-head"><span class="cpm-ico">' + ICON_IMG + '</span>' +
      '<span class="cpm-txt"><span class="cpm-title">Image not added yet</span>' +
      '<span class="cpm-sub">Generate it with the prompt, then save it as:</span></span></div>' +
      '<code class="cpm-path"><span class="cpm-full"></span><span class="cpm-short"></span></code>';
    fillPath(box.querySelector(".cpm-full"), src);
    fillPath(box.querySelector(".cpm-short"), short);
    box.querySelector(".cpm-path").title = src;
    var dir = parts.length > 1 ? parts.slice(0, -1).join("/") : "";
    if (dir) {
      var cmd = "mkdir -p " + dir;
      var cb = document.createElement("div");
      cb.className = "cpm-cmd";
      cb.innerHTML = '<span class="cpm-cmd-p">$</span><code class="cpm-cmd-t"></code>';
      cb.querySelector(".cpm-cmd-t").textContent = cmd;
      var cbtn = document.createElement("button");
      cbtn.type = "button";
      cbtn.setAttribute("data-cmd", cmd);
      setCmdBtn(cbtn, "idle");
      cb.appendChild(cbtn);
      box.appendChild(cb);
    }
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-ph-src", src);
    setBtn(btn, "idle");
    box.appendChild(btn);
    if (img.parentNode) img.parentNode.replaceChild(box, img);
    fit(box);
    setTimeout(function () { fit(box); }, 120);
  }

  /* The studio prints its own "image not found … put the file next to index.html" line (dark text in light
     mode, and it overlaps the card on phones). The card already says everything, so blank that line. */
  function tidyNotice() {
    var boxes = document.querySelectorAll(".cpm");
    if (!boxes.length || !document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hit = [];
    while ((n = w.nextNode())) {
      if (/image not found/i.test(n.nodeValue) && /index\.html|\.png|\.jpe?g|\.webp/i.test(n.nodeValue)) hit.push(n);
    }
    hit.forEach(function (t) {
      var el = t.parentElement, a = el, near = false, i;
      if (!el || el.closest(".cpm")) return;
      for (i = 0; i < 6 && a; i++, a = a.parentElement) { if (a.querySelector(".cpm")) { near = true; break; } }
      if (near) t.nodeValue = "";
    });
  }

  var queued = false;
  function sweep() {
    document.querySelectorAll("img").forEach(function (i) {
      if (i.complete && i.naturalWidth === 0 && i.getAttribute("src")) swap(i);
    });
    if (queued) return;
    queued = true;
    (window.requestAnimationFrame || setTimeout)(function () {
      queued = false;
      tidyNotice();
      fitAll();
    });
  }
  window.addEventListener("resize", fitAll);
  window.addEventListener("orientationchange", function () { setTimeout(fitAll, 250); });
  document.addEventListener("error", function (e) {
    if (e.target && e.target.tagName === "IMG") swap(e.target);
  }, true);

  function press(b) {
    var text = getPrompt(b.getAttribute("data-ph-src"));
    if (!text) { setBtn(b, "none"); return; }
    copy(text, function () {
      setBtn(b, "ok");
    }, function () {
      setBtn(b, "err");
      manual(b.parentNode, text);
    }, b.parentNode);
  }
  /* Listens on window (capture) so the page's own handlers can't swallow the click. If a transparent overlay
     of the studio sits on top of the button, the button is still found by the click position. */
  window.addEventListener("click", function (e) {
    var SEL = "[data-ph-src],[data-cmd]";
    var b = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (!b && e.clientX > 0 && document.elementsFromPoint) {
      var els = document.elementsFromPoint(e.clientX, e.clientY);
      for (var i = 0; i < els.length; i++) {
        if (els[i].hasAttribute && (els[i].hasAttribute("data-ph-src") || els[i].hasAttribute("data-cmd"))) { b = els[i]; break; }
      }
    }
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (b.hasAttribute("data-cmd")) {
      var c = b.getAttribute("data-cmd");
      copy(c, function () { setCmdBtn(b, "ok"); }, function () { setCmdBtn(b, "err"); }, b.parentNode);
      return;
    }
    press(b);
  }, true);
  try { new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  sweep();
})();

/* ═══ SNIPPET 3 — put right after SNIPPET 2 ═══ */
/* ── STATEMENT-LINES SNIPPET: in statement-based questions, every numbered statement (and the closing line) is shown on its own line ── */
(function () {
  var map = null, busy = false;
  var norm = function (s) { return String(s || "").replace(/\s+/g, " ").trim(); };
  function build() {
    map = {};
    var D = window.TEST_DATA || {};
    Object.keys(D).forEach(function (k) {
      var q = D[k] && D[k].questext;
      if (typeof q === "string" && q.indexOf("\n") > -1) map[norm(q)] = q;
    });
  }
  function fix() {
    if (busy) return;
    busy = true;
    setTimeout(function () {
      busy = false;
      try {
        if (!map) build();
        var all = document.querySelectorAll("*");
        for (var i = 0; i < all.length; i++) {
          var el = all[i];
          if (!el.childNodes || (el.getAttribute && el.getAttribute("data-sq"))) continue;
          for (var j = 0; j < el.childNodes.length; j++) {
            var n = el.childNodes[j];
            if (n.nodeType !== 3 || n.nodeValue.length < 25) continue;
            var full = map[norm(n.nodeValue)];
            if (!full) continue;
            var sp = document.createElement("span");
            sp.setAttribute("data-sq", "1");
            sp.style.setProperty("white-space", "pre-line", "important");
            sp.textContent = full;
            el.replaceChild(sp, n);
          }
        }
      } catch (e) {}
    }, 30);
  }
  try { new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  fix();
})();

/* Field: Computer_Awareness · Subject: Computer · Chapter: Computer_History_and_Generations · 6 concept pages (+ overview) · 19 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🖥️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Computer History and Generations",
    thumb: {
      image: "images/Computer_Awareness/Computer/Computer_History_and_Generations/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "COMPUTER",
      line2: "HISTORY",
      line3: "5 GENERATIONS",
      badge: "FULL CLASS",
      ribbon: "FACTS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Computer History & Generations | SSC CGL Computer Awareness",
      altTitles: ["Computer Generations Trick for SSC CGL", "ENIAC, UNIVAC, Babbage - All Computer Firsts"],
      description: "Computer history and the five generations of computers decide easy marks in Computer Awareness. In this class we learn every important machine, its maker and its year in a simple way, so that you never mix them up in the exam.\n\n📌 IN THIS CLASS\n✅ Charles Babbage and his two engines\n✅ Z1, ENIAC, EDVAC, UNIVAC, Intel 4004\n✅ First browser, first network, first social site\n✅ All five generations with easy tricks\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ComputerAwareness #ComputerHistory",
      tags: ["computer history", "computer generations", "computer awareness", "SSC CGL computer", "Charles Babbage", "ENIAC computer", "first generation computer", "computer tricks", "generations of computer", "SSC CGL Tier 2", "computer for all exams", "computer GK", "UNIVAC", "Intel 4004", "ARPANET", "computer MCQ", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "Computer History and Gene"],
      hashtags: ["SSCCGL", "ComputerAwareness", "ComputerHistory"],
      thumbText: "COMPUTER HISTORY + GENERATIONS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "💻 New class is live: Computer History and Generations. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Meaning of Computer and Charles Babbage\n00:00 Early Computers and Their Makers\n00:00 ENIAC, UNIVAC and Whirlwind\n00:00 Firsts of the Internet Age\n00:00 First and Second Generation\n00:00 Third, Fourth and Fifth Generation",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how the computer began and how it grew through five generations</u>. Every year the Staff Selection Commission asks facts from this chapter, so we will learn the names, years and makers slowly and clearly.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>6</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>19</b><span>Questions</span></div>
        <div class="cp-stat"><b>~31 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Meaning of Computer and Charles Babbage</b><br>What the word computer meant in the past and what it means today. We meet Charles Babbage and his two famous machines.</li>
        <li><b>Early Computers and Their Makers</b><br>A clear list of the early machines, who built them, and what each one was the first to do.</li>
        <li><b>ENIAC, UNIVAC and Whirlwind</b><br>The story of the first electronic digital computer, the first company that sold computers, and the first machine with random access memory.</li>
        <li><b>Firsts of the Internet Age</b><br>The first network, the first web browser, the first social networking site and the first modem.</li>
        <li><b>First and Second Generation</b><br>Vacuum tubes and transistors: how each change made computers smaller and better.</li>
        <li><b>Third, Fourth and Fifth Generation</b><br>Integrated circuits, microprocessors and artificial intelligence.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> questions such as who made which computer, or which part belongs to which generation, come again and again in Staff Selection Commission papers, and each one is a sure mark if you remember the pattern.</div>
    `
  },
  2: {
    type: "concept", icon: "🧮", accent: "#f59e0b", pauseTimer: true,
    title: "Meaning of Computer and Charles Babbage",
    html: `
      <p class="cp-lead">A computer is an electronic machine that takes in data, works on it, stores it and gives back a result. <u>In early times the word computer meant a person who did calculations.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/1.png" alt="Charles Babbage portrait photo" data-caption="Charles Babbage, the mathematician who is called the father of the computer." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">With the years, the meaning changed to a machine that does calculations. Such a machine can do all kinds of mathematical and logical work.</p>
      <p class="cp-lead">It accepts data, stores data, finds stored data again, processes data and produces output. These five jobs are the basic work of every computer.</p>
      <p class="cp-lead">Charles Babbage is known as the father of the computer. He planned two machines, and both were made of gears and levers, not of electronic parts.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/2.png" alt="Difference Engine Charles Babbage museum photo" data-caption="A working model of the Difference Engine, the first automatic mechanical calculator." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Machine</th><th>Year</th><th>Inventor</th><th>What it was</th></tr></thead><tbody><tr><td>Difference Engine</td><td>1822</td><td>Charles Babbage</td><td>First automatic mechanical calculator</td></tr><tr><td>Analytical Engine</td><td>1834</td><td>Charles Babbage</td><td>Mechanical general-purpose computer</td></tr></tbody></table>
      <p class="cp-lead">The Difference Engine could only calculate. The Analytical Engine was a much bigger idea, because it could be given different tasks, just like a modern computer.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/3.png" alt="A simple horizontal timeline with two boxes: 1822 Difference Engine (calculator) and 1834 " data-caption="Babbage planned the Difference Engine in 1822 and the Analytical Engine in 1834." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not mix the two machines. The Difference Engine is a calculator, and the Analytical Engine is the general-purpose computer.</div>
      <div class="cp-note exam">A very common question is simply "Who is the father of the computer?" The answer is Charles Babbage.</div>
      <div class="cp-mnemonic">D comes before A, and 1822 comes before 1834: Difference first, Analytical second.</div>
    `
  },
  3: {
    questext: "Who is known as the father of the computer?",
    options: ["Konrad Zuse", "John Mauchly", "Niklaus Wirth", "Charles Babbage"],
    correct: "4",
    exptext: "Charles Babbage designed the first mechanical computing machines, so he is called the father of the computer. Remember: Babbage means beginning. Konrad Zuse is tempting, but he built the Z1 much later."
  },
  4: {
    questext: "The Analytical Engine, introduced in 1834, is described as which kind of machine?",
    options: ["The first electronic computer", "A mechanical general-purpose computer", "The first automatic mechanical calculator", "The first microprocessor"],
    correct: "2",
    exptext: "The Analytical Engine was a mechanical general-purpose computer. Remember: Analytical means able to do many tasks. The first automatic mechanical calculator is wrong because that title belongs to the Difference Engine."
  },
  5: {
    questext: "Consider the following statements about the machines of Charles Babbage:\n1. The Difference Engine, introduced in 1822, was the first automatic mechanical calculator.\n2. The Analytical Engine, introduced in 1834, was a mechanical general-purpose computer.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "Both statements are correct, because the calculator came first in 1822 and the general-purpose machine came later in 1834. Remember: the two machines are in the same order as their names, calculate first and then compute anything."
  },
  6: {
    type: "concept", icon: "🏛️", accent: "#ec4899", pauseTimer: true,
    title: "Early Computers and Their Makers",
    html: `
      <p class="cp-lead">Many people built many machines before the modern computer. <u>For the exam, learn one machine, one maker and one first.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/4.png" alt="Konrad Zuse Z1 computer replica photo" data-caption="A replica of the Z1, the world's first freely programmable computer, built by Konrad Zuse." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Konrad Zuse of Germany built the Z1. It was the first freely programmable computer, which means a person could change the instructions it followed.</p>
      <p class="cp-lead">John Mauchly and J. Presper Eckert built the Electronic Numerical Integrator and Computer (ENIAC), and later the Universal Automatic Computer (UNIVAC). Their machines were electronic, so they were much faster.</p>
      <table><thead><tr><th>Machine</th><th>Maker</th><th>What it was the first to be</th></tr></thead><tbody><tr><td>Z1</td><td>Konrad Zuse</td><td>World's first freely programmable computer</td></tr><tr><td>ENIAC</td><td>John Mauchly and J. Presper Eckert</td><td>First general-purpose programmable electronic computer</td></tr><tr><td>EDSAC</td><td>Maurice Wilkes and his team at Cambridge</td><td>First practical computer to store its program</td></tr><tr><td>EDVAC</td><td>Mauchly and Eckert, with ideas of John von Neumann</td><td>Binary serial stored-program computer</td></tr><tr><td>UNIVAC</td><td>Mauchly and Eckert</td><td>First general-purpose computer for commercial use</td></tr><tr><td>Intel 4004</td><td>Intel</td><td>First commercially available microprocessor, a 4-bit processor</td></tr><tr><td>LISA</td><td>Apple</td><td>First commercial personal computer with a graphical user interface</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/5.png" alt="A table-style picture with seven rows linking a machine name to its maker: Z1 - Konrad Zus" data-caption="A quick memory chart that pairs each early machine with the thing it did first." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A microprocessor is a whole processor placed on one small chip. The Intel 4004 was the first one that people could buy, and it handled four bits at a time.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/6.png" alt="Intel 4004 microprocessor chip photo" data-caption="The Intel 4004 chip, the first microprocessor sold to the public." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">UNIVAC and ENIAC have the same makers, but only UNIVAC is the first computer for commercial use. ENIAC was for scientific and military work.</div>
      <div class="cp-note exam">LISA by Apple is the first commercial personal computer with a graphical user interface. The key words to remember are Apple and graphical.</div>
      <div class="cp-mnemonic">Zuse is Z1, Eckert and Mauchly are E and U (ENIAC and UNIVAC), Apple is LISA.</div>
    `
  },
  7: {
    questext: "Which machine was the world's first freely programmable computer, built by Konrad Zuse?",
    options: ["Z1", "ENIAC", "UNIVAC", "LISA"],
    correct: "1",
    exptext: "The Z1 was the first freely programmable computer, and Konrad Zuse built it. Remember: Z for Zuse and Z1. ENIAC is tempting but it is an electronic machine of a later age."
  },
  8: {
    questext: "Which of the following was the first commercially available microprocessor, a 4-bit processor?",
    options: ["Pentium", "Z1", "UNIVAC", "Intel 4004"],
    correct: "4",
    exptext: "The Intel 4004 was the first microprocessor to be sold, and it was a 4-bit processor. Remember: 4004 has the number four in it, just like 4 bits. UNIVAC is wrong because it is a full computer, not a chip."
  },
  9: {
    questext: "Which of the following is NOT correctly matched?",
    options: ["UNIVAC - first general-purpose computer for commercial use", "LISA - first commercial personal computer with a graphical user interface", "Z1 - first general-purpose computer for commercial use", "Intel 4004 - first commercially available microprocessor"],
    correct: "3",
    exptext: "The Z1 was the first freely programmable computer, not the first commercial computer. That title belongs to UNIVAC. Remember: Z1 is about programming and UNIVAC is about selling."
  },
  10: {
    questext: "Which company made LISA, the first commercial personal computer with a graphical user interface?",
    options: ["Microsoft", "Apple", "AT and T", "Intel"],
    correct: "2",
    exptext: "LISA was made by Apple. Remember: LISA and Apple both are about a friendly graphical screen. Intel is tempting because it made the first microprocessor, but it did not make LISA."
  },
  11: {
    type: "concept", icon: "⚡", accent: "#a855f7", pauseTimer: true,
    title: "ENIAC, UNIVAC and Whirlwind",
    html: `
      <p class="cp-lead">The Electronic Numerical Integrator and Computer (ENIAC) is the first general-purpose programmable electronic digital computer. <u>Remember its place, its makers and its parts.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/7.png" alt="ENIAC computer University of Pennsylvania photo" data-caption="The ENIAC, a room-sized electronic computer built at the University of Pennsylvania." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">J. Presper Eckert and John Mauchly built it at the University of Pennsylvania. Construction began in 1943.</p>
      <p class="cp-lead">It used about 18000 vacuum tubes. A vacuum tube is a glass part that works as an electronic switch, and it was the main part of early computers.</p>
      <p class="cp-lead">Eckert and Mauchly also started the first computer company. It was first called the Electronic Controls Company and was later renamed the Eckert-Mauchly Computer Corporation.</p>
      <p class="cp-lead">This company sold a series of mainframe, electronic, digital, stored-program computers under the name UNIVAC.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/8.png" alt="A simple flow: ENIAC (1943, 18000 vacuum tubes) - Electronic Controls Company - Eckert-Mau" data-caption="From ENIAC to the company that sold the first commercial computer, UNIVAC." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>ENIAC makers</td><td>J. Presper Eckert and John Mauchly</td></tr><tr><td>Place</td><td>University of Pennsylvania</td></tr><tr><td>Construction began</td><td>1943</td></tr><tr><td>Main part</td><td>About 18000 vacuum tubes</td></tr><tr><td>Whirlwind</td><td>Massachusetts Institute of Technology, 8 March 1955, first computer with random access memory</td></tr></tbody></table>
      <p class="cp-lead">Random access memory is the part where a computer keeps the data it is using right now. The Whirlwind machine of the Massachusetts Institute of Technology was the first computer to have it.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/9.png" alt="Whirlwind computer MIT 1950s photo" data-caption="The Whirlwind computer, the first machine with random access memory." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">ENIAC used vacuum tubes, not transistors. Do not confuse it with a later generation machine.</div>
      <div class="cp-note exam">Remember three firsts: ENIAC is the first electronic digital computer, UNIVAC is the first commercial one, and Whirlwind is the first with random access memory.</div>
    `
  },
  12: {
    questext: "About how many vacuum tubes did the ENIAC use?",
    options: ["8000", "18000", "28000", "1800"],
    correct: "2",
    exptext: "The ENIAC used about 18000 vacuum tubes. Remember: 18000 tubes for 1943, both start with one and eight in a row. 1800 is wrong because it is far too small for such a huge machine."
  },
  13: {
    questext: "At which university did Eckert and Mauchly build the ENIAC?",
    options: ["Massachusetts Institute of Technology", "University of Cambridge", "Harvard University", "University of Pennsylvania"],
    correct: "4",
    exptext: "The ENIAC was built at the University of Pennsylvania. Remember: Pennsylvania and ENIAC are both tied to Eckert and Mauchly. The Massachusetts Institute of Technology is tempting because it built the Whirlwind, not the ENIAC."
  },
  14: {
    questext: "Consider the following statements:\n1. The Whirlwind machine, introduced by the Massachusetts Institute of Technology in 1955, was the first computer with random access memory.\n2. The Eckert-Mauchly Computer Corporation released a series of computers under the name Whirlwind.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "Only statement 1 is correct. The company of Eckert and Mauchly released computers under the name UNIVAC, not Whirlwind. Remember: Whirlwind belongs to the Massachusetts Institute of Technology and UNIVAC belongs to Eckert and Mauchly."
  },
  15: {
    type: "concept", icon: "🌐", accent: "#0ea5e9", pauseTimer: true,
    title: "Firsts of the Internet Age",
    html: `
      <p class="cp-lead">After computers became common, people joined them into networks. <u>Each of these firsts is a favourite for one-mark questions.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/10.png" alt="ARPANET network map 1970s photo" data-caption="A map of the early ARPANET, the first network to use the set of rules called TCP/IP." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Advanced Research Projects Agency Network (ARPANET) was built by the United States Department of Defence. It was an early packet switching network, and the first to use the rules called Transmission Control Protocol and Internet Protocol (TCP/IP).</p>
      <p class="cp-lead">Packet switching means that data is cut into small pieces, and each piece travels on its own way to the end. ARPANET adopted TCP/IP in 1983, and this is when the modern internet began to form.</p>
      <table><thead><tr><th>Firsts</th><th>Name</th><th>Maker</th></tr></thead><tbody><tr><td>Early packet switching network</td><td>ARPANET</td><td>United States Department of Defence</td></tr><tr><td>First web browser</td><td>WorldWideWeb, later renamed Nexus</td><td>Tim Berners-Lee</td></tr><tr><td>First popular browser with a graphical interface</td><td>Erwise</td><td>A group of students in Finland</td></tr><tr><td>First social networking site</td><td>SixDegrees</td><td>Not applicable</td></tr><tr><td>First commercial modem of AT and T</td><td>Dataphone</td><td>AT and T</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/11.png" alt="Four icons in a row with labels: ARPANET (network), WorldWideWeb or Nexus (browser), SixDe" data-caption="Four internet firsts side by side: a network, a browser, a social site and a modem." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Tim Berners-Lee made the first web browser. It was called WorldWideWeb and was later renamed Nexus, so that it would not be mixed up with the World Wide Web itself.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/12.png" alt="Tim Berners-Lee first web browser NeXT computer photo" data-caption="The NeXT computer on which Tim Berners-Lee built the first web browser." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Nexus and WorldWideWeb are the same browser with two names. Erwise is a different browser, known for being the first one with a graphical user interface.</div>
      <div class="cp-note exam">SixDegrees is the first social networking site, and ARPANET is the network that started the internet.</div>
    `
  },
  16: {
    questext: "The first web browser, WorldWideWeb, was later renamed as which of the following?",
    options: ["Erwise", "Nexus", "Safari", "Firefox"],
    correct: "2",
    exptext: "The first web browser, WorldWideWeb, was renamed Nexus. Remember: Nexus means the link point of the web. Erwise is tempting, but it is a separate browser known for its graphical interface."
  },
  17: {
    questext: "Which of the following is considered the first social networking site?",
    options: ["Search engine", "Email service", "SixDegrees", "Online store"],
    correct: "3",
    exptext: "SixDegrees is the first social networking site. Remember: six degrees means six steps between any two people, which is the idea of social links. A search engine is wrong because it only finds pages and does not connect people."
  },
  18: {
    questext: "Which organisation built ARPANET, the early packet switching network?",
    options: ["National Aeronautics and Space Administration", "Apple", "AT and T", "United States Department of Defence"],
    correct: "4",
    exptext: "The United States Department of Defence built ARPANET. Remember: ARPA stands for Advanced Research Projects Agency under defence. AT and T made the Dataphone modem, so it is the tempting wrong answer."
  },
  19: {
    type: "concept", icon: "💡", accent: "#2dd4bf", pauseTimer: true,
    title: "First and Second Generation of Computers",
    html: `
      <p class="cp-lead">Computers are grouped into five generations. <u>A generation changes when the main electronic part inside the computer changes.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/13.png" alt="Two panels side by side: left panel labelled First generation with a vacuum tube, right pa" data-caption="The vacuum tube of the first generation was replaced by the smaller transistor of the second generation." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The first generation ran from 1940 to 1956. It used vacuum tubes, which were large, hot and often burnt out.</p>
      <p class="cp-lead">These machines were programmed in machine language, which is made only of zeros and ones. Examples are UNIVAC and EDVAC.</p>
      <p class="cp-lead">The second generation ran from 1956 to 1963. A transistor is a tiny solid switch, and it replaced the vacuum tube, so computers became smaller and cooler.</p>
      <p class="cp-lead">In this age, people began to use high-level languages such as FORTRAN, COBOL and ALGOL. Magnetic cores served as primary memory, and magnetic tapes and disks served as secondary storage.</p>
      <table><thead><tr><th>Point</th><th>First generation</th><th>Second generation</th></tr></thead><tbody><tr><td>Period</td><td>1940 to 1956</td><td>1956 to 1963</td></tr><tr><td>Main part</td><td>Vacuum tube</td><td>Transistor</td></tr><tr><td>Language</td><td>Machine language</td><td>High-level languages</td></tr><tr><td>Examples</td><td>UNIVAC, EDVAC</td><td>IBM 1401, IBM 7094, CDC 3600</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/14.png" alt="IBM 7094 mainframe second generation transistor computer photo" data-caption="An IBM 7094 mainframe, a computer of the transistor age." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not say that the first generation used assembly language. It used machine language, and assembly language came in the second generation.</div>
      <div class="cp-note exam">Remember the order of parts: Vacuum tube first, Transistor second.</div>
      <div class="cp-mnemonic">V for Vacuum is one, T for Transistor is two.</div>
    `
  },
  20: {
    questext: "Which electronic part was used in the second generation of computers?",
    options: ["Integrated circuit", "Vacuum tube", "Transistor", "Very large scale integration"],
    correct: "3",
    exptext: "The second generation used transistors. Remember: Transistor is the second step after the vacuum tube. Vacuum tubes are wrong because they belong to the first generation."
  },
  21: {
    questext: "Which part was used in first generation computers?",
    options: ["Vacuum tube", "Transistor", "Integrated circuit", "Microprocessor"],
    correct: "1",
    exptext: "The first generation used vacuum tubes, which were large and gave off a lot of heat. Remember: V for Vacuum and V for very first. A transistor is wrong because it started the second generation."
  },
  22: {
    questext: "The second generation of computers belongs to which period?",
    options: ["1940 to 1956", "1964 to 1971", "1971 to the present", "1956 to 1963"],
    correct: "4",
    exptext: "The second generation ran from 1956 to 1963. Remember: it starts exactly where the first generation ends. 1964 to 1971 is wrong because that is the third generation."
  },
  23: {
    type: "concept", icon: "🔬", accent: "#ef4444", pauseTimer: true,
    title: "Third, Fourth and Fifth Generation of Computers",
    html: `
      <p class="cp-lead">From the third generation onward, many parts were packed onto a single small piece of silicon. <u>The smaller the part, the faster and cheaper the computer.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/15.png" alt="A three-step ladder: Third generation - integrated circuit, Fourth generation - microproce" data-caption="Three steps: integrated circuit, microprocessor and artificial intelligence." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The third generation ran from 1964 to 1971 and used integrated circuits, also called chips. An integrated circuit puts many transistors on one small chip. The IBM 360 series is an example, and multiprogramming started in this generation.</p>
      <p class="cp-lead">The fourth generation began in 1971 and is still running. It uses the microprocessor, built with very large scale integration, which puts a whole processor on one chip. Pentium computers belong here.</p>
      <p class="cp-lead">The fifth generation is the present and the future. It uses ultra large scale integration, and its goal is artificial intelligence and robotics.</p>
      <table><thead><tr><th>Generation</th><th>Period</th><th>Main part</th></tr></thead><tbody><tr><td>Third</td><td>1964 to 1971</td><td>Integrated circuit</td></tr><tr><td>Fourth</td><td>1971 to the present</td><td>Microprocessor (very large scale integration)</td></tr><tr><td>Fifth</td><td>Present and beyond</td><td>Ultra large scale integration, artificial intelligence</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_History_and_Generations/16.png" alt="integrated circuit chip close up photo" data-caption="An integrated circuit chip, the main part of third generation computers." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The Intel 4004 microprocessor appeared in 1971, which is the year the fourth generation begins. Do not place it in the third generation.</div>
      <div class="cp-note exam">Artificial intelligence and robotics are linked with the fifth generation.</div>
      <div class="cp-mnemonic">Think I, M, A: Integrated circuit, Microprocessor, Artificial intelligence for generations three, four and five.</div>
    `
  },
  24: {
    questext: "Which part was used in the third generation of computers?",
    options: ["Transistor", "Integrated circuit", "Vacuum tube", "Microprocessor"],
    correct: "2",
    exptext: "The third generation used integrated circuits, which pack many transistors on one chip. Remember: I for Integrated, and I is the third step in I, M, A. Microprocessors belong to the fourth generation."
  },
  25: {
    questext: "Artificial intelligence is mainly associated with which generation of computers?",
    options: ["First", "Second", "Fifth", "Fourth"],
    correct: "3",
    exptext: "Artificial intelligence and robotics are the goals of the fifth generation. Remember: A is the last letter in I, M, A, and fifth is the last generation. The fourth generation is tempting but it is about microprocessors."
  },
  26: {
    questext: "In which generation did multiprogramming begin?",
    options: ["Third", "First", "Fourth", "Fifth"],
    correct: "1",
    exptext: "Multiprogramming began in the third generation, along with integrated circuits. Remember: three means many programs at one time. The fourth generation is tempting, but it is known for microprocessors."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a vintage vacuum tube, a modern microprocessor chip and a thin gold-lined timeline arrow between them" },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Charles Babbage portrait photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/1.png. a clear portrait of the man, not a drawing",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Difference Engine Charles Babbage museum photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/2.png. the model of the Difference Engine",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/3.png": { t: "fig", about: "A simple horizontal timeline with two boxes: 1822 Difference Engine (calculator) and 1834 Analytical Engine (general-purpose), both under the name Charles Babbage." },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Konrad Zuse Z1 computer replica photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/4.png. a replica of the Z1 in a museum",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/5.png": { t: "fig", about: "A table-style picture with seven rows linking a machine name to its maker: Z1 - Konrad Zuse, ENIAC - Mauchly and Eckert, UNIVAC - commercial use, Intel 4004 - microprocessor, LISA - graphical interface." },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Intel 4004 microprocessor chip photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/6.png. the ceramic chip with gold pins",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"ENIAC computer University of Pennsylvania photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/7.png. the large room-sized machine with operators",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/8.png": { t: "fig", about: "A simple flow: ENIAC (1943, 18000 vacuum tubes) -> Electronic Controls Company -> Eckert-Mauchly Computer Corporation -> UNIVAC." },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Whirlwind computer MIT 1950s photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/9.png. the Whirlwind machine with its control panel",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"ARPANET network map 1970s photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/10.png. a map of the early network nodes",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/11.png": { t: "fig", about: "Four icons in a row with labels: ARPANET (network), WorldWideWeb or Nexus (browser), SixDegrees (social site), Dataphone (modem)." },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tim Berners-Lee first web browser NeXT computer photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/12.png. the NeXT computer used as the first web server",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/13.png": { t: "fig", about: "Two panels side by side: left panel labelled First generation with a vacuum tube, right panel labelled Second generation with a transistor, with an arrow showing smaller size." },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"IBM 7094 mainframe second generation transistor computer photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/14.png. the large cabinets of an early transistor computer",
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/15.png": { t: "fig", about: "A three-step ladder: Third generation - integrated circuit, Fourth generation - microprocessor, Fifth generation - artificial intelligence, with years 1964, 1971 and present." },
  "images/Computer_Awareness/Computer/Computer_History_and_Generations/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"integrated circuit chip close up photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_History_and_Generations/16.png. a silicon chip under light"
});

/* CHANGE LOG
   - EDSAC is credited to the team of Maurice Wilkes at the University of Cambridge (the stored-program idea is linked with John von Neumann through the EDVAC design); the earlier text credited EDSAC to von Neumann.
   - MARK-1 was removed because it was wrongly credited to Konrad Zuse (it was built by Howard Aiken).
   - First generation programming is stated as machine language; assembly language belongs to the second generation.
   - ENIAC is called the first general-purpose programmable electronic digital computer.
*/
