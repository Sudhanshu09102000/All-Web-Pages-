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

/* Field: English · Subject: Vocabulary · Chapter: Set_4 · 15 concept pages (+ overview) · 30 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "📚", accent: "#6366f1", pauseTimer: true,
    title: "Vocabulary Class — Word Power for Competitive Exams",
    thumb: {
      image: "images/English_Comprehension/Vocabulary/Set_4/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2027",
      line1: "WORD POWER",
      line2: "VOCABULARY",
      line3: "15 WORDS",
      badge: "FULL CLASS",
      ribbon: "MEANING • SYNONYMS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "15 Vocabulary Words with Pictures | Hindi Meaning, Synonyms | SSC CGL",
      altTitles: ["Learn 15 English Words with Pictures for SSC CGL", "SSC CGL Vocabulary with Hindi Meaning and Questions"],
      description: "Learn fifteen English words the easy way, including salubrious, obsequious, officious, candor and insurrection. Every word comes with its meaning, Hindi meaning, synonyms, example sentences and a picture clue. Antonyms are given where they exist. You can then test yourself with two exam-style questions for every word.\n\n📌 IN THIS CLASS\n✅ Meanings and Hindi meanings\n✅ Synonyms and antonyms\n✅ Example sentences with pictures\n✅ Thirty practice questions\n\n#SSCCGL #Vocabulary #English",
      tags: ["english vocabulary", "vocabulary for ssc cgl", "synonyms and antonyms", "vocabulary with hindi meaning", "word power", "ssc cgl english", "vocabulary with pictures", "vocab for competitive exams", "ssc chsl english", "banking english", "daily vocabulary", "english words", "hindi meaning", "vocabulary questions", "fill in the blanks", "salubrious meaning", "obsequious meaning", "officious meaning", "insurrection meaning", "candor meaning", "mania words", "ssc vocabulary 2027", "SSC CGL", "UPSC", "Banking", "Railways", "Vocab Lypemania to Insurrect"],
      hashtags: ["SSCCGL", "Vocabulary", "English"],
      thumbText: "VOCABULARY WITH PICTURES",
      pinnedComment: "📌 Solve the questions and write your score below 👇",
      communityPost: "📚 New vocabulary class: fifteen words with pictures. Try the questions and tell us your score 🎯",
      chapters: "00:00 Class overview\n00:00 Lypemania\n00:00 Nosomania\n00:00 Sitomania\n00:00 Salubrious\n00:00 Reinstate\n00:00 Bagged\n00:00 Renal\n00:00 Obsequious\n00:00 Officious\n00:00 Domineer\n00:00 Candor\n00:00 Disguise\n00:00 Gesticulation\n00:00 Sprang\n00:00 Insurrection",
      playlist: "English Vocabulary — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, picture-based vocabulary class</u>. You will learn fifteen useful words with their meanings, examples and questions.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>15</b><span>Words</span></div>
        <div class="cp-stat"><b>30</b><span>Questions</span></div>
        <div class="cp-stat"><b>~37 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Words 1 to 5</b><br>Lypemania, Nosomania, Sitomania, Salubrious, Reinstate. For every word you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Words 6 to 10</b><br>Bagged, Renal, Obsequious, Officious, Domineer. For every word you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
        <li><b>Words 11 to 15</b><br>Candor, Disguise, Gesticulation, Sprang, Insurrection. For every word you learn the meaning, the Hindi meaning, synonyms, antonyms and three example sentences with a picture, and then you solve two exam questions.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> synonym, antonym and fill in the blank questions are a regular part of competitive exams, so every word you learn can help you score.</div>
    `
  },
  2: {
    type: "concept", icon: "😢", accent: "#2353c7", pauseTimer: true,
    title: "Lypemania",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,83,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">NOUN</span><span class="vc-pron" translate="no">/ˌlaɪpɪˈmeɪniə/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">extreme and lasting sadness or mournfulness</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">अत्यधिक शोक, गहरी उदासी</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">deep sorrow</li><li class="vc-chip">melancholia</li><li class="vc-chip">gloom</li><li class="vc-chip">mournfulness</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">cheerfulness</li><li class="vc-chip">elation</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">After losing his home, he sank into <b>lypemania</b> and rarely spoke. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Her <b>lypemania</b> was so deep that even happy news brought only tears.</p></li><li><span class="vc-n">3</span><p class="vc-s">The doctor noticed signs of <b>lypemania</b> in the grieving old man.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">In Greek, "lype" means grief, so lypemania is overwhelming grief.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/1.png" alt="Illustration of the word lypemania: An old man sits alone beside the ruins of his house at dusk, head bowed, tears on his face, holding a broken photo frame, while grey clouds hang low above him." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">After losing his home, he sank into <mark class="vc-hl">lypemania</mark> and rarely spoke.</p></div></div>
      </div></div>
    `
  },
  3: {
    questext: "Select the most appropriate synonym of the given word.\nLypemania",
    options: ["Elation", "Melancholia", "Kleptomania", "Lethargy"],
    correct: "2",
    exptext: "✅ Lypemania means extreme sadness, so melancholia is the closest word. 📌 Remember that \"lype\" means grief. ❌ Elation is wrong because it means great joy."
  },
  4: {
    questext: "Select the most appropriate option to fill in the blank.\nWeeping day and night, the widow fell into a state of ______ that worried her family.",
    options: ["euphoria", "vanity", "curiosity", "lypemania"],
    correct: "4",
    exptext: "✅ Weeping day and night points to extreme sadness, which is lypemania. 📌 Link it with grief. ❌ Euphoria is wrong because it means intense happiness."
  },
  5: {
    type: "concept", icon: "🤒", accent: "#23c7ac", pauseTimer: true,
    title: "Nosomania",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,172;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">NOUN</span><span class="vc-pron" translate="no">/ˌnɒsəˈmeɪniə/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">a false, obsessive belief that one has a disease</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बीमारी होने का वहम, रोगभ्रम</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">hypochondria</li><li class="vc-chip">hypochondriasis</li><li class="vc-chip">health anxiety</li><li class="vc-chip">illness obsession</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">His <b>nosomania</b> made him believe every headache was a deadly illness. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">Despite normal reports, her <b>nosomania</b> sent her to five more doctors.</p></li><li><span class="vc-n">3</span><p class="vc-s">Reading about diseases online only made his <b>nosomania</b> worse.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">"Noso" means disease and "mania" means obsession.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/2.png" alt="Illustration of the word nosomania: A worried man wrapped in a blanket checks his temperature, surrounded by many medicine bottles and health charts, while a calm doctor shows him a report marked NORMAL." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">His <mark class="vc-hl">nosomania</mark> made him believe every headache was a deadly illness.</p></div></div>
      </div></div>
    `
  },
  6: {
    questext: "Select the most appropriate synonym of the given word.\nNosomania",
    options: ["Hypochondria", "Insomnia", "Nostalgia", "Amnesia"],
    correct: "1",
    exptext: "✅ Nosomania means a false belief of being ill, so hypochondria is closest. 📌 Remember that \"noso\" means disease. ❌ Nostalgia is wrong because it means longing for the past."
  },
  7: {
    questext: "Select the most appropriate option to fill in the blank.\nAlthough every test showed he was healthy, his ______ convinced him that he was seriously ill.",
    options: ["optimism", "generosity", "nosomania", "punctuality"],
    correct: "3",
    exptext: "✅ Believing in an illness despite healthy tests is nosomania. 📌 Link \"noso\" with disease. ❌ Optimism is wrong because a hopeful person would accept the good results."
  },
  8: {
    type: "concept", icon: "🍽️", accent: "#2ac723", pauseTimer: true,
    title: "Sitomania",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:42,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">NOUN</span><span class="vc-pron" translate="no">/ˌsaɪtəˈmeɪniə/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">an abnormal, uncontrollable craving for food</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भोजन की असामान्य लालसा</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">food craving</li><li class="vc-chip">phagomania</li><li class="vc-chip">compulsive eating</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">sitophobia</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">His <b>sitomania</b> made him search the kitchen for food every hour. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The doctor explained that <b>sitomania</b> is different from ordinary hunger.</p></li><li><span class="vc-n">3</span><p class="vc-s">Because of <b>sitomania</b>, she kept thinking about food even after dinner.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">"Sito" means food and "mania" means obsession.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/3.png" alt="Illustration of the word sitomania: A man in pyjamas stands before an open refrigerator at midnight, eyes wide with urgent craving, reaching for several dishes at once while a wall clock shows twelve." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">His <mark class="vc-hl">sitomania</mark> made him search the kitchen for food every hour.</p></div></div>
      </div></div>
    `
  },
  9: {
    questext: "Select the most appropriate synonym of the given word.\nSitomania",
    options: ["Food aversion", "Food craving", "Sleeplessness", "Fire obsession"],
    correct: "2",
    exptext: "✅ Sitomania means an abnormal craving for food. 📌 Remember that \"sito\" means food. ❌ Food aversion is wrong because it expresses the opposite idea."
  },
  10: {
    questext: "Select the most appropriate option to fill in the blank.\nThe patient's ______ made him crave food constantly, even right after a full meal.",
    options: ["kleptomania", "pyromania", "bibliomania", "sitomania"],
    correct: "4",
    exptext: "✅ A constant craving for food is sitomania. 📌 Link \"sito\" with food. ❌ Kleptomania is wrong because it means an urge to steal."
  },
  11: {
    type: "concept", icon: "🌿", accent: "#bac723", pauseTimer: true,
    title: "Salubrious",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:186,199,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">ADJECTIVE</span><span class="vc-pron" translate="no">/səˈluːbriəs/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">good for health; healthy and pleasant</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">स्वास्थ्यवर्धक, सेहतमंद</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">healthy</li><li class="vc-chip">wholesome</li><li class="vc-chip">health-giving</li><li class="vc-chip">salutary</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">unhealthy</li><li class="vc-chip">harmful</li><li class="vc-chip">insalubrious</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The <b>salubrious</b> mountain air helped him recover quickly. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">They moved to a <b>salubrious</b> area with clean water and many trees.</p></li><li><span class="vc-n">3</span><p class="vc-s">A morning walk in the garden is a <b>salubrious</b> habit.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Latin "salus" means health.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/4.png" alt="Illustration of the word salubrious: A recovering man breathes deeply on a sunny wooden balcony among green pine mountains, smiling with rosy cheeks, fresh mist and a clear stream below him." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The <mark class="vc-hl">salubrious</mark> mountain air helped him recover quickly.</p></div></div>
      </div></div>
    `
  },
  12: {
    questext: "Select the most appropriate antonym of the given word.\nSalubrious",
    options: ["Unhealthy", "Wholesome", "Spacious", "Famous"],
    correct: "1",
    exptext: "✅ Salubrious means good for health, so unhealthy is its opposite. 📌 Latin \"salus\" means health. ❌ Wholesome is wrong because it is a synonym."
  },
  13: {
    questext: "Select the most appropriate option to fill in the blank.\nDoctors advised the weak child to live in a ______ climate to regain his strength.",
    options: ["gloomy", "hazardous", "salubrious", "polluted"],
    correct: "3",
    exptext: "✅ A climate that restores strength is salubrious. 📌 Think of health. ❌ Hazardous is wrong because a dangerous climate would harm the child."
  },
  14: {
    type: "concept", icon: "🔄", accent: "#c74523", pauseTimer: true,
    title: "Reinstate",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,69,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">VERB</span><span class="vc-pron" translate="no">/ˌriːɪnˈsteɪt/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to restore someone or something to a former position</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">पुनः बहाल करना, पुनर्स्थापित करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">restore</li><li class="vc-chip">reappoint</li><li class="vc-chip">bring back</li><li class="vc-chip">re-establish</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">dismiss</li><li class="vc-chip">remove</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The court ordered the company to <b>reinstate</b> the dismissed worker. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The school decided to <b>reinstate</b> the sports period after complaints.</p></li><li><span class="vc-n">3</span><p class="vc-s">Voters hoped the new government would <b>reinstate</b> the old pension scheme.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">"Re" means again and "instate" means to place in a position.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/5.png" alt="Illustration of the word reinstate: A smiling employee returns to his office desk as a manager warmly hands back his identity card and colleagues clap, with a court order lying on the table." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The court ordered the company to <mark class="vc-hl">reinstate</mark> the dismissed worker.</p></div></div>
      </div></div>
    `
  },
  15: {
    questext: "Select the most appropriate synonym of the given word.\nReinstate",
    options: ["Dismiss", "Restore", "Restrain", "Replace"],
    correct: "2",
    exptext: "✅ Reinstate means to give back a former position, so restore is closest. 📌 \"Re\" means again. ❌ Dismiss is wrong because it means to remove someone."
  },
  16: {
    questext: "Select the most appropriate option to fill in the blank.\nAfter being proved innocent, the officer was ______ to his former post.",
    options: ["suspended", "expelled", "resigned", "reinstated"],
    correct: "4",
    exptext: "✅ An innocent officer returns to his former post, so he is reinstated. 📌 \"Re\" means again. ❌ Suspended is wrong because it removes him temporarily."
  },
  17: {
    type: "concept", icon: "🏆", accent: "#c72391", pauseTimer: true,
    title: "Bagged",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,145;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">VERB</span><span class="vc-pron" translate="no">/bæɡd/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">won or managed to get something</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हासिल किया, जीत लिया</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">won</li><li class="vc-chip">secured</li><li class="vc-chip">captured</li><li class="vc-chip">obtained</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">lost</li><li class="vc-chip">forfeited</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">She <b>bagged</b> the gold medal in the national swimming contest. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The young actor <b>bagged</b> a major role after one audition.</p></li><li><span class="vc-n">3</span><p class="vc-s">Our firm <b>bagged</b> a large contract from a foreign client.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Picture putting a prize into your bag.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/6.png" alt="Illustration of the word bagged: A young woman swimmer stands dripping beside a pool, proudly holding up a shining gold medal, while the crowd cheers and water sparkles behind her." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">She <mark class="vc-hl">bagged</mark> the gold medal in the national swimming contest.</p></div></div>
      </div></div>
    `
  },
  18: {
    questext: "Select the most appropriate antonym of the given word.\nBagged",
    options: ["Lost", "Won", "Packed", "Begged"],
    correct: "1",
    exptext: "✅ Bagged here means won, so lost is the opposite. 📌 Picture a prize going into your bag. ❌ Won is wrong because it is a synonym."
  },
  19: {
    questext: "Select the most appropriate option to fill in the blank.\nWith a brilliant performance, the team ______ the championship trophy.",
    options: ["forfeited", "dropped", "bagged", "ignored"],
    correct: "3",
    exptext: "✅ A brilliant performance leads to winning, so bagged fits. 📌 Bagging a prize means getting it. ❌ Forfeited is wrong because it means giving up a right."
  },
  20: {
    type: "concept", icon: "🫘", accent: "#6e23c7", pauseTimer: true,
    title: "Renal",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:110,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">ADJECTIVE</span><span class="vc-pron" translate="no">/ˈriːnəl/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">relating to the kidneys</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">गुर्दे से संबंधित, वृक्कीय</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">kidney-related</li><li class="vc-chip">nephric</li><li class="vc-chip">nephritic</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The patient was admitted to hospital with <b>renal</b> failure.</p></li><li><span class="vc-n">2</span><p class="vc-s">Drinking enough water supports healthy <b>renal</b> function.</p></li><li><span class="vc-n">3</span><p class="vc-s">A <b>renal</b> specialist examined the stone in his kidney. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Latin "renes" means kidneys.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/7.png" alt="Illustration of the word renal: A doctor in a white coat points to a large kidney model while showing a scan with a small stone to an attentive patient in a bright clinic." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">A <mark class="vc-hl">renal</mark> specialist examined the stone in his kidney.</p></div></div>
      </div></div>
    `
  },
  21: {
    questext: "Select the most appropriate synonym of the given word.\nRenal",
    options: ["Hepatic", "Nephric", "Cardiac", "Penal"],
    correct: "2",
    exptext: "✅ Renal means relating to the kidneys, and nephric means the same. 📌 Latin \"renes\" means kidneys. ❌ Hepatic is wrong because it relates to the liver."
  },
  22: {
    questext: "Select the most appropriate option to fill in the blank.\nSince both his kidneys stopped working, he needed treatment for ______ failure.",
    options: ["cardiac", "dental", "hepatic", "renal"],
    correct: "4",
    exptext: "✅ Failure of the kidneys is renal failure. 📌 Link renal with kidneys. ❌ Cardiac is wrong because it relates to the heart."
  },
  23: {
    type: "concept", icon: "🙇", accent: "#2368c7", pauseTimer: true,
    title: "Obsequious",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,104,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">ADJECTIVE</span><span class="vc-pron" translate="no">/əbˈsiːkwiəs/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">too eager to praise or obey someone</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">चापलूस, खुशामदी</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">flattering</li><li class="vc-chip">servile</li><li class="vc-chip">fawning</li><li class="vc-chip">sycophantic</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">assertive</li><li class="vc-chip">domineering</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The <b>obsequious</b> clerk praised every foolish idea of his boss. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">An <b>obsequious</b> waiter kept bowing to the rich guest for a tip.</p></li><li><span class="vc-n">3</span><p class="vc-s">His <b>obsequious</b> manner made it clear that he wanted a favour.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Latin "sequi" means to follow: such a person follows every wish.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/8.png" alt="Illustration of the word obsequious: An office clerk bows very low with an exaggerated smile and clasped hands, praising his boss, who holds up a silly drawing, while colleagues exchange doubtful looks." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The <mark class="vc-hl">obsequious</mark> clerk praised every foolish idea of his boss.</p></div></div>
      </div></div>
    `
  },
  24: {
    questext: "Select the most appropriate antonym of the given word.\nObsequious",
    options: ["Assertive", "Servile", "Obscure", "Curious"],
    correct: "1",
    exptext: "✅ Obsequious means too eager to obey, so assertive is its opposite. 📌 An assertive person stands firm. ❌ Servile is wrong because it is a synonym."
  },
  25: {
    questext: "Select the most appropriate option to fill in the blank.\nThe ______ assistant agreed with everything his employer said, hoping for a promotion.",
    options: ["rebellious", "indifferent", "obsequious", "honest"],
    correct: "3",
    exptext: "✅ Agreeing with everything to gain a promotion is obsequious behaviour. 📌 Think of a flatterer. ❌ Rebellious is wrong because a rebel would disagree."
  },
  26: {
    type: "concept", icon: "☝️", accent: "#23c797", pauseTimer: true,
    title: "Officious",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,199,151;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">ADJECTIVE</span><span class="vc-pron" translate="no">/əˈfɪʃəs/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">interfering by offering unwanted help or orders</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">बिना माँगे दखल देने वाला, हस्तक्षेपी</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">meddlesome</li><li class="vc-chip">interfering</li><li class="vc-chip">intrusive</li><li class="vc-chip">self-important</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">reserved</li><li class="vc-chip">unobtrusive</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The <b>officious</b> neighbour rearranged our furniture without being asked. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">An <b>officious</b> guard stopped everyone to give needless instructions.</p></li><li><span class="vc-n">3</span><p class="vc-s">Her <b>officious</b> advice on cooking annoyed the experienced chef.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">An officious person acts like an officer where nobody asked.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/9.png" alt="Illustration of the word officious: A nosy neighbour enthusiastically drags a sofa across a family's living room without permission, giving orders with a raised finger, while the surprised owners frown with folded arms." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The <mark class="vc-hl">officious</mark> neighbour rearranged our furniture without being asked.</p></div></div>
      </div></div>
    `
  },
  27: {
    questext: "Select the most appropriate synonym of the given word.\nOfficious",
    options: ["Official", "Meddlesome", "Modest", "Efficient"],
    correct: "2",
    exptext: "✅ Officious means interfering without being asked, so meddlesome is closest. 📌 Such a person acts like an unwanted officer. ❌ Official is wrong because it means authorised."
  },
  28: {
    questext: "Select the most appropriate option to fill in the blank.\nThe ______ passenger kept telling the driver how to drive, though nobody had asked him.",
    options: ["silent", "grateful", "sleepy", "officious"],
    correct: "4",
    exptext: "✅ Giving unasked directions is officious. 📌 Think of unwanted interference. ❌ Silent is wrong because a silent passenger would not give directions."
  },
  29: {
    type: "concept", icon: "👑", accent: "#3fc723", pauseTimer: true,
    title: "Domineer",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:63,199,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">VERB</span><span class="vc-pron" translate="no">/ˌdɒmɪˈnɪə/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to control others in an arrogant way</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">रौब जमाना, मनमानी करना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">bully</li><li class="vc-chip">tyrannise</li><li class="vc-chip">boss around</li><li class="vc-chip">dictate</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">obey</li><li class="vc-chip">submit</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">He tends to <b>domineer</b> over his younger brothers at home. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">A good leader guides the team but does not <b>domineer</b>.</p></li><li><span class="vc-n">3</span><p class="vc-s">She would <b>domineer</b> every meeting and silence other opinions.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Latin "dominus" means master.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/10.png" alt="Illustration of the word domineer: A tall older boy stands on a chair, pointing and shouting orders, while two younger brothers sweep and carry books with unhappy faces in a family living room." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">He tends to <mark class="vc-hl">domineer</mark> over his younger brothers at home.</p></div></div>
      </div></div>
    `
  },
  30: {
    questext: "Select the most appropriate antonym of the given word.\nDomineer",
    options: ["Submit", "Bully", "Donate", "Dominate"],
    correct: "1",
    exptext: "✅ Domineer means to control others arrogantly, so submit is its opposite. 📌 A master commands while others submit. ❌ Bully is wrong because it is a synonym."
  },
  31: {
    questext: "Select the most appropriate option to fill in the blank.\nThe new captain tried to ______ over the players, giving harsh orders and ignoring their views.",
    options: ["sympathise", "apologise", "domineer", "cooperate"],
    correct: "3",
    exptext: "✅ Harsh orders and ignoring views show that he tried to domineer. 📌 Think of a master. ❌ Cooperate is wrong because it means working together."
  },
  32: {
    type: "concept", icon: "💬", accent: "#c7c023", pauseTimer: true,
    title: "Candor",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,192,35;--ink:#111">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">NOUN</span><span class="vc-pron" translate="no">/ˈkændə/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">honesty and openness in speaking</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">स्पष्टवादिता, साफ़गोई</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">frankness</li><li class="vc-chip">honesty</li><li class="vc-chip">openness</li><li class="vc-chip">sincerity</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">deceit</li><li class="vc-chip">evasiveness</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">I admire the <b>candor</b> with which she admitted her mistake. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">The minister spoke with rare <b>candor</b> about the failed project.</p></li><li><span class="vc-n">3</span><p class="vc-s">His <b>candor</b> hurt at first, but the advice proved useful.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">Latin "candidus" means white and pure; compare the word candid.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/11.png" alt="Illustration of the word candor: A young woman stands before her manager, one hand on her heart, openly showing a cracked vase she broke, while the manager nods with a respectful smile." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">I admire the <mark class="vc-hl">candor</mark> with which she admitted her mistake.</p></div></div>
      </div></div>
    `
  },
  33: {
    questext: "Select the most appropriate synonym of the given word.\nCandor",
    options: ["Deceit", "Frankness", "Candle", "Splendour"],
    correct: "2",
    exptext: "✅ Candor means open honesty, so frankness is closest. 📌 Remember the word candid. ❌ Deceit is wrong because it means hiding the truth."
  },
  34: {
    questext: "Select the most appropriate option to fill in the blank.\nThe witness answered with complete ______, hiding nothing from the judge.",
    options: ["cunning", "arrogance", "hesitation", "candor"],
    correct: "4",
    exptext: "✅ Hiding nothing shows candor. 📌 A candid person speaks openly. ❌ Cunning is wrong because it involves clever deception."
  },
  35: {
    type: "concept", icon: "🥸", accent: "#c73023", pauseTimer: true,
    title: "Disguise",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,48,35;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">VERB</span><span class="vc-pron" translate="no">/dɪsˈɡaɪz/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">to change appearance to hide identity</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">भेस बदलना, छिपाना</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">camouflage</li><li class="vc-chip">mask</li><li class="vc-chip">conceal</li><li class="vc-chip">cloak</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">reveal</li><li class="vc-chip">expose</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The king would <b>disguise</b> himself as a farmer to hear complaints. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He tried to <b>disguise</b> his voice during the phone call.</p></li><li><span class="vc-n">3</span><p class="vc-s">She could not <b>disguise</b> her joy on seeing the result.</p></li></ol></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/12.png" alt="Illustration of the word disguise: A king in a dim palace room puts on a plain farmer's turban and rough shawl before a mirror, with his golden crown and royal robe set aside." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The king would <mark class="vc-hl">disguise</mark> himself as a farmer to hear complaints.</p></div></div>
      </div></div>
    `
  },
  36: {
    questext: "Select the most appropriate antonym of the given word.\nDisguise",
    options: ["Reveal", "Conceal", "Design", "Despise"],
    correct: "1",
    exptext: "✅ Disguise means to hide identity or feelings, so reveal is its opposite. 📌 A disguise covers, while revealing uncovers. ❌ Conceal is wrong because it is a synonym."
  },
  37: {
    questext: "Select the most appropriate option to fill in the blank.\nThe detective decided to ______ himself as a postman so that nobody would recognise him.",
    options: ["introduce", "praise", "disguise", "expose"],
    correct: "3",
    exptext: "✅ Avoiding recognition needs a disguise. 📌 A disguise hides who you are. ❌ Expose is wrong because it would make his identity known."
  },
  38: {
    type: "concept", icon: "👐", accent: "#c723a6", pauseTimer: true,
    title: "Gesticulation",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:199,35,166;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">NOUN</span><span class="vc-pron" translate="no">/dʒeˌstɪkjʊˈleɪʃən/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">lively hand or body movement while speaking</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">हाव-भाव, अंग-संकेत</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">gesture</li><li class="vc-chip">gesturing</li><li class="vc-chip">hand movement</li><li class="vc-chip">signalling</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The speaker's wild <b>gesticulation</b> knocked the glass off the table.</p></li><li><span class="vc-n">2</span><p class="vc-s">With much <b>gesticulation</b>, the tourist asked the way to the station. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">His <b>gesticulation</b> showed anger even before he spoke.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">It is related to the word gesture.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/13.png" alt="Illustration of the word gesticulation: A tourist with a backpack waves both arms energetically, pointing and miming a moving train, while a puzzled local shopkeeper watches closely on a busy street." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">With much <mark class="vc-hl">gesticulation</mark>, the tourist asked the way to the station.</p></div></div>
      </div></div>
    `
  },
  39: {
    questext: "Select the most appropriate synonym of the given word.\nGesticulation",
    options: ["Gestation", "Gesture", "Speculation", "Silence"],
    correct: "2",
    exptext: "✅ Gesticulation means expressive movement, so gesture is closest. 📌 Both words are related. ❌ Gestation is wrong because it means the period of pregnancy."
  },
  40: {
    questext: "Select the correctly spelt word.",
    options: ["Gestickulation", "Gesticulasion", "Jesticulation", "Gesticulation"],
    correct: "4",
    exptext: "✅ Gesticulation is the correct spelling. 📌 Start with the word gesture and remember the ending \"culation\". ❌ The other forms change the first letter, the middle or the ending wrongly."
  },
  41: {
    type: "concept", icon: "🐈", accent: "#5923c7", pauseTimer: true,
    title: "Sprang",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:89,35,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">VERB</span><span class="vc-pron" translate="no">/spræŋ/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">jumped or moved suddenly; past tense of spring</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">उछला, झपटा</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">leapt</li><li class="vc-chip">jumped</li><li class="vc-chip">bounded</li><li class="vc-chip">pounced</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">crept</li><li class="vc-chip">crawled</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The cat <b>sprang</b> onto the table and seized the fish. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">2</span><p class="vc-s">He <b>sprang</b> out of bed when the alarm rang.</p></li><li><span class="vc-n">3</span><p class="vc-s">The guard <b>sprang</b> forward to catch the falling child.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">The forms are spring, sprang and sprung.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/14.png" alt="Illustration of the word sprang: An orange cat leaps high through the air onto a kitchen table, claws stretched towards a fish on a plate, while a startled cook raises both hands." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">The cat <mark class="vc-hl">sprang</mark> onto the table and seized the fish.</p></div></div>
      </div></div>
    `
  },
  42: {
    questext: "Select the most appropriate antonym of the given word.\nSprang",
    options: ["Crawled", "Leapt", "Sang", "Spread"],
    correct: "1",
    exptext: "✅ Sprang means jumped suddenly, so crawled, a slow movement, is its opposite. 📌 Think of a jumping spring. ❌ Leapt is wrong because it is a synonym."
  },
  43: {
    questext: "Select the most appropriate option to fill in the blank.\nAs soon as the bell rang, the students ______ to their feet.",
    options: ["crept", "dozed", "sprang", "sank"],
    correct: "3",
    exptext: "✅ Rising quickly at the bell means they sprang up. 📌 A spring jumps suddenly. ❌ Crept is wrong because it means moving slowly."
  },
  44: {
    type: "concept", icon: "✊", accent: "#237dc7", pauseTimer: true,
    title: "Insurrection",
    html: `
      <div class="vc-wrap"><div class="vc" style="--ar:35,125,199;--ink:#fff">
      <div class="vc-main">
      <div class="vc-top"><span class="vc-pos">NOUN</span><span class="vc-pron" translate="no">/ˌɪnsəˈrekʃən/</span></div>
      <div class="vc-pair vc-p1"><div class="vc-card vc-mean"><div class="vc-lab">Meaning</div><p class="vc-t">a violent uprising against a government or authority</p></div><div class="vc-card vc-hi"><div class="vc-lab">हिंदी अर्थ</div><p class="vc-t" lang="hi">विद्रोह, बगावत</p></div></div>
      <div class="vc-pair vc-p2"><div class="vc-card vc-syn"><div class="vc-lab"><i>✅</i>Synonyms</div><ul class="vc-chips"><li class="vc-chip">rebellion</li><li class="vc-chip">revolt</li><li class="vc-chip">uprising</li><li class="vc-chip">mutiny</li></ul></div><div class="vc-card vc-ant"><div class="vc-lab"><i>↔️</i>Antonyms</div><ul class="vc-chips"><li class="vc-chip">obedience</li><li class="vc-chip">submission</li></ul></div></div>
      <div class="vc-card vc-use"><div class="vc-lab"><i>✍️</i>Usage — 3 sentences</div><ol><li><span class="vc-n">1</span><p class="vc-s">The army was called to crush the <b>insurrection</b> in the province.</p></li><li><span class="vc-n">2</span><p class="vc-s">Heavy taxes led the farmers to an <b>insurrection</b> against the ruler. <span class="vc-pic" title="Shown in the picture">🖼️</span></p></li><li><span class="vc-n">3</span><p class="vc-s">The leader of the <b>insurrection</b> was arrested after three days.</p></li></ol></div>
      <div class="vc-card vc-mem"><div class="vc-lab"><i>💡</i>Memory hook</div><p class="vc-t">It comes from a Latin word meaning to rise up.</p></div>
      </div>
      <div class="vc-side"><figure class="vc-fig"><img class="vc-img" src="images/English_Comprehension/Vocabulary/Set_4/15.png" alt="Illustration of the word insurrection: A large crowd of angry farmers in old-fashioned clothes marches with raised fists and farming tools towards a ruler's fortress gate, where alarmed guards stand under a stormy sky." loading="lazy"></figure>
      <div class="vc-cap"><div class="vc-lab"><i>🖼️</i>Sentence shown in the picture</div><p class="vc-q">Heavy taxes led the farmers to an <mark class="vc-hl">insurrection</mark> against the ruler.</p></div></div>
      </div></div>
    `
  },
  45: {
    questext: "Select the most appropriate synonym of the given word.\nInsurrection",
    options: ["Obedience", "Rebellion", "Resurrection", "Inspection"],
    correct: "2",
    exptext: "✅ Insurrection means an uprising against authority, so rebellion is closest. 📌 Think of people rising up. ❌ Resurrection is wrong because it means coming back to life."
  },
  46: {
    questext: "Select the most appropriate option to fill in the blank.\nThe cruel orders of the governor sparked an ______ among the angry citizens.",
    options: ["agreement", "indifference", "applause", "insurrection"],
    correct: "4",
    exptext: "✅ Angry citizens reacting to cruelty would rise up, which is an insurrection. 📌 Think of rising. ❌ Agreement is wrong because it shows acceptance."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/English_Comprehension/Vocabulary/Set_4/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "an open vintage dictionary, a brass quill pen in an inkwell and a few softly glowing golden letters" },
  "images/English_Comprehension/Vocabulary/Set_4/1.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"lypemania\" at a glance, without reading anything: An old man sits alone beside the ruins of his house at dusk, head bowed, tears on his face, holding a broken photo frame, while grey clouds hang low above him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/2.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"nosomania\" at a glance, without reading anything: A worried man wrapped in a blanket checks his temperature, surrounded by many medicine bottles and health charts, while a calm doctor shows him a report marked NORMAL. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/3.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"sitomania\" at a glance, without reading anything: A man in pyjamas stands before an open refrigerator at midnight, eyes wide with urgent craving, reaching for several dishes at once while a wall clock shows twelve. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/4.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"salubrious\" at a glance, without reading anything: A recovering man breathes deeply on a sunny wooden balcony among green pine mountains, smiling with rosy cheeks, fresh mist and a clear stream below him. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/5.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"reinstate\" at a glance, without reading anything: A smiling employee returns to his office desk as a manager warmly hands back his identity card and colleagues clap, with a court order lying on the table. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/6.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"bagged\" at a glance, without reading anything: A young woman swimmer stands dripping beside a pool, proudly holding up a shining gold medal, while the crowd cheers and water sparkles behind her. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/7.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"renal\" at a glance, without reading anything: A doctor in a white coat points to a large kidney model while showing a scan with a small stone to an attentive patient in a bright clinic. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/8.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"obsequious\" at a glance, without reading anything: An office clerk bows very low with an exaggerated smile and clasped hands, praising his boss, who holds up a silly drawing, while colleagues exchange doubtful looks. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/9.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"officious\" at a glance, without reading anything: A nosy neighbour enthusiastically drags a sofa across a family's living room without permission, giving orders with a raised finger, while the surprised owners frown with folded arms. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/10.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"domineer\" at a glance, without reading anything: A tall older boy stands on a chair, pointing and shouting orders, while two younger brothers sweep and carry books with unhappy faces in a family living room. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/11.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"candor\" at a glance, without reading anything: A young woman stands before her manager, one hand on her heart, openly showing a cracked vase she broke, while the manager nods with a respectful smile. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/12.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"disguise\" at a glance, without reading anything: A king in a dim palace room puts on a plain farmer's turban and rough shawl before a mirror, with his golden crown and royal robe set aside. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/13.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"gesticulation\" at a glance, without reading anything: A tourist with a backpack waves both arms energetically, pointing and miming a moving train, while a puzzled local shopkeeper watches closely on a busy street. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/14.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"sprang\" at a glance, without reading anything: An orange cat leaps high through the air onto a kitchen table, claws stretched towards a fish on a plate, while a startled cook raises both hands. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly.",
  "images/English_Comprehension/Vocabulary/Set_4/15.png": "Create a 16:9 landscape illustration, 1600×900 px, in a premium, polished digital-illustration style: rich natural colours, soft cinematic lighting, clean confident shapes, gentle depth of field, expressive semi-realistic characters (not a cartoon sticker, not a photograph). It must show this single scene so clearly that a learner understands the word \"insurrection\" at a glance, without reading anything: A large crowd of angry farmers in old-fashioned clothes marches with raised fists and farming tools towards a ruler's fortress gate, where alarmed guards stand under a stormy sky. Keep the main subject large and near the centre, and keep the outer edges simple so the picture can be cropped a little on phones. Do not add any caption, title, sentence, watermark, logo or channel name. Use text inside the picture only where the scene itself needs it, exactly as written in the scene description, and spelled correctly."
});

/* CHANGE LOG
   - The spelling lypermania was corrected to lypemania.
*/