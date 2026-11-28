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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Software_and_Operating_System · 6 concept pages (+ overview) · 20 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🖥️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Software and Operating System",
    thumb: {
      image: "images/Computer_Awareness/Computer/Software_and_Operating_System/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "SOFTWARE",
      line2: "OPERATING",
      line3: "SYSTEM",
      badge: "FULL CLASS",
      ribbon: "FACTS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Software & Operating System | SSC CGL Computer Awareness",
      altTitles: ["Types of Software Trick for SSC CGL", "Operating System Types in One Class"],
      description: "Software and the operating system give many easy marks in Computer Awareness. In this class we learn application, system and utility software, the functions of an operating system, its types, booting, POST and Windows shortcut keys in a simple way.\n\n📌 IN THIS CLASS\n✅ Application, system and utility software\n✅ Six functions of an operating system\n✅ Batch, real time and time sharing systems\n✅ Booting and POST\n✅ Windows shortcut keys\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ComputerAwareness #OperatingSystem",
      tags: ["operating system", "types of software", "application software", "system software", "utility software", "types of OS", "booting and POST", "computer awareness", "SSC CGL computer", "computer tricks", "computer GK", "computer for all exams", "SSC CGL Tier 2", "computer MCQ", "Windows shortcut keys", "multitasking", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "Software and Oper"],
      hashtags: ["SSCCGL", "ComputerAwareness", "OperatingSystem"],
      thumbText: "SOFTWARE + OPERATING SYSTEM",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🖥️ New class is live: Software and Operating System. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Software and Program\n00:00 Application, System and Utility Software\n00:00 Operating System and Its Functions\n00:00 Types of Operating Systems\n00:00 Booting, Drivers and System Tools\n00:00 Operating Systems by Company and Shortcut Keys",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the programs that run a computer</u>. We will learn the kinds of software, what an operating system does, and the common shortcut keys.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>6</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>20</b><span>Questions</span></div>
        <div class="cp-stat"><b>~32 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Software and Program</b><br>What software is, how it differs from hardware, and the three kinds of software.</li>
        <li><b>Application, System and Utility Software</b><br>The three kinds one by one, with examples and the Microsoft Office family.</li>
        <li><b>Operating System and Its Functions</b><br>What an operating system is and the six jobs it does.</li>
        <li><b>Types of Operating Systems</b><br>Batch, multiprogramming, single user, distributed, real time, time sharing and mobile systems.</li>
        <li><b>Booting, Drivers and System Tools</b><br>How a computer starts, what POST and device drivers do, and tools such as the patch and the defragmenter.</li>
        <li><b>Operating Systems by Company and Windows Shortcut Keys</b><br>Which company made which system, and the keys that save time.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> questions on kinds of software, the jobs of the operating system, booting and shortcut keys are repeated in nearly every Staff Selection Commission computer section.</div>
    `
  },
  2: {
    type: "concept", icon: "📀", accent: "#f59e0b", pauseTimer: true,
    title: "Software and Program",
    html: `
      <p class="cp-lead">A computer has two sides. Hardware is the part we can touch, and software is the part we cannot touch. <u>Software tells the hardware what to do.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/1.png" alt="A two-column picture: Hardware (monitor, keyboard, mouse, processor) on the left and Softw" data-caption="Hardware can be touched, while software is a set of instructions that cannot be touched." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Software is a set of instructions that tells the computer which tasks to do and how to do them.</p>
      <p class="cp-lead">A program is a sequence of instructions written to do one specific task on a computer. Many programs together make a piece of software.</p>
      <p class="cp-lead">Software is divided into three kinds: application software, system software and utility software. We will study each one in the next topic.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/2.png" alt="A tree diagram: Computer Software at the top with three branches: Application Software, Sy" data-caption="The three kinds of software: application, system and utility." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Hardware</td><td>The physical parts of a computer</td></tr><tr><td>Software</td><td>A set of instructions for the computer</td></tr><tr><td>Program</td><td>A sequence of instructions for one task</td></tr></tbody></table>
      <div class="cp-note trap">Software cannot be touched, but a floppy disk or a hard disk that stores it can be touched, as it is hardware.</div>
      <div class="cp-note exam">Questions ask which part cannot be touched, and the answer is software.</div>
      <div class="cp-mnemonic">Hard to touch is hardware, soft to touch is... not at all, because software is only instructions.</div>
    `
  },
  3: {
    questext: "A set of instructions that tells the computer what tasks to do and how to do them is known as what?",
    options: ["Hardware", "Firmware", "Software", "Motherboard"],
    correct: "3",
    exptext: "A set of instructions for the computer is called software. Remember: soft means not touchable. Hardware is wrong because it is the physical part of the computer."
  },
  4: {
    questext: "Photo-editing, spreadsheet and word processing programs are examples of which type of software?",
    options: ["Application software", "System software", "Operating system software", "Platform software"],
    correct: "1",
    exptext: "These programs do tasks that a user wants, so they are application software. Remember: application means a use. System software is wrong because it runs the computer itself."
  },
  5: {
    questext: "Which part of a computer cannot be touched?",
    options: ["Mouse", "Monitor", "Hardware", "Software"],
    correct: "4",
    exptext: "Software is a set of instructions, so it cannot be touched. Remember: soft means invisible. The mouse and monitor are hardware, so they can be touched."
  },
  6: {
    type: "concept", icon: "🧰", accent: "#ec4899", pauseTimer: true,
    title: "Application, System and Utility Software",
    html: `
      <p class="cp-lead">The three kinds of software do three different jobs. <u>One serves the user, one runs the machine, and one keeps it healthy.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/3.png" alt="Three coloured cards: Application software (word processor, spreadsheet), System software " data-caption="Application software serves the user, system software runs the machine and utility software cares for it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Application software is a group of programs made to meet the needs of an end user. Examples are Microsoft Office, PowerPoint and Windows Media Player.</p>
      <p class="cp-lead">System software is made to run the computer hardware and the application programs, and to make the system friendly for the user. The operating system is the best example.</p>
      <p class="cp-lead">Utility software helps to analyse, configure, optimise or maintain a computer. Antivirus software, backup software and disk tools are examples.</p>
      <table><thead><tr><th>Kind</th><th>Job</th><th>Examples</th></tr></thead><tbody><tr><td>Application software</td><td>Serves the user</td><td>Word processor, spreadsheet, media player</td></tr><tr><td>System software</td><td>Runs the hardware</td><td>Operating system</td></tr><tr><td>Utility software</td><td>Maintains the computer</td><td>Antivirus, backup, disk tools</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/4.png" alt="Microsoft Office apps icons desktop photo" data-caption="The icons of Microsoft Office programs, a famous suite of application software." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">A media player is application software, not utility software. Do not mix the two.</div>
      <div class="cp-note exam">Microsoft Windows Vista is an operating system, not an office suite. Microsoft Office is an application suite.</div>
    `
  },
  7: {
    questext: "Which of the following is NOT an example of utility software?",
    options: ["Backup software", "Media player", "Disk tools", "Antivirus software"],
    correct: "2",
    exptext: "A media player plays files for the user, so it is application software. Remember: utility means maintenance. Backup, disk tools and antivirus all help to maintain the computer."
  },
  8: {
    questext: "Microsoft Windows Vista is what type of software?",
    options: ["Application suite", "Browser", "Operating system", "Programming language"],
    correct: "3",
    exptext: "Windows Vista is an operating system for personal computers. Remember: Windows is always a system, not an office suite. Application suite is wrong because that describes Microsoft Office."
  },
  9: {
    questext: "Microsoft Office is which of the following?",
    options: ["Shareware", "Public domain software", "Open source software", "An application suite"],
    correct: "4",
    exptext: "Microsoft Office is a set of application programs, called an application suite. Remember: suite means a set. Open source is wrong because Office is sold by Microsoft."
  },
  10: {
    type: "concept", icon: "⚙️", accent: "#06b6d4", pauseTimer: true,
    title: "Operating System and Its Functions",
    html: `
      <p class="cp-lead">The operating system is the most important system software. <u>It is a set of programs that controls and manages the hardware and software resources of a computer.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/5.png" alt="A layered picture: Hardware at the bottom, Operating System in the middle, Application Pro" data-caption="The operating system sits between the user and the hardware." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">It works as a link between the computer user and the computer hardware. Without it, a computer cannot even start, because it will not know what to do.</p>
      <p class="cp-lead">An operating system also handles input and output and controls devices such as disk drives and printers.</p>
      <table><thead><tr><th>Function</th><th>Meaning</th></tr></thead><tbody><tr><td>Process management</td><td>Runs and controls the programs that are working</td></tr><tr><td>Memory management</td><td>Gives and takes back memory for programs</td></tr><tr><td>File management</td><td>Creates, stores and finds files</td></tr><tr><td>Security</td><td>Protects data from the wrong users</td></tr><tr><td>Command interpretation</td><td>Understands the commands given by the user</td></tr><tr><td>Resource allocation</td><td>Shares the CPU, memory and devices among programs</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/6.png" alt="A hexagon with the title Operating System in the middle, and six labels around it: Process" data-caption="The six main functions of an operating system around its centre." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Typing a document or designing a web page are not functions of the operating system. They are done by application software.</div>
      <div class="cp-note exam">A computer cannot boot without an operating system.</div>
      <div class="cp-mnemonic">P-M-F-S-C-R: Please Make Fresh Soft Chapati Rolls.</div>
    `
  },
  11: {
    questext: "Which of the following is NOT a main function of an operating system?",
    options: ["Designing web pages", "Memory management", "File management", "Process management"],
    correct: "1",
    exptext: "Designing web pages is done by application software. Remember: the operating system manages the machine, not the content. The other three are among its six main functions."
  },
  12: {
    questext: "An operating system works as an interface between which two things?",
    options: ["Two printers", "Computer user and computer hardware", "Keyboard and mouse only", "Two websites"],
    correct: "2",
    exptext: "An operating system is the interface between the computer user and the hardware. Remember: interface means a meeting point. Printers are only one kind of hardware and not the answer."
  },
  13: {
    questext: "A computer cannot boot if it does not have which of the following?",
    options: ["Compiler", "Loader", "Operating system", "Assembler"],
    correct: "3",
    exptext: "A computer cannot boot without an operating system. Remember: boot means start the operating system. A compiler is tempting, but it only translates programs."
  },
  14: {
    type: "concept", icon: "🗃️", accent: "#eab308", pauseTimer: true,
    title: "Types of Operating Systems",
    html: `
      <p class="cp-lead">Operating systems are grouped by the way they handle work and users. <u>Learn each type with one key word.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/7.png" alt="A seven-box table picture with a key word in each box: Batch (bundled jobs), Multiprogramm" data-caption="Seven types of operating systems, each shown with its key word." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">In a batch operating system, the data and programs are collected as a batch and run together. A multiprogramming system allows two or more programs to stay in primary memory at the same time.</p>
      <p class="cp-lead">A single user system is made for one person at a time, such as DOS and Windows 95. A distributed system manages many independent computers and makes them look like one computer to the user.</p>
      <p class="cp-lead">A real time operating system (RTOS) reacts to input within a fixed time, so it is used where a quick and timely answer is needed.</p>
      <p class="cp-lead">A time sharing system lets many users share the computer resources at the same time. Each command needs only a very small slice of time, so little CPU time is needed for each user.</p>
      <p class="cp-lead">A mobile operating system runs on phones and tablets. Android is made by Google, and iOS is made by Apple.</p>
      <table><thead><tr><th>Type</th><th>Key idea</th></tr></thead><tbody><tr><td>Batch</td><td>Jobs bundled and run together</td></tr><tr><td>Multiprogramming</td><td>Many programs in memory at once</td></tr><tr><td>Single user</td><td>One person at a time</td></tr><tr><td>Distributed</td><td>Many computers appear as one</td></tr><tr><td>Real time</td><td>Reply within a fixed time</td></tr><tr><td>Time sharing</td><td>Many users share resources</td></tr><tr><td>Mobile</td><td>Phones and tablets</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/8.png" alt="air traffic control room real time system photo" data-caption="An air traffic control room, a place where a real time operating system is needed." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Multitasking means running more than one application at a time. Do not confuse it with single user, which means only one person uses the computer.</div>
      <div class="cp-note exam">Multitasking is the ability of an operating system to run more than one application at a time.</div>
    `
  },
  15: {
    questext: "The ability of an operating system to run more than one application at a time is called what?",
    options: ["Object-oriented programming", "Multi-user computing", "Multitasking", "Real time"],
    correct: "3",
    exptext: "Running more than one application at a time is called multitasking. Remember: multi means many and tasking means jobs. Multi-user computing is tempting, but it means many people use the system."
  },
  16: {
    questext: "Which operating system allows many users to share the computer resources at the same time?",
    options: ["Batch", "Time sharing", "Single user", "Mobile"],
    correct: "2",
    exptext: "A time sharing system allows many users to share the resources at one time. Remember: sharing is in the name. A batch system is wrong because it runs bundled jobs one after the other."
  },
  17: {
    questext: "Which operating system manages a group of independent computers and makes them appear as a single computer?",
    options: ["Real time", "Batch", "Single user", "Distributed"],
    correct: "4",
    exptext: "A distributed operating system makes many independent computers look like one. Remember: distributed means spread out but working as one. A real time system is wrong because it is about timely replies."
  },
  18: {
    type: "concept", icon: "🔌", accent: "#fb7185", pauseTimer: true,
    title: "Booting, Drivers and System Tools",
    html: `
      <p class="cp-lead">Before you can use a computer, it has to start up. <u>This starting process is called booting.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/9.png" alt="A vertical flow: Power on - BIOS in ROM - POST checks hardware - Operating system loads in" data-caption="The steps of booting: from power on to a computer that is ready to use." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Booting means loading the operating system into main memory. When the computer is turned on, the first instructions come from read only memory, where the Basic Input Output System (BIOS) is kept.</p>
      <p class="cp-lead">The Power On Self Test (POST) checks that all the hardware is working properly, before the rest of the booting begins.</p>
      <p class="cp-lead">A device driver is a special program that controls one kind of device, such as a printer, and lets it talk to the rest of the computer.</p>
      <p class="cp-lead">A bug is a fault in a program. A patch is a repair for a known bug, and it is usually free on the internet.</p>
      <p class="cp-lead">Swapping means copying a process from memory to disk to make space for other processes. A disk defragmenter arranges files on a disk so that they sit together, which makes access faster.</p>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Booting</td><td>Loading the operating system into main memory</td></tr><tr><td>POST</td><td>Checks the hardware at start up</td></tr><tr><td>Device driver</td><td>Lets a device work with the computer</td></tr><tr><td>Patch</td><td>A repair for a known bug</td></tr><tr><td>Swapping</td><td>Moving a process from memory to disk</td></tr><tr><td>Disk defragmenter</td><td>Puts file pieces together for speed</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/10.png" alt="computer BIOS POST screen boot photo" data-caption="The start-up screen shown while a computer checks its hardware during booting." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">BIOS and POST are not the same. BIOS holds the start-up instructions, and POST is the test of the hardware.</div>
      <div class="cp-note exam">The first instructions at start-up are loaded from ROM, not from RAM.</div>
    `
  },
  19: {
    questext: "What is the process of loading the operating system into main memory called?",
    options: ["Booting", "Printing", "Saving", "Storing"],
    correct: "1",
    exptext: "Loading the operating system into main memory is called booting. Remember: boot means kick start. Saving is wrong because that only writes a file onto the disk."
  },
  20: {
    questext: "The process of checking all the peripheral units while the computer starts is known as what?",
    options: ["Basic Input Output System", "Power On Self Test", "Bus", "Check disk"],
    correct: "2",
    exptext: "The Power On Self Test checks that the hardware works before booting goes on. Remember: self test is a check. The Basic Input Output System is tempting, but it holds the start-up instructions."
  },
  21: {
    questext: "What is a special program that controls a particular type of device attached to your computer?",
    options: ["Interpreter", "Compiler", "Device driver", "Linker"],
    correct: "3",
    exptext: "A device driver is a program that controls one kind of attached device. Remember: driver drives a device. An interpreter is wrong because it translates programs."
  },
  22: {
    questext: "A repair for a known software bug, usually free on the internet, is called what?",
    options: ["Version", "Tutorial", "Frequently asked questions", "Patch"],
    correct: "4",
    exptext: "A patch is a repair for a known bug. Remember: patch is like a patch on torn cloth. A version is wrong because it is a full numbered edition of the software."
  },
  23: {
    type: "concept", icon: "🪟", accent: "#7c3aed", pauseTimer: true,
    title: "Operating Systems by Company and Windows Shortcut Keys",
    html: `
      <p class="cp-lead">Different companies make different operating systems. <u>Shortcut keys save time and are asked very often.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/11.png" alt="macOS Windows Android iOS logos side by side photo" data-caption="The logos of four well-known operating systems made by different companies." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Windows is made by Microsoft. The operating system of Apple computers is macOS. Android is made by Google, and iOS is made by Apple.</p>
      <p class="cp-lead">In Windows, F2 renames a selected file or folder. Control plus Shift plus N makes a new folder. The Windows logo key plus D shows the desktop by minimising all open windows.</p>
      <p class="cp-lead">Control plus F opens the search in File Explorer. Alt plus F4 closes the window, and Control plus W closes a document or a browser tab. Control plus A selects everything.</p>
      <table><thead><tr><th>Shortcut</th><th>Work</th></tr></thead><tbody><tr><td>F2</td><td>Rename a file or folder</td></tr><tr><td>Control plus Shift plus N</td><td>Create a new folder</td></tr><tr><td>Windows logo plus D</td><td>Show the desktop</td></tr><tr><td>Control plus F</td><td>Search</td></tr><tr><td>Alt plus F4</td><td>Close the window or program</td></tr><tr><td>Control plus W</td><td>Close a tab or document</td></tr><tr><td>Control plus A</td><td>Select all</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Software_and_Operating_System/12.png" alt="A keyboard sketch with four keys highlighted and labelled: F2 rename, Control Shift N new " data-caption="Four common Windows shortcut keys highlighted on a keyboard." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Alt plus F4 closes the whole program, while Control plus W closes only one tab or document.</div>
      <div class="cp-note exam">The shortcut for a new folder is Control plus Shift plus N, and the shortcut for rename is F2.</div>
      <div class="cp-mnemonic">F2 is Two names, rename. N is for New.</div>
    `
  },
  24: {
    questext: "Which shortcut key is used to rename a file or folder in Windows?",
    options: ["F1", "F2", "F6", "F9"],
    correct: "2",
    exptext: "F2 renames a selected file or folder. Remember: F2, to give it a second name. F1 is wrong because it opens help."
  },
  25: {
    questext: "Which shortcut key creates a new folder in Windows?",
    options: ["Control plus W plus Shift", "Control plus S", "Alt plus N", "Control plus Shift plus N"],
    correct: "4",
    exptext: "Control plus Shift plus N creates a new folder. Remember: N is for new. Control plus S is wrong because it saves a file."
  },
  26: {
    questext: "Which shortcut key shows the desktop by minimising all open windows?",
    options: ["Windows logo plus D", "Alt plus Shift plus C", "Control plus Function", "Tab plus Shift plus C"],
    correct: "1",
    exptext: "The Windows logo key plus D shows the desktop. Remember: D for desktop. The other options are not real shortcuts for this task."
  },
  27: {
    questext: "Which operating system is developed by Apple?",
    options: ["Windows 10", "Android", "macOS", "Windows Vista"],
    correct: "3",
    exptext: "macOS is the operating system developed by Apple. Remember: Mac is Apple. Android is wrong because it is made by Google."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Software_and_Operating_System/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a desktop screen with a window icon, a gear and a layered stack showing hardware, operating system and applications" },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/1.png": { t: "fig", about: "A two-column picture: Hardware (monitor, keyboard, mouse, processor) on the left and Software (programs shown as code windows) on the right, with the words Can touch and Cannot touch." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/2.png": { t: "fig", about: "A tree diagram: Computer Software at the top with three branches: Application Software, System Software (with Operating System below), Utility Software." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/3.png": { t: "fig", about: "Three coloured cards: Application software (word processor, spreadsheet), System software (operating system), Utility software (antivirus, backup)." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Microsoft Office apps icons desktop photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Software_and_Operating_System/4.png. the Word, Excel and PowerPoint icons on a screen",
  "images/Computer_Awareness/Computer/Software_and_Operating_System/5.png": { t: "fig", about: "A layered picture: Hardware at the bottom, Operating System in the middle, Application Programs on top, with User at the very top." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/6.png": { t: "fig", about: "A hexagon with the title Operating System in the middle, and six labels around it: Process, Memory, File, Security, Command interpretation, Resource allocation." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/7.png": { t: "fig", about: "A seven-box table picture with a key word in each box: Batch (bundled jobs), Multiprogramming (many programs in memory), Single user (one person), Distributed (many computers act as one), Real time (instant reply), Time sharing (many users), Mobile (phones)." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"air traffic control room real time system photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Software_and_Operating_System/8.png. a control room with many screens",
  "images/Computer_Awareness/Computer/Software_and_Operating_System/9.png": { t: "fig", about: "A vertical flow: Power on -> BIOS in ROM -> POST checks hardware -> Operating system loads into RAM -> Ready to use." },
  "images/Computer_Awareness/Computer/Software_and_Operating_System/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"computer BIOS POST screen boot photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Software_and_Operating_System/10.png. a black start-up screen with white text",
  "images/Computer_Awareness/Computer/Software_and_Operating_System/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"macOS Windows Android iOS logos side by side photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Software_and_Operating_System/11.png. the four operating system logos",
  "images/Computer_Awareness/Computer/Software_and_Operating_System/12.png": { t: "fig", about: "A keyboard sketch with four keys highlighted and labelled: F2 rename, Control Shift N new folder, Windows plus D desktop, Alt F4 close." }
});

/* CHANGE LOG
   - Old version numbers of mobile systems (Nougat, iOS 10) and Windows 10 Mobile were removed because they are outdated; mobile systems are described by company only.
   - Windows Explorer is now called File Explorer, and the search shortcut Control plus F is stated for File Explorer.
*/
