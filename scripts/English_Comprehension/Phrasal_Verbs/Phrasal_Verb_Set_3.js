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

/* Field: English · Subject: Phrasal_Verbs · Chapter: Phrasal_Verb_Set_3 · 50 concept pages (+ overview) · 100 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔗", accent: "#6366f1", pauseTimer: true,
    title: "Phrasal Verbs Class — From Go Through to Long For",
    thumb: {
      image: "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "MASTER",
      line2: "PHRASAL VERBS",
      line3: "GO TO LONG",
      badge: "50 VERBS",
      ribbon: "MEANING • USAGE • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "50 Phrasal Verbs: Go, Hand, Hold, Keep, Let and Live | SSC CGL",
      altTitles: ["Keep, Hold and Hand Phrasal Verbs", "Go Through to Long For Phrasal Verbs"],
      description: "Learn 50 phrasal verbs the easy way, from Go Through to Long For. Every phrasal verb comes with its meaning, Hindi meaning, three example sentences and a picture clue, followed by two exam-style questions.\n\n📌 IN THIS CLASS\n✅ Meaning and Hindi meaning\n✅ Separable and inseparable use\n✅ Two exam questions for every phrasal verb\n\n👍 Like, share, subscribe.\n\n#SSCCGL #PhrasalVerbs #English",
      tags: ["phrasal verbs", "phrasal verbs for ssc cgl", "phrasal verbs in hindi", "english grammar", "ssc english", "ssc cgl english", "phrasal verbs quiz", "important phrasal verbs", "english vocabulary", "bank exam english", "railway exam english", "defence exam english", "phrasal verbs with examples", "keep phrasal verbs", "hold phrasal verbs", "hand phrasal verbs", "live phrasal verbs", "spoken english", "competitive english", "fill in the blanks", "english for beginners", "hindi meaning", "SSC CGL", "UPSC", "Banking", "Railways", "PV Go through to Long"],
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
        <li><b>Phrasal verbs 1 to 5</b><br>Go through, Go under, Go up, Go with, Grow apart. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 6 to 10</b><br>Grow into, Grow out of, Hand down, Hand over, Hand around. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 11 to 15</b><br>Hand back, Hand on, Hand out, Head for, Head off. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 16 to 20</b><br>Hold back, Hold on, Hold out, Hold up, Jump at. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 21 to 25</b><br>Jump in, Jump on, Keep away, Keep back, Keep down. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 26 to 30</b><br>Keep in, Keep off, Keep on, Keep out, Keep out of. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 31 to 35</b><br>Keep to, Keep up, Knock down, Knock out, Knock off. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 36 to 40</b><br>Know of, Known as, Known for, Lay down, Lay aside. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 41 to 45</b><br>Lay off, Lay out, Let down, Let off, Let out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 46 to 50</b><br>Live for, Live off, Live up to, Live with, Long for. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> fill-in-the-blank, sentence improvement and meaning questions often test phrasal verbs, so each one you learn well can win you a mark.</div>
    `
  },
  2: {
    type: "concept", icon: "🔹", accent: "#2353c7", pauseTimer: true,
    title: "Go through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to experience something difficult or examine carefully</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">झेलना, ध्यान से जाँचना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">undergo</li><li class="vc-chip">experience</li><li class="vc-chip">suffer</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Many families <b>go through</b> hard times during floods. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She had to <b>go through</b> a painful operation.</p></li><li><span class="vc-n">3</span><p class="vc-s">I will <b>go through</b> your report tonight.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/1.png" alt="Illustration of the phrasal verb go through: A tired man walks through heavy rain and strong wind along a muddy road, holding his bag tightl" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Many families <mark class="vc-hl">go through</mark> hard times during floods.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo through",
    options: ["To rise in price", "To experience something difficult or examine carefully", "To become bankrupt", "To match well"],
    correct: "2",
    exptext: "✅ Go through means to experience something difficult or examine carefully. 📌 Through means passing from one end to the other. ❌ The choice “To rise in price” describes a different action."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nNo child should have to ______ such suffering.",
    options: ["go with", "go under", "go up", "go through"],
    correct: "4",
    exptext: "✅ Go through fits because it means to experience something difficult or examine carefully. 📌 Through means passing from one end to the other. ❌ Go under means to sink or fail, so it does not fit."
  },
  5: {
    type: "concept", icon: "🔹", accent: "#23c7ac", pauseTimer: true,
    title: "Go under",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to fail financially or sink</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दिवालिया होना, डूबना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fail</li><li class="vc-chip">collapse</li><li class="vc-chip">go bankrupt</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">prosper</li><li class="vc-chip">flourish</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Many small shops may <b>go under</b> this year. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The damaged boat began to <b>go under</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Without a loan, the firm will <b>go under</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/2.png" alt="Illustration of the phrasal verb go under: A wooden shop sinks slowly into blue water like a ship, while its worried owner stands on the roo" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Many small shops may <mark class="vc-hl">go under</mark> this year.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo under",
    options: ["Prosper", "Fail", "Shrink", "Delay"],
    correct: "1",
    exptext: "✅ Go under means to fail financially or sink, so prosper is the opposite. 📌 Under means sinking below. ❌ Fail is wrong because it does not reverse this meaning."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\nThe company may ______ if sales do not improve.",
    options: ["go over", "go through", "go under", "go with"],
    correct: "3",
    exptext: "✅ Go under fits because it means to fail financially or sink. 📌 Under means sinking below. ❌ Go through means to experience, so it does not fit."
  },
  8: {
    type: "concept", icon: "🔹", accent: "#2ac723", pauseTimer: true,
    title: "Go up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to increase or rise</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बढ़ना, चढ़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">rise</li><li class="vc-chip">increase</li><li class="vc-chip">climb</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">come down</li><li class="vc-chip">fall</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Bus fares may <b>go up</b> next month. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The balloon started to <b>go up</b> slowly.</p></li><li><span class="vc-n">3</span><p class="vc-s">Prices <b>go up</b> when supply is short.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/3.png" alt="Illustration of the phrasal verb go up: A shopper stares in surprise as a vegetable price board shows a steep rising arrow and the seller ad" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Bus fares may <mark class="vc-hl">go up</mark> next month.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo up",
    options: ["To decrease", "To increase or rise", "To sink", "To examine"],
    correct: "2",
    exptext: "✅ Go up means to increase or rise. 📌 Up means higher. ❌ The choice “To decrease” describes a different action."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nSchool fees are likely to ______ again this year.",
    options: ["go with", "go under", "go off", "go up"],
    correct: "4",
    exptext: "✅ Go up fits because it means to increase or rise. 📌 Up means higher. ❌ Go under means to sink or fail, so it does not fit."
  },
  11: {
    type: "concept", icon: "🔹", accent: "#bac723", pauseTimer: true,
    title: "Go with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to match or suit something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मेल खाना, जँचना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">match</li><li class="vc-chip">suit</li><li class="vc-chip">complement</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">clash with</li><li class="vc-chip">jar with</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">This scarf will <b>go with</b> your blue dress. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Rice does <b>go with</b> almost any curry.</p></li><li><span class="vc-n">3</span><p class="vc-s">Those curtains do not <b>go with</b> the walls.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/4.png" alt="Illustration of the phrasal verb go with: A smiling woman holds a yellow scarf against a matching yellow dress before a long mirror, nodding" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">This scarf will <mark class="vc-hl">go with</mark> your blue dress.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGo with",
    options: ["Clash with", "Match", "Cover", "Follow"],
    correct: "1",
    exptext: "✅ Go with means to match or suit something, so clash with is the opposite. 📌 One thing goes along with another. ❌ Match is wrong because it does not reverse this meaning."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nBlack shoes will ______ your grey suit.",
    options: ["go up", "go under", "go with", "go through"],
    correct: "3",
    exptext: "✅ Go with fits because it means to match or suit something. 📌 One thing goes along with another. ❌ Go under means to sink or fail, so it does not fit."
  },
  14: {
    type: "concept", icon: "🔹", accent: "#c74523", pauseTimer: true,
    title: "Grow apart",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to slowly become less close</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">धीरे-धीरे दूर हो जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">drift apart</li><li class="vc-chip">become distant</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">grow close</li><li class="vc-chip">bond</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">School friends often <b>grow apart</b> after moving away. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The cousins began to <b>grow apart</b> over time.</p></li><li><span class="vc-n">3</span><p class="vc-s">Busy lives made the two <b>grow apart</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/5.png" alt="Illustration of the phrasal verb grow apart: Two young plants growing from one pot bend steadily away from each other, their leaves pointing" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">School friends often <mark class="vc-hl">grow apart</mark> after moving away.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGrow apart",
    options: ["To become an adult", "To slowly become less close", "To become closer", "To become liked"],
    correct: "2",
    exptext: "✅ Grow apart means to slowly become less close. 📌 Apart means away from each other. ❌ The choice “To become an adult” describes a different action."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nIf they never talk, they will slowly ______.",
    options: ["grow on", "grow into", "grow up", "grow apart"],
    correct: "4",
    exptext: "✅ Grow apart fits because it means to slowly become less close. 📌 Apart means away from each other. ❌ Grow into means to develop into, so it does not fit."
  },
  17: {
    type: "concept", icon: "🔹", accent: "#c72391", pauseTimer: true,
    title: "Grow into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to develop into something or fit with age</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बड़ा होकर बनना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">develop into</li><li class="vc-chip">become</li><li class="vc-chip">mature into</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The shy girl will <b>grow into</b> a confident leader. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A small sapling can <b>grow into</b> a huge tree.</p></li><li><span class="vc-n">3</span><p class="vc-s">He will soon <b>grow into</b> his brother's old coat.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/6.png" alt="Illustration of the phrasal verb grow into: A row of three pictures shows a tiny sapling, a young plant and a huge shady tree with children " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The shy girl will <mark class="vc-hl">grow into</mark> a confident leader.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGrow into",
    options: ["To develop into something or fit with age", "To become too big for", "To drift away", "To be raised on"],
    correct: "1",
    exptext: "✅ Grow into means to develop into something or fit with age. 📌 Into shows the new form. ❌ The choice “To become too big for” describes a different action."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nThis small business may ______ a large company.",
    options: ["grow apart from", "grow out of", "grow into", "grow up on"],
    correct: "3",
    exptext: "✅ Grow into fits because it means to develop into something or fit with age. 📌 Into shows the new form. ❌ Grow out of means to become too big for, so it does not fit."
  },
  20: {
    type: "concept", icon: "🔹", accent: "#6e23c7", pauseTimer: true,
    title: "Grow out of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become too big or old for something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छोटा पड़ जाना, आदत छूट जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">outgrow</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">grow into</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Children quickly <b>grow out of</b> their clothes. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He will <b>grow out of</b> this habit of sulking.</p></li><li><span class="vc-n">3</span><p class="vc-s">She has <b>grown out of</b> cartoon shows.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/7.png" alt="Illustration of the phrasal verb grow out of: A boy tries to squeeze into a tiny shirt whose sleeves end near his elbows and buttons pull ti" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Children quickly <mark class="vc-hl">grow out of</mark> their clothes.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGrow out of",
    options: ["To develop into", "To become too big or old for something", "To be raised with", "To start a habit"],
    correct: "2",
    exptext: "✅ Grow out of means to become too big or old for something. 📌 Out of means leaving it behind. ❌ The choice “To develop into” describes a different action."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nMost children ______ their fear of the dark.",
    options: ["grow on to", "grow into", "grow up with", "grow out of"],
    correct: "4",
    exptext: "✅ Grow out of fits because it means to become too big or old for something. 📌 Out of means leaving it behind. ❌ Grow into means to develop into, so it does not fit."
  },
  23: {
    type: "concept", icon: "🔹", accent: "#2368c7", pauseTimer: true,
    title: "Hand down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pass something to the next generation</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अगली पीढ़ी को सौंपना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">pass down</li><li class="vc-chip">bequeath</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Grandmothers <b>hand down</b> recipes to their daughters. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">This ring was <b>handed down</b> for generations.</p></li><li><span class="vc-n">3</span><p class="vc-s">They <b>hand</b> the craft <b>down</b> from father to son.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/8.png" alt="Illustration of the phrasal verb hand down: An old woman places a gold bangle into her granddaughter's open palms, with framed portraits of " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Grandmothers <mark class="vc-hl">hand down</mark> recipes to their daughters.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHand down",
    options: ["To pass something to the next generation", "To give up control", "To distribute", "To return"],
    correct: "1",
    exptext: "✅ Hand down means to pass something to the next generation. 📌 Down the family line. ❌ The choice “To give up control” describes a different action."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nWise elders ______ old stories to children.",
    options: ["hand out", "hand over", "hand down", "hand back"],
    correct: "3",
    exptext: "✅ Hand down fits because it means to pass something to the next generation. 📌 Down the family line. ❌ Hand over means to give control to someone, so it does not fit."
  },
  26: {
    type: "concept", icon: "🔹", accent: "#23c797", pauseTimer: true,
    title: "Hand over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to give control or possession to someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सौंपना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">surrender</li><li class="vc-chip">transfer</li><li class="vc-chip">deliver</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">retain</li><li class="vc-chip">keep</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The thief had to <b>hand over</b> the stolen purse. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She will <b>hand</b> the keys <b>over</b> tomorrow.</p></li><li><span class="vc-n">3</span><p class="vc-s">The minister refused to <b>hand over</b> charge.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/9.png" alt="Illustration of the phrasal verb hand over: A retiring manager passes a large ring of keys and a thick file to a younger woman across a neat" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The thief had to <mark class="vc-hl">hand over</mark> the stolen purse.</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHand over",
    options: ["To pass something to heirs", "To give control or possession to someone", "To distribute to many people", "To take back a gift"],
    correct: "2",
    exptext: "✅ Hand over means to give control or possession to someone. 📌 Over to another person. ❌ The choice “To pass something to heirs” describes a different action."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nPlease ______ your identity card to the guard.",
    options: ["hand back", "hand down", "hand out", "hand over"],
    correct: "4",
    exptext: "✅ Hand over fits because it means to give control or possession to someone. 📌 Over to another person. ❌ Hand down means to pass to the next generation, so it does not fit."
  },
  29: {
    type: "concept", icon: "🔹", accent: "#3fc723", pauseTimer: true,
    title: "Hand around",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pass something to each person in a group</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सबको बारी-बारी से देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">pass round</li><li class="vc-chip">circulate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">collect</li><li class="vc-chip">gather</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>hand around</b> the plate of sweets. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The teacher asked us to <b>hand</b> the photographs <b>around</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">He will <b>hand around</b> the attendance sheet.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/10.png" alt="Illustration of the phrasal verb hand around: A smiling girl carries a tray of sweets around a circle of seated guests, each one taking a pi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">hand around</mark> the plate of sweets.</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nHand around",
    options: ["Collect", "Pass round", "Hide away", "Lock up"],
    correct: "1",
    exptext: "✅ Hand around means to pass something to each person in a group, so collect is the opposite. 📌 Around the whole circle. ❌ Pass round is wrong because it does not reverse this meaning."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nThe host began to ______ snacks to the guests.",
    options: ["hand back", "hand down", "hand around", "hand in"],
    correct: "3",
    exptext: "✅ Hand around fits because it means to pass something to each person in a group. 📌 Around the whole circle. ❌ Hand down means to pass to the next generation, so it does not fit."
  },
  32: {
    type: "concept", icon: "🔹", accent: "#c7c023", pauseTimer: true,
    title: "Hand back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to return something to its owner</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लौटाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">return</li><li class="vc-chip">give back</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep</li><li class="vc-chip">retain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The examiner will <b>hand back</b> the marked papers. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>hand</b> my pen <b>back</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">The police <b>handed back</b> the lost wallet.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/11.png" alt="Illustration of the phrasal verb hand back: A constable returns a brown wallet to a relieved old man at a police station counter, who clasps" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The examiner will <mark class="vc-hl">hand back</mark> the marked papers.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHand back",
    options: ["To distribute", "To return something to its owner", "To pass to heirs", "To pass forward"],
    correct: "2",
    exptext: "✅ Hand back means to return something to its owner. 📌 Back to the owner. ❌ The choice “To distribute” describes a different action."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nYou must ______ the library card when you leave.",
    options: ["hand on", "hand out", "hand down", "hand back"],
    correct: "4",
    exptext: "✅ Hand back fits because it means to return something to its owner. 📌 Back to the owner. ❌ Hand out means to distribute, so it does not fit."
  },
  35: {
    type: "concept", icon: "🔹", accent: "#c73023", pauseTimer: true,
    title: "Hand on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pass something to another person</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आगे बढ़ा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">pass on</li><li class="vc-chip">transfer</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hold on to</li><li class="vc-chip">keep</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Read the notice and <b>hand</b> it <b>on</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Experts <b>hand on</b> their skills to learners.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>hand on</b> this message to the others.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/12.png" alt="Illustration of the phrasal verb hand on: Runners in a relay race stretch out as one passes a bright baton firmly into the waiting hand of t" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Read the notice and <mark class="vc-hl">hand</mark> it <mark class="vc-hl">on</mark>.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nHand on",
    options: ["Hold on to", "Pass on", "Put away", "Tear up"],
    correct: "1",
    exptext: "✅ Hand on means to pass something to another person, so hold on to is the opposite. 📌 On means further along. ❌ Pass on is wrong because it does not reverse this meaning."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nAfter reading the circular, ______ it to the next person.",
    options: ["hand back", "hand in", "hand on", "hand out"],
    correct: "3",
    exptext: "✅ Hand on fits because it means to pass something to another person. 📌 On means further along. ❌ Hand in means to return to the sender, so it does not fit."
  },
  38: {
    type: "concept", icon: "🔹", accent: "#c723a6", pauseTimer: true,
    title: "Hand out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to distribute things to many people</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाँटना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">distribute</li><li class="vc-chip">give out</li><li class="vc-chip">dispense</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">collect</li><li class="vc-chip">gather</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Volunteers will <b>hand out</b> blankets tonight. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The teacher began to <b>hand</b> the sheets <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">They <b>hand out</b> free water during the fair.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/13.png" alt="Illustration of the phrasal verb hand out: A volunteer on a cold night gives folded blankets one by one to people waiting in a line beside a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Volunteers will <mark class="vc-hl">hand out</mark> blankets tonight.</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHand out",
    options: ["To surrender", "To distribute things to many people", "To pass to heirs", "To return"],
    correct: "2",
    exptext: "✅ Hand out means to distribute things to many people. 📌 Out to many hands. ❌ The choice “To surrender” describes a different action."
  },
  40: {
    questext: "Select the most appropriate option to fill in the blank.\nThe staff will ______ question papers at ten.",
    options: ["hand back", "hand over", "hand down", "hand out"],
    correct: "4",
    exptext: "✅ Hand out fits because it means to distribute things to many people. 📌 Out to many hands. ❌ Hand over means to give up control of, so it does not fit."
  },
  41: {
    type: "concept", icon: "🔹", accent: "#5923c7", pauseTimer: true,
    title: "Head for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to move towards a place or result</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">की ओर जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">make for</li><li class="vc-chip">go towards</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">After work, we <b>head for</b> the bus stand. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The ship will <b>head for</b> the nearest port.</p></li><li><span class="vc-n">3</span><p class="vc-s">You <b>head for</b> trouble if you ignore rules.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/14.png" alt="Illustration of the phrasal verb head for: A family with bags walks briskly along a road towards a railway station, following a large arrow " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">After work, we <mark class="vc-hl">head for</mark> the bus stand.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHead for",
    options: ["To move towards a place or result", "To block someone", "To lead a team", "To leave a place"],
    correct: "1",
    exptext: "✅ Head for means to move towards a place or result. 📌 For shows the destination. ❌ The choice “To block someone” describes a different action."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nWhen the clouds gathered, the farmers began to ______ home.",
    options: ["head up", "head off", "head for", "head out of"],
    correct: "3",
    exptext: "✅ Head for fits because it means to move towards a place or result. 📌 For shows the destination. ❌ Head off means to stop something in advance, so it does not fit."
  },
  44: {
    type: "concept", icon: "🔹", accent: "#237dc7", pauseTimer: true,
    title: "Head off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to prevent something or block someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पहले ही रोक देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">prevent</li><li class="vc-chip">forestall</li><li class="vc-chip">intercept</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">cause</li><li class="vc-chip">provoke</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Quick talks helped to <b>head off</b> a strike. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The guard ran to <b>head</b> the intruder <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">We must act now to <b>head off</b> a crisis.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/15.png" alt="Illustration of the phrasal verb head off: A shepherd runs ahead of a straying goat and spreads his arms wide to block the path before it re" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Quick talks helped to <mark class="vc-hl">head off</mark> a strike.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHead off",
    options: ["To move towards", "To prevent something or block someone", "To lead a group", "To enter"],
    correct: "2",
    exptext: "✅ Head off means to prevent something or block someone. 📌 Get ahead and turn it off course. ❌ The choice “To move towards” describes a different action."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nThe manager raised wages to ______ a protest.",
    options: ["head into", "head for", "head up", "head off"],
    correct: "4",
    exptext: "✅ Head off fits because it means to prevent something or block someone. 📌 Get ahead and turn it off course. ❌ Head for means to move towards, so it does not fit."
  },
  47: {
    type: "concept", icon: "🔹", accent: "#23c782", pauseTimer: true,
    title: "Hold back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,130;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop or control something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">रोकना, दबाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">restrain</li><li class="vc-chip">check</li><li class="vc-chip">suppress</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">release</li><li class="vc-chip">let out</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She could not <b>hold back</b> her tears. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Police tried to <b>hold</b> the crowd <b>back</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Fear should not <b>hold</b> you <b>back</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/16.png" alt="Illustration of the phrasal verb hold back: A constable spreads both arms firmly to stop an eager crowd from pushing past a rope near a fest" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She could not <mark class="vc-hl">hold back</mark> her tears.</p></div></div>
      </div></div>
    `
  },
  48: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nHold back",
    options: ["Release", "Restrain", "Show", "Delay"],
    correct: "1",
    exptext: "✅ Hold back means to stop or control something, so release is the opposite. 📌 Back means not letting it forward. ❌ Restrain is wrong because it does not reverse this meaning."
  },
  49: {
    questext: "Select the most appropriate option to fill in the blank.\nHe could hardly ______ his laughter.",
    options: ["hold up", "hold on", "hold back", "hold out"],
    correct: "3",
    exptext: "✅ Hold back fits because it means to stop or control something. 📌 Back means not letting it forward. ❌ Hold on means to wait, so it does not fit."
  },
  50: {
    type: "concept", icon: "🔹", accent: "#54c723", pauseTimer: true,
    title: "Hold on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:84,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to wait for a short time</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">रुकना, इंतज़ार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">wait</li><li class="vc-chip">hang on</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">hang up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>hold on</b> while I find the file. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Can you <b>hold on</b> for two minutes?</p></li><li><span class="vc-n">3</span><p class="vc-s"><b>Hold on</b>, I am almost ready.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/17.png" alt="Illustration of the phrasal verb hold on: A woman at a desk holds a telephone and raises her palm politely, while quickly searching through " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">hold on</mark> while I find the file.</p></div></div>
      </div></div>
    `
  },
  51: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHold on",
    options: ["To delay a train", "To wait for a short time", "To restrain", "To keep inside"],
    correct: "2",
    exptext: "✅ Hold on means to wait for a short time. 📌 Stay on the line. ❌ The choice “To delay a train” describes a different action."
  },
  52: {
    questext: "Select the most appropriate option to fill in the blank.\nThe caller was asked to ______ for a moment.",
    options: ["hold in", "hold up", "hold back", "hold on"],
    correct: "4",
    exptext: "✅ Hold on fits because it means to wait for a short time. 📌 Stay on the line. ❌ Hold up means to delay, so it does not fit."
  },
  53: {
    type: "concept", icon: "🔹", accent: "#c7ab23", pauseTimer: true,
    title: "Hold out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,171,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to resist or last in a hard situation</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">डटे रहना, टिकना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">resist</li><li class="vc-chip">endure</li><li class="vc-chip">last</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give in</li><li class="vc-chip">surrender</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The soldiers could <b>hold out</b> for a week. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Our food will not <b>hold out</b> much longer.</p></li><li><span class="vc-n">3</span><p class="vc-s">Workers decided to <b>hold out</b> for better pay.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/18.png" alt="Illustration of the phrasal verb hold out: A few determined soldiers stand guard on the walls of an old fort, their supplies running low but" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The soldiers could <mark class="vc-hl">hold out</mark> for a week.</p></div></div>
      </div></div>
    `
  },
  54: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nHold out",
    options: ["Give in", "Endure", "Attack", "Recover"],
    correct: "1",
    exptext: "✅ Hold out means to resist or last in a hard situation, so give in is the opposite. 📌 Stay out until the end. ❌ Endure is wrong because it does not reverse this meaning."
  },
  55: {
    questext: "Select the most appropriate option to fill in the blank.\nThe villagers cannot ______ without water.",
    options: ["hold back", "hold up", "hold out", "hold on to"],
    correct: "3",
    exptext: "✅ Hold out fits because it means to resist or last in a hard situation. 📌 Stay out until the end. ❌ Hold up means to delay, so it does not fit."
  },
  56: {
    type: "concept", icon: "🔹", accent: "#c7232b", pauseTimer: true,
    title: "Hold up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,43;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to delay or block</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">देर कराना, रोकना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">delay</li><li class="vc-chip">obstruct</li><li class="vc-chip">detain</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hasten</li><li class="vc-chip">speed up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Heavy traffic may <b>hold up</b> the ambulance. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A strike can <b>hold</b> the work <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Rain <b>held up</b> the match for an hour.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/19.png" alt="Illustration of the phrasal verb hold up: A long line of cars stands stuck behind a fallen tree across the road, while a driver checks his w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Heavy traffic may <mark class="vc-hl">hold up</mark> the ambulance.</p></div></div>
      </div></div>
    `
  },
  57: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nHold up",
    options: ["To wait on a call", "To delay or block", "To resist", "To keep inside"],
    correct: "2",
    exptext: "✅ Hold up means to delay or block. 📌 Held in place, so late. ❌ The choice “To wait on a call” describes a different action."
  },
  58: {
    questext: "Select the most appropriate option to fill in the blank.\nMissing papers could ______ your application.",
    options: ["hold in", "hold on", "hold out", "hold up"],
    correct: "4",
    exptext: "✅ Hold up fits because it means to delay or block. 📌 Held in place, so late. ❌ Hold on means to resist, so it does not fit."
  },
  59: {
    type: "concept", icon: "🔹", accent: "#c723bb", pauseTimer: true,
    title: "Jump at",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,187;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to accept an offer eagerly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">झट से स्वीकार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">seize</li><li class="vc-chip">grab</li><li class="vc-chip">accept eagerly</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">turn down</li><li class="vc-chip">refuse</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She will <b>jump at</b> the chance to study abroad. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Anyone would <b>jump at</b> such a fine offer.</p></li><li><span class="vc-n">3</span><p class="vc-s">He did not <b>jump at</b> the first job.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/20.png" alt="Illustration of the phrasal verb jump at: An excited young man leaps high with both hands reaching for a glowing envelope marked with a job " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She will <mark class="vc-hl">jump at</mark> the chance to study abroad.</p></div></div>
      </div></div>
    `
  },
  60: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nJump at",
    options: ["Turn down", "Seize", "Notice", "Discuss"],
    correct: "1",
    exptext: "✅ Jump at means to accept an offer eagerly, so turn down is the opposite. 📌 You leap towards the offer. ❌ Seize is wrong because it does not reverse this meaning."
  },
  61: {
    questext: "Select the most appropriate option to fill in the blank.\nGiven a free trip, who would not ______ it?",
    options: ["jump on", "jump in", "jump at", "jump off"],
    correct: "3",
    exptext: "✅ Jump at fits because it means to accept an offer eagerly. 📌 You leap towards the offer. ❌ Jump in means to criticise sharply, so it does not fit."
  },
  62: {
    type: "concept", icon: "🔹", accent: "#4423c7", pauseTimer: true,
    title: "Jump in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:68,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to interrupt or join suddenly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बीच में बोल पड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">interrupt</li><li class="vc-chip">butt in</li><li class="vc-chip">cut in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>jump in</b> while others are speaking. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He likes to <b>jump in</b> with his own opinion.</p></li><li><span class="vc-n">3</span><p class="vc-s">She had to <b>jump in</b> to settle the quarrel.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/21.png" alt="Illustration of the phrasal verb jump in: Two people are talking calmly when a third leans in suddenly between them with a raised finger and" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">jump in</mark> while others are speaking.</p></div></div>
      </div></div>
    `
  },
  63: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nJump in",
    options: ["To accept eagerly", "To interrupt or join suddenly", "To leap down", "To stand quickly"],
    correct: "2",
    exptext: "✅ Jump in means to interrupt or join suddenly. 📌 In means into the talk. ❌ The choice “To accept eagerly” describes a different action."
  },
  64: {
    questext: "Select the most appropriate option to fill in the blank.\nLet me finish before you ______.",
    options: ["jump up", "jump at", "jump off", "jump in"],
    correct: "4",
    exptext: "✅ Jump in fits because it means to interrupt or join suddenly. 📌 In means into the talk. ❌ Jump at means to accept eagerly, so it does not fit."
  },
  65: {
    type: "concept", icon: "🔹", accent: "#2392c7", pauseTimer: true,
    title: "Jump on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,146,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to criticise someone quickly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">तुरंत आलोचना करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">criticise</li><li class="vc-chip">attack</li><li class="vc-chip">rebuke</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">praise</li><li class="vc-chip">applaud</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Critics <b>jump on</b> every small mistake. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not <b>jump on</b> him for one error.</p></li><li><span class="vc-n">3</span><p class="vc-s">The manager would <b>jump on</b> latecomers.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/22.png" alt="Illustration of the phrasal verb jump on: A stern man points sharply at a nervous clerk over one tiny spilled drop of ink, his face red and " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Critics <mark class="vc-hl">jump on</mark> every small mistake.</p></div></div>
      </div></div>
    `
  },
  66: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nJump on",
    options: ["Praise", "Criticise", "Ignore", "Question"],
    correct: "1",
    exptext: "✅ Jump on means to criticise someone quickly, so praise is the opposite. 📌 He pounces on the mistake. ❌ Criticise is wrong because it does not reverse this meaning."
  },
  67: {
    questext: "Select the most appropriate option to fill in the blank.\nThe press is quick to ______ any careless remark.",
    options: ["jump at", "jump in", "jump on", "jump off"],
    correct: "3",
    exptext: "✅ Jump on fits because it means to criticise someone quickly. 📌 He pounces on the mistake. ❌ Jump in means to interrupt, so it does not fit."
  },
  68: {
    type: "concept", icon: "🔹", accent: "#23c76d", pauseTimer: true,
    title: "Keep away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,109;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stay at a distance</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दूर रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">stay away</li><li class="vc-chip">avoid</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">approach</li><li class="vc-chip">come near</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Children should <b>keep away</b> from the fire. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s"><b>Keep away</b> from that broken wall.</p></li><li><span class="vc-n">3</span><p class="vc-s">His advice helped me <b>keep away</b> from trouble.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/23.png" alt="Illustration of the phrasal verb keep away: A mother gently pulls her small child back from a blazing stove, holding up her other palm as a " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Children should <mark class="vc-hl">keep away</mark> from the fire.</p></div></div>
      </div></div>
    `
  },
  69: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKeep away",
    options: ["To continue", "To stay at a distance", "To maintain", "To stay inside"],
    correct: "2",
    exptext: "✅ Keep away means to stay at a distance. 📌 Away means far from it. ❌ The choice “To continue” describes a different action."
  },
  70: {
    questext: "Select the most appropriate option to fill in the blank.\nSensible people ______ from dangerous wires.",
    options: ["keep in", "keep on", "keep up", "keep away"],
    correct: "4",
    exptext: "✅ Keep away fits because it means to stay at a distance. 📌 Away means far from it. ❌ Keep on means to continue, so it does not fit."
  },
  71: {
    type: "concept", icon: "🔹", accent: "#69c723", pauseTimer: true,
    title: "Keep back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:105,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to not reveal or give something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छिपाकर रखना, रोक लेना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">withhold</li><li class="vc-chip">conceal</li><li class="vc-chip">retain</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">reveal</li><li class="vc-chip">disclose</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>keep back</b> any facts from the doctor. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He chose to <b>keep</b> some money <b>back</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She could not <b>keep back</b> the truth.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/24.png" alt="Illustration of the phrasal verb keep back: A nervous boy hides a folded letter behind his back while smiling awkwardly at his father, who h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">keep back</mark> any facts from the doctor.</p></div></div>
      </div></div>
    `
  },
  72: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nKeep back",
    options: ["Reveal", "Withhold", "Collect", "Repeat"],
    correct: "1",
    exptext: "✅ Keep back means to not reveal or give something, so reveal is the opposite. 📌 Back means behind, unseen. ❌ Withhold is wrong because it does not reverse this meaning."
  },
  73: {
    questext: "Select the most appropriate option to fill in the blank.\nA witness must not ______ important information.",
    options: ["keep up", "keep on", "keep back", "keep off"],
    correct: "3",
    exptext: "✅ Keep back fits because it means to not reveal or give something. 📌 Back means behind, unseen. ❌ Keep on means to continue, so it does not fit."
  },
  74: {
    type: "concept", icon: "🔹", accent: "#c79623", pauseTimer: true,
    title: "Keep down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,150,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to keep something at a low level</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">काबू में रखना, कम रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">limit</li><li class="vc-chip">control</li><li class="vc-chip">restrain</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">raise</li><li class="vc-chip">increase</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We must <b>keep down</b> our expenses. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>keep</b> your voice <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">The firm tries to <b>keep down</b> its costs.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/25.png" alt="Illustration of the phrasal verb keep down: A librarian places a finger on her lips as two chatting students quickly lower their voices besi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We must <mark class="vc-hl">keep down</mark> our expenses.</p></div></div>
      </div></div>
    `
  },
  75: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKeep down",
    options: ["To maintain a high level", "To keep something at a low level", "To continue", "To stay outside"],
    correct: "2",
    exptext: "✅ Keep down means to keep something at a low level. 📌 Down means low. ❌ The choice “To maintain a high level” describes a different action."
  },
  76: {
    questext: "Select the most appropriate option to fill in the blank.\nGood planning helps to ______ spending.",
    options: ["keep out", "keep up", "keep on", "keep down"],
    correct: "4",
    exptext: "✅ Keep down fits because it means to keep something at a low level. 📌 Down means low. ❌ Keep up means to maintain at a high level, so it does not fit."
  },
  77: {
    type: "concept", icon: "🔹", accent: "#c72340", pauseTimer: true,
    title: "Keep in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,64;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make someone stay inside</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अंदर रोककर रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">confine</li><li class="vc-chip">detain</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">let out</li><li class="vc-chip">release</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Fever will <b>keep</b> him <b>in</b> today. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The teacher may <b>keep in</b> the noisy pupils.</p></li><li><span class="vc-n">3</span><p class="vc-s">Heavy rain <b>kept</b> us <b>in</b> all evening.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/26.png" alt="Illustration of the phrasal verb keep in: A child looks out wistfully from a rain-streaked window at a flooded playground while his mother c" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Fever will <mark class="vc-hl">keep</mark> him <mark class="vc-hl">in</mark> today.</p></div></div>
      </div></div>
    `
  },
  78: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nKeep in",
    options: ["Let out", "Confine", "Examine", "Treat"],
    correct: "1",
    exptext: "✅ Keep in means to make someone stay inside, so let out is the opposite. 📌 In means inside. ❌ Confine is wrong because it does not reverse this meaning."
  },
  79: {
    questext: "Select the most appropriate option to fill in the blank.\nThe doctor decided to ______ the patient overnight.",
    options: ["keep out", "keep off", "keep in", "keep up"],
    correct: "3",
    exptext: "✅ Keep in fits because it means to make someone stay inside. 📌 In means inside. ❌ Keep off means to stay away from, so it does not fit."
  },
  80: {
    type: "concept", icon: "🔹", accent: "#bf23c7", pauseTimer: true,
    title: "Keep off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:191,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stay away from something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दूर रहना, परहेज़ करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">stay off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">step on</li><li class="vc-chip">indulge in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>keep off</b> the grass. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He must <b>keep off</b> sweets for a month.</p></li><li><span class="vc-n">3</span><p class="vc-s">Wise drivers <b>keep off</b> flooded roads.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/27.png" alt="Illustration of the phrasal verb keep off: A gardener points at a small signboard beside a fresh green lawn as a boy stops with one foot rai" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">keep off</mark> the grass.</p></div></div>
      </div></div>
    `
  },
  81: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKeep off",
    options: ["To stay inside", "To stay away from something", "To continue", "To maintain"],
    correct: "2",
    exptext: "✅ Keep off means to stay away from something. 📌 Off means not on it. ❌ The choice “To stay inside” describes a different action."
  },
  82: {
    questext: "Select the most appropriate option to fill in the blank.\nThe doctor told him to ______ oily food.",
    options: ["keep up", "keep in", "keep on", "keep off"],
    correct: "4",
    exptext: "✅ Keep off fits because it means to stay away from something. 📌 Off means not on it. ❌ Keep in means to stay inside, so it does not fit."
  },
  83: {
    type: "concept", icon: "🔹", accent: "#2f23c7", pauseTimer: true,
    title: "Keep on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:47,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to continue doing something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">करते रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">continue</li><li class="vc-chip">persist</li><li class="vc-chip">carry on</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li><li class="vc-chip">cease</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">If you <b>keep on</b> practising, you will improve. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The child would <b>keep on</b> asking questions.</p></li><li><span class="vc-n">3</span><p class="vc-s">It may <b>keep on</b> raining all night.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/28.png" alt="Illustration of the phrasal verb keep on: A determined runner keeps jogging along a long road as the sun moves from morning to evening behin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">If you <mark class="vc-hl">keep on</mark> practising, you will improve.</p></div></div>
      </div></div>
    `
  },
  84: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nKeep on",
    options: ["Stop", "Continue", "Start", "Recall"],
    correct: "1",
    exptext: "✅ Keep on means to continue doing something, so stop is the opposite. 📌 On means still running. ❌ Continue is wrong because it does not reverse this meaning."
  },
  85: {
    questext: "Select the most appropriate option to fill in the blank.\nWhy do you ______ repeating the same mistake?",
    options: ["keep out", "keep off", "keep on", "keep in"],
    correct: "3",
    exptext: "✅ Keep on fits because it means to continue doing something. 📌 On means still running. ❌ Keep off means to stay away, so it does not fit."
  },
  86: {
    type: "concept", icon: "🔹", accent: "#23a7c7", pauseTimer: true,
    title: "Keep out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,167,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to remain outside or not enter</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाहर रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">stay out</li><li class="vc-chip">stay away</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">enter</li><li class="vc-chip">go in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The sign warns strangers to <b>keep out</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Thick curtains <b>keep out</b> the summer heat.</p></li><li><span class="vc-n">3</span><p class="vc-s"><b>Keep out</b> while the floor is wet.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/29.png" alt="Illustration of the phrasal verb keep out: A large warning board on a locked gate stops a curious boy, who halts just outside a construction" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The sign warns strangers to <mark class="vc-hl">keep out</mark>.</p></div></div>
      </div></div>
    `
  },
  87: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKeep out",
    options: ["To continue", "To remain outside or not enter", "To maintain", "To persist"],
    correct: "2",
    exptext: "✅ Keep out means to remain outside or not enter. 📌 Out means outside. ❌ The choice “To continue” describes a different action."
  },
  88: {
    questext: "Select the most appropriate option to fill in the blank.\nDanger boards tell the public to ______.",
    options: ["keep at", "keep on", "keep up", "keep out"],
    correct: "4",
    exptext: "✅ Keep out fits because it means to remain outside or not enter. 📌 Out means outside. ❌ Keep on means to continue, so it does not fit."
  },
  89: {
    type: "concept", icon: "🔹", accent: "#23c758", pauseTimer: true,
    title: "Keep out of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,88;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to avoid getting involved in</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">से दूर रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">stay out of</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">get involved in</li><li class="vc-chip">join</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Try to <b>keep out of</b> other people's quarrels. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He managed to <b>keep out of</b> trouble.</p></li><li><span class="vc-n">3</span><p class="vc-s">You should <b>keep out of</b> the hot sun.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/30.png" alt="Illustration of the phrasal verb keep out of: A calm man walks quietly past two neighbours who are shouting at each other, without turning h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Try to <mark class="vc-hl">keep out of</mark> other people's quarrels.</p></div></div>
      </div></div>
    `
  },
  90: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nKeep out of",
    options: ["Get involved in", "Avoid", "Notice", "Explain"],
    correct: "1",
    exptext: "✅ Keep out of means to avoid getting involved in, so get involved in is the opposite. 📌 Out of the matter. ❌ Avoid is wrong because it does not reverse this meaning."
  },
  91: {
    questext: "Select the most appropriate option to fill in the blank.\nA wise clerk will ______ office politics.",
    options: ["keep on at", "keep up with", "keep out of", "keep in with"],
    correct: "3",
    exptext: "✅ Keep out of fits because it means to avoid getting involved in. 📌 Out of the matter. ❌ Keep up with means to stay level with, so it does not fit."
  },
  92: {
    type: "concept", icon: "🔹", accent: "#7ec723", pauseTimer: true,
    title: "Keep to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:126,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to follow or stick to something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पालन करना, टिके रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">follow</li><li class="vc-chip">adhere to</li><li class="vc-chip">stick to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">break</li><li class="vc-chip">deviate from</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>keep to</b> the left on this road. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You must <b>keep to</b> your promise.</p></li><li><span class="vc-n">3</span><p class="vc-s">Speakers should <b>keep to</b> the topic.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/31.png" alt="Illustration of the phrasal verb keep to: A cyclist rides carefully along the left side of a clearly marked road, following arrows painted o" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">keep to</mark> the left on this road.</p></div></div>
      </div></div>
    `
  },
  93: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKeep to",
    options: ["To avoid", "To follow or stick to something", "To withhold", "To stay outside"],
    correct: "2",
    exptext: "✅ Keep to means to follow or stick to something. 📌 Stick to the line. ❌ The choice “To avoid” describes a different action."
  },
  94: {
    questext: "Select the most appropriate option to fill in the blank.\nGood students ______ their timetable.",
    options: ["keep out", "keep off", "keep back", "keep to"],
    correct: "4",
    exptext: "✅ Keep to fits because it means to follow or stick to something. 📌 Stick to the line. ❌ Keep off means to avoid, so it does not fit."
  },
  95: {
    type: "concept", icon: "🔹", accent: "#c78123", pauseTimer: true,
    title: "Keep up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,129,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to maintain something at the same level</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बनाए रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">maintain</li><li class="vc-chip">sustain</li><li class="vc-chip">continue</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">abandon</li><li class="vc-chip">drop</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s"><b>Keep up</b> the good work. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">It is hard to <b>keep</b> this pace <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She tries to <b>keep up</b> her English.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/32.png" alt="Illustration of the phrasal verb keep up: A cheerful coach gives a thumbs up to a swimmer who continues cutting strongly and steadily throug" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q"><mark class="vc-hl">Keep up</mark> the good work.</p></div></div>
      </div></div>
    `
  },
  96: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nKeep up",
    options: ["Abandon", "Maintain", "Change", "Begin"],
    correct: "1",
    exptext: "✅ Keep up means to maintain something at the same level, so abandon is the opposite. 📌 Up means not letting it fall. ❌ Maintain is wrong because it does not reverse this meaning."
  },
  97: {
    questext: "Select the most appropriate option to fill in the blank.\nTry to ______ your daily practice.",
    options: ["keep back", "keep off", "keep up", "keep out"],
    correct: "3",
    exptext: "✅ Keep up fits because it means to maintain something at the same level. 📌 Up means not letting it fall. ❌ Keep off means to stay away from, so it does not fit."
  },
  98: {
    type: "concept", icon: "🔹", accent: "#c72355", pauseTimer: true,
    title: "Knock down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,85;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to demolish or hit to the ground</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">गिराना, ढहा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">demolish</li><li class="vc-chip">flatten</li><li class="vc-chip">pull down</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">build</li><li class="vc-chip">erect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Workers will <b>knock down</b> the old wall. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A speeding car can <b>knock</b> a person <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">They plan to <b>knock down</b> the unsafe house.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/33.png" alt="Illustration of the phrasal verb knock down: A large yellow machine swings a heavy iron ball into an old brick building, sending bricks and " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Workers will <mark class="vc-hl">knock down</mark> the old wall.</p></div></div>
      </div></div>
    `
  },
  99: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKnock down",
    options: ["To finish work", "To demolish or hit to the ground", "To make unconscious", "To wander"],
    correct: "2",
    exptext: "✅ Knock down means to demolish or hit to the ground. 📌 Down to the ground. ❌ The choice “To finish work” describes a different action."
  },
  100: {
    questext: "Select the most appropriate option to fill in the blank.\nThe council decided to ______ the damaged shed.",
    options: ["knock about", "knock off", "knock out", "knock down"],
    correct: "4",
    exptext: "✅ Knock down fits because it means to demolish or hit to the ground. 📌 Down to the ground. ❌ Knock off means to stop working, so it does not fit."
  },
  101: {
    type: "concept", icon: "🔹", accent: "#aa23c7", pauseTimer: true,
    title: "Knock out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:170,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make unconscious or eliminate</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बेहोश करना, बाहर कर देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">stun</li><li class="vc-chip">eliminate</li><li class="vc-chip">defeat</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">One strong punch can <b>knock</b> a boxer <b>out</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Our team was <b>knocked out</b> in the first round.</p></li><li><span class="vc-n">3</span><p class="vc-s">The strong medicine will <b>knock</b> him <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/34.png" alt="Illustration of the phrasal verb knock out: A boxer lies flat on the ring floor with stars circling his head while the referee counts and th" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">One strong punch can <mark class="vc-hl">knock</mark> a boxer <mark class="vc-hl">out</mark>.</p></div></div>
      </div></div>
    `
  },
  102: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKnock out",
    options: ["To make unconscious or eliminate", "To stop work", "To drink quickly", "To copy cheaply"],
    correct: "1",
    exptext: "✅ Knock out means to make unconscious or eliminate. 📌 Out of the contest. ❌ The choice “To stop work” describes a different action."
  },
  103: {
    questext: "Select the most appropriate option to fill in the blank.\nA single defeat can ______ a team from the cup.",
    options: ["knock off", "knock over", "knock out", "knock back"],
    correct: "3",
    exptext: "✅ Knock out fits because it means to make unconscious or eliminate. 📌 Out of the contest. ❌ Knock over means to stop work, so it does not fit."
  },
  104: {
    type: "concept", icon: "🔹", accent: "#232cc7", pauseTimer: true,
    title: "Knock off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,44,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to finish work for the day</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">काम बंद करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">finish</li><li class="vc-chip">clock off</li><li class="vc-chip">stop work</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">start</li><li class="vc-chip">begin</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The workers <b>knock off</b> at five. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Let us <b>knock off</b> early today.</p></li><li><span class="vc-n">3</span><p class="vc-s">He usually will <b>knock off</b> before sunset.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/35.png" alt="Illustration of the phrasal verb knock off: Cheerful labourers put down their tools and pick up lunch boxes as a factory clock shows five in" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The workers <mark class="vc-hl">knock off</mark> at five.</p></div></div>
      </div></div>
    `
  },
  105: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKnock off",
    options: ["To make unconscious", "To finish work for the day", "To demolish", "To upset something"],
    correct: "2",
    exptext: "✅ Knock off means to finish work for the day. 📌 Off duty. ❌ The choice “To make unconscious” describes a different action."
  },
  106: {
    questext: "Select the most appropriate option to fill in the blank.\nIt is late, so we should ______ for the day.",
    options: ["knock over", "knock out", "knock down", "knock off"],
    correct: "4",
    exptext: "✅ Knock off fits because it means to finish work for the day. 📌 Off duty. ❌ Knock out means to make unconscious, so it does not fit."
  },
  107: {
    type: "concept", icon: "🔹", accent: "#23bcc7", pauseTimer: true,
    title: "Know of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,188,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to have heard about someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के बारे में जानना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">be aware of</li><li class="vc-chip">have heard of</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do you <b>know of</b> a good dentist? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I <b>know of</b> him but have never met him.</p></li><li><span class="vc-n">3</span><p class="vc-s">She did not <b>know of</b> the new rule.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/36.png" alt="Illustration of the phrasal verb know of: A woman points helpfully down a street as a newcomer asks her for directions to a clinic she has h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do you <mark class="vc-hl">know of</mark> a good dentist?</p></div></div>
      </div></div>
    `
  },
  108: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKnow of",
    options: ["To have heard about someone or something", "To strike", "To preserve", "To start a game"],
    correct: "1",
    exptext: "✅ Know of means to have heard about someone or something. 📌 Of means about it. ❌ The choice “To strike” describes a different action."
  },
  109: {
    questext: "Select the most appropriate option to fill in the blank.\nI ______ a shop that repairs old radios.",
    options: ["keep of", "knock of", "know of", "kick of"],
    correct: "3",
    exptext: "✅ Know of fits because it means to have heard about someone or something. 📌 Of means about it. ❌ Knock of means a wrongly formed phrase, so it does not fit."
  },
  110: {
    type: "concept", icon: "🔹", accent: "#23c743", pauseTimer: true,
    title: "Known as",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,67;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to be called by a particular name</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के नाम से जाना जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">called</li><li class="vc-chip">named</li><li class="vc-chip">referred to as</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Jaipur is <b>known as</b> the Pink City. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The lion is <b>known as</b> the king of beasts.</p></li><li><span class="vc-n">3</span><p class="vc-s">He is <b>known as</b> a kind doctor.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/37.png" alt="Illustration of the phrasal verb known as: A tourist guide points proudly at a row of rose pink buildings while visitors listen and take pho" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Jaipur is <mark class="vc-hl">known as</mark> the Pink City.</p></div></div>
      </div></div>
    `
  },
  111: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKnown as",
    options: ["Famous because of", "To be called by a particular name", "Familiar to someone", "Judged by"],
    correct: "2",
    exptext: "✅ Known as means to be called by a particular name. 📌 As gives the name. ❌ The choice “Famous because of” describes a different action."
  },
  112: {
    questext: "Select the most appropriate option to fill in the blank.\nMumbai was earlier ______ Bombay.",
    options: ["known by", "known for", "known to", "known as"],
    correct: "4",
    exptext: "✅ Known as fits because it means to be called by a particular name. 📌 As gives the name. ❌ Known for means famous because of, so it does not fit."
  },
  113: {
    type: "concept", icon: "🔹", accent: "#93c723", pauseTimer: true,
    title: "Known for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:147,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to be famous because of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के लिए प्रसिद्ध होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">famous for</li><li class="vc-chip">noted for</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Darjeeling is <b>known for</b> its tea. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She is <b>known for</b> her honesty.</p></li><li><span class="vc-n">3</span><p class="vc-s">This town is <b>known for</b> silk weaving.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/38.png" alt="Illustration of the phrasal verb known for: Visitors crowd around green hillside tea gardens where workers pluck fresh leaves and a steaming" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Darjeeling is <mark class="vc-hl">known for</mark> its tea.</p></div></div>
      </div></div>
    `
  },
  114: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nKnown for",
    options: ["To be famous because of something", "Called by a name", "Familiar to", "Judged by"],
    correct: "1",
    exptext: "✅ Known for means to be famous because of something. 📌 For gives the reason for fame. ❌ The choice “Called by a name” describes a different action."
  },
  115: {
    questext: "Select the most appropriate option to fill in the blank.\nKashmir is ______ its natural beauty.",
    options: ["known to", "known as", "known for", "known by"],
    correct: "3",
    exptext: "✅ Known for fits because it means to be famous because of something. 📌 For gives the reason for fame. ❌ Known as means called by a name, so it does not fit."
  },
  116: {
    type: "concept", icon: "🔹", accent: "#c76c23", pauseTimer: true,
    title: "Lay down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,108,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to state a rule or put something down</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">नियम बनाना, रख देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">prescribe</li><li class="vc-chip">establish</li><li class="vc-chip">set</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">take up</li><li class="vc-chip">revoke</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The law will <b>lay down</b> strict safety rules. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Soldiers were told to <b>lay down</b> their arms.</p></li><li><span class="vc-n">3</span><p class="vc-s">The committee must <b>lay</b> the conditions <b>down</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/39.png" alt="Illustration of the phrasal verb lay down: A judge writes firm rules on a long scroll while officials stand around the table and read each l" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The law will <mark class="vc-hl">lay down</mark> strict safety rules.</p></div></div>
      </div></div>
    `
  },
  117: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLay down",
    options: ["To dismiss workers", "To state a rule or put something down", "To save", "To arrange"],
    correct: "2",
    exptext: "✅ Lay down means to state a rule or put something down. 📌 Set down in writing. ❌ The choice “To dismiss workers” describes a different action."
  },
  118: {
    questext: "Select the most appropriate option to fill in the blank.\nThe rules ______ a clear limit on working hours.",
    options: ["lay out", "lay off", "lay aside", "lay down"],
    correct: "4",
    exptext: "✅ Lay down fits because it means to state a rule or put something down. 📌 Set down in writing. ❌ Lay off means to dismiss from work, so it does not fit."
  },
  119: {
    type: "concept", icon: "🔹", accent: "#c7236a", pauseTimer: true,
    title: "Lay aside",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,106;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to save or put something to one side</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बचाकर रखना, एक ओर रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">save</li><li class="vc-chip">set aside</li><li class="vc-chip">reserve</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">use up</li><li class="vc-chip">squander</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She tries to <b>lay aside</b> some money monthly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s"><b>Lay</b> your worries <b>aside</b> for tonight.</p></li><li><span class="vc-n">3</span><p class="vc-s">He will <b>lay aside</b> the newspaper to eat.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/40.png" alt="Illustration of the phrasal verb lay aside: A thoughtful woman drops coins into a clay pot on a shelf, keeping the rest of her earnings in h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She tries to <mark class="vc-hl">lay aside</mark> some money monthly.</p></div></div>
      </div></div>
    `
  },
  120: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLay aside",
    options: ["Use up", "Save", "Count", "Collect"],
    correct: "1",
    exptext: "✅ Lay aside means to save or put something to one side, so use up is the opposite. 📌 Aside means kept apart for later. ❌ Save is wrong because it does not reverse this meaning."
  },
  121: {
    questext: "Select the most appropriate option to fill in the blank.\nWise families ______ something for emergencies.",
    options: ["lay out", "lay off", "lay aside", "lay into"],
    correct: "3",
    exptext: "✅ Lay aside fits because it means to save or put something to one side. 📌 Aside means kept apart for later. ❌ Lay off means to dismiss workers, so it does not fit."
  },
  122: {
    type: "concept", icon: "🔹", accent: "#9523c7", pauseTimer: true,
    title: "Lay off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:149,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to dismiss workers, often temporarily</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छंटनी करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">dismiss</li><li class="vc-chip">discharge</li><li class="vc-chip">make redundant</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hire</li><li class="vc-chip">employ</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The factory may <b>lay off</b> fifty workers. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">They had to <b>lay</b> staff <b>off</b> last winter.</p></li><li><span class="vc-n">3</span><p class="vc-s">No firm likes to <b>lay off</b> good people.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/41.png" alt="Illustration of the phrasal verb lay off: Sad workers carrying boxes of belongings walk out of a factory gate while a manager closes it behi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The factory may <mark class="vc-hl">lay off</mark> fifty workers.</p></div></div>
      </div></div>
    `
  },
  123: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLay off",
    options: ["To arrange", "To dismiss workers, often temporarily", "To prescribe", "To store"],
    correct: "2",
    exptext: "✅ Lay off means to dismiss workers, often temporarily. 📌 Off the payroll. ❌ The choice “To arrange” describes a different action."
  },
  124: {
    questext: "Select the most appropriate option to fill in the blank.\nFalling orders forced the mill to ______ workers.",
    options: ["lay up", "lay out", "lay down", "lay off"],
    correct: "4",
    exptext: "✅ Lay off fits because it means to dismiss workers, often temporarily. 📌 Off the payroll. ❌ Lay out means to arrange or spend, so it does not fit."
  },
  125: {
    type: "concept", icon: "🔹", accent: "#2341c7", pauseTimer: true,
    title: "Lay out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,65,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to arrange or plan clearly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सजाकर रखना, योजना बनाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">arrange</li><li class="vc-chip">display</li><li class="vc-chip">design</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>lay out</b> the plates on the table. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Engineers <b>lay out</b> the plan of the park.</p></li><li><span class="vc-n">3</span><p class="vc-s">She began to <b>lay</b> her clothes <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/42.png" alt="Illustration of the phrasal verb lay out: A woman neatly arranges plates, spoons and glasses in perfect rows on a long white tablecloth befo" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">lay out</mark> the plates on the table.</p></div></div>
      </div></div>
    `
  },
  126: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLay out",
    options: ["To arrange or plan clearly", "To dismiss", "To save", "To store"],
    correct: "1",
    exptext: "✅ Lay out means to arrange or plan clearly. 📌 Spread out to be seen. ❌ The choice “To dismiss” describes a different action."
  },
  127: {
    questext: "Select the most appropriate option to fill in the blank.\nThe report will ______ the reasons clearly.",
    options: ["lay aside", "lay off", "lay out", "lay up"],
    correct: "3",
    exptext: "✅ Lay out fits because it means to arrange or plan clearly. 📌 Spread out to be seen. ❌ Lay off means to dismiss from work, so it does not fit."
  },
  128: {
    type: "concept", icon: "🔹", accent: "#23c7be", pauseTimer: true,
    title: "Let down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,190;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to disappoint someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">निराश करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">disappoint</li><li class="vc-chip">fail</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">satisfy</li><li class="vc-chip">support</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I will never <b>let</b> you <b>down</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The team <b>let down</b> its loyal fans.</p></li><li><span class="vc-n">3</span><p class="vc-s">Do not <b>let down</b> those who trust you.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/43.png" alt="Illustration of the phrasal verb let down: A boy waits alone at a park bench holding two kites and looking sadly at his watch as evening fal" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I will never <mark class="vc-hl">let</mark> you <mark class="vc-hl">down</mark>.</p></div></div>
      </div></div>
    `
  },
  129: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLet down",
    options: ["To forgive", "To disappoint someone", "To release", "To allow entry"],
    correct: "2",
    exptext: "✅ Let down means to disappoint someone. 📌 Down go the hopes. ❌ The choice “To forgive” describes a different action."
  },
  130: {
    questext: "Select the most appropriate option to fill in the blank.\nGood friends do not ______ each other.",
    options: ["let in", "let off", "let out", "let down"],
    correct: "4",
    exptext: "✅ Let down fits because it means to disappoint someone. 📌 Down go the hopes. ❌ Let off means to excuse from punishment, so it does not fit."
  },
  131: {
    type: "concept", icon: "🔹", accent: "#23c72e", pauseTimer: true,
    title: "Let off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,46;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to excuse someone from punishment</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">माफ़ कर देना, छोड़ देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">pardon</li><li class="vc-chip">excuse</li><li class="vc-chip">spare</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">punish</li><li class="vc-chip">penalise</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The officer <b>let</b> him <b>off</b> with a warning. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The teacher will not <b>let off</b> a cheat.</p></li><li><span class="vc-n">3</span><p class="vc-s">She was lucky to be <b>let off</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/44.png" alt="Illustration of the phrasal verb let off: A kindly traffic officer waves a relieved scooter rider onward with a raised warning finger and no" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The officer <mark class="vc-hl">let</mark> him <mark class="vc-hl">off</mark> with a warning.</p></div></div>
      </div></div>
    `
  },
  132: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLet off",
    options: ["Punish", "Pardon", "Question", "Arrest"],
    correct: "1",
    exptext: "✅ Let off means to excuse someone from punishment, so punish is the opposite. 📌 Off the hook. ❌ Pardon is wrong because it does not reverse this meaning."
  },
  133: {
    questext: "Select the most appropriate option to fill in the blank.\nThe judge decided to ______ the young offender.",
    options: ["let in", "let down", "let off", "let on"],
    correct: "3",
    exptext: "✅ Let off fits because it means to excuse someone from punishment. 📌 Off the hook. ❌ Let down means to disappoint, so it does not fit."
  },
  134: {
    type: "concept", icon: "🔹", accent: "#a8c723", pauseTimer: true,
    title: "Let out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:168,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to release or utter a sound</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाहर निकालना, छोड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">release</li><li class="vc-chip">free</li><li class="vc-chip">utter</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hold in</li><li class="vc-chip">confine</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He <b>let out</b> a cry of pain. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>let</b> the dog <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She <b>let out</b> a sigh of relief.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/45.png" alt="Illustration of the phrasal verb let out: A girl opens the door of a small cage and a green parrot flies joyfully out into the bright sky." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He <mark class="vc-hl">let out</mark> a cry of pain.</p></div></div>
      </div></div>
    `
  },
  135: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLet out",
    options: ["To disappoint", "To release or utter a sound", "To pardon", "To admit"],
    correct: "2",
    exptext: "✅ Let out means to release or utter a sound. 📌 Out means set free. ❌ The choice “To disappoint” describes a different action."
  },
  136: {
    questext: "Select the most appropriate option to fill in the blank.\nThe guard will not ______ anyone without a pass.",
    options: ["let in", "let down", "let on", "let out"],
    correct: "4",
    exptext: "✅ Let out fits because it means to release or utter a sound. 📌 Out means set free. ❌ Let down means to disappoint, so it does not fit."
  },
  137: {
    type: "concept", icon: "🔹", accent: "#c75723", pauseTimer: true,
    title: "Live for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,87,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to treat something as most important</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के लिए जीना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">devote oneself to</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Some artists <b>live for</b> their music. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Parents often <b>live for</b> their children.</p></li><li><span class="vc-n">3</span><p class="vc-s">He seems to <b>live for</b> cricket alone.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/46.png" alt="Illustration of the phrasal verb live for: An old musician plays his sitar with closed eyes and deep joy in a small room filled with instrum" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Some artists <mark class="vc-hl">live for</mark> their music.</p></div></div>
      </div></div>
    `
  },
  138: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLive for",
    options: ["To treat something as most important", "To depend on for money", "To tolerate", "To make people forget"],
    correct: "1",
    exptext: "✅ Live for means to treat something as most important. 📌 For gives the purpose of life. ❌ The choice “To depend on for money” describes a different action."
  },
  139: {
    questext: "Select the most appropriate option to fill in the blank.\nDedicated teachers ______ their students.",
    options: ["live with", "live off", "live for", "live down"],
    correct: "3",
    exptext: "✅ Live for fits because it means to treat something as most important. 📌 For gives the purpose of life. ❌ Live off means to depend on for income, so it does not fit."
  },
  140: {
    type: "concept", icon: "🔹", accent: "#c7237f", pauseTimer: true,
    title: "Live off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,127;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to depend on something for money or food</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पर गुज़ारा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">depend on</li><li class="vc-chip">survive on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He cannot <b>live off</b> his parents forever. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Some tribes <b>live off</b> forest produce.</p></li><li><span class="vc-n">3</span><p class="vc-s">They <b>live off</b> the rent from two shops.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/47.png" alt="Illustration of the phrasal verb live off: A grown man lounges on a sofa while his elderly father hands him money from a thin wallet with a " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He cannot <mark class="vc-hl">live off</mark> his parents forever.</p></div></div>
      </div></div>
    `
  },
  141: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLive off",
    options: ["To devote oneself to", "To depend on something for money or food", "To meet a standard", "To make people forget"],
    correct: "2",
    exptext: "✅ Live off means to depend on something for money or food. 📌 The income comes off that source. ❌ The choice “To devote oneself to” describes a different action."
  },
  142: {
    questext: "Select the most appropriate option to fill in the blank.\nRetired people often ______ their savings.",
    options: ["live down", "live for", "live up to", "live off"],
    correct: "4",
    exptext: "✅ Live off fits because it means to depend on something for money or food. 📌 The income comes off that source. ❌ Live for means to value above all, so it does not fit."
  },
  143: {
    type: "concept", icon: "🔹", accent: "#8023c7", pauseTimer: true,
    title: "Live up to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:128,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to meet expectations</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खरा उतरना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fulfil</li><li class="vc-chip">meet</li><li class="vc-chip">match</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fall short of</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The film did not <b>live up to</b> its praise. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She worked hard to <b>live up to</b> her name.</p></li><li><span class="vc-n">3</span><p class="vc-s">Can he <b>live up to</b> our hopes?</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/48.png" alt="Illustration of the phrasal verb live up to: A young archer hits the exact centre of the target while her proud coach and family cheer behin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The film did not <mark class="vc-hl">live up to</mark> its praise.</p></div></div>
      </div></div>
    `
  },
  144: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLive up to",
    options: ["Fall short of", "Fulfil", "Imagine", "Announce"],
    correct: "1",
    exptext: "✅ Live up to means to meet expectations, so fall short of is the opposite. 📌 Up to the expected mark. ❌ Fulfil is wrong because it does not reverse this meaning."
  },
  145: {
    questext: "Select the most appropriate option to fill in the blank.\nThe new player failed to ______ expectations.",
    options: ["live on with", "live down to", "live up to", "live off"],
    correct: "3",
    exptext: "✅ Live up to fits because it means to meet expectations. 📌 Up to the expected mark. ❌ Live down to means to sink to a low standard, so it does not fit."
  },
  146: {
    type: "concept", icon: "🔹", accent: "#2356c7", pauseTimer: true,
    title: "Live with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,86,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to accept an unpleasant situation</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सहकर जीना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">tolerate</li><li class="vc-chip">endure</li><li class="vc-chip">accept</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">reject</li><li class="vc-chip">resist</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We must <b>live with</b> the noise for now. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He has learned to <b>live with</b> back pain.</p></li><li><span class="vc-n">3</span><p class="vc-s">I can <b>live with</b> this small mistake.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/49.png" alt="Illustration of the phrasal verb live with: A patient woman calmly sips tea with cotton in her ears while noisy construction work goes on ou" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We must <mark class="vc-hl">live with</mark> the noise for now.</p></div></div>
      </div></div>
    `
  },
  147: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLive with",
    options: ["To depend on", "To accept an unpleasant situation", "To value most", "To make forgotten"],
    correct: "2",
    exptext: "✅ Live with means to accept an unpleasant situation. 📌 You keep living with it beside you. ❌ The choice “To depend on” describes a different action."
  },
  148: {
    questext: "Select the most appropriate option to fill in the blank.\nSome problems cannot be solved, so we ______ them.",
    options: ["live down", "live off", "live for", "live with"],
    correct: "4",
    exptext: "✅ Live with fits because it means to accept an unpleasant situation. 📌 You keep living with it beside you. ❌ Live off means to depend on for income, so it does not fit."
  },
  149: {
    type: "concept", icon: "🔹", accent: "#23c7a9", pauseTimer: true,
    title: "Long for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,169;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to want something very much</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">तरसना, बहुत चाहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">yearn for</li><li class="vc-chip">crave</li><li class="vc-chip">pine for</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">dread</li><li class="vc-chip">detest</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Soldiers often <b>long for</b> their homes. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I <b>long for</b> a cool breeze in May.</p></li><li><span class="vc-n">3</span><p class="vc-s">She used to <b>long for</b> a little sister.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/50.png" alt="Illustration of the phrasal verb long for: A lonely traveller gazes at the moon from a window, with a thought bubble showing his family shar" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Soldiers often <mark class="vc-hl">long for</mark> their homes.</p></div></div>
      </div></div>
    `
  },
  150: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLong for",
    options: ["Dread", "Yearn for", "Forget", "Accept"],
    correct: "1",
    exptext: "✅ Long for means to want something very much, so dread is the opposite. 📌 A long wish feels like a long wait. ❌ Yearn for is wrong because it does not reverse this meaning."
  },
  151: {
    questext: "Select the most appropriate option to fill in the blank.\nAfter months away, we ______ home food.",
    options: ["live for", "look for", "long for", "last for"],
    correct: "3",
    exptext: "✅ Long for fits because it means to want something very much. 📌 A long wish feels like a long wait. ❌ Look for means to search, so it does not fit."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "two interlocking golden puzzle pieces, an open vintage dictionary and a brass quill pen" },
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go through\" at a glance, without reading anything: A tired man walks through heavy rain and strong wind along a muddy road, holding his bag tightly but still moving steadily forward. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go under\" at a glance, without reading anything: A wooden shop sinks slowly into blue water like a ship, while its worried owner stands on the roof holding an empty cash box. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go up\" at a glance, without reading anything: A shopper stares in surprise as a vegetable price board shows a steep rising arrow and the seller adds a new higher number. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go with\" at a glance, without reading anything: A smiling woman holds a yellow scarf against a matching yellow dress before a long mirror, nodding happily at how well the colours suit. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"grow apart\" at a glance, without reading anything: Two young plants growing from one pot bend steadily away from each other, their leaves pointing in opposite directions near a window. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"grow into\" at a glance, without reading anything: A row of three pictures shows a tiny sapling, a young plant and a huge shady tree with children playing happily beneath it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"grow out of\" at a glance, without reading anything: A boy tries to squeeze into a tiny shirt whose sleeves end near his elbows and buttons pull tight, while his mother laughs. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hand down\" at a glance, without reading anything: An old woman places a gold bangle into her granddaughter's open palms, with framed portraits of earlier family members on the wall behind. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hand over\" at a glance, without reading anything: A retiring manager passes a large ring of keys and a thick file to a younger woman across a neat office desk, both smiling. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hand around\" at a glance, without reading anything: A smiling girl carries a tray of sweets around a circle of seated guests, each one taking a piece in turn during a festive evening. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hand back\" at a glance, without reading anything: A constable returns a brown wallet to a relieved old man at a police station counter, who clasps his hands in gratitude. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hand on\" at a glance, without reading anything: Runners in a relay race stretch out as one passes a bright baton firmly into the waiting hand of the next teammate. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hand out\" at a glance, without reading anything: A volunteer on a cold night gives folded blankets one by one to people waiting in a line beside a small lighted tent. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"head for\" at a glance, without reading anything: A family with bags walks briskly along a road towards a railway station, following a large arrow signboard under an evening sky. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"head off\" at a glance, without reading anything: A shepherd runs ahead of a straying goat and spreads his arms wide to block the path before it reaches a busy road. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/16.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hold back\" at a glance, without reading anything: A constable spreads both arms firmly to stop an eager crowd from pushing past a rope near a festival stage. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/17.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hold on\" at a glance, without reading anything: A woman at a desk holds a telephone and raises her palm politely, while quickly searching through a drawer of files. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/18.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hold out\" at a glance, without reading anything: A few determined soldiers stand guard on the walls of an old fort, their supplies running low but their flag still flying. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/19.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hold up\" at a glance, without reading anything: A long line of cars stands stuck behind a fallen tree across the road, while a driver checks his watch with worry. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/20.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"jump at\" at a glance, without reading anything: An excited young man leaps high with both hands reaching for a glowing envelope marked with a job offer, smiling widely. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/21.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"jump in\" at a glance, without reading anything: Two people are talking calmly when a third leans in suddenly between them with a raised finger and an open mouth. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/22.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"jump on\" at a glance, without reading anything: A stern man points sharply at a nervous clerk over one tiny spilled drop of ink, his face red and eyebrows raised. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/23.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep away\" at a glance, without reading anything: A mother gently pulls her small child back from a blazing stove, holding up her other palm as a warning. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/24.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep back\" at a glance, without reading anything: A nervous boy hides a folded letter behind his back while smiling awkwardly at his father, who holds out a waiting hand. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/25.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep down\" at a glance, without reading anything: A librarian places a finger on her lips as two chatting students quickly lower their voices beside tall shelves. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/26.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep in\" at a glance, without reading anything: A child looks out wistfully from a rain-streaked window at a flooded playground while his mother closes the front door firmly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/27.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep off\" at a glance, without reading anything: A gardener points at a small signboard beside a fresh green lawn as a boy stops with one foot raised above the grass. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/28.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep on\" at a glance, without reading anything: A determined runner keeps jogging along a long road as the sun moves from morning to evening behind her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/29.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep out\" at a glance, without reading anything: A large warning board on a locked gate stops a curious boy, who halts just outside a construction site. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/30.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep out of\" at a glance, without reading anything: A calm man walks quietly past two neighbours who are shouting at each other, without turning his head towards them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/31.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep to\" at a glance, without reading anything: A cyclist rides carefully along the left side of a clearly marked road, following arrows painted on the smooth surface. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/32.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"keep up\" at a glance, without reading anything: A cheerful coach gives a thumbs up to a swimmer who continues cutting strongly and steadily through the pool water. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/33.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"knock down\" at a glance, without reading anything: A large yellow machine swings a heavy iron ball into an old brick building, sending bricks and dust tumbling to the ground. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/34.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"knock out\" at a glance, without reading anything: A boxer lies flat on the ring floor with stars circling his head while the referee counts and the winner raises his glove. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/35.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"knock off\" at a glance, without reading anything: Cheerful labourers put down their tools and pick up lunch boxes as a factory clock shows five in the evening. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/36.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"know of\" at a glance, without reading anything: A woman points helpfully down a street as a newcomer asks her for directions to a clinic she has heard about. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/37.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"known as\" at a glance, without reading anything: A tourist guide points proudly at a row of rose pink buildings while visitors listen and take photographs. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/38.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"known for\" at a glance, without reading anything: Visitors crowd around green hillside tea gardens where workers pluck fresh leaves and a steaming cup sits on a wooden table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/39.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"lay down\" at a glance, without reading anything: A judge writes firm rules on a long scroll while officials stand around the table and read each line carefully. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/40.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"lay aside\" at a glance, without reading anything: A thoughtful woman drops coins into a clay pot on a shelf, keeping the rest of her earnings in her purse. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/41.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"lay off\" at a glance, without reading anything: Sad workers carrying boxes of belongings walk out of a factory gate while a manager closes it behind them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/42.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"lay out\" at a glance, without reading anything: A woman neatly arranges plates, spoons and glasses in perfect rows on a long white tablecloth before guests arrive. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/43.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"let down\" at a glance, without reading anything: A boy waits alone at a park bench holding two kites and looking sadly at his watch as evening falls. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/44.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"let off\" at a glance, without reading anything: A kindly traffic officer waves a relieved scooter rider onward with a raised warning finger and no penalty slip. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/45.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"let out\" at a glance, without reading anything: A girl opens the door of a small cage and a green parrot flies joyfully out into the bright sky. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/46.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"live for\" at a glance, without reading anything: An old musician plays his sitar with closed eyes and deep joy in a small room filled with instruments. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/47.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"live off\" at a glance, without reading anything: A grown man lounges on a sofa while his elderly father hands him money from a thin wallet with a weary face. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/48.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"live up to\" at a glance, without reading anything: A young archer hits the exact centre of the target while her proud coach and family cheer behind her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/49.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"live with\" at a glance, without reading anything: A patient woman calmly sips tea with cotton in her ears while noisy construction work goes on outside her window. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_3/50.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"long for\" at a glance, without reading anything: A lonely traveller gazes at the moon from a window, with a thought bubble showing his family sharing a meal at home. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - Known as and known for are passive forms of know with a preposition, taught here alongside phrasal verbs.
*/
