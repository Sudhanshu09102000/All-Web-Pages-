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

/* Field: Class_9 · Subject: Artificial_Intelligence · Chapter: Introduction_to_Python · 6 concept pages (+ overview) · 15 questions */

/* ═══ SNIPPET 5 — put right after SNIPPET 4 ═══ */
/* ── CODE-BLOCK SNIPPET: shows Python programs in a dark, colour-coded box with a Copy button and an output box. Used by the "Try it yourself" pages. ── */
(function () {
  var KW = /^(and|as|break|class|continue|def|elif|else|for|from|if|import|in|is|not|or|pass|return|while|True|False|None)$/;
  var BI = /^(print|input|int|float|str|len|range|type|sum|max|min|round|sorted|list)$/;
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var span = function (col, txt, ex) { return '<span style="color:' + col + '!important;' + (ex || "") + '">' + esc(txt) + "</span>"; };
  function hl(code) {
    return code.replace(/(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-z_]\w*)|(\d+(?:\.\d+)?)|([\s\S])/gm, function (m, c, s, w, n, o) {
      if (c) return span("#94a3b8", c, "font-style:italic;");
      if (s) return span("#86efac", s);
      if (w) return KW.test(w) ? span("#c4b5fd", w, "font-weight:700;") : BI.test(w) ? span("#7dd3fc", w) : esc(w);
      if (n) return span("#fbbf24", n);
      return esc(o);
    });
  }
  var PRE = "margin:0!important;padding:12px 14px!important;overflow-x:auto;white-space:pre!important;tab-size:4;text-align:left!important;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;font-size:13px!important;line-height:1.6!important;border-radius:0!important;border:0!important;";
  window.PYS = window.PYS || {};
  window.PY = function (key) {
    var d = window.PYS[key];
    if (!d) return "";
    var code = d.c.replace(/^\n+|\s+$/g, "");
    var out = (d.o || "").replace(/^\n+|\s+$/g, "");
    var h = '<div class="pyc" translate="no" style="margin:12px 0;border-radius:14px;overflow:hidden;background:#0b1020!important;border:1px solid rgba(226,190,100,.42);box-shadow:0 14px 30px -14px rgba(2,6,23,.7)">';
    h += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#121a3c!important;border-bottom:1px solid rgba(148,163,184,.25)">';
    h += '<span style="color:#f6dc95!important;font:700 12px/1.3 Inter,system-ui,sans-serif;text-align:left">🐍 ' + esc(d.t) + "</span>";
    h += '<button type="button" data-pycopy="' + encodeURIComponent(code) + '" style="flex:none;cursor:pointer;border:1px solid rgba(148,163,184,.5);background:rgba(255,255,255,.08)!important;color:#e2e8f0!important;border-radius:8px;padding:4px 10px;font:600 11.5px Inter,system-ui,sans-serif">Copy code</button></div>';
    h += '<pre style="' + PRE + 'background:#0b1020!important;color:#e2e8f0!important"><code style="background:transparent!important;color:#e2e8f0!important;padding:0!important;font:inherit!important">' + hl(code) + "</code></pre>";
    if (out) {
      h += '<div style="padding:5px 12px;background:#0f2a1f!important;color:#86efac!important;font:700 10.5px/1.4 Inter,system-ui,sans-serif;letter-spacing:.08em;text-align:left;border-top:1px solid rgba(134,239,172,.3)">' + esc(d.l || "OUTPUT") + "</div>";
      h += '<pre style="' + PRE + 'background:#06130d!important;color:#bbf7d0!important"><code style="background:transparent!important;color:#bbf7d0!important;padding:0!important;font:inherit!important">' + esc(out) + "</code></pre>";
    }
    return h + "</div>";
  };
  window.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-pycopy]") : null;
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var text = decodeURIComponent(b.getAttribute("data-pycopy"));
    var done = function (ok) {
      b.textContent = ok ? "Copied ✓" : "Select and copy";
      setTimeout(function () { b.textContent = "Copy code"; }, 1600);
    };
    var fallback = function () {
      try {
        var t = document.createElement("textarea");
        t.value = text; t.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(t); t.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(t); done(ok);
      } catch (x) { done(false); }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      else fallback();
    } catch (x) { fallback(); }
  }, true);
})();

/* ── PROGRAMS used by the "Try it yourself" pages (each can be typed into IDLE and run with F5) ── */
window.PYS = Object.assign(window.PYS || {}, {
  p1: { t: "Program 1: Say hello", c: `
# Program 1: say hello
print("Hello, World!")
print("Welcome to Python class")
`, o: `
Hello, World!
Welcome to Python class
` },
  p2: { t: "Program 2: Talk to the user", l: "SAMPLE RUN (the user types Riya and 14)", c: `
# Program 2: ask the name and age
name = input("What is your name? ")
age = int(input("How old are you? "))
print("Hello", name)
print("Next year you will be", age + 1)
`, o: `
What is your name? Riya
How old are you? 14
Hello Riya
Next year you will be 15
` },
  p3: { t: "Program 3: Mini calculator", l: "SAMPLE RUN (the user types 8 and 2)", c: `
# Program 3: calculator for two numbers
a = float(input("First number: "))
b = float(input("Second number: "))
print("Sum        =", a + b)
print("Difference =", a - b)
print("Product    =", a * b)
print("Division   =", a / b)
`, o: `
First number: 8
Second number: 2
Sum        = 10.0
Difference = 6.0
Product    = 16.0
Division   = 4.0
` },
  p4: { t: "Program 4: Even or odd", l: "SAMPLE RUN (the user types 7)", c: `
# Program 4: decide with if and else
number = int(input("Enter a number: "))
if number % 2 == 0:
    print(number, "is even")
else:
    print(number, "is odd")
`, o: `
Enter a number: 7
7 is odd
` },
  p5: { t: "Program 5: Multiplication table", c: `
# Program 5: table of 5 using a loop
n = 5
for i in range(1, 11):
    print(n, "x", i, "=", n * i)
`, o: `
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
` },
  p6: { t: "Program 6: Star pyramid", c: `
# Program 6: a pattern with a string multiplied
for i in range(1, 6):
    print("*" * i)
`, o: `
*
**
***
****
*****
` },
  p7: { t: "Program 7: Countdown timer", c: `
# Program 7: wait one second between numbers
import time
for i in range(5, 0, -1):
    print(i)
    time.sleep(1)
print("Blast off!")
`, o: `
5
4
3
2
1
Blast off!
` },
  p8: { t: "Program 8: Guess the number game", l: "SAMPLE RUN (the secret number changes every time)", c: `
# Program 8: the computer thinks of a number
import random
secret = random.randint(1, 10)
guess = int(input("Guess a number from 1 to 10: "))
if guess == secret:
    print("Wow! You guessed it!")
else:
    print("Not this time. The number was", secret)
`, o: `
Guess a number from 1 to 10: 4
Not this time. The number was 7
` },
  p9: { t: "Trick 1: Play with a word", c: `
# Trick 1: slicing, upper case and length
word = "Python"
print(word[::-1])
print(word.upper())
print(len(word))
`, o: `
nohtyP
PYTHON
6
` },
  p10: { t: "Trick 2: Swap two values", c: `
# Trick 2: swap in one line, no third box needed
x = 5
y = 10
x, y = y, x
print("x =", x, "y =", y)
`, o: `
x = 10 y = 5
` },
  p11: { t: "Trick 3: Squares in one line", c: `
# Trick 3: a list made in a single line
squares = [n * n for n in range(1, 6)]
print(squares)
print(sum(squares))
`, o: `
[1, 4, 9, 16, 25]
55
` },
  p12: { t: "Trick 4: Palindrome checker", l: "SAMPLE RUN (the user types Madam)", c: `
# Trick 4: a word that reads the same both ways
text = input("Enter a word: ").lower()
if text == text[::-1]:
    print("Palindrome!")
else:
    print("Not a palindrome")
`, o: `
Enter a word: Madam
Palindrome!
` },
  p13: { t: "Trick 5: A tiny student record", c: `
# Trick 5: a dictionary stores key and value pairs
student = {"name": "Aman", "class": 9, "marks": 92}
print(student["name"], "scored", student["marks"])
student["marks"] = 95
print(student)
`, o: `
Aman scored 92
{'name': 'Aman', 'class': 9, 'marks': 95}
` }
});

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🐍", accent: "#3b82f6", pauseTimer: true,
    title: "Class Overview — Introduction to Python",
    thumb: {
      image: "images/Class_9/Artificial_Intelligence/Introduction_to_Python/thumbnail.png",
      banner: "COMPUTER KNOWLEDGE 2026",
      line1: "LEARN PYTHON",
      line2: "FROM ZERO",
      line3: "FULL CHAPTER",
      badge: "FULL CLASS",
      ribbon: "CONCEPTS • RULES • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Introduction to Python | Full Chapter for Beginners | Computer Knowledge",
      altTitles: ["Python Basics in One Class: Variables, Data Types, Input and Output", "Python Tokens, Keywords and Operators Made Easy"],
      description: "Python is the most popular language for Artificial Intelligence, and its basics are simple. In this class we learn what a program is, why Python is easy, how to run it, and how names, variables and data types work.\n\n📌 IN THIS CLASS\n✅ Program, Python and Python for Artificial Intelligence\n✅ Installing Python and the three modes\n✅ Tokens, identifiers, keywords and operators\n✅ Variables, data types, type conversion, input and output\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Program and Python\n\n👍 Like, share, subscribe.\n\n#Python #ComputerKnowledge #Coding",
      tags: ["python for beginners", "introduction to python", "python basics", "python class 9", "python tokens", "python keywords", "python identifiers", "python operators", "python variables", "python data types", "python list tuple dictionary", "type conversion in python", "input and output in python", "python comments", "idle python", "computer knowledge", "computer awareness", "programming basics", "python mcq", "python in hindi", "python full chapter", "learn python", "python for exams", "coding for beginners", "SSC CGL", "Introduction to Python class"],
      hashtags: ["Python", "ComputerKnowledge", "Coding"],
      thumbText: "PYTHON FROM ZERO",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🐍 New class is live: Introduction to Python. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Program and Python",
      playlist: "Computer Knowledge — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on Python, the most popular language for Artificial Intelligence</u>. We start from what a program is and slowly reach variables, data types, input and output.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>6</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>15</b><span>Questions</span></div>
        <div class="cp-stat"><b>~28 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Program and Python</b><br>What a program is, who made Python, and why it is easy to read and learn.</li>
        <li><b>Python for Artificial Intelligence and Its Uses</b><br>Why Python is the first choice for Artificial Intelligence, and where else it is used.</li>
        <li><b>Installing and Running Python</b><br>How to set up Python, and the three ways to run a program: command line, IDLE and script mode.</li>
        <li><b>Structure of a Program and Character Set</b><br>How a program is organised, the Input, Process, Output cycle, and which characters Python understands.</li>
        <li><b>Tokens, Identifiers, Keywords and Operators</b><br>The small building blocks of a program and the rules for naming things.</li>
        <li><b>Expressions, Variables and Data Types</b><br>How values are stored and the five standard data types.</li>
        <li><b>Type Conversion, Input, Output and Comments</b><br>How to change one data type into another, talk to the user, and leave notes in code.</li>
              <li><b>Try It Yourself: First Programs</b><br>Print, input and a mini calculator, ready to copy and run.</li>
        <li><b>Try It Yourself: Decisions and Loops</b><br>Even or odd, tables, star patterns, a countdown and a guessing game.</li>
        <li><b>Try It Yourself: Python Tricks</b><br>Reverse a word, swap values, lists, dictionaries and hidden surprises.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Computer knowledge questions often ask about the creator of Python, how it runs programs, the rules for names, and the difference between a list, a tuple and a dictionary.</div>
    `
  },
  2: {
    type: "concept", icon: "💻", accent: "#f59e0b", pauseTimer: true,
    title: "Program and Python",
    html: `
      <p class="cp-lead">A computer program is a <u>set of instructions written in a programming language</u> that a computer can understand and follow. Python is one such language.</p>
      <div class="cp-fig"><img src="images/Class_9/Artificial_Intelligence/Introduction_to_Python/1.png" alt="A simple flow: a person writes Program (code file) in a box, an arrow to Computer, an arro" data-caption="A program carries instructions to the computer, which then produces a result." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-grid c2"><div class="cp-card blue"><b>What is Python?</b><p>Python is a general purpose, interpreted, interactive, object oriented and high-level language. Guido van Rossum designed it and released it first in 1991.</p></div><div class="cp-card green"><b>Where did it come from?</b><p>Python borrowed ideas from two older languages: ABC, a teaching language meant to replace BASIC, and Modula-3, which supports interfaces, objects and generics.</p></div></div>
      <p class="cp-lead">Python is easy because it uses plain English keywords, where many languages use punctuation. It also uses indentation, that is, spaces at the start of a line, instead of curly brackets to mark a block of code.</p>
      <div class="cp-fig"><img src="images/Class_9/Artificial_Intelligence/Introduction_to_Python/2.png" alt="Guido van Rossum creator of Python portrait photo" data-caption="Guido van Rossum, the creator of the Python programming language." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Python is an interpreted language, which means the interpreter reads and runs the code line by line. It is not compiled into machine code before running, as C is.</div>
      <div class="cp-note exam">Python is dynamically typed and garbage collected. Dynamically typed means you do not declare the type of a variable. Garbage collected means unused memory is cleaned up automatically.</div>
      <div class="cp-mnemonic">Python = Plain, Yet powerful, Typed on the go, Handy, Open, Natural.</div>
    `
  },
  3: {
    questext: "Who designed the Python programming language?",
    options: ["Dennis Ritchie", "Guido van Rossum", "James Gosling", "Bjarne Stroustrup"],
    correct: "2",
    exptext: "✅ Guido van Rossum designed Python and released it in 1991. 📌 Think of Guido as the Python guide. ❌ Dennis Ritchie created C, James Gosling created Java and Bjarne Stroustrup created C plus plus."
  },
  4: {
    questext: "Which pair of older languages influenced the design of Python?",
    options: ["C and Pascal", "Lisp and Prolog", "ABC and Modula-3", "BASIC and Fortran"],
    correct: "3",
    exptext: "✅ Python is based on ABC and Modula-3. 📌 ABC comes first in the alphabet, just as it was the first idea behind Python. ❌ BASIC is tempting because ABC was meant to replace it, but BASIC itself was not the base."
  },
  5: {
    questext: "Consider the following statements about Python:\n1. Python uses curly brackets to mark blocks of code.\n2. Python is an interpreted language.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct, because Python runs code through an interpreter. 📌 Python means indentation, not brackets. ❌ Statement 1 is wrong because Python marks blocks with whitespace indentation."
  },
  6: {
    type: "concept", icon: "🤖", accent: "#ec4899", pauseTimer: true,
    title: "Python for Artificial Intelligence and Its Uses",
    html: `
      <p class="cp-lead">Many languages can build Artificial Intelligence, such as Lisp, Prolog, C plus plus, Java and Python, but <u>Python is the most popular</u> because it is simple and has strong community support.</p>
      <div class="cp-fig"><img src="images/Class_9/Artificial_Intelligence/Introduction_to_Python/3.png" alt="A hub-and-spoke picture: centre circle Python, five spokes labelled Easy to read, Object o" data-caption="The five main reasons why Python is the first choice for Artificial Intelligence." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Reason</th><th>What it means</th></tr></thead><tbody><tr><td>Easy and readable</td><td>The syntax is clear and close to natural language, so it is easy to learn and maintain</td></tr><tr><td>Object oriented and procedural</td><td>Functions give reuse of code, and classes and objects model real-world things</td></tr><tr><td>Portable</td><td>The same code runs on Windows, Mac and Linux without major changes</td></tr><tr><td>Free and open source</td><td>It is free to use and share, even in commercial projects, under an open-source license</td></tr><tr><td>Extensive standard library</td><td>Ready-made modules handle strings, networking and files, so less code is written from scratch</td></tr></tbody></table>
      <p class="cp-lead">Python is also a general purpose language, so it is not limited to Artificial Intelligence. It is easy to learn and can be used to write almost anything that can be described in code.</p>
      <div class="cp-grid c3"><div class="cp-card blue">Web and Internet development</div><div class="cp-card green">Desktop GUI applications</div><div class="cp-card amber">Software development</div><div class="cp-card violet">Business applications</div><div class="cp-card teal">Database access</div><div class="cp-card pink">Games and 3D graphics</div></div>
      <div class="cp-fig"><img src="images/Class_9/Artificial_Intelligence/Introduction_to_Python/4.png" alt="Python code on laptop screen programming photo" data-caption="A programmer writing Python code on a laptop screen." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Python supports both procedural and object oriented programming. Do not think it supports only one of the two.</div>
      <div class="cp-note exam">Python is free and open source, so it can be used and shared for any purpose, even commercial projects.</div>
    `
  },
  7: {
    questext: "Which feature of Python makes the same code run on Windows, Mac and Linux?",
    options: ["Portability", "Garbage collection", "Dynamic typing", "Indentation"],
    correct: "1",
    exptext: "✅ Portability means the code runs on different operating systems without major changes. 📌 Port means move: code moves easily. ❌ Dynamic typing is tempting, but it only means types need not be declared."
  },
  8: {
    questext: "Which of the following is NOT a reason why Python is popular for Artificial Intelligence?",
    options: ["Extensive standard library", "Free and open source", "Easy to read", "Only machine code output"],
    correct: "4",
    exptext: "✅ Python is not valued for machine code output, because it is interpreted. 📌 Easy, free, portable and rich in libraries are the real reasons. ❌ The other three are all genuine advantages of Python."
  },
  9: {
    questext: "In which year was Python first released?",
    options: ["1985", "1991", "1999", "2008"],
    correct: "2",
    exptext: "✅ Python was first released in 1991 by Guido van Rossum. 📌 Remember nineteen ninety-one as the start of Python. ❌ 1985 is tempting because it is close to the time ABC and similar languages were in use, but it is not the year."
  },
  10: {
    type: "concept", icon: "⬇️", accent: "#06b6d4", pauseTimer: true,
    title: "Installing and Running Python",
    html: `
      <p class="cp-lead">Python is cross-platform, so it runs on Windows, MacOS and Linux. <u>A Python interpreter must be installed</u> on the computer before any Python program can be written and run.</p>
      <div class="cp-fig"><img src="images/Class_9/Artificial_Intelligence/Introduction_to_Python/5.png" alt="Three step flow: Open python.org, Downloads tab, Download installer. Then Run installer, C" data-caption="The steps to download and install Python on a computer." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-grid c2"><div class="cp-card blue"><b>Downloading</b><p>Open the official website python.org, go to the Downloads tab and click the button for the latest Python 3 version. Save the installer file in a permanent folder.</p></div><div class="cp-card green"><b>Installing</b><p>Double click the installer, click Run, then choose Install Now. Allow the permission pop-up by clicking Yes. Finally click Close when the message says Setup was successful.</p></div></div>
      <p class="cp-lead">A Python program file is saved with the <b>.py</b> extension. The extension tells the operating system and the programmer that the file is a Python program.</p>
      <div class="cp-formula" translate="no"><small>Three modes</small>Command line  |  Interactive mode (IDLE)  |  Script mode</div>
      <div class="cp-fig"><img src="images/Class_9/Artificial_Intelligence/Introduction_to_Python/6.png" alt="Three side-by-side screens: Command line window with  prompt, IDLE shell window with  prom" data-caption="The three ways of running a Python program." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Mode</th><th>How it works</th></tr></thead><tbody><tr><td>Command line</td><td>Type Python in the command prompt; each statement runs the moment you press Enter</td></tr><tr><td>Interactive mode (IDLE)</td><td>A graphical window with the >>> sign; results appear after each Enter</td></tr><tr><td>Script mode</td><td>Write the whole program in a file, save it with .py and run it with Run Module or the F5 key; all output appears after the code is complete</td></tr></tbody></table>
      <div class="cp-note trap">IDLE stands for Integrated Development Environment. It gives a window where you can write and run code. In the shell, an extra space before a statement causes an indentation error.</div>
      <div class="cp-note tip">In script mode use File, then New File to write code, then Save As with a .py name, then press F5 to run.</div>
    `
  },
  11: {
    questext: "Which file extension is used to save a Python program?",
    options: [".pt", ".py", ".pyt", ".python"],
    correct: "2",
    exptext: "✅ Python files are saved with the .py extension. 📌 Py is short for Python. ❌ The .python extension looks right, but it is never used."
  },
  12: {
    questext: "Which key is pressed in IDLE to run a saved script?",
    options: ["F1", "F2", "F5", "F10"],
    correct: "3",
    exptext: "✅ F5 runs the module, the same as choosing Run, then Run Module. 📌 F5 is the run key. ❌ F1 is only the help key."
  },
  13: {
    questext: "Consider the following statements about Python modes:\n1. In script mode the output of every line is shown immediately.\n2. In interactive mode the output appears after each statement is entered.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct, because interactive mode shows results at once. 📌 Script mode means run the whole file. ❌ Statement 1 is wrong because script mode shows output after the complete code runs."
  },
  14: {
    questext: "What does IDLE stand for?",
    options: ["Integrated Development Environment", "Interactive Design and Learning Editor", "Internal Debugging Language Engine", "Integrated Digital Learning Environment"],
    correct: "1",
    exptext: "✅ IDLE stands for Integrated Development Environment. 📌 It is the place where you develop code. ❌ Interactive Design and Learning Editor sounds friendly, but it is not correct."
  },
  15: {
    type: "concept", icon: "🚀", accent: "#22c55e", pauseTimer: true,
    title: "Try It Yourself: Your First Programs",
    html: `
      <p class="cp-lead">The best way to learn Python is to <u>type the code and run it</u>. Open IDLE, choose File, then New File, type a program, save it with the <b>.py</b> extension and press <b>F5</b>. Every program below is ready to copy.</p>
      ${PY("p1")}
      <div class="cp-note tip">print() shows text on the screen. Text always goes inside quotation marks.</div>
      ${PY("p2")}
      <div class="cp-grid c2"><div class="cp-card blue"><b>input()</b><p>Stops the program and waits for the user to type. Whatever is typed comes back as text.</p></div><div class="cp-card green"><b>int()</b><p>Changes that text into a whole number, so we can add 1 to the age.</p></div></div>
      <div class="cp-note trap">input() always gives a string. If the user types 10 and 5 and we do not convert, "10" + "5" joins the text and gives 105, not 15.</div>
      ${PY("p3")}
      <div class="cp-note exam">float() is used when the number may have a decimal part. Division with / always gives a float answer, so 8 / 2 shows 4.0 and not 4.</div>
    `
  },
  16: {
    questext: "What is the output of the statement print(2 + 3 * 4)?",
    options: ["20", "14", "24", "9"],
    correct: "2",
    exptext: "✅ Multiplication is done before addition, so 3 * 4 = 12 and then 2 + 12 = 14. 📌 Python follows the same BODMAS order you use in maths. ❌ 20 is tempting because it comes from adding first, which Python does not do."
  },
  17: {
    questext: "A user types 25 when input() asks a question. What is the data type of the value that input() returns?",
    options: ["int", "float", "str", "bool"],
    correct: "3",
    exptext: "✅ input() always returns a string, even when the user types digits. 📌 Input means text, so convert it with int() or float() when a number is needed. ❌ int is tempting because 25 looks like a number, but it stays text until converted."
  },
  18: {
    type: "concept", icon: "🎮", accent: "#f97316", pauseTimer: true,
    title: "Try It Yourself: Fun Programs with Decisions and Loops",
    html: `
      <p class="cp-lead">Now let the computer <u>decide</u> and <u>repeat</u>. Notice how each block is pushed in by four spaces. That indentation is what tells Python which lines belong together.</p>
      ${PY("p4")}
      <div class="cp-formula" translate="no"><small>Remember</small>% gives the remainder  |  == checks equality  |  = stores a value</div>
      ${PY("p5")}
      <div class="cp-note tip">range(1, 11) starts at 1 and stops before 11, so the loop runs for 1 to 10. The end number is never included.</div>
      ${PY("p6")}
      <div class="cp-note exam">Multiplying a string by a number repeats it. "*" * 3 gives ***. This is a favourite output question.</div>
      ${PY("p7")}
      <p class="cp-lead">The last two programs use ready-made <b>modules</b>. The word <b>import</b> brings a module into the program, so we do not have to write that code ourselves. This is the standard library at work.</p>
      ${PY("p8")}
      <div class="cp-note trap">Indentation errors are the most common beginner mistake. If the lines after if, else or for are not indented, Python stops with an IndentationError.</div>
    `
  },
  19: {
    type: "concept", icon: "✨", accent: "#a855f7", pauseTimer: true,
    title: "Try It Yourself: Python Tricks that Look Like Magic",
    html: `
      <p class="cp-lead">Python can do in <u>one line</u> what other languages need many lines for. Try these and watch what happens.</p>
      ${PY("p9")}
      <div class="cp-note tip">[::-1] means walk through the text backwards, so Python becomes nohtyP.</div>
      ${PY("p10")}
      ${PY("p11")}
      <div class="cp-grid c2"><div class="cp-card pink"><b>List</b><p>Square brackets hold many values in order, like [1, 4, 9].</p></div><div class="cp-card teal"><b>Dictionary</b><p>Curly brackets hold key and value pairs, like "name": "Aman".</p></div></div>
      ${PY("p12")}
      ${PY("p13")}
      <div class="cp-divider">Two secret surprises</div>
      <div class="cp-grid c2"><div class="cp-card violet"><b>import this</b><p>Type it in IDLE and press Enter. Python prints its own rules of good programming, called the Zen of Python.</p></div><div class="cp-card amber"><b>import antigravity</b><p>Type it and Python opens a funny comic in your web browser. Programmers hide small jokes like this in their tools.</p></div></div>
      <div class="cp-mnemonic">Lists use [ ], tuples use ( ), dictionaries use { }.</div>
    `
  },
  20: {
    questext: "Read the code given below:\nx = 5\ny = 10\nx, y = y, x\nprint(x, y)\nWhat is the output?",
    options: ["5 10", "10 5", "10 10", "5 5"],
    correct: "2",
    exptext: "✅ The line x, y = y, x swaps the two values, so x becomes 10 and y becomes 5. 📌 Swap means the two boxes exchange their contents. ❌ 5 10 is tempting because it is the order before the swap."
  },
  21: {
    questext: "What is the output of print(\"Py\" * 3)?",
    options: ["Py3", "PyPyPy", "Py Py Py", "Error"],
    correct: "2",
    exptext: "✅ Multiplying a string by a number repeats it, so the output is PyPyPy. 📌 Star on a string means repeat. ❌ Error is tempting because we usually multiply numbers, but Python allows this for strings."
  },
  22: {
    questext: "What is the output of print(\"Python\"[::-1])?",
    options: ["Python", "nohtyP", "PYTHON", "Pytho"],
    correct: "2",
    exptext: "✅ The slice [::-1] reads the text from the end to the start, so Python becomes nohtyP. 📌 Minus one means go backwards one step at a time. ❌ PYTHON is tempting, but changing case needs the upper() method."
  }

};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/thumbnail.png": { t: "thumb", accent: "#3b82f6", objects: "a clean glowing Python logo style pair of blue and yellow snakes, a laptop showing code and a subtle circuit pattern" },
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/1.png": { t: "fig", about: "A simple flow: a person writes Program (code file) in a box, an arrow to Computer, an arrow to Output on a screen. Labels: Instructions, Computer, Result." },
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Guido van Rossum creator of Python portrait photo\". Download a clear, suitable photo and save it as images/Class_9/Artificial_Intelligence/Introduction_to_Python/2.png. The photo must show Guido van Rossum",
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/3.png": { t: "fig", about: "A hub-and-spoke picture: centre circle Python, five spokes labelled Easy to read, Object oriented and procedural, Portable, Free and open source, Large standard library." },
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Python code on laptop screen programming photo\". Download a clear, suitable photo and save it as images/Class_9/Artificial_Intelligence/Introduction_to_Python/4.png. A laptop showing Python code",
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/5.png": { t: "fig", about: "Three step flow: Open python.org, Downloads tab, Download installer. Then Run installer, Click Install Now, Setup successful." },
  "images/Class_9/Artificial_Intelligence/Introduction_to_Python/6.png": { t: "fig", about: "Three side-by-side screens: Command line window with >>> prompt, IDLE shell window with >>> prompt, IDLE script editor with Run Module menu. Labels under each: Command line, IDLE shell, Script mode." }
});

/* CHANGE LOG
   - Added three "Try It Yourself" concept pages (pages 15, 18, 19) with 13 ready-to-run Python programs, each with a Copy code button and its checked output, plus 5 output-based questions (16, 17, 20, 21, 22). The colour-coded code box comes from SNIPPET 5, placed before window.TEST_DATA.
   - Python was first released in 1991 by Guido van Rossum; the Python Software Foundation now looks after it. The older line saying it was developed by the foundation is stated in this corrected form.
   - The old Python 3.7.3 installer steps are replaced with the general current steps: download the latest Python 3 installer from python.org, run it, and tick the option to add Python to the path.
   - In Python 3, input() always returns text (a string). The older idea that it evaluates the typed expression belongs to Python 2.
   - Booleans are a separate data type in Python 3 (class bool) that behaves like the integers 1 and 0.
*/
