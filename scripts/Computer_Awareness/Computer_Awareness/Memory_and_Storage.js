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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Memory_and_Storage · 6 concept pages (+ overview) · 18 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "💾", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Memory and Storage",
    thumb: {
      image: "images/Computer_Awareness/Computer/Memory_and_Storage/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "COMPUTER",
      line2: "MEMORY",
      line3: "RAM • ROM • CACHE",
      badge: "FULL CLASS",
      ribbon: "FORMULAS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Computer Memory RAM ROM Cache | SSC CGL Computer Awareness",
      altTitles: ["RAM ROM Types Trick for SSC CGL", "Memory Units 1024 Trick for All Exams"],
      description: "Memory is one of the most asked topics in Computer Awareness. In this class we learn memory units, primary and secondary memory, cache, ROM and its types, RAM, SRAM, DRAM, virtual memory, disks and buses in a simple way.\n\n📌 IN THIS CLASS\n✅ Bit, nibble, byte and 1024 rule\n✅ Cache, RAM and ROM\n✅ PROM, EPROM and EEPROM\n✅ CD, DVD and flash memory\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ComputerAwareness #Memory",
      tags: ["computer memory", "RAM and ROM", "cache memory", "SRAM DRAM", "PROM EPROM EEPROM", "memory units", "nibble byte", "primary secondary memory", "virtual memory", "computer awareness", "SSC CGL computer", "computer tricks", "computer GK", "computer for all exams", "SSC CGL Tier 2", "computer MCQ", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "concept class", "Memory and Storage Co"],
      hashtags: ["SSCCGL", "ComputerAwareness", "Memory"],
      thumbText: "RAM ROM CACHE MEMORY",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "💾 New class is live: Computer Memory and Storage. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Units of Memory\n00:00 Primary Memory, Cache and Secondary Memory\n00:00 Read Only Memory and Its Types\n00:00 Random Access Memory\n00:00 Secondary Storage Devices\n00:00 Buses and Types of Memory by Material",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how a computer remembers things</u>. We will learn the units of memory, the main kinds of memory, and the devices where data is stored.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>6</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>18</b><span>Questions</span></div>
        <div class="cp-stat"><b>~30 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Units of Memory</b><br>Bit, nibble, byte and all the bigger units, with the easy rule of 1024.</li>
        <li><b>Primary Memory, Cache and Secondary Memory</b><br>How fast memory differs from large memory, and where cache memory sits.</li>
        <li><b>Read Only Memory and Its Types</b><br>ROM, PROM, EPROM and EEPROM, and how each one is written or erased.</li>
        <li><b>Random Access Memory</b><br>RAM, static RAM, dynamic RAM and virtual memory.</li>
        <li><b>Secondary Storage Devices</b><br>Magnetic, optical and flash storage, with the capacity of each disk.</li>
        <li><b>Buses and Types of Memory by Material</b><br>Address bus, data bus and control bus, and the three material groups of memory.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> memory questions such as nibble, 1024 units, volatile or non-volatile, and the types of ROM and RAM are repeated in almost every Staff Selection Commission paper.</div>
    `
  },
  2: {
    type: "concept", icon: "📏", accent: "#f59e0b", pauseTimer: true,
    title: "Units of Memory",
    html: `
      <p class="cp-lead">A computer remembers everything in zeros and ones. <u>Each zero or one is called a bit, and all bigger units are made from bits.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/1.png" alt="A staircase of boxes going up: Bit, Nibble (4 bits), Byte (8 bits), Kilobyte, Megabyte, Gi" data-caption="The units of memory rising step by step from a bit to a terabyte." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A bit is the smallest unit of data and has only two values, 0 and 1. A group of 4 bits is called a nibble, and a group of 8 bits is called a byte.</p>
      <p class="cp-lead">A byte is also known as an octet. After the byte, every next unit is 1024 times the one before it.</p>
      <table><thead><tr><th>Unit</th><th>Value</th></tr></thead><tbody><tr><td>8 bits</td><td>1 byte</td></tr><tr><td>1024 bytes</td><td>1 Kilobyte</td></tr><tr><td>1024 Kilobytes</td><td>1 Megabyte</td></tr><tr><td>1024 Megabytes</td><td>1 Gigabyte</td></tr><tr><td>1024 Gigabytes</td><td>1 Terabyte</td></tr><tr><td>1024 Terabytes</td><td>1 Petabyte</td></tr><tr><td>1024 Petabytes</td><td>1 Exabyte</td></tr><tr><td>1024 Exabytes</td><td>1 Zettabyte</td></tr><tr><td>1024 Zettabytes</td><td>1 Yottabyte</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/2.png" alt="A long ladder of units with the number 1024 on each rung and the names Kilobyte, Megabyte," data-caption="Each unit of memory is 1024 times bigger than the one below it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The rule is 1024, not 1000. So 1 Gigabyte is 1024 Megabytes, and one nibble is only 4 bits, not 8.</div>
      <div class="cp-note exam">Remember the order of units: Kilo, Mega, Giga, Tera, Peta, Exa, Zetta, Yotta.</div>
      <div class="cp-mnemonic">Kids Make Great Tea, Pour Every Zesty Yogurt: K, M, G, T, P, E, Z, Y.</div>
    `
  },
  3: {
    questext: "One nibble is equal to how many bits?",
    options: ["4", "8", "2", "16"],
    correct: "1",
    exptext: "One nibble is a group of 4 bits. Remember: nibble is a small bite, half of a byte. The number 8 is wrong because 8 bits make a byte."
  },
  4: {
    questext: "How many Megabytes are equal to 1 Gigabyte?",
    options: ["10", "100000", "20000", "1024"],
    correct: "4",
    exptext: "1 Gigabyte equals 1024 Megabytes. Remember: each unit is 1024 times the one below it. 100000 is wrong because computers use powers of two, not simple round numbers."
  },
  5: {
    questext: "Which of the following is equal to 1024 Kilobytes?",
    options: ["1 Gigabyte", "1 Megabyte", "1 Terabyte", "1 Kilobyte"],
    correct: "2",
    exptext: "1024 Kilobytes make 1 Megabyte. Remember: Kilo then Mega. A Gigabyte is wrong because it is 1024 Megabytes."
  },
  6: {
    type: "concept", icon: "⚡", accent: "#ec4899", pauseTimer: true,
    title: "Primary Memory, Cache and Secondary Memory",
    html: `
      <p class="cp-lead">A computer keeps data in two main places. <u>One is fast and small, and the other is slow and large.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/3.png" alt="A pyramid with four levels from top to bottom: Registers, Cache Memory, Primary Memory (RA" data-caption="The memory pyramid: higher levels are faster, and lower levels are larger." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Primary memory, also called main storage, is where data is kept for quick access by the processor. It is volatile, which means it loses its data when the power is off.</p>
      <p class="cp-lead">Cache memory is a small, very fast memory that keeps copies of data from frequently used main memory locations. It reduces the average time the processor takes to reach data.</p>
      <p class="cp-lead">Secondary memory, also called auxiliary storage, keeps programs and data on a long-term basis. The hard disk and the optical disks are common examples.</p>
      <table><thead><tr><th>Point</th><th>Primary memory</th><th>Secondary memory</th></tr></thead><tbody><tr><td>Access time</td><td>Faster</td><td>Slower</td></tr><tr><td>Storage capacity</td><td>Smaller</td><td>Higher</td></tr><tr><td>Cost per bit</td><td>High</td><td>Low</td></tr><tr><td>Data after power off</td><td>Lost</td><td>Kept</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/4.png" alt="CPU cache memory die photo" data-caption="A processor chip with the cache memory built close to the processing cores." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Cache memory is the fastest memory, even faster than RAM. But it is also the smallest.</div>
      <div class="cp-note exam">Cache is the memory with the shortest access time.</div>
      <div class="cp-mnemonic">Cache is cash in hand, the quickest to reach.</div>
    `
  },
  7: {
    questext: "Which of the following memories has the shortest access time?",
    options: ["Magnetic core memory", "Cache memory", "Random access memory", "Magnetic bubble memory"],
    correct: "2",
    exptext: "Cache memory is the fastest memory in a computer. Remember: cache is closest to the processor. Random access memory is tempting, but it is slower than cache."
  },
  8: {
    questext: "How does secondary memory compare with primary memory?",
    options: ["Faster, smaller capacity and higher cost per bit", "Faster, larger capacity and lower cost", "Slower, smaller capacity and higher cost", "Slower, larger capacity and lower cost per bit"],
    correct: "4",
    exptext: "Secondary memory is slower but larger and cheaper for each bit. Remember: slow, big, cheap. The faster option is wrong because speed belongs to primary memory."
  },
  9: {
    questext: "Where are programs and data kept on a long-term basis?",
    options: ["Secondary memory", "Cache memory", "Random access memory", "Register"],
    correct: "1",
    exptext: "Secondary memory keeps programs and data for the long term. Remember: secondary storage means second home that stays. Random access memory is wrong because it loses data when power is off."
  },
  10: {
    type: "concept", icon: "🔒", accent: "#06b6d4", pauseTimer: true,
    title: "Read Only Memory and Its Types",
    html: `
      <p class="cp-lead">Read only memory (ROM) is a storage medium used in computers and other electronic devices. <u>It is non-volatile, so its contents stay even after the power is off.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/5.png" alt="ROM BIOS chip on motherboard photo" data-caption="A ROM chip on a motherboard, which holds the start-up instructions of the computer." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">ROM only allows reading. Its data can be changed only slowly, with difficulty, or not at all. The Basic Input Output System (BIOS) is kept in ROM.</p>
      <p class="cp-lead">There are three types of ROM: PROM, EPROM and EEPROM. Each one is a little easier to change than the one before.</p>
      <p class="cp-lead">A ROM is programmed during manufacture, but a PROM is made blank and can be written only once, using a special device called a PROM programmer or burner.</p>
      <table><thead><tr><th>Type</th><th>Full name</th><th>How it is changed</th></tr></thead><tbody><tr><td>PROM</td><td>Programmable read only memory</td><td>Written only once</td></tr><tr><td>EPROM</td><td>Erasable programmable read only memory</td><td>Erased by ultraviolet light</td></tr><tr><td>EEPROM</td><td>Electrically erasable programmable read only memory</td><td>Erased by an electrical charge</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/6.png" alt="Three boxes in a row: PROM (write once), EPROM (erase with ultraviolet light), EEPROM (era" data-caption="How PROM, EPROM and EEPROM differ in the way they are written or erased." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">PROM can be written only once. EPROM and EEPROM can be erased, but EPROM needs ultraviolet light and EEPROM needs electricity.</div>
      <div class="cp-note exam">Flash memory was developed from EEPROM.</div>
      <div class="cp-mnemonic">U is for Ultraviolet and U is in EPROM's first step, E is for Electric in EEPROM.</div>
    `
  },
  11: {
    questext: "What is ROM?",
    options: ["Non-volatile memory that keeps its contents after power is off", "Volatile memory used for running programs", "A type of cache memory", "A type of printer"],
    correct: "1",
    exptext: "ROM is non-volatile, so it keeps its contents even when power is off. Remember: read only means safe to keep. Volatile is wrong because that describes random access memory."
  },
  12: {
    questext: "How many times can data be written on a PROM chip?",
    options: ["Unlimited times", "Twice", "Only once", "Never"],
    correct: "3",
    exptext: "A PROM is made blank and can be written only once. Remember: P for programmable once. Never is wrong because a ROM, not a PROM, is programmed in the factory."
  },
  13: {
    questext: "An EPROM chip is erased by exposing it to what?",
    options: ["Electric charge", "Heat", "Ultraviolet light", "Magnetic field"],
    correct: "3",
    exptext: "An EPROM is erased by ultraviolet light. Remember: E for erasable and U for ultraviolet. An electric charge is wrong because that erases an EEPROM."
  },
  14: {
    type: "concept", icon: "🔄", accent: "#eab308", pauseTimer: true,
    title: "Random Access Memory",
    html: `
      <p class="cp-lead">Random access memory (RAM) lets the computer store the data it is working on right now. <u>It keeps track of what is currently being processed.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/7.png" alt="RAM memory module stick photo" data-caption="A RAM module installed in the slot of a motherboard." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">RAM is volatile, so its data is lost when the power is turned off. It is also called read and write memory, because information can both be read from it and written on it.</p>
      <p class="cp-lead">The two main types of RAM are static RAM (SRAM) and dynamic RAM (DRAM). SRAM keeps its data as long as power is on and does not need to be refreshed. It is often used as cache memory.</p>
      <p class="cp-lead">In DRAM, the data keeps moving in and out and must be refreshed all the time to stay safe. Virtual memory is space on the hard disk that the processor uses as an extended RAM.</p>
      <table><thead><tr><th>Type</th><th>Refresh</th><th>Common use</th></tr></thead><tbody><tr><td>Static RAM</td><td>Not needed</td><td>Cache memory</td></tr><tr><td>Dynamic RAM</td><td>Needed again and again</td><td>Main memory</td></tr><tr><td>Virtual memory</td><td>Not applicable</td><td>Extends RAM using the hard disk</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/8.png" alt="Two boxes: SRAM (flip-flops, no refresh, fast) and DRAM (capacitors, refresh needed), with" data-caption="SRAM uses flip-flops and needs no refresh, while DRAM uses capacitors and must be refreshed." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not say that DRAM does not need to be refreshed. The D in DRAM means dynamic, and dynamic data keeps moving, so it needs refreshing.</div>
      <div class="cp-note exam">SRAM does not need refreshing and is used for cache, and ROM also does not need refreshing.</div>
    `
  },
  15: {
    questext: "Which of the following memories does not need to be refreshed?",
    options: ["Dynamic random access memory", "Static random access memory", "Magnetic bubble memory", "Virtual memory"],
    correct: "2",
    exptext: "Static RAM keeps its data without refreshing, as long as power is on. Remember: static means still. Dynamic RAM is wrong because it needs constant refreshing."
  },
  16: {
    questext: "Virtual memory is memory on which device that the CPU uses as an extended RAM?",
    options: ["Cache", "Read only memory", "Register", "Hard disk"],
    correct: "4",
    exptext: "Virtual memory is space on the hard disk that works as an extended RAM. Remember: virtual means pretend RAM. Cache is wrong because it is a small and very fast memory."
  },
  17: {
    questext: "Consider the following statements about random access memory:\n1. Static RAM does not need to be refreshed and is often used as cache memory.\n2. Data in dynamic RAM must be refreshed continuously to be kept.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "Both statements are correct. Static RAM holds data without refresh, and dynamic RAM needs constant refresh. Remember: static is still, dynamic is moving."
  },
  18: {
    type: "concept", icon: "💿", accent: "#fb7185", pauseTimer: true,
    title: "Secondary Storage Devices",
    html: `
      <p class="cp-lead">Secondary storage devices keep our files for a long time. <u>They are grouped into magnetic, optical and flash types.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/9.png" alt="hard disk drive internal view photo" data-caption="The inside of a hard disk drive, a magnetic secondary storage device." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Magnetic storage includes the magnetic tape, which is read in order, and the magnetic disk, such as the hard disk drive and the floppy disk drive.</p>
      <p class="cp-lead">Optical storage uses light to read data. It includes the compact disc, the digital versatile disc, the Blu-ray disc and the holographic versatile disc.</p>
      <p class="cp-lead">Flash memory is a non-volatile storage chip that can be erased and written again by electricity. Memory cards and pen drives use flash memory.</p>
      <table><thead><tr><th>Device</th><th>Type</th><th>Capacity</th></tr></thead><tbody><tr><td>Compact disc</td><td>Optical</td><td>700 Megabytes</td></tr><tr><td>Digital versatile disc</td><td>Optical</td><td>4.7 Gigabytes</td></tr><tr><td>Blu-ray disc</td><td>Optical</td><td>25 to 50 Gigabytes</td></tr><tr><td>Holographic versatile disc</td><td>Optical</td><td>3 to 5 Terabytes</td></tr><tr><td>Pen drive and memory card</td><td>Flash</td><td>Varies</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/10.png" alt="A bar picture with four bars rising in height: CD 700 MB, DVD 4.7 GB, BRD 25 to 50 GB, HVD" data-caption="Optical discs grow in capacity from the compact disc to the holographic versatile disc." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A printer is not a storage device, even though it connects to the computer.</div>
      <div class="cp-note exam">Capacities to remember: CD 700 Megabytes, DVD 4.7 Gigabytes.</div>
    `
  },
  19: {
    questext: "What is the storage capacity of a digital versatile disc?",
    options: ["4.7 Gigabytes", "700 Megabytes", "50 Gigabytes", "5 Terabytes"],
    correct: "1",
    exptext: "A digital versatile disc stores 4.7 Gigabytes. Remember: DVD is 4.7. A compact disc stores only 700 Megabytes, so that option is wrong."
  },
  20: {
    questext: "What is the storage capacity of a compact disc?",
    options: ["4.7 Gigabytes", "25 Gigabytes", "3 Terabytes", "700 Megabytes"],
    correct: "4",
    exptext: "A compact disc stores 700 Megabytes. Remember: CD is the smallest optical disc. 4.7 Gigabytes belongs to a digital versatile disc."
  },
  21: {
    questext: "Which of the following belongs to flash memory?",
    options: ["Magnetic tape", "Pen drive", "Optical disk", "Cache"],
    correct: "2",
    exptext: "A pen drive uses flash memory. Remember: flash is for small portable cards and drives. Magnetic tape is wrong because it stores data on magnetic material."
  },
  22: {
    type: "concept", icon: "🚌", accent: "#7c3aed", pauseTimer: true,
    title: "Buses and Types of Memory by Material",
    html: `
      <p class="cp-lead">A bus is a set of connections, such as cables or printed circuits, that many parts of a computer share to talk to each other. <u>There are three main buses.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/11.png" alt="A block diagram with CPU, memory and input output devices joined by three coloured lines: " data-caption="The three buses that carry addresses, data and control signals." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The address bus carries the memory addresses that the processor wants to reach. It is unidirectional, which means it goes one way only.</p>
      <p class="cp-lead">The data bus carries instructions and data to or from the processor, and it is bidirectional. The control bus carries orders and timing signals from the control unit to all parts, and it is also bidirectional.</p>
      <p class="cp-lead">Memory can also be grouped by the material used. Semiconductor memory includes RAM, ROM, EPROM and flash. Magnetic memory includes the hard disk, floppy disk and tape. Optical memory includes the compact disc, digital versatile disc and Blu-ray disc.</p>
      <table><thead><tr><th>Bus</th><th>Carries</th><th>Direction</th></tr></thead><tbody><tr><td>Address bus</td><td>Memory addresses</td><td>One way</td></tr><tr><td>Data bus</td><td>Instructions and data</td><td>Both ways</td></tr><tr><td>Control bus</td><td>Orders and signals</td><td>Both ways</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Memory_and_Storage/12.png" alt="motherboard bus lines circuit traces close up photo" data-caption="The fine printed lines on a motherboard that work as buses." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Only the address bus is one way. The data bus and the control bus both go in two directions.</div>
      <div class="cp-note exam">Semiconductor, magnetic and optical are the three material groups of memory.</div>
    `
  },
  23: {
    questext: "Which bus is unidirectional?",
    options: ["Data bus", "Address bus", "Control bus", "None of them"],
    correct: "2",
    exptext: "The address bus moves in one direction only, from the processor to memory. Remember: address goes out, never back. The data bus is wrong because it carries data in both directions."
  },
  24: {
    questext: "Which bus transfers instructions to or from the processor?",
    options: ["Address bus", "Control bus", "Data bus", "None of these"],
    correct: "3",
    exptext: "The data bus carries instructions and data to and from the processor. Remember: data bus carries data. The address bus carries only addresses."
  },
  25: {
    questext: "The hard disk, floppy disk and magnetic tape are examples of which type of memory by material?",
    options: ["Magnetic memory", "Semiconductor memory", "Optical memory", "Flash memory"],
    correct: "1",
    exptext: "These devices store data on magnetic material, so they are magnetic memory. Remember: disk and tape use magnets. Optical memory uses light, such as a compact disc."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Memory_and_Storage/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a RAM module, a small memory chip and a gold-lined stack of layers showing memory levels" },
  "images/Computer_Awareness/Computer/Memory_and_Storage/1.png": { t: "fig", about: "A staircase of boxes going up: Bit, Nibble (4 bits), Byte (8 bits), Kilobyte, Megabyte, Gigabyte, Terabyte, each step labelled with its name." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/2.png": { t: "fig", about: "A long ladder of units with the number 1024 on each rung and the names Kilobyte, Megabyte, Gigabyte, Terabyte, Petabyte, Exabyte, Zettabyte, Yottabyte." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/3.png": { t: "fig", about: "A pyramid with four levels from top to bottom: Registers, Cache Memory, Primary Memory (RAM), Secondary Memory (hard disk), with arrows for speed going up and size going down." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"CPU cache memory die photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Memory_and_Storage/4.png. a processor chip with cache blocks visible",
  "images/Computer_Awareness/Computer/Memory_and_Storage/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"ROM BIOS chip on motherboard photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Memory_and_Storage/5.png. a small rectangular chip on a motherboard",
  "images/Computer_Awareness/Computer/Memory_and_Storage/6.png": { t: "fig", about: "Three boxes in a row: PROM (write once), EPROM (erase with ultraviolet light), EEPROM (erase with electric charge), with an arrow showing growing flexibility." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"RAM memory module stick photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Memory_and_Storage/7.png. a RAM stick being placed in a motherboard slot",
  "images/Computer_Awareness/Computer/Memory_and_Storage/8.png": { t: "fig", about: "Two boxes: SRAM (flip-flops, no refresh, fast) and DRAM (capacitors, refresh needed), with the word volatile over both." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"hard disk drive internal view photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Memory_and_Storage/9.png. an open hard disk drive with its platter and arm",
  "images/Computer_Awareness/Computer/Memory_and_Storage/10.png": { t: "fig", about: "A bar picture with four bars rising in height: CD 700 MB, DVD 4.7 GB, BRD 25 to 50 GB, HVD 3 to 5 TB." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/11.png": { t: "fig", about: "A block diagram with CPU, memory and input output devices joined by three coloured lines: Address bus (one way), Data bus (two ways), Control bus (two ways)." },
  "images/Computer_Awareness/Computer/Memory_and_Storage/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"motherboard bus lines circuit traces close up photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Memory_and_Storage/12.png. fine printed lines on a motherboard"
});

/* CHANGE LOG
   - The units Zeta Byte and Yota Byte are written correctly as Zettabyte and Yottabyte, and the row '1024 XB' is corrected to 1024 Exabytes equal 1 Zettabyte.
   - EPROM is explained as erasable programmable read only memory (erased by ultraviolet light), not as electrically programmable ROM.
*/
