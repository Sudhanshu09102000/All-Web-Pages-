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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Computer_Networks · 7 concept pages (+ overview) · 27 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🌐", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Computer Networks",
    thumb: {
      image: "images/Computer_Awareness/Computer/Computer_Networks/thumbnail.png",
      banner: "COMPUTER AWARENESS 2026",
      line1: "COMPUTER NETWORKS",
      line2: "OSI • TOPOLOGY",
      line3: "DEVICES • IP",
      badge: "FULL CLASS",
      ribbon: "DEVICES • LAYERS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Computer Networks Full Class | OSI Model Topology Devices | Computer",
      altTitles: ["OSI Model and Network Devices Made Easy | Computer Awareness", "Network Topology and IP Address Tricks | Computer Networks"],
      description: "Computer Networks is a high scoring topic in Computer Awareness. In this class you learn each network type, device, layer and topology in simple words, with questions in exam style.\n\n📌 IN THIS CLASS\n✅ LAN, MAN, WAN, PAN, CAN, SAN and VPN\n✅ Modem, hub, switch, repeater, bridge, router, gateway\n✅ IPv4, IPv6 and address classes\n✅ Simplex, half duplex and full duplex\n✅ OSI model layers and protocols\n✅ Network topologies and cloud computing\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#ComputerNetworks #OSIModel #SSCCGL",
      tags: ["computer network", "computer networks", "osi model", "network topology", "network devices", "types of network", "lan man wan", "ip address", "ipv4 and ipv6", "computer awareness", "computer for ssc cgl", "ssc cgl computer", "router switch hub", "cloud computing", "computer knowledge", "computer mcq", "networking questions", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "concept class", "Computer Networks Computer MCQ"],
      hashtags: ["ComputerNetworks", "OSIModel", "SSCCGL"],
      thumbText: "COMPUTER NETWORKS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🌐 New class is live: Computer Networks with OSI model, devices and topologies. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Computer Awareness — Full Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on Computer Networks</u>. We learn how computers are connected, which device does which job, and how data travels from one computer to another. Every topic here comes back again and again in computer awareness questions.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>7</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>27</b><span>Questions</span></div>
        <div class="cp-stat"><b>~41 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Types of Networks</b><br>Local, metropolitan, wide, personal, campus and storage networks, and the private network that runs over the Internet.</li>
        <li><b>Networking Devices</b><br>What a modem, hub, switch, repeater, bridge, router and gateway do, and the layer each one works at.</li>
        <li><b>IP Addresses</b><br>The difference between version 4 and version 6 addresses, the address classes, and the ways data is sent to one or many receivers.</li>
        <li><b>Data Communication</b><br>One-way and two-way communication, and the common lines used to carry data.</li>
        <li><b>OSI Model and Protocols</b><br>The seven layers, the data unit of each layer, and the important protocols.</li>
        <li><b>Network Topologies</b><br>The shapes in which computers are connected: bus, star, ring, mesh, tree and hybrid.</li>
        <li><b>Cloud Computing</b><br>Public, private and hybrid clouds, and the free storage given by popular services.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> questions on network devices, layers, topologies and address types appear in almost every computer awareness paper, and most of them are direct, so this chapter gives quick and sure marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🌍", accent: "#22c55e", pauseTimer: true,
    title: "Types of Networks",
    html: `
      <p class="cp-lead">A <b>computer network</b> is a group of computers and devices connected together so that they can share data and resources. Networks are named by <u>how much area they cover</u>.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/1.png" alt="Six nested or side-by-side circles of growing size labelled PAN (one person), LAN (one bui" data-caption="Networks are named by their size, from a personal network up to a worldwide network." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Network</th><th>Area covered</th><th>Key point</th></tr></thead><tbody><tr><td>Local Area Network (LAN)</td><td>One room or one building</td><td>High speed and low cost, for example Ethernet</td></tr><tr><td>Metropolitan Area Network (MAN)</td><td>Several buildings in one city or town</td><td>Larger than a LAN</td></tr><tr><td>Wide Area Network (WAN)</td><td>A state, a country or the whole world</td><td>Connects several LANs, and the Internet is the biggest one</td></tr><tr><td>Personal Area Network (PAN)</td><td>Around one person</td><td>Links phones, tablets and computers close together</td></tr><tr><td>Campus Area Network (CAN)</td><td>A university or company campus</td><td>Joins several LANs in a limited area</td></tr><tr><td>Storage Area Network (SAN)</td><td>A data centre</td><td>Gives block-level access to storage</td></tr><tr><td>Virtual Private Network (VPN)</td><td>Over a public network</td><td>Acts like a private link across the Internet</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/2.png" alt="local area network office computers ethernet cables photo" data-caption="An office where many computers share one local area network." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A virtual private network sends your data through a safe tunnel over the public Internet. It lets you work as if your computer were directly joined to your private network.</p>
      <div class="cp-note trap">A Local Area Network is not defined by the number of computers, but by the small area. A single building is a Local Area Network even if it has hundreds of computers.</div>
      <div class="cp-mnemonic">Small to big: Person, Local, Campus, Metropolitan, Wide.</div>
      <div class="cp-note exam">Examiners often ask which network is used inside one building, or which network the Internet is an example of.</div>
    `
  },
  3: {
    questext: "A network that typically connects personal computers within a single building is called a:",
    options: ["WAN", "MAN", "LAN", "SAN"],
    correct: "3",
    exptext: "✅ It is a Local Area Network. It covers a small area such as a room or a building. 📌 Local means near. ❌ A Wide Area Network covers a state, a country or the world."
  },
  4: {
    questext: "The Internet is an example of which type of network?",
    options: ["LAN", "MAN", "PAN", "WAN"],
    correct: "4",
    exptext: "✅ The Internet is a worldwide public Wide Area Network. It joins many smaller networks across countries. 📌 Wide means very large area. ❌ A Local Area Network covers only a building."
  },
  5: {
    questext: "Which network extends a private network across a public network such as the Internet?",
    options: ["VPN", "SAN", "CAN", "PAN"],
    correct: "1",
    exptext: "✅ A Virtual Private Network does this. It lets users send and receive data as if their devices were directly joined to the private network. 📌 Private is in the name. ❌ A Storage Area Network is used to reach storage."
  },
  6: {
    questext: "Consider the following statements about types of networks:\n1. A Personal Area Network connects devices that are close to one person.\n2. A Local Area Network usually spreads across many countries.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Personal means around one person. ❌ Statement 2 is wrong because a Local Area Network covers only a room or a building."
  },
  7: {
    type: "concept", icon: "🔌", accent: "#f59e0b", pauseTimer: true,
    title: "Networking Devices",
    html: `
      <p class="cp-lead">Each networking device has its own job. <u>Know the job, and also the layer</u> at which the device works.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/3.png" alt="network switch router hub rack ethernet photo" data-caption="A network switch and router in a rack, joined by many cables." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Device</th><th>Works at</th><th>Job</th></tr></thead><tbody><tr><td>Modem</td><td>Not a layer device</td><td>Modulator-Demodulator: joins computers over telephone lines</td></tr><tr><td>Hub</td><td>Physical layer</td><td>Joins many computers and broadcasts every packet to all ports, with no filtering</td></tr><tr><td>Repeater</td><td>Physical layer</td><td>Strengthens a weak signal so it can travel farther</td></tr><tr><td>Bridge</td><td>Data link layer</td><td>Joins two local networks of the same standard, using physical addresses</td></tr><tr><td>Switch</td><td>Data link layer</td><td>Sends packets only to the right port, which reduces traffic</td></tr><tr><td>Router</td><td>Network layer</td><td>Joins different networks and chooses the best path for packets</td></tr><tr><td>Gateway</td><td>Higher layers</td><td>Joins two networks that use different protocols</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/4.png" alt="A vertical ladder of layers from bottom to top: Physical layer with hub and repeater, Data" data-caption="Hub and repeater work at the lowest layer, bridge and switch above them, then the router." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A hub is like a loudspeaker: it repeats everything to every computer. A switch is like a postman: it delivers each packet only to the computer that should get it. A simple hub is also called a concentrator.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/5.png" alt="Side-by-side comparison: left a hub sending one message to four computers marked all, righ" data-caption="A hub sends data to every port, while a switch sends it only to the right port." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A bridge reads physical addresses, so it works at the data link layer, not at the network layer. The router is the device that works with network addresses.</div>
      <div class="cp-mnemonic">Hub and Repeater are at the bottom; Bridge and Switch are in the middle; Router is on top.</div>
    `
  },
  8: {
    questext: "Which network device is also called a concentrator?",
    options: ["Switch", "Router", "Hub", "Repeater"],
    correct: "3",
    exptext: "✅ A simple hub is called a concentrator, because it joins many computers at one point. 📌 Think of one point where all cables concentrate. ❌ A switch also joins computers but filters the data."
  },
  9: {
    questext: "A bridge works at which layer of the Open Systems Interconnection model?",
    options: ["Network layer", "Data link layer", "Physical layer", "Transport layer"],
    correct: "2",
    exptext: "✅ A bridge works at the data link layer. It uses physical addresses to decide where to send data. 📌 Bridge and switch share the data link layer. ❌ The router works at the network layer."
  },
  10: {
    questext: "Which device is used to direct and dispatch data packets between different networks?",
    options: ["Bridge", "Hub", "Gateway", "Router"],
    correct: "4",
    exptext: "✅ A router does this. It reads each packet and chooses the best path to its destination. 📌 Router means route. ❌ A hub does not choose paths. It only repeats data to all ports."
  },
  11: {
    questext: "Which device enables data transfer between two networks that use different protocols?",
    options: ["Gateway", "Repeater", "Hub", "Bridge"],
    correct: "1",
    exptext: "✅ A gateway connects two networks that use different protocols. 📌 A gateway is a gate between two different worlds. ❌ A bridge joins networks of the same standard, and a repeater only strengthens a signal."
  },
  12: {
    questext: "What does the word modem stand for?",
    options: ["Modern Data Multiplexer", "Modulator Demodulator", "Mode Demodulator", "Multiple Data Modulator"],
    correct: "2",
    exptext: "✅ Modem stands for Modulator Demodulator. It changes digital data into signals for the telephone line and back again. 📌 Mo plus Dem. ❌ The other options are not real full forms."
  },
  13: {
    type: "concept", icon: "🔢", accent: "#ef4444", pauseTimer: true,
    title: "IP Addresses",
    html: `
      <p class="cp-lead">An <b>Internet Protocol address</b>, or IP address, is a numerical label given to every device on a network. <u>It identifies the device</u>, just like a house address identifies a house.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/6.png" alt="Two address cards side by side: IPv4 as four numbers separated by dots, 32 bits; IPv6 as e" data-caption="Version 4 uses 32 bits written as numbers; version 6 uses 128 bits written in hexadecimal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Version</th><th>Size</th><th>Written as</th></tr></thead><tbody><tr><td>IPv4</td><td>32 bits</td><td>Four decimal numbers, for example 192.168.1.1</td></tr><tr><td>IPv6</td><td>128 bits</td><td>Hexadecimal groups separated by colons</td></tr></tbody></table>
      <p class="cp-lead">An IPv4 address has five classes. Only Class A, Class B and Class C are commonly used. Class D is kept for multicast groups, and Class E is kept for future use and research.</p>
      <table><thead><tr><th>Class</th><th>Default subnet mask</th><th>Use</th></tr></thead><tbody><tr><td>Class A</td><td>255.0.0.0</td><td>Very large networks</td></tr><tr><td>Class B</td><td>255.255.0.0</td><td>Medium networks</td></tr><tr><td>Class C</td><td>255.255.255.0</td><td>Small networks</td></tr><tr><td>Class D</td><td>Not applicable</td><td>Multicast groups</td></tr><tr><td>Class E</td><td>Not applicable</td><td>Research and future use</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/7.png" alt="Four small diagrams of one sender and receivers: unicast to one receiver, multicast to a s" data-caption="The same message can go to one receiver, a group, the nearest receiver or all receivers." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>Where the packet goes</th></tr></thead><tbody><tr><td>Unicast</td><td>One interface</td></tr><tr><td>Multicast</td><td>Many chosen interfaces</td></tr><tr><td>Anycast</td><td>The nearest of several interfaces</td></tr><tr><td>Broadcast</td><td>All hosts on the network, used in IPv4 only</td></tr></tbody></table>
      <div class="cp-note trap">IPv6 does not use broadcast. It uses unicast, multicast and anycast addresses.</div>
      <div class="cp-mnemonic">Version 4 has 32 bits and version 6 has 128 bits, which is four times more.</div>
    `
  },
  14: {
    questext: "How many bits does an IPv4 address have?",
    options: ["64", "128", "32", "16"],
    correct: "3",
    exptext: "✅ An IPv4 address has 32 bits. 📌 IPv6 is four times larger at 128 bits. ❌ The size 128 bits belongs to IPv6."
  },
  15: {
    questext: "Which of the following is the default subnet mask of a Class B address?",
    options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "251.254.25.5"],
    correct: "2",
    exptext: "✅ The Class B mask is 255.255.0.0, because two of the four parts are fixed. 📌 Class A has one 255, Class B has two, Class C has three. ❌ The mask 255.255.255.0 belongs to Class C."
  },
  16: {
    questext: "From where to where is a multicast message sent?",
    options: ["One source to one destination", "Multiple sources to one destination", "Multiple sources to multiple destinations", "One source to multiple destinations"],
    correct: "4",
    exptext: "✅ A multicast message goes from one source to a group of chosen destinations. 📌 Multi means many receivers. ❌ One source to one destination is unicast."
  },
  17: {
    type: "concept", icon: "📡", accent: "#8b5cf6", pauseTimer: true,
    title: "Data Communication",
    html: `
      <p class="cp-lead"><b>Data communication</b> is the sending of digital data from one device to another through a path called a <u>communication channel</u>. The channel can be a physical wire or an unguided medium such as laser or microwave.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/8.png" alt="Three direction diagrams: simplex with one arrow from a radio tower to a radio, half duple" data-caption="Data can travel one way only, in turns, or both ways at the same time." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Mode</th><th>Direction</th><th>Example</th></tr></thead><tbody><tr><td>Simplex</td><td>One way only</td><td>Radio and television broadcasting</td></tr><tr><td>Half duplex</td><td>Both ways, but one side at a time</td><td>Walkie-talkie</td></tr><tr><td>Full duplex</td><td>Both ways at the same time</td><td>Telephone conversation</td></tr></tbody></table>
      <p class="cp-lead">In a broadcast network, a single communication channel is shared by all the machines on the network. A short message sent by one machine is received by all the others.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/9.png" alt="twisted pair ethernet cable close up photo" data-caption="Colourful twisted pair wires, widely used in telephone and computer networks." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note tip">Twisted pair wire is common in telephone networks and short-distance data links. Digital Subscriber Line (DSL) sends digital data over the wires of a local telephone network. Integrated Services Digital Network (ISDN) is a digital telephone network that carries voice and data.</div>
      <div class="cp-note trap">Do not mix up half duplex and full duplex. In a walkie-talkie, you must wait for the other person to finish. In a telephone call, both people can talk together.</div>
      <div class="cp-mnemonic">Simplex is Single way, half is Alternate, full is Both together.</div>
    `
  },
  18: {
    questext: "A walkie-talkie works in which communication mode?",
    options: ["Full duplex", "Simplex", "Half duplex", "Multiplex"],
    correct: "3",
    exptext: "✅ A walkie-talkie is half duplex. Both sides can send, but only one side at a time. 📌 You say over before the other side replies. ❌ A telephone is full duplex, because both can talk together."
  },
  19: {
    questext: "A telephone conversation is an example of which communication mode?",
    options: ["Full duplex", "Half duplex", "Simplex", "Multiplex"],
    correct: "1",
    exptext: "✅ A telephone call is full duplex, because both people can talk and listen at the same time. 📌 Full means both ways together. ❌ Simplex is one way only, like radio."
  },
  20: {
    questext: "What is the full form of ISDN?",
    options: ["Integrated Security Digital Network", "Integrated Services Data Network", "Integrated Services Digital Network", "Internet Services Digital Network"],
    correct: "3",
    exptext: "✅ ISDN stands for Integrated Services Digital Network. 📌 Services is the second word, and digital is the third. ❌ Integrated Security Digital Network changes the word services into security."
  },
  21: {
    questext: "In which type of network is one communication channel shared by all the machines?",
    options: ["Unicast network", "Broadcast network", "Multicast network", "Unicast-only network"],
    correct: "2",
    exptext: "✅ It is a broadcast network. A packet sent by one machine is received by all the others. 📌 Broadcast means to all. ❌ A multicast network sends only to a chosen group."
  },
  22: {
    type: "concept", icon: "🧱", accent: "#14b8a6", pauseTimer: true,
    title: "OSI Model and Protocols",
    html: `
      <p class="cp-lead">The <b>Open Systems Interconnection (OSI) model</b> splits network communication into <u>seven layers</u>. It was created by the International Organization for Standardization. Each layer does one job and passes data to the next layer.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/10.png" alt="A tall stack of seven coloured layers from top to bottom: 7 Application, 6 Presentation, 5" data-caption="The seven layers of the Open Systems Interconnection model, from application at the top to physical at the bottom." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Layer</th><th>Name</th><th>Data unit</th><th>Job</th></tr></thead><tbody><tr><td>7</td><td>Application</td><td>Data</td><td>Gives network services to the user's programs</td></tr><tr><td>6</td><td>Presentation</td><td>Data</td><td>Data format and encryption</td></tr><tr><td>5</td><td>Session</td><td>Data</td><td>Starts and ends communication between hosts</td></tr><tr><td>4</td><td>Transport</td><td>Segments</td><td>Reliable end-to-end delivery</td></tr><tr><td>3</td><td>Network</td><td>Packets</td><td>Chooses the path and uses IP addresses</td></tr><tr><td>2</td><td>Data Link</td><td>Frames</td><td>Uses physical addresses</td></tr><tr><td>1</td><td>Physical</td><td>Bits</td><td>Cables, signals and binary transmission</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/11.png" alt="A memory picture: seven stepping stones labelled All, People, Seem, To, Need, Data, Proces" data-caption="The first letters of a simple sentence help recall the layers from application to physical." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Internet itself runs on the <b>TCP/IP model</b>, which has <u>four layers</u>. TCP and UDP work at the transport layer, and they give host-to-host communication services to applications.</p>
      <table><thead><tr><th>Protocol or standard</th><th>Meaning</th><th>Remember</th></tr></thead><tbody><tr><td>TCP/IP</td><td>Transmission Control Protocol and Internet Protocol</td><td>Standard protocol suite of the Internet</td></tr><tr><td>HTTP</td><td>Hypertext Transfer Protocol</td><td>Foundation of data communication for the Web</td></tr><tr><td>ICMP</td><td>Internet Control Message Protocol</td><td>Handles error and control messages</td></tr><tr><td>SNMP</td><td>Simple Network Management Protocol</td><td>Collects information from and configures network devices</td></tr><tr><td>IEEE 802.11</td><td>Wireless local area network standard</td><td>The standard used for Wi-Fi</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/12.png" alt="Two stacks side by side: the seven-layer OSI stack and the four-layer TCP/IP stack with th" data-caption="The four-layer TCP/IP model compared with the seven-layer Open Systems Interconnection model." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A repeater works at the physical layer, not the network layer. Also, do not mix up the data unit names: packets belong to the network layer and frames belong to the data link layer.</div>
      <div class="cp-mnemonic">All People Seem To Need Data Processing, from layer 7 down to layer 1.</div>
    `
  },
  23: {
    questext: "Transmission Control Protocol and User Datagram Protocol are categorised under which layer of the Open Systems Interconnection model?",
    options: ["Data link", "Application", "Network", "Transport"],
    correct: "4",
    exptext: "✅ They belong to the transport layer, which gives host-to-host communication services. 📌 Transport means delivering from one host to another. ❌ The network layer handles IP addresses and paths."
  },
  24: {
    questext: "Repeaters function at which layer?",
    options: ["Network layer", "Physical layer", "Data link layer", "Session layer"],
    correct: "2",
    exptext: "✅ A repeater works at the physical layer, because it only strengthens signals. 📌 Hub and repeater are both physical layer devices. ❌ The data link layer is used by bridges and switches."
  },
  25: {
    questext: "How many layers are there in the TCP/IP model?",
    options: ["7", "5", "4", "3"],
    correct: "3",
    exptext: "✅ The TCP/IP model has 4 layers. 📌 The Open Systems Interconnection model has 7, and the TCP/IP model is the shorter one with 4. ❌ Seven is the count for the Open Systems Interconnection model."
  },
  26: {
    questext: "Which Institute of Electrical and Electronics Engineers standard defines the specification for a wireless local area network?",
    options: ["IEEE 802.11", "IEEE 802.3", "IEEE 802.5", "IEEE 802.4"],
    correct: "1",
    exptext: "✅ The standard is IEEE 802.11, which is used for Wi-Fi. 📌 Eight oh two dot eleven is for wireless. ❌ The standard IEEE 802.3 is for wired Ethernet."
  },
  27: {
    questext: "What does SNMP stand for?",
    options: ["Simple Network Mail Protocol", "Single Network Message Protocol", "Simple Network Management Protocol", "Single Network Mail Protocol"],
    correct: "3",
    exptext: "✅ SNMP stands for Simple Network Management Protocol. It collects information from servers, printers, hubs, switches and routers. 📌 M stands for management. ❌ The word mail does not belong in it."
  },
  28: {
    type: "concept", icon: "🕸️", accent: "#ec4899", pauseTimer: true,
    title: "Network Topologies",
    html: `
      <p class="cp-lead"><b>Network topology</b> is the arrangement of the links and nodes of a network. A <u>physical topology</u> shows where devices and cables are placed. A <u>logical topology</u> shows how data flows, whatever the physical layout is.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/13.png" alt="Six small network diagrams in a grid labelled bus, star, ring, mesh, tree, hybrid, with co" data-caption="The six common network shapes, drawn with computers as dots and cables as lines." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topology</th><th>How computers are joined</th><th>Key point</th></tr></thead><tbody><tr><td>Bus</td><td>All devices on one single cable</td><td>Cheap, but one cable fault affects the network</td></tr><tr><td>Star</td><td>All devices joined to one central hub or switch</td><td>Easy to manage, and the centre is the weak point</td></tr><tr><td>Ring</td><td>Each device joined to two neighbours, and the last joins the first</td><td>Exactly two neighbours for each device</td></tr><tr><td>Mesh</td><td>Every device joined to every other device</td><td>Most reliable, but needs many links</td></tr><tr><td>Tree</td><td>A root node with others below it</td><td>Also called hierarchical topology</td></tr><tr><td>Hybrid</td><td>A mix of two or more topologies</td><td>Does not look like any one standard shape</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/14.png" alt="Two panels: a star network where the central hub is crossed out and all computers lose con" data-caption="In a mesh a broken link can be bypassed, but in a star a failed hub stops everything." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not say that the star topology is the most reliable. Mesh is the most reliable because every device has many paths, and the network does not go down if one node fails.</div>
      <div class="cp-mnemonic">Mesh is Most reliable, Star has a Single centre.</div>
    `
  },
  29: {
    questext: "Which of the following topologies has the highest reliability?",
    options: ["Star topology", "Bus topology", "Ring topology", "Mesh topology"],
    correct: "4",
    exptext: "✅ Mesh topology is the most reliable. Each computer has a separate link to the others, so the network works even if one node fails. 📌 Mesh means many paths. ❌ A star network fails if its central hub fails."
  },
  30: {
    questext: "Which of the following topologies has a central controller or hub?",
    options: ["Mesh", "Star", "Ring", "Bus"],
    correct: "2",
    exptext: "✅ Star topology has a central node, often a hub or a switch, and all devices connect to it. 📌 A star has a centre. ❌ A bus topology uses one shared cable instead."
  },
  31: {
    questext: "Tree topology is also known as which topology?",
    options: ["Ring topology", "Hierarchical topology", "Bus topology", "Hybrid topology"],
    correct: "2",
    exptext: "✅ Tree topology is also called hierarchical topology, because it has a root node and the others form levels below it. 📌 A tree has levels. ❌ A hybrid topology mixes two or more topologies."
  },
  32: {
    questext: "Consider the following statements about topologies:\n1. In a ring topology, each device has exactly two neighbours.\n2. In a star topology, the failure of the central hub does not affect the network.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 In a ring, the last device connects back to the first. ❌ Statement 2 is wrong because all devices depend on the central hub in a star."
  },
  33: {
    type: "concept", icon: "☁️", accent: "#3b82f6", pauseTimer: true,
    title: "Cloud Computing",
    html: `
      <p class="cp-lead"><b>Cloud computing</b> is Internet-based computing that gives shared computer resources and data to computers and other devices <u>on demand</u>. You use the power of distant computers instead of buying your own.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/15.png" alt="A central cloud icon with arrows to a laptop, a phone and a tablet, labelled storage, soft" data-caption="Cloud computing gives storage, software and processing to many devices through the Internet." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>Who uses it</th><th>Key point</th></tr></thead><tbody><tr><td>Public cloud</td><td>Anyone, over a public network</td><td>Owned and run by companies, with affordable and quick access to resources</td></tr><tr><td>Private cloud</td><td>One single organisation</td><td>Managed inside or by a third party, and hosted inside or outside</td></tr><tr><td>Hybrid cloud</td><td>Mix of both</td><td>A private cloud combined with the planned use of public cloud services</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Computer_Networks/16.png" alt="Three cloud shapes side by side: an open cloud with many users labelled public, a locked c" data-caption="The three kinds of cloud: open to all, kept for one organisation, and a mix of both." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Popular services keep your files in the cloud. Google Drive gives every user 15 gigabytes of free storage space. OneDrive is the file hosting service of Microsoft, and it gives 5 gigabytes of free storage.</p>
      <div class="cp-note tip">Public means shared by many, private means kept for one, and hybrid means private plus public.</div>
      <div class="cp-mnemonic">Public for Many, Private for One, Hybrid for Both.</div>
    `
  },
  34: {
    questext: "A cloud infrastructure operated solely for a single organisation is called a:",
    options: ["Public cloud", "Hybrid cloud", "Private cloud", "Mobile cloud"],
    correct: "3",
    exptext: "✅ It is a private cloud. It may be managed inside the organisation or by a third party. 📌 Private means for one. ❌ A public cloud is open to anyone over a public network."
  },
  35: {
    questext: "How much free storage space does Google Drive give to every user?",
    options: ["5 GB", "15 GB", "25 GB", "100 GB"],
    correct: "2",
    exptext: "✅ Google Drive gives 15 gigabytes free. 📌 Remember 15 for Google. ❌ The value 5 gigabytes is the free space of OneDrive."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Computer_Networks/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a glowing network of connected nodes, a sleek wireless router, and a thin gold globe with fine cable lines" },
  "images/Computer_Awareness/Computer/Computer_Networks/1.png": { t: "fig", about: "Six nested or side-by-side circles of growing size labelled PAN (one person), LAN (one building), CAN (campus), MAN (city), WAN (country or world), with the Internet at the largest." },
  "images/Computer_Awareness/Computer/Computer_Networks/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"local area network office computers ethernet cables photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_Networks/2.png. an office where computers are linked by cables into one local network",
  "images/Computer_Awareness/Computer/Computer_Networks/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"network switch router hub rack ethernet photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_Networks/3.png. a switch and a router mounted in a network rack",
  "images/Computer_Awareness/Computer/Computer_Networks/4.png": { t: "fig", about: "A vertical ladder of layers from bottom to top: Physical layer with hub and repeater, Data link layer with bridge and switch, Network layer with router, and a top box for gateway; each device shown as a small icon." },
  "images/Computer_Awareness/Computer/Computer_Networks/5.png": { t: "fig", about: "Side-by-side comparison: left a hub sending one message to four computers marked all, right a switch sending the message to only one computer marked one." },
  "images/Computer_Awareness/Computer/Computer_Networks/6.png": { t: "fig", about: "Two address cards side by side: IPv4 as four numbers separated by dots, 32 bits; IPv6 as eight groups of hexadecimal digits separated by colons, 128 bits." },
  "images/Computer_Awareness/Computer/Computer_Networks/7.png": { t: "fig", about: "Four small diagrams of one sender and receivers: unicast to one receiver, multicast to a selected group, anycast to the nearest of several receivers, broadcast to all receivers." },
  "images/Computer_Awareness/Computer/Computer_Networks/8.png": { t: "fig", about: "Three direction diagrams: simplex with one arrow from a radio tower to a radio, half duplex with a single arrow that switches direction between two walkie-talkies, full duplex with two arrows between two telephones." },
  "images/Computer_Awareness/Computer/Computer_Networks/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"twisted pair ethernet cable close up photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Computer_Networks/9.png. a close view of a twisted pair cable with coloured wires",
  "images/Computer_Awareness/Computer/Computer_Networks/10.png": { t: "fig", about: "A tall stack of seven coloured layers from top to bottom: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical, with arrows showing data going down at the sender." },
  "images/Computer_Awareness/Computer/Computer_Networks/11.png": { t: "fig", about: "A memory picture: seven stepping stones labelled All, People, Seem, To, Need, Data, Processing, each with its layer name beneath, from Application down to Physical." },
  "images/Computer_Awareness/Computer/Computer_Networks/12.png": { t: "fig", about: "Two stacks side by side: the seven-layer OSI stack and the four-layer TCP/IP stack with the labels Application, Transport, Internet, Network access, joined by thin lines showing which OSI layers they cover." },
  "images/Computer_Awareness/Computer/Computer_Networks/13.png": { t: "fig", about: "Six small network diagrams in a grid labelled bus, star, ring, mesh, tree, hybrid, with computers drawn as dots and links as lines." },
  "images/Computer_Awareness/Computer/Computer_Networks/14.png": { t: "fig", about: "Two panels: a star network where the central hub is crossed out and all computers lose connection, and a mesh network where one link is crossed out but traffic still flows by another path." },
  "images/Computer_Awareness/Computer/Computer_Networks/15.png": { t: "fig", about: "A central cloud icon with arrows to a laptop, a phone and a tablet, labelled storage, software and processing coming from the cloud." },
  "images/Computer_Awareness/Computer/Computer_Networks/16.png": { t: "fig", about: "Three cloud shapes side by side: an open cloud with many users labelled public, a locked cloud with one building labelled private, and two clouds joined by a link labelled hybrid." }
});

/* CHANGE LOG
   - Wrote the full form of ISDN as Integrated Services Digital Network. The source abbreviation list gives Integrated Servers Digital Network, which is wrong.
   - Described the gateway as a device that connects two networks that use different protocols and architectures, working at the higher layers, instead of saying it works in all layers.
   - Wrote PPP as Point-to-Point Protocol, as in its standard name; the source list swaps the names of P2P and PPP.
   - Added the default subnet masks of the address classes A, B and C, because a question on the Class B mask is asked in exams.
*/
