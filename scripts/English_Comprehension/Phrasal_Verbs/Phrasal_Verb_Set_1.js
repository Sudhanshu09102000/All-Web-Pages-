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

/* ═══ SNIPPET 4 — put right after SNIPPET 3 (vocabulary files only; build.py adds it automatically) ═══ */
/* ── VOCABULARY-PAGE STYLE SNIPPET: premium, responsive word cards (meaning, Hindi meaning, synonyms, antonyms, usage, picture).
   Every size is in "em", so the whole page grows and shrinks with the portal's font-size control, and the layout reacts to the
   WIDTH OF THE PAGE BOX (container query), not only to the screen. Works in every portal theme and in Light Mode. ── */
(function () {
  var WIDE = ".vc{grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);align-items:start;gap:1.2em 1.6em}" +
    ".vc-main{display:flex;flex-direction:column;gap:1em;min-width:0}" +
    ".vc-side{position:sticky;top:.4em;max-width:none;margin:0;justify-self:stretch}";
  var CSS = [
    ".vc-wrap{container-name:vc;container-type:inline-size;width:100%;max-width:110em;margin:0 auto;font-size:1em;line-height:1.5;-webkit-text-size-adjust:100%;text-size-adjust:100%}",
    ".vc,.vc *{box-sizing:border-box}",
    ".vc{--ar:99,102,241;--a:rgb(var(--ar));--ink:#fff;display:grid;grid-template-columns:minmax(0,1fr);gap:1em;padding:.15em 0 1.2em;color:inherit;font-family:inherit}",
    ".vc :where(p,ol,ul,figure){margin:0;padding:0}",
    ".vc-main{display:contents}",
    ".vc-top{order:0}.vc-p1{order:1}.vc-side{order:2}.vc-p2{order:3}.vc-use{order:4}.vc-mem{order:5}",
    ".vc-top{display:flex;align-items:center;flex-wrap:wrap;gap:.7em}",
    ".vc-pos{display:inline-flex;align-items:center;padding:.4em 1.2em;border-radius:999px;font-size:.95em;font-weight:800;letter-spacing:.17em;text-transform:uppercase;line-height:1.2;color:var(--ink);background:linear-gradient(135deg,var(--a),rgba(var(--ar),.72));box-shadow:0 .55em 1.1em -.55em rgba(var(--ar),.95),inset 0 1px 0 rgba(255,255,255,.45)}",
    ".vc-pron{font-style:italic;font-weight:600;opacity:.8;font-size:1.02em}",
    ".vc-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15em),1fr));gap:1em}",
    ".vc-card{position:relative;min-width:0;overflow:hidden;border-radius:1.1em;padding:1em 1.15em 1.1em 1.4em;border:1px solid rgba(127,127,127,.32);background:linear-gradient(155deg,rgba(var(--ar),.12),rgba(127,127,127,.06) 62%);box-shadow:0 .8em 1.6em -1.2em rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.16)}",
    ".vc-card::before,.vc-cap::before{content:'';position:absolute;left:0;top:0;bottom:0;width:.32em;background:linear-gradient(180deg,var(--a),rgba(var(--ar),.35))}",
    ".vc-syn::before{background:linear-gradient(180deg,#22c55e,rgba(34,197,94,.35))}",
    ".vc-ant::before{background:linear-gradient(180deg,#ef4444,rgba(239,68,68,.35))}",
    ".vc-lab{display:flex;align-items:center;gap:.55em;margin:0 0 .65em;font-size:.76em;font-weight:800;letter-spacing:.17em;text-transform:uppercase;line-height:1.3;opacity:.85}",
    ".vc-lab i{font-style:normal;font-size:1.3em;letter-spacing:0;line-height:1}",
    ".vc-t{margin:0;font-size:1.14em;font-weight:700;line-height:1.45;overflow-wrap:anywhere}",
    ".vc-hi .vc-t{font-size:1.18em;line-height:1.55}",
    ".vc-chips{display:flex;flex-wrap:wrap;gap:.55em;margin:0;padding:0;list-style:none}",
    ".vc-chip{display:inline-block;max-width:100%;padding:.3em .95em;border-radius:999px;border:1px solid;font-size:1em;font-weight:600;line-height:1.35;color:inherit;overflow-wrap:anywhere}",
    ".vc-syn .vc-chip{border-color:rgba(34,197,94,.75);background:linear-gradient(180deg,rgba(34,197,94,.22),rgba(34,197,94,.09))}",
    ".vc-ant .vc-chip{border-color:rgba(239,68,68,.7);background:linear-gradient(180deg,rgba(239,68,68,.2),rgba(239,68,68,.08))}",
    ".vc-use ol{list-style:none;margin:0;padding:0}",
    ".vc-use li{display:flex;align-items:flex-start;gap:.85em;padding:.7em 0;border-top:1px solid rgba(127,127,127,.3)}",
    ".vc-use li:first-child{border-top:0;padding-top:.1em}.vc-use li:last-child{padding-bottom:0}",
    ".vc-n{flex:none;display:grid;place-items:center;width:1.9em;height:1.9em;margin-top:.05em;border-radius:50%;font-size:.9em;font-weight:800;line-height:1;color:var(--ink);background:linear-gradient(145deg,var(--a),rgba(var(--ar),.7));box-shadow:0 .35em .8em -.35em rgba(var(--ar),.9),inset 0 1px 0 rgba(255,255,255,.4)}",
    ".vc-s{margin:0;min-width:0;font-size:1.07em;line-height:1.55;overflow-wrap:anywhere}",
    ".vc-s b{font-weight:800}",
    ".vc-pic{margin-left:.35em;font-size:.95em;white-space:nowrap}",
    ".vc-mem .vc-t{font-size:1.03em;font-weight:600}",
    ".vc-side{display:flex;flex-direction:column;gap:1em;min-width:0;width:100%;max-width:44em;margin:0 auto;justify-self:center}",
    ".vc-fig{position:relative;margin:0;padding:.28em;border-radius:1.55em;background:linear-gradient(135deg,var(--a),#f6dc95 52%,rgba(var(--ar),.55));box-shadow:0 1.5em 2.8em -1.5em rgba(var(--ar),.8),0 .6em 1.3em -.7em rgba(0,0,0,.55)}",
    ".vc-fig img.vc-img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:1.3em;background:rgba(127,127,127,.16)}",
    ".vc-fig .cpm{max-width:none;width:100%;margin:0 auto!important;border-radius:1.3em;min-height:12em}",
    ".vc-cap{position:relative;overflow:hidden;border-radius:1.1em;padding:1em 1.3em 1.15em 1.5em;border:1px solid rgba(var(--ar),.55);background:linear-gradient(150deg,rgba(var(--ar),.18),rgba(var(--ar),.05));box-shadow:0 .8em 1.6em -1.2em rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.16)}",
    ".vc-cap::after{content:'\\201D';position:absolute;right:.45em;bottom:-.3em;font:700 4.2em/1 Georgia,'Times New Roman',serif;opacity:.16;pointer-events:none}",
    ".vc-q{position:relative;margin:0;padding-right:1.4em;font-size:1.1em;font-style:italic;font-weight:600;line-height:1.55;overflow-wrap:anywhere}",
    ".vc-hl{padding:.03em .4em;border-radius:.45em;font-style:normal;font-weight:800;color:inherit;background:rgba(var(--ar),.34)}",
    "@keyframes vc-in{from{opacity:0;transform:translateY(.7em)}to{opacity:1;transform:none}}",
    ".vc-top,.vc-card,.vc-fig,.vc-cap{animation:vc-in .55s cubic-bezier(.2,.7,.2,1) both}",
    ".vc-fig{animation-delay:.08s}.vc-p2 .vc-card{animation-delay:.1s}.vc-cap{animation-delay:.16s}.vc-use{animation-delay:.18s}",
    "@media (prefers-reduced-motion:reduce){.vc *{animation:none!important}}",
    "@container vc (min-width:58em){" + WIDE + "}",
    "@container vc (max-width:28em){.vc{gap:.85em}.vc-card,.vc-cap{padding:.85em .9em .95em 1.15em}.vc-t{font-size:1.06em}.vc-s{font-size:1.03em}}",
    "@supports not (container-type:inline-size){@media (min-width:58em){" + WIDE + "}}",
    /* Light Mode of the portal: white cards, black text and borders (like the plain portal pages), accent colour kept on the side bar, pill and numbers */
    "html.lite-mode .vc,html.lite-mode .vc *{color:#000!important;-webkit-text-fill-color:#000!important;text-shadow:none!important}",
    "html.lite-mode .vc-card,html.lite-mode .vc-cap{background:#fff!important;background-image:none!important;border:2px solid #000!important;box-shadow:none!important}",
    "html.lite-mode .vc-fig{background:#000!important;box-shadow:none!important}",
    "html.lite-mode .vc .vc-pos,html.lite-mode .vc .vc-n{color:var(--ink)!important;-webkit-text-fill-color:var(--ink)!important;background:var(--a)!important;background-image:none!important;border:2px solid #000!important;box-shadow:none!important}",
    "html.lite-mode .vc .vc-hl{background:rgba(var(--ar),.4)!important}",
    "html.lite-mode .vc-syn .vc-chip{background:#dcfce7!important;border-color:#166534!important}",
    "html.lite-mode .vc-ant .vc-chip{background:#fee2e2!important;border-color:#991b1b!important}",
    "html.lite-mode .vc-syn .vc-chip,html.lite-mode .vc-syn .vc-chip *{color:#14532d!important;-webkit-text-fill-color:#14532d!important}",
    "html.lite-mode .vc-ant .vc-chip,html.lite-mode .vc-ant .vc-chip *{color:#7f1d1d!important;-webkit-text-fill-color:#7f1d1d!important}"
  ].join("\n");
  if (document.getElementById("vc-style")) return;
  var s = document.createElement("style");
  s.id = "vc-style";
  s.textContent = CSS;
  (document.head || document.documentElement).appendChild(s);
})();

/* Field: English · Subject: Phrasal_Verbs · Chapter: Phrasal_Verb_Set_1 · 50 concept pages (+ overview) · 100 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔗", accent: "#6366f1", pauseTimer: true,
    title: "Phrasal Verbs Class — From Act Out to Cut Down",
    thumb: {
      image: "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "MASTER",
      line2: "PHRASAL VERBS",
      line3: "ACT TO CUT",
      badge: "50 VERBS",
      ribbon: "MEANING • USAGE • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "50 Phrasal Verbs with Pictures and Hindi Meaning | SSC CGL English",
      altTitles: ["Important Phrasal Verbs for SSC CGL", "Learn 50 Phrasal Verbs the Easy Way"],
      description: "Learn 50 phrasal verbs the easy way, from Act Out to Cut Down. Every phrasal verb comes with its meaning, Hindi meaning, three example sentences and a picture clue, followed by two exam-style questions.\n\n📌 IN THIS CLASS\n✅ Meaning and Hindi meaning\n✅ Separable and inseparable use\n✅ Two exam questions for every phrasal verb\n\n👍 Like, share, subscribe.\n\n#SSCCGL #PhrasalVerbs #English",
      tags: ["phrasal verbs", "phrasal verbs for ssc cgl", "phrasal verbs in hindi", "english grammar", "ssc english", "ssc cgl english", "phrasal verbs quiz", "important phrasal verbs", "english vocabulary", "bank exam english", "railway exam english", "defence exam english", "phrasal verbs with examples", "break phrasal verbs", "call phrasal verbs", "come phrasal verbs", "bring phrasal verbs", "spoken english", "competitive english", "fill in the blanks", "english for beginners", "hindi meaning", "SSC CGL", "UPSC", "Banking", "PV Act out to Cut down tricks"],
      hashtags: ["SSCCGL", "PhrasalVerbs", "English"],
      thumbText: "50 PHRASAL VERBS",
      pinnedComment: "📌 Solve the questions and write your score below 👇",
      communityPost: "🔗 New phrasal verb class is live! Try the questions and tell me your score 🎯",
      chapters: "00:00 Class overview",
      playlist: "English Phrasal Verbs — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, picture-based phrasal verb class</u>. For every phrasal verb you will see the meaning, the Hindi meaning, example sentences and one picture.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>50</b><span>Phrasal verbs</span></div>
        <div class="cp-stat"><b>100</b><span>Questions</span></div>
        <div class="cp-stat"><b>~125 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Phrasal verbs 1 to 5</b><br>Act out, Act up, Add up, Ask after, Ask around. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 6 to 10</b><br>Ask out, Attend to, Back out, Back down, Back up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 11 to 15</b><br>Bail out, Bank on, Become of, Blow away, Blow out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 16 to 20</b><br>Blow up, Break away, Break down, Break in, Break into. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 21 to 25</b><br>Break off, Break out, Break through, Break up, Bring down. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 26 to 30</b><br>Bring out, Bring up, Call back, Call for, Call off. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 31 to 35</b><br>Call out, Carry on, Carry out, Catch on, Catch up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 36 to 40</b><br>Change into, Change over, Clean out, Come across, Come along. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 41 to 45</b><br>Come apart, Come down, Come off, Come out, Come over. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 46 to 50</b><br>Come up, Come up with, Cut across, Cut back, Cut down. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> fill-in-the-blank, sentence improvement and meaning questions often test phrasal verbs, so each one you learn well can win you a mark.</div>
    `
  },
  2: {
    type: "concept", icon: "🔹", accent: "#2353c7", pauseTimer: true,
    title: "Act out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to perform a story or event through actions</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अभिनय करके दिखाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">perform</li><li class="vc-chip">enact</li><li class="vc-chip">dramatise</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The children <b>act out</b> the story of the clever crow. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She asked us to <b>act</b> the scene <b>out</b> in pairs.</p></li><li><span class="vc-n">3</span><p class="vc-s">He can <b>act out</b> a whole cricket match alone.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/1.png" alt="Illustration of the phrasal verb act out: On a small classroom stage, three children in paper crowns and animal masks perform a story with b" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The children <mark class="vc-hl">act out</mark> the story of the clever crow.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nAct out",
    options: ["To cancel a plan", "To perform a story or event through actions", "To behave badly", "To leave suddenly"],
    correct: "2",
    exptext: "✅ Act out means to perform a story or event through actions. 📌 Link it with the word perform. ❌ The tempting choice, To cancel a plan, does not give this meaning."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nThe students will ______ the famous story on Annual Day.",
    options: ["act for", "act up", "act on", "act out"],
    correct: "4",
    exptext: "✅ Act out fits because it means to perform a story or event through actions. 📌 Read the whole sentence for the clue. ❌ Act up is wrong because its meaning does not suit this sentence."
  },
  5: {
    type: "concept", icon: "🔹", accent: "#23c7ac", pauseTimer: true,
    title: "Act up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to behave badly or stop working properly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">शरारत करना, खराब होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">misbehave</li><li class="vc-chip">malfunction</li><li class="vc-chip">play up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">behave</li><li class="vc-chip">work properly</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">My old scooter tends to <b>act up</b> on cold mornings. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The little boy started to <b>act up</b> at the wedding.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her knee began to <b>act up</b> after the long walk.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/2.png" alt="Illustration of the phrasal verb act up: A frustrated man in office clothes kicks the starter of an old smoking scooter on a frosty morning," loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">My old scooter tends to <mark class="vc-hl">act up</mark> on cold mornings.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nAct up",
    options: ["Behave", "Misbehave", "Grumble", "Hurry"],
    correct: "1",
    exptext: "✅ Act up means to behave badly or stop working properly, so behave is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Misbehave is wrong because it is close in meaning, not opposite."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\nThe printer always starts to ______ when I am in a hurry.",
    options: ["act for", "act out", "act up", "act as"],
    correct: "3",
    exptext: "✅ Act up fits because it means to behave badly or stop working properly. 📌 Read the whole sentence for the clue. ❌ Act out is wrong because its meaning does not suit this sentence."
  },
  8: {
    type: "concept", icon: "🔹", accent: "#2ac723", pauseTimer: true,
    title: "Add up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make sense or seem true</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">तर्कसंगत लगना, मेल खाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">make sense</li><li class="vc-chip">be consistent</li><li class="vc-chip">hang together</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">contradict</li><li class="vc-chip">conflict</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">His story about the missing money does not <b>add up</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The dates in her account simply did not <b>add up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Once we heard his side, everything began to <b>add up</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/3.png" alt="Illustration of the phrasal verb add up: A puzzled detective stands before a board covered with photographs and strings, holding one jigsaw " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">His story about the missing money does not <mark class="vc-hl">add up</mark>.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nAdd up",
    options: ["To become smaller", "To make sense or seem true", "To start a fight", "To give up hope"],
    correct: "2",
    exptext: "✅ Add up means to make sense or seem true. 📌 Link it with the word make sense. ❌ The tempting choice, To become smaller, does not give this meaning."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nThe witness gave two different times, so her statement does not ______.",
    options: ["add in", "add to", "add on", "add up"],
    correct: "4",
    exptext: "✅ Add up fits because it means to make sense or seem true. 📌 Read the whole sentence for the clue. ❌ Add to is wrong because its meaning does not suit this sentence."
  },
  11: {
    type: "concept", icon: "🔹", accent: "#bac723", pauseTimer: true,
    title: "Ask after",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to ask about someone's health or well-being</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हालचाल पूछना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">enquire after</li><li class="vc-chip">ask about</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">ignore</li><li class="vc-chip">disregard</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">My uncle always telephones to <b>ask after</b> my parents. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>ask after</b> Ravi when you meet his mother.</p></li><li><span class="vc-n">3</span><p class="vc-s">The neighbours came to <b>ask after</b> the sick child.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/4.png" alt="Illustration of the phrasal verb ask after: At a doorway, a kind elderly neighbour holding a basket of fruit speaks with concern to a woman," loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">My uncle always telephones to <mark class="vc-hl">ask after</mark> my parents.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nAsk after",
    options: ["Ignore", "Enquire after", "Visit", "Remember"],
    correct: "1",
    exptext: "✅ Ask after means to ask about someone's health or well-being, so ignore is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Enquire after is wrong because it is close in meaning, not opposite."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nWhen I met our old teacher, she stopped to ______ my family.",
    options: ["ask out", "ask for", "ask after", "ask in"],
    correct: "3",
    exptext: "✅ Ask after fits because it means to ask about someone's health or well-being. 📌 Read the whole sentence for the clue. ❌ Ask for is wrong because its meaning does not suit this sentence."
  },
  14: {
    type: "concept", icon: "🔹", accent: "#c74523", pauseTimer: true,
    title: "Ask around",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to ask many people for information</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कई लोगों से पूछताछ करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">enquire</li><li class="vc-chip">make enquiries</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I will <b>ask around</b> to find a good plumber. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">If you <b>ask around</b>, someone may know the owner.</p></li><li><span class="vc-n">3</span><p class="vc-s">She had to <b>ask around</b> before finding a cheap room.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/5.png" alt="Illustration of the phrasal verb ask around: In a busy market lane, a young woman with a paper in her hand moves from shopkeeper to shopkeep" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I will <mark class="vc-hl">ask around</mark> to find a good plumber.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nAsk around",
    options: ["To walk in circles", "To ask many people for information", "To refuse to answer", "To give a party"],
    correct: "2",
    exptext: "✅ Ask around means to ask many people for information. 📌 Link it with the word enquire. ❌ The tempting choice, To walk in circles, does not give this meaning."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nI do not know any tailor here, but I can ______.",
    options: ["ask in", "ask after", "ask out", "ask around"],
    correct: "4",
    exptext: "✅ Ask around fits because it means to ask many people for information. 📌 Read the whole sentence for the clue. ❌ Ask after is wrong because its meaning does not suit this sentence."
  },
  17: {
    type: "concept", icon: "🔹", accent: "#c72391", pauseTimer: true,
    title: "Ask out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to invite someone on a date or outing</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साथ घूमने के लिए आमंत्रित करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">invite out</li><li class="vc-chip">take out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">turn down</li><li class="vc-chip">reject</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Rohan finally gathered courage to <b>ask</b> Neha <b>out</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He wants to <b>ask out</b> his colleague for dinner.</p></li><li><span class="vc-n">3</span><p class="vc-s">She was surprised when he <b>asked</b> her <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/6.png" alt="Illustration of the phrasal verb ask out: A nervous young man holding a single rose smiles shyly at a young woman outside a cafe, pointing h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Rohan finally gathered courage to <mark class="vc-hl">ask</mark> Neha <mark class="vc-hl">out</mark>.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nAsk out",
    options: ["Turn down", "Invite out", "Introduce", "Admire"],
    correct: "1",
    exptext: "✅ Ask out means to invite someone on a date or outing, so turn down is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Invite out is wrong because it is close in meaning, not opposite."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nHe is too shy to ______ the girl he likes for coffee.",
    options: ["ask around", "ask after", "ask out", "ask in"],
    correct: "3",
    exptext: "✅ Ask out fits because it means to invite someone on a date or outing. 📌 Read the whole sentence for the clue. ❌ Ask after is wrong because its meaning does not suit this sentence."
  },
  20: {
    type: "concept", icon: "🔹", accent: "#6e23c7", pauseTimer: true,
    title: "Attend to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to deal with a task or take care of someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ध्यान देना, संभालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">deal with</li><li class="vc-chip">look after</li><li class="vc-chip">handle</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">neglect</li><li class="vc-chip">ignore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A nurse rushed to <b>attend to</b> the injured passenger. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I have some urgent work to <b>attend to</b> today.</p></li><li><span class="vc-n">3</span><p class="vc-s">The waiter will <b>attend to</b> you in a minute.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/7.png" alt="Illustration of the phrasal verb attend to: At a railway platform, a nurse kneels beside an injured passenger, carefully bandaging his arm w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A nurse rushed to <mark class="vc-hl">attend to</mark> the injured passenger.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nAttend to",
    options: ["To be present at school", "To deal with a task or take care of someone", "To wait for a bus", "To forget a duty"],
    correct: "2",
    exptext: "✅ Attend to means to deal with a task or take care of someone. 📌 Link it with the word deal with. ❌ The tempting choice, To be present at school, does not give this meaning."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nThe manager left the meeting to ______ an angry customer.",
    options: ["tend from", "attend on to", "turn to", "attend to"],
    correct: "4",
    exptext: "✅ Attend to fits because it means to deal with a task or take care of someone. 📌 Read the whole sentence for the clue. ❌ Attend on to is wrong because its meaning does not suit this sentence."
  },
  23: {
    type: "concept", icon: "🔹", accent: "#2368c7", pauseTimer: true,
    title: "Back out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to withdraw from a promise or agreement</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">वादे से मुकर जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">withdraw</li><li class="vc-chip">pull out</li><li class="vc-chip">renege</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">commit</li><li class="vc-chip">go ahead</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He promised to invest but chose to <b>back out</b> later. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not <b>back out</b> after giving your word.</p></li><li><span class="vc-n">3</span><p class="vc-s">Two players had to <b>back out</b> of the tour.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/8.png" alt="Illustration of the phrasal verb back out: At a signing table, a man stands up and steps backwards with raised palms, leaving an unsigned ag" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He promised to invest but chose to <mark class="vc-hl">back out</mark> later.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBack out",
    options: ["Commit", "Withdraw", "Hesitate", "Bargain"],
    correct: "1",
    exptext: "✅ Back out means to withdraw from a promise or agreement, so commit is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Withdraw is wrong because it is close in meaning, not opposite."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nThe buyer decided to ______ of the deal at the last moment.",
    options: ["break out", "back up", "back out", "bring out"],
    correct: "3",
    exptext: "✅ Back out fits because it means to withdraw from a promise or agreement. 📌 Read the whole sentence for the clue. ❌ Back up is wrong because its meaning does not suit this sentence."
  },
  26: {
    type: "concept", icon: "🔹", accent: "#23c797", pauseTimer: true,
    title: "Back down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to give up a claim or demand</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पीछे हट जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">give in</li><li class="vc-chip">yield</li><li class="vc-chip">retreat</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stand firm</li><li class="vc-chip">persist</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The union refused to <b>back down</b> on its demand. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He had to <b>back down</b> when shown the proof.</p></li><li><span class="vc-n">3</span><p class="vc-s">Neither side wanted to <b>back down</b> in the argument.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/9.png" alt="Illustration of the phrasal verb back down: Two men argue across a table, and one slowly lowers his pointing finger and steps back with droo" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The union refused to <mark class="vc-hl">back down</mark> on its demand.</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBack down",
    options: ["To climb down a ladder", "To give up a claim or demand", "To insist strongly", "To fall ill"],
    correct: "2",
    exptext: "✅ Back down means to give up a claim or demand. 📌 Link it with the word give in. ❌ The tempting choice, To climb down a ladder, does not give this meaning."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nFaced with strong public anger, the company had to ______.",
    options: ["bring down", "back up", "break down", "back down"],
    correct: "4",
    exptext: "✅ Back down fits because it means to give up a claim or demand. 📌 Read the whole sentence for the clue. ❌ Back up is wrong because its meaning does not suit this sentence."
  },
  29: {
    type: "concept", icon: "🔹", accent: "#3fc723", pauseTimer: true,
    title: "Back up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to support someone or make a copy of data</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साथ देना, प्रतिलिपि बनाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">support</li><li class="vc-chip">assist</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">oppose</li><li class="vc-chip">undermine</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Will you <b>back</b> me <b>up</b> if the boss disagrees? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Always <b>back up</b> your files before repairing the computer.</p></li><li><span class="vc-n">3</span><p class="vc-s">The data will <b>back up</b> her claim about pollution.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/10.png" alt="Illustration of the phrasal verb back up: In a meeting room, a young employee speaks to a stern manager while a colleague stands firmly besi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Will you <mark class="vc-hl">back</mark> me <mark class="vc-hl">up</mark> if the boss disagrees?</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBack up",
    options: ["Oppose", "Support", "Question", "Follow"],
    correct: "1",
    exptext: "✅ Back up means to support someone or make a copy of data, so oppose is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Support is wrong because it is close in meaning, not opposite."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nI need witnesses to ______ my version of the accident.",
    options: ["back down", "back out", "back up", "back off"],
    correct: "3",
    exptext: "✅ Back up fits because it means to support someone or make a copy of data. 📌 Read the whole sentence for the clue. ❌ Back out is wrong because its meaning does not suit this sentence."
  },
  32: {
    type: "concept", icon: "🔹", accent: "#c7c023", pauseTimer: true,
    title: "Bail out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to rescue from trouble, usually with money</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">संकट से उबारना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">rescue</li><li class="vc-chip">save</li><li class="vc-chip">help out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">abandon</li><li class="vc-chip">desert</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">His father had to <b>bail</b> him <b>out</b> again. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The government agreed to <b>bail out</b> the failing bank.</p></li><li><span class="vc-n">3</span><p class="vc-s">Friends stepped in to <b>bail out</b> the struggling shop.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/11.png" alt="Illustration of the phrasal verb bail out: A man stuck in a deep pit labelled DEBT reaches upward while an older man lowers a strong rope ti" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">His father had to <mark class="vc-hl">bail</mark> him <mark class="vc-hl">out</mark> again.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBail out",
    options: ["To put someone in prison", "To rescue from trouble, usually with money", "To start a company", "To waste money"],
    correct: "2",
    exptext: "✅ Bail out means to rescue from trouble, usually with money. 📌 Link it with the word rescue. ❌ The tempting choice, To put someone in prison, does not give this meaning."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nThe state refused to ______ the loss-making airline.",
    options: ["break out", "back out", "blow out", "bail out"],
    correct: "4",
    exptext: "✅ Bail out fits because it means to rescue from trouble, usually with money. 📌 Read the whole sentence for the clue. ❌ Back out is wrong because its meaning does not suit this sentence."
  },
  35: {
    type: "concept", icon: "🔹", accent: "#c73023", pauseTimer: true,
    title: "Bank on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to depend on someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भरोसा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">rely on</li><li class="vc-chip">count on</li><li class="vc-chip">depend on</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">doubt</li><li class="vc-chip">distrust</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">You can <b>bank on</b> Meera to finish the work. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Farmers cannot <b>bank on</b> timely rain every year.</p></li><li><span class="vc-n">3</span><p class="vc-s">I would not <b>bank on</b> his promise.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/12.png" alt="Illustration of the phrasal verb bank on: A relaxed team captain smiles and points proudly at his reliable goalkeeper, who stands calmly bef" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">You can <mark class="vc-hl">bank on</mark> Meera to finish the work.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBank on",
    options: ["Doubt", "Rely on", "Hope for", "Borrow from"],
    correct: "1",
    exptext: "✅ Bank on means to depend on someone or something, so doubt is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Rely on is wrong because it is close in meaning, not opposite."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nWe can always ______ our grandfather for honest advice.",
    options: ["turn on", "bank up", "bank on", "take on"],
    correct: "3",
    exptext: "✅ Bank on fits because it means to depend on someone or something. 📌 Read the whole sentence for the clue. ❌ Bank up is wrong because its meaning does not suit this sentence."
  },
  38: {
    type: "concept", icon: "🔹", accent: "#c723a6", pauseTimer: true,
    title: "Become of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to happen to someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">क्या हुआ, क्या होगा</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">happen to</li><li class="vc-chip">befall</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">What will <b>become of</b> the children without their parents? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Nobody knows what <b>became of</b> the old painting.</p></li><li><span class="vc-n">3</span><p class="vc-s">I often wonder what has <b>become of</b> my classmate.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/13.png" alt="Illustration of the phrasal verb become of: An old woman sits by a window holding a faded school photograph, looking thoughtfully at one fac" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">What will <mark class="vc-hl">become of</mark> the children without their parents?</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBecome of",
    options: ["To look attractive on", "To happen to someone or something", "To change into a leader", "To arrive at"],
    correct: "2",
    exptext: "✅ Become of means to happen to someone or something. 📌 Link it with the word happen to. ❌ The tempting choice, To look attractive on, does not give this meaning."
  },
  40: {
    questext: "Select the most appropriate option to fill in the blank.\nWhat will ______ these workers if the factory closes?",
    options: ["turn into", "come of age", "get at", "become of"],
    correct: "4",
    exptext: "✅ Become of fits because it means to happen to someone or something. 📌 Read the whole sentence for the clue. ❌ Come of age is wrong because its meaning does not suit this sentence."
  },
  41: {
    type: "concept", icon: "🔹", accent: "#5923c7", pauseTimer: true,
    title: "Blow away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to impress someone very much</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चकित कर देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">amaze</li><li class="vc-chip">astonish</li><li class="vc-chip">impress</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">bore</li><li class="vc-chip">disappoint</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The young singer's voice will <b>blow</b> you <b>away</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The view from the hilltop <b>blew away</b> every visitor.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her painting skills really <b>blew</b> the judges <b>away</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/14.png" alt="Illustration of the phrasal verb blow away: A young singer performs on a bright stage while the judges lean back in their chairs with wide e" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The young singer's voice will <mark class="vc-hl">blow</mark> you <mark class="vc-hl">away</mark>.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBlow away",
    options: ["Bore", "Amaze", "Confuse", "Amuse"],
    correct: "1",
    exptext: "✅ Blow away means to impress someone very much, so bore is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Amaze is wrong because it is close in meaning, not opposite."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nThe magician's final trick will surely ______ the audience.",
    options: ["blow up", "blow out", "blow away", "blow over"],
    correct: "3",
    exptext: "✅ Blow away fits because it means to impress someone very much. 📌 Read the whole sentence for the clue. ❌ Blow out is wrong because its meaning does not suit this sentence."
  },
  44: {
    type: "concept", icon: "🔹", accent: "#237dc7", pauseTimer: true,
    title: "Blow out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to put out a flame by blowing</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">फूँक मारकर बुझाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">extinguish</li><li class="vc-chip">put out</li><li class="vc-chip">snuff</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">light</li><li class="vc-chip">kindle</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She closed her eyes to <b>blow out</b> the candles. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A sudden gust can <b>blow</b> the lamp <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>blow out</b> the match before throwing it.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/15.png" alt="Illustration of the phrasal verb blow out: A happy little girl with puffed cheeks blows at seven candles on a birthday cake, small curls of " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She closed her eyes to <mark class="vc-hl">blow out</mark> the candles.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBlow out",
    options: ["To light a fire", "To put out a flame by blowing", "To fill with air", "To praise loudly"],
    correct: "2",
    exptext: "✅ Blow out means to put out a flame by blowing. 📌 Link it with the word extinguish. ❌ The tempting choice, To light a fire, does not give this meaning."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nThe strong wind threatened to ______ the oil lamp.",
    options: ["blow in", "blow up", "blow over", "blow out"],
    correct: "4",
    exptext: "✅ Blow out fits because it means to put out a flame by blowing. 📌 Read the whole sentence for the clue. ❌ Blow up is wrong because its meaning does not suit this sentence."
  },
  47: {
    type: "concept", icon: "🔹", accent: "#23c782", pauseTimer: true,
    title: "Blow up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,130;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to explode or destroy by an explosion</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विस्फोट करना, उड़ा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">explode</li><li class="vc-chip">detonate</li><li class="vc-chip">burst</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">defuse</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The engineers will <b>blow up</b> the unsafe old bridge. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Enemy soldiers tried to <b>blow</b> the railway line <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">The gas cylinder could <b>blow up</b> near a fire.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/16.png" alt="Illustration of the phrasal verb blow up: At a safe distance, engineers in helmets watch an old broken bridge explode into dust and stones a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The engineers will <mark class="vc-hl">blow up</mark> the unsafe old bridge.</p></div></div>
      </div></div>
    `
  },
  48: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBlow up",
    options: ["Defuse", "Explode", "Damage", "Inflate"],
    correct: "1",
    exptext: "✅ Blow up means to explode or destroy by an explosion, so defuse is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Explode is wrong because it is close in meaning, not opposite."
  },
  49: {
    questext: "Select the most appropriate option to fill in the blank.\nThe army used dynamite to ______ the enemy's storehouse.",
    options: ["blow over", "blow out", "blow up", "blow in"],
    correct: "3",
    exptext: "✅ Blow up fits because it means to explode or destroy by an explosion. 📌 Read the whole sentence for the clue. ❌ Blow out is wrong because its meaning does not suit this sentence."
  },
  50: {
    type: "concept", icon: "🔹", accent: "#54c723", pauseTimer: true,
    title: "Break away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:84,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to separate from a group or escape</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अलग होना, छूट भागना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">separate</li><li class="vc-chip">split off</li><li class="vc-chip">escape</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">join</li><li class="vc-chip">unite</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Some members decided to <b>break away</b> from the party. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The thief tried to <b>break away</b> from the constable.</p></li><li><span class="vc-n">3</span><p class="vc-s">One cyclist managed to <b>break away</b> from the group.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/17.png" alt="Illustration of the phrasal verb break away: A single cyclist pedals hard far ahead of a tight bunch of riders on a mountain road, looking b" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Some members decided to <mark class="vc-hl">break away</mark> from the party.</p></div></div>
      </div></div>
    `
  },
  51: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBreak away",
    options: ["To join a group", "To separate from a group or escape", "To enter by force", "To lose control"],
    correct: "2",
    exptext: "✅ Break away means to separate from a group or escape. 📌 Link it with the word separate. ❌ The tempting choice, To join a group, does not give this meaning."
  },
  52: {
    questext: "Select the most appropriate option to fill in the blank.\nA small faction threatened to ______ and form its own party.",
    options: ["break even", "break in", "break down", "break away"],
    correct: "4",
    exptext: "✅ Break away fits because it means to separate from a group or escape. 📌 Read the whole sentence for the clue. ❌ Break in is wrong because its meaning does not suit this sentence."
  },
  53: {
    type: "concept", icon: "🔹", accent: "#c7ab23", pauseTimer: true,
    title: "Break down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,171,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop working</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खराब हो जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fail</li><li class="vc-chip">malfunction</li><li class="vc-chip">stall</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">work</li><li class="vc-chip">function</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Our bus may <b>break down</b> on this rough road. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The lift tends to <b>break down</b> during power cuts.</p></li><li><span class="vc-n">3</span><p class="vc-s">If the machine should <b>break down</b>, call the mechanic.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/18.png" alt="Illustration of the phrasal verb break down: A crowded bus stands stopped on a hill road with smoke rising from its open bonnet, while the d" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Our bus may <mark class="vc-hl">break down</mark> on this rough road.</p></div></div>
      </div></div>
    `
  },
  54: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBreak down",
    options: ["Work", "Fail", "Slow", "Halt"],
    correct: "1",
    exptext: "✅ Break down means to stop working, so work is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Fail is wrong because it is close in meaning, not opposite."
  },
  55: {
    questext: "Select the most appropriate option to fill in the blank.\nWe were late because our car chose to ______ on the highway.",
    options: ["break out", "break in", "break down", "break up"],
    correct: "3",
    exptext: "✅ Break down fits because it means to stop working. 📌 Read the whole sentence for the clue. ❌ Break in is wrong because its meaning does not suit this sentence."
  },
  56: {
    type: "concept", icon: "🔹", accent: "#c7232b", pauseTimer: true,
    title: "Break in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,43;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to enter a building by force</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ज़बरदस्ती घुसना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">force entry</li><li class="vc-chip">intrude</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">exit</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Thieves tried to <b>break in</b> through the kitchen window. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Someone may <b>break in</b> if you leave it unlocked.</p></li><li><span class="vc-n">3</span><p class="vc-s">The dog barked when a stranger tried to <b>break in</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/19.png" alt="Illustration of the phrasal verb break in: At night, a masked thief forces open a window with an iron rod while a dog barks loudly inside an" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Thieves tried to <mark class="vc-hl">break in</mark> through the kitchen window.</p></div></div>
      </div></div>
    `
  },
  57: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBreak in",
    options: ["To go out for a walk", "To enter a building by force", "To end a friendship", "To stop working"],
    correct: "2",
    exptext: "✅ Break in means to enter a building by force. 📌 Link it with the word force entry. ❌ The tempting choice, To go out for a walk, does not give this meaning."
  },
  58: {
    questext: "Select the most appropriate option to fill in the blank.\nBurglars managed to ______ while the family was away.",
    options: ["break down", "break up", "break off", "break in"],
    correct: "4",
    exptext: "✅ Break in fits because it means to enter a building by force. 📌 Read the whole sentence for the clue. ❌ Break up is wrong because its meaning does not suit this sentence."
  },
  59: {
    type: "concept", icon: "🔹", accent: "#c723bb", pauseTimer: true,
    title: "Break into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,187;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to enter by force in order to steal</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सेंध लगाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">burgle</li><li class="vc-chip">raid</li><li class="vc-chip">force into</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Two men tried to <b>break into</b> the jewellery shop. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">It is hard to <b>break into</b> a locked iron safe.</p></li><li><span class="vc-n">3</span><p class="vc-s">Hackers attempt to <b>break into</b> bank computers daily.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/20.png" alt="Illustration of the phrasal verb break into: Two masked men bend the shutter of a jewellery shop at midnight with a crowbar while a security" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Two men tried to <mark class="vc-hl">break into</mark> the jewellery shop.</p></div></div>
      </div></div>
    `
  },
  60: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBreak into",
    options: ["To enter by force in order to steal", "To escape from jail", "To stop a talk", "To divide property"],
    correct: "1",
    exptext: "✅ Break into means to enter by force in order to steal. 📌 Link it with the word burgle. ❌ The tempting choice, To escape from jail, does not give this meaning."
  },
  61: {
    questext: "Select the most appropriate option to fill in the blank.\nA gang planned to ______ the warehouse at night.",
    options: ["break off", "break out", "break into", "break up"],
    correct: "3",
    exptext: "✅ Break into fits because it means to enter by force in order to steal. 📌 Read the whole sentence for the clue. ❌ Break out is wrong because its meaning does not suit this sentence."
  },
  62: {
    type: "concept", icon: "🔹", accent: "#4423c7", pauseTimer: true,
    title: "Break off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:68,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to end a relationship or talks suddenly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक तोड़ देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">end</li><li class="vc-chip">terminate</li><li class="vc-chip">discontinue</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">resume</li><li class="vc-chip">continue</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The two nations may <b>break off</b> trade talks. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She decided to <b>break off</b> the engagement.</p></li><li><span class="vc-n">3</span><p class="vc-s">He would <b>break</b> the conversation <b>off</b> without warning.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/21.png" alt="Illustration of the phrasal verb break off: Two diplomats rise angrily from opposite sides of a long table, turning their backs on each othe" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The two nations may <mark class="vc-hl">break off</mark> trade talks.</p></div></div>
      </div></div>
    `
  },
  63: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBreak off",
    options: ["To begin a friendship", "To end a relationship or talks suddenly", "To enter suddenly", "To become ill"],
    correct: "2",
    exptext: "✅ Break off means to end a relationship or talks suddenly. 📌 Link it with the word end. ❌ The tempting choice, To begin a friendship, does not give this meaning."
  },
  64: {
    questext: "Select the most appropriate option to fill in the blank.\nThe company threatened to ______ all dealings with the supplier.",
    options: ["break down", "break in", "break out", "break off"],
    correct: "4",
    exptext: "✅ Break off fits because it means to end a relationship or talks suddenly. 📌 Read the whole sentence for the clue. ❌ Break in is wrong because its meaning does not suit this sentence."
  },
  65: {
    type: "concept", icon: "🔹", accent: "#2392c7", pauseTimer: true,
    title: "Break out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,146,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to start suddenly, as war, fire or disease</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक फैलना या शुरू होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">erupt</li><li class="vc-chip">flare up</li><li class="vc-chip">begin</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">die down</li><li class="vc-chip">subside</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A fire can <b>break out</b> from a loose wire. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Cholera may <b>break out</b> after the flood.</p></li><li><span class="vc-n">3</span><p class="vc-s">Fighting could <b>break out</b> between the two groups.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/22.png" alt="Illustration of the phrasal verb break out: Bright flames suddenly leap from a sparking electric socket in a shop, as startled workers rush " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A fire can <mark class="vc-hl">break out</mark> from a loose wire.</p></div></div>
      </div></div>
    `
  },
  66: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBreak out",
    options: ["Die down", "Erupt", "Spread", "Worsen"],
    correct: "1",
    exptext: "✅ Break out means to start suddenly, as war, fire or disease, so die down is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Erupt is wrong because it is close in meaning, not opposite."
  },
  67: {
    questext: "Select the most appropriate option to fill in the blank.\nDoctors fear that an epidemic may ______ in the camp.",
    options: ["break off", "break in", "break out", "break up"],
    correct: "3",
    exptext: "✅ Break out fits because it means to start suddenly, as war, fire or disease. 📌 Read the whole sentence for the clue. ❌ Break in is wrong because its meaning does not suit this sentence."
  },
  68: {
    type: "concept", icon: "🔹", accent: "#23c76d", pauseTimer: true,
    title: "Break through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,109;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to force a way past a barrier</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाधा पार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">penetrate</li><li class="vc-chip">pierce</li><li class="vc-chip">overcome</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">retreat</li><li class="vc-chip">fail</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The crowd tried to <b>break through</b> the police barricade. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The sun will soon <b>break through</b> the thick clouds.</p></li><li><span class="vc-n">3</span><p class="vc-s">Scientists hope to <b>break through</b> this difficult problem.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/23.png" alt="Illustration of the phrasal verb break through: Golden rays of sunlight burst through a thick bank of dark clouds over green fields, while a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The crowd tried to <mark class="vc-hl">break through</mark> the police barricade.</p></div></div>
      </div></div>
    `
  },
  69: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBreak through",
    options: ["To build a wall", "To force a way past a barrier", "To give up", "To fall asleep"],
    correct: "2",
    exptext: "✅ Break through means to force a way past a barrier. 📌 Link it with the word penetrate. ❌ The tempting choice, To build a wall, does not give this meaning."
  },
  70: {
    questext: "Select the most appropriate option to fill in the blank.\nThe runner found enough strength to ______ the wall of tiredness.",
    options: ["break up", "break down on", "break off", "break through"],
    correct: "4",
    exptext: "✅ Break through fits because it means to force a way past a barrier. 📌 Read the whole sentence for the clue. ❌ Break down on is wrong because its meaning does not suit this sentence."
  },
  71: {
    type: "concept", icon: "🔹", accent: "#69c723", pauseTimer: true,
    title: "Break up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:105,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to end a relationship or gathering</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अलग होना, भंग होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">separate</li><li class="vc-chip">disperse</li><li class="vc-chip">split</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">unite</li><li class="vc-chip">assemble</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The meeting will <b>break up</b> before lunch. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Many couples <b>break up</b> because they stop listening.</p></li><li><span class="vc-n">3</span><p class="vc-s">The crowd began to <b>break up</b> after the speech.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/24.png" alt="Illustration of the phrasal verb break up: At the end of a village gathering, people rise from mats and walk away in different directions wh" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The meeting will <mark class="vc-hl">break up</mark> before lunch.</p></div></div>
      </div></div>
    `
  },
  72: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBreak up",
    options: ["Unite", "Disperse", "Adjourn", "Depart"],
    correct: "1",
    exptext: "✅ Break up means to end a relationship or gathering, so unite is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Separate is wrong because it is close in meaning, not opposite."
  },
  73: {
    questext: "Select the most appropriate option to fill in the blank.\nPolice asked the noisy crowd to ______ and go home.",
    options: ["break out", "break in", "break up", "break into"],
    correct: "3",
    exptext: "✅ Break up fits because it means to end a relationship or gathering. 📌 Read the whole sentence for the clue. ❌ Break in is wrong because its meaning does not suit this sentence."
  },
  74: {
    type: "concept", icon: "🔹", accent: "#c79623", pauseTimer: true,
    title: "Bring down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,150,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to reduce something or remove from power</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घटाना, गिराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">reduce</li><li class="vc-chip">lower</li><li class="vc-chip">topple</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">raise</li><li class="vc-chip">increase</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The government hopes to <b>bring down</b> food prices. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">This medicine will <b>bring</b> the fever <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">A major scandal can <b>bring down</b> a ministry.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/25.png" alt="Illustration of the phrasal verb bring down: A shopkeeper smiles as he replaces a high price board with a much lower one on a vegetable stal" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The government hopes to <mark class="vc-hl">bring down</mark> food prices.</p></div></div>
      </div></div>
    `
  },
  75: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBring down",
    options: ["To increase sharply", "To reduce something or remove from power", "To raise a child", "To publish a novel"],
    correct: "2",
    exptext: "✅ Bring down means to reduce something or remove from power. 📌 Link it with the word reduce. ❌ The tempting choice, To increase sharply, does not give this meaning."
  },
  76: {
    questext: "Select the most appropriate option to fill in the blank.\nBetter roads can ______ the cost of transport.",
    options: ["bring about", "bring up", "bring out", "bring down"],
    correct: "4",
    exptext: "✅ Bring down fits because it means to reduce something or remove from power. 📌 Read the whole sentence for the clue. ❌ Bring up is wrong because its meaning does not suit this sentence."
  },
  77: {
    type: "concept", icon: "🔹", accent: "#c72340", pauseTimer: true,
    title: "Bring out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,64;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to publish or release something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">प्रकाशित करना, बाज़ार में लाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">publish</li><li class="vc-chip">release</li><li class="vc-chip">launch</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">withhold</li><li class="vc-chip">withdraw</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The author will <b>bring out</b> a new novel soon. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The firm plans to <b>bring</b> a cheaper phone <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">They <b>bring out</b> a school magazine every year.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/26.png" alt="Illustration of the phrasal verb bring out: A proud author stands beside a printing press, holding up a freshly printed novel with a bright " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The author will <mark class="vc-hl">bring out</mark> a new novel soon.</p></div></div>
      </div></div>
    `
  },
  78: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBring out",
    options: ["Withhold", "Publish", "Print", "Advertise"],
    correct: "1",
    exptext: "✅ Bring out means to publish or release something, so withhold is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Publish is wrong because it is close in meaning, not opposite."
  },
  79: {
    questext: "Select the most appropriate option to fill in the blank.\nThe society will ______ a special magazine this month.",
    options: ["bring down", "bring up", "bring out", "bring back"],
    correct: "3",
    exptext: "✅ Bring out fits because it means to publish or release something. 📌 Read the whole sentence for the clue. ❌ Bring up is wrong because its meaning does not suit this sentence."
  },
  80: {
    type: "concept", icon: "🔹", accent: "#bf23c7", pauseTimer: true,
    title: "Bring up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:191,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to raise a child</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पालन-पोषण करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">raise</li><li class="vc-chip">rear</li><li class="vc-chip">nurture</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">neglect</li><li class="vc-chip">abandon</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Her aunt helped to <b>bring up</b> the two orphans. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">It is not easy to <b>bring</b> children <b>up</b> alone.</p></li><li><span class="vc-n">3</span><p class="vc-s">They want to <b>bring up</b> their son with good values.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/27.png" alt="Illustration of the phrasal verb bring up: A gentle grandmother sits on a veranda teaching two small children to water a plant, with school " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Her aunt helped to <mark class="vc-hl">bring up</mark> the two orphans.</p></div></div>
      </div></div>
    `
  },
  81: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBring up",
    options: ["To publish a paper", "To raise a child", "To scold a stranger", "To sell a house"],
    correct: "2",
    exptext: "✅ Bring up means to raise a child. 📌 Link it with the word raise. ❌ The tempting choice, To publish a paper, does not give this meaning."
  },
  82: {
    questext: "Select the most appropriate option to fill in the blank.\nParents who ______ children with love build strong families.",
    options: ["bring off", "bring out", "bring down", "bring up"],
    correct: "4",
    exptext: "✅ Bring up fits because it means to raise a child. 📌 Read the whole sentence for the clue. ❌ Bring out is wrong because its meaning does not suit this sentence."
  },
  83: {
    type: "concept", icon: "🔹", accent: "#2f23c7", pauseTimer: true,
    title: "Call back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:47,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to return a telephone call</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">वापस फ़ोन करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">ring back</li><li class="vc-chip">phone back</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I am busy now, so I will <b>call</b> you <b>back</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>call back</b> after the meeting ends.</p></li><li><span class="vc-n">3</span><p class="vc-s">The clerk promised to <b>call back</b> by evening.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/28.png" alt="Illustration of the phrasal verb call back: A busy woman at an office desk covered with files holds a ringing telephone and raises one finge" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I am busy now, so I will <mark class="vc-hl">call</mark> you <mark class="vc-hl">back</mark>.</p></div></div>
      </div></div>
    `
  },
  84: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCall back",
    options: ["To return a telephone call", "To cancel an event", "To visit a friend", "To shout loudly"],
    correct: "1",
    exptext: "✅ Call back means to return a telephone call. 📌 Link it with the word ring back. ❌ The tempting choice, To cancel an event, does not give this meaning."
  },
  85: {
    questext: "Select the most appropriate option to fill in the blank.\nThe line is very unclear, so let me ______ in a minute.",
    options: ["call for", "call off", "call back", "call on"],
    correct: "3",
    exptext: "✅ Call back fits because it means to return a telephone call. 📌 Read the whole sentence for the clue. ❌ Call off is wrong because its meaning does not suit this sentence."
  },
  86: {
    type: "concept", icon: "🔹", accent: "#23a7c7", pauseTimer: true,
    title: "Call for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,167,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to demand or require something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">माँग करना, आवश्यकता होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">demand</li><li class="vc-chip">require</li><li class="vc-chip">need</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">reject</li><li class="vc-chip">refuse</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The flood victims <b>call for</b> immediate government help. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">This delicate task will <b>call for</b> great patience.</p></li><li><span class="vc-n">3</span><p class="vc-s">Leaders may <b>call for</b> a fresh inquiry.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/29.png" alt="Illustration of the phrasal verb call for: A crowd of villagers standing in floodwater holds up empty vessels and blank placards, appealing " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The flood victims <mark class="vc-hl">call for</mark> immediate government help.</p></div></div>
      </div></div>
    `
  },
  87: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCall for",
    options: ["To cancel", "To demand or require something", "To visit briefly", "To telephone again"],
    correct: "2",
    exptext: "✅ Call for means to demand or require something. 📌 Link it with the word demand. ❌ The tempting choice, To cancel, does not give this meaning."
  },
  88: {
    questext: "Select the most appropriate option to fill in the blank.\nSuch a serious crisis will ______ quick action.",
    options: ["call up", "call off", "call on", "call for"],
    correct: "4",
    exptext: "✅ Call for fits because it means to demand or require something. 📌 Read the whole sentence for the clue. ❌ Call off is wrong because its meaning does not suit this sentence."
  },
  89: {
    type: "concept", icon: "🔹", accent: "#23c758", pauseTimer: true,
    title: "Call off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,88;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to cancel a planned event</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">रद्द करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">cancel</li><li class="vc-chip">abandon</li><li class="vc-chip">scrap</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">go ahead with</li><li class="vc-chip">carry on with</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The organisers had to <b>call off</b> the match. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The workers chose to <b>call</b> the strike <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">We will <b>call off</b> the picnic if it rains.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/30.png" alt="Illustration of the phrasal verb call off: On a flooded cricket ground under dark clouds, an umpire holding an umbrella waves his arm to sto" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The organisers had to <mark class="vc-hl">call off</mark> the match.</p></div></div>
      </div></div>
    `
  },
  90: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCall off",
    options: ["Go ahead with", "Cancel", "Delay", "Announce"],
    correct: "1",
    exptext: "✅ Call off means to cancel a planned event, so go ahead with is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Cancel is wrong because it is close in meaning, not opposite."
  },
  91: {
    questext: "Select the most appropriate option to fill in the blank.\nThick fog forced the airline to ______ the flight.",
    options: ["call for", "call on", "call off", "call up"],
    correct: "3",
    exptext: "✅ Call off fits because it means to cancel a planned event. 📌 Read the whole sentence for the clue. ❌ Call on is wrong because its meaning does not suit this sentence."
  },
  92: {
    type: "concept", icon: "🔹", accent: "#7ec723", pauseTimer: true,
    title: "Call out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:126,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to shout or say something loudly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ज़ोर से पुकारना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">shout</li><li class="vc-chip">yell</li><li class="vc-chip">announce</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">whisper</li><li class="vc-chip">murmur</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The teacher will <b>call out</b> each roll number. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I heard someone <b>call out</b> for help.</p></li><li><span class="vc-n">3</span><p class="vc-s">The guard began to <b>call</b> the names <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/31.png" alt="Illustration of the phrasal verb call out: A man stands at a school gate with cupped hands around his mouth, shouting names loudly while chi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The teacher will <mark class="vc-hl">call out</mark> each roll number.</p></div></div>
      </div></div>
    `
  },
  93: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCall out",
    options: ["To speak softly", "To shout or say something loudly", "To cancel", "To visit"],
    correct: "2",
    exptext: "✅ Call out means to shout or say something loudly. 📌 Link it with the word shout. ❌ The tempting choice, To speak softly, does not give this meaning."
  },
  94: {
    questext: "Select the most appropriate option to fill in the blank.\nWhen your token number is shown, the clerk will ______ your name.",
    options: ["call in on", "call off", "call on", "call out"],
    correct: "4",
    exptext: "✅ Call out fits because it means to shout or say something loudly. 📌 Read the whole sentence for the clue. ❌ Call off is wrong because its meaning does not suit this sentence."
  },
  95: {
    type: "concept", icon: "🔹", accent: "#c78123", pauseTimer: true,
    title: "Carry on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,129,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to continue doing something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">जारी रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">continue</li><li class="vc-chip">proceed</li><li class="vc-chip">persist</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li><li class="vc-chip">give up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The doctors told him to <b>carry on</b> with the exercise. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We must <b>carry on</b> despite these difficulties.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>carry on</b> while I answer the door.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/32.png" alt="Illustration of the phrasal verb carry on: A determined farmer keeps ploughing his field in steady rain, smiling under a torn umbrella hat, " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The doctors told him to <mark class="vc-hl">carry on</mark> with the exercise.</p></div></div>
      </div></div>
    `
  },
  96: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCarry on",
    options: ["Stop", "Persist", "Hurry", "Struggle"],
    correct: "1",
    exptext: "✅ Carry on means to continue doing something, so stop is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Continue is wrong because it is close in meaning, not opposite."
  },
  97: {
    questext: "Select the most appropriate option to fill in the blank.\nThough tired, the volunteers decided to ______ until sunset.",
    options: ["carry away", "carry off", "carry on", "carry over"],
    correct: "3",
    exptext: "✅ Carry on fits because it means to continue doing something. 📌 Read the whole sentence for the clue. ❌ Carry off is wrong because its meaning does not suit this sentence."
  },
  98: {
    type: "concept", icon: "🔹", accent: "#c72355", pauseTimer: true,
    title: "Carry out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,85;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to perform or complete a task</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पूरा करना, अंजाम देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">perform</li><li class="vc-chip">execute</li><li class="vc-chip">conduct</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">neglect</li><li class="vc-chip">abandon</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Scientists will <b>carry out</b> the experiment again. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Soldiers must <b>carry out</b> every lawful order.</p></li><li><span class="vc-n">3</span><p class="vc-s">The team failed to <b>carry</b> the plan <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/33.png" alt="Illustration of the phrasal verb carry out: A scientist in a white coat carefully pours blue liquid between flasks in a laboratory, followin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Scientists will <mark class="vc-hl">carry out</mark> the experiment again.</p></div></div>
      </div></div>
    `
  },
  99: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCarry out",
    options: ["To cancel", "To perform or complete a task", "To postpone", "To remove outside"],
    correct: "2",
    exptext: "✅ Carry out means to perform or complete a task. 📌 Link it with the word perform. ❌ The tempting choice, To cancel, does not give this meaning."
  },
  100: {
    questext: "Select the most appropriate option to fill in the blank.\nThe police will ______ a thorough investigation.",
    options: ["carry over", "carry on", "carry off", "carry out"],
    correct: "4",
    exptext: "✅ Carry out fits because it means to perform or complete a task. 📌 Read the whole sentence for the clue. ❌ Carry on is wrong because its meaning does not suit this sentence."
  },
  101: {
    type: "concept", icon: "🔹", accent: "#aa23c7", pauseTimer: true,
    title: "Catch on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:170,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become popular</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लोकप्रिय होना, चल पड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">become popular</li><li class="vc-chip">take off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fade</li><li class="vc-chip">die out</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The new dance step began to <b>catch on</b> quickly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Online payment took time to <b>catch on</b> in villages.</p></li><li><span class="vc-n">3</span><p class="vc-s">I doubt this odd fashion will <b>catch on</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/34.png" alt="Illustration of the phrasal verb catch on: On a city street, one young man starts a lively dance and more and more passers-by copy the same " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The new dance step began to <mark class="vc-hl">catch on</mark> quickly.</p></div></div>
      </div></div>
    `
  },
  102: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCatch on",
    options: ["Fade", "Become popular", "Spread", "Attract"],
    correct: "1",
    exptext: "✅ Catch on means to become popular, so fade is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Become popular is wrong because it is close in meaning, not opposite."
  },
  103: {
    questext: "Select the most appropriate option to fill in the blank.\nNobody expected the simple game to ______ so fast.",
    options: ["catch up", "catch out", "catch on", "catch at"],
    correct: "3",
    exptext: "✅ Catch on fits because it means to become popular. 📌 Read the whole sentence for the clue. ❌ Catch out is wrong because its meaning does not suit this sentence."
  },
  104: {
    type: "concept", icon: "🔹", accent: "#232cc7", pauseTimer: true,
    title: "Catch up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,44,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to reach the same level as others</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बराबरी पर पहुँचना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">draw level</li><li class="vc-chip">make up ground</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fall behind</li><li class="vc-chip">lag</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">After his illness, Amit studied hard to <b>catch up</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Walk ahead, and I will <b>catch up</b> soon.</p></li><li><span class="vc-n">3</span><p class="vc-s">Small towns are trying to <b>catch up</b> with cities.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/35.png" alt="Illustration of the phrasal verb catch up: A runner who had fallen behind sprints hard along a track, almost drawing level with the leading " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">After his illness, Amit studied hard to <mark class="vc-hl">catch up</mark>.</p></div></div>
      </div></div>
    `
  },
  105: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCatch up",
    options: ["To become popular", "To reach the same level as others", "To fall further behind", "To give up"],
    correct: "2",
    exptext: "✅ Catch up means to reach the same level as others. 📌 Link it with the word draw level. ❌ The tempting choice, To become popular, does not give this meaning."
  },
  106: {
    questext: "Select the most appropriate option to fill in the blank.\nShe missed a week of classes and must now ______.",
    options: ["catch at", "catch on", "catch out", "catch up"],
    correct: "4",
    exptext: "✅ Catch up fits because it means to reach the same level as others. 📌 Read the whole sentence for the clue. ❌ Catch on is wrong because its meaning does not suit this sentence."
  },
  107: {
    type: "concept", icon: "🔹", accent: "#23bcc7", pauseTimer: true,
    title: "Change into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,188,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become something different or wear other clothes</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बदल जाना, कपड़े बदलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">turn into</li><li class="vc-chip">transform into</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">remain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The caterpillar will <b>change into</b> a lovely butterfly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I must <b>change into</b> dry clothes now.</p></li><li><span class="vc-n">3</span><p class="vc-s">Water can <b>change into</b> vapour when heated.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/36.png" alt="Illustration of the phrasal verb change into: On a green leaf, a caterpillar, a hanging cocoon and a bright butterfly spreading new wings ar" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The caterpillar will <mark class="vc-hl">change into</mark> a lovely butterfly.</p></div></div>
      </div></div>
    `
  },
  108: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nChange into",
    options: ["Remain", "Transform into", "Melt", "Develop"],
    correct: "1",
    exptext: "✅ Change into means to become something different or wear other clothes, so remain is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Turn into is wrong because it is close in meaning, not opposite."
  },
  109: {
    questext: "Select the most appropriate option to fill in the blank.\nAt freezing point, water will ______ ice.",
    options: ["change for", "change over", "change into", "change with"],
    correct: "3",
    exptext: "✅ Change into fits because it means to become something different or wear other clothes. 📌 Read the whole sentence for the clue. ❌ Change over is wrong because its meaning does not suit this sentence."
  },
  110: {
    type: "concept", icon: "🔹", accent: "#23c743", pauseTimer: true,
    title: "Change over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,67;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to switch from one system to another</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">एक व्यवस्था से दूसरी पर जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">switch</li><li class="vc-chip">shift</li><li class="vc-chip">convert</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">continue</li><li class="vc-chip">stick with</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Our office will <b>change over</b> to digital records. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Many drivers want to <b>change over</b> to electric vehicles.</p></li><li><span class="vc-n">3</span><p class="vc-s">The factory took a month to <b>change over</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/37.png" alt="Illustration of the phrasal verb change over: In an office, workers carry away dusty paper files while others switch on new computers at cle" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Our office will <mark class="vc-hl">change over</mark> to digital records.</p></div></div>
      </div></div>
    `
  },
  111: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nChange over",
    options: ["To keep the old system", "To switch from one system to another", "To change clothes", "To give small coins"],
    correct: "2",
    exptext: "✅ Change over means to switch from one system to another. 📌 Link it with the word switch. ❌ The tempting choice, To keep the old system, does not give this meaning."
  },
  112: {
    questext: "Select the most appropriate option to fill in the blank.\nThe village plans to ______ from diesel pumps to solar pumps.",
    options: ["change round", "change into", "change up", "change over"],
    correct: "4",
    exptext: "✅ Change over fits because it means to switch from one system to another. 📌 Read the whole sentence for the clue. ❌ Change into is wrong because its meaning does not suit this sentence."
  },
  113: {
    type: "concept", icon: "🔹", accent: "#93c723", pauseTimer: true,
    title: "Clean out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:147,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to empty a place and clean it thoroughly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पूरी तरह साफ़ करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">empty</li><li class="vc-chip">clear out</li><li class="vc-chip">scour</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fill</li><li class="vc-chip">clutter</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We must <b>clean out</b> the storeroom before Diwali. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He took an hour to <b>clean</b> the cupboard <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>clean out</b> your desk drawer today.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/38.png" alt="Illustration of the phrasal verb clean out: A woman with a scarf on her head pulls old boxes, broken toys and newspapers out of a dusty stor" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We must <mark class="vc-hl">clean out</mark> the storeroom before Diwali.</p></div></div>
      </div></div>
    `
  },
  114: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nClean out",
    options: ["Fill", "Empty", "Sweep", "Arrange"],
    correct: "1",
    exptext: "✅ Clean out means to empty a place and clean it thoroughly, so fill is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Empty is wrong because it is close in meaning, not opposite."
  },
  115: {
    questext: "Select the most appropriate option to fill in the blank.\nYou should ______ the water tank every few months.",
    options: ["clear off", "clean up after", "clean out", "clean down on"],
    correct: "3",
    exptext: "✅ Clean out fits because it means to empty a place and clean it thoroughly. 📌 Read the whole sentence for the clue. ❌ Clean up after is wrong because its meaning does not suit this sentence."
  },
  116: {
    type: "concept", icon: "🔹", accent: "#c76c23", pauseTimer: true,
    title: "Come across",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,108,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to find or meet by chance</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक मिलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">find</li><li class="vc-chip">encounter</li><li class="vc-chip">stumble upon</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">miss</li><li class="vc-chip">overlook</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I happened to <b>come across</b> an old family photograph. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You may <b>come across</b> deer in this forest.</p></li><li><span class="vc-n">3</span><p class="vc-s">She did not expect to <b>come across</b> her teacher there.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/39.png" alt="Illustration of the phrasal verb come across: A surprised young man opening an old wooden trunk discovers a faded family photograph lying am" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I happened to <mark class="vc-hl">come across</mark> an old family photograph.</p></div></div>
      </div></div>
    `
  },
  117: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCome across",
    options: ["To search carefully", "To find or meet by chance", "To lose forever", "To cross a road"],
    correct: "2",
    exptext: "✅ Come across means to find or meet by chance. 📌 Link it with the word find. ❌ The tempting choice, To search carefully, does not give this meaning."
  },
  118: {
    questext: "Select the most appropriate option to fill in the blank.\nWhile cleaning, I may ______ my lost ring.",
    options: ["come along", "come apart", "come off", "come across"],
    correct: "4",
    exptext: "✅ Come across fits because it means to find or meet by chance. 📌 Read the whole sentence for the clue. ❌ Come apart is wrong because its meaning does not suit this sentence."
  },
  119: {
    type: "concept", icon: "🔹", accent: "#c7236a", pauseTimer: true,
    title: "Come along",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,106;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to go with someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साथ चलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">accompany</li><li class="vc-chip">join</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay behind</li><li class="vc-chip">leave</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We are going to the fair, so do <b>come along</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">My little brother always wants to <b>come along</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">You can <b>come along</b> if you finish your work.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/40.png" alt="Illustration of the phrasal verb come along: A cheerful family walking towards a colourful village fair looks back and waves invitingly to a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We are going to the fair, so do <mark class="vc-hl">come along</mark>.</p></div></div>
      </div></div>
    `
  },
  120: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCome along",
    options: ["Stay behind", "Accompany", "Follow", "Approach"],
    correct: "1",
    exptext: "✅ Come along means to go with someone, so stay behind is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Accompany is wrong because it is close in meaning, not opposite."
  },
  121: {
    questext: "Select the most appropriate option to fill in the blank.\nI am visiting the museum; would you like to ______?",
    options: ["come down", "come apart", "come along", "come off"],
    correct: "3",
    exptext: "✅ Come along fits because it means to go with someone. 📌 Read the whole sentence for the clue. ❌ Come apart is wrong because its meaning does not suit this sentence."
  },
  122: {
    type: "concept", icon: "🔹", accent: "#9523c7", pauseTimer: true,
    title: "Come apart",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:149,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to break into pieces</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">टुकड़े-टुकड़े होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fall apart</li><li class="vc-chip">disintegrate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hold together</li><li class="vc-chip">join</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The old chair may <b>come apart</b> if you sit. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Cheap shoes often <b>come apart</b> in the rain.</p></li><li><span class="vc-n">3</span><p class="vc-s">The toy began to <b>come apart</b> within a day.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/41.png" alt="Illustration of the phrasal verb come apart: A startled man falls as an old wooden chair breaks into pieces beneath him, its legs, seat and " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The old chair may <mark class="vc-hl">come apart</mark> if you sit.</p></div></div>
      </div></div>
    `
  },
  123: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCome apart",
    options: ["To stick firmly", "To break into pieces", "To arrive", "To visit"],
    correct: "2",
    exptext: "✅ Come apart means to break into pieces. 📌 Link it with the word fall apart. ❌ The tempting choice, To stick firmly, does not give this meaning."
  },
  124: {
    questext: "Select the most appropriate option to fill in the blank.\nThe wet parcel started to ______ in my hands.",
    options: ["come over", "come along", "come across", "come apart"],
    correct: "4",
    exptext: "✅ Come apart fits because it means to break into pieces. 📌 Read the whole sentence for the clue. ❌ Come along is wrong because its meaning does not suit this sentence."
  },
  125: {
    type: "concept", icon: "🔹", accent: "#2341c7", pauseTimer: true,
    title: "Come down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,65,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to fall or become lower</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कम होना, गिरना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fall</li><li class="vc-chip">decrease</li><li class="vc-chip">drop</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">go up</li><li class="vc-chip">rise</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Onion prices will <b>come down</b> after the harvest. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The temperature may <b>come down</b> by night.</p></li><li><span class="vc-n">3</span><p class="vc-s">Heavy snow made several old roofs <b>come down</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/42.png" alt="Illustration of the phrasal verb come down: A happy vegetable seller holds a basket of onions beside a falling red graph drawn on a slate, w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Onion prices will <mark class="vc-hl">come down</mark> after the harvest.</p></div></div>
      </div></div>
    `
  },
  126: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCome down",
    options: ["Go up", "Decrease", "Settle", "Collapse"],
    correct: "1",
    exptext: "✅ Come down means to fall or become lower, so go up is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Fall is wrong because it is close in meaning, not opposite."
  },
  127: {
    questext: "Select the most appropriate option to fill in the blank.\nOnce supply improves, rates are sure to ______.",
    options: ["come over", "come up", "come down", "come along"],
    correct: "3",
    exptext: "✅ Come down fits because it means to fall or become lower. 📌 Read the whole sentence for the clue. ❌ Come up is wrong because its meaning does not suit this sentence."
  },
  128: {
    type: "concept", icon: "🔹", accent: "#23c7be", pauseTimer: true,
    title: "Come off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,190;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to succeed or take place as planned</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सफल होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">succeed</li><li class="vc-chip">work out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fail</li><li class="vc-chip">fall through</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The surprise party did <b>come off</b> very well. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">His clever plan did not <b>come off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">We hope the rescue attempt will <b>come off</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/43.png" alt="Illustration of the phrasal verb come off: A group of friends celebrates with raised arms as their surprise party works perfectly, the guest" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The surprise party did <mark class="vc-hl">come off</mark> very well.</p></div></div>
      </div></div>
    `
  },
  129: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCome off",
    options: ["To be cancelled", "To succeed or take place as planned", "To break down", "To go with"],
    correct: "2",
    exptext: "✅ Come off means to succeed or take place as planned. 📌 Link it with the word succeed. ❌ The tempting choice, To be cancelled, does not give this meaning."
  },
  130: {
    questext: "Select the most appropriate option to fill in the blank.\nThe bold experiment failed to ______ as expected.",
    options: ["come along", "come over", "come up", "come off"],
    correct: "4",
    exptext: "✅ Come off fits because it means to succeed or take place as planned. 📌 Read the whole sentence for the clue. ❌ Come over is wrong because its meaning does not suit this sentence."
  },
  131: {
    type: "concept", icon: "🔹", accent: "#23c72e", pauseTimer: true,
    title: "Come out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,46;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become known or be published</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सामने आना, प्रकाशित होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">emerge</li><li class="vc-chip">appear</li><li class="vc-chip">be released</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay hidden</li><li class="vc-chip">remain secret</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The truth will <b>come out</b> in the court. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The examination results may <b>come out</b> next week.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her new novel will <b>come out</b> in March.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/44.png" alt="Illustration of the phrasal verb come out: In a courtroom, a lawyer lifts a cloth to reveal a hidden box of evidence, while the judge leans " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The truth will <mark class="vc-hl">come out</mark> in the court.</p></div></div>
      </div></div>
    `
  },
  132: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCome out",
    options: ["Stay hidden", "Emerge", "Arrive", "Spread"],
    correct: "1",
    exptext: "✅ Come out means to become known or be published, so stay hidden is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Emerge is wrong because it is close in meaning, not opposite."
  },
  133: {
    questext: "Select the most appropriate option to fill in the blank.\nSooner or later, the real facts will ______.",
    options: ["come over", "come off", "come out", "come apart"],
    correct: "3",
    exptext: "✅ Come out fits because it means to become known or be published. 📌 Read the whole sentence for the clue. ❌ Come off is wrong because its meaning does not suit this sentence."
  },
  134: {
    type: "concept", icon: "🔹", accent: "#a8c723", pauseTimer: true,
    title: "Come over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:168,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to visit someone at home</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घर आना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">visit</li><li class="vc-chip">drop in</li><li class="vc-chip">call round</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay away</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Why not <b>come over</b> for tea this evening? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">My cousins will <b>come over</b> on Sunday.</p></li><li><span class="vc-n">3</span><p class="vc-s">She asked her friend to <b>come over</b> and help.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/45.png" alt="Illustration of the phrasal verb come over: At an open front door, a smiling woman welcomes her friend who arrives holding a box of sweets, " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Why not <mark class="vc-hl">come over</mark> for tea this evening?</p></div></div>
      </div></div>
    `
  },
  135: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCome over",
    options: ["To leave the city", "To visit someone at home", "To succeed", "To faint"],
    correct: "2",
    exptext: "✅ Come over means to visit someone at home. 📌 Link it with the word visit. ❌ The tempting choice, To leave the city, does not give this meaning."
  },
  136: {
    questext: "Select the most appropriate option to fill in the blank.\nIf you are free tonight, please ______ for dinner.",
    options: ["come about", "come off", "come apart", "come over"],
    correct: "4",
    exptext: "✅ Come over fits because it means to visit someone at home. 📌 Read the whole sentence for the clue. ❌ Come off is wrong because its meaning does not suit this sentence."
  },
  137: {
    type: "concept", icon: "🔹", accent: "#c75723", pauseTimer: true,
    title: "Come up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,87,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to arise or be mentioned</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सामने आना, उठना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">arise</li><li class="vc-chip">occur</li><li class="vc-chip">crop up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">disappear</li><li class="vc-chip">vanish</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The question of salary may <b>come up</b> today. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Something urgent has <b>come up</b> at home.</p></li><li><span class="vc-n">3</span><p class="vc-s">This topic is sure to <b>come up</b> again.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/46.png" alt="Illustration of the phrasal verb come up: During a calm office meeting, a large bright question mark suddenly pops up above the middle of th" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The question of salary may <mark class="vc-hl">come up</mark> today.</p></div></div>
      </div></div>
    `
  },
  138: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCome up",
    options: ["Disappear", "Arise", "Happen", "Continue"],
    correct: "1",
    exptext: "✅ Come up means to arise or be mentioned, so disappear is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Arise is wrong because it is close in meaning, not opposite."
  },
  139: {
    questext: "Select the most appropriate option to fill in the blank.\nI will inform you if any problem should ______.",
    options: ["come apart", "come off", "come up", "come along"],
    correct: "3",
    exptext: "✅ Come up fits because it means to arise or be mentioned. 📌 Read the whole sentence for the clue. ❌ Come off is wrong because its meaning does not suit this sentence."
  },
  140: {
    type: "concept", icon: "🔹", accent: "#c7237f", pauseTimer: true,
    title: "Come up with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,127;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to think of an idea or solution</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उपाय सोच निकालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">devise</li><li class="vc-chip">propose</li><li class="vc-chip">think of</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Ritu managed to <b>come up with</b> a clever solution. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Can you <b>come up with</b> a better name?</p></li><li><span class="vc-n">3</span><p class="vc-s">The team must <b>come up with</b> a plan today.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/47.png" alt="Illustration of the phrasal verb come up with: A young woman at a whiteboard suddenly smiles and raises a finger as a glowing bulb appears a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Ritu managed to <mark class="vc-hl">come up with</mark> a clever solution.</p></div></div>
      </div></div>
    `
  },
  141: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCome up with",
    options: ["To fall ill with", "To think of an idea or solution", "To receive criticism", "To finish early"],
    correct: "2",
    exptext: "✅ Come up with means to think of an idea or solution. 📌 Link it with the word devise. ❌ The tempting choice, To fall ill with, does not give this meaning."
  },
  142: {
    questext: "Select the most appropriate option to fill in the blank.\nWe need someone to ______ a way to save water.",
    options: ["come out with", "come down with", "come in for", "come up with"],
    correct: "4",
    exptext: "✅ Come up with fits because it means to think of an idea or solution. 📌 Read the whole sentence for the clue. ❌ Come down with is wrong because its meaning does not suit this sentence."
  },
  143: {
    type: "concept", icon: "🔹", accent: "#8023c7", pauseTimer: true,
    title: "Cut across",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:128,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to take a shorter route or affect many groups</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छोटा रास्ता लेना, सीमाएँ पार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">go across</li><li class="vc-chip">transcend</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">go around</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We can <b>cut across</b> the field to save time. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Love for cricket seems to <b>cut across</b> all classes.</p></li><li><span class="vc-n">3</span><p class="vc-s">Such problems <b>cut across</b> party lines.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/48.png" alt="Illustration of the phrasal verb cut across: A schoolboy walks straight along a narrow diagonal path through a green field, while a long win" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We can <mark class="vc-hl">cut across</mark> the field to save time.</p></div></div>
      </div></div>
    `
  },
  144: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCut across",
    options: ["Go around", "Go across", "Run through", "Pass over"],
    correct: "1",
    exptext: "✅ Cut across means to take a shorter route or affect many groups, so go around is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Go across is wrong because it is close in meaning, not opposite."
  },
  145: {
    questext: "Select the most appropriate option to fill in the blank.\nTo reach the station early, let us ______ the park.",
    options: ["cut down on", "cut back", "cut across", "cut off"],
    correct: "3",
    exptext: "✅ Cut across fits because it means to take a shorter route or affect many groups. 📌 Read the whole sentence for the clue. ❌ Cut back is wrong because its meaning does not suit this sentence."
  },
  146: {
    type: "concept", icon: "🔹", accent: "#2356c7", pauseTimer: true,
    title: "Cut back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,86,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to reduce spending or amount</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कटौती करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">reduce</li><li class="vc-chip">curtail</li><li class="vc-chip">trim</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">increase</li><li class="vc-chip">expand</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The firm had to <b>cut back</b> its expenses. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Families <b>cut back</b> on travel when prices rise.</p></li><li><span class="vc-n">3</span><p class="vc-s">We should <b>cut</b> our water use <b>back</b> in summer.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/49.png" alt="Illustration of the phrasal verb cut back: A worried man at a kitchen table snips a long paper bill shorter with large scissors, while coins" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The firm had to <mark class="vc-hl">cut back</mark> its expenses.</p></div></div>
      </div></div>
    `
  },
  147: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCut back",
    options: ["To increase", "To reduce spending or amount", "To interrupt", "To take a short route"],
    correct: "2",
    exptext: "✅ Cut back means to reduce spending or amount. 📌 Link it with the word reduce. ❌ The tempting choice, To increase, does not give this meaning."
  },
  148: {
    questext: "Select the most appropriate option to fill in the blank.\nBecause of low profits, the company will ______ production.",
    options: ["cut out for", "cut in", "cut across", "cut back"],
    correct: "4",
    exptext: "✅ Cut back fits because it means to reduce spending or amount. 📌 Read the whole sentence for the clue. ❌ Cut in is wrong because its meaning does not suit this sentence."
  },
  149: {
    type: "concept", icon: "🔹", accent: "#23c7a9", pauseTimer: true,
    title: "Cut down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,169;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to reduce the amount or fell a tree</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कम करना, काट गिराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">reduce</li><li class="vc-chip">lessen</li><li class="vc-chip">fell</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">increase</li><li class="vc-chip">plant</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The doctor told him to <b>cut down</b> on sugar. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">It is wrong to <b>cut</b> old trees <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">We must <b>cut down</b> our use of plastic.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/50.png" alt="Illustration of the phrasal verb cut down: At a dining table, a man pushes away a large bowl of sweets and keeps only one, while a doctor be" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The doctor told him to <mark class="vc-hl">cut down</mark> on sugar.</p></div></div>
      </div></div>
    `
  },
  150: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCut down",
    options: ["Increase", "Reduce", "Avoid", "Divide"],
    correct: "1",
    exptext: "✅ Cut down means to reduce the amount or fell a tree, so increase is the opposite. 📌 Recall the meaning first, then reverse it. ❌ Reduce is wrong because it is close in meaning, not opposite."
  },
  151: {
    questext: "Select the most appropriate option to fill in the blank.\nTo stay healthy, you should ______ on fried food.",
    options: ["cut off", "cut in", "cut down", "cut out for"],
    correct: "3",
    exptext: "✅ Cut down fits because it means to reduce the amount or fell a tree. 📌 Read the whole sentence for the clue. ❌ Cut in is wrong because its meaning does not suit this sentence."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "two interlocking golden puzzle pieces, an open vintage dictionary and a brass quill pen" },
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"act out\" at a glance, without reading anything: On a small classroom stage, three children in paper crowns and animal masks perform a story with big gestures while their classmates clap happily. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"act up\" at a glance, without reading anything: A frustrated man in office clothes kicks the starter of an old smoking scooter on a frosty morning, while the engine coughs and refuses to start. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"add up\" at a glance, without reading anything: A puzzled detective stands before a board covered with photographs and strings, holding one jigsaw piece that clearly refuses to fit into the nearly completed picture. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"ask after\" at a glance, without reading anything: At a doorway, a kind elderly neighbour holding a basket of fruit speaks with concern to a woman, while a child rests in bed visible behind her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"ask around\" at a glance, without reading anything: In a busy market lane, a young woman with a paper in her hand moves from shopkeeper to shopkeeper, each one pointing in a different direction. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"ask out\" at a glance, without reading anything: A nervous young man holding a single rose smiles shyly at a young woman outside a cafe, pointing hopefully towards a table set for two. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"attend to\" at a glance, without reading anything: At a railway platform, a nurse kneels beside an injured passenger, carefully bandaging his arm with an open first aid box beside her and worried onlookers behind. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"back out\" at a glance, without reading anything: At a signing table, a man stands up and steps backwards with raised palms, leaving an unsigned agreement and a disappointed partner still holding out a pen. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"back down\" at a glance, without reading anything: Two men argue across a table, and one slowly lowers his pointing finger and steps back with drooping shoulders while the other shows him a document. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"back up\" at a glance, without reading anything: In a meeting room, a young employee speaks to a stern manager while a colleague stands firmly beside her, nodding and placing supporting papers on the table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bail out\" at a glance, without reading anything: A man stuck in a deep pit labelled DEBT reaches upward while an older man lowers a strong rope tied to a large bag of coins to pull him out. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bank on\" at a glance, without reading anything: A relaxed team captain smiles and points proudly at his reliable goalkeeper, who stands calmly before the goal with gloves ready, while teammates look reassured. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"become of\" at a glance, without reading anything: An old woman sits by a window holding a faded school photograph, looking thoughtfully at one face circled in the group, with a large question mark in her thought bubble. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"blow away\" at a glance, without reading anything: A young singer performs on a bright stage while the judges lean back in their chairs with wide eyes and open mouths, their hair and papers flying backwards. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"blow out\" at a glance, without reading anything: A happy little girl with puffed cheeks blows at seven candles on a birthday cake, small curls of smoke rising while her family smiles around the table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/16.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"blow up\" at a glance, without reading anything: At a safe distance, engineers in helmets watch an old broken bridge explode into dust and stones above a river, one of them pressing a detonator handle. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/17.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break away\" at a glance, without reading anything: A single cyclist pedals hard far ahead of a tight bunch of riders on a mountain road, looking back with a determined smile as the gap widens. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/18.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break down\" at a glance, without reading anything: A crowded bus stands stopped on a hill road with smoke rising from its open bonnet, while the driver looks inside and tired passengers wait with luggage. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/19.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break in\" at a glance, without reading anything: At night, a masked thief forces open a window with an iron rod while a dog barks loudly inside and a light switches on upstairs. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/20.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break into\" at a glance, without reading anything: Two masked men bend the shutter of a jewellery shop at midnight with a crowbar while a security camera watches from above and a police torch appears. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/21.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break off\" at a glance, without reading anything: Two diplomats rise angrily from opposite sides of a long table, turning their backs on each other, leaving unsigned papers and two small flags between them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/22.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break out\" at a glance, without reading anything: Bright flames suddenly leap from a sparking electric socket in a shop, as startled workers rush for a red fire extinguisher and smoke fills the ceiling. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/23.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break through\" at a glance, without reading anything: Golden rays of sunlight burst through a thick bank of dark clouds over green fields, while a farmer looks up and shades his eyes with relief. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/24.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"break up\" at a glance, without reading anything: At the end of a village gathering, people rise from mats and walk away in different directions while volunteers fold chairs and the empty stage stands behind. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/25.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bring down\" at a glance, without reading anything: A shopkeeper smiles as he replaces a high price board with a much lower one on a vegetable stall, while delighted customers hold their empty bags ready. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/26.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bring out\" at a glance, without reading anything: A proud author stands beside a printing press, holding up a freshly printed novel with a bright cover, while stacks of copies roll off the machine. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/27.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bring up\" at a glance, without reading anything: A gentle grandmother sits on a veranda teaching two small children to water a plant, with school bags nearby and their breakfast laid on a low table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/28.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"call back\" at a glance, without reading anything: A busy woman at an office desk covered with files holds a ringing telephone and raises one finger, pointing at a clock to show she will ring later. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/29.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"call for\" at a glance, without reading anything: A crowd of villagers standing in floodwater holds up empty vessels and blank placards, appealing urgently towards an approaching official boat carrying food packets. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/30.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"call off\" at a glance, without reading anything: On a flooded cricket ground under dark clouds, an umpire holding an umbrella waves his arm to stop play, while disappointed players walk away. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/31.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"call out\" at a glance, without reading anything: A man stands at a school gate with cupped hands around his mouth, shouting names loudly while children in the yard turn their heads towards him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/32.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"carry on\" at a glance, without reading anything: A determined farmer keeps ploughing his field in steady rain, smiling under a torn umbrella hat, while his neighbours run for shelter behind him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/33.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"carry out\" at a glance, without reading anything: A scientist in a white coat carefully pours blue liquid between flasks in a laboratory, following steps on a chart while an assistant ticks each completed step. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/34.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"catch on\" at a glance, without reading anything: On a city street, one young man starts a lively dance and more and more passers-by copy the same step, forming a growing cheerful group. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/35.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"catch up\" at a glance, without reading anything: A runner who had fallen behind sprints hard along a track, almost drawing level with the leading runners, his face full of effort and hope. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/36.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"change into\" at a glance, without reading anything: On a green leaf, a caterpillar, a hanging cocoon and a bright butterfly spreading new wings are shown side by side in soft morning light. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/37.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"change over\" at a glance, without reading anything: In an office, workers carry away dusty paper files while others switch on new computers at clean desks, one man pressing a large wall switch. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/38.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"clean out\" at a glance, without reading anything: A woman with a scarf on her head pulls old boxes, broken toys and newspapers out of a dusty storeroom, with a broom and bucket beside her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/39.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come across\" at a glance, without reading anything: A surprised young man opening an old wooden trunk discovers a faded family photograph lying among clothes, lifting it gently with wide eyes and a smile. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/40.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come along\" at a glance, without reading anything: A cheerful family walking towards a colourful village fair looks back and waves invitingly to a smiling boy, who runs from his doorway to join them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/41.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come apart\" at a glance, without reading anything: A startled man falls as an old wooden chair breaks into pieces beneath him, its legs, seat and back scattering separately across the floor. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/42.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come down\" at a glance, without reading anything: A happy vegetable seller holds a basket of onions beside a falling red graph drawn on a slate, while smiling customers crowd around with their bags. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/43.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come off\" at a glance, without reading anything: A group of friends celebrates with raised arms as their surprise party works perfectly, the guest of honour standing amazed at the door before balloons and cake. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/44.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come out\" at a glance, without reading anything: In a courtroom, a lawyer lifts a cloth to reveal a hidden box of evidence, while the judge leans forward and the accused man looks alarmed. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/45.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come over\" at a glance, without reading anything: At an open front door, a smiling woman welcomes her friend who arrives holding a box of sweets, with two cups of tea waiting on a table inside. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/46.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come up\" at a glance, without reading anything: During a calm office meeting, a large bright question mark suddenly pops up above the middle of the table, and every member turns to look at it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/47.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"come up with\" at a glance, without reading anything: A young woman at a whiteboard suddenly smiles and raises a finger as a glowing bulb appears above her head, while tired teammates sit up with interest. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/48.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cut across\" at a glance, without reading anything: A schoolboy walks straight along a narrow diagonal path through a green field, while a long winding road curves all the way around it towards the same school. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/49.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cut back\" at a glance, without reading anything: A worried man at a kitchen table snips a long paper bill shorter with large scissors, while coins sit in a small jar and his family watches. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_1/50.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cut down\" at a glance, without reading anything: At a dining table, a man pushes away a large bowl of sweets and keeps only one, while a doctor beside him nods with approval. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - No corrections to the book's content.
*/
