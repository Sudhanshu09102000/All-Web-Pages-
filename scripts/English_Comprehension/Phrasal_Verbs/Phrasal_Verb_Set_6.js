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

/* Field: English · Subject: Phrasal_Verbs · Chapter: Phrasal_Verb_Set_6 · 49 concept pages (+ overview) · 98 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🔗", accent: "#6366f1", pauseTimer: true,
    title: "Phrasal Verbs Class — Turn Out to Sort Out",
    thumb: {
      image: "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/thumbnail.png",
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
      title: "49 Phrasal Verbs with Pictures and Hindi Meaning | SSC CGL English",
      altTitles: ["Phrasal Verbs from Turn Out to Sort Out", "49 Important Phrasal Verbs for SSC CGL"],
      description: "Learn 49 useful phrasal verbs, from Turn Out to Sort Out, in an easy way. Every phrasal verb comes with its meaning, Hindi meaning, three example sentences and a picture clue, followed by two exam questions.\n\n📌 IN THIS CLASS\n✅ Meaning and Hindi meaning\n✅ Separable and inseparable use\n✅ 98 practice questions\n\n👍 Like, share, subscribe.\n\n#SSCCGL #PhrasalVerbs #English",
      tags: ["phrasal verbs", "phrasal verbs for ssc cgl", "phrasal verbs in hindi", "49 phrasal verbs", "ssc cgl english", "english grammar", "ssc english", "work phrasal verbs", "check phrasal verbs", "look phrasal verbs", "wear phrasal verbs", "phrasal verbs with pictures", "phrasal verbs quiz", "english vocabulary", "banking english", "railway english", "defence exam english", "ssc chsl english", "english for beginners", "fill in the blanks", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "PV Turn out to Sort out Phra"],
      hashtags: ["SSCCGL", "PhrasalVerbs", "English"],
      thumbText: "PHRASAL VERBS WITH PICTURES",
      pinnedComment: "📌 Solve the questions and write your score below 👇",
      communityPost: "🔗 New phrasal verb class is live! Try the questions and tell me your score 🎯",
      chapters: "00:00 Class overview\n00:00 Turn out\n00:00 Turn over\n00:00 Turn up\n00:00 Urge on\n00:00 Use up\n00:00 Wait around\n00:00 Wait on\n00:00 Walk out\n00:00 Weed out\n00:00 Wear down\n00:00 Wear off\n00:00 Wipe away\n00:00 Wipe out\n00:00 Work at\n00:00 Work on\n00:00 Work out\n00:00 Yearn for\n00:00 Zone out\n00:00 Abide by\n00:00 Account for\n00:00 Bear with\n00:00 Bear out\n00:00 Brush up on\n00:00 Bump into\n00:00 Call on\n00:00 Check in\n00:00 Check out\n00:00 Cheer up\n00:00 Chip in\n00:00 Clear up\n00:00 Count on\n00:00 Cross out\n00:00 Do away with\n00:00 Draw up\n00:00 Dress up\n00:00 Drop back\n00:00 Eat out\n00:00 Face up to\n00:00 Fill in\n00:00 Find out\n00:00 Get over\n00:00 Give off\n00:00 Go through with\n00:00 Hang out\n00:00 Look out\n00:00 Make up\n00:00 Put off\n00:00 Run out of\n00:00 Sort out",
      playlist: "English Phrasal Verbs — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, picture-based phrasal verb class</u>. For every phrasal verb you will see the meaning, the Hindi meaning, words with the same and opposite meaning, three example sentences and one picture.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>49</b><span>Phrasal verbs</span></div>
        <div class="cp-stat"><b>98</b><span>Questions</span></div>
        <div class="cp-stat"><b>~122 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Phrasal verbs 1 to 5</b><br>Turn out, Turn over, Turn up, Urge on, Use up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 6 to 10</b><br>Wait around, Wait on, Walk out, Weed out, Wear down. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 11 to 15</b><br>Wear off, Wipe away, Wipe out, Work at, Work on. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 16 to 20</b><br>Work out, Yearn for, Zone out, Abide by, Account for. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 21 to 25</b><br>Bear with, Bear out, Brush up on, Bump into, Call on. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 26 to 30</b><br>Check in, Check out, Cheer up, Chip in, Clear up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 31 to 35</b><br>Count on, Cross out, Do away with, Draw up, Dress up. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 36 to 40</b><br>Drop back, Eat out, Face up to, Fill in, Find out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 41 to 45</b><br>Get over, Give off, Go through with, Hang out, Look out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Phrasal verbs 46 to 49</b><br>Make up, Put off, Run out of, Sort out. For every phrasal verb you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> fill-in-the-blank, sentence improvement and meaning questions often test phrasal verbs, so each one you learn well can win you a mark.</div>
    `
  },
  2: {
    type: "concept", icon: "🎲", accent: "#2353c7", pauseTimer: true,
    title: "Turn out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to happen or prove in a particular way</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साबित होना, निकलना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">prove to be</li><li class="vc-chip">end up</li><li class="vc-chip">transpire</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fail to happen</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The stranger <b>turned out</b> to be our old neighbour. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not worry; everything will <b>turn out</b> well.</p></li><li><span class="vc-n">3</span><p class="vc-s">The cheap umbrella <b>turned out</b> to be very strong.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn out + to be, or turn out + well</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Turn out can also mean to come to an event in large numbers.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/1.png" alt="Illustration of the phrasal verb turn out: At a doorway, a surprised family recognises a bearded visitor as he holds up an old photograph sh" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The stranger <mark class="vc-hl">turned out</mark> to be our old neighbour.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTurn out",
    options: ["Switch on", "Prove to be", "Go to sleep", "Refuse entry"],
    correct: "2",
    exptext: "✅ Turn out means to prove or happen in a certain way. 📌 The result comes out at the end. ❌ Refuse entry is the meaning of turn away."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nThe rumour about the holiday ______ to be completely false.",
    options: ["turned on", "turned over", "turned down", "turned out"],
    correct: "4",
    exptext: "✅ Turned out fits because the rumour proved to be false. 📌 Turn out is often followed by to be. ❌ Turned down means rejected."
  },
  5: {
    type: "concept", icon: "🔄", accent: "#23c7ac", pauseTimer: true,
    title: "Turn over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to flip something to its other side</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पलटना, सौंप देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">flip</li><li class="vc-chip">invert</li><li class="vc-chip">hand over</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave as it is</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>turn over</b> the page and read the next question.</p></li><li><span class="vc-n">2</span><p class="vc-s">She cooked one side and then <b>turned</b> the pancake <b>over</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The finder <b>turned</b> the lost bag <b>over</b> to the police.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn over + object, or turn + it + over</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Turn over can also mean to hand something to an authority.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/2.png" alt="Illustration of the phrasal verb turn over: In a kitchen, a smiling woman flips a golden pancake high above a pan with a flat spoon, while h" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She cooked one side and then <mark class="vc-hl">turned</mark> the pancake <mark class="vc-hl">over</mark>.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nTurn over",
    options: ["Retain", "Flip", "Invert", "Rotate"],
    correct: "1",
    exptext: "✅ Turn over can mean to hand something to another, so retain is the opposite. 📌 To retain is to keep with oneself. ❌ Flip is a synonym."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\n______ the question paper only when the bell rings.",
    options: ["Turn away", "Turn into", "Turn over", "Turn in"],
    correct: "3",
    exptext: "✅ Turn over fits because the paper is flipped to the other side. 📌 Over means the other side. ❌ Turn in means to submit or go to bed."
  },
  8: {
    type: "concept", icon: "🔊", accent: "#2ac723", pauseTimer: true,
    title: "Turn up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to arrive, or to increase volume or heat</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक आ पहुँचना, आवाज़ बढ़ाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">arrive</li><li class="vc-chip">appear</li><li class="vc-chip">increase</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">turn down</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He <b>turned up</b> at the party without any invitation. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Please <b>turn</b> the radio <b>up</b>; I cannot hear the news.</p></li><li><span class="vc-n">3</span><p class="vc-s">The missing keys will <b>turn up</b> somewhere in the house.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">turn up, or turn + volume + up</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/3.png" alt="Illustration of the phrasal verb turn up: At a birthday party, an unexpected guest stands grinning in the open doorway, while the hosts hold" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He <mark class="vc-hl">turned up</mark> at the party without any invitation.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nTurn up",
    options: ["Reject", "Arrive", "Depart", "Sleep"],
    correct: "2",
    exptext: "✅ Turn up means to arrive, often unexpectedly. 📌 A person turns up when you see him appear. ❌ Depart is the opposite action."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nOnly ten people ______ for the meeting despite the early notice.",
    options: ["turned off", "turned into", "turned over", "turned up"],
    correct: "4",
    exptext: "✅ Turned up fits because it means arrived. 📌 Up shows appearance. ❌ Turned off means stopped a device."
  },
  11: {
    type: "concept", icon: "📣", accent: "#bac723", pauseTimer: true,
    title: "Urge on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to encourage someone to do better</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हौसला बढ़ाना, उकसाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">encourage</li><li class="vc-chip">spur on</li><li class="vc-chip">cheer on</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">discourage</li><li class="vc-chip">hold back</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The crowd <b>urged</b> the tired runner <b>on</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Her teacher <b>urged</b> her <b>on</b> when she felt like quitting.</p></li><li><span class="vc-n">3</span><p class="vc-s">The rider <b>urged on</b> his horse toward the finishing line.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">urge + person + on</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/4.png" alt="Illustration of the phrasal verb urge on: Beside a running track, a cheering crowd waves and claps as an exhausted runner pushes forward tow" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The crowd <mark class="vc-hl">urged</mark> the tired runner <mark class="vc-hl">on</mark>.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nUrge on",
    options: ["Discourage", "Encourage", "Push", "Inspire"],
    correct: "1",
    exptext: "✅ Urge on means to encourage, so discourage is the opposite. 📌 One gives courage and the other takes it away. ❌ Inspire is close in meaning."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nThe captain kept shouting to ______ his players in the final minutes.",
    options: ["urge out", "use up", "urge on", "wait on"],
    correct: "3",
    exptext: "✅ Urge on fits because a captain encourages his players. 📌 On means keep going. ❌ Wait on means to serve."
  },
  14: {
    type: "concept", icon: "🪫", accent: "#c74523", pauseTimer: true,
    title: "Use up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to finish all of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पूरा खत्म कर देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">exhaust</li><li class="vc-chip">consume</li><li class="vc-chip">finish</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">save</li><li class="vc-chip">conserve</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We have <b>used up</b> all the sugar in the jar. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Do not <b>use up</b> your energy in useless quarrels.</p></li><li><span class="vc-n">3</span><p class="vc-s">The paint was costly, so do not <b>use</b> it all <b>up</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">use up + supply, or use + it + up</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/5.png" alt="Illustration of the phrasal verb use up: In a kitchen, a puzzled man turns a large empty sugar jar upside down, while a cup of plain tea wai" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We have <mark class="vc-hl">used up</mark> all the sugar in the jar.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nUse up",
    options: ["Keep for later", "Finish completely", "Buy in bulk", "Lift upwards"],
    correct: "2",
    exptext: "✅ Use up means to consume the whole supply. 📌 Up here means completely. ❌ Keep for later is the opposite."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nIf we ______ all the water today, nothing will be left for tomorrow.",
    options: ["work out", "urge on", "wear off", "use up"],
    correct: "4",
    exptext: "✅ Use up fits because nothing will remain. 📌 Used up means finished. ❌ Wear off means to fade slowly."
  },
  17: {
    type: "concept", icon: "⌛", accent: "#c72391", pauseTimer: true,
    title: "Wait around",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stay somewhere doing nothing while waiting</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बेकार इंतज़ार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">hang about</li><li class="vc-chip">linger</li><li class="vc-chip">loiter</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">move on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We had to <b>wait around</b> at the airport for five hours. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">I cannot <b>wait around</b> all day for his reply.</p></li><li><span class="vc-n">3</span><p class="vc-s">Several reporters <b>waited around</b> outside the court.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">wait around + for + person or event</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/6.png" alt="Illustration of the phrasal verb wait around: In an airport lounge, bored travellers slump on their suitcases and yawn under a large clock a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We had to <mark class="vc-hl">wait around</mark> at the airport for five hours.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nWait around",
    options: ["Leave", "Linger", "Stay", "Expect"],
    correct: "1",
    exptext: "✅ Wait around means to remain in a place, so leave is the opposite. 📌 One stays and the other goes. ❌ Linger is a synonym."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nPassengers had to ______ for hours because the bus had broken down.",
    options: ["walk out", "work at", "wait around", "wear down"],
    correct: "3",
    exptext: "✅ Wait around fits because passengers could only stay and wait. 📌 Around shows idle time. ❌ Walk out means to leave."
  },
  20: {
    type: "concept", icon: "🍽️", accent: "#6e23c7", pauseTimer: true,
    title: "Wait on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to serve food or attend to someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सेवा करना, खाना परोसना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">serve</li><li class="vc-chip">attend to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">neglect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">A polite young man <b>waited on</b> us at the restaurant. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She spent the whole evening <b>waiting on</b> her guests.</p></li><li><span class="vc-n">3</span><p class="vc-s">He expects everyone at home to <b>wait on</b> him.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">wait on + person</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/7.png" alt="Illustration of the phrasal verb wait on: In a neat restaurant, a smiling young waiter places steaming dishes before a family seated around " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A polite young man <mark class="vc-hl">waited on</mark> us at the restaurant.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nWait on",
    options: ["Delay", "Serve", "Climb", "Ignore"],
    correct: "2",
    exptext: "✅ Wait on means to serve someone. 📌 A waiter waits on customers. ❌ Ignore is the opposite of giving attention."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nThe hotel staff are trained to ______ guests with great courtesy.",
    options: ["wait up", "wait behind", "wait out", "wait on"],
    correct: "4",
    exptext: "✅ Wait on fits because staff serve the guests. 📌 Waiters wait on people. ❌ Wait up means to stay awake for someone."
  },
  23: {
    type: "concept", icon: "🚶", accent: "#2368c7", pauseTimer: true,
    title: "Walk out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to leave suddenly as a protest</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विरोध में बाहर चले जाना, हड़ताल करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">quit</li><li class="vc-chip">go on strike</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stay on</li><li class="vc-chip">remain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The opposition members <b>walked out</b> of the house.</p></li><li><span class="vc-n">2</span><p class="vc-s">Workers threatened to <b>walk out</b> over unpaid wages. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">He disliked the film and <b>walked out</b> halfway.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">walk out + of + place</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/8.png" alt="Illustration of the phrasal verb walk out: A group of factory workers in uniforms march out through the gate together, holding blank placard" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Workers threatened to <mark class="vc-hl">walk out</mark> over unpaid wages.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nWalk out",
    options: ["Remain", "Quit", "Protest", "Depart"],
    correct: "1",
    exptext: "✅ Walk out means to leave, so remain is the opposite. 📌 To remain is to stay where you are. ❌ Depart is a synonym."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nThe students decided to ______ of the lecture in protest.",
    options: ["walk over", "walk into", "walk out", "walk up"],
    correct: "3",
    exptext: "✅ Walk out fits because leaving is a form of protest. 📌 Out shows leaving. ❌ Walk into means to enter."
  },
  26: {
    type: "concept", icon: "🌿", accent: "#23c797", pauseTimer: true,
    title: "Weed out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to remove unwanted people or things</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छाँटकर निकालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">eliminate</li><li class="vc-chip">remove</li><li class="vc-chip">sift out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">retain</li><li class="vc-chip">include</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The first test will <b>weed out</b> the weaker candidates. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We must <b>weed out</b> the errors before printing.</p></li><li><span class="vc-n">3</span><p class="vc-s">Fake applications were found, and officers <b>weeded</b> them <b>out</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">weed out + unwanted items, or weed + them + out</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">A farmer removes weeds so that good crops can grow.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/9.png" alt="Illustration of the phrasal verb weed out: A gardener pulls tall weeds from a neat vegetable bed and drops them in a basket, leaving healthy" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The first test will <mark class="vc-hl">weed out</mark> the weaker candidates.</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nWeed out",
    options: ["Plant new seeds", "Remove the unwanted", "Water a field", "Select at random"],
    correct: "2",
    exptext: "✅ Weed out means to remove what is not wanted. 📌 Weeds are pulled out of a garden. ❌ Plant new seeds adds things instead of removing them."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nThe interview is designed to ______ unsuitable applicants.",
    options: ["work at", "wear off", "wipe away", "weed out"],
    correct: "4",
    exptext: "✅ Weed out fits because unsuitable people are removed. 📌 Think of removing weeds. ❌ Wipe away is used for tears or dirt."
  },
  29: {
    type: "concept", icon: "🪨", accent: "#3fc723", pauseTimer: true,
    title: "Wear down",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to slowly weaken or reduce something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">घिस देना, धीरे-धीरे कमज़ोर करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">erode</li><li class="vc-chip">weaken</li><li class="vc-chip">exhaust</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">strengthen</li><li class="vc-chip">build up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Years of walking have <b>worn down</b> the stone steps. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Constant pressure can <b>wear down</b> even a strong person.</p></li><li><span class="vc-n">3</span><p class="vc-s">His endless requests finally <b>wore</b> his mother <b>down</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">wear down + object or person, or wear + it + down</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/10.png" alt="Illustration of the phrasal verb wear down: Ancient temple steps show deep smooth hollows in the stone, while an old pilgrim climbs them slo" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Years of walking have <mark class="vc-hl">worn down</mark> the stone steps.</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nWear down",
    options: ["Strengthen", "Erode", "Tire", "Reduce"],
    correct: "1",
    exptext: "✅ Wear down means to weaken slowly, so strengthen is the opposite. 📌 One takes away power and the other adds it. ❌ Erode is a synonym."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nThe long legal battle began to ______ the old man's spirit.",
    options: ["wear out of", "wear on", "wear down", "wear in"],
    correct: "3",
    exptext: "✅ Wear down fits because his spirit was slowly weakened. 📌 Down shows reduction. ❌ Wear in means to use new shoes until comfortable."
  },
  32: {
    type: "concept", icon: "🌫️", accent: "#c7c023", pauseTimer: true,
    title: "Wear off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to gradually disappear or stop having effect</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">असर धीरे-धीरे खत्म होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fade</li><li class="vc-chip">subside</li><li class="vc-chip">diminish</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">intensify</li><li class="vc-chip">increase</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The effect of the medicine will <b>wear off</b> by evening.</p></li><li><span class="vc-n">2</span><p class="vc-s">The excitement of the new toy soon <b>wore off</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">Once the pain relief <b>wears off</b>, call the doctor.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">effect or feeling + wears off</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/11.png" alt="Illustration of the phrasal verb wear off: A child sits bored on the floor beside a shiny new toy car that lies forgotten, looking out of th" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The excitement of the new toy soon <mark class="vc-hl">wore off</mark>.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nWear off",
    options: ["Remove clothes", "Fade gradually", "Grow stronger", "Begin suddenly"],
    correct: "2",
    exptext: "✅ Wear off means to slowly lose effect. 📌 The effect goes off little by little. ❌ Grow stronger is the opposite."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nThe numbness in my gum took two hours to ______.",
    options: ["wait on", "wipe out", "use up", "wear off"],
    correct: "4",
    exptext: "✅ Wear off fits because numbness slowly disappears. 📌 Wear off is used for effects and feelings. ❌ Wipe out means to destroy completely."
  },
  35: {
    type: "concept", icon: "🧻", accent: "#c73023", pauseTimer: true,
    title: "Wipe away",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to remove something by rubbing</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पोंछ देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">mop up</li><li class="vc-chip">rub off</li><li class="vc-chip">clean off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">smear</li><li class="vc-chip">spread</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She gently <b>wiped away</b> the child's tears. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He <b>wiped</b> the dust <b>away</b> with a soft cloth.</p></li><li><span class="vc-n">3</span><p class="vc-s">A kind word can <b>wipe away</b> much sorrow.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">wipe away + tears or dirt, or wipe + it + away</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/12.png" alt="Illustration of the phrasal verb wipe away: A mother kneels and gently dries the tears on her little son's cheek with the corner of her scar" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She gently <mark class="vc-hl">wiped away</mark> the child's tears.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nWipe away",
    options: ["Smear", "Clean", "Erase", "Dry"],
    correct: "1",
    exptext: "✅ Wipe away means to remove by rubbing, so smear is the opposite. 📌 To smear is to spread dirt around. ❌ Erase is a synonym."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nHe took out a handkerchief to ______ the sweat from his forehead.",
    options: ["wipe out", "weed out", "wipe away", "wear off"],
    correct: "3",
    exptext: "✅ Wipe away fits because sweat is removed by rubbing. 📌 Away means gone from the surface. ❌ Wipe out means destroy."
  },
  38: {
    type: "concept", icon: "💥", accent: "#c723a6", pauseTimer: true,
    title: "Wipe out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to destroy something completely</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पूरी तरह मिटा देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">destroy</li><li class="vc-chip">eradicate</li><li class="vc-chip">annihilate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">preserve</li><li class="vc-chip">create</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The flood <b>wiped out</b> the entire village. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Doctors hope to <b>wipe out</b> the disease soon.</p></li><li><span class="vc-n">3</span><p class="vc-s">One bad investment <b>wiped</b> his savings <b>out</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">wipe out + thing, or wipe + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/13.png" alt="Illustration of the phrasal verb wipe out: A huge muddy wave sweeps over small huts and fields, while villagers watch helplessly from the to" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The flood <mark class="vc-hl">wiped out</mark> the entire village.</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nWipe out",
    options: ["Clean a table", "Destroy completely", "Repair slowly", "Leave a room"],
    correct: "2",
    exptext: "✅ Wipe out means to destroy something fully. 📌 Nothing is left after it is wiped out. ❌ Repair slowly is the opposite idea."
  },
  40: {
    questext: "Select the most appropriate option to fill in the blank.\nThe campaign aims to ______ polio from every corner of the region.",
    options: ["wipe up", "wear down", "work out", "wipe out"],
    correct: "4",
    exptext: "✅ Wipe out fits because a disease is to be removed completely. 📌 Out means totally. ❌ Wipe up means to clean spilled liquid."
  },
  41: {
    type: "concept", icon: "🏋️", accent: "#5923c7", pauseTimer: true,
    title: "Work at",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to make a steady effort to improve</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">लगातार मेहनत करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">practise</li><li class="vc-chip">strive at</li><li class="vc-chip">persevere with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">give up</li><li class="vc-chip">neglect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">If you <b>work at</b> your spelling, it will improve.</p></li><li><span class="vc-n">2</span><p class="vc-s">She has been <b>working at</b> her handwriting for months. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">A happy friendship needs both people to <b>work at</b> it.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">work at + skill</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/14.png" alt="Illustration of the phrasal verb work at: A determined girl practises neat handwriting at her desk late in the evening, with many filled pra" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She has been <mark class="vc-hl">working at</mark> her handwriting for months.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nWork at",
    options: ["Neglect", "Practise", "Attempt", "Improve"],
    correct: "1",
    exptext: "✅ Work at means to make effort, so neglect is the opposite. 📌 To neglect is to give no effort. ❌ Practise is a synonym."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nFluency does not come in a day; you have to ______ it.",
    options: ["wait on", "work off", "work at", "walk out"],
    correct: "3",
    exptext: "✅ Work at fits because steady effort is needed. 📌 At points to the skill. ❌ Work off means to get rid of something by activity."
  },
  44: {
    type: "concept", icon: "🛠️", accent: "#237dc7", pauseTimer: true,
    title: "Work on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to spend time improving or making something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पर काम करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">develop</li><li class="vc-chip">improve</li><li class="vc-chip">be busy with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">abandon</li><li class="vc-chip">ignore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The author is <b>working on</b> a new novel.</p></li><li><span class="vc-n">2</span><p class="vc-s">You need to <b>work on</b> your time management.</p></li><li><span class="vc-n">3</span><p class="vc-s">Engineers are <b>working on</b> a cheaper water filter. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">work on + project or problem</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/15.png" alt="Illustration of the phrasal verb work on: In a small workshop, two engineers bend over a water filter model, adjusting pipes, with tools and" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Engineers are <mark class="vc-hl">working on</mark> a cheaper water filter.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nWork on",
    options: ["Stop working", "Spend effort improving", "Ignore completely", "Sell quickly"],
    correct: "2",
    exptext: "✅ Work on means to give time to make or improve something. 📌 Your effort is placed on the task. ❌ Stop working is the opposite."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nOur team will ______ the design again before showing it to the client.",
    options: ["walk over", "work off", "wait on", "work on"],
    correct: "4",
    exptext: "✅ Work on fits because the design will be improved. 📌 On shows the object of effort. ❌ Walk over means to defeat easily."
  },
  47: {
    type: "concept", icon: "🧮", accent: "#23c782", pauseTimer: true,
    title: "Work out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,130;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to solve something or to exercise</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हल निकालना, कसरत करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">solve</li><li class="vc-chip">calculate</li><li class="vc-chip">exercise</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">fail</li><li class="vc-chip">give up on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Can you <b>work out</b> this sum without a calculator?</p></li><li><span class="vc-n">2</span><p class="vc-s">The problem looked hard, but she <b>worked</b> it <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">My uncle likes to <b>work out</b> every morning. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">work out + answer or plan, or work + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/16.png" alt="Illustration of the phrasal verb work out: In a bright gym, a fit middle-aged man lifts two dumbbells and sweats cheerfully, while morning s" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">My uncle likes to <mark class="vc-hl">work out</mark> every morning.</p></div></div>
      </div></div>
    `
  },
  48: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nWork out",
    options: ["Fail", "Solve", "Calculate", "Train"],
    correct: "1",
    exptext: "✅ Work out can mean to succeed, so fail is the opposite. 📌 A plan that works out succeeds. ❌ Solve is a synonym."
  },
  49: {
    questext: "Select the most appropriate option to fill in the blank.\nWe sat together to ______ the total cost of the trip.",
    options: ["wear out", "walk out", "work out", "wipe out"],
    correct: "3",
    exptext: "✅ Work out fits because a cost is calculated. 📌 Work out a sum means solve it. ❌ Wear out means to damage by long use."
  },
  50: {
    type: "concept", icon: "🥺", accent: "#54c723", pauseTimer: true,
    title: "Yearn for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:84,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to want something very deeply</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">तरसना, लालायित होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">long for</li><li class="vc-chip">crave</li><li class="vc-chip">pine for</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">dislike</li><li class="vc-chip">reject</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Living abroad, he <b>yearns for</b> home food.</p></li><li><span class="vc-n">2</span><p class="vc-s">The farmers <b>yearned for</b> rain during the dry summer. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">After years of war, people <b>yearn for</b> peace.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">yearn for + person or thing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/17.png" alt="Illustration of the phrasal verb yearn for: Farmers stand on cracked dry soil and gaze hopefully at a single dark cloud, holding empty pots " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The farmers <mark class="vc-hl">yearned for</mark> rain during the dry summer.</p></div></div>
      </div></div>
    `
  },
  51: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nYearn for",
    options: ["Work for money", "Long for deeply", "Complain about", "Give away"],
    correct: "2",
    exptext: "✅ Yearn for means to desire strongly. 📌 Yearn is close to long for. ❌ Complain about shows displeasure, not desire."
  },
  52: {
    questext: "Select the most appropriate option to fill in the blank.\nThe sailor began to ______ the sight of land after months at sea.",
    options: ["account for", "abide by", "bear with", "yearn for"],
    correct: "4",
    exptext: "✅ Yearn for fits because the sailor deeply wished to see land. 📌 Yearn means long. ❌ Account for means to explain."
  },
  53: {
    type: "concept", icon: "😶", accent: "#c7ab23", pauseTimer: true,
    title: "Zone out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,171,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to stop paying attention</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">ध्यान भटक जाना, खो जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">daydream</li><li class="vc-chip">drift off</li><li class="vc-chip">switch off</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">concentrate</li><li class="vc-chip">focus</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I <b>zoned out</b> during the long meeting. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He often <b>zones out</b> while watching television.</p></li><li><span class="vc-n">3</span><p class="vc-s">Take a short break before you <b>zone out</b> completely.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">zone out + during + activity</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/18.png" alt="Illustration of the phrasal verb zone out: At a meeting table, a young man stares blankly at the ceiling with a dreamy face, while colleague" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I <mark class="vc-hl">zoned out</mark> during the long meeting.</p></div></div>
      </div></div>
    `
  },
  54: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nZone out",
    options: ["Concentrate", "Daydream", "Relax", "Wander"],
    correct: "1",
    exptext: "✅ Zone out means to lose attention, so concentrate is the opposite. 📌 One mind drifts and the other stays fixed. ❌ Daydream is a synonym."
  },
  55: {
    questext: "Select the most appropriate option to fill in the blank.\nThe speech was so dull that half the audience began to ______.",
    options: ["turn up", "work out", "zone out", "check in"],
    correct: "3",
    exptext: "✅ Zone out fits because a dull speech makes people lose attention. 📌 The mind goes out of the zone. ❌ Check in means to register on arrival."
  },
  56: {
    type: "concept", icon: "⚖️", accent: "#c7232b", pauseTimer: true,
    title: "Abide by",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,43;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to obey or accept a rule</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पालन करना, मानना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">obey</li><li class="vc-chip">follow</li><li class="vc-chip">comply with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">violate</li><li class="vc-chip">break</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Every player must <b>abide by</b> the rules of the game. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Both sides agreed to <b>abide by</b> the court's decision.</p></li><li><span class="vc-n">3</span><p class="vc-s">He promised to <b>abide by</b> the terms of the contract.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">abide by + rule or decision</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/19.png" alt="Illustration of the phrasal verb abide by: On a football field, a player calmly accepts a yellow card from the referee and nods, while teamm" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Every player must <mark class="vc-hl">abide by</mark> the rules of the game.</p></div></div>
      </div></div>
    `
  },
  57: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nAbide by",
    options: ["Oppose", "Obey", "Forget", "Remove"],
    correct: "2",
    exptext: "✅ Abide by means to follow a rule or decision. 📌 Abide by the law is a common expression. ❌ Oppose means to act against it."
  },
  58: {
    questext: "Select the most appropriate option to fill in the blank.\nAll members are expected to ______ the regulations of the society.",
    options: ["account for", "bump into", "do away with", "abide by"],
    correct: "4",
    exptext: "✅ Abide by fits because regulations are to be obeyed. 📌 Abide goes with rules. ❌ Do away with means to abolish."
  },
  59: {
    type: "concept", icon: "📊", accent: "#c723bb", pauseTimer: true,
    title: "Account for",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,187;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to explain something or form a part</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">कारण बताना, हिस्सा होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">explain</li><li class="vc-chip">justify</li><li class="vc-chip">make up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave unexplained</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The cashier could not <b>account for</b> the missing money. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Exports <b>account for</b> a large share of the income.</p></li><li><span class="vc-n">3</span><p class="vc-s">Poor sleep may <b>account for</b> your constant tiredness.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">account for + fact or amount</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Keeping accounts means being able to explain every rupee.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/20.png" alt="Illustration of the phrasal verb account for: A nervous cashier counts notes beside an open drawer and a long receipt, scratching his head w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The cashier could not <mark class="vc-hl">account for</mark> the missing money.</p></div></div>
      </div></div>
    `
  },
  60: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nAccount for",
    options: ["Conceal", "Explain", "Justify", "Form"],
    correct: "1",
    exptext: "✅ Account for can mean to explain, so conceal is the opposite. 📌 One reveals the reason and the other hides it. ❌ Justify is a synonym."
  },
  61: {
    questext: "Select the most appropriate option to fill in the blank.\nHow do you ______ the sudden fall in sales this month?",
    options: ["call on", "count on", "account for", "yearn for"],
    correct: "3",
    exptext: "✅ Account for fits because a reason is being asked. 📌 Account for means explain why. ❌ Count on means to depend on."
  },
  62: {
    type: "concept", icon: "🙏", accent: "#4423c7", pauseTimer: true,
    title: "Bear with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:68,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to be patient with someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">धैर्य रखना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">be patient with</li><li class="vc-chip">tolerate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">lose patience with</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>bear with</b> me while I find your file. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The audience kindly <b>bore with</b> the nervous young singer.</p></li><li><span class="vc-n">3</span><p class="vc-s">If you <b>bear with</b> us, the system will restart soon.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">bear with + person</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/21.png" alt="Illustration of the phrasal verb bear with: At an office counter, a smiling clerk searches through tall stacks of files and signals one mome" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">bear with</mark> me while I find your file.</p></div></div>
      </div></div>
    `
  },
  63: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBear with",
    options: ["Carry a load", "Be patient with", "Argue with", "Depend on"],
    correct: "2",
    exptext: "✅ Bear with means to be patient with someone. 📌 To bear is to tolerate. ❌ Carry a load takes the word bear too literally."
  },
  64: {
    questext: "Select the most appropriate option to fill in the blank.\nKindly ______ us for a few minutes while we fix the microphone.",
    options: ["bear out", "bear up", "bear down", "bear with"],
    correct: "4",
    exptext: "✅ Bear with fits because the speaker asks for patience. 📌 Bear with me is a polite request. ❌ Bear out means to confirm."
  },
  65: {
    type: "concept", icon: "✅", accent: "#2392c7", pauseTimer: true,
    title: "Bear out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,146,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to prove that something is true</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पुष्टि करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">confirm</li><li class="vc-chip">support</li><li class="vc-chip">verify</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">disprove</li><li class="vc-chip">contradict</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The latest figures <b>bear out</b> her warning.</p></li><li><span class="vc-n">2</span><p class="vc-s">His story was <b>borne out</b> by two witnesses. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">She predicted delays, and events <b>bore</b> her <b>out</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">bear out + claim, or bear + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/22.png" alt="Illustration of the phrasal verb bear out: In a courtroom, two witnesses point in agreement toward a relieved man, while the judge nods and " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">His story was <mark class="vc-hl">borne out</mark> by two witnesses.</p></div></div>
      </div></div>
    `
  },
  66: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBear out",
    options: ["Disprove", "Confirm", "Support", "Carry"],
    correct: "1",
    exptext: "✅ Bear out means to confirm, so disprove is the opposite. 📌 To disprove is to show something false. ❌ Support is a synonym."
  },
  67: {
    questext: "Select the most appropriate option to fill in the blank.\nThe test results ______ the doctor's first opinion.",
    options: ["bore with", "bore down", "bore out", "bore up"],
    correct: "3",
    exptext: "✅ Bore out fits because the results confirmed the opinion. 📌 Bear out means prove true. ❌ Bore with means was patient with."
  },
  68: {
    type: "concept", icon: "🖌️", accent: "#23c76d", pauseTimer: true,
    title: "Brush up on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,109;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to refresh knowledge of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">दोहराकर ताज़ा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">revise</li><li class="vc-chip">review</li><li class="vc-chip">refresh</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">forget</li><li class="vc-chip">neglect</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I must <b>brush up on</b> my grammar before the test. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She took a short course to <b>brush up on</b> computer skills.</p></li><li><span class="vc-n">3</span><p class="vc-s">He is <b>brushing up on</b> his Hindi before the interview.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">brush up on + subject or skill</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/23.png" alt="Illustration of the phrasal verb brush up on: A student flips through an old dusty grammar book, blowing dust off the cover, with revision c" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I must <mark class="vc-hl">brush up on</mark> my grammar before the test.</p></div></div>
      </div></div>
    `
  },
  69: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nBrush up on",
    options: ["Clean a floor", "Revise a subject", "Paint a wall", "Meet by chance"],
    correct: "2",
    exptext: "✅ Brush up on means to refresh what you once learned. 📌 You brush the dust off old knowledge. ❌ Meet by chance is the meaning of bump into."
  },
  70: {
    questext: "Select the most appropriate option to fill in the blank.\nBefore visiting France, Tara wants to ______ her French.",
    options: ["bump into", "face up to", "draw up", "brush up on"],
    correct: "4",
    exptext: "✅ Brush up on fits because she wants to refresh her French. 📌 Brush up means polish. ❌ Face up to means to accept a difficulty."
  },
  71: {
    type: "concept", icon: "🤝", accent: "#69c723", pauseTimer: true,
    title: "Bump into",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:105,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to meet someone by chance</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अचानक मुलाकात होना, टकरा जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">run into</li><li class="vc-chip">come across</li><li class="vc-chip">encounter</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">miss</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I <b>bumped into</b> my old classmate at the market. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">You may <b>bump into</b> the manager near the lift.</p></li><li><span class="vc-n">3</span><p class="vc-s">Guess whom I <b>bumped into</b> at the railway station?</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">bump into + person</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/24.png" alt="Illustration of the phrasal verb bump into: In a crowded vegetable market, two old friends holding shopping bags almost collide and break in" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I <mark class="vc-hl">bumped into</mark> my old classmate at the market.</p></div></div>
      </div></div>
    `
  },
  72: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nBump into",
    options: ["Avoid", "Encounter", "Strike", "Discover"],
    correct: "1",
    exptext: "✅ Bump into means to meet by chance, so avoid is the opposite. 📌 To avoid is to keep from meeting. ❌ Encounter is a synonym."
  },
  73: {
    questext: "Select the most appropriate option to fill in the blank.\nWhile walking in the park, we happened to ______ our neighbour.",
    options: ["call off", "check out", "bump into", "chip in"],
    correct: "3",
    exptext: "✅ Bump into fits because the meeting happened by chance. 📌 Think of two people accidentally meeting. ❌ Chip in means to contribute."
  },
  74: {
    type: "concept", icon: "🚪", accent: "#c79623", pauseTimer: true,
    title: "Call on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,150,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to visit someone or ask them formally</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मिलने जाना, आह्वान करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">visit</li><li class="vc-chip">drop in on</li><li class="vc-chip">appeal to</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">ignore</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We will <b>call on</b> our grandparents this Sunday. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The teacher <b>called on</b> Meera to answer the question.</p></li><li><span class="vc-n">3</span><p class="vc-s">The leader <b>called on</b> citizens to remain calm.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">call on + person</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/25.png" alt="Illustration of the phrasal verb call on: A family carrying a box of sweets knocks at a cottage door, while delighted grandparents open it w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We will <mark class="vc-hl">call on</mark> our grandparents this Sunday.</p></div></div>
      </div></div>
    `
  },
  75: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCall on",
    options: ["Cancel a plan", "Visit a person", "Telephone late", "Shout loudly"],
    correct: "2",
    exptext: "✅ Call on means to pay a visit or to ask someone to act. 📌 A caller comes to your door. ❌ Cancel a plan is the meaning of call off."
  },
  76: {
    questext: "Select the most appropriate option to fill in the blank.\nThe chairman will now ______ the chief guest to address the gathering.",
    options: ["call off", "call in on", "call for off", "call on"],
    correct: "4",
    exptext: "✅ Call on fits because the guest is formally asked to speak. 📌 Call on someone to do something. ❌ Call off means to cancel."
  },
  77: {
    type: "concept", icon: "🏨", accent: "#c72340", pauseTimer: true,
    title: "Check in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,64;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to register on arrival</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">आगमन दर्ज कराना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">register</li><li class="vc-chip">sign in</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">check out</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We <b>checked in</b> at the hotel around noon. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Passengers must <b>check in</b> two hours before the flight.</p></li><li><span class="vc-n">3</span><p class="vc-s">Please <b>check in</b> at the front desk on arrival.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">check in + at + hotel or airport</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/26.png" alt="Illustration of the phrasal verb check in: At a hotel reception, a tired couple with suitcases signs a register while the receptionist hands" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We <mark class="vc-hl">checked in</mark> at the hotel around noon.</p></div></div>
      </div></div>
    `
  },
  78: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCheck in",
    options: ["Check out", "Register", "Arrive", "Enter"],
    correct: "1",
    exptext: "✅ Check in means to register on arrival, so check out is the opposite. 📌 In is for arriving and out is for leaving. ❌ Register is a synonym."
  },
  79: {
    questext: "Select the most appropriate option to fill in the blank.\nYou should ______ at the airport counter before going to the gate.",
    options: ["check up", "check over", "check in", "check off"],
    correct: "3",
    exptext: "✅ Check in fits because passengers register at the counter. 📌 Check in on arrival. ❌ Check over means to examine something."
  },
  80: {
    type: "concept", icon: "🧳", accent: "#bf23c7", pauseTimer: true,
    title: "Check out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:191,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to pay the bill and leave a hotel</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बिल चुकाकर होटल छोड़ना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">leave</li><li class="vc-chip">settle the bill</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">check in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Guests must <b>check out</b> before eleven o'clock.</p></li><li><span class="vc-n">2</span><p class="vc-s">We <b>checked out</b> of the lodge early in the morning. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">After you <b>check out</b>, leave your bags with us.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">check out + of + hotel</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">In casual speech, check out can also mean to look at something.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/27.png" alt="Illustration of the phrasal verb check out: At sunrise, a traveller with a rolling suitcase returns a room key at the lodge counter and rece" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We <mark class="vc-hl">checked out</mark> of the lodge early in the morning.</p></div></div>
      </div></div>
    `
  },
  81: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCheck out",
    options: ["Arrive at a hotel", "Leave a hotel after paying", "Reserve a seat", "Lose a key"],
    correct: "2",
    exptext: "✅ Check out means to settle the bill and leave. 📌 Out means going away. ❌ Arrive at a hotel is the meaning of check in."
  },
  82: {
    questext: "Select the most appropriate option to fill in the blank.\nWe had to ______ of the hotel at dawn to catch our train.",
    options: ["check in", "check on", "check up", "check out"],
    correct: "4",
    exptext: "✅ Check out fits because they were leaving the hotel. 📌 Check out of a hotel. ❌ Check on means to see whether all is well."
  },
  83: {
    type: "concept", icon: "😊", accent: "#2f23c7", pauseTimer: true,
    title: "Cheer up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:47,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to become happier or make someone happier</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खुश करना, ढाढ़स बँधाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">brighten</li><li class="vc-chip">comfort</li><li class="vc-chip">gladden</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">sadden</li><li class="vc-chip">depress</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We sang songs to <b>cheer</b> our sick friend <b>up</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s"><b>Cheer up</b>; you can try again next year.</p></li><li><span class="vc-n">3</span><p class="vc-s">The good news will surely <b>cheer up</b> your father.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">cheer up, or cheer + person + up</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/28.png" alt="Illustration of the phrasal verb cheer up: Around a hospital bed, friends play a small guitar and hold balloons, while the patient with a ba" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We sang songs to <mark class="vc-hl">cheer</mark> our sick friend <mark class="vc-hl">up</mark>.</p></div></div>
      </div></div>
    `
  },
  84: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCheer up",
    options: ["Depress", "Comfort", "Amuse", "Encourage"],
    correct: "1",
    exptext: "✅ Cheer up means to make happy, so depress is the opposite. 📌 One lifts the mood and the other lowers it. ❌ Comfort is close in meaning."
  },
  85: {
    questext: "Select the most appropriate option to fill in the blank.\nShe bought flowers to ______ her mother, who was feeling low.",
    options: ["chip in", "clear up", "cheer up", "count on"],
    correct: "3",
    exptext: "✅ Cheer up fits because flowers can make a sad person happy. 📌 Up lifts the mood. ❌ Clear up means to explain or tidy."
  },
  86: {
    type: "concept", icon: "🪙", accent: "#23a7c7", pauseTimer: true,
    title: "Chip in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,167,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to contribute money or help with others</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चंदा देना, हाथ बँटाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">contribute</li><li class="vc-chip">pitch in</li><li class="vc-chip">donate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">hold back</li><li class="vc-chip">withhold</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We all <b>chipped in</b> to buy a farewell gift. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">If everyone <b>chips in</b>, the cleaning will finish quickly.</p></li><li><span class="vc-n">3</span><p class="vc-s">Can you <b>chip in</b> fifty rupees for the cake?</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">chip in + with + money or help</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Chip in can also mean to add a remark to a conversation.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/29.png" alt="Illustration of the phrasal verb chip in: Several office colleagues drop notes and coins into a box on a table, beside a wrapped farewell gi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We all <mark class="vc-hl">chipped in</mark> to buy a farewell gift.</p></div></div>
      </div></div>
    `
  },
  87: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nChip in",
    options: ["Break into pieces", "Contribute a share", "Fry potatoes", "Refuse help"],
    correct: "2",
    exptext: "✅ Chip in means to give a share of money or help. 📌 Each person adds a small chip. ❌ Refuse help is the opposite."
  },
  88: {
    questext: "Select the most appropriate option to fill in the blank.\nThe villagers decided to ______ for the repair of the school roof.",
    options: ["check in", "drop back", "cross out", "chip in"],
    correct: "4",
    exptext: "✅ Chip in fits because villagers contribute together. 📌 Chip in means share the cost. ❌ Drop back means to move behind."
  },
  89: {
    type: "concept", icon: "🌤️", accent: "#23c758", pauseTimer: true,
    title: "Clear up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,88;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to explain or solve, or to tidy</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">शंका दूर करना, साफ़ करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">resolve</li><li class="vc-chip">explain</li><li class="vc-chip">tidy</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">confuse</li><li class="vc-chip">complicate</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The teacher <b>cleared up</b> all our doubts.</p></li><li><span class="vc-n">2</span><p class="vc-s">There was a misunderstanding, but we <b>cleared</b> it <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">The sky may <b>clear up</b> by the afternoon. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">clear up + doubt or mess, or clear + it + up</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/30.png" alt="Illustration of the phrasal verb clear up: Dark rain clouds move away to reveal bright sunshine and a rainbow, while children step out happi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The sky may <mark class="vc-hl">clear up</mark> by the afternoon.</p></div></div>
      </div></div>
    `
  },
  90: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nClear up",
    options: ["Confuse", "Resolve", "Tidy", "Explain"],
    correct: "1",
    exptext: "✅ Clear up means to make something clear, so confuse is the opposite. 📌 Clear removes doubt and confuse adds it. ❌ Explain is a synonym."
  },
  91: {
    questext: "Select the most appropriate option to fill in the blank.\nA short phone call was enough to ______ the misunderstanding.",
    options: ["draw up", "cross out", "clear up", "dress up"],
    correct: "3",
    exptext: "✅ Clear up fits because a misunderstanding is removed. 📌 Clear up a doubt. ❌ Draw up means to prepare a document."
  },
  92: {
    type: "concept", icon: "🧱", accent: "#7ec723", pauseTimer: true,
    title: "Count on",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:126,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to depend on someone with confidence</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भरोसा करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">rely on</li><li class="vc-chip">depend on</li><li class="vc-chip">trust</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">distrust</li><li class="vc-chip">doubt</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">You can always <b>count on</b> me in times of trouble. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Farmers <b>count on</b> the monsoon for a good crop.</p></li><li><span class="vc-n">3</span><p class="vc-s">I am <b>counting on</b> your support this evening.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">count on + person or thing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/31.png" alt="Illustration of the phrasal verb count on: On a steep rocky path, a climber confidently grips the strong outstretched hand of her friend, wh" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">You can always <mark class="vc-hl">count on</mark> me in times of trouble.</p></div></div>
      </div></div>
    `
  },
  93: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nCount on",
    options: ["Add numbers", "Rely on", "Ignore", "Compete with"],
    correct: "2",
    exptext: "✅ Count on means to depend on someone. 📌 You count on those you trust. ❌ Add numbers takes the word count too literally."
  },
  94: {
    questext: "Select the most appropriate option to fill in the blank.\nDo not ______ him; he rarely keeps his promises.",
    options: ["count out", "count down", "count up", "count on"],
    correct: "4",
    exptext: "✅ Count on fits because an unreliable person should not be trusted. 📌 Count on means rely on. ❌ Count out means to leave someone out."
  },
  95: {
    type: "concept", icon: "❌", accent: "#c78123", pauseTimer: true,
    title: "Cross out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,129,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to draw a line through something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">काट देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">strike out</li><li class="vc-chip">delete</li><li class="vc-chip">score out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">insert</li><li class="vc-chip">add</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>cross out</b> the wrong answer neatly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She wrote a date and then <b>crossed</b> it <b>out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">He <b>crossed out</b> two names from the guest list.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">cross out + word, or cross + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/32.png" alt="Illustration of the phrasal verb cross out: A close view of a student's hand drawing a neat line through one wrong word on an exercise book " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">cross out</mark> the wrong answer neatly.</p></div></div>
      </div></div>
    `
  },
  96: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nCross out",
    options: ["Insert", "Delete", "Cancel", "Mark"],
    correct: "1",
    exptext: "✅ Cross out means to delete, so insert is the opposite. 📌 To insert is to put something in. ❌ Cancel is close in meaning."
  },
  97: {
    questext: "Select the most appropriate option to fill in the blank.\nIf you make a mistake, simply ______ the word and write it again.",
    options: ["check out", "cross over", "cross out", "count on"],
    correct: "3",
    exptext: "✅ Cross out fits because a wrong word is struck off. 📌 A cross line removes it. ❌ Cross over means to go to the other side."
  },
  98: {
    type: "concept", icon: "🚫", accent: "#c72355", pauseTimer: true,
    title: "Do away with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,85;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to abolish or get rid of something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">समाप्त करना, ख़त्म कर देना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">abolish</li><li class="vc-chip">scrap</li><li class="vc-chip">eliminate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">introduce</li><li class="vc-chip">retain</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The school decided to <b>do away with</b> heavy homework. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The government plans to <b>do away with</b> the old tax.</p></li><li><span class="vc-n">3</span><p class="vc-s">Mobile phones have nearly <b>done away with</b> telegrams.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">do away with + rule or thing</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/33.png" alt="Illustration of the phrasal verb do away with: A cheerful headmaster drops a towering pile of homework notebooks into a large box, while hap" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The school decided to <mark class="vc-hl">do away with</mark> heavy homework.</p></div></div>
      </div></div>
    `
  },
  99: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDo away with",
    options: ["Travel far", "Abolish", "Introduce", "Repeat"],
    correct: "2",
    exptext: "✅ Do away with means to end or remove something. 📌 Away means gone. ❌ Introduce is the opposite."
  },
  100: {
    questext: "Select the most appropriate option to fill in the blank.\nMany offices want to ______ paper records and use computers.",
    options: ["make up for", "look up to", "go through with", "do away with"],
    correct: "4",
    exptext: "✅ Do away with fits because paper records are to be removed. 📌 Do away with means scrap. ❌ Go through with means to complete a plan."
  },
  101: {
    type: "concept", icon: "📋", accent: "#aa23c7", pauseTimer: true,
    title: "Draw up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:170,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to prepare a written plan or document</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मसौदा तैयार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">draft</li><li class="vc-chip">prepare</li><li class="vc-chip">formulate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">scrap</li><li class="vc-chip">tear up</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The lawyer will <b>draw up</b> the agreement tomorrow. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">We need to <b>draw up</b> a list of guests.</p></li><li><span class="vc-n">3</span><p class="vc-s">The committee <b>drew</b> a new timetable <b>up</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">draw up + plan or document, or draw + it + up</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/34.png" alt="Illustration of the phrasal verb draw up: A lawyer at a wooden desk writes a long agreement with a fountain pen, while two clients sit oppos" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The lawyer will <mark class="vc-hl">draw up</mark> the agreement tomorrow.</p></div></div>
      </div></div>
    `
  },
  102: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nDraw up",
    options: ["Scrap", "Draft", "Prepare", "Sketch"],
    correct: "1",
    exptext: "✅ Draw up means to prepare a document, so scrap is the opposite. 📌 To scrap is to throw a plan away. ❌ Draft is a synonym."
  },
  103: {
    questext: "Select the most appropriate option to fill in the blank.\nThe officials met to ______ a plan for flood relief.",
    options: ["draw out", "drop back", "draw up", "dress down"],
    correct: "3",
    exptext: "✅ Draw up fits because a plan is being prepared. 📌 Draw up a plan is a common expression. ❌ Draw out means to make something last longer."
  },
  104: {
    type: "concept", icon: "👗", accent: "#232cc7", pauseTimer: true,
    title: "Dress up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,44,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to wear formal or fancy clothes</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सज-धज कर तैयार होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">smarten up</li><li class="vc-chip">put on finery</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">dress down</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Everyone likes to <b>dress up</b> for a wedding.</p></li><li><span class="vc-n">2</span><p class="vc-s">The children <b>dressed up</b> as kings and queens. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">You need not <b>dress up</b> for a simple lunch.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">dress up, or dress up + as</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/35.png" alt="Illustration of the phrasal verb dress up: On a school stage, happy children wear paper crowns, bright robes and toy necklaces, posing proud" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The children <mark class="vc-hl">dressed up</mark> as kings and queens.</p></div></div>
      </div></div>
    `
  },
  105: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nDress up",
    options: ["Wash clothes", "Wear special clothes", "Remove clothes", "Stitch clothes"],
    correct: "2",
    exptext: "✅ Dress up means to wear formal or fancy clothes. 📌 Up suggests looking grand. ❌ Remove clothes is the meaning of take off."
  },
  106: {
    questext: "Select the most appropriate option to fill in the blank.\nGuests are expected to ______ for the award ceremony.",
    options: ["draw up", "give off", "fill in", "dress up"],
    correct: "4",
    exptext: "✅ Dress up fits because a ceremony calls for formal clothes. 📌 Dress up for special days. ❌ Fill in means to complete a form."
  },
  107: {
    type: "concept", icon: "🐢", accent: "#23bcc7", pauseTimer: true,
    title: "Drop back",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,188,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to move or fall behind others</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पीछे रह जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">fall behind</li><li class="vc-chip">lag</li><li class="vc-chip">retreat</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">move ahead</li><li class="vc-chip">advance</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The injured runner <b>dropped back</b> to fifth place. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He <b>dropped back</b> to walk beside his slow friend.</p></li><li><span class="vc-n">3</span><p class="vc-s">Our car <b>dropped back</b> to let the ambulance pass.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">drop back, or drop back + to + position</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/36.png" alt="Illustration of the phrasal verb drop back: On a running track, one limping athlete falls behind a group of sprinters, holding his leg with " loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The injured runner <mark class="vc-hl">dropped back</mark> to fifth place.</p></div></div>
      </div></div>
    `
  },
  108: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nDrop back",
    options: ["Advance", "Lag", "Retreat", "Fall"],
    correct: "1",
    exptext: "✅ Drop back means to fall behind, so advance is the opposite. 📌 Back means behind and advance means forward. ❌ Lag is a synonym."
  },
  109: {
    questext: "Select the most appropriate option to fill in the blank.\nFeeling tired, the cyclist began to ______ from the leading group.",
    options: ["draw up", "drop in", "drop back", "eat out"],
    correct: "3",
    exptext: "✅ Drop back fits because a tired cyclist falls behind. 📌 Back shows the rear. ❌ Drop in means to visit casually."
  },
  110: {
    type: "concept", icon: "🍛", accent: "#23c743", pauseTimer: true,
    title: "Eat out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,67;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to eat at a restaurant, not at home</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बाहर खाना खाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">dine out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">eat in</li><li class="vc-chip">dine at home</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We usually <b>eat out</b> on Saturday evenings. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">It is too hot to cook, so let us <b>eat out</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">Students who <b>eat out</b> daily spend a lot.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">eat out, or eat out + at + place</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/37.png" alt="Illustration of the phrasal verb eat out: A happy family enjoys dishes at a small roadside restaurant under evening lights, while a waiter b" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We usually <mark class="vc-hl">eat out</mark> on Saturday evenings.</p></div></div>
      </div></div>
    `
  },
  111: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nEat out",
    options: ["Eat very fast", "Dine at a restaurant", "Skip a meal", "Cook outdoors"],
    correct: "2",
    exptext: "✅ Eat out means to have a meal away from home. 📌 Out means outside the house. ❌ Cook outdoors is about cooking, not dining at a restaurant."
  },
  112: {
    questext: "Select the most appropriate option to fill in the blank.\nSince the kitchen is being painted, we will have to ______ tonight.",
    options: ["eat up", "eat away", "eat into", "eat out"],
    correct: "4",
    exptext: "✅ Eat out fits because the home kitchen cannot be used. 📌 Eat out means dine outside. ❌ Eat into means to use up savings or time."
  },
  113: {
    type: "concept", icon: "🦁", accent: "#93c723", pauseTimer: true,
    title: "Face up to",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:147,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to accept and deal with something difficult</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सामना करना, स्वीकार करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">confront</li><li class="vc-chip">accept</li><li class="vc-chip">deal with</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">avoid</li><li class="vc-chip">run away from</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">You must <b>face up to</b> your responsibilities.</p></li><li><span class="vc-n">2</span><p class="vc-s">He finally <b>faced up to</b> the fact of his failure. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The town has to <b>face up to</b> its water shortage.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">face up to + problem or truth</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/38.png" alt="Illustration of the phrasal verb face up to: A young man stands straight and looks bravely at his poor result sheet, while his supportive fa" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He finally <mark class="vc-hl">faced up to</mark> the fact of his failure.</p></div></div>
      </div></div>
    `
  },
  114: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFace up to",
    options: ["Evade", "Confront", "Accept", "Tackle"],
    correct: "1",
    exptext: "✅ Face up to means to deal with a problem, so evade is the opposite. 📌 To evade is to slip away from it. ❌ Confront is a synonym."
  },
  115: {
    questext: "Select the most appropriate option to fill in the blank.\nIt is time he ______ the reality of his debts.",
    options: ["went through with", "looked out for", "faced up to", "ran out of"],
    correct: "3",
    exptext: "✅ Faced up to fits because he must accept a difficult reality. 📌 Face the problem instead of hiding. ❌ Ran out of means had none left."
  },
  116: {
    type: "concept", icon: "🖊️", accent: "#c76c23", pauseTimer: true,
    title: "Fill in",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,108,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to write required information in a form</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भरना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">complete</li><li class="vc-chip">fill out</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">leave blank</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Please <b>fill in</b> your name and address here. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The form was long, but she <b>filled</b> it <b>in</b> carefully.</p></li><li><span class="vc-n">3</span><p class="vc-s">Candidates must <b>fill in</b> the circles with a black pen.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">fill in + form, or fill + it + in</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Fill in for someone means to do that person's work for a short time.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/39.png" alt="Illustration of the phrasal verb fill in: At a bank counter, an elderly man writes carefully on a form with a pen, while a helpful clerk poi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Please <mark class="vc-hl">fill in</mark> your name and address here.</p></div></div>
      </div></div>
    `
  },
  117: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nFill in",
    options: ["Pour water", "Complete a form", "Tear a paper", "Leave empty"],
    correct: "2",
    exptext: "✅ Fill in means to write the needed details. 📌 You fill the empty spaces. ❌ Leave empty is the opposite."
  },
  118: {
    questext: "Select the most appropriate option to fill in the blank.\nEvery applicant has to ______ this form before the interview.",
    options: ["put off", "find out", "give off", "fill in"],
    correct: "4",
    exptext: "✅ Fill in fits because a form is completed with details. 📌 Fill in a form. ❌ Put off means to postpone."
  },
  119: {
    type: "concept", icon: "🕵️", accent: "#c7236a", pauseTimer: true,
    title: "Find out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,106;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to discover information</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पता लगाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">discover</li><li class="vc-chip">learn</li><li class="vc-chip">ascertain</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">overlook</li><li class="vc-chip">miss</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I will <b>find out</b> the time of the next train.</p></li><li><span class="vc-n">2</span><p class="vc-s">The police soon <b>found out</b> the truth. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">He kept a secret, but his sister <b>found</b> it <b>out</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">find out + fact, or find + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/40.png" alt="Illustration of the phrasal verb find out: A detective in a long coat studies footprints through a magnifying glass and smiles as he spots a" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The police soon <mark class="vc-hl">found out</mark> the truth.</p></div></div>
      </div></div>
    `
  },
  120: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nFind out",
    options: ["Overlook", "Discover", "Learn", "Detect"],
    correct: "1",
    exptext: "✅ Find out means to discover, so overlook is the opposite. 📌 To overlook is to fail to notice. ❌ Detect is a synonym."
  },
  121: {
    questext: "Select the most appropriate option to fill in the blank.\nPlease call the office to ______ when the results will be declared.",
    options: ["fill in", "give off", "find out", "hang out"],
    correct: "3",
    exptext: "✅ Find out fits because information is needed. 📌 Find out means get to know. ❌ Hang out means to spend time casually."
  },
  122: {
    type: "concept", icon: "🌈", accent: "#9523c7", pauseTimer: true,
    title: "Get over",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:149,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to recover from something difficult</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">से उबरना, ठीक होना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">recover from</li><li class="vc-chip">overcome</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">succumb to</li><li class="vc-chip">dwell on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">It took her weeks to <b>get over</b> the fever. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He has not yet <b>got over</b> the loss of his dog.</p></li><li><span class="vc-n">3</span><p class="vc-s">You will soon <b>get over</b> your fear of speaking.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">get over + illness or sorrow</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/41.png" alt="Illustration of the phrasal verb get over: A smiling woman throws open her window and stretches in fresh sunlight, with medicine bottles and" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">It took her weeks to <mark class="vc-hl">get over</mark> the fever.</p></div></div>
      </div></div>
    `
  },
  123: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGet over",
    options: ["Climb down", "Recover from", "Give in to", "Think about again"],
    correct: "2",
    exptext: "✅ Get over means to recover from illness or sorrow. 📌 You cross over the hard time. ❌ Give in to means to surrender."
  },
  124: {
    questext: "Select the most appropriate option to fill in the blank.\nShe is still trying to ______ the shock of the accident.",
    options: ["get by", "get along", "get off", "get over"],
    correct: "4",
    exptext: "✅ Get over fits because she is trying to recover from shock. 📌 Over means past it. ❌ Get by means to manage with little."
  },
  125: {
    type: "concept", icon: "♨️", accent: "#2341c7", pauseTimer: true,
    title: "Give off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,65,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Inseparable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to send out smell, heat, light or gas</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">छोड़ना, निकालना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">emit</li><li class="vc-chip">release</li><li class="vc-chip">discharge</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">absorb</li><li class="vc-chip">take in</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">These flowers <b>give off</b> a sweet smell at night. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The old heater <b>gives off</b> very little warmth.</p></li><li><span class="vc-n">3</span><p class="vc-s">Burning plastic <b>gives off</b> harmful fumes.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">give off + smell, heat or light</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/42.png" alt="Illustration of the phrasal verb give off: In a moonlit garden, white flowers release soft swirling trails of fragrance, while a woman close" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">These flowers <mark class="vc-hl">give off</mark> a sweet smell at night.</p></div></div>
      </div></div>
    `
  },
  126: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nGive off",
    options: ["Absorb", "Emit", "Release", "Spread"],
    correct: "1",
    exptext: "✅ Give off means to send out, so absorb is the opposite. 📌 To absorb is to take something in. ❌ Emit is a synonym."
  },
  127: {
    questext: "Select the most appropriate option to fill in the blank.\nRotten eggs ______ a very unpleasant smell.",
    options: ["give up", "give in", "give off", "give away"],
    correct: "3",
    exptext: "✅ Give off fits because eggs send out a smell. 📌 Off means away from the source. ❌ Give away means to donate or reveal."
  },
  128: {
    type: "concept", icon: "🧗", accent: "#23c7be", pauseTimer: true,
    title: "Go through with",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,190;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to complete something planned despite doubts</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पूरा करके रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">carry out</li><li class="vc-chip">complete</li><li class="vc-chip">follow through</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">back out of</li><li class="vc-chip">abandon</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He decided to <b>go through with</b> the operation. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">She could not <b>go through with</b> the plan to leave.</p></li><li><span class="vc-n">3</span><p class="vc-s">Despite protests, they will <b>go through with</b> the project.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">go through with + plan or decision</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/43.png" alt="Illustration of the phrasal verb go through with: A nervous but determined man walks into a hospital operation room, taking a deep breath, w" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He decided to <mark class="vc-hl">go through with</mark> the operation.</p></div></div>
      </div></div>
    `
  },
  129: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nGo through with",
    options: ["Search a bag", "Complete a planned action", "Cancel at the last moment", "Pass by a place"],
    correct: "2",
    exptext: "✅ Go through with means to finish what was planned. 📌 You go all the way through. ❌ Cancel at the last moment is the opposite."
  },
  130: {
    questext: "Select the most appropriate option to fill in the blank.\nAlthough he was afraid, Raj chose to ______ the parachute jump.",
    options: ["get away with", "run out of", "do away with", "go through with"],
    correct: "4",
    exptext: "✅ Go through with fits because he completed the plan despite fear. 📌 Go through with means do not back out. ❌ Get away with means to escape punishment."
  },
  131: {
    type: "concept", icon: "🧋", accent: "#23c72e", pauseTimer: true,
    title: "Hang out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,46;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to spend relaxed time somewhere</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">साथ घूमना-फिरना, समय बिताना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">spend time</li><li class="vc-chip">socialise</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">keep to oneself</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We often <b>hang out</b> at the tea stall after class. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He likes to <b>hang out</b> with his cousins.</p></li><li><span class="vc-n">3</span><p class="vc-s">Where do your friends <b>hang out</b> on holidays?</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">hang out + with + people</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/44.png" alt="Illustration of the phrasal verb hang out: A group of young friends laughs and sips tea from glasses on benches beside a cosy roadside tea s" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">We often <mark class="vc-hl">hang out</mark> at the tea stall after class.</p></div></div>
      </div></div>
    `
  },
  132: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nHang out",
    options: ["Stay alone", "Socialise", "Relax", "Gather"],
    correct: "1",
    exptext: "✅ Hang out means to spend time with others, so stay alone is the opposite. 📌 One needs company and the other has none. ❌ Socialise is a synonym."
  },
  133: {
    questext: "Select the most appropriate option to fill in the blank.\nOn Sundays the boys ______ at the library garden and chat.",
    options: ["hand out", "hang up", "hang out", "hold up"],
    correct: "3",
    exptext: "✅ Hang out fits because the boys spend relaxed time there. 📌 Hang out means pass time. ❌ Hang up means to end a phone call."
  },
  134: {
    type: "concept", icon: "👀", accent: "#a8c723", pauseTimer: true,
    title: "Look out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:168,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Intransitive</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to be careful and watch for danger</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सावधान रहना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">watch out</li><li class="vc-chip">beware</li><li class="vc-chip">take care</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">be careless</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s"><b>Look out</b>! A car is coming round the corner. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s"><b>Look out</b> for pickpockets in crowded places.</p></li><li><span class="vc-n">3</span><p class="vc-s">The guard was told to <b>look out</b> for strangers.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">look out, or look out + for</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/45.png" alt="Illustration of the phrasal verb look out: A man shouts and pulls his friend back from the road as a speeding car swings around a sharp corn" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q"><mark class="vc-hl">Look out</mark>! A car is coming round the corner.</p></div></div>
      </div></div>
    `
  },
  135: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nLook out",
    options: ["Search a dictionary", "Be careful", "Feel sleepy", "Admire a view"],
    correct: "2",
    exptext: "✅ Look out is a warning that means be careful. 📌 Keep your eyes open for danger. ❌ Search a dictionary is the meaning of look up."
  },
  136: {
    questext: "Select the most appropriate option to fill in the blank.\n______! The wet floor is very slippery.",
    options: ["Look up", "Look after", "Look into", "Look out"],
    correct: "4",
    exptext: "✅ Look out fits because it warns someone of danger. 📌 A quick warning. ❌ Look into means to investigate."
  },
  137: {
    type: "concept", icon: "🎭", accent: "#c75723", pauseTimer: true,
    title: "Make up",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,87,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to invent a story or excuse</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">मनगढ़ंत बनाना, सुलह करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">invent</li><li class="vc-chip">fabricate</li><li class="vc-chip">concoct</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">tell the truth</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The boy <b>made up</b> a story to escape punishment. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">That excuse is false; he <b>made</b> it <b>up</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">The two friends quarrelled but soon <b>made up</b>.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">make up + story, or make + it + up</p></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Make up also means to form a whole or to become friends again.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/46.png" alt="Illustration of the phrasal verb make up: A boy with inky hands wildly gestures while describing an imaginary dragon, as his doubtful mother" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The boy <mark class="vc-hl">made up</mark> a story to escape punishment.</p></div></div>
      </div></div>
    `
  },
  138: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nMake up",
    options: ["Quarrel", "Invent", "Compose", "Reconcile"],
    correct: "1",
    exptext: "✅ Make up can mean to become friends again, so quarrel is the opposite. 📌 Friends quarrel and then make up. ❌ Reconcile is a synonym."
  },
  139: {
    questext: "Select the most appropriate option to fill in the blank.\nNobody believed the excuse that he had ______.",
    options: ["made out", "made off", "made up", "made over"],
    correct: "3",
    exptext: "✅ Made up fits because the excuse was invented. 📌 A made up story is false. ❌ Made off means ran away."
  },
  140: {
    type: "concept", icon: "📅", accent: "#c7237f", pauseTimer: true,
    title: "Put off",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,127;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to delay something to a later time</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">टालना, स्थगित करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">postpone</li><li class="vc-chip">defer</li><li class="vc-chip">delay</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">advance</li><li class="vc-chip">bring forward</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">Never <b>put off</b> today's work until tomorrow.</p></li><li><span class="vc-n">2</span><p class="vc-s">The match was <b>put off</b> because of rain. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">We cannot <b>put</b> the meeting <b>off</b> any longer.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">put off + event, or put + it + off</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/47.png" alt="Illustration of the phrasal verb put off: A rain-soaked cricket ground with covers on the pitch, while an official moves a date card forward" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The match was <mark class="vc-hl">put off</mark> because of rain.</p></div></div>
      </div></div>
    `
  },
  141: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nPut off",
    options: ["Cancel forever", "Postpone", "Wear clothes", "Begin early"],
    correct: "2",
    exptext: "✅ Put off means to delay to a later time. 📌 You put it away for later. ❌ Cancel forever is the meaning of call off."
  },
  142: {
    questext: "Select the most appropriate option to fill in the blank.\nThe dentist had to ______ my appointment until next week.",
    options: ["put on", "put out", "put up", "put off"],
    correct: "4",
    exptext: "✅ Put off fits because the appointment moved to a later date. 📌 Off means not now. ❌ Put out means to extinguish."
  },
  143: {
    type: "concept", icon: "⛽", accent: "#8023c7", pauseTimer: true,
    title: "Run out of",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:128,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Three-part</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to have no more of something left</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">खत्म हो जाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">exhaust</li><li class="vc-chip">use up</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">stock up on</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We have <b>run out of</b> milk this morning.</p></li><li><span class="vc-n">2</span><p class="vc-s">The car <b>ran out of</b> petrol on the highway. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">Hurry up; we are <b>running out of</b> time.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">run out of + supply</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/48.png" alt="Illustration of the phrasal verb run out of: On an empty highway, a frustrated driver pushes his stalled car, with the fuel needle shown poi" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The car <mark class="vc-hl">ran out of</mark> petrol on the highway.</p></div></div>
      </div></div>
    `
  },
  144: {
    questext: "Select the most appropriate antonym of the given phrasal verb.\nRun out of",
    options: ["Stock up on", "Exhaust", "Finish", "Lack"],
    correct: "1",
    exptext: "✅ Run out of means to have none left, so stock up on is the opposite. 📌 One empties the store and the other fills it. ❌ Exhaust is a synonym."
  },
  145: {
    questext: "Select the most appropriate option to fill in the blank.\nThe printer stopped because it had ______ paper.",
    options: ["run into", "run over", "run out of", "run after"],
    correct: "3",
    exptext: "✅ Run out of fits because no paper was left. 📌 Out means empty. ❌ Run into means to meet by chance."
  },
  146: {
    type: "concept", icon: "🗂️", accent: "#2356c7", pauseTimer: true,
    title: "Sort out",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,86,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">PHRASAL VERB</span><span class="vc-pron">Separable</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to solve a problem or arrange things</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">सुलझाना, व्यवस्थित करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">resolve</li><li class="vc-chip">settle</li><li class="vc-chip">organise</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">mess up</li><li class="vc-chip">complicate</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">We need to <b>sort out</b> this confusion at once.</p></li><li><span class="vc-n">2</span><p class="vc-s">The papers were mixed, so she <b>sorted</b> them <b>out</b>. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The manager promised to <b>sort out</b> the complaint.</p></li></ol></div>
      <div class="vc-card vc-mem vc-p2"><div class="vc-lab"><i>🧩</i>Sentence pattern</div><p class="vc-t">sort out + problem, or sort + it + out</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/49.png" alt="Illustration of the phrasal verb sort out: A neat young woman arranges a heap of jumbled papers into labelled coloured folders on a large of" loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The papers were mixed, so she <mark class="vc-hl">sorted</mark> them <mark class="vc-hl">out</mark>.</p></div></div>
      </div></div>
    `
  },
  147: {
    questext: "Select the most appropriate meaning of the given phrasal verb.\nSort out",
    options: ["Throw outside", "Solve or arrange", "Go for a walk", "Make confusing"],
    correct: "2",
    exptext: "✅ Sort out means to solve a problem or put things in order. 📌 Sorting brings order. ❌ Make confusing is the opposite."
  },
  148: {
    questext: "Select the most appropriate option to fill in the blank.\nThe two neighbours met to ______ their dispute peacefully.",
    options: ["storm out", "set off", "stand out", "sort out"],
    correct: "4",
    exptext: "✅ Sort out fits because a dispute is being solved. 📌 Sort out a problem. ❌ Storm out means to leave angrily."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "two interlocking golden puzzle pieces, an open vintage dictionary and a brass quill pen" },
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn out\" at a glance, without reading anything: At a doorway, a surprised family recognises a bearded visitor as he holds up an old photograph showing himself as their former neighbour. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn over\" at a glance, without reading anything: In a kitchen, a smiling woman flips a golden pancake high above a pan with a flat spoon, while her child watches eagerly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"turn up\" at a glance, without reading anything: At a birthday party, an unexpected guest stands grinning in the open doorway, while the hosts holding a cake stare in surprise. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"urge on\" at a glance, without reading anything: Beside a running track, a cheering crowd waves and claps as an exhausted runner pushes forward toward the finishing ribbon. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"use up\" at a glance, without reading anything: In a kitchen, a puzzled man turns a large empty sugar jar upside down, while a cup of plain tea waits on the table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"wait around\" at a glance, without reading anything: In an airport lounge, bored travellers slump on their suitcases and yawn under a large clock and a delayed flight board. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"wait on\" at a glance, without reading anything: In a neat restaurant, a smiling young waiter places steaming dishes before a family seated around a table with a white cloth. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"walk out\" at a glance, without reading anything: A group of factory workers in uniforms march out through the gate together, holding blank placards, while a worried manager watches. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"weed out\" at a glance, without reading anything: A gardener pulls tall weeds from a neat vegetable bed and drops them in a basket, leaving healthy green plants standing. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"wear down\" at a glance, without reading anything: Ancient temple steps show deep smooth hollows in the stone, while an old pilgrim climbs them slowly with a walking stick. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"wear off\" at a glance, without reading anything: A child sits bored on the floor beside a shiny new toy car that lies forgotten, looking out of the window. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"wipe away\" at a glance, without reading anything: A mother kneels and gently dries the tears on her little son's cheek with the corner of her scarf. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"wipe out\" at a glance, without reading anything: A huge muddy wave sweeps over small huts and fields, while villagers watch helplessly from the top of a nearby hill. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"work at\" at a glance, without reading anything: A determined girl practises neat handwriting at her desk late in the evening, with many filled practice pages stacked beside her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"work on\" at a glance, without reading anything: In a small workshop, two engineers bend over a water filter model, adjusting pipes, with tools and drawings spread on the bench. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/16.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"work out\" at a glance, without reading anything: In a bright gym, a fit middle-aged man lifts two dumbbells and sweats cheerfully, while morning sunlight enters through tall windows. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/17.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"yearn for\" at a glance, without reading anything: Farmers stand on cracked dry soil and gaze hopefully at a single dark cloud, holding empty pots in their hands. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/18.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"zone out\" at a glance, without reading anything: At a meeting table, a young man stares blankly at the ceiling with a dreamy face, while colleagues point at a chart. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/19.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"abide by\" at a glance, without reading anything: On a football field, a player calmly accepts a yellow card from the referee and nods, while teammates watch quietly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/20.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"account for\" at a glance, without reading anything: A nervous cashier counts notes beside an open drawer and a long receipt, scratching his head while the manager waits with folded arms. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/21.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bear with\" at a glance, without reading anything: At an office counter, a smiling clerk searches through tall stacks of files and signals one moment to a patiently waiting customer. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/22.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bear out\" at a glance, without reading anything: In a courtroom, two witnesses point in agreement toward a relieved man, while the judge nods and writes a note. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/23.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"brush up on\" at a glance, without reading anything: A student flips through an old dusty grammar book, blowing dust off the cover, with revision cards spread on the desk. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/24.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"bump into\" at a glance, without reading anything: In a crowded vegetable market, two old friends holding shopping bags almost collide and break into surprised, delighted smiles. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/25.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"call on\" at a glance, without reading anything: A family carrying a box of sweets knocks at a cottage door, while delighted grandparents open it with wide smiles. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/26.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"check in\" at a glance, without reading anything: At a hotel reception, a tired couple with suitcases signs a register while the receptionist hands them a room key. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/27.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"check out\" at a glance, without reading anything: At sunrise, a traveller with a rolling suitcase returns a room key at the lodge counter and receives a printed bill. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/28.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cheer up\" at a glance, without reading anything: Around a hospital bed, friends play a small guitar and hold balloons, while the patient with a bandaged leg finally laughs. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/29.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"chip in\" at a glance, without reading anything: Several office colleagues drop notes and coins into a box on a table, beside a wrapped farewell gift with a ribbon. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/30.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"clear up\" at a glance, without reading anything: Dark rain clouds move away to reveal bright sunshine and a rainbow, while children step out happily with closed umbrellas. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/31.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"count on\" at a glance, without reading anything: On a steep rocky path, a climber confidently grips the strong outstretched hand of her friend, who pulls her up safely. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/32.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"cross out\" at a glance, without reading anything: A close view of a student's hand drawing a neat line through one wrong word on an exercise book page. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/33.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"do away with\" at a glance, without reading anything: A cheerful headmaster drops a towering pile of homework notebooks into a large box, while happy children run out to play. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/34.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"draw up\" at a glance, without reading anything: A lawyer at a wooden desk writes a long agreement with a fountain pen, while two clients sit opposite and watch. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/35.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"dress up\" at a glance, without reading anything: On a school stage, happy children wear paper crowns, bright robes and toy necklaces, posing proudly as kings and queens. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/36.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"drop back\" at a glance, without reading anything: On a running track, one limping athlete falls behind a group of sprinters, holding his leg with a pained face. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/37.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"eat out\" at a glance, without reading anything: A happy family enjoys dishes at a small roadside restaurant under evening lights, while a waiter brings fresh bread. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/38.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"face up to\" at a glance, without reading anything: A young man stands straight and looks bravely at his poor result sheet, while his supportive father places a hand on his shoulder. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/39.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"fill in\" at a glance, without reading anything: At a bank counter, an elderly man writes carefully on a form with a pen, while a helpful clerk points to a box. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/40.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"find out\" at a glance, without reading anything: A detective in a long coat studies footprints through a magnifying glass and smiles as he spots a hidden key. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/41.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"get over\" at a glance, without reading anything: A smiling woman throws open her window and stretches in fresh sunlight, with medicine bottles and a thermometer pushed aside. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/42.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"give off\" at a glance, without reading anything: In a moonlit garden, white flowers release soft swirling trails of fragrance, while a woman closes her eyes and breathes deeply. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/43.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"go through with\" at a glance, without reading anything: A nervous but determined man walks into a hospital operation room, taking a deep breath, while his family waves encouragingly. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/44.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"hang out\" at a glance, without reading anything: A group of young friends laughs and sips tea from glasses on benches beside a cosy roadside tea stall. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/45.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"look out\" at a glance, without reading anything: A man shouts and pulls his friend back from the road as a speeding car swings around a sharp corner. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/46.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"make up\" at a glance, without reading anything: A boy with inky hands wildly gestures while describing an imaginary dragon, as his doubtful mother raises one eyebrow. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/47.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"put off\" at a glance, without reading anything: A rain-soaked cricket ground with covers on the pitch, while an official moves a date card forward on a large board. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/48.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"run out of\" at a glance, without reading anything: On an empty highway, a frustrated driver pushes his stalled car, with the fuel needle shown pointing at empty. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Phrasal_Verbs/Phrasal_Verb_Set_6/49.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the phrasal verb \"sort out\" at a glance, without reading anything: A neat young woman arranges a heap of jumbled papers into labelled coloured folders on a large office table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - No corrections to the book's content.
*/
