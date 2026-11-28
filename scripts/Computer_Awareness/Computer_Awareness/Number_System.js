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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Number_System · 5 concept pages (+ overview) · 17 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔢", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Number System",
    thumb: {
      image: "images/Computer_Awareness/Computer/Number_System/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "NUMBER",
      line2: "SYSTEM",
      line3: "BINARY • HEX",
      badge: "FULL CLASS",
      ribbon: "FORMULAS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Number System Binary Octal Hexadecimal | SSC CGL Computer",
      altTitles: ["Binary to Decimal Conversion Trick", "Number System Conversion in 1 Minute"],
      description: "Number system conversion questions are easy marks in Computer Awareness. In this class we learn decimal, binary, octal and hexadecimal numbers, conversion between them, and the computer codes ASCII and EBCDIC with simple steps and examples.\n\n📌 IN THIS CLASS\n✅ Base of each number system\n✅ Binary to decimal\n✅ Decimal to binary\n✅ Octal and hexadecimal shortcuts\n✅ ASCII and EBCDIC\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #NumberSystem #ComputerAwareness",
      tags: ["number system", "binary to decimal", "decimal to binary", "hexadecimal number system", "octal number system", "number system conversion", "base of number system", "ASCII EBCDIC", "computer awareness", "SSC CGL computer", "computer tricks", "computer GK", "computer for all exams", "SSC CGL Tier 2", "computer MCQ", "binary conversion trick", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "Number System Computer tricks"],
      hashtags: ["SSCCGL", "NumberSystem", "ComputerAwareness"],
      thumbText: "NUMBER SYSTEM CONVERSION",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🔢 New class is live: Number System. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Number Systems and Base\n00:00 Binary, Hexadecimal and Any Base to Decimal\n00:00 Decimal to Binary\n00:00 Octal and Hexadecimal to Binary and Back\n00:00 Computer Codes: ASCII and EBCDIC",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how a computer counts</u>. We will learn the four number systems and how to change a number from one system to another, with small examples that you can solve in your head.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>5</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>17</b><span>Questions</span></div>
        <div class="cp-stat"><b>~27 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Number Systems and Base</b><br>What the base of a number system means, and the full table for decimal, binary, octal and hexadecimal.</li>
        <li><b>Binary, Hexadecimal and Any Base to Decimal</b><br>The place value method, shown with worked examples.</li>
        <li><b>Decimal to Binary</b><br>The method of repeated division by two, and how to read the answer.</li>
        <li><b>Octal and Hexadecimal to Binary and Back</b><br>Changing numbers by grouping bits in threes and in fours.</li>
        <li><b>Computer Codes: ASCII and EBCDIC</b><br>How letters and symbols are stored as numbers.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> conversion questions, such as binary to decimal and the base of each system, appear in nearly every Staff Selection Commission computer section, and each one can be solved in under a minute.</div>
    `
  },
  2: {
    type: "concept", icon: "🔟", accent: "#f59e0b", pauseTimer: true,
    title: "Number Systems and Base",
    html: `
      <p class="cp-lead">A number system is a way of writing numbers using a fixed set of digits. <u>The number of digits used, counting zero, is called the base or the radix.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/1.png" alt="Four cards in a row: Decimal (base 10, digits 0 to 9), Binary (base 2, digits 0 and 1), Oc" data-caption="The four number systems, each with its base and its digits." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">In the decimal system the base is ten, because it uses ten digits from 0 to 9. The binary system has base two, with only the digits 0 and 1. The octal system has base eight, with digits 0 to 7.</p>
      <p class="cp-lead">The hexadecimal system has base sixteen. It uses the digits 0 to 9 and then the letters A to F, where A is 10, B is 11, C is 12, D is 13, E is 14 and F is 15.</p>
      <table><thead><tr><th>Decimal</th><th>Binary</th><th>Octal</th><th>Hexadecimal</th></tr></thead><tbody><tr><td>0</td><td>0000</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0001</td><td>1</td><td>1</td></tr><tr><td>2</td><td>0010</td><td>2</td><td>2</td></tr><tr><td>3</td><td>0011</td><td>3</td><td>3</td></tr><tr><td>4</td><td>0100</td><td>4</td><td>4</td></tr><tr><td>5</td><td>0101</td><td>5</td><td>5</td></tr><tr><td>6</td><td>0110</td><td>6</td><td>6</td></tr><tr><td>7</td><td>0111</td><td>7</td><td>7</td></tr><tr><td>8</td><td>1000</td><td>10</td><td>8</td></tr><tr><td>9</td><td>1001</td><td>11</td><td>9</td></tr><tr><td>10</td><td>1010</td><td>12</td><td>A</td></tr><tr><td>11</td><td>1011</td><td>13</td><td>B</td></tr><tr><td>12</td><td>1100</td><td>14</td><td>C</td></tr><tr><td>13</td><td>1101</td><td>15</td><td>D</td></tr><tr><td>14</td><td>1110</td><td>16</td><td>E</td></tr><tr><td>15</td><td>1111</td><td>17</td><td>F</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/2.png" alt="A big picture of a table slice showing decimal 10 to 15 matched to binary 1010 to 1111 and" data-caption="The numbers 10 to 15 and the letters A to F that stand for them in hexadecimal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The digit 8 does not exist in the octal system, and the digit 2 does not exist in the binary system. A number holding a digit not in the base is not valid.</div>
      <div class="cp-note exam">Remember the four bases: binary 2, octal 8, decimal 10, hexadecimal 16.</div>
      <div class="cp-mnemonic">Two, Eight, Ten, Sixteen: 2, 8, 10, 16.</div>
    `
  },
  3: {
    questext: "What is the base of the hexadecimal number system?",
    options: ["2", "8", "16", "10"],
    correct: "3",
    exptext: "The hexadecimal system has base 16. Remember: hexa means six and decimal means ten, so six plus ten is sixteen. The number 8 is the base of octal."
  },
  4: {
    questext: "What is the base of the octal number system?",
    options: ["8", "16", "10", "2"],
    correct: "1",
    exptext: "The octal system has base 8, with digits 0 to 7. Remember: octo means eight, as in an octopus with eight arms. Base 16 belongs to the hexadecimal system."
  },
  5: {
    questext: "Which of the following is NOT a binary number?",
    options: ["110010", "101010", "100001", "201020"],
    correct: "4",
    exptext: "A binary number may use only 0 and 1, but 201020 uses the digit 2. Remember: binary means two digits only. The other three options contain only zeros and ones."
  },
  6: {
    questext: "In the hexadecimal system, the letter F stands for which decimal value?",
    options: ["16", "15", "14", "10"],
    correct: "2",
    exptext: "The letter F stands for 15 in hexadecimal. Remember: A is 10, so F is the sixth letter and equals 15. The number 16 is wrong because the highest hexadecimal digit is 15."
  },
  7: {
    type: "concept", icon: "⚖️", accent: "#3b82f6", pauseTimer: true,
    title: "Binary, Hexadecimal and Any Base to Decimal",
    html: `
      <p class="cp-lead">To change a number from any base to decimal, we use place values. <u>Each place is worth the base raised to a growing power, starting from the right.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/3.png" alt="A row of boxes with place values written above them from right to left: 1, 2, 4, 8, 16, 32" data-caption="Place values double from right to left in binary, and the digits switch them on or off." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Multiply every digit by the value of its place and then add all the results. In binary, the place values from the right are 1, 2, 4, 8, 16, 32 and so on.</p>
      <p class="cp-lead">Let us convert (110110) in binary to decimal. The places with a 1 are 32, 16, 4 and 2, and the places with a 0 add nothing. So the answer is 54.</p>
      <table><thead><tr><th>Place value</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr></thead><tbody><tr><td>Binary digit</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Value added</td><td>32</td><td>16</td><td>0</td><td>4</td><td>2</td><td>0</td></tr></tbody></table>
      <p class="cp-lead">In hexadecimal, the place values from the right are 1, 16, 256 and so on. For (1A2) in hexadecimal, add 1 times 256, 10 times 16 and 2 times 1. This gives 256 plus 160 plus 2, which is 418.</p>
      <table><thead><tr><th>Number</th><th>Working</th><th>Answer</th></tr></thead><tbody><tr><td>(110110) in binary</td><td>32 plus 16 plus 4 plus 2</td><td>54</td></tr><tr><td>(111001) in binary</td><td>32 plus 16 plus 8 plus 1</td><td>57</td></tr><tr><td>(1A2) in hexadecimal</td><td>256 plus 160 plus 2</td><td>418</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/4.png" alt="binary code digits on screen close up photo" data-caption="A screen full of zeros and ones, the numbers a computer works with." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">In hexadecimal, A is not 1. The letter A stands for 10, so always change letters to numbers before multiplying.</div>
      <div class="cp-note exam">A quick check for binary to decimal: add only the place values that have a digit 1.</div>
    `
  },
  8: {
    questext: "Convert the binary number (111001) to decimal.",
    options: ["38", "57", "55", "47"],
    correct: "2",
    exptext: "The 1s are at 32, 16, 8 and 1, so 32 plus 16 plus 8 plus 1 gives 57. Remember: add only the places with a 1. The answer 55 is tempting but it wrongly includes the place worth 4."
  },
  9: {
    questext: "Convert the binary number (110110) to decimal.",
    options: ["54", "56", "62", "46"],
    correct: "1",
    exptext: "The 1s are at 32, 16, 4 and 2, and they add up to 54. Remember: zeros add nothing. The answer 62 would be correct only if every place had a 1."
  },
  10: {
    questext: "What is the decimal value of the hexadecimal number (1A2)?",
    options: ["162", "258", "418", "428"],
    correct: "3",
    exptext: "One times 256, plus 10 times 16, plus 2 gives 418. Remember: A is 10. The answer 162 is wrong because it treats A as 1."
  },
  11: {
    type: "concept", icon: "➗", accent: "#a855f7", pauseTimer: true,
    title: "Decimal to Binary",
    html: `
      <p class="cp-lead">To change a decimal number into binary, we divide the number by 2 again and again. <u>We write down the remainder each time.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/5.png" alt="A vertical ladder of divisions: 75, 37, 18, 9, 4, 2, 1 each divided by 2 with the remainde" data-caption="Dividing 75 by 2 again and again, and reading the remainders from bottom to top." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Keep dividing the quotient by 2 until the quotient becomes 0. Every remainder is either 0 or 1.</p>
      <p class="cp-lead">Now read the remainders from the last one to the first one, that is, from bottom to top. This gives the binary number.</p>
      <table><thead><tr><th>Divide by 2</th><th>Quotient</th><th>Remainder</th></tr></thead><tbody><tr><td>75</td><td>37</td><td>1</td></tr><tr><td>37</td><td>18</td><td>1</td></tr><tr><td>18</td><td>9</td><td>0</td></tr><tr><td>9</td><td>4</td><td>1</td></tr><tr><td>4</td><td>2</td><td>0</td></tr><tr><td>2</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td></tr></tbody></table>
      <p class="cp-lead">Reading from bottom to top, the remainders are 1, 0, 0, 1, 0, 1, 1. So the decimal number 75 becomes (1001011) in binary.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/6.png" alt="A check picture: 1001011 with the place values 64, 32, 16, 8, 4, 2, 1 above it and the one" data-caption="Checking the answer: 64 plus 8 plus 2 plus 1 is 75." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Never read the remainders from top to bottom. The first remainder is the last digit of the answer, so read upward.</div>
      <div class="cp-note exam">Always check by converting back: add the place values with a 1 and see whether you get the original number.</div>
      <div class="cp-mnemonic">Divide down, write up.</div>
    `
  },
  12: {
    questext: "Convert the decimal number 75 to binary.",
    options: ["101011", "1001011", "1101001", "1011001"],
    correct: "2",
    exptext: "Dividing 75 by 2 repeatedly gives remainders that read 1001011 from bottom to top. Remember: check 64 plus 8 plus 2 plus 1 is 75. The option 101011 is tempting but it equals 43."
  },
  13: {
    questext: "Convert the decimal number 13 to binary.",
    options: ["1011", "1110", "1001", "1101"],
    correct: "4",
    exptext: "13 equals 8 plus 4 plus 1, so the binary number is 1101. Remember: use place values 8, 4, 2, 1. The option 1011 is wrong because it equals 11."
  },
  14: {
    questext: "When changing a decimal number to binary by repeated division, in which order are the remainders read?",
    options: ["From bottom to top", "From top to bottom", "Only the first remainder", "In any random order"],
    correct: "1",
    exptext: "The remainders are read from the last one to the first one, which is bottom to top. Remember: divide down, write up. Top to bottom gives the reversed and wrong number."
  },
  15: {
    type: "concept", icon: "🔀", accent: "#0ea5e9", pauseTimer: true,
    title: "Octal and Hexadecimal to Binary and Back",
    html: `
      <p class="cp-lead">Octal and hexadecimal are shortcuts for long binary numbers. <u>We can change them by simply grouping the bits.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/7.png" alt="A picture of the binary number 011100101 split into three groups 011, 100, 101 and labelle" data-caption="Grouping bits in threes gives octal, and grouping them in fours gives hexadecimal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">To change octal to binary, write each octal digit as three bits. For (345) in octal, 3 is 011, 4 is 100 and 5 is 101. So the binary number is 011100101.</p>
      <p class="cp-lead">To change hexadecimal to binary, write each digit as four bits. For (1A2), 1 is 0001, A is 1010 and 2 is 0010. So the binary number is 000110100010.</p>
      <p class="cp-lead">To change octal to hexadecimal, first go to binary, and then group the bits in fours from the right. For (345) in octal, the bits 011100101 become 0000 1110 0101, which is (0E5) in hexadecimal.</p>
      <table><thead><tr><th>Change</th><th>Group size</th><th>Example</th></tr></thead><tbody><tr><td>Octal to binary</td><td>3 bits for each digit</td><td>345 becomes 011100101</td></tr><tr><td>Hexadecimal to binary</td><td>4 bits for each digit</td><td>1A2 becomes 000110100010</td></tr><tr><td>Octal to hexadecimal</td><td>Go through binary, then groups of 4</td><td>345 becomes 0E5</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/8.png" alt="octal and hexadecimal conversion chart photo" data-caption="A conversion chart for binary, octal and hexadecimal, used for quick changes." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not mix the group sizes. Octal uses groups of three bits, and hexadecimal uses groups of four bits.</div>
      <div class="cp-note exam">Remember the pairs: octal and 3, hexadecimal and 4.</div>
      <div class="cp-mnemonic">Eight needs three, Sixteen needs four, because two cubed is 8 and two to the fourth is 16.</div>
    `
  },
  16: {
    questext: "Change the octal number (345) to binary.",
    options: ["011101100", "100011101", "011100101", "101100011"],
    correct: "3",
    exptext: "Write each digit in three bits: 3 is 011, 4 is 100 and 5 is 101. Remember: eight needs three bits. The option 100011101 uses wrong groups for the digits."
  },
  17: {
    questext: "How many binary bits are used to write each hexadecimal digit?",
    options: ["2", "3", "8", "4"],
    correct: "4",
    exptext: "Each hexadecimal digit is written with four bits. Remember: sixteen needs four bits. Three bits are for octal digits, so that option is wrong."
  },
  18: {
    questext: "How many binary bits are used to write each octal digit?",
    options: ["2", "3", "4", "8"],
    correct: "2",
    exptext: "Each octal digit is written with three bits. Remember: eight needs three bits. Four bits are for hexadecimal, so that option is wrong."
  },
  19: {
    questext: "Change the octal number (345) to hexadecimal.",
    options: ["0E5", "1A5", "2F1", "3C2"],
    correct: "1",
    exptext: "First (345) in octal is 011100101 in binary. Grouped in fours as 0000 1110 0101, this is 0E5. Remember: go through binary. The other options are not made from these bits."
  },
  20: {
    type: "concept", icon: "🔤", accent: "#c026d3", pauseTimer: true,
    title: "Computer Codes: ASCII and EBCDIC",
    html: `
      <p class="cp-lead">A computer can store only numbers. <u>To store letters and symbols, each one is given a number, and this system is called a code.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/9.png" alt="A simple picture of the letter A on the left, an arrow to the number 65 and an arrow to th" data-caption="A letter is changed into a number and then into binary by a code such as ASCII." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">ASCII stands for American Standard Code for Information Interchange. It uses 7 bits and so has 128 different characters.</p>
      <p class="cp-lead">EBCDIC stands for Extended Binary Coded Decimal Interchange Code. It is an 8-bit code, which gives 256 different representations of characters. It is mainly used in mainframe computers.</p>
      <table><thead><tr><th>Code</th><th>Full name</th><th>Bits</th><th>Characters</th></tr></thead><tbody><tr><td>ASCII</td><td>American Standard Code for Information Interchange</td><td>7</td><td>128</td></tr><tr><td>EBCDIC</td><td>Extended Binary Coded Decimal Interchange Code</td><td>8</td><td>256</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Number_System/10.png" alt="mainframe computer room IBM photo" data-caption="A mainframe computer, the kind of machine that mainly uses the EBCDIC code." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">ASCII and EBCDIC are different codes. EBCDIC is the 8-bit code with 256 characters, and it belongs to mainframes.</div>
      <div class="cp-note exam">EBCDIC can support 256 different characters.</div>
    `
  },
  21: {
    questext: "An EBCDIC code can support how many different representations of characters?",
    options: ["256", "149", "1024", "64"],
    correct: "1",
    exptext: "EBCDIC is an 8-bit code, and 8 bits give 256 different characters. Remember: 2 raised to the power 8 is 256. The number 64 is wrong because it would need only 6 bits."
  },
  22: {
    questext: "What does ASCII stand for?",
    options: ["American Standard Computer Interchange", "Advanced Standard Code for Information Interchange", "American System Code for Internet Interchange", "American Standard Code for Information Interchange"],
    correct: "4",
    exptext: "ASCII means American Standard Code for Information Interchange. Remember: the A is for American. The other options change one of the words."
  },
  23: {
    questext: "EBCDIC is mainly used in which type of computer?",
    options: ["Smartphones", "Embedded chips", "Mainframe computers", "Printers"],
    correct: "3",
    exptext: "EBCDIC is mainly used in mainframe computers. Remember: E for Enterprise machines, which are the big mainframes. Smartphones use other codes."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Number_System/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a glowing binary code strip, a gold abacus and a thin hexadecimal digit ring" },
  "images/Computer_Awareness/Computer/Number_System/1.png": { t: "fig", about: "Four cards in a row: Decimal (base 10, digits 0 to 9), Binary (base 2, digits 0 and 1), Octal (base 8, digits 0 to 7), Hexadecimal (base 16, digits 0 to 9 and A to F)." },
  "images/Computer_Awareness/Computer/Number_System/2.png": { t: "fig", about: "A big picture of a table slice showing decimal 10 to 15 matched to binary 1010 to 1111 and hexadecimal A to F in matching colours." },
  "images/Computer_Awareness/Computer/Number_System/3.png": { t: "fig", about: "A row of boxes with place values written above them from right to left: 1, 2, 4, 8, 16, 32, with the digits 1 1 0 1 1 0 below and an arrow pointing to the sum 54." },
  "images/Computer_Awareness/Computer/Number_System/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"binary code digits on screen close up photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Number_System/4.png. green zeros and ones on a dark screen",
  "images/Computer_Awareness/Computer/Number_System/5.png": { t: "fig", about: "A vertical ladder of divisions: 75, 37, 18, 9, 4, 2, 1 each divided by 2 with the remainder written on the right: 1, 1, 0, 1, 0, 0, 1, and an arrow reading bottom to top." },
  "images/Computer_Awareness/Computer/Number_System/6.png": { t: "fig", about: "A check picture: 1001011 with the place values 64, 32, 16, 8, 4, 2, 1 above it and the ones at 64, 8, 2 and 1 added to give 75." },
  "images/Computer_Awareness/Computer/Number_System/7.png": { t: "fig", about: "A picture of the binary number 011100101 split into three groups 011, 100, 101 and labelled 3, 4, 5, with the result (345) in octal; below the same bits grouped by four." },
  "images/Computer_Awareness/Computer/Number_System/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"octal and hexadecimal conversion chart photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Number_System/8.png. a printed chart of number system conversions",
  "images/Computer_Awareness/Computer/Number_System/9.png": { t: "fig", about: "A simple picture of the letter A on the left, an arrow to the number 65 and an arrow to the binary 1000001, labelled ASCII code." },
  "images/Computer_Awareness/Computer/Number_System/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"mainframe computer room IBM photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Number_System/10.png. a row of mainframe computer cabinets"
});

/* CHANGE LOG
   - The decimal number 75 is converted correctly to binary as 1001011; the earlier text wrote 101011, which is wrong.
   - ASCII is stated as a 7-bit code of 128 characters, and EBCDIC as an 8-bit code of 256 characters.
*/
