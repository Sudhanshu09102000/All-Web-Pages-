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

/* Field: English · Subject: Phrasal_Verbs · Chapter: Phrasal_Verb_Set_5 · 50 concept pages (+ overview) · 100 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔗", accent: "#6366f1", pauseTimer: true,
    title: "Phrasal Verbs Class — Seal Off to Turn On",
    thumb: {
      image: "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "MASTER",
      line2: "PHRASAL VERBS",
      line3: "WITH PICTURES",
      badge: "FULL CLASS",
      ribbon: "MEANING • USAGE • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "50 Phrasal Verbs with Pictures and Hindi Meaning | SSC CGL English",
      altTitles: ["Phrasal Verbs from Seal Off to Turn On", "50 Important Phrasal Verbs for SSC CGL"],
      description: "Learn 50 useful phrasal verbs, from Seal Off to Turn On, in an easy way. Every phrasal verb comes with its meaning, Hindi meaning, three example sentences and a picture clue, followed by two exam questions.\n\n📌 IN THIS CLASS\n✅ Meaning and Hindi meaning\n✅ Separable and inseparable use\n✅ 100 practice questions\n\n👍 Like, share, subscribe.\n\n#SSCCGL #PhrasalVerbs #English",
      tags: ["phrasal verbs", "phrasal verbs for ssc cgl", "phrasal verbs in hindi", "50 phrasal verbs", "ssc cgl english", "english grammar", "ssc english", "take phrasal verbs", "turn phrasal verbs", "set phrasal verbs", "stand phrasal verbs", "phrasal verbs with pictures", "phrasal verbs quiz", "english vocabulary", "banking english", "railway english", "defence exam english", "ssc chsl english", "english for beginners", "fill in the blanks", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "PV Seal off to Turn on tricks"],
      hashtags: ["SSCCGL", "PhrasalVerbs", "English"],
      thumbText: "PHRASAL VERBS WITH PICTURES",
      pinnedComment: "📌 Solve the questions and write your score below 👇",
      communityPost: "🔗 New phrasal verb class is live! Try the questions and tell me your score 🎯",
      chapters: "00:00 Class overview\n00:00 Seal off\n00:00 See off\n00:00 See through\n00:00 See to\n00:00 Send for\n00:00 Set about\n00:00 Set aside\n00:00 Set back\n00:00 Set down\n00:00 Set off\n00:00 Set out\n00:00 Set up\n00:00 Show off\n00:00 Show up\n00:00 Sit back\n00:00 Sit through\n00:00 Stand by\n00:00 Stand for\n00:00 Stand out\n00:00 Stand up for\n00:00 Stay away from\n00:00 Stay up\n00:00 Step down\n00:00 Stick out\n00:00 Stick to\n00:00 Stick with\n00:00 Storm out\n00:00 Take after\n00:00 Take apart\n00:00 Take away\n00:00 Take back\n00:00 Take in\n00:00 Take off\n00:00 Take on\n00:00 Take out\n00:00 Take over\n00:00 Take up\n00:00 Tear apart\n00:00 Tear down\n00:00 Think of\n00:00 Think over\n00:00 Throw away\n00:00 Throw out\n00:00 Throw up\n00:00 Turn away\n00:00 Turn back\n00:00 Turn down\n00:00 Turn into\n00:00 Turn off\n00:00 Turn on",
      playlist: "English Phrasal Verbs — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, picture-based phrasal verb class</u>. For every phrasal verb you will see the meaning, the Hindi meaning, words with the same and opposite meaning, three example sentences and one picture.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>50</b><span>Phrasal verbs</span></div>
        <div class="cp-stat"><b>100</b><span>Questions</span></div>
        <div class="cp-stat"><b>~125 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Phrasal verbs 1 to 5</b><br>Seal off, See off, See through, See to, Send for. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 6 to 10</b><br>Set about, Set aside, Set back, Set down, Set off. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 11 to 15</b><br>Set out, Set up, Show off, Show up, Sit back. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 16 to 20</b><br>Sit through, Stand by, Stand for, Stand out, Stand up for. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 21 to 25</b><br>Stay away from, Stay up, Step down, Stick out, Stick to. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 26 to 30</b><br>Stick with, Storm out, Take after, Take apart, Take away. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 31 to 35</b><br>Take back, Take in, Take off, Take on, Take out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 36 to 40</b><br>Take over, Take up, Tear apart, Tear down, Think of. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 41 to 45</b><br>Think over, Throw away, Throw out, Throw up, Turn away. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 46 to 50</b><br>Turn back, Turn down, Turn into, Turn off, Turn on. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> fill-in-the-blank, sentence improvement and meaning questions often test phrasal verbs, so each one you learn well can win you a mark.</div>
    `
  },
  2: {
    type: "concept", icon: "🚧", accent: "#2353c7", pauseTimer: true,
    title: "Seal off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to close an area so nobody can enter or leave</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घेराबंदी करना, रास्ता बंद करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">cordon off</li><li class="vc-chip">close off</li><li class="vc-chip">block off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">open up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Police decided to <b>seal off</b> the street after the gas leak. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The guards <b>sealed</b> the whole building <b>off</b> within minutes.</p></li><li><span class="vc-n">3</span><p class="vc-s">Officials will <b>seal off</b> the bridge until the repairs are complete.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">seal off + place, or seal + it + off</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/1.png" alt="Illustration of the phrasal verb seal off: On a city street, police officers stretch yellow barrier tape between poles and stop curious peop" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Police decided to <mark class="vc-hl">seal off</mark> the street after the gas leak.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSeal off",
    options: ["Paint a surface", "Close an area to people", "Sell at a low price", "Open to the public"],
    correct: "2",
    exptext: "✅ Seal off means to stop people from entering or leaving an area. 📌 A sealed envelope is closed, and a sealed area is closed too. ❌ Open to the public means the opposite."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nSoldiers had to ______ the area after an old bomb was found there.",
    options: ["seal in", "seal with", "seal up", "seal off"],
    correct: "4",
    exptext: "✅ Seal off fits because a dangerous area is closed to people. 📌 Off keeps people away. ❌ Seal up is used for closing an opening such as a crack or a box."
  },
  5: {
    type: "concept", icon: "👋", accent: "#23c7ac", pauseTimer: true,
    title: "See off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to go with someone to say goodbye</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विदा करना, छोड़ने जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">bid farewell to</li><li class="vc-chip">send off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">receive</li><li class="vc-chip">welcome</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We went to the station to <b>see</b> our uncle <b>off</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The whole family came to the airport to <b>see</b> Ravi <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her friends gathered at the bus stand to <b>see</b> her <b>off</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">see + person + off</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/2.png" alt="Illustration of the phrasal verb see off: On a busy railway platform, a smiling family waves warmly to an elderly man who leans out of a tra" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We went to the station to <mark class="vc-hl">see</mark> our uncle <mark class="vc-hl">off</mark>.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSee off",
    options: ["Receive", "Escort", "Depart", "Forget"],
    correct: "1",
    exptext: "✅ See off means to say goodbye to a traveller, so receive is the opposite. 📌 We see off those who go and receive those who come. ❌ Escort is close in meaning, not opposite."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\nNeha drove to the airport to ______ her brother, who was leaving for Canada.",
    options: ["see to", "see through", "see off", "see into"],
    correct: "3",
    exptext: "✅ See off fits because Neha is saying goodbye to a traveller. 📌 Off means going away. ❌ See to means to deal with a task."
  },
  8: {
    type: "concept", icon: "🔍", accent: "#2ac723", pauseTimer: true,
    title: "See through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to understand the truth behind a trick</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">असलियत भाँप लेना, चाल समझ जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">detect</li><li class="vc-chip">understand</li><li class="vc-chip">not be fooled by</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">be fooled by</li><li class="vc-chip">fall for</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The teacher could easily <b>see through</b> the boy's excuse. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She is too clever not to <b>see through</b> his flattery.</p></li><li><span class="vc-n">3</span><p class="vc-s">Voters soon began to <b>see through</b> the false promises.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">see through + lie, trick or person</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">If a lie is thin like glass, you can see through it.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/3.png" alt="Illustration of the phrasal verb see through: A sharp-eyed woman holds up a magician's cloth that has turned clear like glass, revealing the" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The teacher could easily <mark class="vc-hl">see through</mark> the boy's excuse.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSee through",
    options: ["Look out of a window", "Recognise the truth behind a trick", "Ignore a problem", "Believe completely"],
    correct: "2",
    exptext: "✅ See through means not to be fooled by a trick or lie. 📌 A clever person sees past the cover to the truth. ❌ Believe completely is the opposite idea."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nThe manager was quick to ______ the salesman's sweet but false claims.",
    options: ["see off", "see about", "see to", "see through"],
    correct: "4",
    exptext: "✅ See through fits because the manager was not fooled by false claims. 📌 See through means detect the trick. ❌ See about means to arrange something."
  },
  11: {
    type: "concept", icon: "🛠️", accent: "#bac723", pauseTimer: true,
    title: "See to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to deal with or take care of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ध्यान देना, इंतज़ाम करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">attend to</li><li class="vc-chip">deal with</li><li class="vc-chip">handle</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">neglect</li><li class="vc-chip">ignore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I will <b>see to</b> the dinner while you welcome the guests.</p></li><li><span class="vc-n">2</span><p class="vc-s">Please ask a plumber to <b>see to</b> that leaking tap. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">A nurse was sent to <b>see to</b> the injured cyclist.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">see to + task or person</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/4.png" alt="Illustration of the phrasal verb see to: In a kitchen, a plumber in blue overalls kneels with a wrench and fixes a dripping tap, while the r" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please ask a plumber to <mark class="vc-hl">see to</mark> that leaking tap.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSee to",
    options: ["Neglect", "Arrange", "Repair", "Manage"],
    correct: "1",
    exptext: "✅ See to means to take care of a matter, so neglect is the opposite. 📌 To neglect is to leave something uncared for. ❌ Manage is close in meaning."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nThe electrician promised to ______ the faulty wiring before evening.",
    options: ["see off", "see through", "see to", "see into"],
    correct: "3",
    exptext: "✅ See to fits because the electrician will deal with the faulty wiring. 📌 See to means attend to a job. ❌ See into means to look into the inside or the future."
  },
  14: {
    type: "concept", icon: "📨", accent: "#c74523", pauseTimer: true,
    title: "Send for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to ask someone to come or something to be brought</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बुलवाना, मँगवाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">summon</li><li class="vc-chip">call for</li><li class="vc-chip">order</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">send away</li><li class="vc-chip">dismiss</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The child had a high fever, so they <b>sent for</b> a doctor. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The principal <b>sent for</b> the two boys after the fight.</p></li><li><span class="vc-n">3</span><p class="vc-s">You can <b>send for</b> a free copy of the catalogue.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">send for + person or thing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/5.png" alt="Illustration of the phrasal verb send for: At night, a worried mother sits beside a feverish child in bed, while a doctor with a black bag h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The child had a high fever, so they <mark class="vc-hl">sent for</mark> a doctor.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSend for",
    options: ["Send someone away", "Ask someone to come", "Post a greeting", "Forward a complaint"],
    correct: "2",
    exptext: "✅ Send for means to ask a person to come. 📌 You send a message for someone to arrive. ❌ Send someone away is the opposite action."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nWhen the old man fainted, his neighbours decided to ______ an ambulance at once.",
    options: ["send off", "send back", "send out", "send for"],
    correct: "4",
    exptext: "✅ Send for fits because the neighbours wanted an ambulance to come. 📌 Send for means call for help. ❌ Send back means to return something."
  },
  17: {
    type: "concept", icon: "🧹", accent: "#c72391", pauseTimer: true,
    title: "Set about",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to start doing something with energy</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">काम में जुट जाना, शुरू करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">begin</li><li class="vc-chip">start on</li><li class="vc-chip">tackle</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">put off</li><li class="vc-chip">give up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">After breakfast, we <b>set about</b> cleaning the dusty storeroom. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The new manager <b>set about</b> improving the service at once.</p></li><li><span class="vc-n">3</span><p class="vc-s">Villagers <b>set about</b> repairing their homes after the storm.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set about + task or verb ending in ing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/6.png" alt="Illustration of the phrasal verb set about: In a dusty storeroom, a family with rolled sleeves eagerly sweeps cobwebs, carries old boxes and" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">After breakfast, we <mark class="vc-hl">set about</mark> cleaning the dusty storeroom.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSet about",
    options: ["Postpone", "Begin", "Attack", "Organise"],
    correct: "1",
    exptext: "✅ Set about means to begin a task, so postpone is the opposite. 📌 To postpone is to leave the start for later. ❌ Begin is a synonym."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nWithout wasting time, the students ______ preparing the stage for the annual function.",
    options: ["set back", "set down", "set about", "set off"],
    correct: "3",
    exptext: "✅ Set about fits because the students started the work with energy. 📌 Set about is followed by a task. ❌ Set back means to delay."
  },
  20: {
    type: "concept", icon: "🐖", accent: "#6e23c7", pauseTimer: true,
    title: "Set aside",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to save money or time for a purpose</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अलग रखना, बचाकर रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">save</li><li class="vc-chip">reserve</li><li class="vc-chip">put by</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">use up</li><li class="vc-chip">squander</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Try to <b>set aside</b> one hour every day for revision.</p></li><li><span class="vc-n">2</span><p class="vc-s">She <b>sets</b> some money <b>aside</b> each month for travel. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The farmer <b>set aside</b> the best seeds for next season.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set aside + money or time, or set + it + aside</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">A court can also set aside an order, which means cancel it.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/7.png" alt="Illustration of the phrasal verb set aside: At a wooden table, a young woman drops coins into a glass jar, with a small toy aeroplane and a " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She <mark class="vc-hl">sets</mark> some money <mark class="vc-hl">aside</mark> each month for travel.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSet aside",
    options: ["Spend freely", "Keep for a particular purpose", "Throw away", "Arrange in a line"],
    correct: "2",
    exptext: "✅ Set aside means to keep something for a special use. 📌 What you place to one side is saved. ❌ Spend freely is the opposite idea."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nWe should ______ some money every month for medical emergencies.",
    options: ["set out", "set up", "set off", "set aside"],
    correct: "4",
    exptext: "✅ Set aside fits because money is being saved for a purpose. 📌 Aside means kept apart. ❌ Set up means to establish something."
  },
  23: {
    type: "concept", icon: "⏳", accent: "#2368c7", pauseTimer: true,
    title: "Set back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to delay the progress of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पीछे धकेलना, देरी कराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">delay</li><li class="vc-chip">hold up</li><li class="vc-chip">hinder</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">advance</li><li class="vc-chip">speed up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Heavy rain <b>set</b> the construction work <b>back</b> by two weeks. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">His long illness <b>set back</b> his preparation for the examination.</p></li><li><span class="vc-n">3</span><p class="vc-s">A sudden strike may <b>set back</b> the whole project.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set + work or person + back</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/8.png" alt="Illustration of the phrasal verb set back: At a half-built house flooded with rain water, workers stand under a shelter looking unhappy, whi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Heavy rain <mark class="vc-hl">set</mark> the construction work <mark class="vc-hl">back</mark> by two weeks.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSet back",
    options: ["Advance", "Delay", "Damage", "Return"],
    correct: "1",
    exptext: "✅ Set back means to delay progress, so advance is the opposite. 📌 Back means behind, and advance means forward. ❌ Delay is a synonym."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nThe fire in the factory will ______ production by several months.",
    options: ["set up", "set out", "set back", "set about"],
    correct: "3",
    exptext: "✅ Set back fits because a fire delays production. 📌 Back shows lost progress. ❌ Set up means to establish."
  },
  26: {
    type: "concept", icon: "📝", accent: "#23c797", pauseTimer: true,
    title: "Set down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to write something down as a record or rule</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लिखकर दर्ज करना, नियम तय करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">write down</li><li class="vc-chip">record</li><li class="vc-chip">lay down</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">erase</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The traveller <b>set down</b> his experiences in a small diary. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The rules are clearly <b>set down</b> in the club handbook.</p></li><li><span class="vc-n">3</span><p class="vc-s">Grandfather had many memories and wanted to <b>set</b> them <b>down</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set down + rules or ideas, or set + it + down</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">A driver can also set down a passenger, which means let the person get out.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/9.png" alt="Illustration of the phrasal verb set down: By lantern light inside a tent, a bearded traveller writes carefully in a leather diary, with a f" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The traveller <mark class="vc-hl">set down</mark> his experiences in a small diary.</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSet down",
    options: ["Sit on the floor", "Record in writing", "Reduce a price", "Tear into pieces"],
    correct: "2",
    exptext: "✅ Set down means to put something in writing. 📌 You bring ideas down onto paper. ❌ Sit on the floor confuses the phrase with sit down."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nThe committee decided to ______ clear guidelines in writing for all members.",
    options: ["set off", "set in", "set about", "set down"],
    correct: "4",
    exptext: "✅ Set down fits because the guidelines are to be written. 📌 Set down means record. ❌ Set in means that something unpleasant begins and is likely to continue."
  },
  29: {
    type: "concept", icon: "🎒", accent: "#3fc723", pauseTimer: true,
    title: "Set off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to begin a journey</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">रवाना होना, यात्रा शुरू करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">depart</li><li class="vc-chip">set out</li><li class="vc-chip">leave</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">arrive</li><li class="vc-chip">return</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We <b>set off</b> early to avoid the morning traffic.</p></li><li><span class="vc-n">2</span><p class="vc-s">The trekkers <b>set off</b> for the hill before sunrise. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">What time do you plan to <b>set off</b> tomorrow?</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set off + for + place</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Set off can also mean to make an alarm ring or a bomb explode.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/10.png" alt="Illustration of the phrasal verb set off: Before sunrise, three trekkers with heavy backpacks and torches begin walking up a mountain path, " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The trekkers <mark class="vc-hl">set off</mark> for the hill before sunrise.</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSet off",
    options: ["Arrive", "Depart", "Travel", "Hurry"],
    correct: "1",
    exptext: "✅ Set off means to start a journey, so arrive is the opposite. 📌 A journey begins with setting off and ends with arriving. ❌ Depart is a synonym."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nThe family will ______ for Jaipur at six in the morning.",
    options: ["set up", "set aside", "set off", "set down"],
    correct: "3",
    exptext: "✅ Set off fits because the family is starting a journey. 📌 Set off for a place means start going there. ❌ Set up means to establish."
  },
  32: {
    type: "concept", icon: "🎯", accent: "#c7c023", pauseTimer: true,
    title: "Set out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to begin with a clear aim</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लक्ष्य लेकर निकलना, ठान लेना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">aim</li><li class="vc-chip">intend</li><li class="vc-chip">undertake</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She <b>set out</b> to prove that village girls could excel. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The team <b>set out</b> to find a cheaper solution.</p></li><li><span class="vc-n">3</span><p class="vc-s">He never <b>set out</b> to become a famous writer.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set out + to + verb</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Set out can also mean to start a journey or to present ideas clearly.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/11.png" alt="Illustration of the phrasal verb set out: A determined village girl carrying books walks along a long road toward a distant college building" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She <mark class="vc-hl">set out</mark> to prove that village girls could excel.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSet out",
    options: ["Stay indoors", "Begin with a particular aim", "Cancel a plan", "Finish a task"],
    correct: "2",
    exptext: "✅ Set out means to start something with a clear goal. 📌 You step out towards your aim. ❌ Finish a task describes the end, not the beginning."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nThe young scientist ______ to discover why the river water had turned black.",
    options: ["set back", "set in", "set aside", "set out"],
    correct: "4",
    exptext: "✅ Set out fits because the scientist began with a clear aim. 📌 Set out is often followed by to and a verb. ❌ Set back means delayed."
  },
  35: {
    type: "concept", icon: "🏗️", accent: "#c73023", pauseTimer: true,
    title: "Set up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to start or establish something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">स्थापित करना, खड़ा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">establish</li><li class="vc-chip">found</li><li class="vc-chip">start</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">close down</li><li class="vc-chip">dismantle</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">My cousin wants to <b>set up</b> a small bakery in town. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The volunteers <b>set</b> a medical camp <b>up</b> near the flooded village.</p></li><li><span class="vc-n">3</span><p class="vc-s">The government will <b>set up</b> a new university here.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">set up + business, or set + it + up</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/12.png" alt="Illustration of the phrasal verb set up: A cheerful young man hangs a new signboard above a small bakery, while fresh bread trays and an ove" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">My cousin wants to <mark class="vc-hl">set up</mark> a small bakery in town.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSet up",
    options: ["Close down", "Establish", "Arrange", "Expand"],
    correct: "1",
    exptext: "✅ Set up means to establish, so close down is the opposite. 📌 Up shows something rising, and down shows it ending. ❌ Establish is a synonym."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nThe company plans to ______ a factory near the port next year.",
    options: ["set off", "set about", "set up", "set down"],
    correct: "3",
    exptext: "✅ Set up fits because a factory is being established. 📌 Set up means start something new. ❌ Set off means to begin a journey."
  },
  38: {
    type: "concept", icon: "😎", accent: "#c723a6", pauseTimer: true,
    title: "Show off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to display skills or things to gain admiration</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दिखावा करना, शेखी बघारना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">boast</li><li class="vc-chip">flaunt</li><li class="vc-chip">parade</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">be modest</li><li class="vc-chip">hide</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Rohit rides with no hands just to <b>show off</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She wore the gold necklace to <b>show</b> it <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Stop trying to <b>show off</b> your English in front of everyone.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">show off, or show off + something</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/13.png" alt="Illustration of the phrasal verb show off: In a park, a grinning boy rides a bicycle with both arms spread wide, looking sideways to check w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Rohit rides with no hands just to <mark class="vc-hl">show off</mark>.</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nShow off",
    options: ["Switch off a programme", "Try to impress others", "Hide one's talent", "Explain politely"],
    correct: "2",
    exptext: "✅ Show off means to display something to win praise. 📌 A show is meant to be watched. ❌ Hide one's talent is the opposite idea."
  },
  40: {
    questext: "Select the most appropriate option to fill in the blank.\nHe kept waving his expensive new phone around just to ______.",
    options: ["show up", "show round", "show in", "show off"],
    correct: "4",
    exptext: "✅ Show off fits because he wants others to admire his phone. 📌 Show off means display proudly. ❌ Show up means to arrive."
  },
  41: {
    type: "concept", icon: "🚪", accent: "#5923c7", pauseTimer: true,
    title: "Show up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to arrive or appear</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आ पहुँचना, हाज़िर होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">arrive</li><li class="vc-chip">appear</li><li class="vc-chip">turn up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay away</li><li class="vc-chip">be absent</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Only five members <b>showed up</b> for the morning meeting.</p></li><li><span class="vc-n">2</span><p class="vc-s">He <b>showed up</b> an hour late without any excuse. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">We waited, but the guide did not <b>show up</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">show up + at or for + place or event</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/14.png" alt="Illustration of the phrasal verb show up: A sleepy young man with untidy hair rushes into a meeting room, while colleagues at the table poin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He <mark class="vc-hl">showed up</mark> an hour late without any excuse.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nShow up",
    options: ["Stay away", "Appear", "Reach", "Perform"],
    correct: "1",
    exptext: "✅ Show up means to arrive, so stay away is the opposite. 📌 One who stays away is never seen. ❌ Appear is a synonym."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nThe chief guest did not ______ until the function was almost over.",
    options: ["show off", "show in", "show up", "show out"],
    correct: "3",
    exptext: "✅ Show up fits because the guest arrived very late. 📌 Show up means appear. ❌ Show out means to lead someone to the exit."
  },
  44: {
    type: "concept", icon: "🛋️", accent: "#237dc7", pauseTimer: true,
    title: "Sit back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to relax without taking action</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आराम से बैठना, हाथ पर हाथ धरे रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">relax</li><li class="vc-chip">stand by</li><li class="vc-chip">do nothing</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">take action</li><li class="vc-chip">step in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We cannot <b>sit back</b> and watch the river get polluted. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Just <b>sit back</b> and enjoy the beautiful scenery.</p></li><li><span class="vc-n">3</span><p class="vc-s">After finishing the work, she could finally <b>sit back</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">sit back + and + verb</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/15.png" alt="Illustration of the phrasal verb sit back: A man lounges lazily in a chair on a riverbank, hands behind his head, while factory pipes pour d" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We cannot <mark class="vc-hl">sit back</mark> and watch the river get polluted.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSit back",
    options: ["Return to a seat", "Relax and not act", "Work very hard", "Support a chair"],
    correct: "2",
    exptext: "✅ Sit back means to relax or do nothing. 📌 Leaning back in a chair shows rest. ❌ Work very hard is the opposite idea."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nResponsible citizens should not ______ and ignore injustice.",
    options: ["sit up", "sit for", "sit in", "sit back"],
    correct: "4",
    exptext: "✅ Sit back fits because it means to remain inactive. 📌 Sit back and ignore go together. ❌ Sit for means to take an examination or pose for a portrait."
  },
  47: {
    type: "concept", icon: "🥱", accent: "#23c782", pauseTimer: true,
    title: "Sit through",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,130;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stay until the end of something long or boring</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अंत तक बैठे रहना, झेलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">endure</li><li class="vc-chip">put up with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">walk out of</li><li class="vc-chip">leave early</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We had to <b>sit through</b> a three hour speech. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The children could not <b>sit through</b> the slow documentary.</p></li><li><span class="vc-n">3</span><p class="vc-s">I will never <b>sit through</b> that dull film again.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">sit through + event</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/16.png" alt="Illustration of the phrasal verb sit through: In a large hall, a tired audience yawns and slumps in chairs while a speaker talks on endlessl" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We had to <mark class="vc-hl">sit through</mark> a three hour speech.</p></div></div>
      </div></div>
    `
  },
  48: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nSit through",
    options: ["Walk out", "Endure", "Attend", "Listen"],
    correct: "1",
    exptext: "✅ Sit through means to stay until the end, so walk out is the opposite. 📌 One stays seated and the other leaves. ❌ Endure is a synonym."
  },
  49: {
    questext: "Select the most appropriate option to fill in the blank.\nThe guests had to ______ a very long and tiring ceremony.",
    options: ["sit up", "sit on", "sit through", "sit down"],
    correct: "3",
    exptext: "✅ Sit through fits because the guests stayed for the whole tiring ceremony. 📌 Through means from start to end. ❌ Sit on can mean to delay action on something."
  },
  50: {
    type: "concept", icon: "🤝", accent: "#54c723", pauseTimer: true,
    title: "Stand by",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:84,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to support someone in difficult times</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साथ देना, वचन पर कायम रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">support</li><li class="vc-chip">back</li><li class="vc-chip">remain loyal to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">desert</li><li class="vc-chip">abandon</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">True friends <b>stand by</b> you when life becomes difficult. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The minister said he would <b>stand by</b> his promise.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her family <b>stood by</b> her throughout the long court case.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stand by + person or promise</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Stand by can also mean to watch without helping or to wait in readiness.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/17.png" alt="Illustration of the phrasal verb stand by: In heavy rain, one friend holds a large umbrella over another who sits sadly on a bench, placing " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">True friends <mark class="vc-hl">stand by</mark> you when life becomes difficult.</p></div></div>
      </div></div>
    `
  },
  51: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nStand by",
    options: ["Stop suddenly", "Support loyally", "Leave alone", "Argue against"],
    correct: "2",
    exptext: "✅ Stand by here means to remain loyal and helpful. 📌 A friend who stands by you stays at your side. ❌ Leave alone is the opposite."
  },
  52: {
    questext: "Select the most appropriate option to fill in the blank.\nEven when everyone blamed him, his wife chose to ______ him.",
    options: ["stand for", "stand down", "stand out", "stand by"],
    correct: "4",
    exptext: "✅ Stand by fits because she supported him in trouble. 📌 By means beside. ❌ Stand for means to represent."
  },
  53: {
    type: "concept", icon: "🔤", accent: "#c7ab23", pauseTimer: true,
    title: "Stand for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,171,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to represent or be a short form of</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">का प्रतीक होना, का संक्षिप्त रूप होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">represent</li><li class="vc-chip">mean</li><li class="vc-chip">symbolise</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">oppose</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">In this code, the letter R <b>stands for</b> a red signal.</p></li><li><span class="vc-n">2</span><p class="vc-s">The white colour in the flag <b>stands for</b> peace and truth. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">Our party has always <b>stood for</b> equality and justice.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stand for + meaning or idea</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">In negative sentences, will not stand for means will not tolerate.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/18.png" alt="Illustration of the phrasal verb stand for: A white dove holding an olive branch flies beside a plain white flag, while children of differen" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The white colour in the flag <mark class="vc-hl">stands for</mark> peace and truth.</p></div></div>
      </div></div>
    `
  },
  54: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nStand for",
    options: ["Oppose", "Represent", "Signify", "Uphold"],
    correct: "1",
    exptext: "✅ Stand for can mean to support an idea, so oppose is the opposite. 📌 To stand for something is to be on its side. ❌ Signify is a synonym."
  },
  55: {
    questext: "Select the most appropriate option to fill in the blank.\nDo you know what the letters on this badge ______?",
    options: ["stand by", "stand out", "stand for", "stand up"],
    correct: "3",
    exptext: "✅ Stand for fits because the question asks what the letters represent. 📌 Short forms stand for full words. ❌ Stand out means to be easily noticed."
  },
  56: {
    type: "concept", icon: "🌟", accent: "#c7232b", pauseTimer: true,
    title: "Stand out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,43;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to be easily noticed or clearly better</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सबसे अलग दिखना, विशिष्ट होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">be noticeable</li><li class="vc-chip">excel</li><li class="vc-chip">shine</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">blend in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Her bright yellow dress made her <b>stand out</b> in the crowd. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">One answer sheet <b>stood out</b> because of its neat presentation.</p></li><li><span class="vc-n">3</span><p class="vc-s">His honesty makes him <b>stand out</b> among his colleagues.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stand out + from or against</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/19.png" alt="Illustration of the phrasal verb stand out: In a crowd of people wearing grey clothes, one smiling woman in a bright yellow dress is clearly" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Her bright yellow dress made her <mark class="vc-hl">stand out</mark> in the crowd.</p></div></div>
      </div></div>
    `
  },
  57: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nStand out",
    options: ["Wait outside", "Be clearly noticeable", "Refuse to speak", "Remain unknown"],
    correct: "2",
    exptext: "✅ Stand out means to be easily seen or better than others. 📌 What sticks out from a group catches the eye. ❌ Remain unknown is the opposite idea."
  },
  58: {
    questext: "Select the most appropriate option to fill in the blank.\nAmong all the candidates, her confidence made her ______.",
    options: ["stand by", "stand in", "stand down", "stand out"],
    correct: "4",
    exptext: "✅ Stand out fits because confidence made her noticeable. 📌 Out means apart from the rest. ❌ Stand in means to act as a substitute."
  },
  59: {
    type: "concept", icon: "✊", accent: "#c723bb", pauseTimer: true,
    title: "Stand up for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,187;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to defend someone or something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के पक्ष में खड़ा होना, बचाव करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">defend</li><li class="vc-chip">support</li><li class="vc-chip">champion</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">betray</li><li class="vc-chip">give in on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">You must learn to <b>stand up for</b> your rights.</p></li><li><span class="vc-n">2</span><p class="vc-s">She <b>stood up for</b> the new boy when others teased him. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The leader always <b>stands up for</b> poor farmers.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stand up for + person or right</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/20.png" alt="Illustration of the phrasal verb stand up for: In a school yard, a brave girl stands with arms spread in front of a nervous new boy, facing " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She <mark class="vc-hl">stood up for</mark> the new boy when others teased him.</p></div></div>
      </div></div>
    `
  },
  60: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nStand up for",
    options: ["Betray", "Defend", "Praise", "Represent"],
    correct: "1",
    exptext: "✅ Stand up for means to defend, so betray is the opposite. 📌 One protects and the other lets down. ❌ Defend is a synonym."
  },
  61: {
    questext: "Select the most appropriate option to fill in the blank.\nWorkers formed a union to ______ their rights.",
    options: ["stand in for", "look down on", "stand up for", "run out of"],
    correct: "3",
    exptext: "✅ Stand up for fits because a union defends workers' rights. 📌 Stand up for means defend. ❌ Stand in for means to replace someone for a while."
  },
  62: {
    type: "concept", icon: "🚭", accent: "#4423c7", pauseTimer: true,
    title: "Stay away from",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:68,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to avoid going near or using something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दूर रहना, बचकर रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">keep away from</li><li class="vc-chip">shun</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">approach</li><li class="vc-chip">go near</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Children should <b>stay away from</b> loose electric wires. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The doctor told him to <b>stay away from</b> oily food.</p></li><li><span class="vc-n">3</span><p class="vc-s">It is wise to <b>stay away from</b> dishonest people.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stay away from + person, place or thing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/21.png" alt="Illustration of the phrasal verb stay away from: A mother gently pulls her curious child back from a fallen electric wire that throws sparks" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Children should <mark class="vc-hl">stay away from</mark> loose electric wires.</p></div></div>
      </div></div>
    `
  },
  63: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nStay away from",
    options: ["Visit often", "Avoid", "Depend on", "Search for"],
    correct: "2",
    exptext: "✅ Stay away from means to avoid something. 📌 Away shows distance. ❌ Visit often is the opposite idea."
  },
  64: {
    questext: "Select the most appropriate option to fill in the blank.\nSwimmers were warned to ______ the deep part of the river.",
    options: ["stay up with", "stay in with", "stay on at", "stay away from"],
    correct: "4",
    exptext: "✅ Stay away from fits because a warning asks swimmers to avoid danger. 📌 Away means at a distance. ❌ Stay on at means to remain at a place longer."
  },
  65: {
    type: "concept", icon: "🌙", accent: "#2392c7", pauseTimer: true,
    title: "Stay up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,146,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to not go to bed at the usual time</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">देर रात तक जागना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">remain awake</li><li class="vc-chip">sit up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">go to bed</li><li class="vc-chip">turn in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She had to <b>stay up</b> late to finish the project. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We <b>stayed up</b> all night watching the meteor shower.</p></li><li><span class="vc-n">3</span><p class="vc-s">Children should not <b>stay up</b> on school nights.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stay up + late or till + time</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/22.png" alt="Illustration of the phrasal verb stay up: Late at night, a tired student works at a desk under a lamp, with a clock showing two and a full m" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She had to <mark class="vc-hl">stay up</mark> late to finish the project.</p></div></div>
      </div></div>
    `
  },
  66: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nStay up",
    options: ["Go to bed", "Keep awake", "Sit upright", "Work late"],
    correct: "1",
    exptext: "✅ Stay up means to remain awake, so go to bed is the opposite. 📌 Up means not yet lying down. ❌ Keep awake is a synonym."
  },
  67: {
    questext: "Select the most appropriate option to fill in the blank.\nI had to ______ until midnight to receive my father at the door.",
    options: ["stay off", "stay out", "stay up", "stay over"],
    correct: "3",
    exptext: "✅ Stay up fits because the speaker remained awake until midnight. 📌 Stay up means not sleep. ❌ Stay out means to remain away from home."
  },
  68: {
    type: "concept", icon: "🪑", accent: "#23c76d", pauseTimer: true,
    title: "Step down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,109;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave an important job or position</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पद छोड़ना, इस्तीफ़ा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">resign</li><li class="vc-chip">quit</li><li class="vc-chip">stand down</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">take office</li><li class="vc-chip">take charge</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The chairman decided to <b>step down</b> after ten years. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She will <b>step down</b> as captain at the end of the season.</p></li><li><span class="vc-n">3</span><p class="vc-s">Public anger forced the mayor to <b>step down</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">step down + as + position</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/23.png" alt="Illustration of the phrasal verb step down: An elderly chairman in a suit walks down from a raised platform, leaving his large chair empty, " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The chairman decided to <mark class="vc-hl">step down</mark> after ten years.</p></div></div>
      </div></div>
    `
  },
  69: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nStep down",
    options: ["Climb a ladder", "Resign from a position", "Reduce speed", "Accept a promotion"],
    correct: "2",
    exptext: "✅ Step down means to leave an important position. 📌 A leader steps down from the chair. ❌ Accept a promotion means moving up, not leaving."
  },
  70: {
    questext: "Select the most appropriate option to fill in the blank.\nThe director had to ______ after the money scandal became public.",
    options: ["step in", "step out", "step up", "step down"],
    correct: "4",
    exptext: "✅ Step down fits because a scandal can force a director to resign. 📌 Down means leaving the high post. ❌ Step in means to get involved in order to help."
  },
  71: {
    type: "concept", icon: "👂", accent: "#69c723", pauseTimer: true,
    title: "Stick out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:105,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to extend or project outwards</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाहर निकलना, बाहर निकालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">protrude</li><li class="vc-chip">jut out</li><li class="vc-chip">poke out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">pull in</li><li class="vc-chip">withdraw</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>stick out</b> your head from a moving bus.</p></li><li><span class="vc-n">2</span><p class="vc-s">A rusty nail <b>sticks out</b> from the old wooden bench. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The boy <b>stuck</b> his tongue <b>out</b> at his sister.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stick out + part of body, or stick + it + out</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Stick out also means to be very noticeable.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/24.png" alt="Illustration of the phrasal verb stick out: A close view of an old wooden bench with a bent rusty nail poking upward, while a man stops just" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A rusty nail <mark class="vc-hl">sticks out</mark> from the old wooden bench.</p></div></div>
      </div></div>
    `
  },
  72: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nStick out",
    options: ["Withdraw", "Project", "Extend", "Paste"],
    correct: "1",
    exptext: "✅ Stick out means to push outward, so withdraw is the opposite. 📌 To withdraw is to pull back in. ❌ Project is a synonym."
  },
  73: {
    questext: "Select the most appropriate option to fill in the blank.\nThe doctor asked the child to ______ her tongue.",
    options: ["stick to", "stick with", "stick out", "stick around"],
    correct: "3",
    exptext: "✅ Stick out fits because a doctor asks a patient to show the tongue. 📌 Out means outward. ❌ Stick around means to remain in a place."
  },
  74: {
    type: "concept", icon: "📌", accent: "#c79623", pauseTimer: true,
    title: "Stick to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,150,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to continue with something without changing it</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">टिके रहना, कायम रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">adhere to</li><li class="vc-chip">follow</li><li class="vc-chip">keep to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give up</li><li class="vc-chip">deviate from</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">If you <b>stick to</b> your timetable, you will finish the syllabus. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The witness <b>stuck to</b> his story during questioning.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>stick to</b> the topic during the debate.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stick to + plan, promise or topic</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/25.png" alt="Illustration of the phrasal verb stick to: A focused student studies at a desk beside a large colourful timetable with many ticks, ignoring " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">If you <mark class="vc-hl">stick to</mark> your timetable, you will finish the syllabus.</p></div></div>
      </div></div>
    `
  },
  75: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nStick to",
    options: ["Paste a label", "Continue without changing", "Change one's mind", "Break a rule"],
    correct: "2",
    exptext: "✅ Stick to means to keep following something. 📌 Glue keeps things fixed, and so does this phrase. ❌ Change one's mind is the opposite."
  },
  76: {
    questext: "Select the most appropriate option to fill in the blank.\nA good speaker should ______ the point and avoid useless details.",
    options: ["stick out", "stick up for", "stick up", "stick to"],
    correct: "4",
    exptext: "✅ Stick to fits because a speaker should not move away from the point. 📌 Stick to the point is a common expression. ❌ Stick out means to project."
  },
  77: {
    type: "concept", icon: "🧲", accent: "#c72340", pauseTimer: true,
    title: "Stick with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,64;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to continue with or stay close to</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साथ बने रहना, उसी को जारी रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">stay with</li><li class="vc-chip">continue with</li><li class="vc-chip">remain loyal to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">abandon</li><li class="vc-chip">switch from</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We decided to <b>stick with</b> our old supplier.</p></li><li><span class="vc-n">2</span><p class="vc-s"><b>Stick with</b> me so that you do not get lost. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">He found the course hard but chose to <b>stick with</b> it.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">stick with + person or choice</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/26.png" alt="Illustration of the phrasal verb stick with: In a crowded village fair, a small girl holds tightly to her father's hand as they walk togethe" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q"><mark class="vc-hl">Stick with</mark> me so that you do not get lost.</p></div></div>
      </div></div>
    `
  },
  78: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nStick with",
    options: ["Abandon", "Continue", "Follow", "Attach"],
    correct: "1",
    exptext: "✅ Stick with means to continue with something, so abandon is the opposite. 📌 To abandon is to leave behind. ❌ Continue is a synonym."
  },
  79: {
    questext: "Select the most appropriate option to fill in the blank.\nThough new apps appeared, she preferred to ______ her old method of taking notes.",
    options: ["stick out", "stick up", "stick with", "stick around"],
    correct: "3",
    exptext: "✅ Stick with fits because she continued her old method. 📌 Stick with means do not switch. ❌ Stick around means to stay in a place."
  },
  80: {
    type: "concept", icon: "😠", accent: "#bf23c7", pauseTimer: true,
    title: "Storm out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:191,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave a place suddenly and angrily</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">गुस्से में बाहर निकल जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">walk out</li><li class="vc-chip">march off</li><li class="vc-chip">flounce out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stroll in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He <b>stormed out</b> of the meeting after the insult. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She slammed her book shut and <b>stormed out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Several members <b>stormed out</b> in protest against the decision.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">storm out + of + place</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Imagine a person leaving like a storm, loud and fierce.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/27.png" alt="Illustration of the phrasal verb storm out: A red-faced man marches out of an office meeting room, slamming the door so hard that papers fly" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He <mark class="vc-hl">stormed out</mark> of the meeting after the insult.</p></div></div>
      </div></div>
    `
  },
  81: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nStorm out",
    options: ["Start raining", "Leave angrily", "Attack a fort", "Enter quietly"],
    correct: "2",
    exptext: "✅ Storm out means to leave suddenly in anger. 📌 A storm is violent, and so is this exit. ❌ Start raining takes the word storm too literally."
  },
  82: {
    questext: "Select the most appropriate option to fill in the blank.\nFurious at the accusation, Anil ______ of the room.",
    options: ["stormed in", "stormed off with", "stormed at", "stormed out"],
    correct: "4",
    exptext: "✅ Stormed out fits because an angry person left the room. 📌 Out shows leaving. ❌ Stormed in means entered angrily and does not agree with of."
  },
  83: {
    type: "concept", icon: "👨‍👦", accent: "#2f23c7", pauseTimer: true,
    title: "Take after",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:47,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to look or behave like an older relative</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पर जाना, से मिलता-जुलता होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">resemble</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">differ from</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Priya <b>takes after</b> her mother in looks and manners. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The boy <b>takes after</b> his grandfather and loves music.</p></li><li><span class="vc-n">3</span><p class="vc-s">Which of your parents do you <b>take after</b>?</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take after + older family member</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/28.png" alt="Illustration of the phrasal verb take after: A mother and her young daughter stand side by side before a mirror, sharing the same curly hair" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Priya <mark class="vc-hl">takes after</mark> her mother in looks and manners.</p></div></div>
      </div></div>
    `
  },
  84: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTake after",
    options: ["Differ from", "Resemble", "Follow", "Admire"],
    correct: "1",
    exptext: "✅ Take after means to resemble a relative, so differ from is the opposite. 📌 One shows likeness and the other shows difference. ❌ Resemble is a synonym."
  },
  85: {
    questext: "Select the most appropriate option to fill in the blank.\nWith his sharp nose and quick temper, the child seems to ______ his father.",
    options: ["take in", "take on", "take after", "take over"],
    correct: "3",
    exptext: "✅ Take after fits because the child resembles his father. 📌 Take after is used for family likeness. ❌ Take over means to gain control."
  },
  86: {
    type: "concept", icon: "🔧", accent: "#23a7c7", pauseTimer: true,
    title: "Take apart",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,167,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to separate something into its pieces</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पुर्ज़े अलग करना, खोलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">dismantle</li><li class="vc-chip">disassemble</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">assemble</li><li class="vc-chip">put together</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The mechanic had to <b>take</b> the engine <b>apart</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">My brother loves to <b>take apart</b> old radios.</p></li><li><span class="vc-n">3</span><p class="vc-s">It is easy to <b>take</b> this table <b>apart</b> before moving.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take apart + machine, or take + it + apart</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/29.png" alt="Illustration of the phrasal verb take apart: In a garage, a mechanic carefully removes parts from a car engine and lays bolts, gears and pip" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The mechanic had to <mark class="vc-hl">take</mark> the engine <mark class="vc-hl">apart</mark>.</p></div></div>
      </div></div>
    `
  },
  87: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTake apart",
    options: ["Keep at a distance", "Separate into pieces", "Join in an event", "Repair completely"],
    correct: "2",
    exptext: "✅ Take apart means to separate the pieces of something. 📌 Apart means not together. ❌ Join in an event is the meaning of take part."
  },
  88: {
    questext: "Select the most appropriate option to fill in the blank.\nTo clean the fan properly, you must first ______ it ______ with care.",
    options: ["take, after", "take, to", "take, up", "take, apart"],
    correct: "4",
    exptext: "✅ Take apart fits because the fan is separated into pieces for cleaning. 📌 Apart means in pieces. ❌ Take up means to start an activity."
  },
  89: {
    type: "concept", icon: "✋", accent: "#23c758", pauseTimer: true,
    title: "Take away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,88;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to remove something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छीन लेना, हटा लेना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">remove</li><li class="vc-chip">confiscate</li><li class="vc-chip">withdraw</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give back</li><li class="vc-chip">return</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The teacher may <b>take away</b> your phone during the test. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">This medicine will <b>take</b> the pain <b>away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Nobody can <b>take away</b> the knowledge you have gained.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take away + thing, or take + it + away</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/30.png" alt="Illustration of the phrasal verb take away: In an examination hall, an invigilator firmly collects a mobile phone from a surprised student w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The teacher may <mark class="vc-hl">take away</mark> your phone during the test.</p></div></div>
      </div></div>
    `
  },
  90: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTake away",
    options: ["Give back", "Remove", "Subtract", "Carry"],
    correct: "1",
    exptext: "✅ Take away means to remove, so give back is the opposite. 📌 One takes from you and the other returns to you. ❌ Remove is a synonym."
  },
  91: {
    questext: "Select the most appropriate option to fill in the blank.\nThe court order may ______ his right to drive for a year.",
    options: ["take after", "take in", "take away", "take to"],
    correct: "3",
    exptext: "✅ Take away fits because a right is being removed. 📌 Away means gone. ❌ Take to means to begin to like something."
  },
  92: {
    type: "concept", icon: "↩️", accent: "#7ec723", pauseTimer: true,
    title: "Take back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:126,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to withdraw a statement or return something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">वापस लेना, लौटाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">withdraw</li><li class="vc-chip">retract</li><li class="vc-chip">return</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stand by</li><li class="vc-chip">repeat</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I <b>take back</b> what I said about your cooking.</p></li><li><span class="vc-n">2</span><p class="vc-s">If the shirt does not fit, <b>take</b> it <b>back</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The leader refused to <b>take back</b> his harsh remarks.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take back + words or goods, or take + it + back</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/31.png" alt="Illustration of the phrasal verb take back: At a clothing shop counter, a man returns a shirt that is far too large for him, while the polit" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">If the shirt does not fit, <mark class="vc-hl">take</mark> it <mark class="vc-hl">back</mark>.</p></div></div>
      </div></div>
    `
  },
  93: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTake back",
    options: ["Sit behind", "Withdraw a statement", "Repeat loudly", "Borrow money"],
    correct: "2",
    exptext: "✅ Take back means to withdraw words or return something. 📌 Back means reversing what was done. ❌ Repeat loudly keeps the statement instead of withdrawing it."
  },
  94: {
    questext: "Select the most appropriate option to fill in the blank.\nHe realised his mistake and agreed to ______ his rude words.",
    options: ["take up", "take in", "take on", "take back"],
    correct: "4",
    exptext: "✅ Take back fits because he is withdrawing rude words. 📌 Take back your words means apologise for saying them. ❌ Take on means to accept work."
  },
  95: {
    type: "concept", icon: "🧠", accent: "#c78123", pauseTimer: true,
    title: "Take in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,129,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to understand fully or to deceive</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">समझ पाना, धोखा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">understand</li><li class="vc-chip">absorb</li><li class="vc-chip">deceive</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">miss</li><li class="vc-chip">misunderstand</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The lecture was too fast for me to <b>take in</b>.</p></li><li><span class="vc-n">2</span><p class="vc-s">Do not be <b>taken in</b> by offers of easy money. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">His innocent face <b>took</b> everyone <b>in</b> for months.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take in + information, or take + person + in</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/32.png" alt="Illustration of the phrasal verb take in: A smiling stranger offers a shining fake gold brick to an eager villager, while a torn label shows" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not be <mark class="vc-hl">taken in</mark> by offers of easy money.</p></div></div>
      </div></div>
    `
  },
  96: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTake in",
    options: ["Misunderstand", "Absorb", "Cheat", "Include"],
    correct: "1",
    exptext: "✅ Take in can mean to understand, so misunderstand is the opposite. 📌 What you take in enters your mind. ❌ Absorb is a synonym."
  },
  97: {
    questext: "Select the most appropriate option to fill in the blank.\nMany buyers were ______ by the false advertisement and lost their money.",
    options: ["taken off", "taken up", "taken in", "taken over"],
    correct: "3",
    exptext: "✅ Taken in fits because the buyers were deceived. 📌 Taken in means fooled. ❌ Taken over means brought under another's control."
  },
  98: {
    type: "concept", icon: "✈️", accent: "#c72355", pauseTimer: true,
    title: "Take off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,85;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave the ground and begin flying</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उड़ान भरना, कपड़े उतारना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">lift off</li><li class="vc-chip">depart</li><li class="vc-chip">become airborne</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">land</li><li class="vc-chip">touch down</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The plane will <b>take off</b> in ten minutes. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>take off</b> your shoes before entering the temple.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her business began to <b>take off</b> after the festival season.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take off, or take off + clothing</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Take off also means to remove clothes or to become suddenly successful.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/33.png" alt="Illustration of the phrasal verb take off: A large passenger aeroplane lifts from a runway into a bright blue sky, while a child at the airp" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The plane will <mark class="vc-hl">take off</mark> in ten minutes.</p></div></div>
      </div></div>
    `
  },
  99: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTake off",
    options: ["Put on clothes", "Leave the ground and fly", "Come down to land", "Stay at work"],
    correct: "2",
    exptext: "✅ Take off means to rise into the air. 📌 The wheels come off the ground. ❌ Come down to land is the opposite idea."
  },
  100: {
    questext: "Select the most appropriate option to fill in the blank.\nVisitors are requested to ______ their caps inside the hall.",
    options: ["take up", "take after", "take over", "take off"],
    correct: "4",
    exptext: "✅ Take off fits because caps are removed. 📌 Off means away from the body. ❌ Take up means to begin an activity or occupy space."
  },
  101: {
    type: "concept", icon: "💼", accent: "#aa23c7", pauseTimer: true,
    title: "Take on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:170,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to accept work or responsibility</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ज़िम्मेदारी लेना, काम पर रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">accept</li><li class="vc-chip">undertake</li><li class="vc-chip">hire</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">refuse</li><li class="vc-chip">turn down</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She is ready to <b>take on</b> more responsibility. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The firm will <b>take on</b> fifty new workers this year.</p></li><li><span class="vc-n">3</span><p class="vc-s">The task was risky, but he <b>took</b> it <b>on</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take on + work or worker, or take + it + on</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Take on can also mean to fight or compete against someone.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/34.png" alt="Illustration of the phrasal verb take on: A confident young woman smiles and accepts a tall pile of files from her manager in a bright, busy" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She is ready to <mark class="vc-hl">take on</mark> more responsibility.</p></div></div>
      </div></div>
    `
  },
  102: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTake on",
    options: ["Refuse", "Accept", "Employ", "Challenge"],
    correct: "1",
    exptext: "✅ Take on means to accept work, so refuse is the opposite. 📌 To refuse is to say no to the load. ❌ Employ is close in meaning."
  },
  103: {
    questext: "Select the most appropriate option to fill in the blank.\nI am too busy this month to ______ any extra work.",
    options: ["take off", "take after", "take on", "take in"],
    correct: "3",
    exptext: "✅ Take on fits because it means to accept work. 📌 On means added to your load. ❌ Take in means to understand or deceive."
  },
  104: {
    type: "concept", icon: "📤", accent: "#232cc7", pauseTimer: true,
    title: "Take out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,44,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to remove something from inside a place</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाहर निकालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">remove</li><li class="vc-chip">extract</li><li class="vc-chip">pull out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">put in</li><li class="vc-chip">insert</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He <b>took out</b> his wallet to pay the driver. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The dentist had to <b>take</b> the bad tooth <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>take out</b> the rubbish before you leave.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take out + thing, or take + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/35.png" alt="Illustration of the phrasal verb take out: Beside an autorickshaw, a passenger pulls a brown wallet from his pocket while the driver waits w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He <mark class="vc-hl">took out</mark> his wallet to pay the driver.</p></div></div>
      </div></div>
    `
  },
  105: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTake out",
    options: ["Put inside", "Remove from inside", "Go to sleep", "Give up hope"],
    correct: "2",
    exptext: "✅ Take out means to remove something from a place. 📌 Out shows movement from inside. ❌ Put inside is the opposite."
  },
  106: {
    questext: "Select the most appropriate option to fill in the blank.\nYou should ______ insurance before travelling abroad.",
    options: ["take in", "take after", "take to", "take out"],
    correct: "4",
    exptext: "✅ Take out fits because to take out insurance means to obtain it. 📌 We take out a loan or a policy. ❌ Take to means to start liking something."
  },
  107: {
    type: "concept", icon: "🏢", accent: "#23bcc7", pauseTimer: true,
    title: "Take over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,188,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to gain control or responsibility of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कार्यभार सँभालना, अधिग्रहण करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">assume control of</li><li class="vc-chip">acquire</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hand over</li><li class="vc-chip">give up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The daughter will <b>take over</b> the family business soon. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A larger company plans to <b>take over</b> our firm.</p></li><li><span class="vc-n">3</span><p class="vc-s">When the driver felt tired, his friend <b>took over</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take over + duty or company, or take + it + over</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/36.png" alt="Illustration of the phrasal verb take over: An elderly shop owner happily hands a large bunch of keys to his daughter inside a well-stocked " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The daughter will <mark class="vc-hl">take over</mark> the family business soon.</p></div></div>
      </div></div>
    `
  },
  108: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTake over",
    options: ["Hand over", "Assume", "Capture", "Manage"],
    correct: "1",
    exptext: "✅ Take over means to receive control, so hand over is the opposite. 📌 One receives and the other gives. ❌ Assume is a synonym."
  },
  109: {
    questext: "Select the most appropriate option to fill in the blank.\nThe new principal will ______ charge of the school from Monday.",
    options: ["take off", "take after", "take over", "take apart"],
    correct: "3",
    exptext: "✅ Take over fits because the principal will assume charge. 📌 Take over charge means begin to control. ❌ Take off means to remove or to fly."
  },
  110: {
    type: "concept", icon: "🎨", accent: "#23c743", pauseTimer: true,
    title: "Take up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,67;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to start a new activity</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">शुरू करना, जगह या समय घेरना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">begin</li><li class="vc-chip">adopt</li><li class="vc-chip">pursue</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give up</li><li class="vc-chip">quit</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">My father decided to <b>take up</b> gardening after retirement. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">This huge sofa will <b>take up</b> too much space.</p></li><li><span class="vc-n">3</span><p class="vc-s">She heard about yoga and soon <b>took</b> it <b>up</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">take up + hobby, job, time or space</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/37.png" alt="Illustration of the phrasal verb take up: A cheerful retired man in a straw hat plants flower seedlings in his garden, with a new watering c" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">My father decided to <mark class="vc-hl">take up</mark> gardening after retirement.</p></div></div>
      </div></div>
    `
  },
  111: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTake up",
    options: ["Stop a habit", "Begin an activity", "Wake up early", "Lift a heavy load"],
    correct: "2",
    exptext: "✅ Take up means to start doing something such as a hobby. 📌 You pick up a new interest. ❌ Stop a habit is the meaning of give up."
  },
  112: {
    questext: "Select the most appropriate option to fill in the blank.\nTo stay fit, Kavya has decided to ______ swimming.",
    options: ["take in", "take back", "take after", "take up"],
    correct: "4",
    exptext: "✅ Take up fits because she is starting a new activity. 📌 Take up a sport means begin it. ❌ Take back means to return or withdraw."
  },
  113: {
    type: "concept", icon: "💔", accent: "#93c723", pauseTimer: true,
    title: "Tear apart",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:147,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pull something to pieces or divide it badly</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चीर डालना, फूट डालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">rip up</li><li class="vc-chip">divide</li><li class="vc-chip">destroy</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">unite</li><li class="vc-chip">put together</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The hungry dogs began to <b>tear apart</b> the old sack.</p></li><li><span class="vc-n">2</span><p class="vc-s">A bitter quarrel over land <b>tore</b> the family <b>apart</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">Civil war can <b>tear apart</b> a peaceful nation.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">tear apart + thing or group, or tear + it + apart</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/38.png" alt="Illustration of the phrasal verb tear apart: Two angry brothers stand back to back on either side of a cracked courtyard, while their sad ol" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A bitter quarrel over land <mark class="vc-hl">tore</mark> the family <mark class="vc-hl">apart</mark>.</p></div></div>
      </div></div>
    `
  },
  114: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTear apart",
    options: ["Unite", "Destroy", "Separate", "Criticise"],
    correct: "1",
    exptext: "✅ Tear apart means to divide or destroy, so unite is the opposite. 📌 To unite is to make one. ❌ Separate is close in meaning."
  },
  115: {
    questext: "Select the most appropriate option to fill in the blank.\nJealousy and suspicion can ______ even the closest friends.",
    options: ["tear off", "tear up", "tear apart", "tear into"],
    correct: "3",
    exptext: "✅ Tear apart fits because jealousy can divide friends. 📌 Apart means separated. ❌ Tear into means to attack or criticise strongly."
  },
  116: {
    type: "concept", icon: "🏚️", accent: "#c76c23", pauseTimer: true,
    title: "Tear down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,108,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to demolish a building or structure</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">गिरा देना, ढहा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">demolish</li><li class="vc-chip">pull down</li><li class="vc-chip">knock down</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">build</li><li class="vc-chip">erect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The authorities will <b>tear down</b> the unsafe building. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">They bought the old house only to <b>tear</b> it <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Workers began to <b>tear down</b> the broken boundary wall.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">tear down + building, or tear + it + down</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/39.png" alt="Illustration of the phrasal verb tear down: A yellow demolition machine pushes into a cracked old building, raising clouds of dust, while wo" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The authorities will <mark class="vc-hl">tear down</mark> the unsafe building.</p></div></div>
      </div></div>
    `
  },
  117: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTear down",
    options: ["Weep loudly", "Demolish", "Construct", "Copy down"],
    correct: "2",
    exptext: "✅ Tear down means to destroy a structure. 📌 The building is brought down to the ground. ❌ Construct is the opposite."
  },
  118: {
    questext: "Select the most appropriate option to fill in the blank.\nThe city plans to ______ the old stadium and build a new one.",
    options: ["tear off", "tear away", "tear into", "tear down"],
    correct: "4",
    exptext: "✅ Tear down fits because the old stadium is to be demolished. 📌 Down means to the ground. ❌ Tear away means to force yourself to leave."
  },
  119: {
    type: "concept", icon: "💡", accent: "#c7236a", pauseTimer: true,
    title: "Think of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,106;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to have an idea or consider something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">के बारे में सोचना, उपाय सूझना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">consider</li><li class="vc-chip">imagine</li><li class="vc-chip">come up with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">forget</li><li class="vc-chip">overlook</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Can you <b>think of</b> a better way to solve this? <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She always <b>thinks of</b> others before herself.</p></li><li><span class="vc-n">3</span><p class="vc-s">I could not <b>think of</b> his name at that moment.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">think of + idea, person or thing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/40.png" alt="Illustration of the phrasal verb think of: A boy sits at a desk with a puzzle, smiling suddenly as a glowing light bulb appears above his he" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Can you <mark class="vc-hl">think of</mark> a better way to solve this?</p></div></div>
      </div></div>
    `
  },
  120: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nThink of",
    options: ["Overlook", "Consider", "Invent", "Recall"],
    correct: "1",
    exptext: "✅ Think of means to consider, so overlook is the opposite. 📌 To overlook is to fail to notice. ❌ Consider is a synonym."
  },
  121: {
    questext: "Select the most appropriate option to fill in the blank.\nWhat do you ______ the new library building?",
    options: ["think over", "think up", "think of", "think through"],
    correct: "3",
    exptext: "✅ Think of fits because the question asks for an opinion. 📌 What do you think of is a common question. ❌ Think up means to invent."
  },
  122: {
    type: "concept", icon: "🤔", accent: "#9523c7", pauseTimer: true,
    title: "Think over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:149,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to consider carefully before deciding</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अच्छी तरह विचार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">consider</li><li class="vc-chip">reflect on</li><li class="vc-chip">ponder</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">decide hastily</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>think over</b> my offer and reply by Friday. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">It is a big decision, so <b>think</b> it <b>over</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">He took a long walk to <b>think over</b> the matter.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">think over + offer, or think + it + over</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/41.png" alt="Illustration of the phrasal verb think over: A thoughtful woman sits by a window holding an offer letter, chin on hand, with a calendar and " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">think over</mark> my offer and reply by Friday.</p></div></div>
      </div></div>
    `
  },
  123: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nThink over",
    options: ["Forget quickly", "Consider carefully", "Decide at once", "Speak loudly"],
    correct: "2",
    exptext: "✅ Think over means to consider something with care. 📌 You turn the idea over in your mind. ❌ Decide at once gives no time for thought."
  },
  124: {
    questext: "Select the most appropriate option to fill in the blank.\nBefore accepting the job, I need a few days to ______ it ______.",
    options: ["think, of", "think, back", "think, up", "think, over"],
    correct: "4",
    exptext: "✅ Think it over fits because time is needed for careful thought. 📌 Over means again and again. ❌ Think it up means to invent it."
  },
  125: {
    type: "concept", icon: "🗑️", accent: "#2341c7", pauseTimer: true,
    title: "Throw away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,65,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to get rid of something or waste it</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">फेंक देना, गँवा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">discard</li><li class="vc-chip">dispose of</li><li class="vc-chip">waste</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep</li><li class="vc-chip">preserve</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Do not <b>throw away</b> old newspapers; we can recycle them. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The milk has turned sour, so <b>throw</b> it <b>away</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">He <b>threw away</b> a golden chance through carelessness.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">throw away + thing, or throw + it + away</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/42.png" alt="Illustration of the phrasal verb throw away: A girl stops her father just as he is about to drop a bundle of old newspapers into a bin, poin" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Do not <mark class="vc-hl">throw away</mark> old newspapers; we can recycle them.</p></div></div>
      </div></div>
    `
  },
  126: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nThrow away",
    options: ["Preserve", "Discard", "Waste", "Scatter"],
    correct: "1",
    exptext: "✅ Throw away means to discard, so preserve is the opposite. 📌 To preserve is to keep safe. ❌ Discard is a synonym."
  },
  127: {
    questext: "Select the most appropriate option to fill in the blank.\nDo not ______ this opportunity; it may never come again.",
    options: ["throw up", "throw in", "throw away", "throw at"],
    correct: "3",
    exptext: "✅ Throw away fits because it means to waste an opportunity. 📌 What is thrown away is lost. ❌ Throw in means to add something extra."
  },
  128: {
    type: "concept", icon: "🚷", accent: "#23c7be", pauseTimer: true,
    title: "Throw out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,190;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to force someone to leave or to discard something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाहर निकाल देना, खारिज करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">expel</li><li class="vc-chip">eject</li><li class="vc-chip">discard</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">welcome in</li><li class="vc-chip">accept</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The guard had to <b>throw out</b> the noisy visitor. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We should <b>throw out</b> these broken chairs.</p></li><li><span class="vc-n">3</span><p class="vc-s">The committee <b>threw</b> the proposal <b>out</b> without discussion.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">throw out + person or thing, or throw + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/43.png" alt="Illustration of the phrasal verb throw out: A tall security guard firmly leads a shouting man out through the glass door of a quiet auditori" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The guard had to <mark class="vc-hl">throw out</mark> the noisy visitor.</p></div></div>
      </div></div>
    `
  },
  129: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nThrow out",
    options: ["Invite inside", "Force to leave", "Catch a ball", "Praise openly"],
    correct: "2",
    exptext: "✅ Throw out means to remove a person or thing by force or rejection. 📌 Out means no longer inside. ❌ Invite inside is the opposite."
  },
  130: {
    questext: "Select the most appropriate option to fill in the blank.\nThe court may ______ the case for lack of evidence.",
    options: ["throw up", "throw in", "throw on", "throw out"],
    correct: "4",
    exptext: "✅ Throw out fits because a court can dismiss a weak case. 📌 To throw out a case is to reject it. ❌ Throw on means to wear clothes quickly."
  },
  131: {
    type: "concept", icon: "🤢", accent: "#23c72e", pauseTimer: true,
    title: "Throw up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,46;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to vomit</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उल्टी करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">vomit</li><li class="vc-chip">be sick</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep down</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The rough boat ride made several passengers <b>throw up</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The baby <b>threw up</b> soon after drinking the milk.</p></li><li><span class="vc-n">3</span><p class="vc-s">He felt dizzy and thought he would <b>throw up</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">throw up</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Throw up can also mean to bring a new problem or result to notice.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/44.png" alt="Illustration of the phrasal verb throw up: On a small boat tossing on high waves, a pale passenger leans over the side holding his stomach, " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The rough boat ride made several passengers <mark class="vc-hl">throw up</mark>.</p></div></div>
      </div></div>
    `
  },
  132: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nThrow up",
    options: ["Keep down", "Vomit", "Toss up", "Give up"],
    correct: "1",
    exptext: "✅ Throw up means to vomit, so keep down is the opposite. 📌 Food kept down stays in the stomach. ❌ Vomit is a synonym."
  },
  133: {
    questext: "Select the most appropriate option to fill in the blank.\nThe smell was so bad that I almost wanted to ______.",
    options: ["throw in", "throw away", "throw up", "throw on"],
    correct: "3",
    exptext: "✅ Throw up fits because a very bad smell can make a person vomit. 📌 Food comes up and out. ❌ Throw away means to discard."
  },
  134: {
    type: "concept", icon: "🙅", accent: "#a8c723", pauseTimer: true,
    title: "Turn away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:168,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to refuse entry or help to someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लौटा देना, प्रवेश न देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">refuse</li><li class="vc-chip">reject</li><li class="vc-chip">send away</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">admit</li><li class="vc-chip">welcome</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The stadium was full, so guards had to <b>turn</b> people <b>away</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A good hospital should never <b>turn away</b> a poor patient.</p></li><li><span class="vc-n">3</span><p class="vc-s">She did not <b>turn away</b> the hungry traveller.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn away + person, or turn + person + away</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/45.png" alt="Illustration of the phrasal verb turn away: At a crowded stadium gate, guards raise their palms to stop disappointed fans holding tickets, w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The stadium was full, so guards had to <mark class="vc-hl">turn</mark> people <mark class="vc-hl">away</mark>.</p></div></div>
      </div></div>
    `
  },
  135: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTurn away",
    options: ["Give shelter", "Refuse entry", "Rotate a wheel", "Arrive late"],
    correct: "2",
    exptext: "✅ Turn away means to refuse to admit or help someone. 📌 The person is made to turn and go away. ❌ Give shelter is the opposite."
  },
  136: {
    questext: "Select the most appropriate option to fill in the blank.\nThe club will ______ anyone who does not carry a membership card.",
    options: ["turn up", "turn over", "turn into", "turn away"],
    correct: "4",
    exptext: "✅ Turn away fits because people without cards are refused entry. 📌 Away means not allowed in. ❌ Turn up means to arrive or increase volume."
  },
  137: {
    type: "concept", icon: "🔙", accent: "#c75723", pauseTimer: true,
    title: "Turn back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,87,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to return the way you came</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">वापस मुड़ना, लौटा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">return</li><li class="vc-chip">go back</li><li class="vc-chip">retreat</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">proceed</li><li class="vc-chip">go ahead</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Heavy snow forced the climbers to <b>turn back</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The police <b>turned</b> the travellers <b>back</b> at the border.</p></li><li><span class="vc-n">3</span><p class="vc-s">Once you begin this mission, you cannot <b>turn back</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn back, or turn + person + back</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/46.png" alt="Illustration of the phrasal verb turn back: On a snowy mountain slope, two climbers in thick jackets turn around and walk downhill, while a " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Heavy snow forced the climbers to <mark class="vc-hl">turn back</mark>.</p></div></div>
      </div></div>
    `
  },
  138: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTurn back",
    options: ["Proceed", "Retreat", "Reverse", "Reply"],
    correct: "1",
    exptext: "✅ Turn back means to return, so proceed is the opposite. 📌 To proceed is to move forward. ❌ Retreat is a synonym."
  },
  139: {
    questext: "Select the most appropriate option to fill in the blank.\nThe bridge was broken, so we had to ______ and take another road.",
    options: ["turn on", "turn into", "turn back", "turn out"],
    correct: "3",
    exptext: "✅ Turn back fits because a broken bridge forces a return. 📌 Back means the way you came. ❌ Turn out means to happen in a certain way."
  },
  140: {
    type: "concept", icon: "👎", accent: "#c7237f", pauseTimer: true,
    title: "Turn down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,127;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to refuse an offer or request</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अस्वीकार करना, आवाज़ कम करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">reject</li><li class="vc-chip">refuse</li><li class="vc-chip">decline</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">accept</li><li class="vc-chip">approve</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She decided to <b>turn down</b> the job offer. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The bank may <b>turn</b> your loan request <b>down</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>turn down</b> the radio; the baby is sleeping.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn down + offer or volume, or turn + it + down</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/47.png" alt="Illustration of the phrasal verb turn down: A polite young woman pushes an offer letter back across a desk and shakes her head, while the su" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She decided to <mark class="vc-hl">turn down</mark> the job offer.</p></div></div>
      </div></div>
    `
  },
  141: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTurn down",
    options: ["Accept", "Reject", "Increase", "Invite"],
    correct: "2",
    exptext: "✅ Turn down means to refuse an offer. 📌 A thumb turned down shows no. ❌ Accept is the opposite."
  },
  142: {
    questext: "Select the most appropriate option to fill in the blank.\nI had to ______ the invitation because I had an examination that day.",
    options: ["turn up", "turn into", "turn over", "turn down"],
    correct: "4",
    exptext: "✅ Turn down fits because the invitation had to be refused. 📌 Down means no. ❌ Turn over means to flip something."
  },
  143: {
    type: "concept", icon: "🦋", accent: "#8023c7", pauseTimer: true,
    title: "Turn into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:128,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to change and become something different</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">में बदल जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">become</li><li class="vc-chip">change into</li><li class="vc-chip">transform into</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">remain</li><li class="vc-chip">stay as</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A caterpillar will slowly <b>turn into</b> a butterfly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The small argument soon <b>turned into</b> a serious fight.</p></li><li><span class="vc-n">3</span><p class="vc-s">Heat will <b>turn</b> the ice <b>into</b> water.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn into + new form</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/48.png" alt="Illustration of the phrasal verb turn into: On a green branch, a caterpillar, a hanging cocoon and a bright butterfly appear side by side, s" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A caterpillar will slowly <mark class="vc-hl">turn into</mark> a butterfly.</p></div></div>
      </div></div>
    `
  },
  144: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTurn into",
    options: ["Remain", "Become", "Convert", "Enter"],
    correct: "1",
    exptext: "✅ Turn into means to change into something, so remain is the opposite. 📌 To remain is to stay the same. ❌ Become is a synonym."
  },
  145: {
    questext: "Select the most appropriate option to fill in the blank.\nWith hard work, the barren field may ______ a green farm.",
    options: ["turn out", "turn up", "turn into", "turn over"],
    correct: "3",
    exptext: "✅ Turn into fits because the field changes into a farm. 📌 Into shows a new form. ❌ Turn out is not followed directly by a new form like this."
  },
  146: {
    type: "concept", icon: "🔌", accent: "#2356c7", pauseTimer: true,
    title: "Turn off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,86,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop a machine, light or water supply</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बंद करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">switch off</li><li class="vc-chip">shut off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">turn on</li><li class="vc-chip">switch on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Remember to <b>turn off</b> the lights before leaving. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The tap is running, so please <b>turn</b> it <b>off</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">You should <b>turn off</b> your phone inside the hall.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn off + device, or turn + it + off</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/49.png" alt="Illustration of the phrasal verb turn off: A boy at the doorway presses a wall switch with his school bag on his shoulder, as the bright roo" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Remember to <mark class="vc-hl">turn off</mark> the lights before leaving.</p></div></div>
      </div></div>
    `
  },
  147: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTurn off",
    options: ["Start a machine", "Stop a device from working", "Increase the volume", "Change the colour"],
    correct: "2",
    exptext: "✅ Turn off means to stop a device or supply. 📌 Off means not working. ❌ Start a machine is the opposite."
  },
  148: {
    questext: "Select the most appropriate option to fill in the blank.\nTo save water, always ______ the tap while brushing your teeth.",
    options: ["turn up", "turn out", "turn over", "turn off"],
    correct: "4",
    exptext: "✅ Turn off fits because closing the tap saves water. 📌 Off means stopped. ❌ Turn up means to increase the flow or volume."
  },
  149: {
    type: "concept", icon: "💡", accent: "#23c7a9", pauseTimer: true,
    title: "Turn on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,169;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to start a machine, light or water supply</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चालू करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">switch on</li><li class="vc-chip">start</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">turn off</li><li class="vc-chip">switch off</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>turn on</b> the fan; it is very hot.</p></li><li><span class="vc-n">2</span><p class="vc-s">The room was dark, so she <b>turned</b> the lamp <b>on</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">You must <b>turn on</b> the computer before the class.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn on + device, or turn + it + on</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/50.png" alt="Illustration of the phrasal verb turn on: In a dark study room, a young woman presses the switch of a table lamp, and warm yellow light spre" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The room was dark, so she <mark class="vc-hl">turned</mark> the lamp <mark class="vc-hl">on</mark>.</p></div></div>
      </div></div>
    `
  },
  150: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTurn on",
    options: ["Turn off", "Start", "Turn up", "Operate"],
    correct: "1",
    exptext: "✅ Turn on means to start a device, so turn off is the opposite. 📌 On means working and off means stopped. ❌ Start is a synonym."
  },
  151: {
    questext: "Select the most appropriate option to fill in the blank.\nIt is getting dark; could you ______ the lights, please?",
    options: ["turn down", "turn into", "turn on", "turn away"],
    correct: "3",
    exptext: "✅ Turn on fits because lights are needed in the dark. 📌 On means working. ❌ Turn down means to reduce or refuse."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "two interlocking golden puzzle pieces, an open vintage dictionary and a brass quill pen" },
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"seal off\" at a glance, without reading anything: On a city street, police officers stretch yellow barrier tape between poles and stop curious people, while a gas repair van waits inside the empty closed area. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"see off\" at a glance, without reading anything: On a busy railway platform, a smiling family waves warmly to an elderly man who leans out of a train window, with his suitcase visible behind him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"see through\" at a glance, without reading anything: A sharp-eyed woman holds up a magician's cloth that has turned clear like glass, revealing the hidden rabbit behind it, while the surprised magician looks embarrassed. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"see to\" at a glance, without reading anything: In a kitchen, a plumber in blue overalls kneels with a wrench and fixes a dripping tap, while the relieved house owner watches and holds a bucket. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"send for\" at a glance, without reading anything: At night, a worried mother sits beside a feverish child in bed, while a doctor with a black bag hurries in through the open bedroom door. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set about\" at a glance, without reading anything: In a dusty storeroom, a family with rolled sleeves eagerly sweeps cobwebs, carries old boxes and wipes shelves, with sunlight entering through a small window. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set aside\" at a glance, without reading anything: At a wooden table, a young woman drops coins into a glass jar, with a small toy aeroplane and a travel photograph placed beside it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set back\" at a glance, without reading anything: At a half-built house flooded with rain water, workers stand under a shelter looking unhappy, while a large wall calendar shows many crossed days. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set down\" at a glance, without reading anything: By lantern light inside a tent, a bearded traveller writes carefully in a leather diary, with a folded compass and worn boots beside him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set off\" at a glance, without reading anything: Before sunrise, three trekkers with heavy backpacks and torches begin walking up a mountain path, while the sky turns orange behind the distant peak. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set out\" at a glance, without reading anything: A determined village girl carrying books walks along a long road toward a distant college building, with a bright rising sun behind it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"set up\" at a glance, without reading anything: A cheerful young man hangs a new signboard above a small bakery, while fresh bread trays and an oven are visible through the open shop door. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"show off\" at a glance, without reading anything: In a park, a grinning boy rides a bicycle with both arms spread wide, looking sideways to check whether two watching girls are impressed. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"show up\" at a glance, without reading anything: A sleepy young man with untidy hair rushes into a meeting room, while colleagues at the table point at a large wall clock. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"sit back\" at a glance, without reading anything: A man lounges lazily in a chair on a riverbank, hands behind his head, while factory pipes pour dirty water into the river before him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/16.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"sit through\" at a glance, without reading anything: In a large hall, a tired audience yawns and slumps in chairs while a speaker talks on endlessly beside a huge stack of pages. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/17.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stand by\" at a glance, without reading anything: In heavy rain, one friend holds a large umbrella over another who sits sadly on a bench, placing a comforting hand on his shoulder. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/18.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stand for\" at a glance, without reading anything: A white dove holding an olive branch flies beside a plain white flag, while children of different villages join hands calmly below. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/19.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stand out\" at a glance, without reading anything: In a crowd of people wearing grey clothes, one smiling woman in a bright yellow dress is clearly visible under a soft beam of light. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/20.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stand up for\" at a glance, without reading anything: In a school yard, a brave girl stands with arms spread in front of a nervous new boy, facing a group of teasing children. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/21.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stay away from\" at a glance, without reading anything: A mother gently pulls her curious child back from a fallen electric wire that throws sparks on a wet road near a pole. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/22.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stay up\" at a glance, without reading anything: Late at night, a tired student works at a desk under a lamp, with a clock showing two and a full moon outside the window. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/23.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"step down\" at a glance, without reading anything: An elderly chairman in a suit walks down from a raised platform, leaving his large chair empty, while colleagues applaud him respectfully. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/24.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stick out\" at a glance, without reading anything: A close view of an old wooden bench with a bent rusty nail poking upward, while a man stops just before sitting on it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/25.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stick to\" at a glance, without reading anything: A focused student studies at a desk beside a large colourful timetable with many ticks, ignoring friends who wave a cricket bat outside. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/26.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"stick with\" at a glance, without reading anything: In a crowded village fair, a small girl holds tightly to her father's hand as they walk together between colourful stalls. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/27.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"storm out\" at a glance, without reading anything: A red-faced man marches out of an office meeting room, slamming the door so hard that papers fly, while shocked colleagues stare. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/28.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take after\" at a glance, without reading anything: A mother and her young daughter stand side by side before a mirror, sharing the same curly hair, round spectacles and cheerful smile. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/29.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take apart\" at a glance, without reading anything: In a garage, a mechanic carefully removes parts from a car engine and lays bolts, gears and pipes in neat rows on a cloth. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/30.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take away\" at a glance, without reading anything: In an examination hall, an invigilator firmly collects a mobile phone from a surprised student while other students continue writing. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/31.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take back\" at a glance, without reading anything: At a clothing shop counter, a man returns a shirt that is far too large for him, while the polite shopkeeper accepts it. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/32.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take in\" at a glance, without reading anything: A smiling stranger offers a shining fake gold brick to an eager villager, while a torn label shows it is only painted stone. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/33.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take off\" at a glance, without reading anything: A large passenger aeroplane lifts from a runway into a bright blue sky, while a child at the airport window points with excitement. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/34.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take on\" at a glance, without reading anything: A confident young woman smiles and accepts a tall pile of files from her manager in a bright, busy office. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/35.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take out\" at a glance, without reading anything: Beside an autorickshaw, a passenger pulls a brown wallet from his pocket while the driver waits with an open hand. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/36.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take over\" at a glance, without reading anything: An elderly shop owner happily hands a large bunch of keys to his daughter inside a well-stocked family shop. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/37.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"take up\" at a glance, without reading anything: A cheerful retired man in a straw hat plants flower seedlings in his garden, with a new watering can and tools around him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/38.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"tear apart\" at a glance, without reading anything: Two angry brothers stand back to back on either side of a cracked courtyard, while their sad old mother stands between them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/39.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"tear down\" at a glance, without reading anything: A yellow demolition machine pushes into a cracked old building, raising clouds of dust, while workers in helmets watch from behind a barrier. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/40.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"think of\" at a glance, without reading anything: A boy sits at a desk with a puzzle, smiling suddenly as a glowing light bulb appears above his head. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/41.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"think over\" at a glance, without reading anything: A thoughtful woman sits by a window holding an offer letter, chin on hand, with a calendar and a cup of tea beside her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/42.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"throw away\" at a glance, without reading anything: A girl stops her father just as he is about to drop a bundle of old newspapers into a bin, pointing to a recycling box. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/43.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"throw out\" at a glance, without reading anything: A tall security guard firmly leads a shouting man out through the glass door of a quiet auditorium, while seated people turn to look. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/44.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"throw up\" at a glance, without reading anything: On a small boat tossing on high waves, a pale passenger leans over the side holding his stomach, while a friend supports him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/45.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn away\" at a glance, without reading anything: At a crowded stadium gate, guards raise their palms to stop disappointed fans holding tickets, while a full stand is visible behind. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/46.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn back\" at a glance, without reading anything: On a snowy mountain slope, two climbers in thick jackets turn around and walk downhill, while a fierce blizzard hides the peak behind them. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/47.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn down\" at a glance, without reading anything: A polite young woman pushes an offer letter back across a desk and shakes her head, while the surprised manager looks on. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/48.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn into\" at a glance, without reading anything: On a green branch, a caterpillar, a hanging cocoon and a bright butterfly appear side by side, showing one creature changing step by step. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/49.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn off\" at a glance, without reading anything: A boy at the doorway presses a wall switch with his school bag on his shoulder, as the bright room begins to go dark. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_5/50.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn on\" at a glance, without reading anything: In a dark study room, a young woman presses the switch of a table lamp, and warm yellow light spreads across her books. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - No corrections to the book's content.
*/
