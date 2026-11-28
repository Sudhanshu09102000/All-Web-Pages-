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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Hardware_and_IO_Devices · 6 concept pages (+ overview) · 23 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🖱️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Hardware and Input Output Devices",
    thumb: {
      image: "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "COMPUTER",
      line2: "HARDWARE",
      line3: "INPUT • OUTPUT",
      badge: "FULL CLASS",
      ribbon: "FACTS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Computer Hardware & I/O Devices | SSC CGL Computer Awareness",
      altTitles: ["Input Output Devices Trick for SSC CGL", "Printers and Registers in One Class"],
      description: "Hardware and input output devices give many easy marks in Computer Awareness. In this class we learn the CPU, the control unit, the arithmetic logic unit, registers, input devices, output devices and every type of printer in a simple way.\n\n📌 IN THIS CLASS\n✅ CPU, ALU, control unit and registers\n✅ Keyboard, mouse and other input devices\n✅ OMR, MICR, OCR and bar code reader\n✅ Impact and non-impact printers\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ComputerAwareness #Hardware",
      tags: ["computer hardware", "input output devices", "CPU ALU control unit", "registers in CPU", "printers types", "impact printer", "OMR MICR OCR", "computer awareness", "SSC CGL computer", "computer tricks", "computer GK", "computer for all exams", "SSC CGL Tier 2", "computer MCQ", "keyboard mouse devices", "UPS plotter monitor", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "Hardware and IO Devices Comp"],
      hashtags: ["SSCCGL", "ComputerAwareness", "Hardware"],
      thumbText: "HARDWARE + I/O DEVICES",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🖱️ New class is live: Computer Hardware and I/O Devices. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Parts of a Computer System\n00:00 CPU, Control Unit, ALU and Registers\n00:00 Keyboard and Pointing Devices\n00:00 Data Capture Devices\n00:00 Impact Printers\n00:00 Non-Impact Printers, Plotter, Monitor and UPS",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the parts of a computer that we can touch</u>. We will learn the processor, the input devices, the output devices and the printers one by one.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>6</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>23</b><span>Questions</span></div>
        <div class="cp-stat"><b>~35 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Parts of a Computer System</b><br>The input, processing, output and storage cycle, and what data and the motherboard are.</li>
        <li><b>CPU, Control Unit, Arithmetic Logic Unit and Registers</b><br>How the brain of the computer works and which register holds what.</li>
        <li><b>Keyboard and Pointing Devices</b><br>Types of keys, the mouse, the joystick, the touch screen and the light pen.</li>
        <li><b>Data Capture Devices</b><br>Optical mark reader, magnetic ink character reader, bar code reader, optical character recognition and the point of sale terminal.</li>
        <li><b>Impact Printers</b><br>Printers that strike the paper, and how many pins, characters or lines each one prints.</li>
        <li><b>Non-Impact Printers, Plotter, Monitor and UPS</b><br>Printers that do not touch the paper, and other important output devices.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> hardware questions on input and output devices, the registers and the printers are repeated almost every year in Staff Selection Commission papers.</div>
    `
  },
  2: {
    type: "concept", icon: "🧩", accent: "#f59e0b", pauseTimer: true,
    title: "Parts of a Computer System",
    html: `
      <p class="cp-lead">A computer is an electronic device that accepts data from the user, which is input, processes it by doing calculations and operations, and gives the wanted output. <u>Every computer follows this simple cycle.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/1.png" alt="A flow diagram: Input Devices - Processing (CPU) - Output Devices, with a Storage Devices " data-caption="The basic cycle of a computer: input, processing, output and storage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Data is an unprocessed collection of raw facts that people or machines can read, understand or process. Data becomes useful information after processing.</p>
      <p class="cp-lead">Personal computers use a number of chips that are mounted on one main circuit board called the motherboard. It holds the basic circuits and parts of the computer.</p>
      <p class="cp-lead">An output device is any piece of hardware that shows the result of processing, and it changes electronic information into a form that a human can read.</p>
      <table><thead><tr><th>Group</th><th>Examples</th></tr></thead><tbody><tr><td>Input devices</td><td>Keyboard, mouse, scanner, light pen, track ball, touch pad, microphone, web camera, joystick</td></tr><tr><td>Processing devices</td><td>Processor, random access memory, read only memory, motherboard</td></tr><tr><td>Output devices</td><td>Speaker, monitor, printer, plotter</td></tr><tr><td>Storage devices</td><td>Magnetic tape, magnetic disk, optical disk, flash memory</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/2.png" alt="computer motherboard top view photo" data-caption="A motherboard, the main circuit board that holds the chips of a computer." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A touch screen is not only an input device. It also shows output, so it works as both.</div>
      <div class="cp-note exam">Questions often ask which of the given items is NOT an input device. Printers, plotters, monitors and speakers are output devices.</div>
      <div class="cp-mnemonic">I-P-O-S: Input, Process, Output, Store.</div>
    `
  },
  3: {
    questext: "What is an unprocessed collection of raw facts called?",
    options: ["Information", "Output", "Data", "Program"],
    correct: "3",
    exptext: "Raw facts that have not been processed are called data. Remember: data becomes information only after processing. Information is wrong because that is the result after processing."
  },
  4: {
    questext: "On which main circuit board are the chips of a personal computer mounted?",
    options: ["Keyboard", "Motherboard", "Monitor", "Scanner"],
    correct: "2",
    exptext: "The motherboard is the main circuit board that carries the chips and basic circuits. Remember: mother holds everything. A keyboard is wrong because it is an input device."
  },
  5: {
    questext: "Which of the following is NOT an input device?",
    options: ["Scanner", "Light pen", "Joystick", "Plotter"],
    correct: "4",
    exptext: "A plotter draws on paper, so it is an output device. Remember: plotter plots the result. The other three send data into the computer."
  },
  6: {
    type: "concept", icon: "🧠", accent: "#ec4899", pauseTimer: true,
    title: "CPU, Control Unit, Arithmetic Logic Unit and Registers",
    html: `
      <p class="cp-lead">The central processing unit (CPU) is the brain of the computer. <u>It handles every instruction that you give to the computer.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/3.png" alt="A block diagram: Input Unit - Central Processing Unit (containing Control Unit and Arithme" data-caption="The central processing unit holds the control unit and arithmetic logic unit, and works with memory." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The CPU is made as one integrated circuit chip, and so it is also called the microprocessor. A multiprocessor computer uses two or more CPUs inside one computer system.</p>
      <p class="cp-lead">The control unit directs the work of the processor. It tells the memory, the arithmetic logic unit and the input and output devices how to answer a program's instructions.</p>
      <p class="cp-lead">The arithmetic logic unit does the arithmetic and logic operations, and it is the basic building block of the CPU.</p>
      <p class="cp-lead">While the CPU runs a program, data is kept for a short time in tiny storage places inside the CPU. These are called registers.</p>
      <table><thead><tr><th>Register</th><th>What it holds</th></tr></thead><tbody><tr><td>Accumulator</td><td>Immediate result of arithmetic and logic operations</td></tr><tr><td>Memory address register</td><td>Address of the memory place where data is to be stored</td></tr><tr><td>Program counter</td><td>Address of the next instruction to be processed</td></tr><tr><td>Instruction register</td><td>The instruction that is being processed now</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/4.png" alt="CPU processor chip close up photo" data-caption="A processor chip, the central processing unit of a computer." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The program counter holds the address of the NEXT instruction, while the instruction register holds the CURRENT one.</div>
      <div class="cp-note exam">The ALU performs arithmetic and logic operations. The control unit only gives directions.</div>
      <div class="cp-mnemonic">Accumulator = Answer, Program counter = Planned next.</div>
    `
  },
  7: {
    questext: "What does the program counter hold?",
    options: ["Address of the next instruction to be processed", "The current instruction", "Result of the last calculation", "Address where data is to be stored"],
    correct: "1",
    exptext: "The program counter holds the address of the next instruction. Remember: counter counts what comes next. The instruction register is tempting, but it holds the current instruction."
  },
  8: {
    questext: "What is the main function of the arithmetic logic unit?",
    options: ["Store data for future use", "Monitor all computer activities", "Perform arithmetic and logical operations", "Control output such as printing"],
    correct: "3",
    exptext: "The arithmetic logic unit does arithmetic and logic operations. Remember: its name tells its job. The control unit is the part that directs activities, so monitoring is wrong here."
  },
  9: {
    questext: "The CPU, made as a single integrated circuit chip, is also known as what?",
    options: ["Motherboard", "Microprocessor", "Register", "Bus"],
    correct: "2",
    exptext: "The CPU on one chip is called the microprocessor. Remember: micro means small chip. The motherboard is tempting, but it is the board that holds the chip."
  },
  10: {
    questext: "Which register stores the immediate result of arithmetic and logic operations?",
    options: ["Program counter", "Instruction register", "Memory address register", "Accumulator"],
    correct: "4",
    exptext: "The accumulator stores the immediate result of arithmetic and logic work. Remember: it accumulates answers. The memory address register is wrong because it holds only an address."
  },
  11: {
    type: "concept", icon: "⌨️", accent: "#a855f7", pauseTimer: true,
    title: "Keyboard and Pointing Devices",
    html: `
      <p class="cp-lead">Input devices send data into the computer. <u>The keyboard and the mouse are the two most common ones.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/5.png" alt="QWERTY keyboard top view photo" data-caption="A standard QWERTY keyboard, the most common input device." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A keyboard is a typewriter-style device with keys that work as electronic switches. Most keyboards use the QWERTY layout, named after the first six letters of the top row.</p>
      <p class="cp-lead">Caps Lock and Num Lock are toggle keys, because each press changes them from one state to the other. A modifier key, such as Shift, Alt or Control, changes the action of another key when pressed along with it.</p>
      <p class="cp-lead">The mouse is the most popular pointing device, and the first mouse was invented by Douglas Engelbart. Drag and drop means holding the mouse button, moving, and then releasing.</p>
      <table><thead><tr><th>Type of key</th><th>Examples</th></tr></thead><tbody><tr><td>Function keys</td><td>F1 to F12</td></tr><tr><td>Toggle keys</td><td>Caps Lock, Num Lock</td></tr><tr><td>Modifier keys</td><td>Shift, Alt, Control, Function</td></tr><tr><td>Alphanumeric keys</td><td>A to Z, 0 to 9</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/6.png" alt="Four coloured key groups on a keyboard sketch: Function keys, Toggle keys, Modifier keys, " data-caption="The key groups of a keyboard and the numeric keypad on the right side." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A joystick moves in all directions and controls a pointer. A light pen is shaped like a pen and senses light to point at spots on a screen. A touch screen allows direct selection by touching, and it works as both an input and an output device.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/7.png" alt="joystick and light pen input devices photo" data-caption="A joystick and a light pen, two pointing devices of a computer." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Modifier keys do nothing by themselves. They work only when pressed together with another key.</div>
      <div class="cp-note exam">Douglas Engelbart is linked with the first mouse, and a touch screen is both an input and an output device.</div>
    `
  },
  12: {
    questext: "Caps Lock and Num Lock are examples of which type of keys?",
    options: ["Modifier keys", "Function keys", "Toggle keys", "Alphanumeric keys"],
    correct: "3",
    exptext: "Caps Lock and Num Lock are toggle keys, because each press switches them between two states. Remember: toggle means switch. Modifier keys are tempting, but they change the action of another key."
  },
  13: {
    questext: "Shift, Alt and Control are examples of which category of keys?",
    options: ["Modifier keys", "Primary keys", "Function keys", "Candidate keys"],
    correct: "1",
    exptext: "Shift, Alt and Control are modifier keys, because they modify what another key does. Remember: they never act alone. Primary keys and candidate keys are database terms, not keyboard terms."
  },
  14: {
    questext: "Who invented the first computer mouse?",
    options: ["Konrad Zuse", "Lord Kelvin", "Niklaus Wirth", "Douglas Engelbart"],
    correct: "4",
    exptext: "The first computer mouse was invented by Douglas Engelbart. Remember: E for Engelbart, E for the mouse that ended typing alone. Lord Kelvin is wrong because he is linked with analog computers."
  },
  15: {
    questext: "A touch screen acts as which kind of device?",
    options: ["Input device only", "Both input and output device", "Output device only", "Storage device"],
    correct: "2",
    exptext: "A touch screen takes your touch as input and also shows the display as output. Remember: touch in, picture out. Input only is wrong because the screen also displays results."
  },
  16: {
    type: "concept", icon: "🔍", accent: "#d946ef", pauseTimer: true,
    title: "Data Capture Devices",
    html: `
      <p class="cp-lead">Some devices read data straight from paper so that no one has to type it. <u>This saves time and avoids mistakes.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/8.png" alt="OMR answer sheet bubble sheet scanner photo" data-caption="An optical mark answer sheet, read quickly by a machine." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Optical Mark Reader (OMR) reads large amounts of data quickly. It uses a beam of light that reflects off the paper, and it finds out where there are marks and where there are none. It reads pencil and pen marks on answer sheets.</p>
      <p class="cp-lead">Magnetic Ink Character Reader (MICR) reads characters by looking at their shapes. It gives a high level of security, so banks use it to process cheques faster.</p>
      <p class="cp-lead">A bar code is a code of parallel lines of different widths, and it is read by a bar code reader. Optical Character Recognition (OCR) scans printed text and changes it into text that a computer can read and edit.</p>
      <p class="cp-lead">A point of sale terminal is an electronic device that processes card payments at shops.</p>
      <table><thead><tr><th>Device</th><th>Full name</th><th>Used for</th></tr></thead><tbody><tr><td>OMR</td><td>Optical Mark Reader or Recognition</td><td>Answer sheets of multiple choice tests</td></tr><tr><td>MICR</td><td>Magnetic Ink Character Reader</td><td>Bank cheques</td></tr><tr><td>BCR</td><td>Bar Code Reader</td><td>Product bar codes</td></tr><tr><td>OCR</td><td>Optical Character Recognition</td><td>Scanned text into editable text</td></tr><tr><td>POS</td><td>Point of sale terminal</td><td>Card payments in shops</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/9.png" alt="A picture with five boxes: OMR (answer sheet), MICR (cheque), BCR (bar code), OCR (printed" data-caption="Five data capture devices and the thing each one reads." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">OMR reads marks, but OCR reads letters. Do not swap them.</div>
      <div class="cp-note exam">MICR is linked with banks and cheques, and OMR is linked with answer sheets.</div>
      <div class="cp-mnemonic">M for Money (cheque), O for Objective questions.</div>
    `
  },
  17: {
    questext: "Which device is used by banks for faster and safer processing of cheques?",
    options: ["Optical Mark Reader", "Optical Character Recognition", "Magnetic Ink Character Reader", "Bar Code Reader"],
    correct: "3",
    exptext: "The Magnetic Ink Character Reader reads the special ink on cheques and gives high security. Remember: M for Money and M for Magnetic. Optical Mark Reader is wrong because it reads answer sheet marks."
  },
  18: {
    questext: "Optical Character Recognition changes scanned images of printed text into what?",
    options: ["Text that a computer can read and edit", "Bar codes", "Pencil marks", "Magnetic ink"],
    correct: "1",
    exptext: "Optical Character Recognition changes scanned images of printed text into machine readable text. Remember: character means letter. Pencil marks belong to Optical Mark Reader."
  },
  19: {
    questext: "A point of sale terminal is mainly used for what?",
    options: ["Printing large drawings", "Processing card payments at shops", "Scanning pencil marks", "Storing data for a long time"],
    correct: "2",
    exptext: "A point of sale terminal processes card payments at shops. Remember: point of sale means the point where you pay. Scanning pencil marks is wrong because that is done by OMR."
  },
  20: {
    questext: "What does OMR stand for?",
    options: ["Optical Memory Reader", "Output Mark Reader", "Optical Mark Rectifier", "Optical Mark Reader"],
    correct: "4",
    exptext: "OMR stands for Optical Mark Reader. It reads the marks of pencil or pen on an answer sheet. Remember: mark is the key word. Optical Memory Reader is tempting but it does not exist."
  },
  21: {
    type: "concept", icon: "🖨️", accent: "#22c55e", pauseTimer: true,
    title: "Impact Printers",
    html: `
      <p class="cp-lead">A printer prints information from the computer onto paper. The printed form of output is called hard copy, and the form shown on the screen is called soft copy.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/10.png" alt="Two boxes: Hard copy (printed page) and Soft copy (monitor display), with a printer icon b" data-caption="Hard copy is printed on paper, and soft copy is shown on the screen." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The speed of a printer is counted in pages per minute. Printers are grouped into impact and non-impact printers, based on technology.</p>
      <p class="cp-lead">An impact printer makes an image by pressing an inked ribbon against the paper with a mechanism that strikes. The ink is left on the paper in the shape wanted.</p>
      <table><thead><tr><th>Impact printer</th><th>Key fact</th></tr></thead><tbody><tr><td>Dot matrix</td><td>Print head has 9 to 24 pins that make patterns of dots</td></tr><tr><td>Daisy wheel</td><td>A hammer strikes a petal with a character, slow at 25 to 55 characters per second</td></tr><tr><td>Line printer</td><td>Prints a whole line at once, 1200 to 6000 lines per minute</td></tr><tr><td>Drum printer</td><td>A cylinder with raised characters in bands</td></tr><tr><td>Chain printer</td><td>A chain of characters wrapped around two pulleys</td></tr><tr><td>Band printer</td><td>A steel band with five sections of 48 characters each</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/11.png" alt="dot matrix printer print head close up photo" data-caption="A dot matrix printer head, which forms letters from small dots." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A line printer prints a full line at once, while a dot matrix printer prints characters one by one with pins.</div>
      <div class="cp-note exam">Remember the pin count of the dot matrix printer, 9 to 24 pins.</div>
      <div class="cp-mnemonic">Daisy is a slow flower, only 25 to 55 characters each second.</div>
    `
  },
  22: {
    questext: "How many pins does the print head of a dot matrix printer contain?",
    options: ["2 to 5", "9 to 24", "30 to 50", "100 to 200"],
    correct: "2",
    exptext: "A dot matrix print head has 9 to 24 pins that make patterns of dots. Remember: nine to twenty-four. Daisy wheel is a different impact printer and has no pins at all."
  },
  23: {
    questext: "Which impact printer is slow, with a speed of about 25 to 55 characters per second?",
    options: ["Line printer", "Dot matrix printer", "Daisy wheel printer", "Drum printer"],
    correct: "3",
    exptext: "The daisy wheel printer is slow, at about 25 to 55 characters per second. Remember: daisy means a gentle, slow flower. The line printer is much faster, printing 1200 or more lines per minute."
  },
  24: {
    questext: "Which type of printer prints a whole line at one time?",
    options: ["Dot matrix printer", "Daisy wheel printer", "Laser printer", "Line printer"],
    correct: "4",
    exptext: "A line printer prints a whole line at once. Remember: line printer prints a line. A laser printer prints a whole page at one time, not a line."
  },
  25: {
    questext: "Consider the following statements about printers:\n1. Impact printers create an image by pressing an inked ribbon against the paper.\n2. Impact printers do not touch the paper while printing.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "Only statement 1 is correct. Impact printers physically touch the paper through the ribbon. Remember: impact means a strike. It is the non-impact printers that do not touch the paper."
  },
  26: {
    type: "concept", icon: "💨", accent: "#7c3aed", pauseTimer: true,
    title: "Non-Impact Printers, Plotter, Monitor and UPS",
    html: `
      <p class="cp-lead">A non-impact printer makes an image without touching the paper. <u>These printers are quieter and faster.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/12.png" alt="Three boxes in a row: Ink-jet (ink drops and charged plates), Laser (a whole page loaded a" data-caption="How ink-jet, laser and thermal printers form an image without touching the paper." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">An ink-jet printer sprays a steady stream of ink drops from nozzles. The drops are electrically charged and guided to the paper by deflecting plates.</p>
      <p class="cp-lead">A laser printer keeps a whole page in a buffer. When the page has loaded fully, it prints the whole page at once.</p>
      <p class="cp-lead">A thermal printer heats coated thermal paper at the print head to form an image.</p>
      <p class="cp-lead">A plotter is an output device that draws lines with one or more automated pens, and it can draw continuous lines from vector graphics files.</p>
      <p class="cp-lead">An uninterruptible power supply (UPS) lets a computer run for a short time when the main power is lost, and it also gives surge protection. A monitor shows the output, and the number of pixels on the screen is called the resolution.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Hardware_and_IO_Devices/13.png" alt="laser printer and inkjet printer office photo" data-caption="An inkjet printer and a laser printer, the two most common non-impact printers." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Device</th><th>Key fact</th></tr></thead><tbody><tr><td>Ink-jet printer</td><td>Nozzles spray charged drops of ink</td></tr><tr><td>Laser printer</td><td>Prints a whole page at one time</td></tr><tr><td>Thermal printer</td><td>Heats special paper</td></tr><tr><td>Plotter</td><td>Draws lines with automated pens</td></tr><tr><td>Uninterruptible power supply</td><td>Battery backup during a power cut</td></tr><tr><td>Monitor</td><td>Resolution means the number of pixels</td></tr></tbody></table>
      <div class="cp-note trap">A line printer is an impact printer, but a laser printer is a non-impact printer. The words are similar, so check the word impact carefully.</div>
      <div class="cp-note exam">Printer speed is counted in pages per minute, and a plotter is used for large drawings.</div>
    `
  },
  27: {
    questext: "Which printer sprays charged drops of ink that are guided by deflecting plates?",
    options: ["Dot matrix printer", "Ink-jet printer", "Daisy wheel printer", "Line printer"],
    correct: "2",
    exptext: "The ink-jet printer sprays charged ink drops, guided by deflecting plates. Remember: jet means spray. A dot matrix printer is wrong because it strikes the ribbon with pins."
  },
  28: {
    questext: "In which unit is the speed of a printer counted?",
    options: ["Floating point operations per second", "Million instructions per second", "Dots per inch", "Pages per minute"],
    correct: "4",
    exptext: "The speed of a printer is counted in pages per minute. Remember: printer prints pages. Dots per inch is tempting, but it tells the quality, not the speed."
  },
  29: {
    questext: "Which device lets a computer run for a short time when the main power is lost?",
    options: ["Uninterruptible power supply", "Plotter", "Scanner", "Switch mode power supply"],
    correct: "1",
    exptext: "An uninterruptible power supply keeps the computer running for a short time when power is lost. Remember: uninterrupted means no break. A switch mode power supply is wrong because it only changes voltage inside the computer."
  },
  30: {
    questext: "Which printer forms an image by heating coated paper?",
    options: ["Laser printer", "Daisy wheel printer", "Thermal printer", "Chain printer"],
    correct: "3",
    exptext: "A thermal printer forms an image by heating special coated thermal paper. Remember: thermal means heat. A laser printer is wrong because it prints a whole page using a laser."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a processor chip, a keyboard with a mouse and a laser printer in an elegant arrangement" },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/1.png": { t: "fig", about: "A flow diagram: Input Devices -> Processing (CPU) -> Output Devices, with a Storage Devices box joined below." },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"computer motherboard top view photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/2.png. a green circuit board with chips and slots",
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/3.png": { t: "fig", about: "A block diagram: Input Unit -> Central Processing Unit (containing Control Unit and Arithmetic Logic Unit) with Memory Unit below it, -> Output Unit." },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"CPU processor chip close up photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/4.png. a modern processor chip held in hand",
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"QWERTY keyboard top view photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/5.png. a standard computer keyboard",
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/6.png": { t: "fig", about: "Four coloured key groups on a keyboard sketch: Function keys, Toggle keys, Modifier keys, Alphanumeric keys, with a numeric keypad on the right." },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"joystick and light pen input devices photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/7.png. a joystick next to a light pen",
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"OMR answer sheet bubble sheet scanner photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/8.png. a filled optical mark answer sheet",
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/9.png": { t: "fig", about: "A picture with five boxes: OMR (answer sheet), MICR (cheque), BCR (bar code), OCR (printed page to text), POS (card machine)." },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/10.png": { t: "fig", about: "Two boxes: Hard copy (printed page) and Soft copy (monitor display), with a printer icon between them." },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"dot matrix printer print head close up photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/11.png. the pins of a dot matrix print head",
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/12.png": { t: "fig", about: "Three boxes in a row: Ink-jet (ink drops and charged plates), Laser (a whole page loaded and printed), Thermal (heat on thermal paper)." },
  "images/Computer_Awareness/Computer/Hardware_and_IO_Devices/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"laser printer and inkjet printer office photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Hardware_and_IO_Devices/13.png. an inkjet printer next to a laser printer"
});

/* CHANGE LOG
   - No corrections to the book's content.
*/
