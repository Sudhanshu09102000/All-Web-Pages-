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

/* Field: General_Awareness · Subject: Polity · Chapter: BNSS_FIR_Arrest_Custody_and_Bail · 7 concept pages (+ overview) · 21 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🚓", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — FIR, Arrest, Custody and Bail under the Bharatiya Nagarik Suraksha Sanhita",
    thumb: {
      image: "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/thumbnail.png",
      banner: "SSC CGL 2026",
      line1: "BNSS",
      line2: "FIR • ARREST • BAIL",
      line3: "DAYS & NUMBERS",
      badge: "PART 3",
      ribbon: "ZERO FIR • CUSTODY • DEFAULT BAIL",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "BNSS FIR Arrest Custody Bail | Zero FIR, Default Bail | SSC CGL Polity",
      altTitles: ["BNSS Days and Numbers Trick for SSC CGL", "Zero FIR and Default Bail Explained Simply"],
      description: "The Bharatiya Nagarik Suraksha Sanhita changed how a criminal case starts and moves forward. In this class you learn FIR, Zero FIR, arrest, police custody and bail in simple words, with all the important days.\n\n📌 IN THIS CLASS\n✅ Zero FIR and electronic FIR\n✅ Arrest and 24 hours rule\n✅ 15 days police custody\n✅ Default bail 60 and 90 days\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 FIR\n00:00 Arrest\n00:00 Police custody\n00:00 Bail\n00:00 Search and samples\n00:00 Time limits\n00:00 Sanction\n\n👍 Like, share, subscribe.\n\n#SSCCGL #BNSS #Polity",
      tags: ["bnss fir", "zero fir", "electronic fir", "e fir bnss", "bnss arrest", "bnss police custody", "15 days police custody", "default bail bnss", "bnss bail bond", "bnss section 187", "bnss section 173", "bnss section 105", "bnss for ssc cgl", "bnss mcq", "crpc replaced", "ssc cgl polity", "ssc cgl general awareness", "new criminal laws", "bnss days list", "24 hours magistrate", "sanction 120 days", "bnss victim rights", "bnss investigation time", "ssc chsl polity", "ssc mts gk", "law gk for exams", "bnss one third bail", "SSC CGL", "BNSS FIR Arrest Custod"],
      hashtags: ["SSCCGL", "BNSS", "Polity"],
      thumbText: "BNSS FIR ARREST BAIL",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🚓 New class is live: BNSS FIR, arrest, custody and bail. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 FIR\n00:00 Arrest\n00:00 Police custody\n00:00 Bail\n00:00 Search and samples\n00:00 Time limits\n00:00 Sanction",
      playlist: "SSC CGL Polity — New Criminal Laws"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how a criminal case begins under the new procedure law</u>. We follow the case from the First Information Report to arrest, custody and bail.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>7</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>21</b><span>Questions</span></div>
        <div class="cp-stat"><b>~35 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>FIR, Zero FIR and Electronic FIR</b><br>How a person can report a crime, and why the place of the crime no longer blocks a report.</li>
        <li><b>Arrest and Detention</b><br>What must be told to a person who is arrested, and how long police may hold the person.</li>
        <li><b>Police Custody and Remand</b><br>The 15 days of police custody and when they can be used.</li>
        <li><b>Bail and Default Bail</b><br>What a bail bond is and when an accused gets bail because the police are late.</li>
        <li><b>Search, Seizure and Samples</b><br>Video recording of searches and the new types of samples.</li>
        <li><b>Investigation Time Limits and Victim Rights</b><br>Fixed days for reports and for telling the victim about progress.</li>
        <li><b>Sanction to Prosecute Public Servants</b><br>What happens when a government stays silent for too long.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Most questions on the Bharatiya Nagarik Suraksha Sanhita ask for a number of days or a simple new feature. Learn the numbers in this class and these questions become easy.</div>
    `
  },
  2: {
    type: "concept", icon: "📝", accent: "#ef4444", pauseTimer: true,
    title: "FIR, Zero FIR and Electronic FIR",
    html: `
      <p class="cp-lead">A First Information Report (FIR) is the first written record of a crime. <u>The new procedure law lets a person report a crime at any police station, and also by electronic means.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/1.png" alt="police station entrance India signboard photo" data-caption="An Indian police station, where a First Information Report is registered." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/2.png" alt="A map schematic, not a map. A crime scene in Town A, an arrow to a police station in Town " data-caption="A Zero FIR is registered at any police station and then sent to the right station." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/3.png" alt="A phone screen sending a message to a police station with a label Electronic FIR and a sma" data-caption="An electronic report must be signed within three days to become a regular FIR." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">A Zero FIR means that the police station that receives the complaint must register it even if the crime took place in the area of another police station. The case is then sent to the correct police station.</p>
      <table><thead><tr><th>Feature</th><th>Meaning</th></tr></thead><tbody><tr><td>Zero FIR</td><td>An FIR can be filed at any police station, regardless of where the crime happened</td></tr><tr><td>Electronic FIR</td><td>Information about a crime can be given by electronic communication, and the person signs within 3 days</td></tr><tr><td>Preliminary inquiry</td><td>For offences punishable with 3 to 7 years, the police may inquire for up to 14 days before an FIR, with permission of a senior officer</td></tr><tr><td>Free copy</td><td>The person who reports gets a copy of the FIR free of cost</td></tr></tbody></table>
      <div class="cp-note trap">Zero FIR does not mean that no money is charged. It means that the FIR can be filed at any police station, without regard to jurisdiction.</div>
      <div class="cp-note exam">Remember the number 3 for the days to sign an electronic report and the number 14 for the days of a preliminary inquiry.</div>
    `
  },
  3: {
    questext: "The Bharatiya Nagarik Suraksha Sanhita allows a Zero FIR. What is its main benefit?",
    options: ["It costs nothing", "It can be filed without a lawyer", "It can be filed at any police station, whatever the place of the crime", "It does not need a signature"],
    correct: "3",
    exptext: "✅ A Zero FIR can be filed at any police station, regardless of where the crime happened. 📌 Zero means zero limits of area. ❌ It costs nothing is wrong because the zero does not refer to money."
  },
  4: {
    questext: "What is one of the major reforms made by the Bharatiya Nagarik Suraksha Sanhita for FIRs?",
    options: ["FIRs must be filed by a judge", "Information can be given by electronic communication", "FIRs are no longer needed for serious offences", "FIRs can be filed only in person at a police station"],
    correct: "2",
    exptext: "✅ Information about an offence can be given electronically, and the person signs within three days. 📌 The FIR has gone digital. ❌ Only in person is wrong because the new law allows an electronic report."
  },
  5: {
    questext: "Consider the following statements about the First Information Report:\n1. A Zero FIR can be registered at any police station irrespective of jurisdiction.\n2. An FIR can be filed only by visiting a police station in person.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Zero FIR removes the problem of area, and electronic reports remove the need to go in person. ❌ Statement 2 is wrong because electronic reports are allowed."
  },
  6: {
    questext: "For offences punishable with three to seven years, within how many days may the police carry out a preliminary inquiry, with permission of a senior officer, before registering an FIR?",
    options: ["7 days", "10 days", "21 days", "14 days"],
    correct: "4",
    exptext: "✅ The police may inquire for up to 14 days, with permission of an officer not below Deputy Superintendent of Police. 📌 Fourteen days is two weeks. ❌ Seven days is wrong because it is too short compared with the real limit."
  },
  7: {
    type: "concept", icon: "🔒", accent: "#0ea5e9", pauseTimer: true,
    title: "Arrest and Detention",
    html: `
      <p class="cp-lead">Arrest takes away a person's freedom, so the law sets clear rules. <u>The accused must be told the grounds of arrest at once, and the police cannot hold the person for more than 24 hours without a Magistrate.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/4.png" alt="A simple clock face marked 24 hours with an arrow from Arrest to Magistrate. Labels: Arres" data-caption="A person who is arrested must be produced before a Magistrate within 24 hours." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/5.png" alt="Three tick boxes: Told the grounds of arrest, Told about the right to bail, Relative or fr" data-caption="Three rights of an arrested person: grounds, bail and informing a relative." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">These rules protect the person from being held secretly or without reason. The person arrested also has the right to have a relative, friend or other person told about the arrest.</p>
      <table><thead><tr><th>Rule</th><th>What the law says</th></tr></thead><tbody><tr><td>Grounds of arrest</td><td>The accused must be told immediately upon arrest</td></tr><tr><td>Informing others</td><td>A relative, friend or nominated person is told about the arrest</td></tr><tr><td>Time before Magistrate</td><td>Not more than 24 hours without a Magistrate</td></tr></tbody></table>
      <div class="cp-note trap">The grounds of arrest must be told immediately upon arrest, not after the trial, not only if the accused asks, and not before the arrest.</div>
      <div class="cp-note exam">Twenty-four hours is the usual limit for holding a person without a Magistrate. Wrong options are 12, 48 and 72 hours.</div>
    `
  },
  8: {
    questext: "Under the Bharatiya Nagarik Suraksha Sanhita, the accused must be informed of the grounds of arrest:",
    options: ["Immediately upon arrest", "After the trial", "Before the arrest", "Only if they ask"],
    correct: "1",
    exptext: "✅ The accused must be told the grounds of arrest immediately upon arrest. 📌 Reason first, custody next. ❌ After the trial is wrong because it would be far too late to be useful."
  },
  9: {
    questext: "Under the Bharatiya Nagarik Suraksha Sanhita, for how long can a suspect be detained without the approval of a Magistrate?",
    options: ["12 hours", "24 hours", "48 hours", "72 hours"],
    correct: "2",
    exptext: "✅ A person can be held for at most 24 hours without a Magistrate. 📌 One day, then the Magistrate. ❌ 48 hours is wrong because it doubles the allowed time."
  },
  10: {
    questext: "Consider the following statements about arrest:\n1. The accused must be told the grounds of arrest.\n2. A person who is arrested has the right to have a relative or friend informed.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct, because they are rights of an arrested person. 📌 Know the reason and tell someone. ❌ Only one statement is wrong because neither is false."
  },
  11: {
    type: "concept", icon: "⏳", accent: "#f97316", pauseTimer: true,
    title: "Police Custody and Remand",
    html: `
      <p class="cp-lead">After an arrest the police may ask the Magistrate to let them question the accused in their own custody. <u>Police custody can last for a total of 15 days, but it can be taken in parts within the early days of detention.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/6.png" alt="A horizontal bar of 60 days. The first 40 days are shaded and labelled Police custody can " data-caption="A bar showing 15 days of police custody that can be used in parts during the early days." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/7.png" alt="Two boxes: Police custody, in the police lock-up, up to 15 days. Judicial custody, in jail" data-caption="The difference between police custody and judicial custody." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Police custody means that the accused is kept at the police station. Judicial custody means that the accused is kept in jail under the order of the court. Remand is the Magistrate's order to keep the person in custody for a period.</p>
      <table><thead><tr><th>Custody</th><th>Where</th><th>Time</th></tr></thead><tbody><tr><td>Police custody</td><td>Police lock-up</td><td>Up to 15 days in total</td></tr><tr><td>Judicial custody</td><td>Jail</td><td>The remaining period of detention</td></tr><tr><td>Split use</td><td>Police custody can be taken in parts</td><td>Within the first 40 days of 60, or the first 60 days of 90</td></tr></tbody></table>
      <div class="cp-note trap">Fifteen days is the total of police custody, not the total of the whole detention. Do not choose 30, 60 or 90 days for it.</div>
      <div class="cp-note exam">Taking police custody in parts can make bail harder in the early days, because the accused may remain in custody for the whole period.</div>
    `
  },
  12: {
    questext: "What is the maximum period of police custody in total under the Bharatiya Nagarik Suraksha Sanhita, even if the accused is remanded again and again?",
    options: ["30 days", "60 days", "90 days", "15 days"],
    correct: "4",
    exptext: "✅ Police custody can be at most 15 days in total. 📌 Fifteen days, split if needed. ❌ 60 days is wrong because it is the usual limit for default bail, not for police custody."
  },
  13: {
    questext: "Within which part of the period of detention can the 15 days of police custody be taken, in whole or in parts, under the Bharatiya Nagarik Suraksha Sanhita?",
    options: ["Within the first 40 days of 60 or the first 60 days of 90", "Only in the last 15 days", "Only in the first 24 hours", "Only after the charge sheet is filed"],
    correct: "1",
    exptext: "✅ Police custody may be taken in parts within the first 40 days of 60 or the first 60 days of 90. 📌 Early days only. ❌ After the charge sheet is wrong because the period for custody ends before that."
  },
  14: {
    type: "concept", icon: "🔓", accent: "#14b8a6", pauseTimer: true,
    title: "Bail and Default Bail",
    html: `
      <p class="cp-lead">Bail means release from custody on a promise to come to court. <u>Default bail is the right of the accused to be released when the police fail to finish their work within the time limit.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/8.png" alt="A timeline with two arrows. Arrow one: Offence punishable with less than 10 years, 60 days" data-caption="Default bail starts after 60 days or 90 days, depending on how serious the offence is." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/9.png" alt="A paper labelled Bail bond with a pen, and a second person labelled Surety standing beside" data-caption="A bail bond is a written promise for release, backed by a surety." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">A surety is a person who promises to pay if the accused does not come to court. A bail bond is an undertaking for release with a surety. A Magistrate grants default bail when the time limit ends without a charge sheet.</p>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Bail bond</td><td>An undertaking for release with a surety</td></tr><tr><td>Default bail after 60 days</td><td>Offences punishable with less than 10 years</td></tr><tr><td>Default bail after 90 days</td><td>Offences punishable with death, life imprisonment or 10 years or more</td></tr><tr><td>One-third rule</td><td>A first-time offender who has served one-third of the maximum term can be released on bail, except in death or life cases</td></tr></tbody></table>
      <div class="cp-note trap">A bail bond is not a promise of good behaviour without legal force, and it is not an agreement to stop the trial. It is a legal undertaking for release, backed by a surety.</div>
      <div class="cp-note exam">Remember the pair 60 and 90. The shorter period is for the lesser offences, and the longer one is for the most serious.</div>
    `
  },
  15: {
    questext: "According to the Bharatiya Nagarik Suraksha Sanhita, 2023, what does the term bail bond refer to?",
    options: ["An order of the police granting temporary custody of the accused", "An undertaking for release with a surety", "A personal promise of good behaviour with no legal force", "An agreement between police and accused to stop the trial"],
    correct: "2",
    exptext: "✅ A bail bond is an undertaking for release with a surety. 📌 Bond plus surety equals release. ❌ A police order for custody is wrong because that is the opposite of release."
  },
  16: {
    questext: "After how many days does default bail apply for an offence punishable with less than 10 years of imprisonment, if the police have not filed the charge sheet?",
    options: ["15 days", "30 days", "60 days", "90 days"],
    correct: "3",
    exptext: "✅ Default bail applies after 60 days for offences punishable with less than 10 years. 📌 Sixty days for lesser offences. ❌ 90 days is wrong because it is for the most serious offences."
  },
  17: {
    questext: "After how many days does default bail apply for an offence punishable with death, life imprisonment or 10 years or more?",
    options: ["120 days", "45 days", "60 days", "90 days"],
    correct: "4",
    exptext: "✅ For the most serious offences default bail applies after 90 days. 📌 Serious offence, longer time. ❌ 60 days is wrong because it is for offences punishable with less than 10 years."
  },
  18: {
    questext: "A first-time offender, who is not accused of an offence punishable with death or life imprisonment, has served one-third of the maximum term of imprisonment for the offence while waiting for trial. What does the law allow?",
    options: ["The person can be released on bail", "The person must be given the death penalty", "The person must stay in custody until the end of the trial", "The person is acquitted at once"],
    correct: "1",
    exptext: "✅ Such a person can be released on bail. 📌 First-time offenders get a shorter wait, one-third of the term. ❌ Staying until the end of the trial is wrong because the law lets the person go earlier."
  },
  19: {
    type: "concept", icon: "🔍", accent: "#8b5cf6", pauseTimer: true,
    title: "Search, Seizure and Samples",
    html: `
      <p class="cp-lead">Searches by the police can be misused, so the new law adds a safeguard. <u>Searches and seizures must be video recorded under Section 105, and more types of samples can now be collected.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/10.png" alt="A police officer holding a mobile phone that records a room search, with a label Section 1" data-caption="Under Section 105, a search and seizure must be recorded on video." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/11.png" alt="Four icons in a row: Handwriting, Finger impressions, Voice samples, Forensic expert. Unde" data-caption="Handwriting, finger impressions and voice samples can be taken, and forensic experts may visit crime scenes." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Video recording works as proof that the search was fair. The law also allows the collection of voice samples, along with handwriting and finger impressions, during an investigation.</p>
      <table><thead><tr><th>Topic</th><th>New feature</th></tr></thead><tbody><tr><td>Search and seizure</td><td>Must be video recorded (Section 105)</td></tr><tr><td>Additional samples</td><td>Voice samples, along with handwriting and finger impressions</td></tr><tr><td>Crime scene</td><td>A forensic expert must visit for offences punishable with 7 years or more</td></tr><tr><td>Electronic communication</td><td>Any information sent using electronic devices such as phones or computers</td></tr></tbody></table>
      <div class="cp-note trap">Artificial intelligence, robots and drones are not made compulsory for investigations. Only video recording and forensic visits are required by the law.</div>
      <div class="cp-note exam">Section 105 is the section number for video recording of search and seizure. Wrong options such as 50, 62 and 176 are common.</div>
    `
  },
  20: {
    questext: "Which section of the Bharatiya Nagarik Suraksha Sanhita makes video recording of search and seizure compulsory?",
    options: ["Section 50", "Section 62", "Section 105", "Section 176"],
    correct: "3",
    exptext: "✅ Section 105 requires video recording of search and seizure. 📌 Think of one-oh-five as a camera. ❌ Section 176 is wrong because it deals with forensic visits to crime scenes."
  },
  21: {
    questext: "Which additional type of specimen can now be collected during an investigation along with handwriting and finger impressions?",
    options: ["Hair samples", "Voice samples", "Blood group only", "Fingernail clippings"],
    correct: "2",
    exptext: "✅ Voice samples can now be collected along with handwriting and finger impressions. 📌 A voice is a sample too. ❌ Hair samples are wrong because they are not the specimen named in this provision."
  },
  22: {
    questext: "A forensic expert must visit the crime scene for offences punishable with imprisonment of at least how many years?",
    options: ["3 years", "5 years", "10 years", "7 years"],
    correct: "4",
    exptext: "✅ A forensic expert must visit for offences punishable with seven years or more. 📌 Serious crimes get science. ❌ 10 years is wrong because the limit is lower."
  },
  23: {
    questext: "Which of the following best describes electronic communication under the Bharatiya Nagarik Suraksha Sanhita?",
    options: ["Any information sent using electronic devices such as phones or computers", "Only video calls on secure government networks", "Telephone talks recorded by hand", "Spoken messages sent through written papers only"],
    correct: "1",
    exptext: "✅ Electronic communication means information sent through electronic devices. 📌 If a device sends it, it counts. ❌ Only secure government video calls is wrong because the meaning is much wider."
  },
  24: {
    type: "concept", icon: "⏱️", accent: "#ec4899", pauseTimer: true,
    title: "Investigation Time Limits and Victim Rights",
    html: `
      <p class="cp-lead">Victims often wait a long time for news. <u>The new law fixes the number of days for key steps, especially in sexual offences, and requires the police to tell the victim about progress.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/12.png" alt="Three clocks in a row. Clock one: 7 days, Medical report of rape victim. Clock two: 2 mont" data-caption="Three time limits that protect victims: 7 days, 2 months and 90 days." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/13.png" alt="A person speaking to a police officer across a desk, with a speech bubble labelled Progres" data-caption="The police must update the victim on the progress of the investigation." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">A medical practitioner must send the medical examination report of a rape victim to the investigating officer within seven days. The investigation of sexual offences should be completed within two months. The police must tell the victim about the progress of the investigation within 90 days.</p>
      <table><thead><tr><th>Step</th><th>Time limit</th></tr></thead><tbody><tr><td>Medical report of a rape victim to the investigating officer</td><td>7 days</td></tr><tr><td>Completion of investigation in sexual offences</td><td>2 months</td></tr><tr><td>Progress told to the victim or informant</td><td>90 days</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix the numbers. Seven days is for the medical report, two months is for the investigation, and 90 days is for informing the victim.</div>
      <div class="cp-note exam">A common wrong option for the medical report is 10 days, and for the investigation the wrong options are 6 months or 1 year.</div>
    `
  },
  25: {
    questext: "Within how many days must a medical practitioner submit the medical examination report of a rape victim to the investigating officer?",
    options: ["3 days", "5 days", "7 days", "10 days"],
    correct: "3",
    exptext: "✅ The report must be submitted within seven days. 📌 A week. ❌ 10 days is wrong because it is longer than the limit."
  },
  26: {
    questext: "The Bharatiya Nagarik Suraksha Sanhita requires the investigation of sexual offences to be completed within:",
    options: ["6 months", "2 months", "1 year", "3 months"],
    correct: "2",
    exptext: "✅ Investigation of sexual offences should be completed within two months. 📌 Quick work for serious harm. ❌ Six months is wrong because it is much longer than the limit."
  },
  27: {
    questext: "Within how many days must the police tell the victim about the progress of the investigation?",
    options: ["15 days", "30 days", "60 days", "90 days"],
    correct: "4",
    exptext: "✅ The police must update the victim within 90 days. 📌 Ninety days for news. ❌ 60 days is wrong because it is the default bail period, not the update period."
  },
  28: {
    type: "concept", icon: "🏛️", accent: "#84cc16", pauseTimer: true,
    title: "Sanction to Prosecute Public Servants",
    html: `
      <p class="cp-lead">A public servant cannot be taken to court for official acts without sanction, that is, permission from the government. <u>If the government stays silent for too long, the law treats the permission as given.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/14.png" alt="A document stamp labelled Request for sanction. A calendar showing 120 days. At the end, a" data-caption="If the government does not decide in 120 days, permission is deemed to be given." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/15.png" alt="Two arrows from a box Government decision. Arrow one: Permission granted. Arrow two: No re" data-caption="The government may grant permission, or silence for 120 days counts as permission." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">This rule stops officers from escaping a case just because a file is kept waiting. The government has 120 days to decide on the request.</p>
      <table><thead><tr><th>Situation</th><th>Result</th></tr></thead><tbody><tr><td>Government grants sanction within 120 days</td><td>Prosecution can start</td></tr><tr><td>Government refuses within 120 days</td><td>Prosecution is blocked</td></tr><tr><td>Government does not decide within 120 days</td><td>Permission is deemed to be given</td></tr></tbody></table>
      <div class="cp-note trap">Silence does not block a case. After the time limit it is deemed permission, and prosecution can go ahead.</div>
    `
  },
  29: {
    questext: "What is the default position under the Bharatiya Nagarik Suraksha Sanhita if a government does not decide on a request to prosecute an officer within the time limit?",
    options: ["Prosecution is blocked", "Deemed permission", "No action is taken", "The request is cancelled"],
    correct: "2",
    exptext: "✅ If the government stays silent for 120 days, permission is deemed to be given. 📌 Silence means yes. ❌ Prosecution is blocked is wrong because the rule was made to stop such delay."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a police station signboard, a pair of handcuffs and a calendar page with subtle gold lines" },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"police station entrance India signboard photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/1.png. an Indian police station where an FIR is registered",
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/2.png": { t: "fig", about: "A map schematic, not a map. A crime scene in Town A, an arrow to a police station in Town B with the label Zero FIR registered here, then an arrow to the police station in Town A with the label Case transferred." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/3.png": { t: "fig", about: "A phone screen sending a message to a police station with a label Electronic FIR and a small clock labelled Sign within 3 days." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/4.png": { t: "fig", about: "A simple clock face marked 24 hours with an arrow from Arrest to Magistrate. Labels: Arrest, Maximum 24 hours, Produced before Magistrate." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/5.png": { t: "fig", about: "Three tick boxes: Told the grounds of arrest, Told about the right to bail, Relative or friend informed." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/6.png": { t: "fig", about: "A horizontal bar of 60 days. The first 40 days are shaded and labelled Police custody can be taken in parts here, total 15 days. The remaining days are labelled Judicial custody." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/7.png": { t: "fig", about: "Two boxes: Police custody, in the police lock-up, up to 15 days. Judicial custody, in jail under the court, for the rest of the period." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/8.png": { t: "fig", about: "A timeline with two arrows. Arrow one: Offence punishable with less than 10 years, 60 days. Arrow two: Offence punishable with death, life or 10 years or more, 90 days. A bail symbol at the end of each arrow." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/9.png": { t: "fig", about: "A paper labelled Bail bond with a pen, and a second person labelled Surety standing beside the accused." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/10.png": { t: "fig", about: "A police officer holding a mobile phone that records a room search, with a label Section 105 Video recording of search and seizure." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/11.png": { t: "fig", about: "Four icons in a row: Handwriting, Finger impressions, Voice samples, Forensic expert. Under them the label Samples and forensic visit." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/12.png": { t: "fig", about: "Three clocks in a row. Clock one: 7 days, Medical report of rape victim. Clock two: 2 months, Investigation of sexual offences. Clock three: 90 days, Progress told to the victim." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/13.png": { t: "fig", about: "A person speaking to a police officer across a desk, with a speech bubble labelled Progress update." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/14.png": { t: "fig", about: "A document stamp labelled Request for sanction. A calendar showing 120 days. At the end, a stamp labelled Deemed permission." },
  "images/General_Awareness/Polity/BNSS_FIR_Arrest_Custody_and_Bail/15.png": { t: "fig", about: "Two arrows from a box Government decision. Arrow one: Permission granted. Arrow two: No reply in 120 days, Deemed permission." }
});

/* CHANGE LOG
   - A preliminary inquiry before registering an FIR for offences punishable with three to seven years is done by the police with permission of an officer not below Deputy Superintendent of Police, within 14 days; it is not a power of the Magistrate.
   - Default bail applies after 60 days for offences punishable with less than 10 years and after 90 days for offences punishable with death, life imprisonment or 10 years or more.
   - Police custody of up to 15 days can be taken in parts within the first 40 days of 60, or the first 60 days of 90.
*/
