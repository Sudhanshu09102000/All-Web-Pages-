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

/* Field: English · Subject: Phrasal_Verbs · Chapter: Phrasal_Verb_Set_4 · 50 concept pages (+ overview) · 100 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔗", accent: "#6366f1", pauseTimer: true,
    title: "Phrasal Verbs Class — From Look After to Run Down",
    thumb: {
      image: "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "MASTER",
      line2: "PHRASAL VERBS",
      line3: "LOOK TO RUN",
      badge: "50 VERBS",
      ribbon: "MEANING • USAGE • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "50 Phrasal Verbs: Look, Make, Pass, Pull, Put and Run | SSC CGL",
      altTitles: ["Put, Pull and Run Phrasal Verbs", "Look After to Run Down Phrasal Verbs"],
      description: "Learn 50 phrasal verbs the easy way, from Look After to Run Down. Every phrasal verb comes with its meaning, Hindi meaning, three example sentences and a picture clue, followed by two exam-style questions.\n\n📌 IN THIS CLASS\n✅ Meaning and Hindi meaning\n✅ Separable and inseparable use\n✅ Two exam questions for every phrasal verb\n\n👍 Like, share, subscribe.\n\n#SSCCGL #PhrasalVerbs #English",
      tags: ["phrasal verbs", "phrasal verbs for ssc cgl", "phrasal verbs in hindi", "english grammar", "ssc english", "ssc cgl english", "phrasal verbs quiz", "important phrasal verbs", "english vocabulary", "bank exam english", "railway exam english", "defence exam english", "phrasal verbs with examples", "look phrasal verbs", "pull phrasal verbs", "put phrasal verbs", "run phrasal verbs", "spoken english", "competitive english", "fill in the blanks", "english for beginners", "hindi meaning", "SSC CGL", "UPSC", "Banking", "Railways", "previous year questions"],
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
        <li><b>Phrasal verbs 1 to 5</b><br>Look after, Look at, Look back on, Look down on, Look for. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 6 to 10</b><br>Look forward to, Look into, Look up, Make of, Make out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 11 to 15</b><br>Make up for, Make over, Move in, Move out, Move up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 16 to 20</b><br>Nail down, Narrow down, Part with, Pass around, Pass away. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 21 to 25</b><br>Pass by, Pass off as, Pass on, Pick on, Pick out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 26 to 30</b><br>Pick up, Play around, Point out, Pour in, Pull down. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 31 to 35</b><br>Pull off, Pull out, Pull through, Pull up, Put aside. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 36 to 40</b><br>Put away, Put forward, Put in, Put out, Put up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 41 to 45</b><br>Put up with, Queue up, Rely on, Rule out, Run away from. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 46 to 50</b><br>Run into, Run on, Run after, Run against, Run down. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> fill-in-the-blank, sentence improvement and meaning questions often test phrasal verbs, so each one you learn well can win you a mark.</div>
    `
  },
  2: {
    type: "concept", icon: "🔹", accent: "#2353c7", pauseTimer: true,
    title: "Look after",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to take care of someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">देखभाल करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">take care of</li><li class="vc-chip">care for</li><li class="vc-chip">tend</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">neglect</li><li class="vc-chip">ignore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Meena stays home to <b>look after</b> her grandmother. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Can you <b>look after</b> my plants?</p></li><li><span class="vc-n">3</span><p class="vc-s">A shepherd must <b>look after</b> his sheep.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/1.png" alt="Illustration of the phrasal verb look after: A young woman gently offers a bowl of soup to her smiling grandmother, who sits in an armchair " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Meena stays home to <mark class="vc-hl">look after</mark> her grandmother.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLook after",
    options: ["To investigate a matter", "To take care of someone or something", "To search for a word", "To despise someone"],
    correct: "2",
    exptext: "✅ Look after means to take care of someone or something. 📌 Your eyes follow the one you care for. ❌ The choice “To investigate a matter” describes a different action."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nRavi will ______ the shop while his father is away.",
    options: ["look down", "look into", "look up", "look after"],
    correct: "4",
    exptext: "✅ Look after fits because it means to take care of someone or something. 📌 Your eyes follow the one you care for. ❌ Look into means to investigate, so it does not fit."
  },
  5: {
    type: "concept", icon: "🔹", accent: "#23c7ac", pauseTimer: true,
    title: "Look at",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to direct your eyes towards something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">देखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">view</li><li class="vc-chip">observe</li><li class="vc-chip">watch</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">ignore</li><li class="vc-chip">overlook</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>look at</b> the board carefully. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He stopped to <b>look at</b> the painting.</p></li><li><span class="vc-n">3</span><p class="vc-s">Doctors will <b>look at</b> your report.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/2.png" alt="Illustration of the phrasal verb look at: A curious boy stands very close to a large colourful painting in a gallery, studying it with wide " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">look at</mark> the board carefully.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLook at",
    options: ["Ignore", "View", "Sketch", "Describe"],
    correct: "1",
    exptext: "✅ Look at means to direct your eyes towards something, so ignore is the opposite. 📌 At points your eyes to a target. ❌ View is wrong because it does not reverse this meaning."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\nThe mechanic came to ______ the broken pump.",
    options: ["look down on", "look up to", "look at", "look out of"],
    correct: "3",
    exptext: "✅ Look at fits because it means to direct your eyes towards something. 📌 At points your eyes to a target. ❌ Look up to means to admire, so it does not fit."
  },
  8: {
    type: "concept", icon: "🔹", accent: "#2ac723", pauseTimer: true,
    title: "Look back on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to think about something in the past</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बीते समय को याद करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">recall</li><li class="vc-chip">reflect on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I often <b>look back on</b> my school days. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She will <b>look back on</b> this year with pride.</p></li><li><span class="vc-n">3</span><p class="vc-s">We <b>look back on</b> that journey fondly.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/3.png" alt="Illustration of the phrasal verb look back on: An old man sits in a chair turning the pages of a photograph album, smiling softly as picture" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I often <mark class="vc-hl">look back on</mark> my school days.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLook back on",
    options: ["To expect eagerly", "To think about something in the past", "To despise someone", "To visit briefly"],
    correct: "2",
    exptext: "✅ Look back on means to think about something in the past. 📌 Back means towards the past. ❌ The choice “To expect eagerly” describes a different action."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nYears later, you will ______ these struggles with a smile.",
    options: ["look in on", "look down on", "look forward to", "look back on"],
    correct: "4",
    exptext: "✅ Look back on fits because it means to think about something in the past. 📌 Back means towards the past. ❌ Look down on means to feel superior to, so it does not fit."
  },
  11: {
    type: "concept", icon: "🔹", accent: "#bac723", pauseTimer: true,
    title: "Look down on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to think someone is less important</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">तुच्छ समझना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">despise</li><li class="vc-chip">scorn</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">respect</li><li class="vc-chip">admire</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Never <b>look down on</b> a poor person. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Some people <b>look down on</b> manual work.</p></li><li><span class="vc-n">3</span><p class="vc-s">She does not <b>look down on</b> anyone.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/4.png" alt="Illustration of the phrasal verb look down on: A proud man in rich clothes stands with his nose raised high, glancing scornfully downward at" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Never <mark class="vc-hl">look down on</mark> a poor person.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLook down on",
    options: ["Respect", "Despise", "Notice", "Visit"],
    correct: "1",
    exptext: "✅ Look down on means to think someone is less important, so respect is the opposite. 📌 Down means you place them below you. ❌ Despise is wrong because it does not reverse this meaning."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nIt is wrong to ______ those who earn less.",
    options: ["look forward to", "look up to", "look down on", "look in on"],
    correct: "3",
    exptext: "✅ Look down on fits because it means to think someone is less important. 📌 Down means you place them below you. ❌ Look up to means to respect, so it does not fit."
  },
  14: {
    type: "concept", icon: "🔹", accent: "#c74523", pauseTimer: true,
    title: "Look for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to try to find someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खोजना, तलाश करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">search for</li><li class="vc-chip">seek</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I need to <b>look for</b> my spectacles. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He went to the city to <b>look for</b> work.</p></li><li><span class="vc-n">3</span><p class="vc-s">The police will <b>look for</b> the missing child.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/5.png" alt="Illustration of the phrasal verb look for: A worried man kneels beside a sofa, lifting cushions and peering underneath with a torch in searc" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I need to <mark class="vc-hl">look for</mark> my spectacles.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLook for",
    options: ["To take care of", "To try to find someone or something", "To investigate", "To check quickly"],
    correct: "2",
    exptext: "✅ Look for means to try to find someone or something. 📌 For names the thing wanted. ❌ The choice “To take care of” describes a different action."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nYoung graduates often ______ jobs in big cities.",
    options: ["look over", "look after", "look into", "look for"],
    correct: "4",
    exptext: "✅ Look for fits because it means to try to find someone or something. 📌 For names the thing wanted. ❌ Look after means to take care of, so it does not fit."
  },
  17: {
    type: "concept", icon: "🔹", accent: "#c72391", pauseTimer: true,
    title: "Look forward to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to wait eagerly for something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उत्सुकता से प्रतीक्षा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">anticipate</li><li class="vc-chip">await eagerly</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">dread</li><li class="vc-chip">fear</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I <b>look forward to</b> meeting your family. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Children <b>look forward to</b> the summer holidays.</p></li><li><span class="vc-n">3</span><p class="vc-s">We <b>look forward to</b> your early reply.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/6.png" alt="Illustration of the phrasal verb look forward to: An excited child circles a date on a wall calendar with a red pencil, dreaming of balloons" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I <mark class="vc-hl">look forward to</mark> meeting your family.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nLook forward to",
    options: ["Dread", "Anticipate", "Arrange", "Remember"],
    correct: "1",
    exptext: "✅ Look forward to means to wait eagerly for something, so dread is the opposite. 📌 Forward means towards the future. ❌ Anticipate is wrong because it does not reverse this meaning."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nI ______ hearing from you soon.",
    options: ["look down on", "look back on", "look forward to", "look up to"],
    correct: "3",
    exptext: "✅ Look forward to fits because it means to wait eagerly for something. 📌 Forward means towards the future. ❌ Look back on means to remember, so it does not fit."
  },
  20: {
    type: "concept", icon: "🔹", accent: "#6e23c7", pauseTimer: true,
    title: "Look into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to investigate a matter</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">जाँच करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">investigate</li><li class="vc-chip">examine</li><li class="vc-chip">probe</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The police will <b>look into</b> the complaint. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A committee was formed to <b>look into</b> the matter.</p></li><li><span class="vc-n">3</span><p class="vc-s">I will <b>look into</b> your request today.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/7.png" alt="Illustration of the phrasal verb look into: A detective holds a large magnifying glass over a broken lock, studying footprints and writing n" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The police will <mark class="vc-hl">look into</mark> the complaint.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLook into",
    options: ["To take care of", "To investigate a matter", "To respect greatly", "To be careful"],
    correct: "2",
    exptext: "✅ Look into means to investigate a matter. 📌 Into means going deep inside the matter. ❌ The choice “To take care of” describes a different action."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nThe bank promised to ______ the error.",
    options: ["look out", "look after", "look up", "look into"],
    correct: "4",
    exptext: "✅ Look into fits because it means to investigate a matter. 📌 Into means going deep inside the matter. ❌ Look after means to take care of, so it does not fit."
  },
  23: {
    type: "concept", icon: "🔹", accent: "#2368c7", pauseTimer: true,
    title: "Look up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to search for information</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">शब्द या जानकारी खोजना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">search for</li><li class="vc-chip">find</li><li class="vc-chip">consult</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s"><b>Look up</b> the word in a dictionary. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I will <b>look</b> the train timing <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She had to <b>look up</b> his telephone number.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/8.png" alt="Illustration of the phrasal verb look up: A student runs her finger down a page of a thick dictionary under a lamp, smiling as she finds the" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q"><mark class="vc-hl">Look up</mark> the word in a dictionary.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLook up",
    options: ["To search for information", "To investigate a crime", "To take care of", "To ignore"],
    correct: "1",
    exptext: "✅ Look up means to search for information. 📌 You pull the fact up from a source. ❌ The choice “To investigate a crime” describes a different action."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nIf you do not know a word, ______ its meaning.",
    options: ["look after", "look into", "look up", "look over to"],
    correct: "3",
    exptext: "✅ Look up fits because it means to search for information. 📌 You pull the fact up from a source. ❌ Look into means to investigate, so it does not fit."
  },
  26: {
    type: "concept", icon: "🔹", accent: "#23c797", pauseTimer: true,
    title: "Make of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to think or understand about something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के बारे में राय बनाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">think of</li><li class="vc-chip">judge</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">What do you <b>make of</b> his strange behaviour? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I do not know what to <b>make of</b> this letter.</p></li><li><span class="vc-n">3</span><p class="vc-s">What did they <b>make of</b> the new plan?</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/9.png" alt="Illustration of the phrasal verb make of: A puzzled man turns an unusual letter over in his hands, rubbing his chin with question marks floa" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">What do you <mark class="vc-hl">make of</mark> his strange behaviour?</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nMake of",
    options: ["To invent a story", "To think or understand about something", "To move towards", "To compensate"],
    correct: "2",
    exptext: "✅ Make of means to think or understand about something. 📌 Of asks for your opinion. ❌ The choice “To invent a story” describes a different action."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nI could not tell what to ______ her silence.",
    options: ["make for", "make up", "make out with", "make of"],
    correct: "4",
    exptext: "✅ Make of fits because it means to think or understand about something. 📌 Of asks for your opinion. ❌ Make up means to invent, so it does not fit."
  },
  29: {
    type: "concept", icon: "🔹", accent: "#3fc723", pauseTimer: true,
    title: "Make out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to see, hear or understand with difficulty</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मुश्किल से पहचानना या समझना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">discern</li><li class="vc-chip">distinguish</li><li class="vc-chip">decipher</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">miss</li><li class="vc-chip">misread</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I could not <b>make out</b> his handwriting. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Can you <b>make out</b> that distant figure?</p></li><li><span class="vc-n">3</span><p class="vc-s">She could barely <b>make</b> the words <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/10.png" alt="Illustration of the phrasal verb make out: A man squints hard through thick morning fog, shading his eyes as he tries to recognise a faint f" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I could not <mark class="vc-hl">make out</mark> his handwriting.</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nMake out",
    options: ["Miss", "Discern", "Draw", "Repeat"],
    correct: "1",
    exptext: "✅ Make out means to see, hear or understand with difficulty, so miss is the opposite. 📌 Out means drawing the shape out of confusion. ❌ Discern is wrong because it does not reverse this meaning."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nIn the dark, we could hardly ______ the path.",
    options: ["make over", "make up", "make out", "make off"],
    correct: "3",
    exptext: "✅ Make out fits because it means to see, hear or understand with difficulty. 📌 Out means drawing the shape out of confusion. ❌ Make up means to run away, so it does not fit."
  },
  32: {
    type: "concept", icon: "🔹", accent: "#c7c023", pauseTimer: true,
    title: "Make up for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to compensate for a loss or fault</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भरपाई करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">compensate for</li><li class="vc-chip">offset</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Hard work can <b>make up for</b> lost time. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He sent flowers to <b>make up for</b> his mistake.</p></li><li><span class="vc-n">3</span><p class="vc-s">Nothing can <b>make up for</b> this loss.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/11.png" alt="Illustration of the phrasal verb make up for: A sorry boy offers a new toy to his little sister while the broken pieces of her old one lie b" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Hard work can <mark class="vc-hl">make up for</mark> lost time.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nMake up for",
    options: ["To become friends again", "To compensate for a loss or fault", "To build from a material", "To steal"],
    correct: "2",
    exptext: "✅ Make up for means to compensate for a loss or fault. 📌 It fills up the gap. ❌ The choice “To become friends again” describes a different action."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nWe must work extra hours to ______ the delay.",
    options: ["make off with", "make up with", "make out of", "make up for"],
    correct: "4",
    exptext: "✅ Make up for fits because it means to compensate for a loss or fault. 📌 It fills up the gap. ❌ Make up with means to become friends again with, so it does not fit."
  },
  35: {
    type: "concept", icon: "🔹", accent: "#c73023", pauseTimer: true,
    title: "Make over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to transfer property legally</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">संपत्ति किसी के नाम करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">transfer</li><li class="vc-chip">hand over</li><li class="vc-chip">sign over</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He will <b>make over</b> the house to his daughter. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She <b>made over</b> her land to a trust.</p></li><li><span class="vc-n">3</span><p class="vc-s">The old man <b>made</b> his property <b>over</b> to charity.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/12.png" alt="Illustration of the phrasal verb make over: An elderly man signs a property document at a desk and slides it with a set of house keys toward" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He will <mark class="vc-hl">make over</mark> the house to his daughter.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nMake over",
    options: ["To transfer property legally", "To understand", "To escape", "To invent"],
    correct: "1",
    exptext: "✅ Make over means to transfer property legally. 📌 Over to a new owner. ❌ The choice “To understand” describes a different action."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nThe landlord decided to ______ the farm to his son.",
    options: ["make off", "make out", "make over", "make up"],
    correct: "3",
    exptext: "✅ Make over fits because it means to transfer property legally. 📌 Over to a new owner. ❌ Make out means to see with difficulty, so it does not fit."
  },
  38: {
    type: "concept", icon: "🔹", accent: "#c723a6", pauseTimer: true,
    title: "Move in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to start living in a new home</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">नए घर में रहने आना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">settle in</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">move out</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We will <b>move in</b> next Sunday. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The new neighbours <b>move in</b> today.</p></li><li><span class="vc-n">3</span><p class="vc-s">They cannot <b>move in</b> until the paint dries.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/13.png" alt="Illustration of the phrasal verb move in: A happy family carries boxes and a potted plant through the open door of a new house, with a loade" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We will <mark class="vc-hl">move in</mark> next Sunday.</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nMove in",
    options: ["To leave a house", "To start living in a new home", "To be promoted", "To start a journey"],
    correct: "2",
    exptext: "✅ Move in means to start living in a new home. 📌 In means into the home. ❌ The choice “To leave a house” describes a different action."
  },
  40: {
    questext: "Select the most appropriate option to fill in the blank.\nThe flat is ready, so the tenants can ______ now.",
    options: ["move off", "move out", "move up", "move in"],
    correct: "4",
    exptext: "✅ Move in fits because it means to start living in a new home. 📌 In means into the home. ❌ Move out means to leave a home, so it does not fit."
  },
  41: {
    type: "concept", icon: "🔹", accent: "#5923c7", pauseTimer: true,
    title: "Move out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave a home permanently</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घर खाली करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">vacate</li><li class="vc-chip">leave</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">move in</li><li class="vc-chip">settle in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The tenants will <b>move out</b> in June. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He decided to <b>move out</b> of the hostel.</p></li><li><span class="vc-n">3</span><p class="vc-s">We must <b>move out</b> before the repairs begin.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/14.png" alt="Illustration of the phrasal verb move out: A young man loads the last box onto a small truck while waving goodbye to an empty house with ope" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The tenants will <mark class="vc-hl">move out</mark> in June.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nMove out",
    options: ["Move in", "Vacate", "Repair", "Rent"],
    correct: "1",
    exptext: "✅ Move out means to leave a home permanently, so move in is the opposite. 📌 Out means out of the home. ❌ Vacate is wrong because it does not reverse this meaning."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nThe owner asked us to ______ by the end of the month.",
    options: ["move up", "move in", "move out", "move on to"],
    correct: "3",
    exptext: "✅ Move out fits because it means to leave a home permanently. 📌 Out means out of the home. ❌ Move in means to start living there, so it does not fit."
  },
  44: {
    type: "concept", icon: "🔹", accent: "#237dc7", pauseTimer: true,
    title: "Move up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to rise to a higher position</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पदोन्नति पाना, ऊपर बढ़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">advance</li><li class="vc-chip">rise</li><li class="vc-chip">be promoted</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She hopes to <b>move up</b> in the company. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The team may <b>move up</b> to second place.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>move up</b> and make room for him.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/15.png" alt="Illustration of the phrasal verb move up: A smiling employee climbs a staircase whose steps lead from a small desk to a large bright office " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She hopes to <mark class="vc-hl">move up</mark> in the company.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nMove up",
    options: ["To vacate a house", "To rise to a higher position", "To enter a home", "To depart"],
    correct: "2",
    exptext: "✅ Move up means to rise to a higher position. 📌 Up means a higher level. ❌ The choice “To vacate a house” describes a different action."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nWith good results, you will ______ to a senior post.",
    options: ["move off", "move out", "move in", "move up"],
    correct: "4",
    exptext: "✅ Move up fits because it means to rise to a higher position. 📌 Up means a higher level. ❌ Move out means to vacate a home, so it does not fit."
  },
  47: {
    type: "concept", icon: "🔹", accent: "#23c782", pauseTimer: true,
    title: "Nail down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,130;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to fix or confirm something definitely</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पक्का तय करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">settle</li><li class="vc-chip">finalise</li><li class="vc-chip">confirm</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We must <b>nail down</b> the date of the wedding. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The lawyer tried to <b>nail down</b> the exact terms.</p></li><li><span class="vc-n">3</span><p class="vc-s">It is hard to <b>nail</b> him <b>down</b> to an answer.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/16.png" alt="Illustration of the phrasal verb nail down: Two planners firmly hammer a large nail through a calendar page to fix one chosen date, both smi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We must <mark class="vc-hl">nail down</mark> the date of the wedding.</p></div></div>
      </div></div>
    `
  },
  48: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nNail down",
    options: ["To fix or confirm something definitely", "To reduce the choices", "To demolish", "To postpone"],
    correct: "1",
    exptext: "✅ Nail down means to fix or confirm something definitely. 📌 A nail holds a thing firmly. ❌ The choice “To reduce the choices” describes a different action."
  },
  49: {
    questext: "Select the most appropriate option to fill in the blank.\nLet us meet to ______ the final price.",
    options: ["knock down", "narrow down", "nail down", "note down on"],
    correct: "3",
    exptext: "✅ Nail down fits because it means to fix or confirm something definitely. 📌 A nail holds a thing firmly. ❌ Narrow down means to reduce the choices, so it does not fit."
  },
  50: {
    type: "concept", icon: "🔹", accent: "#54c723", pauseTimer: true,
    title: "Narrow down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:84,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to reduce the number of choices</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विकल्प घटाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">shortlist</li><li class="vc-chip">reduce</li><li class="vc-chip">limit</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We <b>narrowed down</b> the list to three names. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Police hope to <b>narrow</b> the search <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Try to <b>narrow down</b> your choice of course.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/17.png" alt="Illustration of the phrasal verb narrow down: A woman crosses out many house pictures on a board until only two remain circled in bright gre" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We <mark class="vc-hl">narrowed down</mark> the list to three names.</p></div></div>
      </div></div>
    `
  },
  51: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nNarrow down",
    options: ["To fix a date", "To reduce the number of choices", "To write on paper", "To demolish"],
    correct: "2",
    exptext: "✅ Narrow down means to reduce the number of choices. 📌 The wide field becomes narrow. ❌ The choice “To fix a date” describes a different action."
  },
  52: {
    questext: "Select the most appropriate option to fill in the blank.\nThe panel will ______ the candidates to five.",
    options: ["knock down", "nail down", "note down", "narrow down"],
    correct: "4",
    exptext: "✅ Narrow down fits because it means to reduce the number of choices. 📌 The wide field becomes narrow. ❌ Nail down means to fix definitely, so it does not fit."
  },
  53: {
    type: "concept", icon: "🔹", accent: "#c7ab23", pauseTimer: true,
    title: "Part with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,171,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to give away something you value</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कीमती चीज़ से अलग होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">give up</li><li class="vc-chip">relinquish</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep</li><li class="vc-chip">retain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She did not want to <b>part with</b> her old doll. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He refused to <b>part with</b> a single rupee.</p></li><li><span class="vc-n">3</span><p class="vc-s">It is painful to <b>part with</b> family land.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/18.png" alt="Illustration of the phrasal verb part with: A tearful girl slowly hands her favourite old teddy bear to a smaller child, holding one paw a m" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She did not want to <mark class="vc-hl">part with</mark> her old doll.</p></div></div>
      </div></div>
    `
  },
  54: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPart with",
    options: ["Keep", "Relinquish", "Admire", "Count"],
    correct: "1",
    exptext: "✅ Part with means to give away something you value, so keep is the opposite. 📌 You part company with a thing. ❌ Relinquish is wrong because it does not reverse this meaning."
  },
  55: {
    questext: "Select the most appropriate option to fill in the blank.\nMisers hate to ______ their money.",
    options: ["pass by", "part from", "part with", "pick on"],
    correct: "3",
    exptext: "✅ Part with fits because it means to give away something you value. 📌 You part company with a thing. ❌ Part from means to go past, so it does not fit."
  },
  56: {
    type: "concept", icon: "🔹", accent: "#c7232b", pauseTimer: true,
    title: "Pass around",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,43;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to give something to each person in turn</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बारी-बारी से सबको देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">circulate</li><li class="vc-chip">hand round</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>pass around</b> the biscuits. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The teacher asked us to <b>pass</b> the coin <b>around</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">They will <b>pass around</b> a list for signatures.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/19.png" alt="Illustration of the phrasal verb pass around: Friends sitting in a circle hand a plate of snacks from one to the next, laughing as each take" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">pass around</mark> the biscuits.</p></div></div>
      </div></div>
    `
  },
  57: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPass around",
    options: ["To die", "To give something to each person in turn", "To go past", "To faint"],
    correct: "2",
    exptext: "✅ Pass around means to give something to each person in turn. 📌 Around the circle. ❌ The choice “To die” describes a different action."
  },
  58: {
    questext: "Select the most appropriate option to fill in the blank.\nKindly ______ these leaflets to everyone present.",
    options: ["pass out", "pass away", "pass by", "pass around"],
    correct: "4",
    exptext: "✅ Pass around fits because it means to give something to each person in turn. 📌 Around the circle. ❌ Pass away means to die, so it does not fit."
  },
  59: {
    type: "concept", icon: "🔹", accent: "#c723bb", pauseTimer: true,
    title: "Pass away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,187;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to die, said politely</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">स्वर्गवास होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">die</li><li class="vc-chip">expire</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Her grandfather <b>passed away</b> last winter. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The poet <b>passed away</b> in his sleep.</p></li><li><span class="vc-n">3</span><p class="vc-s">We were sad to hear he had <b>passed away</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/20.png" alt="Illustration of the phrasal verb pass away: A family stands quietly with folded hands before a garlanded photograph of an elderly man, with " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Her grandfather <mark class="vc-hl">passed away</mark> last winter.</p></div></div>
      </div></div>
    `
  },
  60: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPass away",
    options: ["To die, said politely", "To go past", "To give to another", "To leave college"],
    correct: "1",
    exptext: "✅ Pass away means to die, said politely. 📌 A gentle way to say die. ❌ The choice “To go past” describes a different action."
  },
  61: {
    questext: "Select the most appropriate option to fill in the blank.\nHe was very old when he chose no treatment and waited to ______ peacefully.",
    options: ["pass on to", "pass by", "pass away", "pass out of"],
    correct: "3",
    exptext: "✅ Pass away fits because it means to die, said politely. 📌 A gentle way to say die. ❌ Pass by means to go past, so it does not fit."
  },
  62: {
    type: "concept", icon: "🔹", accent: "#4423c7", pauseTimer: true,
    title: "Pass by",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:68,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to go past something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पास से गुज़रना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">go past</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li><li class="vc-chip">halt</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I <b>pass by</b> the temple every morning. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Many buses <b>pass by</b> without stopping.</p></li><li><span class="vc-n">3</span><p class="vc-s">She watched the procession <b>pass by</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/21.png" alt="Illustration of the phrasal verb pass by: A man on a roadside bench watches a cyclist, a bus and a cow move steadily past him one after anot" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I <mark class="vc-hl">pass by</mark> the temple every morning.</p></div></div>
      </div></div>
    `
  },
  63: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPass by",
    options: ["To die", "To go past something", "To faint", "To be accepted as"],
    correct: "2",
    exptext: "✅ Pass by means to go past something. 📌 By means alongside. ❌ The choice “To die” describes a different action."
  },
  64: {
    questext: "Select the most appropriate option to fill in the blank.\nWe often ______ your house on our walk.",
    options: ["pass for", "pass away", "pass out", "pass by"],
    correct: "4",
    exptext: "✅ Pass by fits because it means to go past something. 📌 By means alongside. ❌ Pass away means to die, so it does not fit."
  },
  65: {
    type: "concept", icon: "🔹", accent: "#2392c7", pauseTimer: true,
    title: "Pass off as",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,146,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make people believe something false</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">असली बताकर धोखा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">disguise as</li><li class="vc-chip">present as</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He tried to <b>pass off</b> glass <b>as</b> diamond. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The trader <b>passed off</b> cheap tea <b>as</b> premium tea.</p></li><li><span class="vc-n">3</span><p class="vc-s">She could not <b>pass</b> herself <b>off as</b> a doctor.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/22.png" alt="Illustration of the phrasal verb pass off as: A sly seller shows a shiny piece of glass in a velvet box to a buyer, while a hidden sack hold" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He tried to <mark class="vc-hl">pass off</mark> glass <mark class="vc-hl">as</mark> diamond.</p></div></div>
      </div></div>
    `
  },
  66: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPass off as",
    options: ["To make people believe something false", "To give to another", "To faint", "To ignore"],
    correct: "1",
    exptext: "✅ Pass off as means to make people believe something false. 📌 The fake passes as the real thing. ❌ The choice “To give to another” describes a different action."
  },
  67: {
    questext: "Select the most appropriate option to fill in the blank.\nThe cheat painted a copy, hoping to ______ a genuine work.",
    options: ["pass it out to", "pass it on to", "pass it off as", "pass it over to"],
    correct: "3",
    exptext: "✅ Pass it off as fits because it means to make people believe something false. 📌 The fake passes as the real thing. ❌ Pass it on to means to hand something onward, so it does not fit."
  },
  68: {
    type: "concept", icon: "🔹", accent: "#23c76d", pauseTimer: true,
    title: "Pass on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,109;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to give information or things to another</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आगे पहुँचाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">convey</li><li class="vc-chip">transmit</li><li class="vc-chip">relay</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>pass on</b> my greetings to your parents. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I will <b>pass</b> the message <b>on</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Parents <b>pass on</b> their values to children.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/23.png" alt="Illustration of the phrasal verb pass on: A boy whispers a message into the ear of a friend, who turns to whisper it to the next in a line." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">pass on</mark> my greetings to your parents.</p></div></div>
      </div></div>
    `
  },
  69: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPass on",
    options: ["To faint", "To give information or things to another", "To go past", "To miss a chance"],
    correct: "2",
    exptext: "✅ Pass on means to give information or things to another. 📌 On means further along. ❌ The choice “To faint” describes a different action."
  },
  70: {
    questext: "Select the most appropriate option to fill in the blank.\nCould you ______ this news to your brother?",
    options: ["pass up", "pass out", "pass by", "pass on"],
    correct: "4",
    exptext: "✅ Pass on fits because it means to give information or things to another. 📌 On means further along. ❌ Pass out means to faint, so it does not fit."
  },
  71: {
    type: "concept", icon: "🔹", accent: "#69c723", pauseTimer: true,
    title: "Pick on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:105,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to treat someone unfairly again and again</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">तंग करना, निशाना बनाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">bully</li><li class="vc-chip">harass</li><li class="vc-chip">target</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">praise</li><li class="vc-chip">protect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Bigger boys often <b>pick on</b> the new student. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Why do you always <b>pick on</b> me?</p></li><li><span class="vc-n">3</span><p class="vc-s">The manager should not <b>pick on</b> one worker.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/24.png" alt="Illustration of the phrasal verb pick on: A large boy points and laughs at a small timid classmate who clutches his bag and looks down sadly" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Bigger boys often <mark class="vc-hl">pick on</mark> the new student.</p></div></div>
      </div></div>
    `
  },
  72: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPick on",
    options: ["Praise", "Bully", "Teach", "Follow"],
    correct: "1",
    exptext: "✅ Pick on means to treat someone unfairly again and again, so praise is the opposite. 📌 He keeps choosing one target. ❌ Bully is wrong because it does not reverse this meaning."
  },
  73: {
    questext: "Select the most appropriate option to fill in the blank.\nIt is cowardly to ______ someone weaker.",
    options: ["pick out", "pick up", "pick on", "pick at"],
    correct: "3",
    exptext: "✅ Pick on fits because it means to treat someone unfairly again and again. 📌 He keeps choosing one target. ❌ Pick up means to collect, so it does not fit."
  },
  74: {
    type: "concept", icon: "🔹", accent: "#c79623", pauseTimer: true,
    title: "Pick out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,150,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to choose or recognise from a group</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छाँटना, पहचानना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">select</li><li class="vc-chip">choose</li><li class="vc-chip">identify</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Help me <b>pick out</b> a gift for Mother. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I could <b>pick</b> him <b>out</b> in the crowd.</p></li><li><span class="vc-n">3</span><p class="vc-s">She will <b>pick out</b> the ripe mangoes.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/25.png" alt="Illustration of the phrasal verb pick out: A woman carefully lifts one bright ripe mango out of a large basket full of green ones, smiling w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Help me <mark class="vc-hl">pick out</mark> a gift for Mother.</p></div></div>
      </div></div>
    `
  },
  75: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPick out",
    options: ["To harass", "To choose or recognise from a group", "To lift or learn", "To remove by plucking"],
    correct: "2",
    exptext: "✅ Pick out means to choose or recognise from a group. 📌 Out means taken from the group. ❌ The choice “To harass” describes a different action."
  },
  76: {
    questext: "Select the most appropriate option to fill in the blank.\nCan you ______ your bag from this pile?",
    options: ["pick off", "pick on", "pick up", "pick out"],
    correct: "4",
    exptext: "✅ Pick out fits because it means to choose or recognise from a group. 📌 Out means taken from the group. ❌ Pick on means to harass, so it does not fit."
  },
  77: {
    type: "concept", icon: "🔹", accent: "#c72340", pauseTimer: true,
    title: "Pick up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,64;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to lift something or learn it easily</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उठाना, सीख लेना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">lift</li><li class="vc-chip">collect</li><li class="vc-chip">learn</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">put down</li><li class="vc-chip">drop</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>pick up</b> the fallen papers. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Children quickly <b>pick up</b> new languages.</p></li><li><span class="vc-n">3</span><p class="vc-s">I will <b>pick</b> you <b>up</b> at six.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/26.png" alt="Illustration of the phrasal verb pick up: A helpful boy bends to lift scattered papers from the floor while a grateful teacher holds the rem" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">pick up</mark> the fallen papers.</p></div></div>
      </div></div>
    `
  },
  78: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPick up",
    options: ["Put down", "Lift", "Sweep", "Sort"],
    correct: "1",
    exptext: "✅ Pick up means to lift something or learn it easily, so put down is the opposite. 📌 Up means into your hands or mind. ❌ Lift is wrong because it does not reverse this meaning."
  },
  79: {
    questext: "Select the most appropriate option to fill in the blank.\nShe managed to ______ some Tamil during her stay.",
    options: ["pick out", "pick on", "pick up", "pick at"],
    correct: "3",
    exptext: "✅ Pick up fits because it means to lift something or learn it easily. 📌 Up means into your hands or mind. ❌ Pick on means to harass, so it does not fit."
  },
  80: {
    type: "concept", icon: "🔹", accent: "#bf23c7", pauseTimer: true,
    title: "Play around",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:191,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to behave in a silly or careless way</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खिलवाड़ करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fool around</li><li class="vc-chip">mess about</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>play around</b> with electric wires. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The boys <b>play around</b> instead of studying.</p></li><li><span class="vc-n">3</span><p class="vc-s">Stop <b>playing around</b> and finish your work.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/27.png" alt="Illustration of the phrasal verb play around: Two boys make funny faces and toss paper balls in a classroom while their open books lie ignor" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">play around</mark> with electric wires.</p></div></div>
      </div></div>
    `
  },
  81: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPlay around",
    options: ["To flatter someone", "To behave in a silly or careless way", "To make seem less important", "To replay"],
    correct: "2",
    exptext: "✅ Play around means to behave in a silly or careless way. 📌 Around means without a purpose. ❌ The choice “To flatter someone” describes a different action."
  },
  82: {
    questext: "Select the most appropriate option to fill in the blank.\nThis is serious work, so please do not ______.",
    options: ["play back", "play up to", "play down", "play around"],
    correct: "4",
    exptext: "✅ Play around fits because it means to behave in a silly or careless way. 📌 Around means without a purpose. ❌ Play up to means to make something seem unimportant, so it does not fit."
  },
  83: {
    type: "concept", icon: "🔹", accent: "#2f23c7", pauseTimer: true,
    title: "Point out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:47,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to draw attention to something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ध्यान दिलाना, बताना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">indicate</li><li class="vc-chip">mention</li><li class="vc-chip">highlight</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hide</li><li class="vc-chip">conceal</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She was quick to <b>point out</b> the error. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Let me <b>point out</b> one important fact.</p></li><li><span class="vc-n">3</span><p class="vc-s">The guide will <b>point</b> the fort <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/28.png" alt="Illustration of the phrasal verb point out: A girl places her finger on a mistake in a large sum on the board while her teacher looks impres" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She was quick to <mark class="vc-hl">point out</mark> the error.</p></div></div>
      </div></div>
    `
  },
  84: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPoint out",
    options: ["Hide", "Indicate", "Solve", "Copy"],
    correct: "1",
    exptext: "✅ Point out means to draw attention to something, so hide is the opposite. 📌 A pointing finger shows it. ❌ Indicate is wrong because it does not reverse this meaning."
  },
  85: {
    questext: "Select the most appropriate option to fill in the blank.\nI must ______ that the bill is wrong.",
    options: ["pick out", "point at", "point out", "put out"],
    correct: "3",
    exptext: "✅ Point out fits because it means to draw attention to something. 📌 A pointing finger shows it. ❌ Point at means to choose from a group, so it does not fit."
  },
  86: {
    type: "concept", icon: "🔹", accent: "#23a7c7", pauseTimer: true,
    title: "Pour in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,167,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to arrive in large numbers</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भारी संख्या में आना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">flood in</li><li class="vc-chip">stream in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Donations began to <b>pour in</b> after the flood. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Complaints <b>pour in</b> every Monday.</p></li><li><span class="vc-n">3</span><p class="vc-s">Greetings started to <b>pour in</b> from friends.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/29.png" alt="Illustration of the phrasal verb pour in: A surprised clerk sits at a desk as hundreds of letters tumble through the door and window, fillin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Donations began to <mark class="vc-hl">pour in</mark> after the flood.</p></div></div>
      </div></div>
    `
  },
  87: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPour in",
    options: ["To express feelings", "To arrive in large numbers", "To install", "To arrive at a station"],
    correct: "2",
    exptext: "✅ Pour in means to arrive in large numbers. 📌 Like water flowing in. ❌ The choice “To express feelings” describes a different action."
  },
  88: {
    questext: "Select the most appropriate option to fill in the blank.\nAfter the announcement, applications began to ______.",
    options: ["pull in", "pour out", "put in", "pour in"],
    correct: "4",
    exptext: "✅ Pour in fits because it means to arrive in large numbers. 📌 Like water flowing in. ❌ Pour out means to express freely, so it does not fit."
  },
  89: {
    type: "concept", icon: "🔹", accent: "#23c758", pauseTimer: true,
    title: "Pull down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,88;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to demolish a building</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">इमारत गिराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">demolish</li><li class="vc-chip">knock down</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">build</li><li class="vc-chip">erect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The council will <b>pull down</b> the unsafe house. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">They <b>pulled</b> the old cinema <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Why did they <b>pull down</b> that wall?</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/30.png" alt="Illustration of the phrasal verb pull down: A yellow machine tears down the wall of an old building as dust rises and workers in helmets wat" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The council will <mark class="vc-hl">pull down</mark> the unsafe house.</p></div></div>
      </div></div>
    `
  },
  90: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPull down",
    options: ["Build", "Demolish", "Repair", "Paint"],
    correct: "1",
    exptext: "✅ Pull down means to demolish a building, so build is the opposite. 📌 Down to the ground. ❌ Demolish is wrong because it does not reverse this meaning."
  },
  91: {
    questext: "Select the most appropriate option to fill in the blank.\nThe owner plans to ______ the old shed.",
    options: ["pull through", "pull off", "pull down", "pull up"],
    correct: "3",
    exptext: "✅ Pull down fits because it means to demolish a building. 📌 Down to the ground. ❌ Pull off means to succeed in something hard, so it does not fit."
  },
  92: {
    type: "concept", icon: "🔹", accent: "#7ec723", pauseTimer: true,
    title: "Pull off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:126,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to succeed in something difficult</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कठिन काम कर दिखाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">accomplish</li><li class="vc-chip">achieve</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The team managed to <b>pull off</b> a surprise win. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She <b>pulled</b> the difficult deal <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Nobody thought he could <b>pull off</b> such a feat.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/31.png" alt="Illustration of the phrasal verb pull off: An acrobat lands perfectly on a thin rope after a daring leap, while the amazed crowd below claps" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The team managed to <mark class="vc-hl">pull off</mark> a surprise win.</p></div></div>
      </div></div>
    `
  },
  93: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPull off",
    options: ["To withdraw", "To succeed in something difficult", "To scold or stop", "To demolish"],
    correct: "2",
    exptext: "✅ Pull off means to succeed in something difficult. 📌 You pull success out of difficulty. ❌ The choice “To withdraw” describes a different action."
  },
  94: {
    questext: "Select the most appropriate option to fill in the blank.\nAgainst all odds, the young team managed to ______ a victory.",
    options: ["pull down", "pull out", "pull up", "pull off"],
    correct: "4",
    exptext: "✅ Pull off fits because it means to succeed in something difficult. 📌 You pull success out of difficulty. ❌ Pull out means to withdraw, so it does not fit."
  },
  95: {
    type: "concept", icon: "🔹", accent: "#c78123", pauseTimer: true,
    title: "Pull out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,129,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to withdraw from an activity or deal</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हट जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">withdraw</li><li class="vc-chip">back out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">join</li><li class="vc-chip">enter</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The sponsor may <b>pull out</b> of the event. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Two players had to <b>pull out</b> injured.</p></li><li><span class="vc-n">3</span><p class="vc-s">The troops began to <b>pull out</b> of the region.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/32.png" alt="Illustration of the phrasal verb pull out: A player in sports clothes walks off the field with a bandaged ankle as his teammates watch with " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The sponsor may <mark class="vc-hl">pull out</mark> of the event.</p></div></div>
      </div></div>
    `
  },
  96: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPull out",
    options: ["Join", "Withdraw", "Invest", "Compete"],
    correct: "1",
    exptext: "✅ Pull out means to withdraw from an activity or deal, so join is the opposite. 📌 Out means leaving. ❌ Withdraw is wrong because it does not reverse this meaning."
  },
  97: {
    questext: "Select the most appropriate option to fill in the blank.\nThe company decided to ______ of the project.",
    options: ["pull up", "pull off", "pull out", "pull through"],
    correct: "3",
    exptext: "✅ Pull out fits because it means to withdraw from an activity or deal. 📌 Out means leaving. ❌ Pull off means to succeed, so it does not fit."
  },
  98: {
    type: "concept", icon: "🔹", accent: "#c72355", pauseTimer: true,
    title: "Pull through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,85;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to recover from a serious illness or difficulty</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">संकट या बीमारी से उबरना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">recover</li><li class="vc-chip">survive</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The doctors hope he will <b>pull through</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The firm managed to <b>pull through</b> the slump.</p></li><li><span class="vc-n">3</span><p class="vc-s">With care, she will <b>pull through</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/33.png" alt="Illustration of the phrasal verb pull through: A patient sits up smiling in a hospital bed, taking his first spoon of food as his relieved f" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The doctors hope he will <mark class="vc-hl">pull through</mark>.</p></div></div>
      </div></div>
    `
  },
  99: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPull through",
    options: ["To demolish", "To recover from a serious illness or difficulty", "To withdraw", "To stop"],
    correct: "2",
    exptext: "✅ Pull through means to recover from a serious illness or difficulty. 📌 Through to the safe side. ❌ The choice “To demolish” describes a different action."
  },
  100: {
    questext: "Select the most appropriate option to fill in the blank.\nHe was very ill, but we believed he would ______.",
    options: ["pull up", "pull down", "pull out", "pull through"],
    correct: "4",
    exptext: "✅ Pull through fits because it means to recover from a serious illness or difficulty. 📌 Through to the safe side. ❌ Pull down means to withdraw, so it does not fit."
  },
  101: {
    type: "concept", icon: "🔹", accent: "#aa23c7", pauseTimer: true,
    title: "Pull up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:170,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop a vehicle</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">गाड़ी रोकना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">stop</li><li class="vc-chip">halt</li><li class="vc-chip">draw up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">set off</li><li class="vc-chip">move off</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The taxi will <b>pull up</b> at the gate. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A police van <b>pulled up</b> beside us.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>pull up</b> near the chemist.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/34.png" alt="Illustration of the phrasal verb pull up: A yellow taxi slows to a halt beside a waiting passenger who holds a suitcase and raises his hand " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The taxi will <mark class="vc-hl">pull up</mark> at the gate.</p></div></div>
      </div></div>
    `
  },
  102: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPull up",
    options: ["Set off", "Halt", "Turn", "Park"],
    correct: "1",
    exptext: "✅ Pull up means to stop a vehicle, so set off is the opposite. 📌 Think of the reins pulled up. ❌ Halt is wrong because it does not reverse this meaning."
  },
  103: {
    questext: "Select the most appropriate option to fill in the blank.\nThe driver was told to ______ near the signal.",
    options: ["pull out", "pull off", "pull up", "pull through"],
    correct: "3",
    exptext: "✅ Pull up fits because it means to stop a vehicle. 📌 Think of the reins pulled up. ❌ Pull off means to succeed, so it does not fit."
  },
  104: {
    type: "concept", icon: "🔹", accent: "#232cc7", pauseTimer: true,
    title: "Put aside",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,44,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to save or ignore for now</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बचाकर रखना, अलग रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">set aside</li><li class="vc-chip">save</li><li class="vc-chip">reserve</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We <b>put aside</b> money every month. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Let us <b>put</b> our quarrel <b>aside</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She <b>put aside</b> her work to help him.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/35.png" alt="Illustration of the phrasal verb put aside: Two neighbours shake hands after placing a heap of papers marked by scribbles onto a side shelf," loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We <mark class="vc-hl">put aside</mark> money every month.</p></div></div>
      </div></div>
    `
  },
  105: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPut aside",
    options: ["To extinguish", "To save or ignore for now", "To accommodate", "To install"],
    correct: "2",
    exptext: "✅ Put aside means to save or ignore for now. 📌 Aside means out of the way. ❌ The choice “To extinguish” describes a different action."
  },
  106: {
    questext: "Select the most appropriate option to fill in the blank.\nFor the sake of the family, ______ your differences.",
    options: ["put in", "put out", "put up", "put aside"],
    correct: "4",
    exptext: "✅ Put aside fits because it means to save or ignore for now. 📌 Aside means out of the way. ❌ Put out means to extinguish, so it does not fit."
  },
  107: {
    type: "concept", icon: "🔹", accent: "#23bcc7", pauseTimer: true,
    title: "Put away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,188,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to keep something in its proper place</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सँभालकर रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">store</li><li class="vc-chip">tidy away</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">take out</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>put away</b> your toys. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She <b>put</b> the woollen clothes <b>away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s"><b>Put away</b> your phone during dinner.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/36.png" alt="Illustration of the phrasal verb put away: A child happily places toy cars and blocks into a wooden box, leaving the floor of the room perfe" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">put away</mark> your toys.</p></div></div>
      </div></div>
    `
  },
  108: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPut away",
    options: ["Take out", "Store", "Clean", "Count"],
    correct: "1",
    exptext: "✅ Put away means to keep something in its proper place, so take out is the opposite. 📌 Away means out of sight. ❌ Store is wrong because it does not reverse this meaning."
  },
  109: {
    questext: "Select the most appropriate option to fill in the blank.\nAfter cooking, ______ the spices in the cupboard.",
    options: ["put out", "put off", "put away", "put up"],
    correct: "3",
    exptext: "✅ Put away fits because it means to keep something in its proper place. 📌 Away means out of sight. ❌ Put off means to postpone, so it does not fit."
  },
  110: {
    type: "concept", icon: "🔹", accent: "#23c743", pauseTimer: true,
    title: "Put forward",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,67;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to suggest an idea for discussion</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">प्रस्ताव रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">propose</li><li class="vc-chip">suggest</li><li class="vc-chip">present</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She <b>put forward</b> a useful plan. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The members <b>put</b> his name <b>forward</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">May I <b>put forward</b> another view?</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/37.png" alt="Illustration of the phrasal verb put forward: A confident young man at a meeting places a chart in the middle of the table as colleagues lea" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She <mark class="vc-hl">put forward</mark> a useful plan.</p></div></div>
      </div></div>
    `
  },
  111: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPut forward",
    options: ["To postpone", "To suggest an idea for discussion", "To extinguish", "To tolerate"],
    correct: "2",
    exptext: "✅ Put forward means to suggest an idea for discussion. 📌 Forward means before everyone. ❌ The choice “To postpone” describes a different action."
  },
  112: {
    questext: "Select the most appropriate option to fill in the blank.\nThe committee will ______ a new proposal.",
    options: ["put up with", "put off", "put out", "put forward"],
    correct: "4",
    exptext: "✅ Put forward fits because it means to suggest an idea for discussion. 📌 Forward means before everyone. ❌ Put off means to postpone, so it does not fit."
  },
  113: {
    type: "concept", icon: "🔹", accent: "#93c723", pauseTimer: true,
    title: "Put in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:147,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to install or devote effort</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लगाना, परिश्रम करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">install</li><li class="vc-chip">contribute</li><li class="vc-chip">invest</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">remove</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We will <b>put in</b> a new water tank. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She <b>puts in</b> eight hours of study.</p></li><li><span class="vc-n">3</span><p class="vc-s">They <b>put</b> a lift <b>in</b> last year.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/38.png" alt="Illustration of the phrasal verb put in: A smiling electrician fixes a new ceiling fan in a bright room while the family watches from below." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We will <mark class="vc-hl">put in</mark> a new water tank.</p></div></div>
      </div></div>
    `
  },
  114: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPut in",
    options: ["Remove", "Install", "Repair", "Paint"],
    correct: "1",
    exptext: "✅ Put in means to install or devote effort, so remove is the opposite. 📌 In means placed inside. ❌ Install is wrong because it does not reverse this meaning."
  },
  115: {
    questext: "Select the most appropriate option to fill in the blank.\nTo succeed, you must ______ a lot of effort.",
    options: ["put out", "put off", "put in", "put down"],
    correct: "3",
    exptext: "✅ Put in fits because it means to install or devote effort. 📌 In means placed inside. ❌ Put off means to postpone, so it does not fit."
  },
  116: {
    type: "concept", icon: "🔹", accent: "#c76c23", pauseTimer: true,
    title: "Put out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,108,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to extinguish a fire or light</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आग या बत्ती बुझाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">extinguish</li><li class="vc-chip">quench</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">light</li><li class="vc-chip">kindle</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Firemen <b>put out</b> the blaze quickly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s"><b>Put</b> the lamp <b>out</b> before sleeping.</p></li><li><span class="vc-n">3</span><p class="vc-s">He used sand to <b>put out</b> the flames.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/39.png" alt="Illustration of the phrasal verb put out: A fireman aims a strong jet of water at flames leaping from a shop window, with smoke rising into " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Firemen <mark class="vc-hl">put out</mark> the blaze quickly.</p></div></div>
      </div></div>
    `
  },
  117: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPut out",
    options: ["To give shelter", "To extinguish a fire or light", "To postpone", "To wear"],
    correct: "2",
    exptext: "✅ Put out means to extinguish a fire or light. 📌 Out means the flame is gone. ❌ The choice “To give shelter” describes a different action."
  },
  118: {
    questext: "Select the most appropriate option to fill in the blank.\nUse a wet blanket to ______ the fire.",
    options: ["put on", "put up", "put off", "put out"],
    correct: "4",
    exptext: "✅ Put out fits because it means to extinguish a fire or light. 📌 Out means the flame is gone. ❌ Put up means to give shelter, so it does not fit."
  },
  119: {
    type: "concept", icon: "🔹", accent: "#c7236a", pauseTimer: true,
    title: "Put up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,106;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to build something or give shelter</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खड़ा करना, ठहराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">erect</li><li class="vc-chip">build</li><li class="vc-chip">accommodate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">pull down</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">They will <b>put up</b> a tent in the field. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We can <b>put</b> you <b>up</b> for the night.</p></li><li><span class="vc-n">3</span><p class="vc-s">Workers <b>put up</b> a new fence.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/40.png" alt="Illustration of the phrasal verb put up: Cheerful villagers raise the poles of a large colourful tent in an open field while a child carries" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">They will <mark class="vc-hl">put up</mark> a tent in the field.</p></div></div>
      </div></div>
    `
  },
  120: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nPut up",
    options: ["Pull down", "Erect", "Decorate", "Sell"],
    correct: "1",
    exptext: "✅ Put up means to build something or give shelter, so pull down is the opposite. 📌 Up means standing. ❌ Erect is wrong because it does not reverse this meaning."
  },
  121: {
    questext: "Select the most appropriate option to fill in the blank.\nThe club plans to ______ a new hall.",
    options: ["put off", "put out", "put up", "put down"],
    correct: "3",
    exptext: "✅ Put up fits because it means to build something or give shelter. 📌 Up means standing. ❌ Put out means to extinguish, so it does not fit."
  },
  122: {
    type: "concept", icon: "🔹", accent: "#9523c7", pauseTimer: true,
    title: "Put up with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:149,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to tolerate something unpleasant</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सहन करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">tolerate</li><li class="vc-chip">endure</li><li class="vc-chip">bear</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I cannot <b>put up with</b> this noise. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She has to <b>put up with</b> a rude neighbour.</p></li><li><span class="vc-n">3</span><p class="vc-s">How do you <b>put up with</b> such heat?</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/41.png" alt="Illustration of the phrasal verb put up with: A patient man tries to read with his fingers in his ears while a neighbour beats a loud drum b" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I cannot <mark class="vc-hl">put up with</mark> this noise.</p></div></div>
      </div></div>
    `
  },
  123: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPut up with",
    options: ["To apply for", "To tolerate something unpleasant", "To stay at", "To attribute to"],
    correct: "2",
    exptext: "✅ Put up with means to tolerate something unpleasant. 📌 You bear it with patience. ❌ The choice “To apply for” describes a different action."
  },
  124: {
    questext: "Select the most appropriate option to fill in the blank.\nTeachers should not have to ______ bad behaviour.",
    options: ["put down to", "put in for", "put up at", "put up with"],
    correct: "4",
    exptext: "✅ Put up with fits because it means to tolerate something unpleasant. 📌 You bear it with patience. ❌ Put in for means to apply for, so it does not fit."
  },
  125: {
    type: "concept", icon: "🔹", accent: "#2341c7", pauseTimer: true,
    title: "Queue up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,65,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stand in a line and wait</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कतार में लगना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">line up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">disperse</li><li class="vc-chip">scatter</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">People <b>queue up</b> early for tickets. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We had to <b>queue up</b> outside the bank.</p></li><li><span class="vc-n">3</span><p class="vc-s">Pupils <b>queue up</b> for their lunch.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/42.png" alt="Illustration of the phrasal verb queue up: A long neat line of people waits patiently outside a cinema ticket window, the first one handing " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">People <mark class="vc-hl">queue up</mark> early for tickets.</p></div></div>
      </div></div>
    `
  },
  126: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nQueue up",
    options: ["Disperse", "Line up", "Rush", "Pay"],
    correct: "1",
    exptext: "✅ Queue up means to stand in a line and wait, so disperse is the opposite. 📌 A queue is a waiting line. ❌ Line up is wrong because it does not reverse this meaning."
  },
  127: {
    questext: "Select the most appropriate option to fill in the blank.\nDevotees ______ before the temple gates open.",
    options: ["cue in", "queue off", "queue up", "give up"],
    correct: "3",
    exptext: "✅ Queue up fits because it means to stand in a line and wait. 📌 A queue is a waiting line. ❌ Queue off means to surrender, so it does not fit."
  },
  128: {
    type: "concept", icon: "🔹", accent: "#23c7be", pauseTimer: true,
    title: "Rely on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,190;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to depend on someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भरोसा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">depend on</li><li class="vc-chip">count on</li><li class="vc-chip">trust</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">doubt</li><li class="vc-chip">distrust</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">You can <b>rely on</b> me for help. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Farmers <b>rely on</b> the monsoon.</p></li><li><span class="vc-n">3</span><p class="vc-s">We <b>rely on</b> this old clock.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/43.png" alt="Illustration of the phrasal verb rely on: A small child jumps confidently from a step into the strong open arms of her smiling father below." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">You can <mark class="vc-hl">rely on</mark> me for help.</p></div></div>
      </div></div>
    `
  },
  129: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nRely on",
    options: ["To doubt someone", "To depend on someone or something", "To borrow money", "To visit a place"],
    correct: "2",
    exptext: "✅ Rely on means to depend on someone or something. 📌 You rest your weight on someone. ❌ The choice “To doubt someone” describes a different action."
  },
  130: {
    questext: "Select the most appropriate option to fill in the blank.\nIn an emergency, we ______ our neighbours.",
    options: ["take on", "call off", "turn on", "rely on"],
    correct: "4",
    exptext: "✅ Rely on fits because it means to depend on someone or something. 📌 You rest your weight on someone. ❌ Call off means to attack or challenge, so it does not fit."
  },
  131: {
    type: "concept", icon: "🔹", accent: "#23c72e", pauseTimer: true,
    title: "Rule out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,46;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to exclude a possibility</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">संभावना को नकारना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">exclude</li><li class="vc-chip">eliminate</li><li class="vc-chip">dismiss</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">include</li><li class="vc-chip">consider</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Doctors <b>ruled out</b> any serious disease. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We cannot <b>rule out</b> rain today.</p></li><li><span class="vc-n">3</span><p class="vc-s">Police have not <b>ruled</b> him <b>out</b>.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/44.png" alt="Illustration of the phrasal verb rule out: A detective draws a firm red line across one suspect photograph on a board, leaving two others st" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Doctors <mark class="vc-hl">ruled out</mark> any serious disease.</p></div></div>
      </div></div>
    `
  },
  132: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nRule out",
    options: ["Include", "Exclude", "Predict", "Measure"],
    correct: "1",
    exptext: "✅ Rule out means to exclude a possibility, so include is the opposite. 📌 A ruled line strikes it out. ❌ Exclude is wrong because it does not reverse this meaning."
  },
  133: {
    questext: "Select the most appropriate option to fill in the blank.\nExperts do not ______ another earthquake.",
    options: ["run out", "rule over", "rule out", "roll out"],
    correct: "3",
    exptext: "✅ Rule out fits because it means to exclude a possibility. 📌 A ruled line strikes it out. ❌ Rule over means to have no more left, so it does not fit."
  },
  134: {
    type: "concept", icon: "🔹", accent: "#a8c723", pauseTimer: true,
    title: "Run away from",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:168,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to escape from a place or avoid a problem</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">से भागना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">flee from</li><li class="vc-chip">escape</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">face</li><li class="vc-chip">confront</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>run away from</b> your duties. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The boy tried to <b>run away from</b> home.</p></li><li><span class="vc-n">3</span><p class="vc-s">Deer <b>run away from</b> loud noises.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/45.png" alt="Illustration of the phrasal verb run away from: A frightened boy sprints away from a large pile of school work that seems to chase him down " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">run away from</mark> your duties.</p></div></div>
      </div></div>
    `
  },
  135: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nRun away from",
    options: ["To meet by chance", "To escape from a place or avoid a problem", "To chase", "To hit with a vehicle"],
    correct: "2",
    exptext: "✅ Run away from means to escape from a place or avoid a problem. 📌 Away from the thing feared. ❌ The choice “To meet by chance” describes a different action."
  },
  136: {
    questext: "Select the most appropriate option to fill in the blank.\nBrave people do not ______ difficulties.",
    options: ["run over", "run into", "run after", "run away from"],
    correct: "4",
    exptext: "✅ Run away from fits because it means to escape from a place or avoid a problem. 📌 Away from the thing feared. ❌ Run into means to meet by chance, so it does not fit."
  },
  137: {
    type: "concept", icon: "🔹", accent: "#c75723", pauseTimer: true,
    title: "Run into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,87,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to meet someone by chance</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक मिल जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">bump into</li><li class="vc-chip">encounter</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">dodge</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I happened to <b>run into</b> an old friend. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You may <b>run into</b> trouble there.</p></li><li><span class="vc-n">3</span><p class="vc-s">She <b>ran into</b> her teacher at the market.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/46.png" alt="Illustration of the phrasal verb run into: Two old friends nearly collide in a crowded market, dropping their bags and breaking into delight" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I happened to <mark class="vc-hl">run into</mark> an old friend.</p></div></div>
      </div></div>
    `
  },
  138: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nRun into",
    options: ["Avoid", "Encounter", "Visit", "Notice"],
    correct: "1",
    exptext: "✅ Run into means to meet someone by chance, so avoid is the opposite. 📌 You bump right into them. ❌ Encounter is wrong because it does not reverse this meaning."
  },
  139: {
    questext: "Select the most appropriate option to fill in the blank.\nGuess whom I happened to ______ at the station.",
    options: ["run down", "run after", "run into", "run out"],
    correct: "3",
    exptext: "✅ Run into fits because it means to meet someone by chance. 📌 You bump right into them. ❌ Run after means to chase, so it does not fit."
  },
  140: {
    type: "concept", icon: "🔹", accent: "#c7237f", pauseTimer: true,
    title: "Run on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,127;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to continue longer than expected</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">देर तक चलते रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">continue</li><li class="vc-chip">go on</li><li class="vc-chip">drag on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The meeting may <b>run on</b> until evening. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">His speech <b>ran on</b> for two hours.</p></li><li><span class="vc-n">3</span><p class="vc-s">The match could <b>run on</b> past dinner.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/47.png" alt="Illustration of the phrasal verb run on: Bored listeners yawn in their chairs while a speaker talks on and a clock behind him shows a very l" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The meeting may <mark class="vc-hl">run on</mark> until evening.</p></div></div>
      </div></div>
    `
  },
  141: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nRun on",
    options: ["To meet by chance", "To continue longer than expected", "To chase", "To visit quickly"],
    correct: "2",
    exptext: "✅ Run on means to continue longer than expected. 📌 On means still going. ❌ The choice “To meet by chance” describes a different action."
  },
  142: {
    questext: "Select the most appropriate option to fill in the blank.\nDo not let the discussion ______ all night.",
    options: ["run over", "run into", "run after", "run on"],
    correct: "4",
    exptext: "✅ Run on fits because it means to continue longer than expected. 📌 On means still going. ❌ Run into means to meet by chance, so it does not fit."
  },
  143: {
    type: "concept", icon: "🔹", accent: "#8023c7", pauseTimer: true,
    title: "Run after",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:128,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to chase someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पीछा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">chase</li><li class="vc-chip">pursue</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">flee</li><li class="vc-chip">avoid</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The dog will <b>run after</b> the ball. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not <b>run after</b> money all your life.</p></li><li><span class="vc-n">3</span><p class="vc-s">She had to <b>run after</b> the departing bus.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/48.png" alt="Illustration of the phrasal verb run after: A woman holding her bag runs hard behind a departing bus, waving her free arm and shouting to th" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The dog will <mark class="vc-hl">run after</mark> the ball.</p></div></div>
      </div></div>
    `
  },
  144: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nRun after",
    options: ["Flee", "Chase", "Watch", "Call"],
    correct: "1",
    exptext: "✅ Run after means to chase someone or something, so flee is the opposite. 📌 After means behind, trying to reach. ❌ Chase is wrong because it does not reverse this meaning."
  },
  145: {
    questext: "Select the most appropriate option to fill in the blank.\nThe constable began to ______ the thief.",
    options: ["run down", "run into", "run after", "run out of"],
    correct: "3",
    exptext: "✅ Run after fits because it means to chase someone or something. 📌 After means behind, trying to reach. ❌ Run into means to criticise, so it does not fit."
  },
  146: {
    type: "concept", icon: "🔹", accent: "#2356c7", pauseTimer: true,
    title: "Run against",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,86,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to compete against someone in an election or race</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के विरुद्ध चुनाव लड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">compete against</li><li class="vc-chip">oppose</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She will <b>run against</b> the sitting mayor. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">No one dared to <b>run against</b> him.</p></li><li><span class="vc-n">3</span><p class="vc-s">He plans to <b>run against</b> his old rival.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/49.png" alt="Illustration of the phrasal verb run against: Two candidates stand at separate platforms facing each other, each holding a microphone before" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She will <mark class="vc-hl">run against</mark> the sitting mayor.</p></div></div>
      </div></div>
    `
  },
  147: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nRun against",
    options: ["To meet by chance", "To compete against someone in an election or race", "To chase", "To review quickly"],
    correct: "2",
    exptext: "✅ Run against means to compete against someone in an election or race. 📌 Against means on the other side. ❌ The choice “To meet by chance” describes a different action."
  },
  148: {
    questext: "Select the most appropriate option to fill in the blank.\nHe decided to ______ the president of the club in the election.",
    options: ["run over", "run into", "run after", "run against"],
    correct: "4",
    exptext: "✅ Run against fits because it means to compete against someone in an election or race. 📌 Against means on the other side. ❌ Run into means to meet by chance, so it does not fit."
  },
  149: {
    type: "concept", icon: "🔹", accent: "#23c7a9", pauseTimer: true,
    title: "Run down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,169;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to criticise unfairly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बुराई करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">criticise</li><li class="vc-chip">belittle</li><li class="vc-chip">disparage</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">praise</li><li class="vc-chip">commend</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>run down</b> your colleagues. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He likes to <b>run</b> his rivals <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Critics <b>ran down</b> the new film.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/50.png" alt="Illustration of the phrasal verb run down: A sneering man points at a neat painting and makes a thumbs down gesture while the young artist l" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">run down</mark> your colleagues.</p></div></div>
      </div></div>
    `
  },
  150: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nRun down",
    options: ["Praise", "Criticise", "Advise", "Watch"],
    correct: "1",
    exptext: "✅ Run down means to criticise unfairly, so praise is the opposite. 📌 Down means lowering someone. ❌ Criticise is wrong because it does not reverse this meaning."
  },
  151: {
    questext: "Select the most appropriate option to fill in the blank.\nIt is unfair to ______ others behind their backs.",
    options: ["run after", "run into", "run down", "run on"],
    correct: "3",
    exptext: "✅ Run down fits because it means to criticise unfairly. 📌 Down means lowering someone. ❌ Run into means to meet by chance, so it does not fit."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "two interlocking golden puzzle pieces, an open vintage dictionary and a brass quill pen" },
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look after\" at a glance, without reading anything: A young woman gently offers a bowl of soup to her smiling grandmother, who sits in an armchair with a blanket over her knees. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look at\" at a glance, without reading anything: A curious boy stands very close to a large colourful painting in a gallery, studying it with wide eyes and hands behind his back. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look back on\" at a glance, without reading anything: An old man sits in a chair turning the pages of a photograph album, smiling softly as pictures from his youth float above him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look down on\" at a glance, without reading anything: A proud man in rich clothes stands with his nose raised high, glancing scornfully downward at a humble cobbler working on the pavement. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look for\" at a glance, without reading anything: A worried man kneels beside a sofa, lifting cushions and peering underneath with a torch in search of his lost keys. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look forward to\" at a glance, without reading anything: An excited child circles a date on a wall calendar with a red pencil, dreaming of balloons, sweets and a birthday cake. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look into\" at a glance, without reading anything: A detective holds a large magnifying glass over a broken lock, studying footprints and writing notes while a worried shop owner watches. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look up\" at a glance, without reading anything: A student runs her finger down a page of a thick dictionary under a lamp, smiling as she finds the word she wanted. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"make of\" at a glance, without reading anything: A puzzled man turns an unusual letter over in his hands, rubbing his chin with question marks floating around his head. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"make out\" at a glance, without reading anything: A man squints hard through thick morning fog, shading his eyes as he tries to recognise a faint figure far down the road. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"make up for\" at a glance, without reading anything: A sorry boy offers a new toy to his little sister while the broken pieces of her old one lie beside them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"make over\" at a glance, without reading anything: An elderly man signs a property document at a desk and slides it with a set of house keys towards his grateful daughter. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"move in\" at a glance, without reading anything: A happy family carries boxes and a potted plant through the open door of a new house, with a loaded cart outside. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"move out\" at a glance, without reading anything: A young man loads the last box onto a small truck while waving goodbye to an empty house with open windows. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"move up\" at a glance, without reading anything: A smiling employee climbs a staircase whose steps lead from a small desk to a large bright office at the top. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/16.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"nail down\" at a glance, without reading anything: Two planners firmly hammer a large nail through a calendar page to fix one chosen date, both smiling with relief. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/17.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"narrow down\" at a glance, without reading anything: A woman crosses out many house pictures on a board until only two remain circled in bright green. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/18.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"part with\" at a glance, without reading anything: A tearful girl slowly hands her favourite old teddy bear to a smaller child, holding one paw a moment longer. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/19.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pass around\" at a glance, without reading anything: Friends sitting in a circle hand a plate of snacks from one to the next, laughing as each takes a piece. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/20.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pass away\" at a glance, without reading anything: A family stands quietly with folded hands before a garlanded photograph of an elderly man, with a small lamp burning beside it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/21.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pass by\" at a glance, without reading anything: A man on a roadside bench watches a cyclist, a bus and a cow move steadily past him one after another. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/22.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pass off as\" at a glance, without reading anything: A sly seller shows a shiny piece of glass in a velvet box to a buyer, while a hidden sack holds many identical pieces. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/23.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pass on\" at a glance, without reading anything: A boy whispers a message into the ear of a friend, who turns to whisper it to the next in a line. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/24.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pick on\" at a glance, without reading anything: A large boy points and laughs at a small timid classmate who clutches his bag and looks down sadly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/25.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pick out\" at a glance, without reading anything: A woman carefully lifts one bright ripe mango out of a large basket full of green ones, smiling with satisfaction. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/26.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pick up\" at a glance, without reading anything: A helpful boy bends to lift scattered papers from the floor while a grateful teacher holds the remaining files. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/27.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"play around\" at a glance, without reading anything: Two boys make funny faces and toss paper balls in a classroom while their open books lie ignored on the desks. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/28.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"point out\" at a glance, without reading anything: A girl places her finger on a mistake in a large sum on the board while her teacher looks impressed. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/29.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pour in\" at a glance, without reading anything: A surprised clerk sits at a desk as hundreds of letters tumble through the door and window, filling the room. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/30.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pull down\" at a glance, without reading anything: A yellow machine tears down the wall of an old building as dust rises and workers in helmets watch from a distance. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/31.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pull off\" at a glance, without reading anything: An acrobat lands perfectly on a thin rope after a daring leap, while the amazed crowd below claps wildly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/32.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pull out\" at a glance, without reading anything: A player in sports clothes walks off the field with a bandaged ankle as his teammates watch with concern. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/33.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pull through\" at a glance, without reading anything: A patient sits up smiling in a hospital bed, taking his first spoon of food as his relieved family gathers around. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/34.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"pull up\" at a glance, without reading anything: A yellow taxi slows to a halt beside a waiting passenger who holds a suitcase and raises his hand on the pavement. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/35.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put aside\" at a glance, without reading anything: Two neighbours shake hands after placing a heap of papers marked by scribbles onto a side shelf, both smiling. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/36.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put away\" at a glance, without reading anything: A child happily places toy cars and blocks into a wooden box, leaving the floor of the room perfectly clean. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/37.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put forward\" at a glance, without reading anything: A confident young man at a meeting places a chart in the middle of the table as colleagues lean in to read it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/38.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put in\" at a glance, without reading anything: A smiling electrician fixes a new ceiling fan in a bright room while the family watches from below. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/39.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put out\" at a glance, without reading anything: A fireman aims a strong jet of water at flames leaping from a shop window, with smoke rising into the sky. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/40.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put up\" at a glance, without reading anything: Cheerful villagers raise the poles of a large colourful tent in an open field while a child carries the ropes. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/41.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put up with\" at a glance, without reading anything: A patient man tries to read with his fingers in his ears while a neighbour beats a loud drum beside him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/42.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"queue up\" at a glance, without reading anything: A long neat line of people waits patiently outside a cinema ticket window, the first one handing over money. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/43.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"rely on\" at a glance, without reading anything: A small child jumps confidently from a step into the strong open arms of her smiling father below. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/44.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"rule out\" at a glance, without reading anything: A detective draws a firm red line across one suspect photograph on a board, leaving two others still unmarked. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/45.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run away from\" at a glance, without reading anything: A frightened boy sprints away from a large pile of school work that seems to chase him down a corridor. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/46.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run into\" at a glance, without reading anything: Two old friends nearly collide in a crowded market, dropping their bags and breaking into delighted surprised smiles. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/47.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run on\" at a glance, without reading anything: Bored listeners yawn in their chairs while a speaker talks on and a clock behind him shows a very late hour. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/48.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run after\" at a glance, without reading anything: A woman holding her bag runs hard behind a departing bus, waving her free arm and shouting to the driver. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/49.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run against\" at a glance, without reading anything: Two candidates stand at separate platforms facing each other, each holding a microphone before a cheering crowd and a ballot box. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_4/50.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run down\" at a glance, without reading anything: A sneering man points at a neat painting and makes a thumbs down gesture while the young artist looks hurt. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - Power in is not a standard phrasal verb, so it is taught as pour in.
*/
