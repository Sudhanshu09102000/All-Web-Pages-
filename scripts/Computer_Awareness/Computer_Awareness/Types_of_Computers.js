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

/* Field: Computer_Awareness · Subject: Computer · Chapter: Types_of_Computers · 5 concept pages (+ overview) · 16 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🗂️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Types of Computers",
    thumb: {
      image: "images/Computer_Awareness/Computer/Types_of_Computers/thumbnail.png",
      banner: "SSC CGL TIER 2 2026",
      line1: "COMPUTER",
      line2: "TYPES",
      line3: "SUPERCOMPUTER",
      badge: "FULL CLASS",
      ribbon: "FACTS • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Types of Computers | Analog Digital Hybrid Supercomputer | SSC CGL",
      altTitles: ["Types of Computer Trick for SSC CGL", "Supercomputer Facts for All Exams"],
      description: "Types of computers are an easy scoring part of Computer Awareness. In this class we learn analog, digital and hybrid computers, micro, mini and mainframe computers, supercomputers, servers, workstations and embedded systems in a simple way.\n\n📌 IN THIS CLASS\n✅ Three ways to classify computers\n✅ Analog, digital and hybrid\n✅ User capacity of each size\n✅ Supercomputers of India and the world\n✅ Practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ComputerAwareness #Supercomputer",
      tags: ["types of computers", "analog digital hybrid", "supercomputer", "PARAM 8000", "mainframe computer", "minicomputer", "microcomputer", "embedded system", "computer awareness", "SSC CGL computer", "computer tricks", "computer GK", "computer for all exams", "SSC CGL Tier 2", "computer MCQ", "workstation server", "Banking computer", "Railways computer", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "Types of Computers Comp"],
      hashtags: ["SSCCGL", "ComputerAwareness", "Supercomputer"],
      thumbText: "TYPES OF COMPUTERS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🗂️ New class is live: Types of Computers. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 How Computers Are Classified\n00:00 Analog, Digital and Hybrid Computers\n00:00 Micro, Mini and Mainframe Computers\n00:00 Supercomputers\n00:00 Servers, Workstations and Embedded Systems",
      playlist: "SSC CGL Computer Awareness — Full Course"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the different kinds of computers and how they are grouped</u>. These facts are easy marks in Computer Awareness, so we will learn them slowly and clearly.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>5</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>16</b><span>Questions</span></div>
        <div class="cp-stat"><b>~26 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>How Computers Are Classified</b><br>The three ways of grouping computers: by method, by size and by purpose.</li>
        <li><b>Analog, Digital and Hybrid Computers</b><br>How each kind handles data, with an easy example of each.</li>
        <li><b>Micro, Mini and Mainframe Computers</b><br>Computers by size, and how many users each one can serve.</li>
        <li><b>Supercomputers</b><br>The fastest computers, the important Indian and world machines, and how speed is measured.</li>
        <li><b>Servers, Workstations and Embedded Systems</b><br>Special kinds of computers that we meet in daily life.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> questions on supercomputers, user capacity and the analog or digital difference come in almost every Staff Selection Commission computer section.</div>
    `
  },
  2: {
    type: "concept", icon: "🗂️", accent: "#f59e0b", pauseTimer: true,
    title: "How Computers Are Classified",
    html: `
      <p class="cp-lead">Computers come in many shapes and sizes. <u>To keep them in order, we group them in three different ways.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/1.png" alt="A tree diagram: Classification of Computers at the top with three branches: Computational " data-caption="The three bases of classification and the types that come under each." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The first way is by the method of calculation, also called the technology or logic used. This gives digital, analog and hybrid computers.</p>
      <p class="cp-lead">The second way is by size and capability. This gives supercomputers, mainframes, minicomputers and microcomputers.</p>
      <p class="cp-lead">The third way is by purpose. A general purpose computer can do many different jobs, while a special purpose computer is made for one job only.</p>
      <table><thead><tr><th>Basis</th><th>Types</th></tr></thead><tbody><tr><td>Computational method</td><td>Digital, analog, hybrid</td></tr><tr><td>Size and capability</td><td>Super, mainframe, mini, micro</td></tr><tr><td>Purpose</td><td>General purpose, special purpose</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/2.png" alt="A comparison picture: left a laptop labelled General purpose (many jobs), right a washing " data-caption="A laptop does many jobs, while a controller chip inside a machine does one job." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not mix the bases. Digital, analog and hybrid are about how data is handled, not about size.</div>
      <div class="cp-note exam">Remember the order of the three bases: Method, Size, Purpose.</div>
      <div class="cp-mnemonic">M, S, P: Method, Size, Purpose.</div>
    `
  },
  3: {
    questext: "On the basis of purpose, computers are classified as which of the following?",
    options: ["Digital and analog", "General purpose and special purpose", "Micro and mini", "Super and mainframe"],
    correct: "2",
    exptext: "By purpose, computers are general purpose or special purpose. Remember: purpose means the job. Digital and analog are wrong because they describe the method of handling data."
  },
  4: {
    questext: "Consider the following statements about the classification of computers:\n1. Digital, analog and hybrid are types based on the computational method.\n2. Micro, mini, mainframe and super are types based on purpose.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "Only statement 1 is correct. Micro, mini, mainframe and super are grouped by size and capability, not by purpose. Remember: the sizes are about big and small."
  },
  5: {
    questext: "Which of the following is NOT a type of computer based on size and capability?",
    options: ["Supercomputer", "Mainframe computer", "Hybrid computer", "Minicomputer"],
    correct: "3",
    exptext: "Hybrid is a type based on the computational method, not on size. Remember: hybrid means a mix of analog and digital. The other three are all size based types."
  },
  6: {
    type: "concept", icon: "🌡️", accent: "#ec4899", pauseTimer: true,
    title: "Analog, Digital and Hybrid Computers",
    html: `
      <p class="cp-lead">These three types differ in how they handle data. <u>One uses measuring, one uses numbers and one uses both.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/3.png" alt="Three boxes side by side: Analog (a dial thermometer, continuous signal), Digital (binary " data-caption="How analog, digital and hybrid computers work at a glance." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">An analog computer works with data that is measured, such as electrical voltage. It was introduced by Lord Kelvin. A thermometer is a simple analog computer.</p>
      <p class="cp-lead">A digital computer accepts and processes data in the form of numbers. All the letters and symbols are first changed into binary code, which is made of zeros and ones.</p>
      <p class="cp-lead">A hybrid computer uses the features of both analog and digital machines. It can be seen in places such as hospitals, where it measures the patient and then shows digital numbers.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/4.png" alt="analog thermometer and digital thermometer photo" data-caption="An analog dial thermometer next to a digital thermometer, showing the two ways of displaying data." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>Data handled</th><th>Example</th></tr></thead><tbody><tr><td>Analog</td><td>Measured physical quantities such as voltage</td><td>Thermometer</td></tr><tr><td>Digital</td><td>Numbers in binary code</td><td>Laptop</td></tr><tr><td>Hybrid</td><td>Both kinds together</td><td>Hospital monitoring machine</td></tr></tbody></table>
      <div class="cp-note trap">A thermometer with a dial is analog because it measures a physical change. A digital watch is digital because it shows numbers.</div>
      <div class="cp-note exam">Lord Kelvin is linked with analog computers, and binary code is linked with digital computers.</div>
    `
  },
  7: {
    questext: "Who introduced the analog computer?",
    options: ["Charles Babbage", "Tim Berners-Lee", "Konrad Zuse", "Lord Kelvin"],
    correct: "4",
    exptext: "The analog computer was introduced by Lord Kelvin. Remember: Kelvin measures, and analog also measures. Charles Babbage is tempting because he is the father of the computer, but his machines were not analog computers."
  },
  8: {
    questext: "A thermometer is a simple example of which type of computer?",
    options: ["Digital computer", "Hybrid computer", "Analog computer", "Mainframe computer"],
    correct: "3",
    exptext: "A thermometer measures a physical change, so it is a simple analog computer. Remember: measure means analog. A digital computer works with numbers and binary code instead."
  },
  9: {
    questext: "Into which form are all characters converted in a digital computer?",
    options: ["Electrical voltage", "Binary code", "Light signals", "Sound waves"],
    correct: "2",
    exptext: "A digital computer changes every character into binary code made of zeros and ones. Remember: digital means digits. Electrical voltage is tempting but it belongs to analog data."
  },
  10: {
    type: "concept", icon: "💻", accent: "#06b6d4", pauseTimer: true,
    title: "Micro, Mini and Mainframe Computers",
    html: `
      <p class="cp-lead">These three types are grouped by size and by how many users they can serve. <u>The bigger the machine, the more users it can handle.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/5.png" alt="mainframe computer data center photo" data-caption="A mainframe computer, which can serve thousands of users at one time." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A microcomputer is small and not costly. It is made for personal and office use and has the lowest storage and processing speed. A laptop or a desktop is a microcomputer.</p>
      <p class="cp-lead">A minicomputer is stronger than a microcomputer. It has more memory, higher speed and larger storage, and can be used as a server for 2 to 200 users.</p>
      <p class="cp-lead">A mainframe computer has very high memory and speed. It is used as a server and can support thousands of users at the same time.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/6.png" alt="A pyramid picture: Micro at the bottom (one user), Mini in the middle (2 to 200 users), Ma" data-caption="The more powerful the machine, the more users it can serve." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>Users</th><th>Speed and memory</th></tr></thead><tbody><tr><td>Microcomputer</td><td>One user</td><td>Lowest</td></tr><tr><td>Minicomputer</td><td>2 to 200 users</td><td>Higher than micro</td></tr><tr><td>Mainframe</td><td>Thousands of users</td><td>Very high</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix mini with micro. A micro is the smallest and serves one person, while a mini can serve up to 200 users.</div>
      <div class="cp-note exam">Remember the user counts: micro is one, mini is 2 to 200, mainframe is thousands.</div>
    `
  },
  11: {
    questext: "Which type of computer can support 2 to 200 users and can be used as a server?",
    options: ["Microcomputer", "Mainframe computer", "Supercomputer", "Minicomputer"],
    correct: "4",
    exptext: "A minicomputer supports 2 to 200 users. Remember: mini is a middle size with a middle number of users. A mainframe is tempting, but it supports thousands of users."
  },
  12: {
    questext: "Which type of computer has the lowest storage and processing speed?",
    options: ["Microcomputer", "Minicomputer", "Mainframe computer", "Supercomputer"],
    correct: "1",
    exptext: "A microcomputer is the smallest and has the lowest storage and speed. Remember: micro means tiny. A minicomputer is wrong because it is stronger than a microcomputer."
  },
  13: {
    questext: "Which type of computer can serve thousands of users at one time?",
    options: ["Microcomputer", "Minicomputer", "Mainframe computer", "Workstation"],
    correct: "3",
    exptext: "A mainframe computer serves thousands of users. Remember: main means the biggest hub. A minicomputer is tempting but it stops at about 200 users."
  },
  14: {
    type: "concept", icon: "🚀", accent: "#eab308", pauseTimer: true,
    title: "Supercomputers",
    html: `
      <p class="cp-lead">A supercomputer is the fastest and most powerful type of computer. <u>It is used for very hard work that needs huge calculations.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/7.png" alt="PARAM supercomputer C-DAC Pune photo" data-caption="A PARAM supercomputer, built in India by the Centre for Development of Advanced Computing." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Supercomputers are used for research, weather forecasting and weapon design. The speed of a supercomputer is measured in FLOPS, which means floating point operations per second.</p>
      <p class="cp-lead">The CDC 6600 was the first successful supercomputer. India's first supercomputer was PARAM-8000, developed by the Centre for Development of Advanced Computing in Pune in 1991.</p>
      <p class="cp-lead">SahasraT is a supercomputer at the Indian Institute of Science, which is used for research work in India.</p>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>First successful supercomputer</td><td>CDC 6600</td></tr><tr><td>India's first supercomputer</td><td>PARAM-8000</td></tr><tr><td>Developed by</td><td>Centre for Development of Advanced Computing, Pune</td></tr><tr><td>Speed measured in</td><td>FLOPS</td></tr><tr><td>Common use</td><td>Weather forecasting, research</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/8.png" alt="A simple map-style flow: CDC 6600 (first successful) - PARAM-8000 (India's first, 1991) - " data-caption="Three supercomputers to remember and the unit used to measure their speed." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not use MIPS for a supercomputer. MIPS measures the speed of an ordinary processor, while a supercomputer is measured in FLOPS.</div>
      <div class="cp-note exam">Weather forecasting is the most common use of a supercomputer in questions.</div>
      <div class="cp-mnemonic">PARAM starts with P like Pune, and both are linked.</div>
    `
  },
  15: {
    questext: "Which was the first successful supercomputer?",
    options: ["PARAM-8000", "CDC 6600", "UNIVAC", "SahasraT"],
    correct: "2",
    exptext: "The CDC 6600 was the first successful supercomputer. Remember: 66 stands for the sixth sense of speed. PARAM-8000 is tempting but it is the first one of India, built later."
  },
  16: {
    questext: "Which was India's first supercomputer, developed in Pune?",
    options: ["SahasraT", "CDC 6600", "ENIAC", "PARAM-8000"],
    correct: "4",
    exptext: "India's first supercomputer was PARAM-8000, built by the Centre for Development of Advanced Computing in Pune. Remember: PARAM and Pune both start with P. SahasraT is wrong because it is a later machine at the Indian Institute of Science."
  },
  17: {
    questext: "In which unit is the speed of a supercomputer measured?",
    options: ["FLOPS", "Kilobits per second", "Characters per second", "Pages per minute"],
    correct: "1",
    exptext: "Supercomputer speed is measured in FLOPS, floating point operations per second. Remember: F for fast. Pages per minute is wrong because it measures printers."
  },
  18: {
    questext: "Which of the following computers is best suited for weather forecasting?",
    options: ["Thin client", "Server", "Supercomputer", "Workstation"],
    correct: "3",
    exptext: "A supercomputer is used for weather forecasting because the work needs huge calculations. Remember: huge job means super machine. A server is tempting but it only serves other computers."
  },
  19: {
    type: "concept", icon: "🔌", accent: "#2dd4bf", pauseTimer: true,
    title: "Servers, Workstations and Embedded Systems",
    html: `
      <p class="cp-lead">Some computers are named after the job they do rather than their size. <u>You use them every day, often without noticing.</u></p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/9.png" alt="Four icons with labels: Server (serves many computers), Workstation (one user), Informatio" data-caption="Four everyday kinds of computers and the job each one does." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">A server is a dedicated computer that serves the needs and requests of other programs or computers.</p>
      <p class="cp-lead">A workstation usually serves only one user. It is a strong desktop computer used for work such as design.</p>
      <p class="cp-lead">An information appliance is a computer made for one friendly job, such as playing music or taking photographs.</p>
      <p class="cp-lead">An embedded system is a computer with a dedicated function inside a larger system. It is a special chip placed inside things such as a car or an electronic thermostat.</p>
      <div class="cp-fig"><img src="images/Computer_Awareness/Computer/Types_of_Computers/10.png" alt="embedded system circuit board inside car photo" data-caption="An embedded computer chip placed inside a car to control one function." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Kind</th><th>Who or what it serves</th></tr></thead><tbody><tr><td>Server</td><td>Other computers and programs</td></tr><tr><td>Workstation</td><td>Usually one user</td></tr><tr><td>Information appliance</td><td>A single friendly job such as music or photos</td></tr><tr><td>Embedded system</td><td>One function inside a larger system</td></tr></tbody></table>
      <div class="cp-note trap">A server is not the same as a workstation. A server serves many computers, but a workstation usually serves one user.</div>
      <div class="cp-note exam">Embedded computers are the chips found inside cars and thermostats.</div>
    `
  },
  20: {
    questext: "Which are specially designed computer chips that sit inside other devices such as a car or an electronic thermostat?",
    options: ["Servers", "Embedded computers", "Mainframes", "Workstations"],
    correct: "2",
    exptext: "Embedded computers are chips placed inside other devices for one function. Remember: embedded means built in. Servers are wrong because they serve other computers instead of sitting inside machines."
  },
  21: {
    questext: "A workstation usually serves how many users?",
    options: ["Hundreds of users", "Thousands of users", "Only one user", "Exactly two users"],
    correct: "3",
    exptext: "A workstation usually serves only one user. Remember: work station, one worker. Thousands of users is wrong because that is a mainframe."
  },
  22: {
    questext: "Which dedicated computer serves the needs and requests of other programs or computers?",
    options: ["Workstation", "Embedded system", "Information appliance", "Server"],
    correct: "4",
    exptext: "A server is a dedicated computer that serves other programs and computers. Remember: server serves. A workstation is tempting, but it mostly serves one user."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Computer_Awareness/Computer/Types_of_Computers/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a sleek supercomputer rack, a small laptop and a gold-lined branching tree connecting them" },
  "images/Computer_Awareness/Computer/Types_of_Computers/1.png": { t: "fig", about: "A tree diagram: Classification of Computers at the top with three branches: Computational Method (Digital, Analog, Hybrid), Size and Capability (Super, Mainframe, Mini, Micro), Purpose (General Purpose, Special Purpose)." },
  "images/Computer_Awareness/Computer/Types_of_Computers/2.png": { t: "fig", about: "A comparison picture: left a laptop labelled General purpose (many jobs), right a washing machine controller chip labelled Special purpose (one job)." },
  "images/Computer_Awareness/Computer/Types_of_Computers/3.png": { t: "fig", about: "Three boxes side by side: Analog (a dial thermometer, continuous signal), Digital (binary 0 and 1), Hybrid (both together, joined by a plus sign)." },
  "images/Computer_Awareness/Computer/Types_of_Computers/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"analog thermometer and digital thermometer photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Types_of_Computers/4.png. an analog dial and a digital display side by side",
  "images/Computer_Awareness/Computer/Types_of_Computers/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"mainframe computer data center photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Types_of_Computers/5.png. a row of tall mainframe cabinets",
  "images/Computer_Awareness/Computer/Types_of_Computers/6.png": { t: "fig", about: "A pyramid picture: Micro at the bottom (one user), Mini in the middle (2 to 200 users), Mainframe near the top (thousands of users), labels on each level." },
  "images/Computer_Awareness/Computer/Types_of_Computers/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"PARAM supercomputer C-DAC Pune photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Types_of_Computers/7.png. the PARAM supercomputer cabinets",
  "images/Computer_Awareness/Computer/Types_of_Computers/8.png": { t: "fig", about: "A simple map-style flow: CDC 6600 (first successful) -> PARAM-8000 (India's first, 1991) -> SahasraT (Indian Institute of Science), with a ruler labelled FLOPS." },
  "images/Computer_Awareness/Computer/Types_of_Computers/9.png": { t: "fig", about: "Four icons with labels: Server (serves many computers), Workstation (one user), Information appliance (music player), Embedded system (chip inside a car)." },
  "images/Computer_Awareness/Computer/Types_of_Computers/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"embedded system circuit board inside car photo\". Download a clear, suitable photo and save it as images/Computer_Awareness/Computer/Types_of_Computers/10.png. a small circuit board in a car dashboard"
});

/* CHANGE LOG
   - PARAM-8000, India's first supercomputer, was developed by the Centre for Development of Advanced Computing (Pune) in 1991; the earlier text said 1998.
   - The claim about the 'fastest supercomputer in the world' was removed because the title changes every few years.
   - Hybrid computers are explained with hospitals and petrol pumps as examples, instead of geological departments.
   - SahasraT is described as a supercomputer at the Indian Institute of Science, without calling it the fastest.
*/
