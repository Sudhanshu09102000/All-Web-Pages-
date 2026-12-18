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
/* ── CODE-BOX SNIPPET: every code example (class "cp-code") becomes a beautiful dark editor box with line numbers, Python colours and a "Copy code" button; outputs (class "cp-out") become a terminal box; small code words (class "cp-ic") become neat chips ── */
(function () {
  var CSS = [
    ".cp-code{position:relative;display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:10px 0;border-radius:14px;overflow:hidden;text-align:left;background:linear-gradient(165deg,#141b3d,#0a0f26 78%);border:1px solid rgba(226,190,100,.32);box-shadow:0 14px 30px -14px rgba(2,6,23,.7),0 0 26px -10px rgba(129,140,248,.45),inset 0 1px 0 rgba(255,255,255,.08);color:#e6ebff;font-size:13px;line-height:1.6;-webkit-text-size-adjust:100%}",
    ".cp-code *{box-sizing:border-box;margin:0;text-shadow:none;letter-spacing:0;text-transform:none}",
    ".cp-code::before{content:'';position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,#f6dc95,transparent);opacity:.85;pointer-events:none}",
    ".cpc-bar{display:flex;align-items:center;gap:8px;padding:7px 8px 7px 12px;background:rgba(255,255,255,.045);border-bottom:1px solid rgba(148,163,184,.18)}",
    ".cpc-dots{display:flex;gap:5px;flex:none}",
    ".cpc-dots i{display:block;width:9px;height:9px;border-radius:50%;background:#ff5f57}",
    ".cpc-dots i:nth-child(2){background:#febc2e}",
    ".cpc-dots i:nth-child(3){background:#28c840}",
    ".cpc-title{flex:1 1 auto;min-width:0;font:700 11.5px/1.3 Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#c9d3f0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".cpc-chip{flex:none;padding:2px 8px;border-radius:999px;font:800 9.5px/1.4 Inter,system-ui,sans-serif;letter-spacing:.08em!important;text-transform:uppercase!important;color:#f6dc95!important;background:rgba(246,220,149,.1);border:1px solid rgba(246,220,149,.35)}",
    ".cpc-btn{flex:none;display:inline-flex;align-items:center;gap:6px;cursor:pointer;padding:5px 11px;border-radius:999px;border:1px solid rgba(165,180,252,.45);color:#fff!important;font:700 11.5px/1 Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:linear-gradient(135deg,#6366f1,#a855f7 62%,#ec4899);box-shadow:0 6px 14px -6px rgba(168,85,247,.8),inset 0 1px 0 rgba(255,255,255,.3);transition:transform .15s,filter .15s,background .2s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}",
    ".cpc-btn:hover{filter:brightness(1.12);transform:translateY(-1px)}",
    ".cpc-btn:active{transform:scale(.96)}",
    ".cpc-btn svg{width:13px;height:13px;flex:none}",
    ".cpc-btn .ok{display:none}",
    ".cpc-btn.done{background:linear-gradient(135deg,#059669,#22c55e);border-color:rgba(134,239,172,.6);box-shadow:0 6px 14px -6px rgba(34,197,94,.8),inset 0 1px 0 rgba(255,255,255,.3)}",
    ".cpc-btn.done .cp{display:none}",
    ".cpc-btn.done .ok{display:block}",
    ".cpc-body{display:block;padding:10px 12px 11px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace!important}",
    ".cpc-l{display:flex;align-items:flex-start;min-width:0}",
    ".cpc-n{flex:none;width:2.4em;padding-right:10px;text-align:right;font-style:normal;color:#5b6a93;-webkit-user-select:none;user-select:none}",
    ".cpc-t{flex:1 1 auto;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;color:#e6ebff;font-family:inherit;tab-size:4}",
    ".cpc-k{color:#c4a7ff;font-weight:700}",
    ".cpc-s{color:#86efac}",
    ".cpc-d{color:#fbbf77}",
    ".cpc-f{color:#7dd3fc}",
    ".cpc-c{color:#7b88a8;font-style:italic}",
    ".cpc-o{color:#f9a8d4}",
    "td>.cp-code{margin:2px 0;font-size:12px}",
    "td>.cp-code .cpc-bar{padding:5px 6px 5px 10px}",
    "td>.cp-code .cpc-btn{padding:4px 9px;font-size:10.5px}",
    ".cp-out{position:relative;display:block;box-sizing:border-box;max-width:100%;min-width:0;margin:2px 0;padding:22px 12px 9px 14px;border-radius:12px;text-align:left;background:linear-gradient(165deg,#070b19,#0b1224);border:1px solid rgba(74,222,128,.28);border-left:4px solid #22c55e;box-shadow:inset 0 1px 0 rgba(255,255,255,.05);color:#b8f5c9!important;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;font-size:12.5px;line-height:1.6;white-space:normal;overflow-wrap:anywhere}",
    ".cp-out::before{content:'OUTPUT';position:absolute;top:6px;left:14px;font:800 9px/1 Inter,system-ui,sans-serif;letter-spacing:.14em;color:#4ade80;opacity:.85}",
    ".cp-ic{display:inline-block;padding:1px 7px;margin:0 1px;border-radius:7px;background:#1b2147;border:1px solid rgba(129,140,248,.38);color:#c7d2fe!important;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important;font-size:.92em;font-weight:600;white-space:nowrap;line-height:1.5}",
    "@media (max-width:560px){.cp-code{font-size:12px}.cpc-chip{display:none}}"
  ].join("");

  var KW = { "if":1, "elif":1, "else":1, "for":1, "while":1, "in":1, "and":1, "or":1, "not":1, "is":1, "def":1, "return":1, "break":1, "continue":1, "pass":1, "import":1, "from":1, "True":1, "False":1, "None":1 };
  var BI = { "print":1, "input":1, "int":1, "float":1, "str":1, "range":1, "len":1, "list":1, "bool":1 };

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function hl(line) {
    var re = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(==|!=|<=|>=|\+|-|\*|\/|%|=|<|>)|([\s\S])/g;
    var out = "", m;
    while ((m = re.exec(line))) {
      if (m[1]) out += '<span class="cpc-c">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="cpc-s">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="cpc-d">' + esc(m[3]) + "</span>";
      else if (m[4]) {
        var w = m[4];
        if (KW[w]) out += '<span class="cpc-k">' + w + "</span>";
        else if (BI[w] || line.charAt(re.lastIndex) === "(") out += '<span class="cpc-f">' + w + "</span>";
        else out += esc(w);
      }
      else if (m[5]) out += '<span class="cpc-o">' + esc(m[5]) + "</span>";
      else out += esc(m[6]);
    }
    return out;
  }

  function toText(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html.replace(/<br\s*\/?>/gi, "\n");
    var t = (tmp.textContent || "").replace(/\u00a0/g, " ").replace(/\r/g, "");
    var lines = t.split("\n");
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    while (lines.length && !lines[0].trim()) lines.shift();
    return lines;
  }

  function copyText(text, done) {
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (e) {}
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }

  var ICON_COPY = '<svg class="cp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  var ICON_OK = '<svg class="ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

  function build(el) {
    el.setAttribute("data-cpc", "1");
    el.setAttribute("translate", "no");
    var lines = toText(el.innerHTML);
    if (!lines.length) return;
    var label = el.getAttribute("data-label") || "Python";
    var title = el.getAttribute("data-title") || "";
    var body = "";
    for (var i = 0; i < lines.length; i++) {
      body += '<span class="cpc-l"><i class="cpc-n">' + (i + 1) + '</i><span class="cpc-t">' + (lines[i] ? hl(lines[i]) : " ") + "</span></span>";
    }
    el.innerHTML =
      '<div class="cpc-bar"><span class="cpc-dots"><i></i><i></i><i></i></span>' +
      '<span class="cpc-title">' + esc(title || label) + "</span>" +
      (title ? '<span class="cpc-chip">' + esc(label) + "</span>" : "") +
      '<button type="button" class="cpc-btn" aria-label="Copy code">' + ICON_COPY + ICON_OK + '<span class="cpc-lbl">Copy code</span></button></div>' +
      '<div class="cpc-body">' + body + "</div>";
    var btn = el.querySelector(".cpc-btn");
    var text = lines.join("\n");
    var timer = null;
    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      copyText(text, function () {
        btn.classList.add("done");
        btn.querySelector(".cpc-lbl").textContent = "Copied!";
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove("done");
          btn.querySelector(".cpc-lbl").textContent = "Copy code";
        }, 1800);
      });
    });
  }

  function addStyle() {
    if (document.getElementById("cpcode-style")) return;
    var st = document.createElement("style");
    st.id = "cpcode-style";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  var queued = false;
  function sweep() {
    queued = false;
    try {
      addStyle();
      document.querySelectorAll(".cp-code:not([data-cpc])").forEach(build);
    } catch (e) {}
  }
  function queue() {
    if (queued) return;
    queued = true;
    (window.requestAnimationFrame || setTimeout)(sweep);
  }
  try { new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  addStyle();
  sweep();
})();

/* Field: Extras · Subject: Artificial_Intelligence · Chapter: Python_Conditional_and_Looping_Statements · 13 concept pages (+ overview) · 41 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🚦", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — What We Will Learn Today",
    thumb: {
      image: "images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/thumbnail.png",
      banner: "CLASS 9 AI 2026",
      line1: "PYTHON",
      line2: "DECISIONS",
      line3: "AND LOOPS",
      badge: "FULL CLASS",
      ribbon: "IF • WHILE • FOR",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Python Conditional and Looping Statements | if-else, while, for | Class 9 AI",
      altTitles: ["if, if-else, elif, while and for Loops in Python Made Easy", "Python Decisions and Loops for Beginners | Class 9 AI Notes"],
      description: "Every useful program has to make decisions and repeat actions. In this full class we learn the if statement, if-else, if-elif-else, nested if, the range() function, and the while and for loops, with easy examples and practice questions after every topic.\n\n📌 IN THIS CLASS\n✅ Control structures and sequence statements\n✅ Selection statements: if, if-else, if-elif-else and nested if\n✅ The range() function\n✅ Loops: while loop and for loop, and how they differ\n✅ Eight practice programs with their outputs\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Control structures and sequence statements\n00:00 Selection statements\n00:00 The range() function\n00:00 while loop\n00:00 for loop and for vs while\n00:00 Practice programs\n\n👍 Like, share, subscribe.\n\n#Python #Class9AI #ArtificialIntelligence",
      tags: ["python conditional statements", "python looping statements", "class 9 ai python", "if else in python", "if elif else python", "nested if python", "while loop in python", "for loop in python", "range function in python", "difference between for and while loop", "control structure in python", "sequence statements", "selection statements", "iterative statements", "entry control loop", "python programs for class 9", "fibonacci series using while loop", "even odd program in python", "largest of three numbers python", "cbse class 9 ai", "ai class 9 chapter 8", "python for beginners", "coding for beginners", "artificial intelligence basics"],
      hashtags: ["Python", "Class9AI", "ArtificialIntelligence"],
      thumbText: "PYTHON IF AND LOOPS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🚦 New class is live: Python Conditional and Looping Statements for Class 9 AI. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Control structures and sequence statements\n00:00 Selection statements\n00:00 The range() function\n00:00 while loop\n00:00 for loop and for vs while\n00:00 Practice programs",
      playlist: "Class 9 AI — Python Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how a Python program makes decisions and repeats actions</u>. These two skills, conditional statements and looping statements, are the base of almost every useful program, so we will learn them slowly and clearly.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>13</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>41</b><span>Questions</span></div>
        <div class="cp-stat"><b>~67 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Control Structures and Sequence Statements</b><br>What a control structure is, and how a program runs line after line.</li>
        <li><b>Selection Statements</b><br>The if statement, if-else, if-elif-else and nested if, each with a small example.</li>
        <li><b>The range() Function</b><br>How Python makes a sequence of numbers for loops.</li>
        <li><b>Loops: while and for</b><br>Entry control loops, a step-by-step trace, and the difference between for and while.</li>
        <li><b>Practice Programs</b><br>Eight small programs with their outputs, from a number check to the Fibonacci series.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short explanation in plain words.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> if-else, while and for are asked again and again in school tests, and every bigger AI program is built on them. Learn the syntax and the output of the small programs well.</div>
    `
  },
  2: {
    type: "concept", icon: "🚦", accent: "#22c55e", pauseTimer: true,
    title: "Control Structures — Deciding and Repeating",
    html: `
      <p class="cp-lead">A program must be able to decide and to repeat. <u>A control structure is a programming language construct that affects the flow of the execution of a program.</u></p>
      <p class="cp-lead">There are two fundamental building blocks. Conditional statements decide the direction (control flow) of the program. They check a condition, which is often true or false, and run different blocks of code depending on the result. Looping statements are all about repetition. They run a block of code many times, often going through a sequence of data such as a list or a string.</p>
      <table><thead><tr><th>Control structure</th><th>Its job</th><th>Statements</th></tr></thead><tbody><tr><td>Sequence</td><td>Run the instructions in the order they are written</td><td>Straight line statements</td></tr><tr><td>Selection</td><td>Choose a path using a condition</td><td>if, if-else, if-elif-else, nested if</td></tr><tr><td>Iteration</td><td>Repeat a block of code</td><td>while loop, for loop</td></tr></tbody></table>
      <div class="cp-note trap">Conditional statements choose a direction. Looping statements repeat. Do not swap the two jobs.</div>
      <div class="cp-note exam">Three kinds of control structure: sequence, selection and iteration (looping).</div>
      <div class="cp-mnemonic">Sequence = straight, Selection = choose, Iteration = repeat.</div>
    `
  },
  3: {
    questext: "A programming language construct which affects the flow of the execution of a program is called a:",
    options: ["Variable", "Control structure", "Data type", "Comment"],
    correct: "2",
    exptext: "✅ This is the meaning of a control structure. 📌 Control structure = controls the flow. ❌ Data type is wrong because a data type only tells the kind of data, and it does not change the flow."
  },
  4: {
    questext: "Which type of statement is all about repetition, running a block of code many times?",
    options: ["Conditional statements", "Sequence statements", "Comment statements", "Looping statements"],
    correct: "4",
    exptext: "✅ Looping statements repeat a block of code many times, often going through a list or a string. 📌 Loop = repeat. ❌ Conditional statements is wrong because they choose a direction using a condition and do not repeat."
  },
  5: {
    questext: "Conditional statements in Python decide the:",
    options: ["Direction (control flow) of program execution", "Colour of the output", "Name of the variables", "Size of the program file"],
    correct: "1",
    exptext: "✅ Conditional statements decide the direction, which is the control flow, of the program. They run different blocks depending on a true or false condition. 📌 Conditional = choose the direction. ❌ Name of the variables is wrong because the names are given by the programmer."
  },
  6: {
    type: "concept", icon: "📏", accent: "#f59e0b", pauseTimer: true,
    title: "Sequence Statements",
    html: `
      <p class="cp-lead">Sequence statements are the simplest kind. <u>They are instructions that are executed in the same order in which they are written in the program.</u></p>
      <p class="cp-lead">When a program is run, the CPU begins execution, executes some number of statements and then stops at the end. The sequence of statements that the CPU executes is called the program's path. A straight line program has sequential flow, which means it takes the same path every time it is run.</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/1.png" alt="Four statements joined by arrows from top to bottom" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-code" data-label="Python" data-title="Example: a program which adds two integers">print("A program which adds two integers\\n")<br>x = int(input("Enter first integer:"))<br>y = int(input("Enter second integer:"))<br>sum = x + y<br>print("Sum is : ", sum)</div>
      <p class="cp-lead">If the user types 5 and 11, the output is: Enter first integer : 5, Enter second integer: 11, and then Sum is: 16.</p>
      <div class="cp-note trap">A straight line program never skips or repeats a line. Every run follows the same path.</div>
      <div class="cp-note exam">Program's path = the sequence of statements the CPU executes. Straight line program = the same path every time.</div>
    `
  },
  7: {
    questext: "The sequence of statements that the CPU executes is called the program's:",
    options: ["Loop", "Output", "Syntax", "Path"],
    correct: "4",
    exptext: "✅ The sequence of statements that the CPU executes is called the program's path. 📌 Path = the order the CPU follows. ❌ Output is wrong because the output is what the program shows, not the order of execution."
  },
  8: {
    questext: "Straight line programs have sequential flow. This means that they:",
    options: ["Take the same path every time they are run", "Take a different path every time", "Repeat each statement twice", "Skip the first statement"],
    correct: "1",
    exptext: "✅ Sequential flow means the same path every time the program is run. 📌 Straight line = same path. ❌ Take a different path every time is wrong because a different path needs a condition, which is a selection statement."
  },
  9: {
    questext: "In the program that adds two integers, the user enters 5 and 11. What is printed after Sum is :?",
    options: ["511", "6", "55", "16"],
    correct: "4",
    exptext: "✅ int() makes both inputs numbers, so 5 + 11 = 16. 📌 sum = x + y. ❌ 511 is wrong because the inputs are changed to integers with int(), so they are added, not joined."
  },
  10: {
    type: "concept", icon: "🔀", accent: "#ef4444", pauseTimer: true,
    title: "Selection Statements and the if Statement",
    html: `
      <p class="cp-lead">Selection statements let a program choose. <u>They run a statement, or a set of statements, only depending on a given condition.</u></p>
      <p class="cp-lead">They are also called conditional statements or decision statements. A selection statement is a control statement that allows choosing between two or more execution paths in a program. It alters the sequential flow of instructions.</p>
      <table><thead><tr><th>Selection statement</th><th>Use</th></tr></thead><tbody><tr><td>if</td><td>One condition, one action</td></tr><tr><td>if-else</td><td>One condition, two paths</td></tr><tr><td>if-elif-else</td><td>Several conditions tested one by one</td></tr><tr><td>Nested if</td><td>An if placed inside another if or else</td></tr></tbody></table>
      <div class="cp-divider">1. The if statement</div>
      <p class="cp-lead">The if statement is the simplest and most common selection structure. It branches depending on the value or state of variables. If the condition is true, the action is carried out. Otherwise, the action is ignored.</p>
      <table><thead><tr><th>Syntax and example</th><th>Result</th></tr></thead><tbody><tr><td><div class="cp-code" data-label="Syntax">if (conditional expression):<br>&nbsp;&nbsp;&nbsp;&nbsp;statement(s)</div></td><td>The statements run only when the condition is true</td></tr><tr><td><div class="cp-code" data-label="Python">x = 1<br>y = 3<br>x = x + y<br>if (x &gt; y):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("x is greater")</div></td><td>x becomes 4 before the comparison, so 4 &gt; 3 is True. Output: x is greater</td></tr></tbody></table>
      <div class="cp-note trap">The condition is checked after x = x + y. So x is 4 at that time, and not 1.</div>
      <div class="cp-note exam">An if statement runs its statements only when the condition is true. If the condition is false, they are ignored.</div>
    `
  },
  11: {
    questext: "Selection statements are also called:",
    options: ["Loop statements and sequence statements", "Conditional statements or decision statements", "Output statements", "Comment statements"],
    correct: "2",
    exptext: "✅ Selection statements are also called conditional statements or decision statements. 📌 Selection = conditional = decision. ❌ Loop statements and sequence statements is wrong because those are different kinds of control structure."
  },
  12: {
    questext: "x = 1, y = 3, then x = x + y. What does if (x > y): print('x is greater') output?",
    options: ["Nothing is printed", "x is greater", "x is not greater", "An error"],
    correct: "2",
    exptext: "✅ x becomes 4, and 4 > 3 is True, so x is greater is printed. 📌 Check the condition after the update. ❌ Nothing is printed is wrong because that would happen only if the condition were False."
  },
  13: {
    questext: "What happens in a simple if statement when the condition evaluates to False?",
    options: ["The action under the if is carried out anyway", "The program stops with an error", "The action under the if is ignored", "The condition is changed to True"],
    correct: "3",
    exptext: "✅ If the condition is true, the action is carried out. Otherwise, the action is ignored. 📌 False = skip. ❌ The program stops with an error is wrong because a False condition is not an error."
  },
  14: {
    type: "concept", icon: "🔁", accent: "#8b5cf6", pauseTimer: true,
    title: "The if-else Statement",
    html: `
      <p class="cp-lead">The if-else statement also tests a condition. <u>If the condition is True, the block after if runs. Otherwise, the block after else runs.</u></p>
      <p class="cp-lead">In an if-else statement, either the if block or the else block executes, never both.</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/2.png" alt="Flowchart of if-else with a True path and a False path" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Syntax and example</th><th>Result</th></tr></thead><tbody><tr><td><div class="cp-code" data-label="Syntax">if (conditional statement):<br>&nbsp;&nbsp;&nbsp;&nbsp;statement(s)<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;statement(s)</div></td><td>One of the two blocks runs</td></tr><tr><td><div class="cp-code" data-label="Python">x = 0<br>y = 3<br>x = x + y<br>if (x &gt; y):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("x is greater")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("we are in else part because x is not greater")</div></td><td>x becomes 3, which is the same as y. The if condition is False, so the output is: we are in else part because x is not greater</td></tr></tbody></table>
      <p class="cp-lead">Indentation shows which lines belong to the if. For example, in if (a==b): c=a, only the indented line c=a is part of the if. The statements that follow on later lines are not part of it. They run whether the condition a==b is True or False.</p>
      <div class="cp-note trap">The else part is chosen when x is the same as y, too. The condition x &gt; y is False when the two are equal.</div>
      <div class="cp-note exam">if-else runs either the if block or the else block, never both. Lines that are not indented are not part of the if.</div>
    `
  },
  15: {
    questext: "In an if-else statement:",
    options: ["Both the if block and the else block always run", "Either the if block or the else block runs, never both", "Only the else block ever runs", "The else block runs first, then the if block"],
    correct: "2",
    exptext: "✅ In an if-else statement, either the if block or the else block executes, never both. 📌 Either one, never both. ❌ Both blocks always run is wrong because the condition chooses only one block."
  },
  16: {
    questext: "x = 0, y = 3, then x = x + y. Which message does the if-else program print for if (x > y)?",
    options: ["x is greater", "we are in else part because x is not greater", "Both messages", "No message"],
    correct: "2",
    exptext: "✅ x becomes 3, the same as y, so x > y is False and the else block runs. 📌 Equal is not greater. ❌ x is greater is wrong because x is not greater than y; it is equal to y."
  },
  17: {
    questext: "In the code if (a==b): followed by the indented line c=a, what is true of statements written on the following lines without indentation?",
    options: ["They run only when a==b is True", "They run only when a==b is False", "They run whether a==b is True or False", "They are ignored by Python"],
    correct: "3",
    exptext: "✅ Statements that are not indented are not part of the if, so they run whether the condition is True or False. 📌 Indentation decides what belongs to the if. ❌ They run only when a==b is True is wrong because only the indented lines belong to the if."
  },
  18: {
    type: "concept", icon: "🪜", accent: "#14b8a6", pauseTimer: true,
    title: "The if-elif-else Statement",
    html: `
      <p class="cp-lead">Sometimes we need different actions for different conditions. <u>The if-elif-else statement tests several conditions one by one, from the top towards the bottom.</u></p>
      <p class="cp-lead">First, the first condition is evaluated. If it is true, its statements are processed. Otherwise, the next condition is evaluated, and this goes on several times. As soon as a true condition is found, the statements linked to it are executed.</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/3.png" alt="Ladder of conditions tested from top to bottom with an else at the end" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-code" data-label="Syntax" data-title="Syntax">if (condition 1):<br>&nbsp;&nbsp;&nbsp;&nbsp;statement 1<br>elif (condition 2):<br>&nbsp;&nbsp;&nbsp;&nbsp;statement 2<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;statement 3</div>
      <table><thead><tr><th>Example code</th><th>Output for a value of x</th></tr></thead><tbody><tr><td><div class="cp-code" data-label="Python">if ((x%5==0) and (x%8==0)):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Divisible by both 5 and 8")<br>elif (x%8==0):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Divisible by 8")<br>elif (x%5==0):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Divisible by 5")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Divisible by none")</div></td><td>x = 40: Divisible by both 5 and 8<br>x = 16: Divisible by 8<br>x = 15: Divisible by 5<br>x = 7: Divisible by none</td></tr></tbody></table>
      <div class="cp-note trap">The order of the conditions matters. The test for both 5 and 8 comes first, so that 40 is not caught by a later, smaller test.</div>
      <div class="cp-note exam">Conditions are tested from the top downwards. The first true condition runs its statements. else is for the case when nothing is true.</div>
      <div class="cp-mnemonic">Top to bottom, first true wins.</div>
    `
  },
  19: {
    questext: "In an if-elif-else statement, in which order are the conditions tested?",
    options: ["From the bottom upwards", "In a random order", "From the top towards the downside", "All at the same time"],
    correct: "3",
    exptext: "✅ The expressions are tested from the top towards the downside. As soon as a true condition is found, its statements are executed. 📌 Top to bottom, first true wins. ❌ From the bottom upwards is wrong because Python starts with the first condition."
  },
  20: {
    questext: "In the divisibility program, what is printed when x = 15?",
    options: ["Divisible by both 5 and 8", "Divisible by 8", "Divisible by 5", "Divisible by none"],
    correct: "3",
    exptext: "✅ 15 % 5 is 0, but 15 % 8 is 7. So only the test for 5 is true. 📌 Check each remainder. ❌ Divisible by both 5 and 8 is wrong because 15 is not divisible by 8."
  },
  21: {
    questext: "In the divisibility program, what is printed when x = 16?",
    options: ["Divisible by none", "Divisible by 5", "Divisible by both 5 and 8", "Divisible by 8"],
    correct: "4",
    exptext: "✅ 16 % 5 is 1, so the first and third tests fail. 16 % 8 is 0, so the elif for 8 is true. 📌 A remainder of 0 means divisible. ❌ Divisible by none is wrong because 16 is divisible by 8."
  },
  22: {
    type: "concept", icon: "🪆", accent: "#ec4899", pauseTimer: true,
    title: "Nested if Statements",
    html: `
      <p class="cp-lead">Nested means one thing placed inside another. <u>In a nested if, if statements or if-else statements are placed inside the statement block of an if or an else.</u></p>
      <table><thead><tr><th>Form</th><th>Where the inner if is placed</th></tr></thead><tbody><tr><td>(i)</td><td>Nested inside both the if part and the else part</td></tr><tr><td>(ii)</td><td>Nested inside the if part</td></tr><tr><td>(iii)</td><td>Nested inside the else part</td></tr><tr><td>(iv)</td><td>One if inside another if statement</td></tr></tbody></table>
      <table><thead><tr><th>Example: find the largest of a, b and c</th><th>Meaning</th></tr></thead><tbody><tr><td><div class="cp-code" data-label="Python">if (a &gt; b):<br>&nbsp;&nbsp;&nbsp;&nbsp;if (a &gt; c):<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;result a<br>&nbsp;&nbsp;&nbsp;&nbsp;else:<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;result c<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;if (b &gt; c):<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;result b<br>&nbsp;&nbsp;&nbsp;&nbsp;else:<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;result c</div></td><td>If a is bigger than b, then a competes with c. Otherwise, b competes with c. The winner is the result</td></tr></tbody></table>
      <div class="cp-note trap">The nested if can take four forms. All four have an if placed inside another if or else block.</div>
      <div class="cp-note exam">Nested if = if or if-else placed inside the block of an if or an else. It has four forms.</div>
      <div class="cp-mnemonic">Nested = a nest inside a nest, an if inside an if.</div>
    `
  },
  23: {
    questext: "What is a nested if statement?",
    options: ["An if statement written without any condition", "An if or if-else placed in the statement block of an if or else", "An if statement that repeats forever", "An if statement written as a comment"],
    correct: "2",
    exptext: "✅ Nested means if statements or if-else statements are placed in the statement block of an if statement or an else statement. 📌 Nested = inside. ❌ An if statement that repeats forever is wrong because repeating is the job of a loop."
  },
  24: {
    questext: "In the nested if program for the largest number, a = 5, b = 9 and c = 7. Which result is given?",
    options: ["result a", "result b", "result c", "No result"],
    correct: "2",
    exptext: "✅ a > b is False, so the else part runs. There b > c is True (9 > 7), so the result is b. 📌 Outer condition first, then inner. ❌ result a is wrong because a is smaller than b."
  },
  25: {
    questext: "Which of the following is NOT one of the four forms of the nested if?",
    options: ["If nested inside both the if part and the else part", "If nested inside the if part", "If nested inside a print statement", "If nested inside the else part"],
    correct: "3",
    exptext: "✅ An if is nested inside an if or else block, not inside a print statement. The four forms are inside both parts, inside the if part, inside the else part, and one if inside another if. 📌 Nested if lives in if or else blocks. ❌ If nested inside the else part is wrong because it is form (iii)."
  },
  26: {
    type: "concept", icon: "🔢", accent: "#3b82f6", pauseTimer: true,
    title: "The range( ) Function",
    html: `
      <p class="cp-lead">The range( ) function is used to generate a sequence of numbers over time. <u>At its simplest, it accepts an integer and returns a range object, which is a type of iterable.</u></p>
      <p class="cp-lead">The range( ) function can be used with one parameter or with up to three parameters.</p>
      <table><thead><tr><th>Form</th><th>Part</th><th>Meaning</th></tr></thead><tbody><tr><td>range(stop)</td><td>stop</td><td>The number of integers to generate, starting from zero</td></tr><tr><td rowspan="3">range([start,] stop [,step])</td><td>start</td><td>The starting number of the sequence</td></tr><tr><td>stop</td><td>Generate numbers up to, but not including, this number</td></tr><tr><td>step</td><td>The difference between each number in the sequence</td></tr></tbody></table>
      <table><thead><tr><th>Call</th><th>Numbers made</th></tr></thead><tbody><tr><td>range(5)</td><td>0, 1, 2, 3, 4</td></tr><tr><td>range(1, 5)</td><td>1, 2, 3, 4</td></tr><tr><td>range(2, 10, 2)</td><td>2, 4, 6, 8</td></tr></tbody></table>
      <div class="cp-note trap">The stop number is never included. range(1, 5) stops at 4, and does not reach 5.</div>
      <div class="cp-note exam">range(stop) starts from zero. In range(start, stop, step), stop is not included and step is the gap between numbers.</div>
      <div class="cp-mnemonic">Start is in, stop is out.</div>
    `
  },
  27: {
    questext: "Which numbers are generated by range(5)?",
    options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "1, 2, 3, 4"],
    correct: "2",
    exptext: "✅ range(stop) generates that many integers starting from zero, so range(5) gives 0, 1, 2, 3, 4. 📌 Start is in, stop is out. ❌ 0, 1, 2, 3, 4, 5 is wrong because the stop number 5 is not included."
  },
  28: {
    questext: "In range(start, stop, step), the step stands for:",
    options: ["The starting number of the sequence", "The number up to which numbers are made, not included", "The difference between each number in the sequence", "The total count of loops in the program"],
    correct: "3",
    exptext: "✅ The step is the difference between each number in the sequence. 📌 Step = gap. ❌ The starting number of the sequence is wrong because that is start."
  },
  29: {
    questext: "Which numbers are generated by range(2, 10, 2)?",
    options: ["2, 4, 6, 8, 10", "2, 3, 4, 5, 6, 7, 8, 9", "4, 6, 8, 10", "2, 4, 6, 8"],
    correct: "4",
    exptext: "✅ The sequence starts at 2, goes up by 2 each time, and stops before 10: 2, 4, 6, 8. 📌 Stop is never included. ❌ 2, 4, 6, 8, 10 is wrong because 10 is the stop number and is left out."
  },
  30: {
    type: "concept", icon: "🔄", accent: "#f97316", pauseTimer: true,
    title: "Loops and the while Loop",
    html: `
      <p class="cp-lead">Iterative statements, also called loops, give a program a cyclic flow of logic. <u>Each statement under the scope of a loop runs as many times as the loop continues.</u></p>
      <p class="cp-lead">A looping statement repeats tasks according to a condition called the loop-condition. The loop-condition evaluates to either True or False, and the loop continues as long as it is True. Python has two basic kinds of loop: the while loop and the for loop.</p>
      <div class="cp-divider">1. The while loop</div>
      <p class="cp-lead">A while loop tests its ending condition before running the statements in the loop body, even the first time. So if the condition is not met when the loop begins, the statements inside will never be carried out.</p>
      <div class="cp-fig"><img src="images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/4.png" alt="Flowchart of a while loop with a test condition and a body that loops back" style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Syntax</th><th>Rule</th></tr></thead><tbody><tr><td><div class="cp-code" data-label="Syntax">while (loop-condition):<br>&nbsp;&nbsp;&nbsp;&nbsp;statement(s)</div></td><td>The loop goes on while the condition is true. If it is false the first time, the loop does not run even once</td></tr></tbody></table>
      <p class="cp-lead">The condition is checked at the start, before entering the loop. This is called entry control checking. If the condition fails, entry into the loop is not allowed. So a while loop is often called an Entry Control Loop.</p>
      <div class="cp-note trap">A while loop can run zero times. If the loop-condition is False at the start, the body is skipped completely.</div>
      <div class="cp-note exam">while = entry control loop. The condition is tested before the body, even the first time.</div>
      <div class="cp-mnemonic">While the door is open, keep walking in.</div>
    `
  },
  31: {
    questext: "The loop-condition of a looping statement evaluates to:",
    options: ["A string or a list", "Only a number greater than 10", "Either True or False", "A comment"],
    correct: "3",
    exptext: "✅ The loop-condition evaluates to either True or False, and the loop continues till it is True. 📌 Loop condition = True or False. ❌ A string or a list is wrong because the loop needs a True or False answer to decide whether to continue."
  },
  32: {
    questext: "If the loop-condition of a while loop is False the very first time it is checked, the loop body will run:",
    options: ["Once", "Zero times", "Twice", "Forever"],
    correct: "2",
    exptext: "✅ A while loop tests its condition before running the body. If it is false the first time, the loop does not execute even once. 📌 Test first, run later. ❌ Once is wrong because the body does not run at all."
  },
  33: {
    questext: "Why is a while loop called an Entry Control Loop?",
    options: ["Because it can only be used to enter a number", "Because its condition is checked before entering the scope of the loop", "Because it always runs exactly once", "Because it has no condition"],
    correct: "2",
    exptext: "✅ The looping condition is evaluated at the beginning, prior to entering the scope of the loop. If it fails, entry is not allowed. 📌 Entry control = check at the door. ❌ Because it always runs exactly once is wrong because a while loop can run many times or not at all."
  },
  34: {
    type: "concept", icon: "🧮", accent: "#84cc16", pauseTimer: true,
    title: "while Loop — A Step-by-Step Trace",
    html: `
      <p class="cp-lead">Let us follow a while loop that adds numbers. <u>The loop runs while x is greater than 0, and it stops as soon as x becomes 0.</u></p>
      <p class="cp-lead">Inside the loop, the value of x is added to a variable sum and then x is decremented by 1, which means it goes down by one. Let the user input 4 for x.</p>
      <table><thead><tr><th>Step</th><th>Condition</th><th>Sum</th><th>x</th></tr></thead><tbody><tr><td>Initial</td><td>—</td><td>0</td><td>4 (input from user)</td></tr><tr><td>1st iteration</td><td>4 &gt; 0 (True)</td><td>0 + 4 = 4</td><td>3</td></tr><tr><td>2nd iteration</td><td>3 &gt; 0 (True)</td><td>4 + 3 = 7</td><td>2</td></tr><tr><td>3rd iteration</td><td>2 &gt; 0 (True)</td><td>7 + 2 = 9</td><td>1</td></tr><tr><td>4th iteration</td><td>1 &gt; 0 (True)</td><td>9 + 1 = 10</td><td>0</td></tr><tr><td>5th iteration</td><td>0 &gt; 0 (False)</td><td>The loop stops</td><td>0</td></tr></tbody></table>
      <p class="cp-lead">The final sum is 10. The loop runs four times, and the condition is checked a fifth time, when it fails.</p>
      <div class="cp-divider">Illegal expressions</div>
      <p class="cp-lead">A while loop can take an expression, and not only a comparison. When the value of the expression is 0, the condition fails and the loop exits. But these three are illegal as while conditions: while (x = x+1), while (n--) and while (count += i).</p>
      <div class="cp-note trap">The condition is checked one more time when it fails. So four iterations need five checks.</div>
      <div class="cp-note exam">For input 4, the sum is 4, 7, 9 and then 10, and the loop ends when x becomes 0. Illegal: while (x = x+1), while (n--), while (count += i).</div>
    `
  },
  35: {
    questext: "In the while loop trace for the input 4, what is the value of sum after the 3rd iteration?",
    options: ["7", "9", "10", "6"],
    correct: "2",
    exptext: "✅ After the 2nd iteration sum is 7. In the 3rd iteration x is 2, so sum becomes 7 + 2 = 9. 📌 Sum = 4, 7, 9, 10. ❌ 7 is wrong because that is the sum after the 2nd iteration."
  },
  36: {
    questext: "In the same trace, why does the loop stop at the 5th check?",
    options: ["Because sum has reached 10", "Because the loop only allows four checks", "Because x is now 0, and 0 > 0 is False", "Because the user typed 5"],
    correct: "3",
    exptext: "✅ After the 4th iteration x becomes 0. The condition 0 > 0 is False, so the loop terminates. 📌 The loop runs while x is greater than 0. ❌ Because sum has reached 10 is wrong because the condition looks at x, not at sum."
  },
  37: {
    questext: "Which one of the following is an illegal expression for a while condition?",
    options: ["while (x > 0)", "while (n--)", "while (x != 0)", "while (count > 5)"],
    correct: "2",
    exptext: "✅ while (n--) is listed as illegal, together with while (x = x+1) and while (count += i). 📌 Illegal: x = x+1, n--, count += i. ❌ while (x > 0) is wrong because it is a normal, legal condition."
  },
  38: {
    type: "concept", icon: "🔁", accent: "#06b6d4", pauseTimer: true,
    title: "The for Loop",
    html: `
      <p class="cp-lead">The for statement holds one or more statements that form the body of the loop. <u>The statements in the body repeat continuously a certain number of times.</u></p>
      <p class="cp-lead">The for loop is also an entry control loop, because its condition is checked before entering the scope of the loop. It is often used with the range( ) function.</p>
      <table><thead><tr><th>Example code</th><th>Output</th></tr></thead><tbody><tr><td><div class="cp-code" data-label="Python">for i in range(1, 5):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("A")<br>&nbsp;&nbsp;&nbsp;&nbsp;print("B")</div></td><td><div class="cp-out">A<br>B<br>A<br>B<br>A<br>B<br>A<br>B</div></td></tr></tbody></table>
      <p class="cp-lead">range(1, 5) makes the numbers 1, 2, 3 and 4. So the body runs four times, and each time it prints A and then B. That is eight lines of output.</p>
      <div class="cp-note trap">range(1, 5) gives four numbers, not five. The body runs four times.</div>
      <div class="cp-note exam">for loop = repeats its body a certain number of times, and it is an entry control loop, just like while.</div>
      <div class="cp-mnemonic">for + range = a known number of rounds.</div>
    `
  },
  39: {
    questext: "How many times is A printed by: for i in range(1, 5): print('A') print('B') ?",
    options: ["5 times", "1 time", "8 times", "4 times"],
    correct: "4",
    exptext: "✅ range(1, 5) makes 1, 2, 3, 4, so the body runs four times and A is printed four times. 📌 Stop is not included. ❌ 5 times is wrong because 5 is the stop number and it is left out."
  },
  40: {
    questext: "For the same for loop, how many lines of output are shown in total?",
    options: ["8", "4", "10", "5"],
    correct: "1",
    exptext: "✅ The body runs four times and prints two lines (A and B) each time, so there are 8 lines. 📌 4 rounds × 2 lines = 8 lines. ❌ 4 is wrong because it counts only the rounds, and not the two prints in each round."
  },
  41: {
    questext: "Which of the following is true about the for loop and the while loop?",
    options: ["Only the while loop is an entry control loop", "Only the for loop is an entry control loop", "Both are entry control loops", "Neither is an entry control loop"],
    correct: "3",
    exptext: "✅ Both loops check their condition before entering the scope of the loop. 📌 for and while are both entry control. ❌ Only the while loop is wrong because the for loop is also an entry control loop."
  },
  42: {
    type: "concept", icon: "🆚", accent: "#a855f7", pauseTimer: true,
    title: "Difference Between for Loop and while Loop",
    html: `
      <p class="cp-lead">Both loops repeat a block of code, but they are used in different situations. <u>Use for when the number of rounds is known, and use while when it is not.</u></p>
      <table><thead><tr><th>Feature</th><th>for loop</th><th>while loop</th></tr></thead><tbody><tr><td>Syntax</td><td><code class="cp-ic">for i in range( ):</code></td><td><code class="cp-ic">while (condition):</code></td></tr><tr><td>Initialization</td><td>Done within the loop structure</td><td>Done before the loop structure</td></tr><tr><td>Condition</td><td>The loop continues until the condition is false</td><td>The loop continues until the condition is false</td></tr><tr><td>Increment or decrement</td><td>Done within the loop structure</td><td>Must be done explicitly within the loop</td></tr><tr><td>Use cases</td><td>Suitable for iterating over a known range or sequence</td><td>Suitable for indefinite iteration, or when the number of iterations is unknown</td></tr><tr><td>Control</td><td>More control over the number of iterations</td><td>Less control over the number of iterations, but can handle more complex conditions</td></tr><tr><td>Examples</td><td><code class="cp-ic">for i in range(5):</code></td><td><code class="cp-ic">while x &lt; 5:</code></td></tr></tbody></table>
      <div class="cp-note trap">The condition row is the same for both loops: each continues until its condition is false.</div>
      <div class="cp-note exam">for = known range, more control. while = unknown number of rounds, initialization before the loop, change done inside the loop.</div>
      <div class="cp-mnemonic">For = fixed count. While = while it lasts.</div>
    `
  },
  43: {
    questext: "Which loop is suitable when the number of iterations is unknown?",
    options: ["for loop", "while loop", "Both are unsuitable", "Neither loop can be used"],
    correct: "2",
    exptext: "✅ The while loop is suitable for indefinite iteration, or when the number of iterations is unknown. 📌 Unknown rounds = while. ❌ for loop is wrong because it is suited to a known range or sequence."
  },
  44: {
    questext: "In which loop is the initialization done BEFORE the loop structure?",
    options: ["for loop", "Both loops", "while loop", "Neither loop"],
    correct: "3",
    exptext: "✅ In a while loop, the initialization is done before the loop structure. 📌 While: set it up first. ❌ for loop is wrong because its initialization is done within the loop structure."
  },
  45: {
    questext: "Consider the following statements:\n1. In a while loop, the increment or decrement must be done explicitly within the loop.\n2. A for loop gives less control over the number of iterations than a while loop.\nWhich of the statements given above is/are correct?",
    options: ["Only statement 1 is correct", "Only statement 2 is correct", "Both statements are correct", "Neither statement is correct"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct, because a while loop needs the change to be written inside the loop. 📌 for = more control, while = less control. ❌ Statement 2 is wrong because the for loop gives more control over the number of iterations."
  },
  46: {
    type: "concept", icon: "🧪", accent: "#e11d48", pauseTimer: true,
    title: "Practice Programs — Part 1",
    html: `
      <p class="cp-lead">Now we use if, if-else and if-elif together in small programs. <u>Each program takes an input, makes a decision and shows an output.</u></p>
      <table><thead><tr><th>Program</th><th>Main idea</th><th>Input</th><th>Output</th></tr></thead><tbody><tr><td>1. Is the integer greater than 10?</td><td>a = int(input("Enter a number:")), then if (a&gt;10): print(a, "is greater than 10")</td><td>56</td><td><div class="cp-out">Number is 56<br>56 is greater than 10</div></td></tr><tr><td>2. Add a number to 100.00 when x is not zero</td><td>The sum starts at 100.00. x = float(input(...)). if (x != 0.0): sum = sum + x</td><td>45.9</td><td><div class="cp-out">Real number is 45.9<br>The sum is: 145.9</div></td></tr><tr><td>3. Yes or No question</td><td>The user types 1 for Yes or 0 for No. For 0, the elif (ans == '0') part runs</td><td>0</td><td><div class="cp-out">Your choice: 0<br>Now we will not continue the processing of transaction</div></td></tr><tr><td>4. Even or odd</td><td>d = n % 2. If d == 0 the number is even. Otherwise it is odd</td><td>45</td><td><div class="cp-out">The number is 45<br>Remainder on division by 2 is: 1<br>The number is an odd number.</div></td></tr></tbody></table>
      <div class="cp-note trap">The sign != means not equal. The program adds x only when x is not 0.0.</div>
      <div class="cp-note exam">56 is greater than 10. 100.00 + 45.9 = 145.9. 45 % 2 = 1, so 45 is odd. A remainder of 0 means even.</div>
    `
  },
  47: {
    questext: "In program 1, the user enters 56. What does the program print?",
    options: ["Nothing", "Number is 56, then 56 is greater than 10", "56 is less than 10", "Only Number is 56"],
    correct: "2",
    exptext: "✅ The program first prints Number is 56. Then 56 > 10 is True, so it prints 56 is greater than 10. 📌 Print first, then test. ❌ Only Number is 56 is wrong because the if condition is true, so its line also runs."
  },
  48: {
    questext: "In program 2, the sum starts at 100.00 and the user enters 45.9. What is the sum?",
    options: ["145.9", "100.0", "54.1", "45.9"],
    correct: "1",
    exptext: "✅ x is not 0.0, so sum = 100.00 + 45.9 = 145.9. 📌 x != 0.0 means x is added. ❌ 100.0 is wrong because that is the sum only if x were 0.0 and was not added."
  },
  49: {
    questext: "In the even or odd program, the user enters 45. What is the remainder on division by 2, and what is the result?",
    options: ["0, and the number is even", "0, and the number is odd", "1, and the number is even", "1, and the number is odd"],
    correct: "4",
    exptext: "✅ 45 % 2 gives a remainder of 1, which is not 0, so the else part runs: the number is an odd number. 📌 Remainder 0 = even, otherwise odd. ❌ 0, and the number is even is wrong because 45 leaves a remainder of 1."
  },
  50: {
    questext: "Which operator finds the remainder in the even or odd program?",
    options: ["//", "/", "%", "**"],
    correct: "3",
    exptext: "✅ d = n % 2 uses the % operator, which gives the remainder. 📌 % = remainder. ❌ // is wrong because it gives floor division, not the remainder."
  },
  51: {
    type: "concept", icon: "🧪", accent: "#10b981", pauseTimer: true,
    title: "Practice Programs — Part 2",
    html: `
      <p class="cp-lead">These programs use conditions and loops together. <u>The last program prints the Fibonacci series with a while loop.</u></p>
      <table><thead><tr><th>Program</th><th>Main idea</th><th>Input</th><th>Output</th></tr></thead><tbody><tr><td>5. Square of a positive number</td><td>Accept a positive value and print its square</td><td>6</td><td>The square of 6 is 36</td></tr><tr><td>6. Alphabet, digit or other character</td><td>If the character is A to Z or a to z, it is an alphabet. Else if it is 0 to 9, it is a digit. Otherwise it is another character</td><td>a, and then 2</td><td><div class="cp-out">You entered an alphabet<br>You entered a digit</div></td></tr><tr><td>7. Largest of 3 numbers</td><td>Let l = i. If j &gt; l then l = j. If k &gt; l then l = k</td><td>i = 78, j = 54, k = 23</td><td>The largest number is 78</td></tr><tr><td>8. Fibonacci series using a while loop</td><td>n = int(input("Enter the limit:")), i = 1, a = 0, b = 1. While (i &lt;= n): print(a), c = a + b, a = b, b = c, i = i + 1</td><td>Limit 10</td><td>0, 1, 1, 2, 3, 5, 8, 13, 21, 34</td></tr></tbody></table>
      <p class="cp-lead">In the Fibonacci program, each new number is the sum of the two numbers before it. The loop counter i makes the loop run n times.</p>
      <div class="cp-note trap">In program 7, l starts as the first number and changes only when a bigger number is found.</div>
      <div class="cp-note exam">Largest of 78, 54 and 23 is 78. Fibonacci starts 0, 1, 1, 2, 3, 5, 8. It uses c = a + b inside a while loop.</div>
    `
  },
  52: {
    questext: "In the largest of three numbers program, i = 78, j = 54 and k = 23. What is the largest number?",
    options: ["54", "23", "132", "78"],
    correct: "4",
    exptext: "✅ l starts as 78. j = 54 is not greater than 78, and k = 23 is not greater either, so l stays 78. 📌 Compare each number with the biggest so far. ❌ 54 is wrong because 78 is bigger than 54."
  },
  53: {
    questext: "In the program that checks a character, the user enters 2. What is printed?",
    options: ["You entered a digit", "You entered an alphabet", "You entered a character other than alphabets and digits", "Nothing"],
    correct: "1",
    exptext: "✅ The character 2 is not an alphabet, but it lies between '0' and '9', so the elif for digits runs. 📌 Alphabet, then digit, then other. ❌ You entered an alphabet is wrong because 2 is not in A to Z or a to z."
  },
  54: {
    questext: "Which loop is used in the Fibonacci series program, and which statement finds each new number?",
    options: ["for loop, and c = a + b", "while loop, and c = a + b", "while loop, and c = a - b", "for loop, and c = a * b"],
    correct: "2",
    exptext: "✅ The program uses while (i <= n), and c = a + b makes each new number from the previous two. 📌 Fibonacci = add the last two. ❌ for loop, and c = a + b is wrong because the program uses a while loop."
  },
  55: {
    questext: "Which is the correct start of the Fibonacci series printed by the program?",
    options: ["1, 2, 3, 4, 5, 6", "0, 1, 2, 3, 4, 5", "0, 1, 1, 2, 3, 5", "1, 1, 2, 4, 8, 16"],
    correct: "3",
    exptext: "✅ The series starts with a = 0 and b = 1, and each next number is the sum of the two before it: 0, 1, 1, 2, 3, 5. 📌 0 + 1 = 1, 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5. ❌ 0, 1, 2, 3, 4, 5 is wrong because it just counts up, but Fibonacci adds the last two numbers."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a clean flowchart diamond with two arrows, a circular looping arrow and a laptop showing neat lines of code" },
  "images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/1.png": { t: "fig", about: "Four boxes stacked from top to bottom, labelled Statement 1, Statement 2, Statement 3, Statement 4, joined by downward arrows. A bracket on the side labelled Program's path. Footer: Same path every time." },
  "images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/2.png": { t: "fig", about: "If-else flowchart. A diamond labelled Test condition ?. A green arrow labelled True goes down to a box Body of if. A red arrow labelled False goes right to a box Body of else. Both boxes join a single arrow at the bottom that leads out. Footer: Either if or else, never both." },
  "images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/3.png": { t: "fig", about: "If-elif-else ladder. Three diamonds in a vertical stack: Condition 1, Condition 2 and (at the bottom) else. A green True arrow from each diamond to its own box: Statement 1, Statement 2, Statement 3. Each False arrow goes down to the next diamond. All boxes join one exit arrow. Side label: Tested from top to bottom, first true wins." },
  "images/Extras/Artificial_Intelligence/Python_Conditional_and_Looping_Statements/4.png": { t: "fig", about: "While loop flowchart. Top label: Enter Loop. A diamond labelled Test Condition. A green True arrow goes down to a box Body of while loop, and a line from the box loops back up to the diamond (label: Loop continues). A red False arrow from the diamond leads out to Loop Terminates. Footer: Condition is tested first." }
});

/* CHANGE LOG
   - The notes say Python provides three types of selectors, but they describe four (if, if-else, if-elif-else and nested if). All four are taught.
   - The program's sequence-statement code and several code listings are partly cut off or blurred in the notes. Only the visible lines are shown, and the description in words is used where code is missing.
   - for loop example: the notes show range (1.5), which is a typing slip for range(1,5). The output of four A and B pairs matches range(1, 5), so that is used.
   - for vs while table: the notes write the for syntax in the style of C and Java (initialization; condition; increment). It is written as for i in range( ): because that is how a for loop is written in Python, and the table's example column already uses that form.
   - Illegal while expressions: the notes call while (x = x+1), while (n--) and while (count += i) illegal, but then say they evaluate to 0 and exit. Only the illegal label is kept, plus the general rule that a value of 0 makes a condition fail.
   - Program 2: the notes write Sum = 100.00 and then sum = sum + x. It is treated as one variable, sum.
   - Program 3 (Yes or No): the first part of the code, which handles the answer 1, is cut off in the notes, so only the answer 0 case and its output are shown.
   - Program 5 (square) and the while trace's code are cut off in the notes. Only the visible inputs, outputs and the trace table are used.
   - Fibonacci output: the notes show the output only up to 21, but the code and the limit 10 give ten numbers, so 34 is added at the end.
   - Program 6 comparisons are written as <= and >= (the notes show the OCR slip =< ).
   - The website menus, advertisements and footer are not part of the lesson and are left out.
*/