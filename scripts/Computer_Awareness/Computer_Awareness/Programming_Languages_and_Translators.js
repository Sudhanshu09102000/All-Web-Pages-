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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Programming_Languages_and_Translators · 5 concept pages (+ overview) · 19 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "👨‍💻", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Programming Languages and Translators",
    thumb: {
      image: "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "PROGRAMMING",
      line2: "LANGUAGES",
      line3: "TRANSLATORS",
      badge: "FULL CLASS",
      ribbon: "FACTS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Programming Languages & Translators | SSC CGL Computer",
      altTitles: ["Language Creators Trick for SSC CGL", "Compiler vs Interpreter in One Class"],
      description: "Programming languages give sure marks in Computer Awareness. In this class we learn machine and assembly language, FORTRAN, COBOL, BASIC, Pascal, C, C++, Java, Python, and the assembler, compiler and interpreter in a simple way.\n\n📌 IN THIS CLASS\n✅ Algorithm, flowchart and pseudo code\n✅ Low level and high level languages\n✅ Creators of every famous language\n✅ Compiler, interpreter and assembler\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ComputerAwareness #ProgrammingLanguages",
      tags: ["programming languages", "computer languages", "compiler interpreter", "assembler", "machine language", "high level language", "FORTRAN COBOL BASIC", "C C++ Java", "language creators", "algorithm flowchart", "computer awareness", "SSC CGL computer", "computer tricks", "computer GK", "computer for all exams", "SSC CGL Tier 2", "computer MCQ", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "Programming Languages and Tran"],
      hashtags: ["SSCCGL", "ComputerAwareness", "ProgrammingLanguages"],
      thumbText: "PROGRAMMING LANGUAGES",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "👨‍💻 New class is live: Programming Languages and Translators. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Programming Language, Algorithm and Flowchart\n00:00 Machine Language and Assembly Language\n00:00 Early High Level Languages\n00:00 C, C++, Java, Python and Object Oriented Languages\n00:00 Language Translators",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how people give instructions to a computer</u>. We will learn the kinds of languages, who made each famous language, and the programs that translate them.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>5</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>19</b><span>Questions</span></div>
        <div class="cp-stat"><b>~29 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Programming Language, Algorithm and Flowchart</b><br>What a programming language is, and the planning steps before writing a program.</li>
        <li><b>Machine Language and Assembly Language</b><br>The two low level languages, and how each one is written.</li>
        <li><b>Early High Level Languages</b><br>FORTRAN, ALGOL, COBOL, BASIC and Pascal: their makers and their uses.</li>
        <li><b>C, C++, Java, Python and Object Oriented Languages</b><br>The famous modern languages and who created them.</li>
        <li><b>Language Translators</b><br>Assembler, compiler, interpreter, linker and loader, and how they differ.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> the maker of each language, the use of each language, and the difference between a compiler and an interpreter are asked in almost every Staff Selection Commission computer section.</div>
    `
  },
  2: {
    type: "concept", icon: "📝", accent: "#f59e0b", pauseTimer: true,
    title: "Programming Language, Algorithm and Flowchart",
    html: `
      <p class="cp-lead">A programming language is a coded language that a programmer uses to write instructions that a computer can follow. <u>Before writing a program, a programmer plans the steps.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/1.png" alt="A tree with Programming Languages at the top and five branches: Machine Language, Assembly" data-caption="The five main categories of programming languages." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">An algorithm is a well-defined procedure, a sequence of clear instructions, that allows a computer to solve a problem. Pseudo code is a simple way of writing the steps of a program in plain English.</p>
      <p class="cp-lead">A flowchart is a picture of a process. Each step is a symbol with a short note. An oval shows the start or end, a rectangle shows a normal step, a diamond shows a decision, a parallelogram shows input or output, and a circle is a connector.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/2.png" alt="A small flowchart: Oval Start - Parallelogram Get two numbers - Rectangle Add them - Paral" data-caption="A flowchart for adding two numbers, with the symbol used at each step." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Step in order</th><th>Name</th></tr></thead><tbody><tr><td>1</td><td>Algorithm</td></tr><tr><td>2</td><td>Flowchart</td></tr><tr><td>3</td><td>Program or source code</td></tr><tr><td>4</td><td>Compiling</td></tr><tr><td>5</td><td>Object code</td></tr></tbody></table>
      <p class="cp-lead">Syntax is the way of writing an instruction in a language, using special symbols and characters.</p>
      <div class="cp-note trap">A diamond is for a decision, but a rectangle is for a normal step. Do not swap them.</div>
      <div class="cp-note exam">An algorithm is the first step, and a flowchart is a picture of that plan.</div>
      <div class="cp-mnemonic">A-F-S-C-O: Always Follow Simple Code Order.</div>
    `
  },
  3: {
    questext: "What is a well-defined procedure that allows a computer to solve a problem called?",
    options: ["Algorithm", "Compiler", "Operating system", "Protocol"],
    correct: "1",
    exptext: "An algorithm is a sequence of clear steps to solve a problem. Remember: algorithm means a plan of steps. A compiler is wrong because it only translates a program."
  },
  4: {
    questext: "What is pseudo code?",
    options: ["A secret code used for security", "A machine language program", "A simple way of writing program steps in English", "A type of virus"],
    correct: "3",
    exptext: "Pseudo code writes the steps of a program in simple English. Remember: pseudo means pretend code. A machine language program is wrong because that is written in zeros and ones."
  },
  5: {
    questext: "Which flowchart shape shows a decision or a branch in the process?",
    options: ["Oval", "Rectangle", "Parallelogram", "Diamond"],
    correct: "4",
    exptext: "A diamond shows a decision, where the process can branch. Remember: diamond means decide. An oval shows only the start or end."
  },
  6: {
    type: "concept", icon: "🔢", accent: "#ec4899", pauseTimer: true,
    title: "Machine Language and Assembly Language",
    html: `
      <p class="cp-lead">Low level languages are close to the hardware of the computer. <u>There are two of them: machine language and assembly language.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/3.png" alt="Two boxes: Machine language (strings of 0 and 1) and Assembly language (short words like M" data-caption="Machine language is written in zeros and ones, and assembly language uses short word codes." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Machine language is written in binary, only zeros and ones. It is the first generation language, and it depends on the machine. It needs no translator, as the computer understands it directly.</p>
      <p class="cp-lead">A machine language instruction has two parts. The opcode is the operation to be done, and the operand is the data or address on which it works.</p>
      <p class="cp-lead">Assembly language uses short word codes called mnemonics in place of binary. It is the second generation language and is designed for one type of processor. An example is MOV A.</p>
      <table><thead><tr><th>Point</th><th>Machine language</th><th>Assembly language</th></tr></thead><tbody><tr><td>Written in</td><td>Zeros and ones</td><td>Mnemonic codes</td></tr><tr><td>Generation</td><td>First</td><td>Second</td></tr><tr><td>Translator needed</td><td>No</td><td>Yes, an assembler</td></tr><tr><td>Easy for</td><td>Computer</td><td>Programmer, a little</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/4.png" alt="assembly language code on screen photo" data-caption="Lines of assembly language, which use short word codes in place of zeros and ones." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The first computers were programmed in machine language, not in assembly language.</div>
      <div class="cp-note exam">Machine language is the only language the computer understands without a translator.</div>
    `
  },
  7: {
    questext: "In which form is machine language written?",
    options: ["Hexadecimal", "Binary", "Decimal", "Plain English"],
    correct: "2",
    exptext: "Machine language is written in binary, with zeros and ones. Remember: machine thinks in two states. English is wrong because that is used in pseudo code."
  },
  8: {
    questext: "Which language uses mnemonic codes in place of binary?",
    options: ["Assembly language", "Machine language", "High level language", "Object code"],
    correct: "1",
    exptext: "Assembly language uses mnemonic codes such as MOV A. Remember: mnemonic means memory helper. Machine language is wrong because it uses only zeros and ones."
  },
  9: {
    questext: "The first computers were programmed using which language?",
    options: ["Assembly language", "Source code", "Machine language", "High level language"],
    correct: "3",
    exptext: "The first computers were programmed in machine language. Remember: first generation means machine language. Assembly language is tempting, but it came with the second generation."
  },
  10: {
    type: "concept", icon: "📜", accent: "#06b6d4", pauseTimer: true,
    title: "Early High Level Languages",
    html: `
      <p class="cp-lead">A high level language is easy for a person to read and is not tied to one machine. <u>A program written in it is called the source program or source code.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/5.png" alt="FORTRAN punch card program photo" data-caption="A punched card with FORTRAN code, one of the first high level languages." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">FORTRAN stands for Formula Translation. It was the first high level language, introduced by John Backus in 1957, and it is used by scientists and engineers.</p>
      <p class="cp-lead">ALGOL stands for Algorithmic Language. It first appeared in 1958 and was made to carry out scientific calculations.</p>
      <p class="cp-lead">COBOL stands for Common Business Oriented Language and was developed in 1959. It is used for record keeping and data management in business and finance. Grace Hopper is linked with it.</p>
      <p class="cp-lead">BASIC stands for Beginner's All-purpose Symbolic Instruction Code. John Kemeny and Thomas Kurtz designed it at Dartmouth College in 1964 for students and beginners.</p>
      <p class="cp-lead">Pascal was made by Niklaus Wirth as a teaching tool for programming concepts. It is named in honour of the French mathematician Blaise Pascal.</p>
      <table><thead><tr><th>Language</th><th>Full name or meaning</th><th>Made for</th></tr></thead><tbody><tr><td>FORTRAN</td><td>Formula Translation</td><td>Science and engineering</td></tr><tr><td>ALGOL</td><td>Algorithmic Language</td><td>Scientific calculations</td></tr><tr><td>COBOL</td><td>Common Business Oriented Language</td><td>Business and finance</td></tr><tr><td>BASIC</td><td>Beginner's All-purpose Symbolic Instruction Code</td><td>Beginners</td></tr><tr><td>Pascal</td><td>Named after Blaise Pascal</td><td>Teaching programming</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/6.png" alt="A timeline: FORTRAN 1957, ALGOL 1958, COBOL 1959, BASIC 1964, each with a one-word use: Sc" data-caption="The early high level languages in order of year, each with its main use." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">COBOL is for business, but FORTRAN is for science. Both start in the early years, so check the use carefully.</div>
      <div class="cp-note exam">Niklaus Wirth made Pascal, and BASIC is the first language for non-professional programmers.</div>
      <div class="cp-mnemonic">F for Formula, C for Commerce, B for Beginner.</div>
    `
  },
  11: {
    questext: "FORTRAN is a programming language that is most suitable for which purpose?",
    options: ["Business applications", "Marketing applications", "Scientific applications", "Games only"],
    correct: "3",
    exptext: "FORTRAN, or Formula Translation, is used for science and engineering. Remember: F for formula. Business applications belong to COBOL."
  },
  12: {
    questext: "For which purpose is COBOL used?",
    options: ["Scientific calculation", "Business and finance", "Network security", "Teaching only"],
    correct: "2",
    exptext: "COBOL is used for business and finance records. Remember: C for commerce. Scientific calculation is wrong because that is the field of FORTRAN."
  },
  13: {
    questext: "Which language was designed as the first language for non-professional programmers?",
    options: ["COBOL", "FORTRAN", "Pascal", "BASIC"],
    correct: "4",
    exptext: "BASIC was designed for beginners who are not professional programmers. Remember: basic means for beginners. Pascal is tempting but it was made as a teaching tool."
  },
  14: {
    questext: "Who is the creator of the Pascal language?",
    options: ["Niklaus Wirth", "Dennis Ritchie", "James Gosling", "Brendan Eich"],
    correct: "1",
    exptext: "Pascal was developed by Niklaus Wirth. Remember: W for Wirth, W for the Pascal Way. Dennis Ritchie made the C language, so he is the tempting wrong answer."
  },
  15: {
    type: "concept", icon: "☕", accent: "#0ea5e9", pauseTimer: true,
    title: "C, C++, Java, Python and Object Oriented Languages",
    html: `
      <p class="cp-lead">These languages are used all over the world today. <u>Learn who made each one.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/7.png" alt="A table-style picture with five rows linking a language to its maker: C - Dennis Ritchie, " data-caption="Five famous languages and the person who created each one." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The C language was developed at Bell Labs by Dennis Ritchie for the Unix operating system in the early 1970s. It is a general-purpose, procedural language, and it is also called a middle level language.</p>
      <p class="cp-lead">C++ was developed by Bjarne Stroustrup, starting in 1979 at Bell Labs. It is a high level language that supports object oriented programming.</p>
      <p class="cp-lead">Java was introduced by James Gosling. It is a high level, secure and object oriented language, used for desktop, web, mobile and banking applications.</p>
      <p class="cp-lead">Perl was developed by Larry Wall in 1987. Python was introduced by Guido van Rossum. C# was developed by Microsoft.</p>
      <p class="cp-lead">Simula was the first object oriented programming language. Java, Python, C++, Visual Basic .NET and Ruby are popular object oriented languages. HTML is a markup language, and JavaScript, PHP, and Python are used for scripting.</p>
      <table><thead><tr><th>Language</th><th>Created by</th></tr></thead><tbody><tr><td>C</td><td>Dennis Ritchie</td></tr><tr><td>C++</td><td>Bjarne Stroustrup</td></tr><tr><td>Java</td><td>James Gosling</td></tr><tr><td>Perl</td><td>Larry Wall</td></tr><tr><td>Python</td><td>Guido van Rossum</td></tr><tr><td>C#</td><td>Microsoft</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/8.png" alt="Python code on laptop screen programming photo" data-caption="A laptop screen showing Python code, a popular language today." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">C is called a middle level language, because it has features of both low level and high level languages. Do not say it is a low level language.</div>
      <div class="cp-note exam">Simula is the first object oriented language, and James Gosling is the creator of Java.</div>
      <div class="cp-mnemonic">R for Ritchie and R for the C language's Root, G for Gosling and G for Java's Great coffee.</div>
    `
  },
  16: {
    questext: "Who developed the C language?",
    options: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"],
    correct: "2",
    exptext: "Dennis Ritchie developed C at Bell Labs. Remember: R for Ritchie and R for the C root. Bjarne Stroustrup is tempting because he made C++, not C."
  },
  17: {
    questext: "Who introduced the Java programming language?",
    options: ["Dennis Ritchie", "Larry Wall", "Niklaus Wirth", "James Gosling"],
    correct: "4",
    exptext: "James Gosling introduced Java. Remember: G for Gosling, G for the Java Great coffee. Larry Wall is wrong because he developed Perl."
  },
  18: {
    questext: "Which was the first object oriented programming language?",
    options: ["Simula", "Java", "Python", "C++"],
    correct: "1",
    exptext: "Simula was the first object oriented programming language. Remember: Simula simulated objects first. Java and C++ are famous object oriented languages but they came much later."
  },
  19: {
    questext: "The C language is classified as which level language?",
    options: ["Low level", "Machine level", "Middle level", "Fifth level"],
    correct: "3",
    exptext: "C is called a middle level language because it has features of both low level and high level languages. Remember: C sits in the middle of the alphabet's start. Low level is wrong because C is easier to read than assembly."
  },
  20: {
    type: "concept", icon: "🔁", accent: "#c026d3", pauseTimer: true,
    title: "Language Translators",
    html: `
      <p class="cp-lead">A computer understands only machine language. <u>A translator is a program that changes a program written in another language into machine language.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/9.png" alt="A flow: High level source code - Compiler or Interpreter - Machine code; and Assembly code" data-caption="The three translators and the two helper programs, the linker and the loader." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">An assembler changes assembly language into machine language. A compiler changes a whole high level program into machine code at one time, and it is fast. A compiler also finds the syntax errors.</p>
      <p class="cp-lead">An interpreter translates the program one line at a time, and it is slower. A compiled program runs faster than an interpreted one.</p>
      <p class="cp-lead">A linker joins all the object files into one final executable program. A loader puts the translated program into main memory and makes it ready to run.</p>
      <table><thead><tr><th>Program</th><th>Work</th><th>Speed</th></tr></thead><tbody><tr><td>Assembler</td><td>Assembly language to machine language</td><td>Not applicable</td></tr><tr><td>Compiler</td><td>Whole high level program to machine code</td><td>Fast</td></tr><tr><td>Interpreter</td><td>One line at a time</td><td>Slow</td></tr><tr><td>Linker</td><td>Joins object files into one executable</td><td>Not applicable</td></tr><tr><td>Loader</td><td>Loads the program into main memory</td><td>Not applicable</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Programming_Languages_and_Translators/10.png" alt="compiler error syntax error screen photo" data-caption="An error message found by a compiler when the code does not follow the rules." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A compiler reads the whole program, but an interpreter reads it line by line. Do not swap the two.</div>
      <div class="cp-note exam">A program written in a high level language is called the source program.</div>
      <div class="cp-mnemonic">Compiler is Complete, Interpreter is Instant line by line.</div>
    `
  },
  21: {
    questext: "Which program converts the whole source code into machine code and creates an executable file?",
    options: ["Compiler", "Linker", "Assembler", "Interpreter"],
    correct: "1",
    exptext: "A compiler converts the whole source code into machine code. Remember: compile means collect everything. An interpreter is wrong because it works line by line."
  },
  22: {
    questext: "Which translator reads a program one line at a time?",
    options: ["Compiler", "Interpreter", "Assembler", "Linker"],
    correct: "2",
    exptext: "An interpreter translates the program line by line. Remember: interpret as you speak. A compiler is wrong because it takes the whole program at once."
  },
  23: {
    questext: "What is a program written in a high level language called?",
    options: ["Object program", "System program", "Source program", "Data program"],
    correct: "3",
    exptext: "A program written in a high level language is called a source program. Remember: source means where it starts. An object program is the translated machine form."
  },
  24: {
    questext: "Which is the translator program used for assembly language?",
    options: ["Compiler", "Interpreter", "Translator", "Assembler"],
    correct: "4",
    exptext: "An assembler translates assembly language into machine language. Remember: assembler goes with assembly. A compiler is tempting but it handles high level language."
  },
  25: {
    questext: "Consider the following statements about translators:\n1. A compiler translates the whole program at one time and finds the syntax errors.\n2. An interpreter translates the whole program at one time, faster than a compiler.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "Only statement 1 is correct. An interpreter translates line by line and is slower. Remember: compile in one go, interpret line by line."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a glowing code window, a gold gear and a thin arrow pointing from source code to a machine code block" },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/1.png": { t: "fig", about: "A tree with Programming Languages at the top and five branches: Machine Language, Assembly Language, High Level Language, System Language, Scripting Language." },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/2.png": { t: "fig", about: "A small flowchart: Oval Start -> Parallelogram Get two numbers -> Rectangle Add them -> Parallelogram Print answer -> Oval End, with a diamond labelled Decision on the side." },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/3.png": { t: "fig", about: "Two boxes: Machine language (strings of 0 and 1) and Assembly language (short words like MOV A), with an arrow showing assembler converting assembly into machine code." },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"assembly language code on screen photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Programming_Languages_and_Translators/4.png. lines of assembly code on a dark screen",
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"FORTRAN punch card program photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Programming_Languages_and_Translators/5.png. a punched card holding program lines",
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/6.png": { t: "fig", about: "A timeline: FORTRAN 1957, ALGOL 1958, COBOL 1959, BASIC 1964, each with a one-word use: Science, Calculation, Business, Beginners." },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/7.png": { t: "fig", about: "A table-style picture with five rows linking a language to its maker: C - Dennis Ritchie, C++ - Bjarne Stroustrup, Java - James Gosling, Perl - Larry Wall, Python - Guido van Rossum." },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Python code on laptop screen programming photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Programming_Languages_and_Translators/8.png. a laptop showing Python code",
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/9.png": { t: "fig", about: "A flow: High level source code -> Compiler or Interpreter -> Machine code; and Assembly code -> Assembler -> Machine code, with Linker and Loader after them." },
  "images/Computer_Awareness/Computer/Programming_Languages_and_Translators/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"compiler error syntax error screen photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Programming_Languages_and_Translators/10.png. an error message in a code editor"
});

/* CHANGE LOG
   - COBOL is linked with Grace Hopper as a leading influence on it, because it was designed by a committee of experts.
   - HTML is described as a markup language used to create web pages.
   - Machine language is stated as the first generation, assembly language as the second, and high level language as the third generation.
*/
