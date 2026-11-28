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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Internet_and_Computer_Security · 7 concept pages (+ overview) · 30 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🌍", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Internet and Computer Security",
    thumb: {
      image: "images/Computer_Awareness/Computer/Internet_and_Computer_Security/thumbnail.png",
      banner: "COMPUTER AWARENESS 2026",
      line1: "INTERNET + SECURITY",
      line2: "VIRUS • PHISHING",
      line3: "FIREWALL • E-MAIL",
      badge: "FULL CLASS",
      ribbon: "TERMS • THREATS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Internet and Computer Security Full Class | Virus Phishing Firewall | Computer",
      altTitles: ["Virus Malware Phishing Pharming Explained | Computer Security", "Internet URL Domain E-mail Basics | Computer Awareness"],
      description: "Internet and Computer Security give quick marks in Computer Awareness. In this class you learn each term in simple words, with questions in exam style.\n\n📌 IN THIS CLASS\n✅ Internet, World Wide Web, URL and domain types\n✅ Web browsers and shortcut keys\n✅ E-mail: Cc, Bcc, attachment\n✅ Virus, worm, Trojan, spyware, adware\n✅ Phishing, pharming, spoofing\n✅ Firewall, encryption, authentication\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#ComputerSecurity #Internet #SSCCGL",
      tags: ["computer security", "internet and security", "computer virus", "malware types", "phishing and pharming", "firewall and encryption", "url and domain", "domain types", "email cc and bcc", "web browser shortcuts", "computer awareness", "computer for ssc cgl", "ssc cgl computer", "computer knowledge", "computer mcq", "internet questions", "cyber security basics", "antivirus and spyware", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "Internet and Computer Sec"],
      hashtags: ["ComputerSecurity", "Internet", "SSCCGL"],
      thumbText: "INTERNET AND SECURITY",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🔐 New class is live: Internet and Computer Security. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Computer Awareness — Full Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the Internet and on Computer Security</u>. We learn how the Web, web addresses, browsers and e-mail work, and then how viruses, online frauds and security tools work. These are very common topics in computer awareness papers.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>7</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>30</b><span>Questions</span></div>
        <div class="cp-stat"><b>~44 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Internet and World Wide Web</b><br>What the Internet is, how it differs from the Web, and the meaning of a website, a home page and a hyperlink.</li>
        <li><b>URL, Domain Name and Domain Types</b><br>How a web address is built and what com, edu, gov, mil, net and org mean.</li>
        <li><b>Web Browsers and Browser Shortcuts</b><br>Popular browsers and the keys for full screen and for closing a tab.</li>
        <li><b>E-mail</b><br>The parts of an e-mail, the difference between Cc and Bcc, and key facts about the history of e-mail.</li>
        <li><b>Malware and Computer Viruses</b><br>Virus, worm, Trojan, spyware, adware, ransomware, and antivirus programs.</li>
        <li><b>Online Attacks and Frauds</b><br>Phishing, pharming, spoofing, social engineering and identity theft.</li>
        <li><b>Security Measures</b><br>Firewall, encryption, passwords, authentication, authorization and patches.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> questions on malware, phishing, firewall, encryption and e-mail terms are asked again and again, and most of them are direct, so they give quick and sure marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🌐", accent: "#22c55e", pauseTimer: true,
    title: "Internet and World Wide Web",
    html: `
      <p class="cp-lead">The <b>Internet</b> is a worldwide system of connected computer networks. It uses the standard <u>Transmission Control Protocol and Internet Protocol (TCP/IP)</u> to link billions of devices. That is why it is called a <b>network of networks</b>.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/1.png" alt="Many small clouds labelled home, school, office, government, university, each joined by li" data-caption="The Internet is a network of many private, public, academic and business networks." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Advanced Research Projects Agency Network (ARPANET) adopted TCP/IP in 1983. From there, researchers joined many networks together, and this became the modern Internet.</p>
      <p class="cp-lead">The <b>World Wide Web</b> is different from the Internet. The Web is a system of linked pages that we open through the Internet. The Internet is the road, and the Web is one of the services that travel on it.</p>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>World Wide Web</td><td>A system of interlinked hypertext documents that are opened through the Internet</td></tr><tr><td>Website</td><td>A set of related web pages served from one web domain</td></tr><tr><td>Home page</td><td>The main or first page of a website, also the page a browser opens at start</td></tr><tr><td>Hyperlink</td><td>Text or an image that you click to jump to another page</td></tr><tr><td>Internet Service Provider</td><td>A company that gives access to the Internet for a fee</td></tr><tr><td>Intranet</td><td>A private network of one organisation, protected from outsiders by a firewall</td></tr><tr><td>Search engine</td><td>Software that finds information using keywords, for example Google</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/2.png" alt="A web page drawn as a card with a title, a blue underlined link and a picture link; arrows" data-caption="A hyperlink is a clickable word or picture that takes you to another page." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead"><b>Downloading</b> means receiving data on your own computer from a remote computer. <b>Uploading</b> means sending data from your own computer to a remote computer, such as a server.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/3.png" alt="Two panels: a server at the top and a laptop at the bottom with a downward arrow labelled " data-caption="Download brings data down to your computer, and upload sends data up to a server." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not say that the Internet and the World Wide Web are the same thing. The Internet is the network, and the Web is the collection of pages that we reach through it.</div>
      <div class="cp-mnemonic">Download comes Down to me; Upload goes Up to the server.</div>
    `
  },
  3: {
    questext: "Which one of the following is an Internet standard protocol?",
    options: ["TCP/IP", "COBOL", "JAVA", "C++"],
    correct: "1",
    exptext: "✅ TCP/IP is the standard protocol suite of the Internet. 📌 A protocol is a set of rules for communication. ❌ COBOL, JAVA and C++ are programming languages."
  },
  4: {
    questext: "The Advanced Research Projects Agency Network adopted the Internet protocol suite TCP/IP in which year?",
    options: ["1969", "1983", "1991", "1971"],
    correct: "2",
    exptext: "✅ It adopted TCP/IP in 1983, and the modern Internet grew from there. 📌 Think of 1983 as the birth year of the Internet. ❌ The year 1971 is the year of the first e-mail."
  },
  5: {
    questext: "The main web page of a website is also known as its:",
    options: ["Contents Page", "Introduction Page", "Home Page", "First Page"],
    correct: "3",
    exptext: "✅ It is called the home page. It is the main page and also the first page a browser opens. 📌 Home is where you start. ❌ Contents Page is not the standard name."
  },
  6: {
    questext: "What is a hyperlink?",
    options: ["An input type for multimedia files", "A collection or directory of web pages", "The home page of a site", "A text or image that you click to jump to a new page"],
    correct: "4",
    exptext: "✅ A hyperlink is a text or an image that you click to jump to another page or document. 📌 Hyper means jump. ❌ A collection of web pages is a website."
  },
  7: {
    questext: "Consider the following statements:\n1. The Internet is a network of networks.\n2. The World Wide Web is the physical network of cables and devices.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 The Web is the set of linked pages. ❌ Statement 2 is wrong because cables and devices make up the Internet, not the Web."
  },
  8: {
    type: "concept", icon: "🔗", accent: "#f59e0b", pauseTimer: true,
    title: "URL, Domain Name and Domain Types",
    html: `
      <p class="cp-lead">A <b>Uniform Resource Locator (URL)</b> is the full address of a page or file on the Internet. It is shown in the address bar of a browser, and it is made of several parts.</p>
      <div class="cp-formula" translate="no"><small>Parts of a URL</small>http://www.example.com:80/path/to/myfile.html</div>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/4.png" alt="The web address http://www.example.com:80/path/to/myfile.html with five labelled brackets:" data-caption="A web address is split into protocol, domain name, port, path and file name." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The <b>domain name</b> is one part inside a URL. For example, in the address http://www.bankersadda.com, the domain name is bankersadda.com. A domain name is easy to remember, and it points to one or more Internet Protocol addresses.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/5.png" alt="A phone book picture: names such as example.com on the left with numeric addresses on the " data-caption="A domain name is like a name in a phone book, and the number beside it is the Internet Protocol address." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Domain type</th><th>Used for</th></tr></thead><tbody><tr><td>com</td><td>Commercial and for-profit organisations</td></tr><tr><td>edu</td><td>Educational providers, colleges and universities</td></tr><tr><td>gov</td><td>Government agencies</td></tr><tr><td>mil</td><td>United States military sites</td></tr><tr><td>net</td><td>Internet infrastructure and service providers</td></tr><tr><td>org</td><td>Non-profit and other organisations</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/6.png" alt="Six rounded badges in a row each with a different icon: com shopping bag, edu graduation c" data-caption="Each domain ending hints at the kind of organisation that runs the website." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A URL and a domain name are not the same. The domain name is only one piece inside the full URL.</div>
      <div class="cp-mnemonic">Com is Commerce, Edu is Education, Gov is Government, Org is Organisation.</div>
    `
  },
  9: {
    questext: "What does the .org domain represent?",
    options: ["Government domain", "Education domain", "Organisation domain", "Network domain"],
    correct: "3",
    exptext: "✅ The .org domain stands for organisation and is mostly used by non-profit groups such as charities. 📌 Org is short for organisation. ❌ The gov domain is for government agencies."
  },
  10: {
    questext: "In the URL http://www.example.com:80/path/to/myfile.html, the parts www.example.com and :80 stand for which pair?",
    options: ["IP and source", "Domain name and port", "File name and path", "Path and port"],
    correct: "2",
    exptext: "✅ The part www.example.com is the domain name, and :80 is the port number. 📌 The path and file name come later. ❌ The file name is myfile.html at the end."
  },
  11: {
    questext: "A web address is generally located by which of the following?",
    options: ["Hyperlink", "HTTP", "Browser", "URL"],
    correct: "4",
    exptext: "✅ A Uniform Resource Locator, or URL, gives the address of a web page. 📌 Locator means it locates the page. ❌ HTTP is only the protocol used to carry the page."
  },
  12: {
    type: "concept", icon: "🧭", accent: "#ef4444", pauseTimer: true,
    title: "Web Browsers and Browser Shortcuts",
    html: `
      <p class="cp-lead">A <b>web browser</b> is a software application that finds, shows and moves through information on the World Wide Web. Popular browsers are <u>Google Chrome, Microsoft Edge, Mozilla Firefox and Safari</u>. Edge has replaced Internet Explorer as the Microsoft browser.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/7.png" alt="A browser window with labelled parts: tab bar, address bar with a URL, home button, refres" data-caption="The main parts of a browser: tabs, address bar, home button, refresh button and page area." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Word, Paint and PowerPoint are application programs, but they are not browsers, even though they can show documents. Only a program that opens web pages is a browser.</p>
      <table><thead><tr><th>Key</th><th>What it does in a browser</th></tr></thead><tbody><tr><td>F11</td><td>Shows the page in full screen</td></tr><tr><td>Ctrl + W</td><td>Closes the current tab</td></tr><tr><td>Ctrl + T</td><td>Opens a new tab</td></tr><tr><td>F5</td><td>Reloads the page</td></tr><tr><td>Alt + F4</td><td>Closes the whole program</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/8.png" alt="A keyboard picture with the keys F11, F5, Ctrl, W, T and Alt highlighted in different colo" data-caption="The most useful browser shortcut keys are F11, Ctrl plus W, Ctrl plus T, F5 and Alt plus F4." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Ctrl plus W closes only the tab, but Alt plus F4 closes the whole window or program. Do not mix them up.</div>
      <div class="cp-mnemonic">W closes the tab; F11 gives the Full screen.</div>
    `
  },
  13: {
    questext: "Which of the following is a web browser?",
    options: ["Paint", "PowerPoint", "Word", "Edge"],
    correct: "4",
    exptext: "✅ Microsoft Edge is a web browser. 📌 A browser opens web pages. ❌ Paint, PowerPoint and Word are application programs for drawing, slides and documents."
  },
  14: {
    questext: "While browsing the Internet, which key is used for the full screen view?",
    options: ["F11", "F5", "F3", "F9"],
    correct: "1",
    exptext: "✅ The F11 key switches the browser to full screen view. 📌 F11 means Full eleven. ❌ The F5 key reloads the page."
  },
  15: {
    questext: "Which key combination is used to close a tab in a browser?",
    options: ["Ctrl + T", "Ctrl + W", "Ctrl + A", "Ctrl + Y"],
    correct: "2",
    exptext: "✅ Ctrl plus W closes the current tab. 📌 W closes the tab you are on. ❌ Ctrl plus T opens a new tab, and Alt plus F4 closes the whole program."
  },
  16: {
    type: "concept", icon: "📧", accent: "#8b5cf6", pauseTimer: true,
    title: "E-mail",
    html: `
      <p class="cp-lead"><b>Electronic mail</b>, or e-mail, sends messages and files over the Internet. Every e-mail address has an <u>at sign</u> between the user name and the mail server name.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/9.png" alt="An e-mail writing window with fields To, Cc, Bcc, Subject, a text area and a paper-clip at" data-caption="The fields of a new e-mail: To, Cc, Bcc, subject, message and attachment." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Part</th><th>Meaning</th></tr></thead><tbody><tr><td>Subject</td><td>A short description of the message</td></tr><tr><td>Attachment</td><td>A file sent along with an e-mail message</td></tr><tr><td>Cc (carbon copy)</td><td>People who get a copy, and everyone can see their names</td></tr><tr><td>Bcc (blind carbon copy)</td><td>People who get a copy, but their names stay hidden from other recipients</td></tr><tr><td>Drafts folder</td><td>Keeps messages that you started but have not sent</td></tr><tr><td>Inbox</td><td>Keeps the messages that you receive</td></tr></tbody></table>
      <p class="cp-lead">A <b>webmail interface</b> lets you read your e-mail from any place by using a browser. The first e-mail was sent by Ray Tomlinson to himself in 1971. Hotmail was started in 1996 by the Indian American entrepreneur Sabeer Bhatia with Jack Smith, and it is now called Outlook.com.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/10.png" alt="Ray Tomlinson inventor of email photo" data-caption="Ray Tomlinson, the engineer who sent the first e-mail in 1971." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/11.png" alt="Comparison of Cc and Bcc: an e-mail with three recipients where Cc names are visible to al" data-caption="Everyone sees the Cc names, but the Bcc names are hidden from the others." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Bing is a search engine, not an e-mail service. Gmail, Yahoo Mail and Outlook are e-mail services.</div>
      <div class="cp-mnemonic">Bcc hides, Cc shows.</div>
    `
  },
  17: {
    questext: "Which field of an e-mail hides the identity of the recipients?",
    options: ["To", "Cc", "Subject", "Bcc"],
    correct: "4",
    exptext: "✅ The Bcc field hides the recipients, because blind carbon copy names are not shown to others. 📌 Blind means they cannot be seen. ❌ Cc names are visible to everyone."
  },
  18: {
    questext: "Which one of the following is not an e-mail service provider?",
    options: ["Gmail", "Bing", "Yahoo Mail", "Outlook"],
    correct: "2",
    exptext: "✅ Bing is a search engine, not an e-mail service. 📌 Bing helps you search, not send mail. ❌ Gmail, Yahoo Mail and Outlook all give e-mail accounts."
  },
  19: {
    questext: "Who sent the first e-mail, to himself, in 1971?",
    options: ["Sabeer Bhatia", "Tim Berners-Lee", "Ray Tomlinson", "Jack Smith"],
    correct: "3",
    exptext: "✅ Ray Tomlinson sent the first e-mail in 1971. 📌 Tomlinson, mail, 1971. ❌ Sabeer Bhatia co-founded Hotmail, and Tim Berners-Lee made the first web browser."
  },
  20: {
    questext: "Which Indian American entrepreneur co-founded Hotmail in 1996?",
    options: ["Sabeer Bhatia", "Vinod Khosla", "Ray Tomlinson", "Tim Berners-Lee"],
    correct: "1",
    exptext: "✅ Sabeer Bhatia co-founded Hotmail with Jack Smith. 📌 Bhatia is the Indian name to remember. ❌ Ray Tomlinson is known for the first e-mail."
  },
  21: {
    type: "concept", icon: "🦠", accent: "#14b8a6", pauseTimer: true,
    title: "Malware and Computer Viruses",
    html: `
      <p class="cp-lead"><b>Malware</b> is short for <u>malicious software</u>. It is any software used to disturb computer work, steal private information, or get into private computer systems. A computer virus is one kind of malware.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/12.png" alt="A tree diagram with Malware at the top and branches Virus, Worm, Trojan, Spyware, Adware, " data-caption="Malware is the big family, and viruses, worms, Trojans, spyware, adware and ransomware are its members." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>What it does</th></tr></thead><tbody><tr><td>Virus</td><td>A program that copies itself into other programs or documents and spreads from one computer to another</td></tr><tr><td>Worm</td><td>Spreads by itself through a network without needing a host file</td></tr><tr><td>Trojan</td><td>Looks like a useful program but secretly does harm</td></tr><tr><td>Spyware</td><td>Secretly collects information about your Internet habits</td></tr><tr><td>Adware</td><td>Shows advertisements, often hidden inside software that you downloaded</td></tr><tr><td>Ransomware</td><td>Locks your files and demands money to open them</td></tr><tr><td>Zombie</td><td>A computer taken over by a cracker without the owner knowing</td></tr></tbody></table>
      <p class="cp-lead">A virus is often delivered to a computer through an e-mail attachment. It can damage or delete data, and in the worst case it can delete everything on the hard disk. The main kinds are the boot virus, file infector virus, resident virus and macro virus.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/13.png" alt="An e-mail with an attachment icon sending a bug-shaped virus into a computer, then the vir" data-caption="A virus enters through an e-mail attachment and then copies itself into other files." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead"><b>Antivirus software</b> scans the computer and removes viruses. Well known antivirus programs are Avast, Norton, Avira, Kaspersky and AVG. A cookie is a small packet of information that travels between a browser and a web server, and websites use it to recognise return visitors.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/14.png" alt="A shield labelled antivirus scanning a laptop, catching bug icons labelled virus, worm and" data-caption="Antivirus software scans files and removes harmful programs before they cause damage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A hangout virus is not a real virus type. A cookie is not a virus; it only helps a website recognise a return visitor.</div>
      <div class="cp-mnemonic">Adware shows Ads, Spyware Spies, Ransomware asks for Ransom.</div>
    `
  },
  22: {
    questext: "Which program is often delivered to a computer through an e-mail attachment and is often designed to do harm?",
    options: ["Spam", "Portals", "Viruses", "Ransomware"],
    correct: "3",
    exptext: "✅ A computer virus spreads through executable code and documents, and often travels as an e-mail attachment. 📌 Virus and attachment go together. ❌ Spam is unwanted bulk mail, not a harmful program by itself."
  },
  23: {
    questext: "Harmful programs used to disturb computer work, gather private information or gain access to private systems are commonly called:",
    options: ["Adware", "Malware", "Spyware", "Computer viruses"],
    correct: "2",
    exptext: "✅ These programs are called malware, which means malicious software. 📌 It is the umbrella word. ❌ Adware and spyware are only two types of malware."
  },
  24: {
    questext: "What do we call an advertisement hidden inside software that you downloaded from an Internet site?",
    options: ["Spam", "Cookie", "Phish", "Adware"],
    correct: "4",
    exptext: "✅ It is adware, which shows or downloads advertising material such as banners and pop-ups. 📌 Adware means ad plus software. ❌ Spam is unwanted bulk e-mail."
  },
  25: {
    questext: "Which software secretly collects information about the Internet habits of a web user?",
    options: ["Detectware", "Spam", "Spyware", "Pharming"],
    correct: "3",
    exptext: "✅ Spyware secretly collects information about what you do online. 📌 A spy watches secretly. ❌ Pharming sends users to a false website."
  },
  26: {
    questext: "Which of the following is not a real type of computer virus?",
    options: ["Boot virus", "Hangout virus", "Resident virus", "Macro virus"],
    correct: "2",
    exptext: "✅ A hangout virus is not a real type. 📌 Real types are boot, file infector, resident and macro. ❌ A macro virus is real: it attaches to documents or templates."
  },
  27: {
    questext: "Which was the first widespread computer virus for the MS-DOS system?",
    options: ["Melissa", "Code Red", "Sasser", "Brain"],
    correct: "4",
    exptext: "✅ Brain was the first widespread virus for MS-DOS. 📌 Brain was the first, and the others came later. ❌ Melissa, Code Red and Sasser were later threats."
  },
  28: {
    type: "concept", icon: "🎣", accent: "#ec4899", pauseTimer: true,
    title: "Online Attacks and Frauds",
    html: `
      <p class="cp-lead">Many online attacks do not break into machines by force. They <u>trick the user</u> instead. Learn the name of each trick and what it does.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/15.png" alt="A fishing hook with an e-mail envelope as bait hanging above a person at a laptop, with la" data-caption="In phishing, a fake e-mail acts as bait to catch passwords and card details." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Term</th><th>What it means</th></tr></thead><tbody><tr><td>Phishing</td><td>Trying to get usernames, passwords and card details by pretending to be a trusted organisation, usually by e-mail</td></tr><tr><td>Pharming</td><td>Sending a user to a false website even though the correct address was typed</td></tr><tr><td>Spoofing</td><td>Pretending to be another person or program by false data to gain an unfair advantage</td></tr><tr><td>IP spoofing</td><td>Sending messages that seem to come from a trusted computer address</td></tr><tr><td>Social engineering</td><td>Tricking an authorised person into giving secret information</td></tr><tr><td>Identity theft</td><td>Stealing a person's personal details to misuse them</td></tr><tr><td>Software piracy</td><td>Illegal copying, sharing or use of software</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/16.png" alt="A road split: the user types a correct address and the arrow is bent to a fake site, label" data-caption="In pharming the user is silently redirected to a false website." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A <b>hacker</b> is a person who uses expert skill to enter other people's computers. If the purpose is to take information illegally or cause damage, it is a crime.</p>
      <div class="cp-note trap">Phishing uses a fake message as bait, but pharming redirects you to a fake website even when you type the correct address.</div>
      <div class="cp-mnemonic">Phishing is Fishing with fake bait; Pharming is a Fake farm site.</div>
    `
  },
  29: {
    questext: "Which term means trying to get sensitive information such as usernames, passwords and card details by acting as a trusted organisation?",
    options: ["Spoofing", "Phishing", "Authentication", "Spamming"],
    correct: "2",
    exptext: "✅ This is phishing, usually done by fake e-mail. 📌 Think of fishing with fake bait. ❌ Spoofing is a wider term for pretending to be someone else."
  },
  30: {
    questext: "What is it called when you are redirected from the website you asked for to another, unwanted website?",
    options: ["Pharming", "Phishing", "Hijacking", "Trojan"],
    correct: "1",
    exptext: "✅ This is pharming. 📌 A farm site is a fake site. ❌ Phishing uses fake messages to collect details."
  },
  31: {
    questext: "Which technique sends messages to a computer with an address that shows the message is coming from a trusted host?",
    options: ["Identity Theft", "Forging", "IP Spoofing", "Pharming"],
    correct: "3",
    exptext: "✅ It is IP spoofing, because the sender falsifies the source address. 📌 Spoof means fake. ❌ Identity theft is stealing a person's personal details."
  },
  32: {
    questext: "The technique in which an attacker convinces an authorised user to give secret information to an unauthorised person is called:",
    options: ["Dumpster diving", "Shoulder surfing", "Cracking", "Social engineering"],
    correct: "4",
    exptext: "✅ It is social engineering, because it tricks a person instead of breaking a system. 📌 It targets the human. ❌ Shoulder surfing means watching someone type a password."
  },
  33: {
    type: "concept", icon: "🛡️", accent: "#3b82f6", pauseTimer: true,
    title: "Security Measures",
    html: `
      <p class="cp-lead">Security measures protect data and systems. <u>No single tool is enough</u>, so several tools are used together.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/17.png" alt="A castle-like picture with layers labelled firewall at the gate, password at the door, enc" data-caption="Security works in layers, such as a firewall, a password, encryption and antivirus." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Measure</th><th>What it does</th></tr></thead><tbody><tr><td>Firewall</td><td>A security system that stops unauthorised people from reaching a network or computer</td></tr><tr><td>Encryption</td><td>Changes data so it cannot be used unless the change is undone</td></tr><tr><td>Password</td><td>A secret code that allows access to stored material</td></tr><tr><td>Authentication</td><td>Confirms who a user is</td></tr><tr><td>Authorization</td><td>Decides what an authenticated user is allowed to do</td></tr><tr><td>Patch</td><td>A free fix for a known software bug</td></tr><tr><td>Cryptography</td><td>Sends data in a changed form so it stays safe on an unsafe network</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Internet_and_Computer_Security/18.png" alt="Plain text hello going through a lock labelled key into scrambled cipher text, then throug" data-caption="Encryption turns plain text into cipher text, and the right key turns it back." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Unencrypted data is called <b>plain text</b>. Encrypted data is called <b>cipher text</b>. To read an encrypted file, you need the secret key or password that decrypts it.</p>
      <div class="cp-note trap">Authentication and authorization are different. Authentication asks who you are, and authorization decides what you may do.</div>
      <div class="cp-mnemonic">Authentication = Are you who you say? Authorization = Allowed to do what?</div>
    `
  },
  34: {
    questext: "What is a firewall in a computer network?",
    options: ["The physical boundary of a network", "An operating system of a network", "A system designed to prevent unauthorised access", "A web browsing software"],
    correct: "3",
    exptext: "✅ A firewall is a system designed to prevent unauthorised access. 📌 A wall that stops fire is a wall that stops intruders. ❌ A browser only opens web pages."
  },
  35: {
    questext: "The altering of data so that it is not usable unless the changes are undone is called:",
    options: ["Biometrics", "Encryption", "Compression", "Ergonomics"],
    correct: "2",
    exptext: "✅ This is encryption, and a secret key reverses it. 📌 Encrypted data is cipher text. ❌ Compression only makes files smaller."
  },
  36: {
    questext: "A repair for a known software bug, usually available free on the Internet, is called a:",
    options: ["Patch", "Version", "Tutorial", "FAQ"],
    correct: "1",
    exptext: "✅ A patch is a piece of software that fixes or improves a program. 📌 Patch a hole to fix the bug. ❌ A version is a new release of the program."
  },
  37: {
    questext: "Which is the most common tool used to restrict access to a computer system?",
    options: ["Computer keys", "User logins", "Access-control software", "Passwords"],
    correct: "4",
    exptext: "✅ Passwords are the most common tool for restricting access. 📌 A password is the secret code to enter. ❌ Computer keys do not control access in a software sense."
  },
  38: {
    questext: "Consider the following statements:\n1. Authentication confirms the identity of a user.\n2. Authorization means confirming who the user is.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Authentication means proving identity. ❌ Statement 2 is wrong because authorization sets access rights after identity is known."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a thin gold padlock, a glowing shield over a laptop, and a faint globe with network lines" },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/1.png": { t: "fig", about: "Many small clouds labelled home, school, office, government, university, each joined by lines to one large central globe labelled Internet." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/2.png": { t: "fig", about: "A web page drawn as a card with a title, a blue underlined link and a picture link; arrows from each link point to two other pages." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/3.png": { t: "fig", about: "Two panels: a server at the top and a laptop at the bottom with a downward arrow labelled download, then the same picture with an upward arrow labelled upload." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/4.png": { t: "fig", about: "The web address http://www.example.com:80/path/to/myfile.html with five labelled brackets: http is protocol, www.example.com is domain name, 80 is port, path/to is path, myfile.html is file." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/5.png": { t: "fig", about: "A phone book picture: names such as example.com on the left with numeric addresses on the right, joined by lines, with the label domain name system." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/6.png": { t: "fig", about: "Six rounded badges in a row each with a different icon: com shopping bag, edu graduation cap, gov building, mil star, net network cable, org helping hands." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/7.png": { t: "fig", about: "A browser window with labelled parts: tab bar, address bar with a URL, home button, refresh button, and the page area." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/8.png": { t: "fig", about: "A keyboard picture with the keys F11, F5, Ctrl, W, T and Alt highlighted in different colours, each with a short action label under it." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/9.png": { t: "fig", about: "An e-mail writing window with fields To, Cc, Bcc, Subject, a text area and a paper-clip attachment, each field labelled." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ray Tomlinson inventor of email photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Internet_and_Computer_Security/10.png. a portrait of Ray Tomlinson, who sent the first e-mail",
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/11.png": { t: "fig", about: "Comparison of Cc and Bcc: an e-mail with three recipients where Cc names are visible to all and the Bcc name is hidden with a mask." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/12.png": { t: "fig", about: "A tree diagram with Malware at the top and branches Virus, Worm, Trojan, Spyware, Adware, Ransomware, each with a small icon." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/13.png": { t: "fig", about: "An e-mail with an attachment icon sending a bug-shaped virus into a computer, then the virus copying itself into three files." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/14.png": { t: "fig", about: "A shield labelled antivirus scanning a laptop, catching bug icons labelled virus, worm and Trojan." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/15.png": { t: "fig", about: "A fishing hook with an e-mail envelope as bait hanging above a person at a laptop, with labels fake e-mail and password stolen." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/16.png": { t: "fig", about: "A road split: the user types a correct address and the arrow is bent to a fake site, labelled pharming, beside a straight road to the real site." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/17.png": { t: "fig", about: "A castle-like picture with layers labelled firewall at the gate, password at the door, encryption in the vault, antivirus guard inside." },
  "images/Computer_Awareness/Computer/Internet_and_Computer_Security/18.png": { t: "fig", about: "Plain text hello going through a lock labelled key into scrambled cipher text, then through another key back to hello." }
});

/* CHANGE LOG
   - Updated the list of popular web browsers to Chrome, Safari, Firefox and Edge; Internet Explorer is no longer in use and Bolt is removed.
   - Described worms and Trojans as separate types of malware instead of calling them types of viruses, and removed the invented full form of the word virus.
   - Wrote that Hotmail is now called Outlook.com.
   - Described the Internet Explorer replacement as Microsoft Edge, without tying it to one version of Windows.
*/
