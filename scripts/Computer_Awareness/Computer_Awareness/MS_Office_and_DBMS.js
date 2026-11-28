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

/* Field: Computer_Awareness · Subject: Computer · Chapter: MS_Office_and_DBMS · 8 concept pages (+ overview) · 37 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "📊", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — MS Office and DBMS",
    thumb: {
      image: "images/Computer_Awareness/Computer/MS_Office_and_DBMS/thumbnail.png",
      banner: "COMPUTER AWARENESS 2026",
      line1: "MS OFFICE + DBMS",
      line2: "WORD • EXCEL",
      line3: "POWERPOINT • ACCESS",
      badge: "FULL CLASS",
      ribbon: "SHORTCUTS • TABS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "MS Office and DBMS Full Class | Word Excel PowerPoint Access | Computer",
      altTitles: ["MS Word Excel PowerPoint Shortcut Keys | Computer Awareness", "DBMS Keys SQL and MS Access Made Easy | Computer"],
      description: "MS Office and DBMS give sure marks in Computer Awareness. In this class you learn the tabs, tools, shortcut keys and database terms in simple words, with questions in exam style.\n\n📌 IN THIS CLASS\n✅ Programs of Microsoft Office\n✅ Word tools and shortcut keys\n✅ PowerPoint tabs and views\n✅ Excel formulas, functions and shortcuts\n✅ DBMS models and keys\n✅ SQL: DDL, DML, DCL\n✅ Practice questions with explanations\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#MSOffice #DBMS #SSCCGL",
      tags: ["ms office", "ms office shortcut keys", "ms word shortcut keys", "ms excel shortcut keys", "ms powerpoint", "dbms", "dbms keys", "sql ddl dml dcl", "ms access", "computer awareness", "computer for ssc cgl", "ssc cgl computer", "computer knowledge", "computer mcq", "microsoft office questions", "database management system", "excel functions", "word tabs and tools", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "MS Office and DBMS questions"],
      hashtags: ["MSOffice", "DBMS", "SSCCGL"],
      thumbText: "MS OFFICE AND DBMS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "📊 New class is live: MS Office and DBMS. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Computer Awareness — Full Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on Microsoft Office and on Database Management Systems</u>. We learn what Word, PowerPoint, Excel and Access do, the keys that save time, and the key ideas of databases. Almost every computer awareness paper has questions from this chapter.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>8</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>37</b><span>Questions</span></div>
        <div class="cp-stat"><b>~53 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Microsoft Office Suite</b><br>The programs in the suite, the cloud services around it, and the new features that exams ask about.</li>
        <li><b>Common Office Commands</b><br>Save and Save As, saving as a PDF, Undo and Redo, and page orientation.</li>
        <li><b>Microsoft Word</b><br>The tabs, and the tools such as Mail Merge, Thesaurus, Drop Cap and Bookmark.</li>
        <li><b>Microsoft Word Shortcut Keys</b><br>The most useful keys for selecting, formatting and checking a document.</li>
        <li><b>Microsoft PowerPoint</b><br>Tabs, slide views, slide master, hyperlinks and file types.</li>
        <li><b>Microsoft Excel</b><br>Workbook, worksheet, cell, formulas, functions, limits and keys.</li>
        <li><b>Database Management System</b><br>What a database is, the database models and the three levels of a database.</li>
        <li><b>Keys, SQL and Microsoft Access</b><br>Primary, candidate and foreign keys, the SQL language groups and the objects of Access.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> shortcut keys, tab names and database terms are asked in almost every paper, and each one is a direct fact that you can learn in minutes.</div>
    `
  },
  2: {
    type: "concept", icon: "🏢", accent: "#22c55e", pauseTimer: true,
    title: "Microsoft Office Suite",
    html: `
      <p class="cp-lead"><b>Microsoft Office</b> is a <u>suite of desktop applications, servers and services</u> for the Windows and Mac operating systems. It includes Word, Excel, PowerPoint, Outlook, OneNote, Access and Publisher.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/1.png" alt="Seven coloured app tiles in a grid labelled Word documents, Excel spreadsheets, PowerPoint" data-caption="The seven main programs of Microsoft Office and the kind of work each one does." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Program</th><th>Used for</th></tr></thead><tbody><tr><td>Word</td><td>Writing and formatting documents</td></tr><tr><td>Excel</td><td>Spreadsheets, calculations and charts</td></tr><tr><td>PowerPoint</td><td>Slide presentations</td></tr><tr><td>Outlook</td><td>E-mail and calendar</td></tr><tr><td>OneNote</td><td>Digital notes</td></tr><tr><td>Access</td><td>Databases</td></tr><tr><td>Publisher</td><td>Desktop publishing, such as brochures</td></tr></tbody></table>
      <p class="cp-lead">Microsoft Office is also sold as a subscription service, now called Microsoft 365. It gives the latest Office programs, plus online storage and technical support. Microsoft Azure is a set of cloud services used by developers to build, deploy and manage applications, and it was earlier called Windows Azure.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/2.png" alt="A cloud labelled Microsoft Azure with three layers inside: software as a service, platform" data-caption="Azure offers software, platform and infrastructure as services through the cloud." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Office 2016 added some features that exams still ask about. <b>Tell Me</b> is a box where you type what you want to do and quickly reach that feature. <b>Smart Lookup</b> brings Bing search results into the programs. Excel 2016 added new charts such as treemap, sunburst, waterfall, box plot and histogram, and PowerPoint gained the Morph transition.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/3.png" alt="A feature board with four cards: Tell Me box, Smart Lookup, New Excel charts, Morph transi" data-caption="Tell Me, Smart Lookup, new charts and the Morph transition were new in Office 2016." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Windows Vista is an operating system for personal computers, not a version of Microsoft Office. Valid Office versions are Office XP, Office 2007, Office 2010 and so on.</div>
      <div class="cp-mnemonic">Seven programs: Word, Excel, PowerPoint, Outlook, OneNote, Access, Publisher.</div>
    `
  },
  3: {
    questext: "Which of the following is not a valid version of Microsoft Office?",
    options: ["Office XP", "Office 2007", "Office Vista", "Office 2010"],
    correct: "3",
    exptext: "✅ Office Vista is not a version of Office. 📌 Vista was a version of Windows. ❌ Office XP, Office 2007 and Office 2010 are all real Office versions."
  },
  4: {
    questext: "Microsoft Office is a:",
    options: ["Shareware", "Public-domain software", "Open source software", "Application suite"],
    correct: "4",
    exptext: "✅ Microsoft Office is an application suite, because it is a group of application programs sold together. 📌 Suite means a set. ❌ Open source software gives its code free to everyone, which Office does not."
  },
  5: {
    questext: "Microsoft Azure was earlier known as:",
    options: ["Office Azure", "Windows Azure", "Live Cloud", "Windows Cloud"],
    correct: "2",
    exptext: "✅ Azure was earlier called Windows Azure. It is a set of cloud services used to build and manage applications. 📌 Windows came first, then Microsoft. ❌ The other names were never used."
  },
  6: {
    type: "concept", icon: "💾", accent: "#f59e0b", pauseTimer: true,
    title: "Common Office Commands",
    html: `
      <p class="cp-lead">Some commands work the same way in Word, Excel and PowerPoint. <u>Learn them once and use them everywhere.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/4.png" alt="A File menu with Save and Save As highlighted: Save with a note updates the same file, Sav" data-caption="Save updates the current file, and Save As makes a new copy with a different name or type." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody><tr><td>Save</td><td>Updates the last saved version of the file with what you see on screen</td></tr><tr><td>Save As</td><td>Saves your work as a new file with a different name or type, so you can keep several versions</td></tr><tr><td>Export or Save as PDF</td><td>Makes a PDF file that you can share or print</td></tr><tr><td>Undo</td><td>Reverses the most recent action</td></tr><tr><td>Redo</td><td>Brings back the action that Undo removed</td></tr></tbody></table>
      <p class="cp-lead"><b>Portrait</b> and <b>landscape</b> are the two <u>page orientations</u>. Portrait is the vertical mode, where the page is taller than it is wide, and it is used for letters and memos. Landscape is the horizontal mode, where the page is wider than it is tall.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/5.png" alt="Two paper sheets side by side: a tall one labelled portrait, vertical, and a wide one labe" data-caption="Portrait pages are tall and landscape pages are wide." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/6.png" alt="A Quick Access Toolbar strip at the top of a window with Save, Undo and Redo icons and a s" data-caption="The Quick Access Toolbar keeps Save, Undo and Redo within easy reach and can be customised." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not mix up Undo and Redo. Undo goes back one step, and Redo moves forward again after an Undo.</div>
      <div class="cp-mnemonic">Save keeps the Same file; Save As makes a New file.</div>
    `
  },
  7: {
    questext: "What does the Save As command do?",
    options: ["Saves the work under a different file name or type", "Updates the same file only", "Prints the file", "Closes the file"],
    correct: "1",
    exptext: "✅ Save As saves the work as a new file with a different name or type. 📌 As means as another file. ❌ Save only updates the existing file."
  },
  8: {
    questext: "Portrait and Landscape are types of:",
    options: ["Page size", "Page layout", "Page view", "Page orientation"],
    correct: "4",
    exptext: "✅ They are page orientations. Portrait is vertical, and landscape is horizontal. 📌 Orientation means the direction of the page. ❌ Page size means the paper size such as A4."
  },
  9: {
    questext: "Consider the following statements:\n1. The Save command updates the last saved version of a file.\n2. The Redo command reverses the most recent action.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Undo reverses, and Redo repeats what was undone. ❌ Statement 2 is wrong because Undo is the command that reverses the last action."
  },
  10: {
    type: "concept", icon: "📝", accent: "#ef4444", pauseTimer: true,
    title: "Microsoft Word",
    html: `
      <p class="cp-lead"><b>Microsoft Word</b> is a word processing program. Word 2016 has <u>nine tabs</u> on the ribbon: File, Home, Insert, Design, Layout, References, Mailings, Review and View. Its default file extension is .docx.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/7.png" alt="A Word ribbon strip with the nine tab names in order, each tab in a different colour." data-caption="The nine tabs of Word 2016, from File on the left to View on the right." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Tab</th><th>Some groups and tools</th></tr></thead><tbody><tr><td>Home</td><td>Clipboard, Font, Paragraph, Styles, Editing</td></tr><tr><td>Insert</td><td>Pages, Tables, Illustrations, Links, Comments, Header and Footer, Text, Symbols</td></tr><tr><td>Layout</td><td>Page Setup, Paragraph, Arrange</td></tr><tr><td>References</td><td>Table of Contents, Footnotes, Citations, Captions, Index</td></tr><tr><td>Mailings</td><td>Create, Start Mail Merge, Write and Insert Fields, Preview Results, Finish</td></tr><tr><td>Review</td><td>Proofing, Language, Comments, Tracking, Changes, Compare, Protect</td></tr><tr><td>View</td><td>Views, Show, Zoom, Window, Macros</td></tr></tbody></table>
      <p class="cp-lead">Word Count is in the <b>Proofing</b> group of the <b>Review</b> tab. <b>Mail Merge</b> creates many copies of one document by joining the main document to a data source, which is the mailing list. The <b>Thesaurus</b> tool gives synonyms and antonyms.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/8.png" alt="A mail merge picture: a letter template on the left, a table of names on the right labelle" data-caption="Mail Merge joins one letter template with a list of names to make many personal letters." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A <b>drop cap</b> begins a paragraph with a large dropped first capital letter. You can drop it up to 10 lines, and the default is 3 lines. A <b>bookmark</b> is a named place in a document that you can jump to quickly. <b>Print Preview</b> shows how the document will look when printed.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/9.png" alt="A paragraph with a large first letter dropped across three lines, with an arrow labelled d" data-caption="A drop cap is a large first letter that sinks into the paragraph, three lines deep by default." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The Home tab is not where Word Count lives; it is on the Review tab. Also, Windows is not a word processor. A word processor is used to type documents such as a biography.</div>
      <div class="cp-mnemonic">Review has Word Count, Thesaurus and Comments.</div>
    `
  },
  11: {
    questext: "In Word, the Word Count feature is available in the Proofing group under which tab?",
    options: ["Home", "Review", "Insert", "References"],
    correct: "2",
    exptext: "✅ Word Count is in the Proofing group of the Review tab. 📌 Review means check your work. ❌ The Home tab has the Font and Paragraph groups instead."
  },
  12: {
    questext: "Which tool lets you create a large number of documents by joining a main document with a data source?",
    options: ["Mail Merge", "Track Changes", "Page Margin", "Indentation"],
    correct: "1",
    exptext: "✅ Mail Merge does this. It is used for letters and labels that need different names. 📌 Merge means join. ❌ Track Changes records the edits made to a document."
  },
  13: {
    questext: "The Thesaurus tool in Word is used for:",
    options: ["Spelling suggestions", "Grammar options", "Synonyms and antonyms", "Page layout"],
    correct: "3",
    exptext: "✅ The Thesaurus gives synonyms and antonyms. 📌 A thesaurus is a book of similar words. ❌ Spelling suggestions come from the spell checker."
  },
  14: {
    questext: "Why is a drop cap used in a document?",
    options: ["To drop all capital letters", "To start each paragraph with a capital letter automatically", "To drop the numbers", "To begin a paragraph with a large dropped first capital letter"],
    correct: "4",
    exptext: "✅ A drop cap makes the first capital letter of a paragraph large and dropped. 📌 The letter drops down. ❌ It does not change all capital letters in the text."
  },
  15: {
    questext: "What is the maximum number of lines that you can set for a drop cap?",
    options: ["3", "10", "15", "20"],
    correct: "2",
    exptext: "✅ The maximum is 10 lines. 📌 The default is 3 and the limit is 10. ❌ The value 3 is only the default."
  },
  16: {
    type: "concept", icon: "⌨️", accent: "#8b5cf6", pauseTimer: true,
    title: "Microsoft Word Shortcut Keys",
    html: `
      <p class="cp-lead">Shortcut keys save time. Most of them use the <u>Ctrl key plus a letter</u>, so they are easy to learn in groups.</p>
      <table><thead><tr><th>To do this</th><th>Press</th></tr></thead><tbody><tr><td>Open</td><td>Ctrl + O</td></tr><tr><td>Save</td><td>Ctrl + S</td></tr><tr><td>Close</td><td>Ctrl + W</td></tr><tr><td>Cut, Copy, Paste</td><td>Ctrl + X, Ctrl + C, Ctrl + V</td></tr><tr><td>Select all</td><td>Ctrl + A</td></tr><tr><td>Bold, Italic, Underline</td><td>Ctrl + B, Ctrl + I, Ctrl + U</td></tr><tr><td>Centre, Left, Right, Justify</td><td>Ctrl + E, Ctrl + L, Ctrl + R, Ctrl + J</td></tr><tr><td>Undo and Redo</td><td>Ctrl + Z and Ctrl + Y</td></tr><tr><td>Spelling and grammar check</td><td>F7</td></tr><tr><td>Copyright symbol</td><td>Alt + Ctrl + C</td></tr><tr><td>Page break</td><td>Ctrl + Enter</td></tr><tr><td>Replace</td><td>Ctrl + H</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/10.png" alt="A keyboard picture with the keys A, B, I, U, J, S, W, Z, Y highlighted and a small action " data-caption="The most used Ctrl plus letter shortcut keys of Word, each with its action." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Pressing the <b>F8</b> key once starts <u>extended selection mode</u>, and EXT shows on the status bar. Pressing it two times selects a word, three times a sentence, four times a paragraph and five times the whole document. The Esc key turns the mode off. Ctrl + Shift + F8 starts the rectangular, or column, selection mode.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/11.png" alt="A staircase of five steps labelled F8 once: start selection, twice: word, three times: sen" data-caption="Each extra press of F8 selects a bigger part of the text, from a word to the whole document." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Ctrl + J justifies text, but Ctrl + 1 does not. Also, Ctrl + W closes the document, but Alt + F4 closes the whole program.</div>
      <div class="cp-mnemonic">B-I-U: Bold, Italic, Underline; E-L-R-J: Centre, Left, Right, Justify.</div>
    `
  },
  17: {
    questext: "Which key combination is used to select the entire document in Word?",
    options: ["Ctrl + A", "Alt + F5", "Shift + A", "Ctrl + K"],
    correct: "1",
    exptext: "✅ Ctrl plus A selects the whole document. 📌 A means All. ❌ Ctrl plus K is used to insert a hyperlink."
  },
  18: {
    questext: "What is the shortcut key to justify the selected text?",
    options: ["Ctrl + 1", "Ctrl + J", "Ctrl + U", "Ctrl + Alt + K"],
    correct: "2",
    exptext: "✅ Ctrl plus J justifies the text. 📌 J means Justify. ❌ Ctrl plus U underlines the text."
  },
  19: {
    questext: "Which shortcut key is used to check spelling and grammar in Word?",
    options: ["F1", "F2", "F7", "F9"],
    correct: "3",
    exptext: "✅ F7 starts the spelling and grammar check. 📌 Seven for spelling. ❌ F1 opens the help window."
  },
  20: {
    questext: "Which shortcut key creates the copyright symbol in Word?",
    options: ["Alt + C", "Ctrl + C", "Ctrl + Shift + C", "Alt + Ctrl + C"],
    correct: "4",
    exptext: "✅ Alt plus Ctrl plus C inserts the copyright symbol. 📌 C stands for copyright. ❌ Ctrl plus C only copies the selected text."
  },
  21: {
    questext: "Consider the following statements about the F8 key in Word:\n1. Pressing F8 once starts the extended selection mode, shown as EXT on the status bar.\n2. Pressing F8 three times selects the entire document.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Three presses select a sentence, and five presses select the whole document. ❌ Statement 2 is wrong because three presses select only a sentence."
  },
  22: {
    type: "concept", icon: "🎞️", accent: "#14b8a6", pauseTimer: true,
    title: "Microsoft PowerPoint",
    html: `
      <p class="cp-lead"><b>PowerPoint</b> is a presentation program. A page of a presentation is called a <u>slide</u>, and slides are in landscape orientation by default. Its default file extension is .pptx.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/12.png" alt="A slide thumbnail with a title and a picture, and an arrow pointing to a screen labelled s" data-caption="PowerPoint turns slides with text, pictures and animation into a slide show." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Tab</th><th>What it does</th></tr></thead><tbody><tr><td>Home</td><td>Clipboard, Slides, Font, Paragraph, Drawing, Editing; new slides are added in the Slides group</td></tr><tr><td>Insert</td><td>Adds pictures, shapes, charts, links, text boxes, video and more</td></tr><tr><td>Design</td><td>Themes, variants and slide size</td></tr><tr><td>Transitions</td><td>How one slide changes to the next</td></tr><tr><td>Animations</td><td>Movement of text and objects on a slide</td></tr><tr><td>Slide Show</td><td>How the presentation is shown</td></tr><tr><td>Review</td><td>Spelling and comments</td></tr><tr><td>View</td><td>Different ways to see the presentation</td></tr></tbody></table>
      <p class="cp-lead">The <b>Slide Sorter</b> view shows every slide as a small thumbnail, so it is the best view for rearranging slides. The <b>Slide Master</b> is the place where you set fonts and logos once, and they apply to all slides. The Header and Footer button is in the Text group of the Insert tab.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/13.png" alt="A grid of nine small slide thumbnails with an arrow dragging one slide to a new place, lab" data-caption="Slide Sorter view shows all slides together, so they are easy to drag into a new order." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A <b>hyperlink</b> is a connection from one slide to another slide, to a slide in another presentation, to an e-mail address, a web page or a file. The maximum zoom of a slide is 400 percent. The Esc key ends the slide show.</p>
      <div class="cp-note trap">Slides are in landscape orientation, but notes pages, outlines and handouts are in portrait orientation by default. Also, the Esc key ends a slide show; it does not move to the next slide.</div>
      <div class="cp-mnemonic">Sorter sorts; Master controls all slides.</div>
    `
  },
  23: {
    questext: "In PowerPoint, the Header and Footer button on the Insert tab is found in which group?",
    options: ["Illustrations group", "Object group", "Text group", "Tables group"],
    correct: "3",
    exptext: "✅ It is in the Text group of the Insert tab. 📌 Headers and footers are made of text. ❌ The Illustrations group has pictures and shapes."
  },
  24: {
    questext: "What is the maximum zoom percent allowed in PowerPoint?",
    options: ["100 percent", "200 percent", "300 percent", "400 percent"],
    correct: "4",
    exptext: "✅ The maximum is 400 percent. 📌 Four times the normal size. ❌ The value 100 percent is the normal size."
  },
  25: {
    questext: "Which PowerPoint view shows each slide as a thumbnail and is useful for rearranging slides?",
    options: ["Slide Show", "Slide Sorter", "Slide Master", "Notes Page"],
    correct: "2",
    exptext: "✅ Slide Sorter view does this. 📌 Sorter helps to sort slides. ❌ Slide Master is used to set the common design of all slides."
  },
  26: {
    questext: "In a slide show, which of the following will not advance the slides?",
    options: ["Esc key", "Spacebar", "Enter key", "Mouse button"],
    correct: "1",
    exptext: "✅ The Esc key will not move to the next slide; it ends the slide show. 📌 Esc means escape from the show. ❌ The spacebar, Enter key and mouse click all move to the next slide."
  },
  27: {
    questext: "In PowerPoint, which item is a connection from one slide to another slide, a web page, an e-mail address or a file?",
    options: ["Hyphenation", "Header", "Hyperlink", "Footer"],
    correct: "3",
    exptext: "✅ It is a hyperlink. 📌 Hyper means jump. ❌ A header or footer is repeated text at the top or bottom of a slide."
  },
  28: {
    type: "concept", icon: "📈", accent: "#ec4899", pauseTimer: true,
    title: "Microsoft Excel",
    html: `
      <p class="cp-lead"><b>Microsoft Excel</b> is a spreadsheet program. It keeps data in rows and columns, makes charts and does calculations. Excel 2016 has <u>eight tabs</u>: File, Home, Insert, Page Layout, Formulas, Data, Review and View. Its default file extension is .xlsx.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/14.png" alt="A spreadsheet grid with column letters A to E, row numbers 1 to 5, the cell B3 highlighted" data-caption="The main parts of an Excel window: columns, rows, active cell, formula bar and sheet tabs." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Cell</td><td>The box where a row and a column meet; it can hold a number, text or a formula</td></tr><tr><td>Worksheet</td><td>One spreadsheet of rows and columns</td></tr><tr><td>Workbook</td><td>A collection of worksheets</td></tr><tr><td>Formula bar</td><td>Shows the contents of the active cell</td></tr><tr><td>Sheet tab</td><td>At the bottom of the window, used to move from one worksheet to another</td></tr><tr><td>Function</td><td>A built-in formula, such as SUM</td></tr><tr><td>Range</td><td>A group of cells, written like A1:A3</td></tr></tbody></table>
      <p class="cp-lead">Every Excel formula starts with the <b>equals sign (=)</b>. A comma separates the arguments of a function. A worksheet has 1,048,576 rows and 16,384 columns, and the zoom range is 10 to 400 percent. A cell can hold up to 32,767 characters.</p>
      <table><thead><tr><th>Function</th><th>Use</th></tr></thead><tbody><tr><td>SUM</td><td>Adds the values in cells</td></tr><tr><td>IF</td><td>Gives one value if a condition is true and another if it is false</td></tr><tr><td>LOOKUP</td><td>Finds a value in one row or column and gives the value in the same position of another</td></tr><tr><td>MATCH</td><td>Gives the position of an item in a range</td></tr><tr><td>CHOOSE</td><td>Picks one value from a list using an index number</td></tr><tr><td>DATE</td><td>Gives the serial number of a date</td></tr><tr><td>DAYS</td><td>Gives the number of days between two dates</td></tr><tr><td>FIND</td><td>Gives the starting position of one text inside another</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/15.png" alt="Six function cards labelled SUM adds, IF decides, LOOKUP finds, MATCH gives position, CHOO" data-caption="The common Excel functions and the one job that each of them does." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">On the Data tab, <b>Filter</b> shows only the rows that meet your condition and hides the others, while <b>Sort</b> only changes the order. <b>Go To Special</b> can select all cells that contain formulas. <b>Freeze Panes</b>, in the View tab, keeps chosen rows or columns visible while you scroll.</p>
      <table><thead><tr><th>To do this</th><th>Press</th></tr></thead><tbody><tr><td>Hide the selected rows</td><td>Ctrl + 9</td></tr><tr><td>Hide the selected columns</td><td>Ctrl + 0</td></tr><tr><td>Edit the active cell</td><td>F2</td></tr><tr><td>Next sheet and previous sheet</td><td>Ctrl + Page Down and Ctrl + Page Up</td></tr><tr><td>Make a chart on a new sheet</td><td>F11</td></tr><tr><td>Calculate all worksheets</td><td>F9</td></tr><tr><td>Enter the current date</td><td>Ctrl + semicolon</td></tr><tr><td>Open the Format Cells box</td><td>Ctrl + 1</td></tr><tr><td>Switch absolute and relative references</td><td>F4</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/16.png" alt="A grid with rows 3 and 4 hidden (row numbers jump from 2 to 5) and the label Ctrl plus 9, " data-caption="Ctrl plus 9 hides the selected rows, and Ctrl plus 0 hides the selected columns." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Sort and Filter are different. Sort rearranges the data, but Filter hides the rows that do not match. To limit what you see, use Filter.</div>
      <div class="cp-mnemonic">Nine hides Rows, Zero hides columns: Ctrl plus 9 and Ctrl plus 0.</div>
    `
  },
  29: {
    questext: "If you wish to limit what you see on an Excel worksheet, which data function would you use?",
    options: ["Sort", "Filter", "Conditional format", "Data analysis"],
    correct: "2",
    exptext: "✅ Filter shows only the records that meet your condition. 📌 A filter lets some things pass and stops others. ❌ Sort only changes the order of the data."
  },
  30: {
    questext: "Which Excel feature lets you select all cells that contain formulas?",
    options: ["Find", "Replace", "Go To", "Go To Special"],
    correct: "4",
    exptext: "✅ Go To Special can select cells by type, including all formulas. 📌 Special means special kinds of cells. ❌ Find searches for text, but it does not select by cell type."
  },
  31: {
    questext: "Which key combination hides the selected rows in Excel?",
    options: ["Ctrl + D", "Ctrl + H", "Ctrl + 9", "Ctrl + 10"],
    correct: "3",
    exptext: "✅ Ctrl plus 9 hides the selected rows. 📌 Ctrl plus 0 hides the selected columns. ❌ Ctrl plus H opens the Replace box."
  },
  32: {
    questext: "With which symbol does every Excel formula start?",
    options: ["=", "%", "+", "@"],
    correct: "1",
    exptext: "✅ Every formula starts with the equals sign. 📌 Equals tells Excel to calculate. ❌ The plus sign can start a formula in some cases, but equals is the standard symbol."
  },
  33: {
    questext: "What do we call the intersection of a row and a column in a spreadsheet?",
    options: ["Formula", "Worksheet", "Address", "Cell"],
    correct: "4",
    exptext: "✅ A cell is the place where a row and a column meet. 📌 Cell A1 is where column A meets row 1. ❌ An address is only the name of a cell."
  },
  34: {
    questext: "In Excel, a workbook is a collection of:",
    options: ["Page set-ups", "Buttons", "Worksheets", "Charts"],
    correct: "3",
    exptext: "✅ A workbook is a collection of worksheets. 📌 A book has pages, and a workbook has sheets. ❌ Charts can be placed in sheets but they do not define a workbook."
  },
  35: {
    questext: "A built-in mathematical formula included in Excel is called a:",
    options: ["Cell", "Function", "Formula", "Range"],
    correct: "2",
    exptext: "✅ A function is a built-in formula such as SUM or IF. 📌 Function means a ready-made calculation. ❌ A formula is one that you write yourself."
  },
  36: {
    type: "concept", icon: "🗄️", accent: "#3b82f6", pauseTimer: true,
    title: "Database Management System",
    html: `
      <p class="cp-lead">A <b>Database Management System (DBMS)</b> is a collection of linked data and a set of programs to reach that data in an easy and fast way. It controls the <u>organisation, storage, retrieval, security and integrity</u> of data in a database.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/17.png" alt="Three stacked boxes: users at the top, DBMS in the middle with labels store, retrieve, sec" data-caption="A DBMS stands between the users and the stored data and controls how data is stored and read." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">There are four database models: the <b>network</b>, <b>hierarchical</b>, <b>relational</b> and <b>object-oriented</b> models. The relational model, invented by E. F. Codd, is the most widely used. It stores data in tables, and it has replaced most older hierarchical and network databases because it is easier to understand and use.</p>
      <table><thead><tr><th>Model</th><th>Main idea</th></tr></thead><tbody><tr><td>Hierarchical</td><td>Data in a tree, with parents and children</td></tr><tr><td>Network</td><td>Data linked in a web of many connections</td></tr><tr><td>Relational</td><td>Data in tables joined by common fields</td></tr><tr><td>Object-oriented</td><td>Data stored as objects</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/18.png" alt="Four small diagrams: a tree for hierarchical, a web of nodes for network, a set of linked " data-caption="The four database models drawn as a tree, a web, linked tables and objects." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The general design of a DBMS is called the <b>ANSI/SPARC architecture</b>, and it has three levels. The <u>external level</u> is what each user sees. The <u>conceptual level</u> shows all the data and their relations for the whole database. The <u>internal level</u> is closest to physical storage and shows how data is stored.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/19.png" alt="Three horizontal layers from top to bottom: External view (user), Conceptual view (logical" data-caption="The three levels of a database: what the user sees, the whole logical design, and the physical storage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not confuse the levels. The external level is the highest, the internal level is the lowest and is nearest to the disk.</div>
      <div class="cp-mnemonic">External Users, Conceptual whole, Internal storage.</div>
    `
  },
  37: {
    questext: "What is the full form of DBMS?",
    options: ["Database Maintain System", "Desktop Marketing System", "Database Management System", "Durable Management System"],
    correct: "3",
    exptext: "✅ DBMS stands for Database Management System. 📌 It manages a database. ❌ The other options use made-up words."
  },
  38: {
    questext: "The most widely used type of database management system is the:",
    options: ["Relational database", "Flat database", "Network database", "Hierarchical database"],
    correct: "1",
    exptext: "✅ The relational database is the most widely used. It stores data in tables and was invented by E. F. Codd. 📌 Tables are easy to understand. ❌ Hierarchical and network databases were mostly replaced by it."
  },
  39: {
    questext: "Which diagram graphically shows the interrelationship among entities in a database?",
    options: ["Data flow diagram", "Entity-relationship diagram", "Control flow diagram", "Sequence diagram"],
    correct: "2",
    exptext: "✅ An entity-relationship diagram shows entities and how they are related. 📌 Its name tells its job. ❌ A data flow diagram shows how data moves through a system."
  },
  40: {
    questext: "In the three-level architecture of a DBMS, which level is closest to the physical storage?",
    options: ["External level", "Conceptual level", "Logical level", "Internal level"],
    correct: "4",
    exptext: "✅ The internal level is closest to the physical storage. It shows how data is stored. 📌 Internal means inside the disk. ❌ The conceptual level is also called the logical level."
  },
  41: {
    type: "concept", icon: "🔑", accent: "#f97316", pauseTimer: true,
    title: "Keys, SQL and Microsoft Access",
    html: `
      <p class="cp-lead">A <b>key</b> helps to identify records in a table. A <u>primary key</u> uniquely identifies each record in a table. A <u>candidate key</u> is a field, or the smallest group of fields, that can uniquely identify each record. A <u>foreign key</u> is a primary key of one table that appears as a field in another table.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/20.png" alt="Two tables: Students with a primary key column Roll Number, and Marks with a column Roll N" data-caption="A foreign key is the primary key of one table appearing in another table to link them." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead"><b>Structured Query Language (SQL)</b> is the language used to get and manage data in a relational database. Its commands are in groups, and its constraints keep the data correct.</p>
      <table><thead><tr><th>Group</th><th>Meaning</th><th>Examples</th></tr></thead><tbody><tr><td>DDL, Data Definition Language</td><td>Defines the structure of the database</td><td>Create, Alter, Drop</td></tr><tr><td>DML, Data Manipulation Language</td><td>Reads and changes the data</td><td>Select, Insert, Update, Delete</td></tr><tr><td>DCL, Data Control Language</td><td>Gives and takes back user access</td><td>Grant, Revoke</td></tr></tbody></table>
      <table><thead><tr><th>Constraint</th><th>What it ensures</th></tr></thead><tbody><tr><td>NOT NULL</td><td>A column cannot hold an empty value</td></tr><tr><td>UNIQUE</td><td>Every row has a different value in the column</td></tr><tr><td>CHECK</td><td>A value must meet a given condition</td></tr><tr><td>DEFAULT</td><td>A column gets a default value</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/21.png" alt="Three coloured boxes labelled DDL build the tables, DML use the data, DCL control the acce" data-caption="DDL builds the structure, DML works with the data and DCL controls who can use it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead"><b>Microsoft Access</b> is a database program of Office. In an Access table, a row is a <u>record</u>, and a column is a <u>field</u>. The objects of an Access database are tables, queries, forms, reports, macros and modules. A <b>query</b> is used to get certain records. Newer Access versions save files as .accdb, and the older Access project file is .adp.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/MS_Office_and_DBMS/22.png" alt="An Access window with a navigation pane listing Tables, Queries, Forms, Reports, Macros an" data-caption="An Access database holds tables, queries, forms, reports, macros and modules." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A worksheet is an Excel object, not an Access object. Access objects are tables, queries, forms, reports, macros and modules.</div>
      <div class="cp-mnemonic">Row is a Record, Column is a Field; Q is for Query.</div>
    `
  },
  42: {
    questext: "Which database key uniquely identifies a record within a table?",
    options: ["Foreign key", "Secondary key", "Primary key", "Relational key"],
    correct: "3",
    exptext: "✅ A primary key uniquely identifies each record in a table. 📌 Primary means the main identifier. ❌ A foreign key only links to another table."
  },
  43: {
    questext: "A row in an Access table is also known as a:",
    options: ["Field", "Record", "Data", "Type"],
    correct: "2",
    exptext: "✅ A row is a record, and it holds all the data items of one entity. 📌 Row and record both start with R. ❌ A field is a column."
  },
  44: {
    questext: "Which of the following is not a type of Microsoft Access database object?",
    options: ["Worksheet", "Table", "Module", "Macro"],
    correct: "1",
    exptext: "✅ A worksheet is not an Access object. 📌 Worksheets belong to Excel. ❌ Tables, modules and macros are all Access objects."
  },
  45: {
    questext: "Which feature of a database language allows us to get certain records from a database?",
    options: ["Forms", "Reports", "Tables", "Query"],
    correct: "4",
    exptext: "✅ A query allows us to get certain records from a database. 📌 Query means ask. ❌ A table only stores the records."
  },
  46: {
    questext: "Consider the following statements about SQL:\n1. Data Definition Language is used to create and change the structure of tables.\n2. Data Control Language is used to select records from tables.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 DCL controls access with Grant and Revoke. ❌ Statement 2 is wrong because selecting records is done with a DML command called Select."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a sleek laptop showing a spreadsheet grid, a thin gold database cylinder, and a tidy stack of document pages" },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/1.png": { t: "fig", about: "Seven coloured app tiles in a grid labelled Word documents, Excel spreadsheets, PowerPoint presentations, Outlook e-mail, OneNote notes, Access databases, Publisher publications." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/2.png": { t: "fig", about: "A cloud labelled Microsoft Azure with three layers inside: software as a service, platform as a service, infrastructure as a service, and developers connecting from below." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/3.png": { t: "fig", about: "A feature board with four cards: Tell Me box, Smart Lookup, New Excel charts, Morph transition, each with a small icon and a one-line label." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/4.png": { t: "fig", about: "A File menu with Save and Save As highlighted: Save with a note updates the same file, Save As with a note makes a new file with a new name or type." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/5.png": { t: "fig", about: "Two paper sheets side by side: a tall one labelled portrait, vertical, and a wide one labelled landscape, horizontal." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/6.png": { t: "fig", about: "A Quick Access Toolbar strip at the top of a window with Save, Undo and Redo icons and a small down arrow for customising." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/7.png": { t: "fig", about: "A Word ribbon strip with the nine tab names in order, each tab in a different colour." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/8.png": { t: "fig", about: "A mail merge picture: a letter template on the left, a table of names on the right labelled data source, and three finished letters with different names coming out." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/9.png": { t: "fig", about: "A paragraph with a large first letter dropped across three lines, with an arrow labelled drop cap, 3 lines by default." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/10.png": { t: "fig", about: "A keyboard picture with the keys A, B, I, U, J, S, W, Z, Y highlighted and a small action label above each key." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/11.png": { t: "fig", about: "A staircase of five steps labelled F8 once: start selection, twice: word, three times: sentence, four times: paragraph, five times: whole document." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/12.png": { t: "fig", about: "A slide thumbnail with a title and a picture, and an arrow pointing to a screen labelled slide show." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/13.png": { t: "fig", about: "A grid of nine small slide thumbnails with an arrow dragging one slide to a new place, labelled slide sorter view." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/14.png": { t: "fig", about: "A spreadsheet grid with column letters A to E, row numbers 1 to 5, the cell B3 highlighted, a formula bar above, and sheet tabs at the bottom." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/15.png": { t: "fig", about: "Six function cards labelled SUM adds, IF decides, LOOKUP finds, MATCH gives position, CHOOSE picks, DAYS counts, each with a small icon." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/16.png": { t: "fig", about: "A grid with rows 3 and 4 hidden (row numbers jump from 2 to 5) and the label Ctrl plus 9, and columns C hidden with the label Ctrl plus 0." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/17.png": { t: "fig", about: "Three stacked boxes: users at the top, DBMS in the middle with labels store, retrieve, secure, and a database cylinder at the bottom." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/18.png": { t: "fig", about: "Four small diagrams: a tree for hierarchical, a web of nodes for network, a set of linked tables for relational, a group of boxes with methods for object-oriented." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/19.png": { t: "fig", about: "Three horizontal layers from top to bottom: External view (user), Conceptual view (logical), Internal view (physical), with a disk at the bottom." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/20.png": { t: "fig", about: "Two tables: Students with a primary key column Roll Number, and Marks with a column Roll Number marked foreign key, joined by an arrow." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/21.png": { t: "fig", about: "Three coloured boxes labelled DDL build the tables, DML use the data, DCL control the access, each with a small icon and example words." },
  "images/Computer_Awareness/Computer/MS_Office_and_DBMS/22.png": { t: "fig", about: "An Access window with a navigation pane listing Tables, Queries, Forms, Reports, Macros and Modules, and a table open on the right with one row marked record and one column marked field." }
});

/* CHANGE LOG
   - Wrote the Excel worksheet size as 1,048,576 rows by 16,384 columns. The source also says 256 columns and 65,536 rows, which is the limit of very old versions only.
   - Wrote that pressing F8 three times selects a sentence, and that the Escape key turns off extended selection mode. One source answer marks the Delete key as well.
   - Wrote that notes pages, outlines and handouts in PowerPoint are in portrait orientation by default; the source answer says landscape, which is wrong. Slides themselves are in landscape.
   - Wrote that the Office subscription service is now called Microsoft 365, and removed the claim that Office 2016 is the current version.
   - Added that the file type .accdb is used by newer versions of Access, and that the .adp project file is the older type used with Microsoft SQL Server.
*/
