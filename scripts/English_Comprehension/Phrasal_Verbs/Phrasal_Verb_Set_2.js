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

/* Field: English · Subject: Phrasal_Verbs · Chapter: Phrasal_Verb_Set_2 · 50 concept pages (+ overview) · 100 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔗", accent: "#6366f1", pauseTimer: true,
    title: "Phrasal Verbs Class — From Cut Off to Go Over",
    thumb: {
      image: "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "MASTER",
      line2: "PHRASAL VERBS",
      line3: "CUT TO GO",
      badge: "50 VERBS",
      ribbon: "MEANING • USAGE • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "50 More Phrasal Verbs with Pictures and Hindi Meaning | SSC CGL",
      altTitles: ["Cut, Fall, Get, Give and Go Phrasal Verbs", "50 Important Phrasal Verbs for SSC CGL"],
      description: "Learn 50 phrasal verbs the easy way, from Cut Off to Go Over. Every phrasal verb comes with its meaning, Hindi meaning, three example sentences and a picture clue, followed by two exam-style questions.\n\n📌 IN THIS CLASS\n✅ Meaning and Hindi meaning\n✅ Separable and inseparable use\n✅ Two exam questions for every phrasal verb\n\n👍 Like, share, subscribe.\n\n#SSCCGL #PhrasalVerbs #English",
      tags: ["phrasal verbs", "phrasal verbs for ssc cgl", "phrasal verbs in hindi", "english grammar", "ssc english", "ssc cgl english", "phrasal verbs quiz", "important phrasal verbs", "english vocabulary", "bank exam english", "railway exam english", "defence exam english", "phrasal verbs with examples", "get phrasal verbs", "give phrasal verbs", "go phrasal verbs", "fall phrasal verbs", "spoken english", "competitive english", "fill in the blanks", "english for beginners", "hindi meaning", "SSC CGL", "UPSC", "Banking", "Railways", "PV Cut off to Go over Ph"],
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
        <li><b>Phrasal verbs 1 to 5</b><br>Cut off, Cut out, Cut up, Deal in, Deal with. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 6 to 10</b><br>Die away, Die down, Die out, Drop by, Drop in. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 11 to 15</b><br>Drop off, Drop out, Egg on, End in, End with. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 16 to 20</b><br>Enter into, Fall apart, Fall behind, Fall for, Fall off. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 21 to 25</b><br>Fall out, Fall through, Fade away, Fight off, Fight back. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 26 to 30</b><br>Figure out, Get away with, Get across, Get ahead, Get along. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 31 to 35</b><br>Get away, Get back, Get down, Get in, Get through. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 36 to 40</b><br>Give away, Give out, Give in, Give up, Go after. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 41 to 45</b><br>Go ahead, Go along with, Go away, Go back on, Go by. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 46 to 50</b><br>Go down, Go for, Go off, Go on, Go over. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> fill-in-the-blank, sentence improvement and meaning questions often test phrasal verbs, so each one you learn well can win you a mark.</div>
    `
  },
  2: {
    type: "concept", icon: "🔹", accent: "#2353c7", pauseTimer: true,
    title: "Cut off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop the supply or isolate</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आपूर्ति बंद करना, अलग करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">disconnect</li><li class="vc-chip">isolate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">connect</li><li class="vc-chip">restore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The company may <b>cut off</b> our electricity. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Floods <b>cut</b> the village <b>off</b> for a week.</p></li><li><span class="vc-n">3</span><p class="vc-s">Do not <b>cut off</b> the water supply.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/1.png" alt="Illustration of the phrasal verb cut off: A small village sits alone, surrounded by swirling flood water, with a broken bridge and villagers" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The company may <mark class="vc-hl">cut off</mark> our electricity.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCut off",
    options: ["To reduce spending", "To stop the supply or isolate", "To chop finely", "To praise highly"],
    correct: "2",
    exptext: "✅ Cut off means to stop the supply or isolate. 📌 Off means the link is gone. ❌ The choice “To reduce spending” describes a different action."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nHeavy snow may ______ the hill town from the plains.",
    options: ["cut in", "cut up", "cut down", "cut off"],
    correct: "4",
    exptext: "✅ Cut off fits because it means to stop the supply or isolate. 📌 Off means the link is gone. ❌ Cut up means to chop into pieces, so it does not fit."
  },
  5: {
    type: "concept", icon: "🔹", accent: "#23c7ac", pauseTimer: true,
    title: "Cut out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to remove or stop using something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">निकाल देना, बंद करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">remove</li><li class="vc-chip">omit</li><li class="vc-chip">eliminate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">include</li><li class="vc-chip">add</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The editor will <b>cut out</b> two long paragraphs. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You should <b>cut</b> fried food <b>out</b> completely.</p></li><li><span class="vc-n">3</span><p class="vc-s">She <b>cut out</b> pictures from an old magazine.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/2.png" alt="Illustration of the phrasal verb cut out: A girl carefully snips a bright flower picture out of a magazine page with scissors, leaving a nea" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The editor will <mark class="vc-hl">cut out</mark> two long paragraphs.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCut out",
    options: ["Include", "Remove", "Arrange", "Copy"],
    correct: "1",
    exptext: "✅ Cut out means to remove or stop using something, so include is the opposite. 📌 Out means taken away completely. ❌ Remove is wrong because it does not reverse this meaning."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\nThe doctor advised him to ______ sweets from his diet.",
    options: ["cut up", "cut in", "cut out", "cut across"],
    correct: "3",
    exptext: "✅ Cut out fits because it means to remove or stop using something. 📌 Out means taken away completely. ❌ Cut in means to interrupt, so it does not fit."
  },
  8: {
    type: "concept", icon: "🔹", accent: "#2ac723", pauseTimer: true,
    title: "Cut up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to cut into small pieces</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छोटे टुकड़े करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">chop</li><li class="vc-chip">slice</li><li class="vc-chip">dice</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">join</li><li class="vc-chip">combine</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>cut up</b> the vegetables for dinner. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He will <b>cut</b> the old cloth <b>up</b> for dusters.</p></li><li><span class="vc-n">3</span><p class="vc-s">The butcher <b>cut up</b> the meat quickly.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/3.png" alt="Illustration of the phrasal verb cut up: A cheerful cook chops colourful vegetables into many small cubes on a wooden board, with a large po" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">cut up</mark> the vegetables for dinner.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCut up",
    options: ["To stitch together", "To cut into small pieces", "To store safely", "To boil for long"],
    correct: "2",
    exptext: "✅ Cut up means to cut into small pieces. 📌 Up means completely into pieces. ❌ The choice “To stitch together” describes a different action."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nMother asked me to ______ the mangoes for the guests.",
    options: ["cut down", "cut off", "cut out", "cut up"],
    correct: "4",
    exptext: "✅ Cut up fits because it means to cut into small pieces. 📌 Up means completely into pieces. ❌ Cut off means to disconnect, so it does not fit."
  },
  11: {
    type: "concept", icon: "🔹", accent: "#bac723", pauseTimer: true,
    title: "Deal in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to buy and sell a particular product</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">व्यापार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">trade in</li><li class="vc-chip">sell</li><li class="vc-chip">stock</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">These shops <b>deal in</b> woollen clothes. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">His family has long <b>dealt in</b> spices.</p></li><li><span class="vc-n">3</span><p class="vc-s">We do not <b>deal in</b> second-hand goods.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/4.png" alt="Illustration of the phrasal verb deal in: A trader stands proudly inside his shop filled with sacks of red chillies and turmeric, weighing s" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">These shops <mark class="vc-hl">deal in</mark> woollen clothes.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDeal in",
    options: ["To buy and sell a particular product", "To handle a complaint", "To distribute cards", "To give up trade"],
    correct: "1",
    exptext: "✅ Deal in means to buy and sell a particular product. 📌 Deal in names the goods on sale. ❌ The choice “To handle a complaint” describes a different action."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nThe merchants on this street mostly ______ silk.",
    options: ["deal out", "deal with", "deal in", "deal at"],
    correct: "3",
    exptext: "✅ Deal in fits because it means to buy and sell a particular product. 📌 Deal in names the goods on sale. ❌ Deal with means to handle, so it does not fit."
  },
  14: {
    type: "concept", icon: "🔹", accent: "#c74523", pauseTimer: true,
    title: "Deal with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to handle a problem or person</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">निपटना, संभालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">handle</li><li class="vc-chip">tackle</li><li class="vc-chip">manage</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">ignore</li><li class="vc-chip">avoid</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A manager must <b>deal with</b> many complaints. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">How will you <b>deal with</b> this difficult situation?</p></li><li><span class="vc-n">3</span><p class="vc-s">This chapter <b>deals with</b> water pollution.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/5.png" alt="Illustration of the phrasal verb deal with: A calm officer at a counter listens patiently to an angry man waving a bill, while sorting a tal" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A manager must <mark class="vc-hl">deal with</mark> many complaints.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDeal with",
    options: ["To buy and sell goods", "To handle a problem or person", "To run away", "To make worse"],
    correct: "2",
    exptext: "✅ Deal with means to handle a problem or person. 📌 You deal with a problem and deal in goods. ❌ The choice “To buy and sell goods” describes a different action."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nThe police know how to ______ such troublemakers.",
    options: ["deal at", "deal in", "deal out", "deal with"],
    correct: "4",
    exptext: "✅ Deal with fits because it means to handle a problem or person. 📌 You deal with a problem and deal in goods. ❌ Deal in means to trade in, so it does not fit."
  },
  17: {
    type: "concept", icon: "🔹", accent: "#c72391", pauseTimer: true,
    title: "Die away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become faint and then stop</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">धीरे-धीरे मंद पड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fade</li><li class="vc-chip">diminish</li><li class="vc-chip">subside</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">grow louder</li><li class="vc-chip">swell</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The music began to <b>die away</b> at midnight. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We waited for the echo to <b>die away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">His footsteps slowly <b>died away</b> down the lane.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/6.png" alt="Illustration of the phrasal verb die away: A boy on a hilltop cups his ear while sound waves from a distant temple bell become smaller and f" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The music began to <mark class="vc-hl">die away</mark> at midnight.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nDie away",
    options: ["Grow louder", "Fade", "Echo", "Continue"],
    correct: "1",
    exptext: "✅ Die away means to become faint and then stop, so grow louder is the opposite. 📌 Away means the sound goes farther and fainter. ❌ Fade is wrong because it does not reverse this meaning."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nThe sound of the train began to ______ in the distance.",
    options: ["die off", "die out", "die away", "die for"],
    correct: "3",
    exptext: "✅ Die away fits because it means to become faint and then stop. 📌 Away means the sound goes farther and fainter. ❌ Die out means to become extinct, so it does not fit."
  },
  20: {
    type: "concept", icon: "🔹", accent: "#6e23c7", pauseTimer: true,
    title: "Die down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become less strong</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">शांत होना, धीमा पड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">subside</li><li class="vc-chip">calm down</li><li class="vc-chip">abate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">flare up</li><li class="vc-chip">intensify</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Let the anger <b>die down</b> before you speak. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The storm may <b>die down</b> by morning.</p></li><li><span class="vc-n">3</span><p class="vc-s">The campfire started to <b>die down</b> slowly.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/7.png" alt="Illustration of the phrasal verb die down: A small campfire shrinks to glowing red embers under a night sky, while campers wrap themselves i" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Let the anger <mark class="vc-hl">die down</mark> before you speak.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDie down",
    options: ["To become stronger", "To become less strong", "To disappear forever", "To fall ill"],
    correct: "2",
    exptext: "✅ Die down means to become less strong. 📌 Down means lower in strength. ❌ The choice “To become stronger” describes a different action."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nWe will leave when the wind starts to ______.",
    options: ["die of", "die out", "die for", "die down"],
    correct: "4",
    exptext: "✅ Die down fits because it means to become less strong. 📌 Down means lower in strength. ❌ Die out means to become extinct, so it does not fit."
  },
  23: {
    type: "concept", icon: "🔹", accent: "#2368c7", pauseTimer: true,
    title: "Die out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to disappear completely</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विलुप्त होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">vanish</li><li class="vc-chip">become extinct</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">survive</li><li class="vc-chip">flourish</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Many old customs are slowly beginning to <b>die out</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Several bird species may <b>die out</b> soon.</p></li><li><span class="vc-n">3</span><p class="vc-s">This rare language could <b>die out</b> within decades.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/8.png" alt="Illustration of the phrasal verb die out: A lonely last bird sits on a bare branch in a dry landscape, with faded outlines of many vanished " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Many old customs are slowly beginning to <mark class="vc-hl">die out</mark>.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nDie out",
    options: ["Survive", "Vanish", "Weaken", "Shrink"],
    correct: "1",
    exptext: "✅ Die out means to disappear completely, so survive is the opposite. 📌 Out means none are left. ❌ Vanish is wrong because it does not reverse this meaning."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nWithout protection, the rare frogs may ______.",
    options: ["die away", "die down", "die out", "die for"],
    correct: "3",
    exptext: "✅ Die out fits because it means to disappear completely. 📌 Out means none are left. ❌ Die down means to become less strong, so it does not fit."
  },
  26: {
    type: "concept", icon: "🔹", accent: "#23c797", pauseTimer: true,
    title: "Drop by",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to visit briefly without planning</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">थोड़ी देर के लिए आ जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">call in</li><li class="vc-chip">visit</li><li class="vc-chip">pop in</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay away</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do <b>drop by</b> whenever you are nearby. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I will <b>drop by</b> your office this afternoon.</p></li><li><span class="vc-n">3</span><p class="vc-s">Old friends often <b>drop by</b> on Sundays.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/9.png" alt="Illustration of the phrasal verb drop by: A smiling man on a bicycle pauses at a friend's gate, waving casually, while the surprised friend " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do <mark class="vc-hl">drop by</mark> whenever you are nearby.</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDrop by",
    options: ["To leave a course", "To visit briefly without planning", "To fall asleep", "To let something fall"],
    correct: "2",
    exptext: "✅ Drop by means to visit briefly without planning. 📌 By means passing near and stopping. ❌ The choice “To leave a course” describes a different action."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nOn my way home, I may ______ to see you.",
    options: ["drop behind", "drop off", "drop out", "drop by"],
    correct: "4",
    exptext: "✅ Drop by fits because it means to visit briefly without planning. 📌 By means passing near and stopping. ❌ Drop off means to fall asleep, so it does not fit."
  },
  29: {
    type: "concept", icon: "🔹", accent: "#3fc723", pauseTimer: true,
    title: "Drop in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pay a casual visit</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक मिलने आना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">visit</li><li class="vc-chip">call by</li><li class="vc-chip">pop in</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay away</li><li class="vc-chip">avoid</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Relatives may <b>drop in</b> without any notice. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>drop in</b> for a cup of tea.</p></li><li><span class="vc-n">3</span><p class="vc-s">The inspector might <b>drop in</b> at any time.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/10.png" alt="Illustration of the phrasal verb drop in: A cheerful aunt carrying a bag of fruit appears unexpectedly at an open door, while a startled fam" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Relatives may <mark class="vc-hl">drop in</mark> without any notice.</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nDrop in",
    options: ["Stay away", "Visit", "Hurry up", "Sit down"],
    correct: "1",
    exptext: "✅ Drop in means to pay a casual visit, so stay away is the opposite. 📌 In means coming inside for a short visit. ❌ Visit is wrong because it does not reverse this meaning."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nYou are always welcome to ______ for lunch.",
    options: ["drop out", "drop off", "drop in", "drop behind"],
    correct: "3",
    exptext: "✅ Drop in fits because it means to pay a casual visit. 📌 In means coming inside for a short visit. ❌ Drop off means to fall asleep, so it does not fit."
  },
  32: {
    type: "concept", icon: "🔹", accent: "#c7c023", pauseTimer: true,
    title: "Drop off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to fall asleep</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">झपकी लग जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">doze off</li><li class="vc-chip">nod off</li><li class="vc-chip">fall asleep</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">wake up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The baby will soon <b>drop off</b> in her lap. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I often <b>drop off</b> while reading at night.</p></li><li><span class="vc-n">3</span><p class="vc-s">Grandfather tends to <b>drop off</b> after lunch.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/11.png" alt="Illustration of the phrasal verb drop off: An old man in an armchair dozes with his spectacles slipping down his nose and a newspaper fallin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The baby will soon <mark class="vc-hl">drop off</mark> in her lap.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDrop off",
    options: ["To leave school", "To fall asleep", "To visit briefly", "To wake suddenly"],
    correct: "2",
    exptext: "✅ Drop off means to fall asleep. 📌 Think of the eyelids dropping. ❌ The choice “To leave school” describes a different action."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nThe lecture was so dull that I began to ______.",
    options: ["drop in", "drop by", "drop out", "drop off"],
    correct: "4",
    exptext: "✅ Drop off fits because it means to fall asleep. 📌 Think of the eyelids dropping. ❌ Drop by means to visit briefly, so it does not fit."
  },
  35: {
    type: "concept", icon: "🔹", accent: "#c73023", pauseTimer: true,
    title: "Drop out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave a course or contest early</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बीच में छोड़ देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">quit</li><li class="vc-chip">withdraw</li><li class="vc-chip">leave</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">join</li><li class="vc-chip">enrol</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Poverty forces many children to <b>drop out</b> of school. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Two runners had to <b>drop out</b> of the race.</p></li><li><span class="vc-n">3</span><p class="vc-s">He did not want to <b>drop out</b> of college.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/12.png" alt="Illustration of the phrasal verb drop out: A tired runner steps off the race track holding his side, while the other runners continue ahead " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Poverty forces many children to <mark class="vc-hl">drop out</mark> of school.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nDrop out",
    options: ["Join", "Quit", "Compete", "Study"],
    correct: "1",
    exptext: "✅ Drop out means to leave a course or contest early, so join is the opposite. 📌 Out means no longer inside the group. ❌ Quit is wrong because it does not reverse this meaning."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nAn injury forced her to ______ of the tournament.",
    options: ["drop by", "drop in", "drop out", "drop off"],
    correct: "3",
    exptext: "✅ Drop out fits because it means to leave a course or contest early. 📌 Out means no longer inside the group. ❌ Drop in means to visit casually, so it does not fit."
  },
  38: {
    type: "concept", icon: "🔹", accent: "#c723a6", pauseTimer: true,
    title: "Egg on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to urge someone to do something unwise</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उकसाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">incite</li><li class="vc-chip">urge</li><li class="vc-chip">goad</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">discourage</li><li class="vc-chip">restrain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">His friends <b>egged</b> him <b>on</b> to fight. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not <b>egg on</b> a child to do mischief.</p></li><li><span class="vc-n">3</span><p class="vc-s">The crowd <b>egged on</b> the reckless rider.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/13.png" alt="Illustration of the phrasal verb egg on: A group of boys cheers and pushes forward a hesitant friend towards a tall wall, clapping and point" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">His friends <mark class="vc-hl">egged</mark> him <mark class="vc-hl">on</mark> to fight.</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nEgg on",
    options: ["To stop someone", "To urge someone to do something unwise", "To cook food", "To comfort a friend"],
    correct: "2",
    exptext: "✅ Egg on means to urge someone to do something unwise. 📌 Egg here means urge, not food. ❌ The choice “To stop someone” describes a different action."
  },
  40: {
    questext: "Select the most appropriate option to fill in the blank.\nHe would never have jumped if they had not tried to ______ him.",
    options: ["pass on", "hold on", "look on", "egg on"],
    correct: "4",
    exptext: "✅ Egg on fits because it means to urge someone to do something unwise. 📌 Egg here means urge, not food. ❌ Hold on means to wait, so it does not fit."
  },
  41: {
    type: "concept", icon: "🔹", accent: "#5923c7", pauseTimer: true,
    title: "End in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to have a particular result</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">परिणाम होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">result in</li><li class="vc-chip">lead to</li><li class="vc-chip">finish in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The quarrel may <b>end in</b> a court case. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Their efforts did not <b>end in</b> failure.</p></li><li><span class="vc-n">3</span><p class="vc-s">Reckless driving can <b>end in</b> tragedy.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/14.png" alt="Illustration of the phrasal verb end in: Two football captains shake hands beneath a scoreboard showing equal numbers, while tired players s" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The quarrel may <mark class="vc-hl">end in</mark> a court case.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nEnd in",
    options: ["To have a particular result", "To start again", "To avoid a result", "To delay a match"],
    correct: "1",
    exptext: "✅ End in means to have a particular result. 📌 End in points to the final result. ❌ The choice “To start again” describes a different action."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nThe long talks may ______ an agreement.",
    options: ["end on", "end off", "end in", "end up"],
    correct: "3",
    exptext: "✅ End in fits because it means to have a particular result. 📌 End in points to the final result. ❌ End off means to finish something off, so it does not fit."
  },
  44: {
    type: "concept", icon: "🔹", accent: "#237dc7", pauseTimer: true,
    title: "End with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to have something as the final part</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के साथ समाप्त होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">finish with</li><li class="vc-chip">close with</li><li class="vc-chip">conclude with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">begin with</li><li class="vc-chip">start with</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The programme will <b>end with</b> the national anthem. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Most fairy tales <b>end with</b> a happy wedding.</p></li><li><span class="vc-n">3</span><p class="vc-s">Our dinner <b>ended with</b> sweet rice pudding.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/15.png" alt="Illustration of the phrasal verb end with: A school choir stands in a neat row singing on stage as the red curtain begins to close and the a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The programme will <mark class="vc-hl">end with</mark> the national anthem.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nEnd with",
    options: ["To open with a speech", "To have something as the final part", "To cancel an event", "To repeat again"],
    correct: "2",
    exptext: "✅ End with means to have something as the final part. 📌 With names the last item. ❌ The choice “To open with a speech” describes a different action."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nThe festival will ______ a grand display of fireworks.",
    options: ["end on", "end up", "end off", "end with"],
    correct: "4",
    exptext: "✅ End with fits because it means to have something as the final part. 📌 With names the last item. ❌ End up means to reach a final situation, so it does not fit."
  },
  47: {
    type: "concept", icon: "🔹", accent: "#23c782", pauseTimer: true,
    title: "Enter into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,130;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to begin an agreement or discussion</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">समझौता या बातचीत शुरू करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">begin</li><li class="vc-chip">engage in</li><li class="vc-chip">sign up to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">withdraw from</li><li class="vc-chip">end</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The two firms will <b>enter into</b> a partnership. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I do not wish to <b>enter into</b> an argument.</p></li><li><span class="vc-n">3</span><p class="vc-s">India may <b>enter into</b> a new trade agreement.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/16.png" alt="Illustration of the phrasal verb enter into: Two business leaders in suits smile and shake hands across a table as they sign matching docume" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The two firms will <mark class="vc-hl">enter into</mark> a partnership.</p></div></div>
      </div></div>
    `
  },
  48: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nEnter into",
    options: ["Withdraw from", "Begin", "Postpone", "Discuss"],
    correct: "1",
    exptext: "✅ Enter into means to begin an agreement or discussion, so withdraw from is the opposite. 📌 You step into an agreement. ❌ Begin is wrong because it does not reverse this meaning."
  },
  49: {
    questext: "Select the most appropriate option to fill in the blank.\nThe government is ready to ______ talks with the farmers.",
    options: ["enter for", "enter up", "enter into", "enter on"],
    correct: "3",
    exptext: "✅ Enter into fits because it means to begin an agreement or discussion. 📌 You step into an agreement. ❌ Enter up means to record in a register, so it does not fit."
  },
  50: {
    type: "concept", icon: "🔹", accent: "#54c723", pauseTimer: true,
    title: "Fall apart",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:84,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to break into pieces or fail completely</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बिखर जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">collapse</li><li class="vc-chip">disintegrate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hold together</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The old diary may <b>fall apart</b> if handled. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Their marriage began to <b>fall apart</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Without a leader, the team will <b>fall apart</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/17.png" alt="Illustration of the phrasal verb fall apart: An ancient diary crumbles in a pair of hands, its loose yellow pages and torn cover scattering " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The old diary may <mark class="vc-hl">fall apart</mark> if handled.</p></div></div>
      </div></div>
    `
  },
  51: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nFall apart",
    options: ["To love deeply", "To break into pieces or fail completely", "To grow stronger", "To move slowly"],
    correct: "2",
    exptext: "✅ Fall apart means to break into pieces or fail completely. 📌 Apart means pieces separate. ❌ The choice “To love deeply” describes a different action."
  },
  52: {
    questext: "Select the most appropriate option to fill in the blank.\nThe plan began to ______ when the money ran out.",
    options: ["fall in", "fall for", "fall behind", "fall apart"],
    correct: "4",
    exptext: "✅ Fall apart fits because it means to break into pieces or fail completely. 📌 Apart means pieces separate. ❌ Fall for means to be deceived by, so it does not fit."
  },
  53: {
    type: "concept", icon: "🔹", accent: "#c7ab23", pauseTimer: true,
    title: "Fall behind",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,171,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to fail to keep pace</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पिछड़ जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">lag</li><li class="vc-chip">trail</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep up</li><li class="vc-chip">get ahead</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">If you miss classes, you will <b>fall behind</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He began to <b>fall behind</b> with the rent.</p></li><li><span class="vc-n">3</span><p class="vc-s">The slow cyclist started to <b>fall behind</b> the others.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/18.png" alt="Illustration of the phrasal verb fall behind: A tired boy with a heavy bag trails far after his walking group on a mountain path, while the " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">If you miss classes, you will <mark class="vc-hl">fall behind</mark>.</p></div></div>
      </div></div>
    `
  },
  54: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFall behind",
    options: ["Keep up", "Lag", "Slow down", "Give way"],
    correct: "1",
    exptext: "✅ Fall behind means to fail to keep pace, so keep up is the opposite. 📌 Behind means at the back. ❌ Lag is wrong because it does not reverse this meaning."
  },
  55: {
    questext: "Select the most appropriate option to fill in the blank.\nStudy daily, or you may ______ in your lessons.",
    options: ["fall out", "fall apart", "fall behind", "fall for"],
    correct: "3",
    exptext: "✅ Fall behind fits because it means to fail to keep pace. 📌 Behind means at the back. ❌ Fall apart means to break into pieces, so it does not fit."
  },
  56: {
    type: "concept", icon: "🔹", accent: "#c7232b", pauseTimer: true,
    title: "Fall for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,43;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to be tricked, or to start loving</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">झाँसे में आना, प्रेम में पड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">be fooled by</li><li class="vc-chip">be charmed by</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">see through</li><li class="vc-chip">resist</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>fall for</b> such false offers. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He seemed to <b>fall for</b> her at first sight.</p></li><li><span class="vc-n">3</span><p class="vc-s">Many people <b>fall for</b> fake lottery messages.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/19.png" alt="Illustration of the phrasal verb fall for: A man eagerly hands money to a grinning trickster who holds a shiny fake gold brick, while the pa" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">fall for</mark> such false offers.</p></div></div>
      </div></div>
    `
  },
  57: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nFall for",
    options: ["To expose a fraud", "To be tricked, or to start loving", "To quarrel badly", "To decrease slowly"],
    correct: "2",
    exptext: "✅ Fall for means to be tricked, or to start loving. 📌 The victim falls for the trap. ❌ The choice “To expose a fraud” describes a different action."
  },
  58: {
    questext: "Select the most appropriate option to fill in the blank.\nA wise buyer will not ______ such a cheap trick.",
    options: ["fall through", "fall out", "fall off", "fall for"],
    correct: "4",
    exptext: "✅ Fall for fits because it means to be tricked, or to start loving. 📌 The victim falls for the trap. ❌ Fall out means to quarrel, so it does not fit."
  },
  59: {
    type: "concept", icon: "🔹", accent: "#c723bb", pauseTimer: true,
    title: "Fall off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,187;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to decrease in number or quality</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घटना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">decline</li><li class="vc-chip">drop</li><li class="vc-chip">decrease</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">increase</li><li class="vc-chip">rise</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Ticket sales <b>fall off</b> during the examination season. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The quality of service began to <b>fall off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Tourist numbers <b>fall off</b> in the rainy months.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/20.png" alt="Illustration of the phrasal verb fall off: A worried cinema owner looks at rows of mostly empty seats and a chart whose bars grow shorter fr" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Ticket sales <mark class="vc-hl">fall off</mark> during the examination season.</p></div></div>
      </div></div>
    `
  },
  60: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFall off",
    options: ["Increase", "Decline", "Shift", "Vary"],
    correct: "1",
    exptext: "✅ Fall off means to decrease in number or quality, so increase is the opposite. 📌 Off the top means going lower. ❌ Decline is wrong because it does not reverse this meaning."
  },
  61: {
    questext: "Select the most appropriate option to fill in the blank.\nDemand for coolers will ______ once winter arrives.",
    options: ["fall for", "fall out", "fall off", "fall in"],
    correct: "3",
    exptext: "✅ Fall off fits because it means to decrease in number or quality. 📌 Off the top means going lower. ❌ Fall out means to quarrel, so it does not fit."
  },
  62: {
    type: "concept", icon: "🔹", accent: "#4423c7", pauseTimer: true,
    title: "Fall out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:68,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to quarrel and stop being friendly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">झगड़ा होना, अनबन होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">quarrel</li><li class="vc-chip">disagree</li><li class="vc-chip">clash</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">make up</li><li class="vc-chip">reconcile</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>fall out</b> with friends over money. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The brothers <b>fell out</b> over the family land.</p></li><li><span class="vc-n">3</span><p class="vc-s">They rarely <b>fall out</b> for more than a day.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/21.png" alt="Illustration of the phrasal verb fall out: Two old friends stand back to back with folded arms and angry faces, a torn photograph of them to" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">fall out</mark> with friends over money.</p></div></div>
      </div></div>
    `
  },
  63: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nFall out",
    options: ["To become friends", "To quarrel and stop being friendly", "To drop in number", "To fail to happen"],
    correct: "2",
    exptext: "✅ Fall out means to quarrel and stop being friendly. 📌 Friends fall out of friendship. ❌ The choice “To become friends” describes a different action."
  },
  64: {
    questext: "Select the most appropriate option to fill in the blank.\nThe partners may ______ over the sharing of profits.",
    options: ["fall back", "fall off", "fall through", "fall out"],
    correct: "4",
    exptext: "✅ Fall out fits because it means to quarrel and stop being friendly. 📌 Friends fall out of friendship. ❌ Fall off means to decrease, so it does not fit."
  },
  65: {
    type: "concept", icon: "🔹", accent: "#2392c7", pauseTimer: true,
    title: "Fall through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,146,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to fail to happen</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विफल हो जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fail</li><li class="vc-chip">collapse</li><li class="vc-chip">miscarry</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">succeed</li><li class="vc-chip">come off</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Our holiday plan may <b>fall through</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The deal <b>fell through</b> at the last minute.</p></li><li><span class="vc-n">3</span><p class="vc-s">If funds are delayed, the project will <b>fall through</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/22.png" alt="Illustration of the phrasal verb fall through: A large paper plan for a holiday drops through a gaping hole in a table, while a disappointed" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Our holiday plan may <mark class="vc-hl">fall through</mark>.</p></div></div>
      </div></div>
    `
  },
  66: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFall through",
    options: ["Succeed", "Collapse", "Begin", "Continue"],
    correct: "1",
    exptext: "✅ Fall through means to fail to happen, so succeed is the opposite. 📌 The plan drops through a hole and is lost. ❌ Collapse is wrong because it does not reverse this meaning."
  },
  67: {
    questext: "Select the most appropriate option to fill in the blank.\nThe sale of the house might ______ without a loan.",
    options: ["fall off", "fall out", "fall through", "fall for"],
    correct: "3",
    exptext: "✅ Fall through fits because it means to fail to happen. 📌 The plan drops through a hole and is lost. ❌ Fall out means to quarrel, so it does not fit."
  },
  68: {
    type: "concept", icon: "🔹", accent: "#23c76d", pauseTimer: true,
    title: "Fade away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,109;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to slowly disappear</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">धीरे-धीरे ओझल होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">vanish</li><li class="vc-chip">disappear</li><li class="vc-chip">dwindle</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">appear</li><li class="vc-chip">intensify</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Old memories slowly <b>fade away</b> with time. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The rainbow began to <b>fade away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">His fame will not <b>fade away</b> so easily.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/23.png" alt="Illustration of the phrasal verb fade away: A bright rainbow over green hills grows pale and partly invisible at one end, while a child poin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Old memories slowly <mark class="vc-hl">fade away</mark> with time.</p></div></div>
      </div></div>
    `
  },
  69: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nFade away",
    options: ["To become brighter", "To slowly disappear", "To start suddenly", "To stay forever"],
    correct: "2",
    exptext: "✅ Fade away means to slowly disappear. 📌 Away means leaving from sight. ❌ The choice “To become brighter” describes a different action."
  },
  70: {
    questext: "Select the most appropriate option to fill in the blank.\nWith rest, the pain will gradually ______.",
    options: ["fade up", "fade in", "fall away from", "fade away"],
    correct: "4",
    exptext: "✅ Fade away fits because it means to slowly disappear. 📌 Away means leaving from sight. ❌ Fade in means to appear slowly, so it does not fit."
  },
  71: {
    type: "concept", icon: "🔹", accent: "#69c723", pauseTimer: true,
    title: "Fight off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:105,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to resist an attack or illness</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मुकाबला करके दूर भगाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">repel</li><li class="vc-chip">resist</li><li class="vc-chip">ward off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">surrender to</li><li class="vc-chip">yield to</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Good food helps the body <b>fight off</b> disease. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She managed to <b>fight</b> the attacker <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">I am trying to <b>fight off</b> sleep.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/24.png" alt="Illustration of the phrasal verb fight off: A brave woman swings her umbrella firmly at a snatcher, who stumbles backwards and lets go of he" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Good food helps the body <mark class="vc-hl">fight off</mark> disease.</p></div></div>
      </div></div>
    `
  },
  72: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFight off",
    options: ["Surrender to", "Resist", "Run after", "Look for"],
    correct: "1",
    exptext: "✅ Fight off means to resist an attack or illness, so surrender to is the opposite. 📌 Off means pushing the danger away. ❌ Resist is wrong because it does not reverse this meaning."
  },
  73: {
    questext: "Select the most appropriate option to fill in the blank.\nVaccines prepare the body to ______ infection.",
    options: ["fight on", "fight back", "fight off", "fight for"],
    correct: "3",
    exptext: "✅ Fight off fits because it means to resist an attack or illness. 📌 Off means pushing the danger away. ❌ Fight back means to return an attack, so it does not fit."
  },
  74: {
    type: "concept", icon: "🔹", accent: "#c79623", pauseTimer: true,
    title: "Fight back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,150,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to defend oneself or resist</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पलटकर मुकाबला करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">resist</li><li class="vc-chip">retaliate</li><li class="vc-chip">counter</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give in</li><li class="vc-chip">surrender</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The team managed to <b>fight back</b> after half time. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You must <b>fight back</b> against injustice.</p></li><li><span class="vc-n">3</span><p class="vc-s">She tried hard to <b>fight back</b> her tears.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/25.png" alt="Illustration of the phrasal verb fight back: A boxer who was knocked to one knee rises with a fierce look and raised gloves, while the crowd" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The team managed to <mark class="vc-hl">fight back</mark> after half time.</p></div></div>
      </div></div>
    `
  },
  75: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nFight back",
    options: ["To accept defeat", "To defend oneself or resist", "To avoid a match", "To argue about money"],
    correct: "2",
    exptext: "✅ Fight back means to defend oneself or resist. 📌 Back means answering the attack. ❌ The choice “To accept defeat” describes a different action."
  },
  76: {
    questext: "Select the most appropriate option to fill in the blank.\nThough two goals down, our players decided to ______.",
    options: ["fight over", "fight off", "fight for", "fight back"],
    correct: "4",
    exptext: "✅ Fight back fits because it means to defend oneself or resist. 📌 Back means answering the attack. ❌ Fight off means to repel, so it does not fit."
  },
  77: {
    type: "concept", icon: "🔹", accent: "#c72340", pauseTimer: true,
    title: "Figure out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,64;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to understand or solve something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">समझ निकालना, हल करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">work out</li><li class="vc-chip">understand</li><li class="vc-chip">solve</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">misunderstand</li><li class="vc-chip">puzzle over</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I cannot <b>figure out</b> this puzzle. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She soon <b>figured</b> the answer <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Can you <b>figure out</b> why the fan stopped?</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/26.png" alt="Illustration of the phrasal verb figure out: A boy smiles brightly as he places the final piece into a difficult puzzle, with a glowing bulb" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I cannot <mark class="vc-hl">figure out</mark> this puzzle.</p></div></div>
      </div></div>
    `
  },
  78: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFigure out",
    options: ["Misunderstand", "Solve", "Guess", "Calculate"],
    correct: "1",
    exptext: "✅ Figure out means to understand or solve something, so misunderstand is the opposite. 📌 Out means the answer comes out. ❌ Solve is wrong because it does not reverse this meaning."
  },
  79: {
    questext: "Select the most appropriate option to fill in the blank.\nIt took me an hour to ______ the new machine.",
    options: ["fill out", "figure in", "figure out", "find for"],
    correct: "3",
    exptext: "✅ Figure out fits because it means to understand or solve something. 📌 Out means the answer comes out. ❌ Figure in means to be included, so it does not fit."
  },
  80: {
    type: "concept", icon: "🔹", accent: "#bf23c7", pauseTimer: true,
    title: "Get away with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:191,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to escape punishment for a wrong act</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बिना सज़ा के बच निकलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">escape punishment for</li><li class="vc-chip">go unpunished for</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">pay for</li><li class="vc-chip">be punished for</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">No one should <b>get away with</b> cheating. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He cannot <b>get away with</b> such rude behaviour.</p></li><li><span class="vc-n">3</span><p class="vc-s">The thief did not <b>get away with</b> his crime.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/27.png" alt="Illustration of the phrasal verb get away with: A sly boy tiptoes off licking jam from his fingers, while his mother looks the other way and" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">No one should <mark class="vc-hl">get away with</mark> cheating.</p></div></div>
      </div></div>
    `
  },
  81: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGet away with",
    options: ["To be punished", "To escape punishment for a wrong act", "To become friends", "To recover from illness"],
    correct: "2",
    exptext: "✅ Get away with means to escape punishment for a wrong act. 📌 The wrongdoer gets away with no penalty. ❌ The choice “To be punished” describes a different action."
  },
  82: {
    questext: "Select the most appropriate option to fill in the blank.\nDo not think you can ______ telling lies.",
    options: ["get over with", "get along with", "get on to", "get away with"],
    correct: "4",
    exptext: "✅ Get away with fits because it means to escape punishment for a wrong act. 📌 The wrongdoer gets away with no penalty. ❌ Get along with means to be friendly with, so it does not fit."
  },
  83: {
    type: "concept", icon: "🔹", accent: "#2f23c7", pauseTimer: true,
    title: "Get across",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:47,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make an idea understood</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बात समझा पाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">convey</li><li class="vc-chip">communicate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">obscure</li><li class="vc-chip">confuse</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A good teacher can <b>get</b> a hard idea <b>across</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I could not <b>get across</b> my point.</p></li><li><span class="vc-n">3</span><p class="vc-s">Pictures help to <b>get across</b> the message.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/28.png" alt="Illustration of the phrasal verb get across: A teacher draws a simple picture on a board as confused faces of her students change into brigh" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A good teacher can <mark class="vc-hl">get</mark> a hard idea <mark class="vc-hl">across</mark>.</p></div></div>
      </div></div>
    `
  },
  84: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGet across",
    options: ["Obscure", "Convey", "Repeat", "Announce"],
    correct: "1",
    exptext: "✅ Get across means to make an idea understood, so obscure is the opposite. 📌 The idea crosses from one mind to another. ❌ Convey is wrong because it does not reverse this meaning."
  },
  85: {
    questext: "Select the most appropriate option to fill in the blank.\nThe speaker failed to ______ his message to the villagers.",
    options: ["get along", "get ahead", "get across", "get away"],
    correct: "3",
    exptext: "✅ Get across fits because it means to make an idea understood. 📌 The idea crosses from one mind to another. ❌ Get ahead means to succeed, so it does not fit."
  },
  86: {
    type: "concept", icon: "🔹", accent: "#23a7c7", pauseTimer: true,
    title: "Get ahead",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,167,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to succeed or move forward</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आगे बढ़ना, तरक्की करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">succeed</li><li class="vc-chip">progress</li><li class="vc-chip">advance</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fall behind</li><li class="vc-chip">lag</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Hard work will help you <b>get ahead</b> in life. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She took extra courses to <b>get ahead</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">It is difficult to <b>get ahead</b> without skills.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/29.png" alt="Illustration of the phrasal verb get ahead: A determined young woman climbs a tall ladder of books towards a shining star, having passed sev" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Hard work will help you <mark class="vc-hl">get ahead</mark> in life.</p></div></div>
      </div></div>
    `
  },
  87: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGet ahead",
    options: ["To fall back", "To succeed or move forward", "To escape", "To stay friendly"],
    correct: "2",
    exptext: "✅ Get ahead means to succeed or move forward. 📌 Ahead means in front of others. ❌ The choice “To fall back” describes a different action."
  },
  88: {
    questext: "Select the most appropriate option to fill in the blank.\nHe works late because he wants to ______ in his career.",
    options: ["get down", "get along", "get away", "get ahead"],
    correct: "4",
    exptext: "✅ Get ahead fits because it means to succeed or move forward. 📌 Ahead means in front of others. ❌ Get along means to have a friendly relation, so it does not fit."
  },
  89: {
    type: "concept", icon: "🔹", accent: "#23c758", pauseTimer: true,
    title: "Get along",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,88;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to have a friendly relationship</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मिलजुलकर रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">get on</li><li class="vc-chip">be friendly</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">quarrel</li><li class="vc-chip">clash</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The two sisters <b>get along</b> very well. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I find it easy to <b>get along</b> with him.</p></li><li><span class="vc-n">3</span><p class="vc-s">New neighbours should try to <b>get along</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/30.png" alt="Illustration of the phrasal verb get along: Two children from neighbouring houses share a swing and laugh together, while their parents chat" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The two sisters <mark class="vc-hl">get along</mark> very well.</p></div></div>
      </div></div>
    `
  },
  90: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGet along",
    options: ["Quarrel", "Get on", "Depart", "Compete"],
    correct: "1",
    exptext: "✅ Get along means to have a friendly relationship, so quarrel is the opposite. 📌 Think of walking along together. ❌ Get on is wrong because it does not reverse this meaning."
  },
  91: {
    questext: "Select the most appropriate option to fill in the blank.\nMy dog and cat somehow ______ with each other.",
    options: ["get ahead", "get across", "get along", "get down"],
    correct: "3",
    exptext: "✅ Get along fits because it means to have a friendly relationship. 📌 Think of walking along together. ❌ Get across means to explain an idea, so it does not fit."
  },
  92: {
    type: "concept", icon: "🔹", accent: "#7ec723", pauseTimer: true,
    title: "Get away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:126,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to escape or leave</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बच निकलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">escape</li><li class="vc-chip">flee</li><li class="vc-chip">break free</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">be caught</li><li class="vc-chip">remain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The thief managed to <b>get away</b> in a van. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We hope to <b>get away</b> for a short holiday.</p></li><li><span class="vc-n">3</span><p class="vc-s">The fish wriggled and tried to <b>get away</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/31.png" alt="Illustration of the phrasal verb get away: A slippery fish leaps out of a fisherman's hands back into the river, splashing water while the s" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The thief managed to <mark class="vc-hl">get away</mark> in a van.</p></div></div>
      </div></div>
    `
  },
  93: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGet away",
    options: ["To enter a place", "To escape or leave", "To return home", "To feel sad"],
    correct: "2",
    exptext: "✅ Get away means to escape or leave. 📌 Away means off and free. ❌ The choice “To enter a place” describes a different action."
  },
  94: {
    questext: "Select the most appropriate option to fill in the blank.\nThe prisoner had no chance to ______ from the guards.",
    options: ["get down", "get in", "get back", "get away"],
    correct: "4",
    exptext: "✅ Get away fits because it means to escape or leave. 📌 Away means off and free. ❌ Get in means to enter, so it does not fit."
  },
  95: {
    type: "concept", icon: "🔹", accent: "#c78123", pauseTimer: true,
    title: "Get back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,129,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to return</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">वापस आना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">return</li><li class="vc-chip">come back</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">depart</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">When did you <b>get back</b> from Delhi? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We will <b>get back</b> before sunset.</p></li><li><span class="vc-n">3</span><p class="vc-s">She had to <b>get back</b> to her work.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/32.png" alt="Illustration of the phrasal verb get back: A traveller with a suitcase walks happily up the path to his home, while his family runs out of t" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">When did you <mark class="vc-hl">get back</mark> from Delhi?</p></div></div>
      </div></div>
    `
  },
  96: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGet back",
    options: ["Leave", "Return", "Stay on", "Move in"],
    correct: "1",
    exptext: "✅ Get back means to return, so leave is the opposite. 📌 Back means to where you started. ❌ Return is wrong because it does not reverse this meaning."
  },
  97: {
    questext: "Select the most appropriate option to fill in the blank.\nI will call you as soon as I ______ home.",
    options: ["get down", "get by", "get back", "get over"],
    correct: "3",
    exptext: "✅ Get back fits because it means to return. 📌 Back means to where you started. ❌ Get by means to manage with little, so it does not fit."
  },
  98: {
    type: "concept", icon: "🔹", accent: "#c72355", pauseTimer: true,
    title: "Get down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,85;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make someone feel unhappy</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उदास कर देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">depress</li><li class="vc-chip">sadden</li><li class="vc-chip">dishearten</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">cheer up</li><li class="vc-chip">encourage</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">This gloomy weather can <b>get</b> you <b>down</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not let one failure <b>get</b> you <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Long working hours began to <b>get</b> him <b>down</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/33.png" alt="Illustration of the phrasal verb get down: A young man sits with drooping shoulders under a small grey cloud that rains only on him, holding" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">This gloomy weather can <mark class="vc-hl">get</mark> you <mark class="vc-hl">down</mark>.</p></div></div>
      </div></div>
    `
  },
  99: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGet down",
    options: ["To cheer up", "To make someone feel unhappy", "To climb a tree", "To arrive early"],
    correct: "2",
    exptext: "✅ Get down means to make someone feel unhappy. 📌 Down is the mood of sadness. ❌ The choice “To cheer up” describes a different action."
  },
  100: {
    questext: "Select the most appropriate option to fill in the blank.\nDo not let harsh words ______ you.",
    options: ["get ahead", "get in", "get back", "get down"],
    correct: "4",
    exptext: "✅ Get down fits because it means to make someone feel unhappy. 📌 Down is the mood of sadness. ❌ Get in means to enter, so it does not fit."
  },
  101: {
    type: "concept", icon: "🔹", accent: "#aa23c7", pauseTimer: true,
    title: "Get in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:170,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to enter or arrive</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अंदर आना, पहुँचना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">enter</li><li class="vc-chip">arrive</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">get out</li><li class="vc-chip">leave</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">What time does the train <b>get in</b>? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Quietly <b>get in</b> before the rain starts.</p></li><li><span class="vc-n">3</span><p class="vc-s">He could not <b>get in</b> without a key.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/34.png" alt="Illustration of the phrasal verb get in: A family hurries through an open car door to escape the first heavy raindrops, the father holding t" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">What time does the train <mark class="vc-hl">get in</mark>?</p></div></div>
      </div></div>
    `
  },
  102: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGet in",
    options: ["Get out", "Arrive", "Get ready", "Get better"],
    correct: "1",
    exptext: "✅ Get in means to enter or arrive, so get out is the opposite. 📌 In means inside or at the station. ❌ Arrive is wrong because it does not reverse this meaning."
  },
  103: {
    questext: "Select the most appropriate option to fill in the blank.\nThe bus is expected to ______ at nine tonight.",
    options: ["get by", "get off", "get in", "get over"],
    correct: "3",
    exptext: "✅ Get in fits because it means to enter or arrive. 📌 In means inside or at the station. ❌ Get off means to leave a vehicle, so it does not fit."
  },
  104: {
    type: "concept", icon: "🔹", accent: "#232cc7", pauseTimer: true,
    title: "Get through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,44,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to finish or pass successfully</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पूरा करना, पास होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">complete</li><li class="vc-chip">pass</li><li class="vc-chip">survive</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fail</li><li class="vc-chip">give up on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I must <b>get through</b> this work by evening. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She will easily <b>get through</b> the examination.</p></li><li><span class="vc-n">3</span><p class="vc-s">They managed to <b>get through</b> a hard winter.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/35.png" alt="Illustration of the phrasal verb get through: A happy student holds up a pass certificate as he steps out of a long dark tunnel built from t" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I must <mark class="vc-hl">get through</mark> this work by evening.</p></div></div>
      </div></div>
    `
  },
  105: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGet through",
    options: ["To fail badly", "To finish or pass successfully", "To begin slowly", "To avoid work"],
    correct: "2",
    exptext: "✅ Get through means to finish or pass successfully. 📌 Through means from start to end. ❌ The choice “To fail badly” describes a different action."
  },
  106: {
    questext: "Select the most appropriate option to fill in the blank.\nWith regular practice, you can ______ the test.",
    options: ["get round", "get over", "get by", "get through"],
    correct: "4",
    exptext: "✅ Get through fits because it means to finish or pass successfully. 📌 Through means from start to end. ❌ Get over means to recover from something, so it does not fit."
  },
  107: {
    type: "concept", icon: "🔹", accent: "#23bcc7", pauseTimer: true,
    title: "Give away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,188,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to donate or reveal a secret</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दान करना, भेद खोलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">donate</li><li class="vc-chip">reveal</li><li class="vc-chip">disclose</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep</li><li class="vc-chip">conceal</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She will <b>give away</b> her old clothes. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not <b>give</b> the secret <b>away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">His trembling voice may <b>give</b> him <b>away</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/36.png" alt="Illustration of the phrasal verb give away: A kind woman hands folded warm clothes from a large box to smiling children standing in a line o" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She will <mark class="vc-hl">give away</mark> her old clothes.</p></div></div>
      </div></div>
    `
  },
  108: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGive away",
    options: ["Keep", "Donate", "Spend", "Lend"],
    correct: "1",
    exptext: "✅ Give away means to donate or reveal a secret, so keep is the opposite. 📌 Away means it goes to someone else. ❌ Donate is wrong because it does not reverse this meaning."
  },
  109: {
    questext: "Select the most appropriate option to fill in the blank.\nThe millionaire decided to ______ most of his wealth.",
    options: ["give up", "give in", "give away", "give off"],
    correct: "3",
    exptext: "✅ Give away fits because it means to donate or reveal a secret. 📌 Away means it goes to someone else. ❌ Give in means to surrender, so it does not fit."
  },
  110: {
    type: "concept", icon: "🔹", accent: "#23c743", pauseTimer: true,
    title: "Give out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,67;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to distribute something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाँटना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">distribute</li><li class="vc-chip">hand out</li><li class="vc-chip">issue</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">collect</li><li class="vc-chip">gather</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The teacher will <b>give out</b> the answer sheets. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Volunteers <b>give</b> food packets <b>out</b> daily.</p></li><li><span class="vc-n">3</span><p class="vc-s">They will <b>give out</b> prizes after the match.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/37.png" alt="Illustration of the phrasal verb give out: A volunteer walks along rows of seated people, handing a food packet to each one from a large bas" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The teacher will <mark class="vc-hl">give out</mark> the answer sheets.</p></div></div>
      </div></div>
    `
  },
  111: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGive out",
    options: ["To gather in", "To distribute something", "To surrender", "To return a loan"],
    correct: "2",
    exptext: "✅ Give out means to distribute something. 📌 Out means from one to many. ❌ The choice “To gather in” describes a different action."
  },
  112: {
    questext: "Select the most appropriate option to fill in the blank.\nThe clerk began to ______ the forms to the applicants.",
    options: ["give back", "give in", "give up", "give out"],
    correct: "4",
    exptext: "✅ Give out fits because it means to distribute something. 📌 Out means from one to many. ❌ Give in means to surrender, so it does not fit."
  },
  113: {
    type: "concept", icon: "🔹", accent: "#93c723", pauseTimer: true,
    title: "Give in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:147,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to surrender or agree unwillingly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हार मान लेना, झुकना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">yield</li><li class="vc-chip">surrender</li><li class="vc-chip">submit</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">resist</li><li class="vc-chip">hold out</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The parents had to <b>give in</b> to the child. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We will never <b>give in</b> to threats.</p></li><li><span class="vc-n">3</span><p class="vc-s">After much pleading, he chose to <b>give in</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/38.png" alt="Illustration of the phrasal verb give in: A tired father sighs and hands a toy to his crying child in a shop, raising his other palm as a si" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The parents had to <mark class="vc-hl">give in</mark> to the child.</p></div></div>
      </div></div>
    `
  },
  114: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGive in",
    options: ["Resist", "Yield", "Agree", "Retreat"],
    correct: "1",
    exptext: "✅ Give in means to surrender or agree unwillingly, so resist is the opposite. 📌 In means you let the other side win. ❌ Yield is wrong because it does not reverse this meaning."
  },
  115: {
    questext: "Select the most appropriate option to fill in the blank.\nThe management refused to ______ to the demands.",
    options: ["give off", "give out", "give in", "give away"],
    correct: "3",
    exptext: "✅ Give in fits because it means to surrender or agree unwillingly. 📌 In means you let the other side win. ❌ Give out means to distribute, so it does not fit."
  },
  116: {
    type: "concept", icon: "🔹", accent: "#c76c23", pauseTimer: true,
    title: "Give up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,108,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop trying or quit a habit</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छोड़ देना, हार मानना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">quit</li><li class="vc-chip">abandon</li><li class="vc-chip">stop</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">continue</li><li class="vc-chip">persist</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Never <b>give up</b> your dreams. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He decided to <b>give</b> smoking <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She had to <b>give up</b> her job.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/39.png" alt="Illustration of the phrasal verb give up: A determined man throws a packet of cigarettes into a dustbin with a firm smile, while his little " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Never <mark class="vc-hl">give up</mark> your dreams.</p></div></div>
      </div></div>
    `
  },
  117: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGive up",
    options: ["To start a habit", "To stop trying or quit a habit", "To hand out papers", "To return money"],
    correct: "2",
    exptext: "✅ Give up means to stop trying or quit a habit. 📌 Up means finished with it. ❌ The choice “To start a habit” describes a different action."
  },
  118: {
    questext: "Select the most appropriate option to fill in the blank.\nThe doctor urged him to ______ tobacco.",
    options: ["give back", "give out", "give off", "give up"],
    correct: "4",
    exptext: "✅ Give up fits because it means to stop trying or quit a habit. 📌 Up means finished with it. ❌ Give out means to distribute, so it does not fit."
  },
  119: {
    type: "concept", icon: "🔹", accent: "#c7236a", pauseTimer: true,
    title: "Go after",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,106;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to chase or try to get something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पीछा करना, पाने की कोशिश करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">pursue</li><li class="vc-chip">chase</li><li class="vc-chip">follow</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">flee</li><li class="vc-chip">avoid</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The police will <b>go after</b> the gang. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You should <b>go after</b> your goals boldly.</p></li><li><span class="vc-n">3</span><p class="vc-s">The dog tried to <b>go after</b> the cat.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/40.png" alt="Illustration of the phrasal verb go after: A constable runs swiftly along a narrow lane chasing a man who clutches a stolen bag and glances " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The police will <mark class="vc-hl">go after</mark> the gang.</p></div></div>
      </div></div>
    `
  },
  120: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo after",
    options: ["Flee", "Pursue", "Wait for", "Look at"],
    correct: "1",
    exptext: "✅ Go after means to chase or try to get something, so flee is the opposite. 📌 You go after what is ahead of you. ❌ Pursue is wrong because it does not reverse this meaning."
  },
  121: {
    questext: "Select the most appropriate option to fill in the blank.\nShe decided to ______ the job she had always wanted.",
    options: ["go by", "go off", "go after", "go down"],
    correct: "3",
    exptext: "✅ Go after fits because it means to chase or try to get something. 📌 You go after what is ahead of you. ❌ Go off means to explode, so it does not fit."
  },
  122: {
    type: "concept", icon: "🔹", accent: "#9523c7", pauseTimer: true,
    title: "Go ahead",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:149,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to proceed or begin</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आगे बढ़ना, शुरू करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">proceed</li><li class="vc-chip">continue</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li><li class="vc-chip">halt</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The match will <b>go ahead</b> despite the drizzle. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You may <b>go ahead</b> with your plan.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>go ahead</b>, I am listening.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/41.png" alt="Illustration of the phrasal verb go ahead: A smiling officer waves a green flag as a road project begins, and workers with shovels step forw" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The match will <mark class="vc-hl">go ahead</mark> despite the drizzle.</p></div></div>
      </div></div>
    `
  },
  123: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo ahead",
    options: ["To cancel", "To proceed or begin", "To return", "To sink"],
    correct: "2",
    exptext: "✅ Go ahead means to proceed or begin. 📌 Ahead means forward. ❌ The choice “To cancel” describes a different action."
  },
  124: {
    questext: "Select the most appropriate option to fill in the blank.\nThe committee allowed us to ______ with the event.",
    options: ["go under", "go back", "go off", "go ahead"],
    correct: "4",
    exptext: "✅ Go ahead fits because it means to proceed or begin. 📌 Ahead means forward. ❌ Go back means to return, so it does not fit."
  },
  125: {
    type: "concept", icon: "🔹", accent: "#2341c7", pauseTimer: true,
    title: "Go along with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,65,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to agree with or accept</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सहमत होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">agree with</li><li class="vc-chip">accept</li><li class="vc-chip">support</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">oppose</li><li class="vc-chip">reject</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I cannot <b>go along with</b> your suggestion. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Most members will <b>go along with</b> the chairman.</p></li><li><span class="vc-n">3</span><p class="vc-s">She decided to <b>go along with</b> the plan.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/42.png" alt="Illustration of the phrasal verb go along with: Around a table, several people raise their hands together with nodding heads in support of a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I cannot <mark class="vc-hl">go along with</mark> your suggestion.</p></div></div>
      </div></div>
    `
  },
  126: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo along with",
    options: ["Oppose", "Support", "Discuss", "Delay"],
    correct: "1",
    exptext: "✅ Go along with means to agree with or accept, so oppose is the opposite. 📌 You walk along with the same idea. ❌ Support is wrong because it does not reverse this meaning."
  },
  127: {
    questext: "Select the most appropriate option to fill in the blank.\nWe are happy to ______ your proposal.",
    options: ["go off with", "go back on", "go along with", "go in for"],
    correct: "3",
    exptext: "✅ Go along with fits because it means to agree with or accept. 📌 You walk along with the same idea. ❌ Go back on means to break a promise, so it does not fit."
  },
  128: {
    type: "concept", icon: "🔹", accent: "#23c7be", pauseTimer: true,
    title: "Go away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,190;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave a place</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चले जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">depart</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay</li><li class="vc-chip">return</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The guests will <b>go away</b> on Monday. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">This headache will not <b>go away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">He told the stray dog to <b>go away</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/43.png" alt="Illustration of the phrasal verb go away: A family with packed suitcases waves from a departing taxi, while the neighbours stand at their ga" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The guests will <mark class="vc-hl">go away</mark> on Monday.</p></div></div>
      </div></div>
    `
  },
  129: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo away",
    options: ["To remain", "To leave a place", "To examine", "To rise"],
    correct: "2",
    exptext: "✅ Go away means to leave a place. 📌 Away means to another place. ❌ The choice “To remain” describes a different action."
  },
  130: {
    questext: "Select the most appropriate option to fill in the blank.\nI wish these mosquitoes would ______.",
    options: ["go up", "go on", "go over", "go away"],
    correct: "4",
    exptext: "✅ Go away fits because it means to leave a place. 📌 Away means to another place. ❌ Go on means to continue, so it does not fit."
  },
  131: {
    type: "concept", icon: "🔹", accent: "#23c72e", pauseTimer: true,
    title: "Go back on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,46;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to break a promise or decision</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">वादे से पलट जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">break</li><li class="vc-chip">renege on</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep</li><li class="vc-chip">honour</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A leader should not <b>go back on</b> his word. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">They may <b>go back on</b> the agreement.</p></li><li><span class="vc-n">3</span><p class="vc-s">I never <b>go back on</b> my promise.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/44.png" alt="Illustration of the phrasal verb go back on: A man tears up a signed promise paper and turns away, while his friend stands shocked, still ho" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A leader should not <mark class="vc-hl">go back on</mark> his word.</p></div></div>
      </div></div>
    `
  },
  132: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo back on",
    options: ["Keep", "Break", "Recall", "Repeat"],
    correct: "1",
    exptext: "✅ Go back on means to break a promise or decision, so keep is the opposite. 📌 Going back means reversing your word. ❌ Break is wrong because it does not reverse this meaning."
  },
  133: {
    questext: "Select the most appropriate option to fill in the blank.\nOnce you agree, do not ______ your promise.",
    options: ["go in for", "go along with", "go back on", "go up to"],
    correct: "3",
    exptext: "✅ Go back on fits because it means to break a promise or decision. 📌 Going back means reversing your word. ❌ Go along with means to agree with, so it does not fit."
  },
  134: {
    type: "concept", icon: "🔹", accent: "#a8c723", pauseTimer: true,
    title: "Go by",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:168,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pass, as time does</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">समय बीतना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">pass</li><li class="vc-chip">elapse</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stand still</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Years <b>go by</b> very quickly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not let this chance <b>go by</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">As days <b>go by</b>, he grows stronger.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/45.png" alt="Illustration of the phrasal verb go by: A large wall clock and flying calendar pages surround an old man on a bench who watches a child grow" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Years <mark class="vc-hl">go by</mark> very quickly.</p></div></div>
      </div></div>
    `
  },
  135: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo by",
    options: ["To explode", "To pass, as time does", "To sink", "To attack"],
    correct: "2",
    exptext: "✅ Go by means to pass, as time does. 📌 Time goes by you like traffic. ❌ The choice “To explode” describes a different action."
  },
  136: {
    questext: "Select the most appropriate option to fill in the blank.\nShe became more confident as the months ______.",
    options: ["go for", "go off", "go down", "go by"],
    correct: "4",
    exptext: "✅ Go by fits because it means to pass, as time does. 📌 Time goes by you like traffic. ❌ Go off means to explode, so it does not fit."
  },
  137: {
    type: "concept", icon: "🔹", accent: "#c75723", pauseTimer: true,
    title: "Go down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,87,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to decrease or sink</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घटना, डूबना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fall</li><li class="vc-chip">decrease</li><li class="vc-chip">sink</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">go up</li><li class="vc-chip">rise</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Petrol prices may <b>go down</b> soon. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We watched the sun <b>go down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">The swelling will <b>go down</b> by tomorrow.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/46.png" alt="Illustration of the phrasal verb go down: An orange sun sinks into the sea while a small boat returns to shore and a couple watches quietly " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Petrol prices may <mark class="vc-hl">go down</mark> soon.</p></div></div>
      </div></div>
    `
  },
  138: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo down",
    options: ["Go up", "Fall", "Go on", "Go in"],
    correct: "1",
    exptext: "✅ Go down means to decrease or sink, so go up is the opposite. 📌 Down means lower. ❌ Fall is wrong because it does not reverse this meaning."
  },
  139: {
    questext: "Select the most appropriate option to fill in the blank.\nAfter the rains, vegetable rates usually ______.",
    options: ["go on", "go up", "go down", "go off"],
    correct: "3",
    exptext: "✅ Go down fits because it means to decrease or sink. 📌 Down means lower. ❌ Go up means to increase, so it does not fit."
  },
  140: {
    type: "concept", icon: "🔹", accent: "#c7237f", pauseTimer: true,
    title: "Go for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,127;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to choose something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चुनना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">choose</li><li class="vc-chip">select</li><li class="vc-chip">opt for</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">reject</li><li class="vc-chip">refuse</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I will <b>go for</b> the blue shirt. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Which course will you <b>go for</b>?</p></li><li><span class="vc-n">3</span><p class="vc-s">Most buyers <b>go for</b> cheaper models.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/47.png" alt="Illustration of the phrasal verb go for: A young woman in a clothing shop happily picks a blue dress from a rack of many colours, while the " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I will <mark class="vc-hl">go for</mark> the blue shirt.</p></div></div>
      </div></div>
    `
  },
  141: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo for",
    options: ["To refuse", "To choose something", "To explode", "To examine"],
    correct: "2",
    exptext: "✅ Go for means to choose something. 📌 You go towards what you choose. ❌ The choice “To refuse” describes a different action."
  },
  142: {
    questext: "Select the most appropriate option to fill in the blank.\nGiven a choice, I would ______ tea.",
    options: ["go over", "go off", "go by", "go for"],
    correct: "4",
    exptext: "✅ Go for fits because it means to choose something. 📌 You go towards what you choose. ❌ Go off means to explode, so it does not fit."
  },
  143: {
    type: "concept", icon: "🔹", accent: "#8023c7", pauseTimer: true,
    title: "Go off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:128,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to explode, ring or become bad</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">फटना, बजना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">explode</li><li class="vc-chip">ring</li><li class="vc-chip">sound</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The alarm will <b>go off</b> at six. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A firecracker may <b>go off</b> suddenly.</p></li><li><span class="vc-n">3</span><p class="vc-s">I heard the bomb <b>go off</b> far away.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/48.png" alt="Illustration of the phrasal verb go off: A red alarm clock jumps and rings loudly on a bedside table, while a sleepy young man sits up with " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The alarm will <mark class="vc-hl">go off</mark> at six.</p></div></div>
      </div></div>
    `
  },
  144: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo off",
    options: ["Stop", "Explode", "Ring again", "Grow louder"],
    correct: "1",
    exptext: "✅ Go off means to explode, ring or become bad, so stop is the opposite. 📌 Off like a trigger releasing. ❌ Explode is wrong because it does not reverse this meaning."
  },
  145: {
    questext: "Select the most appropriate option to fill in the blank.\nThe siren will ______ if anyone opens the door.",
    options: ["go over", "go on", "go off", "go by"],
    correct: "3",
    exptext: "✅ Go off fits because it means to explode, ring or become bad. 📌 Off like a trigger releasing. ❌ Go on means to continue, so it does not fit."
  },
  146: {
    type: "concept", icon: "🔹", accent: "#2356c7", pauseTimer: true,
    title: "Go on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,86,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to continue</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">जारी रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">continue</li><li class="vc-chip">carry on</li><li class="vc-chip">proceed</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li><li class="vc-chip">cease</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The show must <b>go on</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">How long will this strike <b>go on</b>?</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>go on</b> with your story.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/49.png" alt="Illustration of the phrasal verb go on: A singer keeps performing cheerfully on a stage during a power cut, lit by many small torches held u" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The show must <mark class="vc-hl">go on</mark>.</p></div></div>
      </div></div>
    `
  },
  147: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo on",
    options: ["To stop", "To continue", "To explode", "To leave"],
    correct: "2",
    exptext: "✅ Go on means to continue. 📌 On means it stays running. ❌ The choice “To stop” describes a different action."
  },
  148: {
    questext: "Select the most appropriate option to fill in the blank.\nThe meeting may ______ for another hour.",
    options: ["go by", "go off", "go out", "go on"],
    correct: "4",
    exptext: "✅ Go on fits because it means to continue. 📌 On means it stays running. ❌ Go off means to explode, so it does not fit."
  },
  149: {
    type: "concept", icon: "🔹", accent: "#23c7a9", pauseTimer: true,
    title: "Go over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,169;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to check or review carefully</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दोबारा जाँचना, दोहराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">review</li><li class="vc-chip">examine</li><li class="vc-chip">revise</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">skip</li><li class="vc-chip">ignore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>go over</b> your answers again. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The auditor will <b>go over</b> the accounts.</p></li><li><span class="vc-n">3</span><p class="vc-s">Let us <b>go over</b> the plan once more.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/50.png" alt="Illustration of the phrasal verb go over: A careful student holds a magnifying glass over an answer sheet, ticking each line with a red penc" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">go over</mark> your answers again.</p></div></div>
      </div></div>
    `
  },
  150: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo over",
    options: ["Skip", "Review", "Sign", "Copy"],
    correct: "1",
    exptext: "✅ Go over means to check or review carefully, so skip is the opposite. 📌 Your eyes go over every line. ❌ Review is wrong because it does not reverse this meaning."
  },
  151: {
    questext: "Select the most appropriate option to fill in the blank.\nBefore signing, you should ______ the contract.",
    options: ["go for", "go off", "go over", "go by"],
    correct: "3",
    exptext: "✅ Go over fits because it means to check or review carefully. 📌 Your eyes go over every line. ❌ Go off means to explode, so it does not fit."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "two interlocking golden puzzle pieces, an open vintage dictionary and a brass quill pen" },
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cut off\" at a glance, without reading anything: A small village sits alone, surrounded by swirling flood water, with a broken bridge and villagers waving from rooftops towards a distant rescue boat. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cut out\" at a glance, without reading anything: A girl carefully snips a bright flower picture out of a magazine page with scissors, leaving a neat empty shape, with glue and paper beside her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cut up\" at a glance, without reading anything: A cheerful cook chops colourful vegetables into many small cubes on a wooden board, with a large pot steaming behind him in a bright kitchen. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"deal in\" at a glance, without reading anything: A trader stands proudly inside his shop filled with sacks of red chillies and turmeric, weighing spices on a brass balance for a waiting customer. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"deal with\" at a glance, without reading anything: A calm officer at a counter listens patiently to an angry man waving a bill, while sorting a tall pile of complaint letters one by one. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"die away\" at a glance, without reading anything: A boy on a hilltop cups his ear while sound waves from a distant temple bell become smaller and fainter across a quiet evening valley. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"die down\" at a glance, without reading anything: A small campfire shrinks to glowing red embers under a night sky, while campers wrap themselves in blankets and a calm breeze replaces the earlier storm. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"die out\" at a glance, without reading anything: A lonely last bird sits on a bare branch in a dry landscape, with faded outlines of many vanished birds around it in the grey sky. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"drop by\" at a glance, without reading anything: A smiling man on a bicycle pauses at a friend's gate, waving casually, while the surprised friend steps out holding a watering can and waves back. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"drop in\" at a glance, without reading anything: A cheerful aunt carrying a bag of fruit appears unexpectedly at an open door, while a startled family looks up from the breakfast table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"drop off\" at a glance, without reading anything: An old man in an armchair dozes with his spectacles slipping down his nose and a newspaper falling from his hand on a quiet afternoon. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"drop out\" at a glance, without reading anything: A tired runner steps off the race track holding his side, while the other runners continue ahead towards a distant finishing line. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"egg on\" at a glance, without reading anything: A group of boys cheers and pushes forward a hesitant friend towards a tall wall, clapping and pointing upward while he looks nervously at it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"end in\" at a glance, without reading anything: Two football captains shake hands beneath a scoreboard showing equal numbers, while tired players sit on the grass and spectators get up to leave. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"end with\" at a glance, without reading anything: A school choir stands in a neat row singing on stage as the red curtain begins to close and the audience rises respectfully from their chairs. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/16.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"enter into\" at a glance, without reading anything: Two business leaders in suits smile and shake hands across a table as they sign matching documents, with colleagues applauding behind them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/17.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fall apart\" at a glance, without reading anything: An ancient diary crumbles in a pair of hands, its loose yellow pages and torn cover scattering across a wooden desk near an open window. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/18.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fall behind\" at a glance, without reading anything: A tired boy with a heavy bag trails far after his walking group on a mountain path, while the others move steadily ahead. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/19.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fall for\" at a glance, without reading anything: A man eagerly hands money to a grinning trickster who holds a shiny fake gold brick, while the paint peels off one corner of it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/20.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fall off\" at a glance, without reading anything: A worried cinema owner looks at rows of mostly empty seats and a chart whose bars grow shorter from left to right on the wall. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/21.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fall out\" at a glance, without reading anything: Two old friends stand back to back with folded arms and angry faces, a torn photograph of them together lying on the floor between them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/22.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fall through\" at a glance, without reading anything: A large paper plan for a holiday drops through a gaping hole in a table, while a disappointed family with packed suitcases watches it vanish. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/23.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fade away\" at a glance, without reading anything: A bright rainbow over green hills grows pale and partly invisible at one end, while a child points at it with a slightly sad face. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/24.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fight off\" at a glance, without reading anything: A brave woman swings her umbrella firmly at a snatcher, who stumbles backwards and lets go of her handbag on a city pavement. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/25.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fight back\" at a glance, without reading anything: A boxer who was knocked to one knee rises with a fierce look and raised gloves, while the crowd stands and cheers him loudly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/26.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"figure out\" at a glance, without reading anything: A boy smiles brightly as he places the final piece into a difficult puzzle, with a glowing bulb above his head and crumpled rough sheets around. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/27.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get away with\" at a glance, without reading anything: A sly boy tiptoes off licking jam from his fingers, while his mother looks the other way and the blame falls on a sleepy cat. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/28.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get across\" at a glance, without reading anything: A teacher draws a simple picture on a board as confused faces of her students change into bright smiles of understanding, with small bulbs above them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/29.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get ahead\" at a glance, without reading anything: A determined young woman climbs a tall ladder of books towards a shining star, having passed several others who are resting on lower steps. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/30.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get along\" at a glance, without reading anything: Two children from neighbouring houses share a swing and laugh together, while their parents chat happily over the low garden wall between them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/31.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get away\" at a glance, without reading anything: A slippery fish leaps out of a fisherman's hands back into the river, splashing water while the surprised man tries in vain to catch it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/32.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get back\" at a glance, without reading anything: A traveller with a suitcase walks happily up the path to his home, while his family runs out of the door to welcome him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/33.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get down\" at a glance, without reading anything: A young man sits with drooping shoulders under a small grey cloud that rains only on him, holding an examination result in his limp hand. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/34.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get in\" at a glance, without reading anything: A family hurries through an open car door to escape the first heavy raindrops, the father holding the door while dark clouds gather above. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/35.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get through\" at a glance, without reading anything: A happy student holds up a pass certificate as he steps out of a long dark tunnel built from tall piles of study papers. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/36.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"give away\" at a glance, without reading anything: A kind woman hands folded warm clothes from a large box to smiling children standing in a line outside her house on a winter morning. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/37.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"give out\" at a glance, without reading anything: A volunteer walks along rows of seated people, handing a food packet to each one from a large basket carried by another helper. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/38.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"give in\" at a glance, without reading anything: A tired father sighs and hands a toy to his crying child in a shop, raising his other palm as a sign of surrender. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/39.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"give up\" at a glance, without reading anything: A determined man throws a packet of cigarettes into a dustbin with a firm smile, while his little daughter claps beside him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/40.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go after\" at a glance, without reading anything: A constable runs swiftly along a narrow lane chasing a man who clutches a stolen bag and glances back in fear. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/41.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go ahead\" at a glance, without reading anything: A smiling officer waves a green flag as a road project begins, and workers with shovels step forward past a lifted barrier. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/42.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go along with\" at a glance, without reading anything: Around a table, several people raise their hands together with nodding heads in support of a speaker, who smiles beside a simple chart. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/43.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go away\" at a glance, without reading anything: A family with packed suitcases waves from a departing taxi, while the neighbours stand at their gate waving goodbye on a sunny morning. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/44.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go back on\" at a glance, without reading anything: A man tears up a signed promise paper and turns away, while his friend stands shocked, still holding out a hand for a handshake. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/45.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go by\" at a glance, without reading anything: A large wall clock and flying calendar pages surround an old man on a bench who watches a child grow taller in three faded poses. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/46.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go down\" at a glance, without reading anything: An orange sun sinks into the sea while a small boat returns to shore and a couple watches quietly from the sandy beach. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/47.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go for\" at a glance, without reading anything: A young woman in a clothing shop happily picks a blue dress from a rack of many colours, while the shopkeeper holds up a bag. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/48.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go off\" at a glance, without reading anything: A red alarm clock jumps and rings loudly on a bedside table, while a sleepy young man sits up with messy hair and startled eyes. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/49.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go on\" at a glance, without reading anything: A singer keeps performing cheerfully on a stage during a power cut, lit by many small torches held up by the audience. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_2/50.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go over\" at a glance, without reading anything: A careful student holds a magnifying glass over an answer sheet, ticking each line with a red pencil while a clock shows time remaining. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - No corrections to the book's content.
*/
