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

/* ═══ SNIPPET 4 — put right after SNIPPET 3 ═══ */
/* ── IMAGE-ROW SNIPPET: pictures that come one after another sit side by side in ONE row (2, 3 or 4 per row) instead of a tall stack with empty space ── */
(function () {
  var CSS = [
    ".cp-figrow{display:grid!important;gap:14px;align-items:stretch;width:100%;max-width:100%;margin:16px auto!important;box-sizing:border-box;padding:0}",
    ".cp-figrow.n2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:880px}",
    ".cp-figrow.n3{grid-template-columns:repeat(3,minmax(0,1fr))}",
    ".cp-figrow.n4{grid-template-columns:repeat(4,minmax(0,1fr))}",
    ".cp-figcell{display:flex!important;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:8px;min-width:0;margin:0!important;padding:0!important}",
    ".cp-figcell>.cp-fig{margin:0!important;width:100%!important;max-width:100%!important;min-width:0}",
    ".cp-figrow img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:4/3;object-fit:contain!important;margin:0 auto!important}",
    ".cp-figrow .cpm{width:100%!important;max-width:none!important;margin:0!important}",
    "@media (max-width:980px){.cp-figrow.n4{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (max-width:560px){.cp-figrow{gap:10px}.cp-figrow.n3{grid-template-columns:repeat(2,minmax(0,1fr))}.cp-figrow.n3>.cp-figcell:last-child{grid-column:1/-1}.cp-figrow.n3>.cp-figcell:last-child img{aspect-ratio:16/9}}"
  ].join("");
  function add() {
    if (document.getElementById("cpfr-style")) return;
    var st = document.createElement("style");
    st.id = "cpfr-style";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  add();
})();

/* ═══ SNIPPET 5 — put right after SNIPPET 4 ═══ */
/* ── CODE-BOX SNIPPET: every <div class="cp-code" data-title="…"><pre>code</pre></div> becomes a theme-aware code box (light page → light box, dark page → dark box) with colours and a "Copy code" button ── */
(function () {
  var F = "!important;";
  var css =
    ".cp-code{margin:14px 0 " + F + "border-radius:14px " + F + "overflow:hidden " + F + "text-align:left " + F + "background:var(--cc-bg) " + F + "border:1px solid var(--cc-line) " + F + "box-shadow:0 8px 22px var(--cc-shadow) " + F + "}" +
    ".cp-code[data-th=dark]{--cc-bg:#0f172a;--cc-bar:#1e293b;--cc-line:rgba(148,163,184,.3);--cc-shadow:rgba(2,6,23,.4);--cc-text:#e2e8f0;--cc-title:#cbd5e1;--cc-com:#94a3b8;--cc-str:#86efac;--cc-num:#fbbf24;--cc-fn:#7dd3fc;--cc-btn:#38bdf8;--cc-btntx:#0f172a}" +
    ".cp-code[data-th=light]{--cc-bg:#f8fafc;--cc-bar:#e2e8f0;--cc-line:#cbd5e1;--cc-shadow:rgba(15,23,42,.12);--cc-text:#0f172a;--cc-title:#334155;--cc-com:#64748b;--cc-str:#15803d;--cc-num:#b45309;--cc-fn:#0369a1;--cc-btn:#0284c7;--cc-btntx:#ffffff}" +
    ".cp-code .cp-code-bar{display:flex " + F + "align-items:center " + F + "gap:10px " + F + "padding:9px 12px " + F + "background:var(--cc-bar) " + F + "border-bottom:1px solid var(--cc-line) " + F + "margin:0 " + F + "}" +
    ".cp-code .cp-code-dots{display:flex " + F + "gap:6px " + F + "}.cp-code .cp-code-dots i{display:block " + F + "width:10px " + F + "height:10px " + F + "border-radius:50% " + F + "}" +
    ".cp-code .cp-code-title{flex:1 " + F + "min-width:0 " + F + "font:600 12px/1.3 system-ui,-apple-system,Segoe UI,sans-serif " + F + "color:var(--cc-title) " + F + "letter-spacing:.3px " + F + "overflow:hidden " + F + "text-overflow:ellipsis " + F + "white-space:nowrap " + F + "text-transform:none " + F + "}" +
    ".cp-code .cp-code-copy{cursor:pointer " + F + "border:0 " + F + "border-radius:8px " + F + "padding:6px 12px " + F + "font:700 12px system-ui,-apple-system,Segoe UI,sans-serif " + F + "color:var(--cc-btntx) " + F + "background:var(--cc-btn) " + F + "text-transform:none " + F + "letter-spacing:0 " + F + "}" +
    ".cp-code .cp-code-copy:active{transform:scale(.95) " + F + "}.cp-code .cp-code-copy.ok{background:#22c55e " + F + "color:#ffffff " + F + "}" +
    ".cp-code pre{margin:0 " + F + "padding:14px 16px " + F + "overflow-x:auto " + F + "font:13px/1.7 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace " + F + "color:var(--cc-text) " + F + "background:transparent " + F + "white-space:pre " + F + "tab-size:4 " + F + "border:0 " + F + "border-radius:0 " + F + "text-align:left " + F + "}" +
    ".cp-code pre span{font-family:inherit " + F + "}" +
    ".cp-code pre .k-c{color:var(--cc-com) " + F + "font-style:italic " + F + "}.cp-code pre .k-s{color:var(--cc-str) " + F + "}.cp-code pre .k-n{color:var(--cc-num) " + F + "}.cp-code pre .k-f{color:var(--cc-fn) " + F + "}";
  try {
    var st = document.createElement("style");
    st.setAttribute("id", "cp-code-style");
    st.appendChild(document.createTextNode(css));
    document.head.appendChild(st);
  } catch (e) {}
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function colour(code) {
    return esc(code).replace(/(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|\b(print|input|float|int)\b|(\b\d+(?:\.\d+)?\b)/g, function (m, c, s, f, n) {
      if (c) return '<span class="k-c">' + c + "</span>";
      if (s) return '<span class="k-s">' + s + "</span>";
      if (f) return '<span class="k-f">' + f + "</span>";
      return '<span class="k-n">' + n + "</span>";
    });
  }
  /* theme: find the real page colour behind the box; dark page → dark box, light page → light box */
  function isDarkPage(box) {
    try {
      var el = box.parentElement;
      while (el) {
        var c = window.getComputedStyle(el).backgroundColor || "";
        var m = c.match(/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/);
        if (m && (m[4] === undefined || parseFloat(m[4]) > 0.5)) {
          return (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) < 140;
        }
        el = el.parentElement;
      }
    } catch (e) {}
    try { return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches); } catch (e) {}
    return false;
  }
  function applyTheme() {
    var all = document.querySelectorAll(".cp-code");
    for (var i = 0; i < all.length; i++) {
      var t = isDarkPage(all[i]) ? "dark" : "light";
      if (all[i].getAttribute("data-th") !== t) all[i].setAttribute("data-th", t);
    }
  }
  function copyText(text, btn) {
    function done() {
      btn.textContent = "Copied ✓"; btn.className = "cp-code-copy ok";
      setTimeout(function () { btn.textContent = "Copy code"; btn.className = "cp-code-copy"; }, 1800);
    }
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); done();
      } catch (e) {}
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }
  function build(box) {
    box.setAttribute("data-ready", "1");
    var pre = box.querySelector("pre");
    if (!pre) return;
    var code = pre.textContent.replace(/^\n+|\s+$/g, "");
    pre.innerHTML = colour(code);
    var bar = document.createElement("div");
    bar.className = "cp-code-bar";
    bar.innerHTML = '<div class="cp-code-dots"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i></div>' +
      '<div class="cp-code-title"></div><button type="button" class="cp-code-copy">Copy code</button>';
    bar.querySelector(".cp-code-title").textContent = "🐍 " + (box.getAttribute("data-title") || "Python code");
    var btn = bar.querySelector("button");
    btn.addEventListener("click", function () { copyText(code, btn); });
    box.insertBefore(bar, box.firstChild);
  }
  function sweep() {
    var all = document.querySelectorAll(".cp-code:not([data-ready])");
    for (var i = 0; i < all.length; i++) build(all[i]);
    applyTheme();
  }
  try { new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  try {
    var ao = { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-bs-theme", "data-mode"] };
    new MutationObserver(applyTheme).observe(document.documentElement, ao);
    if (document.body) new MutationObserver(applyTheme).observe(document.body, ao);
  } catch (e) {}
  try { window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); } catch (e) {}
  setInterval(applyTheme, 1500);
  sweep();
})();

/* Field: Extras · Subject: Artificial_Intelligence · Chapter: Introduction_to_Python · 32 concept pages (+ overview) · 96 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🐍", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — What We Will Learn Today",
    thumb: {
      "image": "images/Extras/Artificial_Intelligence/Introduction_to_Python/thumbnail.png",
      "banner": "COMPETITIVE EXAMS 2026",
      "line1": "PYTHON",
      "line2": "FROM ZERO",
      "line3": "FOR AI",
      "badge": "FULL CLASS",
      "ribbon": "BASICS • CODE • PRACTICE",
      "burst": "",
      "mode": "creator"
    },
    yt: {
      "title": "Introduction to Python | Variables, Data Types, Operators, Input-Output | AI Class 9",
      "altTitles": [
        "Python Basics for Beginners in One Class",
        "Python for AI: Complete Chapter with Practice Questions"
      ],
      "description": "Python is the most popular language for artificial intelligence. In this full class we learn the basics of Python slowly and clearly, from installing it to writing four small programs, with easy tricks and practice questions.\n\n📌 IN THIS CLASS\n✅ What Python is, who designed it and why it is used for AI\n✅ Installing Python and the three ways to run it\n✅ Character set, tokens, identifiers and keywords\n✅ All the operators and expressions\n✅ Variables and data types: numbers, Boolean, string, list, tuple, set, dictionary\n✅ Type conversion, input, output and comments\n✅ Four programs and a revision glossary\n✅ Practice questions after every topic\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Python and AI\n00:00 Installing Python\n00:00 Ways to run Python\n00:00 Program structure and IPO\n00:00 Character set, tokens, identifiers\n00:00 Operators and expressions\n00:00 Variables and data types\n00:00 Type conversion, input, output, comments\n00:00 Programs and glossary\n\n👍 Like, share, subscribe.\n\n#Python #ArtificialIntelligence #Coding",
      "tags": [
        "introduction to python",
        "python for beginners",
        "python class 9 ai",
        "class 9 ai python",
        "python basics",
        "python data types",
        "python variables",
        "python operators",
        "python identifiers and keywords",
        "python input output",
        "python comments",
        "python tokens",
        "python character set",
        "python list tuple set dictionary",
        "python type conversion",
        "idle python",
        "python script mode",
        "how to install python",
        "python for ai",
        "why python for artificial intelligence",
        "python programs for class 9",
        "cbse class 9 ai",
        "ai class 9 notes",
        "python tutorial",
        "coding for beginners",
        "python questions and answers"
      ],
      "hashtags": [
        "Python",
        "ArtificialIntelligence",
        "Coding"
      ],
      "thumbText": "PYTHON FROM ZERO",
      "pinnedComment": "📌 Solve the questions and write your answers below 👇",
      "communityPost": "🐍 New class is live: Introduction to Python. Try the questions and tell me your score! 🎯",
      "chapters": "00:00 Class overview\n00:00 Python and AI\n00:00 Installing Python\n00:00 Ways to run Python\n00:00 Program structure and IPO\n00:00 Character set, tokens, identifiers\n00:00 Operators and expressions\n00:00 Variables and data types\n00:00 Type conversion, input, output, comments\n00:00 Programs and glossary",
      "playlist": "Artificial Intelligence — Python Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the basics of Python</u>, the language behind most artificial intelligence (AI) work. We start from what a program is and go up to writing four small programs.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>32</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>96</b><span>Questions</span></div>
        <div class="cp-stat"><b>~160 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>What Is Python and Why Is It Used for AI</b><br>What a program is, who designed Python and when, and the five reasons Python is the favourite language for artificial intelligence.</li>
        <li><b>Installing Python</b><br>How to download Python 3.7.3 from Python.org and install it step by step.</li>
        <li><b>Three Ways to Run Python</b><br>Command line mode, interactive mode IDLE and script mode, with the keys and menus you need.</li>
        <li><b>Structure of a Program and IPO</b><br>How a small program is built line by line, and the Input, Process, Output cycle.</li>
        <li><b>Character Set, Tokens, Identifiers and Keywords</b><br>The valid characters of Python, the atomic units of a statement, and the rules for naming things.</li>
        <li><b>Operators and Expressions</b><br>Unary, arithmetic, relational, assignment, bitwise, shift and membership operators, and how an expression gives a value.</li>
        <li><b>Variables and Data Types</b><br>Variables, numbers, Boolean, strings, lists, tuples, sets and dictionaries, with small examples of each.</li>
        <li><b>Type Conversion, Input, Output and Comments</b><br>How Python changes data types, how to take input and show output, and how to write comments.</li>
        <li><b>Programs and Glossary</b><br>Four small programs with their outputs, and a one-page revision table of every term.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short explanation in plain words.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> variables, data types, operators and input-output are the base of every Python program, so learning them well makes all later AI topics much easier.</div>
    `
  },
  2: {
    type: "concept", icon: "💻", accent: "#22c55e", pauseTimer: true,
    title: "What Is a Program? What Is Python?",
    html: `
      <p class="cp-lead">A <u>program is a set of instructions</u> written in a programming language that a computer can understand and execute.</p>
      <p class="cp-lead">These instructions make the computer do specific tasks, such as calculations, data manipulation and controlling hardware. Programs are the building blocks of software applications and of the operating system, which is the core software that manages the computer's resources.</p>
      <p class="cp-lead"><b>Python</b> is a general purpose, interpreted, interactive, object oriented and high-level programming language. It works well for both beginners and experts.</p>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>Initially designed by</td><td>Guido Van Rossum</td></tr><tr><td>Year</td><td>1991</td></tr><tr><td>Developed by</td><td>Python Software Foundation</td></tr><tr><td>Dynamically typed</td><td>Python itself decides the type of a variable from its value</td></tr><tr><td>Garbage collected</td><td>Unused memory is cleaned up automatically</td></tr><tr><td>Based on</td><td>Two languages; one of them is the ABC language</td></tr><tr><td>ABC language</td><td>An interactive programming and teaching language, originally intended as a good replacement of BASIC</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix up the two names. Guido Van Rossum <b>designed</b> Python, and the Python Software Foundation <b>developed</b> it.</div>
      <div class="cp-note exam">Designer = Guido Van Rossum. Year = 1991. ABC language = a good replacement of BASIC.</div>
      <div class="cp-mnemonic">Guido and 1991: Python was born.</div>
    `
  },
  3: {
    questext: "Who initially designed the Python programming language?",
    options: ["Python Software Foundation", "Guido Van Rossum", "James Gosling", "Dennis Ritchie"],
    correct: "2",
    exptext: "✅ Guido Van Rossum initially designed Python. 📌 Designer = Guido; developer = Python Software Foundation. ❌ Python Software Foundation is wrong because it developed Python, it did not design it."
  },
  4: {
    questext: "In which year was Python initially designed?",
    options: ["1981", "1999", "2001", "1991"],
    correct: "4",
    exptext: "✅ Python was initially designed in 1991. 📌 Guido and 1991 go together. ❌ 1999 is wrong because Python was already designed by then."
  },
  5: {
    questext: "Consider the following statements:\n1. A program is a set of instructions written in a programming language that a computer can understand and execute.\n2. The ABC language was originally intended as a good replacement of BASIC.\nWhich of the statements given above is/are correct?",
    options: ["Only statement 1 is correct", "Only statement 2 is correct", "Both statements are correct", "Neither statement is correct"],
    correct: "3",
    exptext: "✅ Both statements are correct, because both are taken straight from the definition of a program and from the history of Python. 📌 ABC = a replacement for BASIC. ❌ Only statement 1 is wrong because statement 2 is also true."
  },
  6: {
    type: "concept", icon: "🤖", accent: "#14b8a6", pauseTimer: true,
    title: "Why Python Is Popular for AI",
    html: `
      <p class="cp-lead">Python is widely used for artificial intelligence (AI) because of its <u>readability, extensive libraries and strong community support</u>.</p>
      <p class="cp-lead">Data scientists and engineers rely on Python to build and prototype AI systems. Lisp, Prolog, C++, Java and Python can all be used to create AI applications, but Python is the most popular of them, for five reasons.</p>
      <table><thead><tr><th>No.</th><th>Reason</th><th>What it means</th></tr></thead><tbody><tr><td>1</td><td>Easy to use and readable</td><td>The syntax is clear and concise, like natural language, so it is easy to learn and to maintain</td></tr><tr><td>2</td><td>Object-Oriented and Procedural</td><td>Functions give code reusability. Classes and objects model real-world entities</td></tr><tr><td>3</td><td>Portability</td><td>The same code runs on Windows, Mac and Linux without major changes, because of a bytecode interpreter</td></tr><tr><td>4</td><td>Free and open-source</td><td>Free to use and distribute for any purpose, even commercial projects, under an OSI-approved open-source license</td></tr><tr><td>5</td><td>Extensive standard library</td><td>Ready modules for string manipulation, networking and file handling, so less code is written from scratch</td></tr></tbody></table>
      <div class="cp-note trap">Python supports <b>both</b> Procedural and Object-Oriented programming. Functions are for <b>reusability</b>; classes and objects are for <b>real-world entities</b>.</div>
      <div class="cp-note exam">The five reasons are: readable, object-oriented and procedural, portable, free and open-source, and a big standard library.</div>
      <div class="cp-mnemonic">R-O-P-F-L: Readable, Object-oriented, Portable, Free, Library.</div>
    `
  },
  7: {
    questext: "Which of these is NOT a reason why Python is popular for AI?",
    options: ["It runs only on the Windows operating system", "It has easy to use and readable syntax", "It is portable across operating systems", "It is free and open-source"],
    correct: "1",
    exptext: "✅ Python runs on Windows, Mac and Linux, so it is not limited to Windows. 📌 Portability is a strength of Python. ❌ Portability is wrong as an answer because it is a real reason for Python's popularity."
  },
  8: {
    questext: "Python code is portable across Windows, Mac and Linux without major changes because of...",
    options: ["a separate compiler for every system", "a special hardware chip", "a bytecode interpreter", "rewriting the code for each system"],
    correct: "3",
    exptext: "✅ A bytecode interpreter makes the code portable. 📌 Portable = bytecode interpreter. ❌ Rewriting the code is wrong because no major changes are needed."
  },
  9: {
    questext: "Which Python feature allows us to model real-world entities?",
    options: ["Functions", "Standard library modules", "Classes and objects", "Comments"],
    correct: "3",
    exptext: "✅ Classes and objects model real-world entities. 📌 Functions = reuse; classes and objects = real world. ❌ Functions are wrong because they promote code reusability."
  },
  10: {
    type: "concept", icon: "🌐", accent: "#84cc16", pauseTimer: true,
    title: "Applications of Python and Getting Started",
    html: `
      <p class="cp-lead">Python is a high-level, <u>general-purpose</u> programming language. It is easy to learn and can write virtually anything that can be described in code.</p>
      <p class="cp-lead">Python is different from languages such as C and Java, which are designed to be compiled to machine code. There are different types of Python applications, for example Web and Internet Development.</p>
      <table><thead><tr><th>Point</th><th>Detail</th></tr></thead><tbody><tr><td>Cross-platform</td><td>Python runs on Windows, MacOS and Linux</td></tr><tr><td>Needed on the computer</td><td>A Python interpreter, to write and run programs</td></tr><tr><td>Also works on</td><td>The Windows Server operating system</td></tr><tr><td>Setup comes from</td><td>Python.org, then it is run on the computer or server</td></tr><tr><td>Compiled to machine code</td><td>C and Java, not Python</td></tr></tbody></table>
      <div class="cp-note trap">Cross-platform does not mean "no setup". The Python interpreter must still be installed on the computer before any program can run.</div>
      <div class="cp-note exam">C and Java are designed to be compiled to machine code. Python needs an interpreter. The setup is downloaded from Python.org.</div>
    `
  },
  11: {
    questext: "From which website do we download the Python setup?",
    options: ["Python.org", "Java.com", "Install.org", "Setup.net"],
    correct: "1",
    exptext: "✅ The Python setup is downloaded from Python.org. 📌 Python setup = Python.org. ❌ Java.com is wrong because that is not the Python website."
  },
  12: {
    questext: "Which languages are designed to be compiled to machine code, unlike Python?",
    options: ["Only Python", "Lisp and Prolog", "BASIC and ABC", "C and Java"],
    correct: "4",
    exptext: "✅ C and Java are designed to be compiled to machine code. 📌 C and Java are compiled; Python uses an interpreter. ❌ BASIC and ABC are wrong because the notes name C and Java for this point."
  },
  13: {
    questext: "What must be installed on a computer to write and run Python programs?",
    options: ["A Java compiler", "A Python interpreter", "A C compiler", "A second operating system"],
    correct: "2",
    exptext: "✅ A Python interpreter must be installed on the computer. 📌 No interpreter, no Python. ❌ A C compiler is wrong because Python programs are not compiled by C tools."
  },
  14: {
    type: "concept", icon: "💾", accent: "#10b981", pauseTimer: true,
    title: "Downloading and Installing Python",
    html: `
      <p class="cp-lead">To use Python we first <u>download the setup from Python.org</u> and then install it. This class uses <b>Python 3.7.3 (32-bit)</b> on Windows.</p>
      <table><thead><tr><th>Download step</th><th>What to do</th></tr></thead><tbody><tr><td>1</td><td>Enter Python.org in the URL. Select the Downloads tab. A pop-up appears</td></tr><tr><td>2</td><td>Click the Python 3.7.3 button. The setup file python-3.7.3.exe starts downloading into your standard download folder</td></tr><tr><td>3</td><td>Move this file to a more permanent location, so that you can install Python</td></tr></tbody></table>
      <table><thead><tr><th>Install step</th><th>What to do</th></tr></thead><tbody><tr><td>(i)</td><td>Open the Downloads folder and double click python-3.7.3.exe</td></tr><tr><td>(ii)</td><td>An Open File-Security Warning box appears</td></tr><tr><td>(iii)</td><td>Click Run. A Python 3.7.3 (32-bit) Setup pop-up appears</td></tr><tr><td>(iv)</td><td>Highlight "install now (or upgrade now)" and click it. A User Account Control pop-up asks: Do you want to allow the following program to make changes to this computer?</td></tr><tr><td>(v)</td><td>Click Yes. A Setup Progress pop-up with a progress bar appears and shows the components being installed</td></tr><tr><td>(vi)</td><td>When the "Setup was successful" message appears, click Close</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix up the two boxes. You click <b>Run</b> on the security warning, and <b>Yes</b> on the User Account Control box.</div>
      <div class="cp-note exam">Run, then Install now, then Yes, then Close. The message "Setup was successful" tells us the installation is complete.</div>
      <div class="cp-mnemonic">Run → Install now → Yes → Close.</div>
    `
  },
  15: {
    questext: "Arrange the installation steps in the correct order:\n1. Click Run on the security warning\n2. Double click python-3.7.3.exe\n3. Click Yes in the User Account Control box\n4. Click Close",
    options: ["1 → 2 → 3 → 4", "2 → 1 → 3 → 4", "2 → 3 → 1 → 4", "1 → 3 → 2 → 4"],
    correct: "2",
    exptext: "✅ The order is double click, Run, Yes, Close. 📌 Run → Install now → Yes → Close. ❌ 2 → 3 → 1 → 4 is wrong because Yes comes after Run, not before it."
  },
  16: {
    questext: "What does the User Account Control pop-up ask during installation?",
    options: ["Do you want to delete the setup file after installation?", "Do you want to allow the following program to make changes to this computer?", "Do you want to restart the computer right now?", "Do you want to upgrade the operating system?"],
    correct: "2",
    exptext: "✅ The pop-up asks whether the program may make changes to the computer. 📌 User Account Control = permission to make changes. ❌ Restart the computer is wrong because the notes do not mention any restart."
  },
  17: {
    questext: "Which button is clicked on the Open File-Security Warning box?",
    options: ["Yes", "Close", "Run", "Install now"],
    correct: "3",
    exptext: "✅ We click Run on the security warning. 📌 Run on the warning, Yes on User Account Control. ❌ Yes is wrong because it belongs to the User Account Control box."
  },
  18: {
    type: "concept", icon: "⌨️", accent: "#64748b", pauseTimer: true,
    title: "Three Ways to Run Python: Command Line",
    html: `
      <p class="cp-lead">A user can run a program in Python in <u>three ways</u>. Each way suits a different kind of work.</p>
      <table><thead><tr><th>Way</th><th>Name</th><th>Main idea</th></tr></thead><tbody><tr><td>(i)</td><td>Python (Command line)</td><td>Python runs directly on the command prompt with no argument</td></tr><tr><td>(ii)</td><td>Interactive Mode IDLE (Python GUI)</td><td>Python runs from a Graphical User Interface</td></tr><tr><td>(iii)</td><td>Python Script Mode</td><td>You write a program file and see all the output after the code is complete</td></tr></tbody></table>
      <p class="cp-lead"><b>Command line mode.</b> Start it with: Start → All Programs → Python 3.7 → Python 3.7 (32-bit). A window opens where you write code and execute it. Python gives the output after you enter a statement and press Enter.</p>
      <table><thead><tr><th>Statement typed</th><th>Output</th></tr></thead><tbody><tr><td>print ("Arihant Publication")</td><td>Arihant Publication</td></tr><tr><td>print (8-3)</td><td>5</td></tr><tr><td>print ("Product of 3 and 5 is", 3 * 5)</td><td>Product of 3 and 5 is 15</td></tr></tbody></table>
      <div class="cp-note trap">Indentation plays a very crucial role in Python. If you give an extra space between &gt;&gt;&gt; and print, Python gives a syntax error.</div>
      <div class="cp-note exam">Command line path: Start → All Programs → Python 3.7 → Python 3.7 (32-bit). Script mode and IDLE start from the IDLE menu item instead.</div>
    `
  },
  19: {
    questext: "Which of these is NOT one of the three ways of running a Python program?",
    options: ["Compiler mode", "Command line", "Interactive mode IDLE", "Script mode"],
    correct: "1",
    exptext: "✅ The three ways are command line, interactive mode IDLE and script mode. 📌 Three ways: command line, IDLE, script. ❌ Command line is wrong as an answer because it is one of the three ways."
  },
  20: {
    questext: "In command line mode, what does an extra space between the prompt and print give?",
    options: ["The output 5", "A NameError", "No error at all", "A syntax error"],
    correct: "4",
    exptext: "✅ Indentation is very important in Python, so the extra space gives a syntax error. 📌 Extra space = syntax error. ❌ No error at all is wrong because Python is strict about spaces at the start of a line."
  },
  21: {
    questext: "Which path starts Python in command line mode?",
    options: ["Start → All Programs → Python 3.7 → IDLE (Python 3.7 (32-bit))", "File → New File → Save As", "Run → Run Module", "Start → All Programs → Python 3.7 → Python 3.7 (32-bit)"],
    correct: "4",
    exptext: "✅ Command line mode opens from Python 3.7 (32-bit) in the Python 3.7 folder. 📌 Command line = Python 3.7 (32-bit); IDLE = the IDLE item. ❌ The IDLE path is wrong because it opens the IDLE window used for interactive and script mode."
  },
  22: {
    type: "concept", icon: "🖥️", accent: "#6366f1", pauseTimer: true,
    title: "Interactive Mode: IDLE",
    html: `
      <p class="cp-lead"><u>IDLE stands for Integrated Development Environment.</u> It lets you run Python from a Graphical User Interface (GUI), if you have a GUI application on your system that supports Python.</p>
      <p class="cp-lead">A Python 3.7.3 Shell window appears. The &gt;&gt;&gt; sign appears in it. Here you write your code and press Enter, and the output shows at once. For example, print("Hello World") shows Hello World.</p>
      <table><thead><tr><th>Ways to exit IDLE</th><th>How</th></tr></thead><tbody><tr><td>1</td><td>Press Ctrl+D from the keyboard</td></tr><tr><td>2</td><td>Click File → Exit</td></tr><tr><td>3</td><td>Click the cross button on the title bar</td></tr></tbody></table>
      <div class="cp-note trap">The &gt;&gt;&gt; sign is shown by the Shell window. You type your code after it.</div>
      <div class="cp-note exam">IDLE = Integrated Development Environment. There are three ways to exit: Ctrl+D, File → Exit, and the cross button.</div>
      <div class="cp-mnemonic">Ctrl+D, File → Exit, or the cross: three ways out.</div>
    `
  },
  23: {
    questext: "IDLE stands for...",
    options: ["Integrated Development Environment", "Interactive Data Learning Environment", "Integrated Debugging and Learning Editor", "Internal Development Engine"],
    correct: "1",
    exptext: "✅ IDLE stands for Integrated Development Environment. 📌 I-D-E: Integrated Development Environment. ❌ Interactive Data Learning Environment is wrong because it is not the full form given in the notes."
  },
  24: {
    questext: "Which of these is NOT a way to exit the IDLE window?",
    options: ["Pressing Ctrl+D", "Clicking File → Exit", "Pressing the F5 key", "Clicking the cross button on the title bar"],
    correct: "3",
    exptext: "✅ F5 is used to run a module, not to exit. 📌 Exit = Ctrl+D, File → Exit, cross button. ❌ Pressing Ctrl+D is wrong as an answer because it is a real way to exit."
  },
  25: {
    questext: "In the IDLE Shell window, what does the >>> sign show?",
    options: ["The place where the output file is saved", "The place where you write your code and press Enter", "The version number of Python", "The button used to exit IDLE"],
    correct: "2",
    exptext: "✅ The sign marks the place where you write code and press Enter. 📌 Prompt = write here. ❌ The exit button is wrong because exiting is done with Ctrl+D, File → Exit or the cross."
  },
  26: {
    type: "concept", icon: "📝", accent: "#8b5cf6", pauseTimer: true,
    title: "Script Mode: Create and Run a File",
    html: `
      <p class="cp-lead">Python gives output at once as you enter code. If you want to see <u>all the output after the code is complete</u>, use script mode.</p>
      <table><thead><tr><th>Step</th><th>What to do</th></tr></thead><tbody><tr><td>Step 1: Create</td><td>Start → All Programs → Python 3.7 → IDLE (Python 3.7 (32-bit)). In the Shell window select File → New File. An Untitled window opens: write your code there</td></tr><tr><td>Save</td><td>Select File → Save As. Enter the program name with the .py extension and click Save</td></tr><tr><td>Step 2: Run</td><td>Open the IDLE file. Select File → Open, type the file name and click Open. The Filename.py file appears</td></tr><tr><td>Run it</td><td>Select Run → Run Module, or press the F5 key. The output prints in the IDLE window</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Introduction_to_Python/1.png" alt="Script mode in three steps: write, save as .py, run with F5" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Code in the file</th><th>Output in IDLE</th></tr></thead><tbody><tr><td>print ("Arihant Publications")</td><td>Arihant Publications</td></tr><tr><td>print ("Welcome to Python")</td><td>Welcome to Python</td></tr><tr><td>print ("Two and Two make four")</td><td>Two and Two make four</td></tr></tbody></table>
      <div class="cp-note trap">The file name must end with the <b>.py</b> extension when you save it.</div>
      <div class="cp-note exam">To run a script: Run → Run Module or press F5.</div>
      <div class="cp-mnemonic">Write, Save (.py), Run (F5).</div>
    `
  },
  27: {
    questext: "Which extension must a Python script file have when it is saved?",
    options: [".exe", ".py", ".txt", ".doc"],
    correct: "2",
    exptext: "✅ A Python script is saved with the .py extension. 📌 Python file = .py. ❌ .exe is wrong because that was the extension of the setup file, not of a script."
  },
  28: {
    questext: "Which key can be pressed to run the module in IDLE?",
    options: ["F1", "F10", "Ctrl+D", "F5"],
    correct: "4",
    exptext: "✅ Run → Run Module, or the F5 key, runs the script. 📌 F5 = run. ❌ Ctrl+D is wrong because it is a way to exit IDLE."
  },
  29: {
    questext: "Arrange the steps of script mode in the correct order:\n1. Select Run → Run Module\n2. Select File → Save As and use the .py extension\n3. Select File → New File and write the code",
    options: ["1 → 2 → 3", "3 → 1 → 2", "3 → 2 → 1", "2 → 3 → 1"],
    correct: "3",
    exptext: "✅ First write the code, then save it as .py, then run it. 📌 Write, Save, Run. ❌ 3 → 1 → 2 is wrong because the file must be saved before it is run."
  },
  30: {
    type: "concept", icon: "🧱", accent: "#f97316", pauseTimer: true,
    title: "Structure of a Python Program",
    html: `
      <p class="cp-lead">A Python program is a list of lines, and each line has a job. <u>Lines starting with # are comments.</u> They are only for the programmer.</p>
      <table><thead><tr><th>Line</th><th>Code</th><th>What it does</th></tr></thead><tbody><tr><td>1</td><td>#Python Program 1</td><td>A comment line. It is non-executable and only for the programmer's reference</td></tr><tr><td>2</td><td>print("Hello")</td><td>Displays Hello</td></tr><tr><td>3</td><td>Name = "Sam"</td><td>Stores Sam in Name</td></tr><tr><td>4</td><td>print("Learner", end=" ")</td><td>Displays Learner and stays on the same line</td></tr><tr><td>5</td><td>print (Name)</td><td>Displays Sam</td></tr><tr><td>6</td><td>A = 50</td><td>Stores 50 in A</td></tr><tr><td>7</td><td>B = 300</td><td>Stores 300 in B</td></tr><tr><td>8</td><td>print (A, "Times", B, "is", A*B)</td><td>Displays 50 Times 300 is 15000</td></tr></tbody></table>
      <table><thead><tr><th>Complete output</th></tr></thead><tbody><tr><td>Hello</td></tr><tr><td>Learner Sam</td></tr><tr><td>50 Times 300 is 15000</td></tr></tbody></table>
      <div class="cp-code" data-title="Python Program 1 · Structure of a program"><pre>#Python Program 1
print("Hello")
Name = "Sam"
print("Learner", end=" ")
print(Name)
A = 50
B = 300
print(A, "Times", B, "is", A*B)</pre></div>
      <div class="cp-note trap">Line 1 starts with # so it is a comment. It never appears in the output.</div>
      <div class="cp-note exam"># = comment line = non-executable. Line 8 displays 50 Times 300 is 15000.</div>
    `
  },
  31: {
    questext: "Which symbol starts a comment line in a Python program?",
    options: ["#", "//", "/*", "--"],
    correct: "1",
    exptext: "✅ A line that starts with # is a comment line. 📌 Hash = comment. ❌ // is wrong because it is not the comment symbol in Python."
  },
  32: {
    questext: "What does line 8, print (A, \"Times\", B, \"is\", A*B), display?",
    options: ["50 Times 300 is 350", "A Times B is A*B", "50 Times 300 is 15000", "15000 Times 50 is 300"],
    correct: "3",
    exptext: "✅ A is 50, B is 300 and A*B is 15000, so the line shows 50 Times 300 is 15000. 📌 A*B means A multiplied by B. ❌ 350 is wrong because it adds the numbers, but the sign is *."
  },
  33: {
    questext: "A comment line in a program is...",
    options: ["executed first by the computer", "used to display the word Hello", "non-executable and only for the programmer's reference", "used to store the value of Name"],
    correct: "3",
    exptext: "✅ A comment is non-executable and only for the programmer. 📌 Comment = note to self. ❌ Executed first is wrong because comments are ignored."
  },
  34: {
    type: "concept", icon: "🔄", accent: "#e11d48", pauseTimer: true,
    title: "IPO: Input, Process, Output",
    html: `
      <p class="cp-lead"><u>IPO stands for Input, Process and Output.</u> It is a fundamental concept in computer science and system analysis.</p>
      <p class="cp-lead">It describes the flow of information. Data is entered (input), manipulated (process) and presented as a result (output). A program is used to process the input and produce an appropriate output.</p>
      <table><thead><tr><th>Stage</th><th>What happens</th></tr></thead><tbody><tr><td>Input</td><td>Data is entered</td></tr><tr><td>Process</td><td>Data is manipulated</td></tr><tr><td>Output</td><td>The result is presented</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Introduction_to_Python/2.png" alt="The IPO cycle: input, process, output" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">To work in any language you must know the elements used to write code. In Python these are the character set, tokens, expressions, statements, input and output.</p>
      <div class="cp-note trap">Process comes in the middle. Data is entered first, manipulated next, and shown last.</div>
      <div class="cp-note exam">IPO = Input, Process, Output. A program turns input into useful output.</div>
      <div class="cp-mnemonic">In, Process, Out.</div>
    `
  },
  35: {
    questext: "IPO stands for...",
    options: ["Input, Process, Output", "Input, Program, Output", "Information, Process, Output", "Input, Print, Operation"],
    correct: "1",
    exptext: "✅ IPO stands for Input, Process, Output. 📌 I-P-O: in, process, out. ❌ Input, Program, Output is wrong because the middle stage is Process."
  },
  36: {
    questext: "In the IPO cycle, in which stage is the data manipulated?",
    options: ["Input", "Output", "Storage", "Process"],
    correct: "4",
    exptext: "✅ Data is manipulated in the Process stage. 📌 Entered, manipulated, presented. ❌ Input is wrong because input is only the entering of data."
  },
  37: {
    questext: "Which of these is NOT listed as an element used to write Python programs?",
    options: ["Character set", "Operating system", "Token", "Expressions"],
    correct: "2",
    exptext: "✅ The elements named are character set, token, expressions, statements, input and output. 📌 An operating system is software that manages the computer, not a language element. ❌ Character set is wrong because it is the first element named."
  },
  38: {
    type: "concept", icon: "🔤", accent: "#d946ef", pauseTimer: true,
    title: "Python Character Set",
    html: `
      <p class="cp-lead">A <u>character set is a set of valid characters</u> that a language can recognise. A character is any digit, alphabet or special symbol.</p>
      <p class="cp-lead">The characters used in a Python source program belong to the Unicode standard. Python supports the following groups.</p>
      <table><thead><tr><th>Group</th><th>Characters</th></tr></thead><tbody><tr><td>Alphabets</td><td>A to Z (uppercase) and a to z (lowercase)</td></tr><tr><td>Digits</td><td>0 to 9</td></tr><tr><td>Special characters</td><td>Space ( ) + - * / &#92; ^ &amp; % # &#36; { } [ ] ! _ (underscore) &gt; &lt; ? @ . ; : " etc.</td></tr><tr><td>White space</td><td>Blank space, horizontal tab, carriage return, newline, formfeed</td></tr><tr><td>Other characters</td><td>Python can process any ASCII and Unicode characters as data or as literals</td></tr></tbody></table>
      <div class="cp-note trap">The underscore (_) is listed as a <b>special character</b>, even though names are allowed to contain it.</div>
      <div class="cp-note exam">Python source uses the Unicode standard. The four named groups are alphabets, digits, special characters and white space.</div>
      <div class="cp-mnemonic">A-D-S-W: Alphabets, Digits, Special, White space.</div>
    `
  },
  39: {
    questext: "The characters used in a Python source program belong to which standard?",
    options: ["Roman", "Unicode", "Binary", "Decimal"],
    correct: "2",
    exptext: "✅ Python source characters belong to the Unicode standard. 📌 Python = Unicode. ❌ Binary is wrong because it is a number system, not the character standard named in the notes."
  },
  40: {
    questext: "To which group does the underscore (_) belong in the Python character set?",
    options: ["Alphabets", "Digits", "Special characters", "White space"],
    correct: "3",
    exptext: "✅ The underscore is listed among the special characters. 📌 Underscore = special. ❌ White space is wrong because it covers blank space, tab, carriage return, newline and formfeed."
  },
  41: {
    questext: "Consider the following statements:\n1. A character can be a digit, an alphabet or a special symbol.\n2. Python can process only ASCII characters.\nWhich of the statements given above is/are correct?",
    options: ["Only statement 1 is correct", "Only statement 2 is correct", "Both statements are correct", "Neither statement is correct"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. Python can process any ASCII and Unicode characters. 📌 ASCII and Unicode, not ASCII alone. ❌ Statement 2 is wrong because it leaves out Unicode."
  },
  42: {
    type: "concept", icon: "🧩", accent: "#2dd4bf", pauseTimer: true,
    title: "Python Tokens",
    html: `
      <p class="cp-lead">A program has many statements, and each statement is a sequence of tiny <u>atomic units called tokens</u>.</p>
      <table><thead><tr><th>Token</th><th>What it is</th></tr></thead><tbody><tr><td>Identifiers</td><td>Names that the programmer gives to data items</td></tr><tr><td>Keywords</td><td>Reserved words with a special meaning</td></tr><tr><td>Operators</td><td>Tokens that perform a task or computation on operands</td></tr><tr><td>Punctuators</td><td>Punctuation marks and symbols</td></tr></tbody></table>
      <p class="cp-lead">In this class we study identifiers, keywords and operators in detail.</p>
      <div class="cp-note exam">Tokens are the smallest (atomic) units of a statement. Identifiers, keywords, operators and punctuators are kinds of tokens.</div>
    `
  },
  43: {
    questext: "A statement is made of a sequence of atomic units called...",
    options: ["tokens", "comments", "modules", "libraries"],
    correct: "1",
    exptext: "✅ A statement is a sequence of atomic units called tokens. 📌 Atomic unit = token. ❌ Comments are wrong because they are ignored and do not form the statement."
  },
  44: {
    questext: "Which of these is a kind of token?",
    options: ["Tuple", "Dictionary", "Glossary", "Operator"],
    correct: "4",
    exptext: "✅ Operators are tokens. 📌 Tokens: identifiers, keywords, operators, punctuators. ❌ Tuple is wrong because it is a data type, not a token kind."
  },
  45: {
    type: "concept", icon: "🏷️", accent: "#f59e0b", pauseTimer: true,
    title: "Identifiers and Keywords",
    html: `
      <p class="cp-lead"><u>Identifiers are the names</u> that a programmer gives to data items, such as variables, objects, classes, functions and arrays. An identifier is a sequence of characters taken from the Python character set.</p>
      <table><thead><tr><th>Rules for identifiers</th></tr></thead><tbody><tr><td>Only alphabets, digits and underscores are permitted</td></tr><tr><td>The name cannot start with a digit</td></tr><tr><td>Keywords cannot be used as identifiers</td></tr><tr><td>Uppercase and lowercase letters are different, because Python is case sensitive</td></tr><tr><td>Special characters are not allowed</td></tr></tbody></table>
      <table><thead><tr><th>Valid identifiers</th><th>Invalid identifiers</th><th>Why invalid</th></tr></thead><tbody><tr><td>Name</td><td>global</td><td>global is a keyword</td></tr><tr><td>name</td><td>name 1</td><td>It has a space, which is a special character</td></tr><tr><td>name_1</td><td>2num</td><td>It starts with a digit</td></tr><tr><td>_sum</td><td></td><td></td></tr><tr><td>FirstName</td><td></td><td></td></tr></tbody></table>
      <p class="cp-lead"><b>Keywords</b> are predefined reserved words that have special or predefined meanings. They are reserved for a special purpose and must not be used as identifier names.</p>
      <div class="cp-note trap">Name and name are two different identifiers, because Python is case sensitive.</div>
      <div class="cp-note exam">A keyword can never be an identifier. That is why global is invalid.</div>
      <div class="cp-mnemonic">No digit first, no keyword, no special character.</div>
    `
  },
  46: {
    questext: "Which of these is a valid identifier?",
    options: ["2num", "name 1", "global", "_sum"],
    correct: "4",
    exptext: "✅ _sum uses only an underscore and letters and does not start with a digit. 📌 Letters, digits and underscore only. ❌ global is wrong because it is a keyword."
  },
  47: {
    questext: "Why is global an invalid identifier?",
    options: ["Because it is a keyword", "Because it has a digit", "Because it has a space", "Because it is written in lowercase"],
    correct: "1",
    exptext: "✅ global is a keyword, and keywords cannot be identifiers. 📌 Keyword = reserved. ❌ Because it is written in lowercase is wrong, since name is also lowercase and is valid."
  },
  48: {
    questext: "Consider the following statements:\n1. Name and name are the same identifier because Python ignores case.\n2. Keywords cannot be used as identifiers.\nWhich of the statements given above is/are correct?",
    options: ["Only statement 1 is correct", "Only statement 2 is correct", "Both statements are correct", "Neither statement is correct"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. 📌 Python is case sensitive. ❌ Statement 1 is wrong because Name and name are different identifiers."
  },
  49: {
    type: "concept", icon: "➕", accent: "#ec4899", pauseTimer: true,
    title: "Operators: Unary and Arithmetic",
    html: `
      <p class="cp-lead"><u>Operators are tokens that perform a specific task or computation</u> when applied on variables or other objects (called operands) in an expression.</p>
      <p class="cp-lead">Python operators are mostly signs or a few letters. Because Python relies on symbols and fewer English words, the code is shorter. There are two types: unary and binary.</p>
      <table><thead><tr><th>Unary operator (one operand)</th><th>Meaning</th></tr></thead><tbody><tr><td>+</td><td>Unary plus</td></tr><tr><td>-</td><td>Unary minus</td></tr><tr><td>~</td><td>Bitwise complement</td></tr><tr><td>not</td><td>Logical negation</td></tr></tbody></table>
      <table><thead><tr><th>Arithmetic operator (binary)</th><th>Meaning</th></tr></thead><tbody><tr><td>+</td><td>Addition</td></tr><tr><td>-</td><td>Subtraction</td></tr><tr><td>*</td><td>Multiplication</td></tr><tr><td>/</td><td>Division</td></tr><tr><td>%</td><td>Remainder / Modulus</td></tr><tr><td>**</td><td>Exponent (raise to power)</td></tr><tr><td>//</td><td>Floor division</td></tr></tbody></table>
      <div class="cp-note trap">% gives the <b>remainder</b>, not a percent. ** raises to a power, and // is floor division.</div>
      <div class="cp-note exam">Unary = one operand. Binary = two operands. ** = exponent.</div>
      <div class="cp-mnemonic">Star-star is power, slash-slash is floor.</div>
    `
  },
  50: {
    questext: "An operator that works on a single operand is called a...",
    options: ["binary operator", "assignment operator", "unary operator", "shift operator"],
    correct: "3",
    exptext: "✅ A unary operator works on one operand. 📌 Unary = one. ❌ Binary operator is wrong because it works on two operands."
  },
  51: {
    questext: "What does the % operator give?",
    options: ["The quotient", "The remainder (modulus)", "The percentage of a number", "The power of a number"],
    correct: "2",
    exptext: "✅ % is the remainder or modulus operator. 📌 % = remainder. ❌ The percentage of a number is wrong because Python does not use % for percent."
  },
  52: {
    questext: "Which operator raises a number to a power?",
    options: ["//", "**", "%", "*"],
    correct: "2",
    exptext: "✅ ** is the exponent operator. 📌 Two stars = power. ❌ // is wrong because it is floor division."
  },
  53: {
    type: "concept", icon: "⚖️", accent: "#06b6d4", pauseTimer: true,
    title: "Relational, Logical and Assignment Operators",
    html: `
      <p class="cp-lead">Binary operators work on two operands. <u>Relational operators compare two values</u>, logical operators make a decision on two conditions, and assignment operators store a value in a variable.</p>
      <table><thead><tr><th>Relational operator</th><th>Meaning</th></tr></thead><tbody><tr><td>&lt;</td><td>Less than</td></tr><tr><td>&gt;</td><td>Greater than</td></tr><tr><td>&lt;=</td><td>Less than or equal to</td></tr><tr><td>&gt;=</td><td>Greater than or equal to</td></tr><tr><td>==</td><td>Equal to</td></tr><tr><td>!=</td><td>Not equal to</td></tr></tbody></table>
      <p class="cp-lead"><b>Logical operators</b> are typically used with boolean values, and what they return is also a boolean value.</p>
      <table><thead><tr><th>Assignment operator</th><th>Meaning</th></tr></thead><tbody><tr><td>=</td><td>Assignment</td></tr><tr><td>/=</td><td>Assign quotient</td></tr><tr><td>+=</td><td>Assign sum</td></tr><tr><td>*=</td><td>Assign product</td></tr><tr><td>%=</td><td>Assign remainder</td></tr><tr><td>-=</td><td>Assign difference</td></tr><tr><td>**=</td><td>Assign exponent</td></tr><tr><td>//=</td><td>Assign floor division</td></tr></tbody></table>
      <div class="cp-note trap">A single = stores a value (assignment). A double == checks whether two values are equal.</div>
      <div class="cp-note exam">!= means not equal to. += assigns the sum.</div>
    `
  },
  54: {
    questext: "Which operator means \"not equal to\"?",
    options: ["==", "<=", "=", "!="],
    correct: "4",
    exptext: "✅ != means not equal to. 📌 Exclamation then equals = not equal. ❌ == is wrong because it checks for equality."
  },
  55: {
    questext: "Which operator checks whether two values are equal?",
    options: ["==", "=", "!=", "+="],
    correct: "1",
    exptext: "✅ == means equal to. 📌 Double equals asks, single equals stores. ❌ = is wrong because it is the assignment operator."
  },
  56: {
    questext: "The operator += is used to...",
    options: ["assign the quotient", "assign the product", "assign the sum", "assign the difference"],
    correct: "3",
    exptext: "✅ += assigns the sum. 📌 Plus-equals = sum. ❌ -= is the one that assigns the difference, so assign the difference is wrong here."
  },
  57: {
    type: "concept", icon: "🔀", accent: "#eab308", pauseTimer: true,
    title: "Bitwise, Shift and Membership Operators",
    html: `
      <p class="cp-lead"><u>Bitwise operators work on bits</u> and perform a bit by bit operation. Shift operators move a value left or right.</p>
      <table><thead><tr><th>Bitwise operator</th><th>Meaning</th></tr></thead><tbody><tr><td>&amp;</td><td>Bitwise AND</td></tr><tr><td>^</td><td>Bitwise XOR</td></tr><tr><td>|</td><td>Bitwise OR</td></tr></tbody></table>
      <table><thead><tr><th>Shift operator</th><th>Meaning</th></tr></thead><tbody><tr><td>&lt;&lt;</td><td>Shift left</td></tr><tr><td>&gt;&gt;</td><td>Shift right</td></tr></tbody></table>
      <table><thead><tr><th>Membership operator</th><th>Meaning</th></tr></thead><tbody><tr><td>in</td><td>Tells whether a variable is in a sequence</td></tr><tr><td>not in</td><td>Tells whether a variable is not in a sequence</td></tr></tbody></table>
      <div class="cp-note trap">~ (bitwise complement) is listed under the <b>unary</b> operators, not in the bitwise list of two operands.</div>
      <div class="cp-note exam">^ is XOR. &lt;&lt; shifts left and &gt;&gt; shifts right. in and not in test membership.</div>
      <div class="cp-mnemonic">Two arrows left shift left, two arrows right shift right.</div>
    `
  },
  58: {
    questext: "Which symbol is the bitwise XOR operator?",
    options: ["&", "|", "^", "<<"],
    correct: "3",
    exptext: "✅ ^ is the bitwise XOR operator. 📌 & = AND, ^ = XOR, | = OR. ❌ | is wrong because it is bitwise OR."
  },
  59: {
    questext: "The operator << is used to...",
    options: ["shift a value to the left", "shift a value to the right", "check membership", "perform bitwise AND"],
    correct: "1",
    exptext: "✅ << shifts a value left. 📌 Arrows point the way. ❌ Shift a value to the right is wrong because that is >>."
  },
  60: {
    questext: "Which operator tells whether a variable is in a sequence?",
    options: ["not in", "&", "==", "in"],
    correct: "4",
    exptext: "✅ in checks whether a variable is in a sequence. 📌 in = present. ❌ not in is wrong because it checks that the variable is not in the sequence."
  },
  61: {
    type: "concept", icon: "🧮", accent: "#fb7185", pauseTimer: true,
    title: "Expressions",
    html: `
      <p class="cp-lead">An <u>expression is a combination of operators, constants and variables</u> as per the rules of the language. It has operands and operators together to produce a value.</p>
      <p class="cp-lead">Any part of a program which can have a value is an expression.</p>
      <table><thead><tr><th>Expression</th><th>What it contains</th></tr></thead><tbody><tr><td>4 * i</td><td>A constant, an operator and a variable</td></tr><tr><td>x + y / 10</td><td>Variables, operators and a constant</td></tr><tr><td>(a &lt; b)</td><td>Two variables and a relational operator</td></tr><tr><td>x - y + 10</td><td>Variables, operators and a constant</td></tr><tr><td>z &lt; 30</td><td>A variable, an operator and a constant</td></tr><tr><td>50</td><td>A single constant also has a value</td></tr></tbody></table>
      <div class="cp-note exam">Any part of a program that can have a value is an expression.</div>
    `
  },
  62: {
    questext: "Any part of a program which can have a value is called...",
    options: ["a comment", "an expression", "a keyword", "a punctuator"],
    correct: "2",
    exptext: "✅ Any part of a program which can have a value is an expression. 📌 Has a value = expression. ❌ A comment is wrong because comments are not executed and give no value."
  },
  63: {
    questext: "Which of these is an expression?",
    options: ["# add numbers", "x + y / 10", "global", "name 1"],
    correct: "2",
    exptext: "✅ x + y / 10 combines variables, operators and a constant to give a value. 📌 Operands plus operators = expression. ❌ global is wrong because it is a keyword."
  },
  64: {
    questext: "An expression is a combination of...",
    options: ["comments, keywords and tuples", "strings, sets and dictionaries only", "operators, constants and variables", "files, folders and drives"],
    correct: "3",
    exptext: "✅ An expression combines operators, constants and variables. 📌 Operators + constants + variables. ❌ Comments, keywords and tuples is wrong because comments and keywords do not produce a value."
  },
  65: {
    type: "concept", icon: "📦", accent: "#22c55e", pauseTimer: true,
    title: "Variables",
    html: `
      <p class="cp-lead">A <u>variable is a container object that stores a meaningful value</u> that can be used throughout the program.</p>
      <p class="cp-lead">A program needs storage for values such as the name of a shop and the quantities of goods during run time. That storage is called a variable. Each variable has a specific type, which decides the size and layout of its memory, the range of values it can hold and the operations that can be applied. A variable is an identifier that represents a specific data item: a whole number, a fractional number, a sequence of characters or a single character.</p>
      <p class="cp-lead"><b>Creating a variable</b> means giving it an initial value when it is declared. It can be created anywhere in a Python program.</p>
      <table><thead><tr><th>Example of creating a variable</th><th>Value stored</th></tr></thead><tbody><tr><td>Name = 'Neha'</td><td>Neha</td></tr><tr><td>Subject = 'Computer'</td><td>Computer</td></tr><tr><td>Marks = 80</td><td>80</td></tr></tbody></table>
      <table><thead><tr><th>Rules for variable names</th></tr></thead><tbody><tr><td>Must start with a letter or the underscore character</td></tr><tr><td>Cannot start with a number</td></tr><tr><td>Can only contain alphanumeric characters and underscores (A-z, 0-9 and _)</td></tr><tr><td>Are case sensitive (age, Age and AGE are three different variables)</td></tr><tr><td>Cannot be any of the Python keywords</td></tr></tbody></table>
      <div class="cp-note trap">age, Age and AGE are <b>three different</b> variables, because variable names are case sensitive.</div>
      <div class="cp-note exam">A name starts with a letter or underscore, uses only letters, digits and underscores, and is never a keyword.</div>
    `
  },
  66: {
    questext: "A variable is...",
    options: ["a container object that stores a meaningful value", "a reserved word with a special meaning", "a symbol used for addition", "a line that is not executed"],
    correct: "1",
    exptext: "✅ A variable is a container object that stores a value. 📌 Variable = container. ❌ A reserved word with a special meaning is wrong because that describes a keyword."
  },
  67: {
    questext: "How many different variables are age, Age and AGE?",
    options: ["One", "Two", "None, it gives an error", "Three"],
    correct: "4",
    exptext: "✅ Variable names are case sensitive, so these are three variables. 📌 Case matters. ❌ One is wrong because Python does not ignore the case of letters."
  },
  68: {
    questext: "Which of these is a valid variable name?",
    options: ["2marks", "global", "total marks", "_marks"],
    correct: "4",
    exptext: "✅ _marks starts with an underscore and has only letters. 📌 Letter or underscore first. ❌ 2marks is wrong because a name cannot start with a number."
  },
  69: {
    type: "concept", icon: "🗂️", accent: "#14b8a6", pauseTimer: true,
    title: "Data Types: The Big Picture",
    html: `
      <p class="cp-lead">A <u>data type shows the kind of data values</u> that a program is expected to handle. Data types identify the type of data and the operations that can be done on it.</p>
      <p class="cp-lead">The data can be numbers with or without decimal places, a single character, a sequence of characters, or a group of values. Python has <b>five</b> standard data types.</p>
      <table><thead><tr><th>Data type</th><th>Kinds inside it</th></tr></thead><tbody><tr><td>Numbers</td><td>Integer, Float, Complex</td></tr><tr><td>Boolean</td><td>True and False</td></tr><tr><td>Sequences</td><td>String, list, tuple</td></tr><tr><td>Set</td><td>An unordered collection of unique elements</td></tr><tr><td>Dictionary</td><td>Key: value pairs</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Introduction_to_Python/3.png" alt="Tree of the five Python data types" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">String, list and tuple are <b>sequences</b>. Set and dictionary are separate data types, not part of the sequence group.</div>
      <div class="cp-note exam">The five standard types are Numbers, Boolean, Sequences, Set and Dictionary.</div>
      <div class="cp-mnemonic">N-B-S-S-D: Numbers, Boolean, Sequences, Set, Dictionary.</div>
    `
  },
  70: {
    questext: "How many standard data types does Python have, as shown in the figure?",
    options: ["Five", "Three", "Four", "Six"],
    correct: "1",
    exptext: "✅ Python has five standard data types. 📌 N-B-S-S-D = five. ❌ Four is wrong because Boolean, Set and Dictionary are also standard data types."
  },
  71: {
    questext: "Which of these is NOT a kind of Sequence?",
    options: ["String", "list", "Set", "tuple"],
    correct: "3",
    exptext: "✅ Set is a separate data type. The sequences are string, list and tuple. 📌 Sequences = string, list, tuple. ❌ tuple is wrong as an answer because it is a sequence."
  },
  72: {
    questext: "Float is a kind of which data type?",
    options: ["Sequences", "Numbers", "Boolean", "Dictionary"],
    correct: "2",
    exptext: "✅ Float is one of the three kinds of Numbers, with Integer and Complex. 📌 Numbers = integer, float, complex. ❌ Sequences is wrong because those are string, list and tuple."
  },
  73: {
    type: "concept", icon: "🔢", accent: "#84cc16", pauseTimer: true,
    title: "Numbers: Integer, Float and Complex",
    html: `
      <p class="cp-lead">The Numbers data type contains <u>only numeric values</u>. It has three kinds: integers, floating point numbers and complex numbers.</p>
      <table><thead><tr><th>Kind</th><th>What it is</th><th>Examples</th></tr></thead><tbody><tr><td>Integer</td><td>Whole numbers, with a storage range that depends on the machine</td><td>8, 17, -195</td></tr><tr><td>Float</td><td>A number with a decimal point</td><td>159.12, 734.30</td></tr><tr><td>Complex</td><td>A number a + bi, where a is the real part and b is the imaginary part</td><td>2+3i, 1+4i, 2-5i</td></tr></tbody></table>
      <p class="cp-lead">The decimal point signals a float. So 1 is an integer and 1.0 is a floating point number. A float can also be written in exponent notation: 786.456 is written as 7.86456 E 02. Floats are used for measurable quantities such as distance, area and temperature, and they represent real numbers.</p>
      <table><thead><tr><th>Complex number code</th><th>Result</th></tr></thead><tbody><tr><td>a = complex(2, 3) and print(a)</td><td>(2+3j)</td></tr><tr><td>a.real</td><td>2.0, the real part</td></tr><tr><td>a.imag</td><td>3.0, the imaginary part</td></tr></tbody></table>
      <div class="cp-note trap">1 is an integer but 1.0 is a float. The decimal point decides the type.</div>
      <div class="cp-note exam">a.real gives the real part and a.imag gives the imaginary part of a complex number.</div>
    `
  },
  74: {
    questext: "Which of these is a floating point number?",
    options: ["1", "1.0", "17", "-195"],
    correct: "2",
    exptext: "✅ A decimal point makes 1.0 a floating point number. 📌 Decimal point = float. ❌ 1 is wrong because without a decimal point it is an integer."
  },
  75: {
    questext: "For a complex number a, what does a.imag give?",
    options: ["The real part", "The sum of both parts", "The sign of the number", "The imaginary part"],
    correct: "4",
    exptext: "✅ a.imag gives the imaginary part. 📌 real = real part, imag = imaginary part. ❌ The real part is wrong because that is given by a.real."
  },
  76: {
    questext: "How is 786.456 written in exponent notation in the notes?",
    options: ["7.86456 E 02", "7.86456 E 01", "78.6456 E 02", "0.786456 E 02"],
    correct: "1",
    exptext: "✅ 786.456 is written as 7.86456 E 02. 📌 Move the point two places and write E 02. ❌ 7.86456 E 01 is wrong because the point moves two places, not one."
  },
  77: {
    type: "concept", icon: "✅", accent: "#10b981", pauseTimer: true,
    title: "Boolean",
    html: `
      <p class="cp-lead">A Boolean value is either <u>True or False</u>. Both are valid only when written with a capital letter at the start.</p>
      <table><thead><tr><th>Code</th><th>Result</th></tr></thead><tbody><tr><td>print(type(False))</td><td>Shows the class bool</td></tr><tr><td>print(false)</td><td>NameError: name 'false' is not defined</td></tr></tbody></table>
      <p class="cp-lead">Note that True and False with a capital T and a capital F are valid Booleans. Otherwise Python will throw an error.</p>
      <div class="cp-note trap">A small f in false makes it a name Python does not know, so you get a NameError.</div>
      <div class="cp-note exam">Only True and False (capital T and F) are valid Booleans. Their type is bool.</div>
      <div class="cp-mnemonic">Capital T, capital F, or Python shows an error.</div>
    `
  },
  78: {
    questext: "What does print(type(False)) show?",
    options: ["The class str", "The class int", "The class bool", "A NameError"],
    correct: "3",
    exptext: "✅ False is a Boolean, so its type is the class bool. 📌 True and False are bool. ❌ A NameError is wrong because False with a capital F is valid."
  },
  79: {
    questext: "What happens when we run print(false) with a small f?",
    options: ["It prints False", "It prints the class bool", "NameError: name 'false' is not defined", "It prints 0"],
    correct: "3",
    exptext: "✅ false with a small f is not defined, so Python gives a NameError. 📌 Capital letters matter. ❌ It prints False is wrong because only the capital form is a Boolean."
  },
  80: {
    questext: "Which pair is written as valid Booleans?",
    options: ["True and False", "true and false", "TRUE and FALSE", "true and False"],
    correct: "1",
    exptext: "✅ Only a capital T and a capital F make valid Booleans. 📌 Capital T, capital F. ❌ true and False is wrong because the small t is not valid."
  },
  81: {
    type: "concept", icon: "🧵", accent: "#64748b", pauseTimer: true,
    title: "Sequences and Strings",
    html: `
      <p class="cp-lead">The <u>sequence data type is an ordered collection</u> of similar or different Python data types. It stores many values in an organised and efficient way. The sequence types are strings, lists and tuples.</p>
      <p class="cp-lead">A <b>string</b> is a sequence of character data. The string type in Python is called <b>str</b>. String literals may be written using single quotes or double quotes.</p>
      <table><thead><tr><th>Examples of strings</th></tr></thead><tbody><tr><td>"Rahul"</td></tr><tr><td>'ABC'</td></tr><tr><td>"??&#92;+"</td></tr><tr><td>'&#36;ABC'</td></tr></tbody></table>
      <table><thead><tr><th>Statement</th><th>Output</th></tr></thead><tbody><tr><td>print("Arihant Publications")</td><td>Arihant Publications</td></tr><tr><td>type("Arihant Publications")</td><td>The class str</td></tr></tbody></table>
      <p class="cp-lead">A string can contain as many characters as you want. The limit depends on your machine's memory resources. A string can also be empty.</p>
      <div class="cp-note trap">Single quotes and double quotes both make a string. 'ABC' and "ABC" are the same kind of data.</div>
      <div class="cp-note exam">The string type is str. Its length is limited only by the machine's memory, and an empty string is allowed.</div>
    `
  },
  82: {
    questext: "What is the type name of the string data type in Python?",
    options: ["string", "char", "text", "str"],
    correct: "4",
    exptext: "✅ The string type in Python is called str. 📌 String = str. ❌ char is wrong because Python has no separate char type in the notes."
  },
  83: {
    questext: "Which of these is a valid string literal?",
    options: ["ABC", "'ABC'", "(ABC)", "{ABC}"],
    correct: "2",
    exptext: "✅ A string is written inside single or double quotes. 📌 Quotes make a string. ❌ ABC without quotes is wrong because Python would treat it as a name."
  },
  84: {
    questext: "Consider the following statements:\n1. A string can be empty.\n2. The limit of a string depends on your machine's memory resources.\nWhich of the statements given above is/are correct?",
    options: ["Only statement 1 is correct", "Only statement 2 is correct", "Both statements are correct", "Neither statement is correct"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Empty is fine; memory is the limit. ❌ Only statement 1 is wrong because statement 2 is also true."
  },
  85: {
    type: "concept", icon: "📋", accent: "#6366f1", pauseTimer: true,
    title: "Lists",
    html: `
      <p class="cp-lead">A <u>list can contain a series of values</u>. Lists are a very useful variable type in Python.</p>
      <p class="cp-lead">All lists are zero based indexed, so the first item has index 0. The number of elements is always one more than the last index shown.</p>
      <p class="cp-lead">In the examples, value = [34, 45, 'Neha', 56, 'Kabir'] and value1 = ['Riya', 23, 43.3].</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Introduction_to_Python/4.png" alt="List with index numbers 0 to 4" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Statement</th><th>Output</th></tr></thead><tbody><tr><td>print(value)</td><td>[34, 45, 'Neha', 56, 'Kabir']</td></tr><tr><td>print(value[0])</td><td>34</td></tr><tr><td>print(value[1:3])</td><td>[45, 'Neha']</td></tr><tr><td>print(value1[1])</td><td>23</td></tr><tr><td>print(value*2)</td><td>[34, 45, 'Neha', 56, 'Kabir', 34, 45, 'Neha', 56, 'Kabir']</td></tr><tr><td>print(value+value1)</td><td>[34, 45, 'Neha', 56, 'Kabir', 'Riya', 23, 43.3]</td></tr></tbody></table>
      <p class="cp-lead">To change an element, assign a new value: value[1] = 'Riya' makes value [34, 'Riya', 'Neha', 56, 'Kabir'].</p>
      <div class="cp-note trap">The index starts at 0, not 1. value[1:3] gives only the items at index 1 and 2.</div>
      <div class="cp-note exam">Lists are zero based. * repeats a list, + joins two lists, and an element can be changed by its index.</div>
      <div class="cp-mnemonic">Zero first: the first item sits at index 0.</div>
    `
  },
  86: {
    questext: "In Python, the first element of a list is at index...",
    options: ["1", "0", "-1", "2"],
    correct: "2",
    exptext: "✅ Lists are zero based indexed, so the first element is at index 0. 📌 Zero first. ❌ 1 is wrong because that is the second element."
  },
  87: {
    questext: "If value = [34, 45, 'Neha', 56, 'Kabir'], what does print(value[1:3]) display?",
    options: ["[34, 45, 'Neha']", "[45, 'Neha', 56]", "[45, 'Neha']", "[34, 45]"],
    correct: "3",
    exptext: "✅ The slice takes the items at index 1 and 2. 📌 Start at 1, stop before 3. ❌ [45, 'Neha', 56] is wrong because the item at index 3 is left out."
  },
  88: {
    questext: "After value[1] = 'Riya', what is the list value?",
    options: ["[34, 'Riya', 'Neha', 56, 'Kabir']", "['Riya', 45, 'Neha', 56, 'Kabir']", "[34, 45, 'Riya', 56, 'Kabir']", "[34, 45, 'Neha', 56, 'Kabir', 'Riya']"],
    correct: "1",
    exptext: "✅ Index 1 held 45, so 45 is replaced by 'Riya'. 📌 The index tells which item changes. ❌ The first one is wrong because index 0 is the first item, not index 1."
  },
  89: {
    type: "concept", icon: "📎", accent: "#8b5cf6", pauseTimer: true,
    title: "Tuples",
    html: `
      <p class="cp-lead">A tuple is an <u>ordered sequence of items, the same as a list</u>. The only difference is that tuples are <b>immutable</b> and lists are <b>mutable</b>.</p>
      <p class="cp-lead">Once a tuple is created it cannot be modified. Tuples are used to write-protect data, and they are usually faster than lists because they cannot change dynamically. Tuples are defined by parentheses ( ).</p>
      <table><thead><tr><th>Point</th><th>List</th><th>Tuple</th></tr></thead><tbody><tr><td>Brackets</td><td>Square brackets [ ]</td><td>Parentheses ( )</td></tr><tr><td>Can it be changed?</td><td>Yes, it is mutable</td><td>No, it is immutable</td></tr><tr><td>Speed</td><td>Slower</td><td>Usually faster</td></tr><tr><td>Use</td><td>A collection of data that can change</td><td>Write-protected data</td></tr></tbody></table>
      <table><thead><tr><th>Result in the notes' example</th></tr></thead><tbody><tr><td>A tuple of four subjects</td></tr><tr><td>One item from it</td></tr><tr><td>A slice of it</td></tr><tr><td>A second tuple</td></tr><tr><td>Both joined with +</td></tr></tbody></table>
      <div class="cp-note trap">A tuple uses ( ) and cannot be changed. A list uses [ ] and can be changed.</div>
      <div class="cp-note exam">Tuple = immutable list, defined by parentheses, used to write-protect data and usually faster than a list.</div>
      <div class="cp-mnemonic">Tuple = tight, it cannot change.</div>
    `
  },
  90: {
    questext: "Which of these is immutable?",
    options: ["List", "Set", "Dictionary", "Tuple"],
    correct: "4",
    exptext: "✅ A tuple cannot be modified once it is created. 📌 Tuple = tight; list = loose. ❌ List is wrong because its elements can be changed."
  },
  91: {
    questext: "How is a tuple defined?",
    options: ["With square brackets [ ]", "With curly braces { }", "With a colon :", "With parentheses ( )"],
    correct: "4",
    exptext: "✅ Tuples are defined by parentheses. 📌 Tuple = ( ). ❌ Square brackets is wrong because that is how lists are written."
  },
  92: {
    questext: "Why are tuples usually faster than lists?",
    options: ["Because they cannot change dynamically", "Because they store fewer items", "Because they use curly braces", "Because they are unordered"],
    correct: "1",
    exptext: "✅ A tuple cannot change dynamically, so it is usually faster. 📌 No change, more speed. ❌ Because they are unordered is wrong since a tuple is an ordered sequence."
  },
  93: {
    type: "concept", icon: "🎯", accent: "#f97316", pauseTimer: true,
    title: "Sets",
    html: `
      <p class="cp-lead">A <u>set is an unordered collection of unique elements</u>. It is defined using curly braces { } or the set() function.</p>
      <p class="cp-lead">Sets are commonly used to eliminate duplicate items from a list, or to perform mathematical set operations like union, intersection and difference. Elements of a set must be immutable: you can include strings, numbers and tuples, but not lists or other sets. Sets are highly efficient for membership tests.</p>
      <table><thead><tr><th>Statement</th><th>Result</th></tr></thead><tbody><tr><td>fruits.add("orange")</td><td>{'apple', 'banana', 'cherry', 'orange'}</td></tr><tr><td>fruits.remove("banana")</td><td>{'apple', 'cherry', 'orange'}</td></tr><tr><td>"apple" in fruits</td><td>True</td></tr><tr><td>"banana" in fruits</td><td>False</td></tr></tbody></table>
      <div class="cp-note trap">A tuple can be a member of a set, but a list or another set cannot, because set elements must be immutable.</div>
      <div class="cp-note exam">Set = unordered and unique, written with { } or set(). Operations: union, intersection, difference.</div>
      <div class="cp-mnemonic">Set means unique: no repeats, no order.</div>
    `
  },
  94: {
    questext: "Which of these can be an element of a set?",
    options: ["A list", "Another set", "A tuple", "None of these"],
    correct: "3",
    exptext: "✅ Set elements must be immutable, and a tuple is immutable. 📌 Strings, numbers and tuples are allowed. ❌ A list is wrong because a list is mutable."
  },
  95: {
    questext: "A common use of a set is to...",
    options: ["join two tuples", "eliminate duplicate items from a list", "change items by index", "store key: value pairs"],
    correct: "2",
    exptext: "✅ Sets keep only unique elements, so they remove duplicates. 📌 Set = unique. ❌ Store key: value pairs is wrong because that is a dictionary."
  },
  96: {
    questext: "After fruits.remove(\"banana\"), what does \"banana\" in fruits give?",
    options: ["True", "False", "NameError", "'banana'"],
    correct: "2",
    exptext: "✅ banana was removed, so the membership test gives False. 📌 Removed means not in. ❌ True is wrong because the element is no longer in the set."
  },
  97: {
    type: "concept", icon: "📖", accent: "#e11d48", pauseTimer: true,
    title: "Dictionary",
    html: `
      <p class="cp-lead">A dictionary is a <u>list of key: value pairs</u>. It is a very powerful data type to hold a lot of related information that can be associated through keys.</p>
      <p class="cp-lead">The main operation is to extract a value based on the key name. Dictionaries are created with braces: pairs are separated by commas, and a key and its value are separated by a colon (:). In a dictionary, the key must be unique.</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Introduction_to_Python/5.png" alt="Keys pointing to values in a dictionary" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Statement</th><th>Output</th></tr></thead><tbody><tr><td>dict.keys()</td><td>dict_keys(['Name', 'Salary', 'Post'])</td></tr><tr><td>dict.values()</td><td>dict_values(['Neha', 25000, 'Coordinator'])</td></tr><tr><td>dict['Salary']</td><td>25000</td></tr><tr><td>dict['Post']</td><td>Coordinator</td></tr></tbody></table>
      <p class="cp-lead">Here dict = {'Name': 'Neha', 'Salary': 25000, 'Post': 'Coordinator'}.</p>
      <div class="cp-note trap">A set holds single items. A dictionary holds <b>key: value pairs</b>, and its keys must be unique.</div>
      <div class="cp-note exam">Braces, commas between pairs, a colon between key and value. The value is found with its key.</div>
      <div class="cp-mnemonic">Key opens the door, value is the room.</div>
    `
  },
  98: {
    questext: "Which symbol separates a key from its value in a dictionary?",
    options: ["Comma (,)", "Semicolon (;)", "Equal sign (=)", "Colon (:)"],
    correct: "4",
    exptext: "✅ A colon separates the key from its value. 📌 Key: value. ❌ A comma is wrong because it separates one pair from the next."
  },
  99: {
    questext: "What does print(dict['Salary']) display for the dictionary in the notes?",
    options: ["25000", "Neha", "Salary", "Coordinator"],
    correct: "1",
    exptext: "✅ The key 'Salary' is linked to the value 25000. 📌 Give the key, get the value. ❌ Coordinator is wrong because that is the value of the key 'Post'."
  },
  100: {
    questext: "In a dictionary, the key must be...",
    options: ["a number only", "changeable", "unique", "repeated"],
    correct: "3",
    exptext: "✅ In dictionaries, the key must be unique. 📌 One key, one value. ❌ Repeated is wrong because a repeated key would not point to one clear value."
  },
  101: {
    type: "concept", icon: "🔁", accent: "#d946ef", pauseTimer: true,
    title: "Data Type Conversion",
    html: `
      <p class="cp-lead"><u>Type conversion is the process of converting the value of one data type to another</u>, for example integer, string or float. There are two kinds: implicit and explicit.</p>
      <table><thead><tr><th>Point</th><th>Implicit conversion</th><th>Explicit conversion</th></tr></thead><tbody><tr><td>Who does it</td><td>The Python interpreter, automatically</td><td>The user</td></tr><tr><td>User involvement</td><td>None</td><td>The user converts the data type to the required type</td></tr><tr><td>How</td><td>Python assigns a type once a variable is declared</td><td>Predefined functions such as int(), float() and str()</td></tr><tr><td>Other name</td><td>None given</td><td>Typecasting, because the user casts (changes) the type</td></tr></tbody></table>
      <p class="cp-lead">Example of implicit conversion: if we write x = 10, the variable x automatically becomes an integer. In the same way, a = 7 and print(type(a)) shows an integer type without any help from you.</p>
      <p class="cp-lead">In the notes the syntax of explicit conversion is (required_datatype)(expression). It is done by applying the required data type function to the expression.</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Introduction_to_Python/6.png" alt="Implicit conversion by Python and explicit conversion by the user" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Implicit conversion is done by Python. Explicit conversion is done by <b>you</b>, and it is called typecasting.</div>
      <div class="cp-note exam">Explicit conversion uses int(), float() and str(). It is also called typecasting.</div>
    `
  },
  102: {
    questext: "Explicit type conversion is also called...",
    options: ["garbage collection", "indentation", "typecasting", "bytecode"],
    correct: "3",
    exptext: "✅ Explicit type conversion is called typecasting, because the user casts the type. 📌 Explicit = you cast. ❌ Indentation is wrong because it is about spaces at the start of a line."
  },
  103: {
    questext: "When we write x = 10 and x automatically becomes an integer, this is...",
    options: ["implicit type conversion", "explicit type conversion", "typecasting", "a syntax error"],
    correct: "1",
    exptext: "✅ Python assigns the type by itself, so it is implicit conversion. 📌 Implicit = automatic. ❌ Typecasting is wrong because that is the user doing the conversion."
  },
  104: {
    questext: "Consider the following statements:\n1. In implicit conversion, the user converts the type with a function.\n2. In explicit conversion, functions like int(), float() and str() are used.\nWhich of the statements given above is/are correct?",
    options: ["Only statement 1 is correct", "Only statement 2 is correct", "Both statements are correct", "Neither statement is correct"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. 📌 Implicit = Python; explicit = functions. ❌ Statement 1 is wrong because implicit conversion needs no user involvement."
  },
  105: {
    type: "concept", icon: "📥", accent: "#2dd4bf", pauseTimer: true,
    title: "Input in Python",
    html: `
      <p class="cp-lead"><u>Input/output (I/O) is the communication</u> between an information processing system, such as a computer, and the outside world, which may be a human or another system.</p>
      <p class="cp-lead">Results of computations are stored in the computer's memory. Then they are output: displayed on the screen, stored on a disk, or sent through a communication channel to another computer. A program interacts with the user through the input-output facility.</p>
      <p class="cp-lead">A function is a block of organised, reusable code used to perform a single, related action. Python has many built-in functions and you can create your own. The <b>input()</b> function lets you ask the user for text input. When it is called, the program stops and waits for the user to key in the data. By default, standard input comes from the keyboard. In Python 3, input() can handle strings and not only numbers.</p>
      <table><thead><tr><th>Syntax or example</th><th>What happens</th></tr></thead><tbody><tr><td>variable_name = input(message to be displayed)</td><td>The message is shown and the typed value is stored</td></tr><tr><td>a = input("Enter a number : ")</td><td>The user types 25 and print(a) shows 25</td></tr><tr><td>name = input("Enter your name : ")</td><td>The user types Neha and print(name) shows Neha</td></tr></tbody></table>
      <div class="cp-note tip">Later programs write float(input(...)) to turn the typed value into a number before using it in a calculation.</div>
      <div class="cp-note exam">variable_name = input(message). The program waits for the user, and the default input comes from the keyboard.</div>
    `
  },
  106: {
    questext: "What is input/output (I/O) in computing?",
    options: ["A block of code that never changes", "A way to give names to data items", "A list of key: value pairs", "Communication between an information processing system and the outside world"],
    correct: "4",
    exptext: "✅ I/O is the communication between a computer and the outside world. 📌 I/O = talk to the outside. ❌ A way to give names to data items is wrong because that describes identifiers."
  },
  107: {
    questext: "From where does standard input come by default?",
    options: ["The screen", "The keyboard", "The disk", "Another computer only"],
    correct: "2",
    exptext: "✅ By default, standard input comes from the keyboard. 📌 Input = keyboard. ❌ The screen is wrong because the screen is where output is usually displayed."
  },
  108: {
    questext: "Which line correctly takes a value from the user?",
    options: ["name == input(\"Enter your name : \")", "name = input(\"Enter your name : \")", "input = name(\"Enter your name : \")", "name = print(\"Enter your name : \")"],
    correct: "2",
    exptext: "✅ A variable is set equal to input(message) with a single =. 📌 variable = input(message). ❌ name == input is wrong because == compares and does not store."
  },
  109: {
    type: "concept", icon: "📤", accent: "#ef4444", pauseTimer: true,
    title: "Output in Python",
    html: `
      <p class="cp-lead">The output of a program is shown with the <u>print() function</u>. You can give it an expression, a constant or a variable.</p>
      <table><thead><tr><th>Syntax</th><th>print (expression / constant / variable)</th></tr></thead><tbody><tr><td>print ("Arihant")</td><td>Arihant</td></tr><tr><td>print (5.65)</td><td>5.65</td></tr><tr><td>print(10 * 3)</td><td>30</td></tr></tbody></table>
      <p class="cp-lead">As we saw in the IPO cycle, output can be displayed on the computer screen, stored on a disk, or transmitted via a communication channel to another computer.</p>
      <div class="cp-note trap">print(10 * 3) shows 30, the <b>result</b> of the expression, not the text 10 * 3.</div>
      <div class="cp-note exam">print() displays an expression, constant or variable.</div>
    `
  },
  110: {
    questext: "What does print(10 * 3) display?",
    options: ["103", "10 * 3", "30", "13"],
    correct: "3",
    exptext: "✅ Python works out 10 * 3 and shows 30. 📌 print shows the value of the expression. ❌ 10 * 3 is wrong because the expression is calculated, not shown as text."
  },
  111: {
    questext: "Which function displays a constant, a variable or an expression as output?",
    options: ["print()", "input()", "type()", "complex()"],
    correct: "1",
    exptext: "✅ print() displays output. 📌 print = out. ❌ input() is wrong because it takes data from the user."
  },
  112: {
    type: "concept", icon: "💬", accent: "#ec4899", pauseTimer: true,
    title: "Comments",
    html: `
      <p class="cp-lead">Comments are entries in a program for <u>documentation or explanation</u>. They are non-executable statements that are ignored by the interpreter or compiler and are not executed by the computer.</p>
      <table><thead><tr><th>Type</th><th>How it is written</th><th>Example</th></tr></thead><tbody><tr><td>Single line comment</td><td>Starts with the # symbol</td><td># Here we define the function of addition</td></tr><tr><td>Multiline comment</td><td>Starts with ''' and ends with '''</td><td>a=20 '''Here we initialise the value of variable a as 20'''</td></tr></tbody></table>
      <div class="cp-note trap">A comment never changes the output of a program. The computer skips it.</div>
      <div class="cp-note exam"># = single line comment. ''' ... ''' = multiline comment.</div>
    `
  },
  113: {
    questext: "Which symbol starts a single line comment?",
    options: ["'''", "//", "$", "#"],
    correct: "4",
    exptext: "✅ A single line comment starts with #. 📌 Hash for one line. ❌ ''' is wrong because it is used for multiline comments."
  },
  114: {
    questext: "A multiline comment starts and ends with...",
    options: ["a hash symbol (#)", "two slashes (//)", "two stars (**)", "three single quote marks (''')"],
    correct: "4",
    exptext: "✅ A multiline comment starts with ''' and ends with '''. 📌 Three quotes wrap many lines. ❌ A hash symbol is wrong because it marks a single line comment."
  },
  115: {
    questext: "What does the interpreter do with a comment?",
    options: ["It ignores it, so it is not executed", "It runs it before all other lines", "It prints it on the screen", "It stores it as a variable"],
    correct: "1",
    exptext: "✅ Comments are non-executable and are ignored. 📌 Comment = ignored. ❌ It prints it is wrong because comments never appear in the output."
  },
  116: {
    type: "concept", icon: "🧊", accent: "#06b6d4", pauseTimer: true,
    title: "Programs 1 and 2: Cuboid and Kilometers to Miles",
    html: `
      <p class="cp-lead"><u>Programs follow the IPO idea</u>: take input, process it, show the output.</p>
      <p class="cp-lead"><b>Program 1: cuboid.</b> The program takes the length, breadth and height of a cuboid and calculates its volume, which is length × breadth × height.</p>
      <table><thead><tr><th>Input</th><th>Output</th></tr></thead><tbody><tr><td>Length 5, breadth 4, height 7</td><td>Length =5</td></tr><tr><td></td><td>Breadth =4</td></tr><tr><td></td><td>Height =7</td></tr><tr><td></td><td>The volume of cuboid =140</td></tr></tbody></table>
      <div class="cp-code" data-title="Program 1 · Volume of a cuboid"><pre># Program to find the volume of a cuboid
l = int(input("Enter the length of the cuboid : "))
b = int(input("Enter the breadth of the cuboid: "))
h = int(input("Enter the height of the cuboid : "))
volume = l * b * h
print("Length =", l)
print("Breadth =", b)
print("Height =", h)
print("The volume of cuboid =", volume)</pre></div>
      <p class="cp-lead"><b>Program 2: kilometers to miles.</b> The comment lines in the program explain each step.</p>
      <table><thead><tr><th>Step in the program</th><th>Meaning</th></tr></thead><tbody><tr><td>kilometers = float(input("Enter value in kilometers: "))</td><td>Takes the kilometers from the user as a decimal number</td></tr><tr><td>conv_fac = 0.621371</td><td>The conversion factor</td></tr><tr><td>miles = kilometers * conv_fac</td><td>Calculates the miles</td></tr><tr><td>print('%0.3f kilometers is equal to %0.3f miles' % (kilometers, miles))</td><td>Shows both values with 3 decimal places</td></tr></tbody></table>
      <table><thead><tr><th>Input</th><th>Output</th></tr></thead><tbody><tr><td>5.5</td><td>5.500 kilometers is equal to 3.418 miles</td></tr></tbody></table>
      <div class="cp-code" data-title="Program 2 · Kilometers to miles"><pre># To take kilometers from the user
kilometers = float(input("Enter value in kilometers: "))
# Conversion factor
conv_fac = 0.621371
# calculate miles
miles = kilometers * conv_fac
print('%0.3f kilometers is equal to %0.3f miles' % (kilometers, miles))</pre></div>
      <div class="cp-note trap">Without float() the typed kilometers would not be a decimal number, so the multiplication would not work.</div>
      <div class="cp-note exam">Volume 5 × 4 × 7 = 140. Conversion factor = 0.621371. 5.5 km = 3.418 miles.</div>
    `
  },
  117: {
    questext: "For length 5, breadth 4 and height 7, what is the volume of the cuboid?",
    options: ["16", "35", "140", "28"],
    correct: "3",
    exptext: "✅ Volume = 5 × 4 × 7 = 140. 📌 Volume = length × breadth × height. ❌ 16 is wrong because it adds the three numbers instead of multiplying."
  },
  118: {
    questext: "What is 5.5 kilometers in miles, as shown in the notes?",
    options: ["3.581 miles", "3.418 miles", "0.621 miles", "5.500 miles"],
    correct: "2",
    exptext: "✅ 5.5 × 0.621371 = 3.418 miles to three decimal places. 📌 Kilometers × 0.621371 = miles. ❌ 5.500 miles is wrong because that is the number of kilometers entered."
  },
  119: {
    questext: "Which conversion factor is used to change kilometers to miles in the program?",
    options: ["1.8", "0.621371", "0.3", "1.609"],
    correct: "2",
    exptext: "✅ The program uses conv_fac = 0.621371. 📌 Kilometers × 0.621371. ❌ 1.8 is wrong because that belongs to the Celsius to Fahrenheit formula."
  },
  120: {
    type: "concept", icon: "🌡️", accent: "#eab308", pauseTimer: true,
    title: "Programs 3 and 4: Simple Interest and Temperature",
    html: `
      <p class="cp-lead"><u>Program 3 finds simple interest</u> for an entered principal amount, time and rate of interest.</p>
      <table><thead><tr><th>Input</th><th>Output</th></tr></thead><tbody><tr><td>Principal amount 5000</td><td></td></tr><tr><td>Time 2</td><td></td></tr><tr><td>Rate of interest 10</td><td>Simple interest is 1000.0</td></tr></tbody></table>
      <div class="cp-code" data-title="Program 3 · Simple interest"><pre># Program to find simple interest
P = float(input("Enter principal amount : "))
T = float(input("Enter time : "))
R = float(input("Enter rate of interest : "))
SI = (P * T * R) / 100
print("Simple interest is ", SI)</pre></div>
      <p class="cp-lead"><b>Program 4</b> converts Celsius to Fahrenheit using the formula below.</p>
      <div class="cp-formula" translate="no"><small>Celsius to Fahrenheit</small>F = C × 1.8 + 32</div>
      <table><thead><tr><th>Step in the program</th><th>Meaning</th></tr></thead><tbody><tr><td>Celsius = float(input("Enter temp in Celsius: "))</td><td>Takes the temperature as a decimal number</td></tr><tr><td>Fahrenheit = Celsius * 1.8 + 32</td><td>Applies the formula</td></tr><tr><td>print("Temperature in Celsius is : ", Celsius)</td><td>Shows the Celsius value</td></tr><tr><td>print("Temperature in Fahrenheit is : ", Fahrenheit)</td><td>Shows the Fahrenheit value</td></tr></tbody></table>
      <table><thead><tr><th>Input</th><th>Output</th></tr></thead><tbody><tr><td>25.4</td><td>Temperature in Celsius is : 25.4</td></tr><tr><td></td><td>Temperature in Fahrenheit is : 77.72</td></tr></tbody></table>
      <div class="cp-code" data-title="Program 4 · Celsius to Fahrenheit"><pre>Celsius = float(input("Enter temp in Celsius: "))
Fahrenheit = Celsius * 1.8 + 32
print("Temperature in Celsius is : ", Celsius)
print("Temperature in Fahrenheit is : ", Fahrenheit)</pre></div>
      <div class="cp-note trap">Do not forget to add 32 at the end. 25.4 × 1.8 gives 45.72, but the answer is 45.72 + 32 = 77.72.</div>
      <div class="cp-note exam">F = C × 1.8 + 32. Input 25.4 gives 77.72. Principal 5000, time 2, rate 10 gives simple interest 1000.0.</div>
    `
  },
  121: {
    questext: "Principal 5000, time 2 and rate of interest 10 give a simple interest of...",
    options: ["100.0", "500.0", "10000.0", "1000.0"],
    correct: "4",
    exptext: "✅ The program shows Simple interest is 1000.0 for these values. 📌 5000 × 2 × 10 ÷ 100 = 1000. ❌ 10000.0 is wrong because that is 5000 × 2 without the rate part."
  },
  122: {
    questext: "What is 25.4 degrees Celsius in Fahrenheit, as shown in the notes?",
    options: ["77.72", "45.72", "57.72", "25.4"],
    correct: "1",
    exptext: "✅ 25.4 × 1.8 + 32 = 77.72. 📌 Multiply by 1.8, then add 32. ❌ 45.72 is wrong because it forgets to add 32."
  },
  123: {
    questext: "Which formula is used to convert Celsius to Fahrenheit?",
    options: ["F = C × 32 + 1.8", "F = C ÷ 1.8 + 32", "F = C × 1.8 + 32", "F = C + 1.8 × 32"],
    correct: "3",
    exptext: "✅ The formula is F = C × 1.8 + 32. 📌 Times 1.8, plus 32. ❌ F = C × 32 + 1.8 is wrong because the numbers 1.8 and 32 are swapped."
  },
  124: {
    questext: "Using F = C × 1.8 + 32, what is 10 degrees Celsius in Fahrenheit?",
    options: ["42", "18", "50", "32"],
    correct: "3",
    exptext: "✅ 10 × 1.8 = 18, and 18 + 32 = 50. 📌 Multiply first, then add 32. ❌ 18 is wrong because it forgets to add 32."
  },
  125: {
    type: "concept", icon: "📚", accent: "#c026d3", pauseTimer: true,
    title: "Glossary: Quick Revision",
    html: `
      <p class="cp-lead">Here is the whole chapter in <u>one revision table</u>. Read each term with its short meaning.</p>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Program</td><td>A set of instructions written in a programming language that a computer can understand and execute</td></tr><tr><td>Python</td><td>A general purpose interpreted, interactive, object oriented and high-level programming language</td></tr><tr><td>IDLE</td><td>Integrated Development Environment</td></tr><tr><td>Character Set</td><td>A set of valid characters that a language can recognise</td></tr><tr><td>Keywords</td><td>Predefined reserved words with special or predefined meanings</td></tr><tr><td>Operators</td><td>Tokens that perform a specific task or computation when applied on variables or other objects (operands)</td></tr><tr><td>Variable</td><td>A container object that stores a meaningful value that can be used throughout the program</td></tr><tr><td>Strings</td><td>The sequence of character data</td></tr><tr><td>List</td><td>A sequence data type used to store a collection of data</td></tr><tr><td>Tuple</td><td>An ordered sequence of items, same as a list</td></tr><tr><td>Set</td><td>An unordered collection of unique elements</td></tr><tr><td>Dictionaries</td><td>Lists of key: value pairs</td></tr><tr><td>Type Conversion</td><td>The process of converting the value of one data type (integer, string, float and so on) to another</td></tr></tbody></table>
      <div class="cp-note exam">Learn each term with its one-line meaning. These are the favourite one-mark questions.</div>
    `
  },
  126: {
    questext: "Which term means \"an unordered collection of unique elements\"?",
    options: ["Set", "Tuple", "List", "Dictionary"],
    correct: "1",
    exptext: "✅ A set is an unordered collection of unique elements. 📌 Set = unique. ❌ Tuple is wrong because it is an ordered sequence, the same as a list."
  },
  127: {
    questext: "Which term means \"lists of key: value pairs\"?",
    options: ["Set", "String", "Tuple", "Dictionary"],
    correct: "4",
    exptext: "✅ Dictionaries are lists of key: value pairs. 📌 Key: value = dictionary. ❌ Set is wrong because a set holds single unique elements."
  },
  128: {
    questext: "The process of converting the value of one data type to another data type is called...",
    options: ["character set", "type conversion", "indentation", "commenting"],
    correct: "2",
    exptext: "✅ Converting one data type to another is called type conversion. 📌 Convert the type = type conversion. ❌ Character set is wrong because it is the set of valid characters."
  },
  129: {
    questext: "Which pair is NOT correctly matched?",
    options: ["Operators – tokens that perform a task or computation on operands", "Variable – a container object that stores a meaningful value", "IDLE – Integrated Development Environment", "Character set – a set of instructions written in a programming language"],
    correct: "4",
    exptext: "✅ A set of instructions written in a programming language is a program, not a character set. 📌 Character set = valid characters. ❌ IDLE – Integrated Development Environment is correct, so it is not the odd one out."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a sleek laptop showing lines of code, a realistic silicon chip and a subtle glowing circuit-board pattern" },
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/1.png": { t: "fig", about: "Three boxes joined by arrows from left to right: 'Write code (File → New File)' in blue, 'Save as name.py (File → Save As)' in amber, 'Run (Run → Run Module or F5)' in green. Under the last box a small output window labelled 'All output appears together'." },
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/2.png": { t: "fig", about: "Three rounded boxes in a row joined by arrows: 'Input' (blue) with the label 'Data is entered', 'Process' (amber) with the label 'Data is manipulated', 'Output' (green) with the label 'Result is shown'. Title above: IPO cycle." },
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/3.png": { t: "fig", about: "Tree diagram: top box 'Data Type' with five boxes below it: Numbers, Boolean, Sequences, Set, Dictionary. Under Numbers: Integer, Float, Complex. Under Sequences: String, list, tuple. Use a different soft colour for each of the five groups." },
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/4.png": { t: "fig", about: "A row of five cells showing the list [34, 45, 'Neha', 56, 'Kabir'] with index numbers 0, 1, 2, 3, 4 under the cells. Colour the cells at index 1 and 2 green and put a bracket under them labelled 'value[1:3]'. Label index 0 as 'first item'." },
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/5.png": { t: "fig", about: "Three rows linked by arrows from key to value: Name → 'Neha', Salary → 25000, Post → 'Coordinator'. Keys in blue boxes on the left, values in green boxes on the right. Title: dict. Footer text: 'Keys must be unique'." },
  "images/Extras/Artificial_Intelligence/Introduction_to_Python/6.png": { t: "fig", about: "Two horizontal lanes. Top lane (blue) titled 'Implicit: Python does it': 'x = 10' → arrow → 'integer'. Bottom lane (amber) titled 'Explicit (typecasting): you do it': 'value' → box 'int() / float() / str()' → 'new data type'." }
});

/* CHANGE LOG
   - Python is "based on two languages": the PDF page break cuts the list after the ABC language, so only ABC is written (unclear, second language not in the notes).
   - The list of Python applications is cut off after "Web and Internet Development"; only that item is written.
   - The downloaded file is called 3.7.3.exe in one place and python-3.7.3.exe in another; written as python-3.7.3.exe everywhere.
   - Lines 3 to 7 of the structure program were explained in plain words, because the notes' explanation is cut off; the output shows 50 Times 300 (code), while the notes' output line says 50 times (lowercase).
   - Tokens: the list is cut off at a page break; identifiers, keywords, operators and punctuators are written (the notes spell it "Puntuators"). Meanings of punctuators are in plain words.
   - Keywords: the keyword table is not readable in the PDF, so no full keyword list is given; only global (listed as invalid in the notes) is used.
   - Operators: the heading and the list for logical operators are cut off, so only their description is written. The heading names "Relational (comparison)" and "Membership" are not visible in the notes and are the standard names for the lists shown.
   - Expressions: the notes say "from the above program we have 5 expressions" but that program is not in the notes; the five items are shown as plain examples.
   - Complex numbers: the notes show complex(2.3) printing (2+3i); this is corrected to complex(2, 3) printing (2+3j), the way Python really writes it.
   - Boolean: the notes show the class bool line twice before the NameError; it is shown once.
   - Input: the notes say input() "evaluates the expression"; this is old Python 2 behaviour, so it is left out. The notes also say Python has two input functions but name only input(); the second is cut off. A tip about float(input(...)) from the notes' own programs was added.
   - Tuple example: the code is cut off, so only the printed results are shown. Cuboid and simple interest programs: the code is cut off; the formulas (length x breadth x height, and the output for 5000, 2, 10) are taken from the printed results.
   - Comments: the single line example wording is cleaned to "Here we define the function of addition".
   - Website menus, adverts and links at the end of the PDF were ignored.
   - Solution code boxes: the code of Programs 1 and 3 is cut off in the notes, so it was rebuilt from the printed output and the program titles. Programs 2 and 4 and the structure program follow the notes.
*/
