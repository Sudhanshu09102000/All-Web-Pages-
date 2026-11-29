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

/* Field: General_Awareness · Subject: Polity · Chapter: BNSS_Trial_Courts_and_Technology · 6 concept pages (+ overview) · 18 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🏛️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Trial, Courts and Technology under the Bharatiya Nagarik Suraksha Sanhita",
    thumb: {
      image: "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/thumbnail.png",
      banner: "SSC CGL 2026",
      line1: "BNSS",
      line2: "TRIAL • COURTS",
      line3: "TECHNOLOGY",
      badge: "PART 4",
      ribbon: "PLEA BARGAINING • E-SUMMONS • 45 DAYS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "BNSS Trial Courts Technology | Plea Bargaining, E-Summons, Time Limits | SSC CGL",
      altTitles: ["BNSS Trial Time Limits 60 30 45 Days Trick", "Plea Bargaining and Trial in Absentia Explained"],
      description: "The Bharatiya Nagarik Suraksha Sanhita sets fixed time limits for trials and brings technology into courts. In this class you learn courts, charges, plea bargaining, summary trial, trial in absence and electronic summons in simple words.\n\n📌 IN THIS CLASS\n✅ Classes of criminal courts\n✅ 60 and 30 and 45 days rules\n✅ Plea bargaining in 30 days\n✅ E-summons and virtual hearings\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Criminal courts\n00:00 Time limits\n00:00 Plea bargaining\n00:00 Summary trial\n00:00 Technology\n00:00 Witness protection\n\n👍 Like, share, subscribe.\n\n#SSCCGL #BNSS #Polity",
      tags: ["bnss trial", "bnss courts", "bnss plea bargaining", "plea bargaining 30 days", "trial in absentia bnss", "summary trial 3 months", "bnss e summons", "bnss e warrant", "virtual hearing bnss", "bnss witness protection", "bnss section 290", "bnss chapter 2 courts", "judgment within 45 days", "charge within 60 days", "bnss for ssc cgl", "bnss mcq", "crpc replaced", "ssc cgl polity", "ssc cgl general awareness", "new criminal laws", "classes of criminal courts", "executive magistrate", "ssc chsl polity", "ssc mts gk", "law gk for exams", "full class"],
      hashtags: ["SSCCGL", "BNSS", "Polity"],
      thumbText: "BNSS TRIAL AND COURTS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🏛️ New class is live: BNSS trial, courts and technology. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Criminal courts\n00:00 Time limits\n00:00 Plea bargaining\n00:00 Summary trial\n00:00 Technology\n00:00 Witness protection",
      playlist: "SSC CGL Polity — New Criminal Laws"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on how a criminal trial now runs</u>. We study the courts, the fixed time limits, plea bargaining and the new use of technology.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>6</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>18</b><span>Questions</span></div>
        <div class="cp-stat"><b>~30 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Criminal Courts</b><br>Which classes of criminal courts exist, and which court tries crimes against women where possible.</li>
        <li><b>Charges, Discharge and Judgment Time Limits</b><br>The days within which charges are framed and the judgment is given.</li>
        <li><b>Plea Bargaining</b><br>What plea bargaining is and the 30 days rule.</li>
        <li><b>Summary Trial and Trial in Absence</b><br>Quick trials for small cases and trials when an offender has absconded.</li>
        <li><b>Technology in Courts</b><br>Electronic summons, electronic warrants, virtual hearings and recording of testimony.</li>
        <li><b>Witness Protection and Faster Trials</b><br>How the law protects witnesses and speeds up the process.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Questions on trials ask for fixed days, a section number or a new feature. A short list of numbers is enough to answer most of them.</div>
    `
  },
  2: {
    type: "concept", icon: "🏛️", accent: "#ef4444", pauseTimer: true,
    title: "Criminal Courts",
    html: `
      <p class="cp-lead">A crime is tried by a court, and the law names the kinds of courts that can do it. <u>Chapter II of the Bharatiya Nagarik Suraksha Sanhita lists the classes of criminal courts.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/1.png" alt="District and Sessions Court building India photo" data-caption="A district court building in India, where criminal cases are heard." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/2.png" alt="A pyramid of courts. Top: Court of Session. Middle: Judicial Magistrate of the First Class" data-caption="The classes of criminal courts, from the Court of Session to the Magistrates." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The classes of criminal courts include Courts of Session, Judicial Magistrates of the first and second class, and Executive Magistrates. Section 6 sets out this list, and it sits in Chapter II.</p>
      <table><thead><tr><th>Class of court</th><th>Who sits there</th></tr></thead><tbody><tr><td>Court of Session</td><td>A Sessions Judge, for serious cases</td></tr><tr><td>Judicial Magistrate</td><td>Hears smaller criminal cases</td></tr><tr><td>Executive Magistrate</td><td>An officer of the executive who handles law and order tasks</td></tr></tbody></table>
      <p class="cp-lead">Trials for certain offences against women have a special rule. The offences in Sections 64 to 71 of the Bharatiya Nyaya Sanhita, which deal with rape and related crimes, shall be tried, as far as practicable, by a court presided over by a woman.</p>
      <div class="cp-note trap">The rule about a woman presiding is not absolute. It uses the words as far as practicable, so it is not compulsory in every case. It is also not true that only a High Court can try these offences.</div>
      <div class="cp-note exam">Chapter II is the chapter on criminal courts. Wrong options such as Chapter I, III and IV are common.</div>
    `
  },
  3: {
    questext: "Under which Chapter of the Bharatiya Nagarik Suraksha Sanhita, 2023 are the classes of criminal courts, such as Courts of Session and Magistrates, defined?",
    options: ["Chapter I", "Chapter II", "Chapter III", "Chapter IV"],
    correct: "2",
    exptext: "✅ The classes of criminal courts are in Chapter II, in Section 6. 📌 Two for courts. ❌ Chapter I is wrong because it only gives the short title and definitions."
  },
  4: {
    questext: "Which of the following is NOT a class of criminal court under the Bharatiya Nagarik Suraksha Sanhita?",
    options: ["Court of Session", "Judicial Magistrate of the First Class", "Executive Magistrate", "Income Tax Appellate Tribunal"],
    correct: "4",
    exptext: "✅ The Income Tax Appellate Tribunal is a tax body, not a criminal court. 📌 Criminal courts try crimes. ❌ The Court of Session is wrong because it is a criminal court."
  },
  5: {
    questext: "According to Section 21 of the Bharatiya Nagarik Suraksha Sanhita, 2023, which statement is correct for the trial of offences under Sections 64 to 71 of the Bharatiya Nyaya Sanhita?",
    options: ["The trial must be conducted by a police officer of senior rank", "The offences must be tried only in a High Court", "The offences shall, as far as practicable, be tried by a court presided over by a woman", "The offences are tried only by Executive Magistrates"],
    correct: "3",
    exptext: "✅ These offences are to be tried, as far as practicable, by a court presided over by a woman. 📌 Practicable means where possible. ❌ A police officer is wrong because police investigate and do not conduct trials."
  },
  6: {
    type: "concept", icon: "⏲️", accent: "#0ea5e9", pauseTimer: true,
    title: "Charges, Discharge and Judgment Time Limits",
    html: `
      <p class="cp-lead">Long trials hurt both victims and accused. <u>The new law fixes days for the main steps: 60 days to frame charges, and 30 days, extendable to 45, to give the judgment.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/3.png" alt="A horizontal timeline with three markers. Marker one: First hearing on charge. Marker two:" data-caption="Key time limits in a trial: charges in 60 days and judgment in 30 to 45 days." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/4.png" alt="A judge's desk with a calendar showing 30 days, and a small tag labelled extendable to 45 " data-caption="The judgment must be given in 30 days, and can be extended up to 45 days." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Framing charges means that the court formally tells the accused what offence he is accused of. The Sessions Court must frame charges within 60 days from the first hearing on the charge. After the arguments end, the judgment is given within 30 days, and for written reasons this can be extended to 45 days.</p>
      <table><thead><tr><th>Step</th><th>Time limit</th></tr></thead><tbody><tr><td>Sessions Court frames charges</td><td>Within 60 days from the first hearing on the charge</td></tr><tr><td>Judgment after end of arguments</td><td>Within 30 days</td></tr><tr><td>Extension of judgment time</td><td>Up to 45 days, with reasons recorded</td></tr></tbody></table>
      <div class="cp-note trap">Do not take 45 days as the normal time for the judgment. The normal limit is 30 days, and 45 days is the longest period with reasons.</div>
      <div class="cp-note exam">Remember the order of numbers: 60 for charges, 30 for judgment, 45 for the longest extension.</div>
    `
  },
  7: {
    questext: "Under the Bharatiya Nagarik Suraksha Sanhita, 2023, a Sessions Court must frame charges within how many days from the first hearing on such charges?",
    options: ["30 days", "45 days", "60 days", "90 days"],
    correct: "3",
    exptext: "✅ Charges must be framed within 60 days from the first hearing. 📌 Sixty days to charge. ❌ 45 days is wrong because that is the longest limit for the judgment."
  },
  8: {
    questext: "The Bharatiya Nagarik Suraksha Sanhita sets a time limit for pronouncing judgment after arguments in a criminal trial. What is this time limit?",
    options: ["Within 7 days", "Within 15 days", "Within 60 days", "Within 30 days, extendable to 45 days"],
    correct: "4",
    exptext: "✅ The judgment is to be given within 30 days, and this can be extended to 45 days. 📌 Thirty, then up to forty-five. ❌ 60 days is wrong because that limit is for framing charges."
  },
  9: {
    questext: "Consider the following statements about time limits in a trial:\n1. A Sessions Court must frame charges within 60 days from the first hearing on the charges.\n2. The judgment must be given within 30 days after the end of arguments, extendable to 45 days.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Sixty for charge, thirty for judgment. ❌ Choosing only one is wrong because neither statement is false."
  },
  10: {
    type: "concept", icon: "🤝", accent: "#14b8a6", pauseTimer: true,
    title: "Plea Bargaining",
    html: `
      <p class="cp-lead">Plea bargaining means that the accused pleads guilty in return for a lighter punishment. <u>An application for plea bargaining must be filed within 30 days from the framing of charge, under Section 290.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/5.png" alt="Two people at a table. One labelled Accused: Pleads guilty. The other labelled Prosecution" data-caption="In plea bargaining, the accused pleads guilty in return for a lighter punishment." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/6.png" alt="A calendar with 30 days marked and an arrow from Charge framed to Plea application, with t" data-caption="A plea bargaining application must be filed within 30 days of framing of charge." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Plea bargaining was first brought into Indian law by the 2005 amendment of the Code of Criminal Procedure, 1973. The new law continues it. It saves time and reduces the load on the courts.</p>
      <table><thead><tr><th>Point</th><th>Rule</th></tr></thead><tbody><tr><td>Origin</td><td>Introduced by the 2005 amendment of the Code of Criminal Procedure</td></tr><tr><td>Time to apply</td><td>Within 30 days from the date of framing of charge (Section 290)</td></tr><tr><td>Offences covered</td><td>Offences punishable with up to 7 years of imprisonment</td></tr><tr><td>Not allowed</td><td>Offences punishable with death or life imprisonment</td></tr></tbody></table>
      <div class="cp-note trap">Plea bargaining is not a way to avoid trial in the most serious crimes. It is not allowed for offences punishable with death or life imprisonment.</div>
    `
  },
  11: {
    questext: "In the 2005 amendments to the Code of Criminal Procedure, 1973, which major change was introduced?",
    options: ["Plea bargaining provisions", "Uniform sentencing guidelines", "Establishment of night courts", "Decriminalisation of minor offences"],
    correct: "1",
    exptext: "✅ Plea bargaining was introduced by the 2005 amendment. 📌 Two thousand five, plea bargain arrives. ❌ Night courts is wrong because no such change was made by that amendment."
  },
  12: {
    questext: "Under Section 290 of the Bharatiya Nagarik Suraksha Sanhita, 2023, within how many days from the date of framing of charge must an application for plea bargaining be filed?",
    options: ["70 days", "30 days", "80 days", "100 days"],
    correct: "2",
    exptext: "✅ The application must be filed within 30 days from the framing of charge. 📌 One month to bargain. ❌ 60 or 90 days would be wrong because the limit is shorter."
  },
  13: {
    questext: "Consider the following statements about plea bargaining:\n1. An application for plea bargaining must be filed within 30 days from the framing of charge.\n2. Plea bargaining is available for offences punishable with death.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Plea bargaining is for lesser offences. ❌ Statement 2 is wrong because offences punishable with death are left out."
  },
  14: {
    type: "concept", icon: "⚡", accent: "#f97316", pauseTimer: true,
    title: "Summary Trial and Trial in Absence",
    html: `
      <p class="cp-lead">Small cases need quick justice, and absconding offenders should not stop the law. <u>The new law allows summary trials for small cases and allows a trial in the absence of a proclaimed offender.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/7.png" alt="A stopwatch next to a small file labelled Petty case, with the label Summary trial, maximu" data-caption="A summary trial is a fast trial for small cases, with a jail limit of three months." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/8.png" alt="An empty chair in a courtroom with a label Proclaimed offender absconding, and a judge con" data-caption="A trial can go on even when a proclaimed offender is absent." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">A summary trial is a short and simple trial. The most jail that can be given in a summary trial is three months, however large the punishment for the offence may be on paper. The new law also made the scope of summary trials wider than before.</p>
      <p class="cp-lead">A proclaimed offender is a person who has been declared an absconder by a court and still avoids the law. The new law allows the trial to proceed in the absence of such a person, which stops the offender from delaying the case by running away.</p>
      <table><thead><tr><th>Topic</th><th>Rule</th></tr></thead><tbody><tr><td>Summary trial</td><td>Quick trial for small offences</td></tr><tr><td>Maximum jail in a summary trial</td><td>3 months</td></tr><tr><td>Trial in absence</td><td>Allowed for proclaimed offenders who abscond</td></tr></tbody></table>
      <div class="cp-note trap">A trial in absence is not allowed for every accused who simply fails to appear once. It is meant for proclaimed offenders who abscond.</div>
    `
  },
  15: {
    questext: "What is the maximum period of imprisonment that can be given in a summary trial under the Bharatiya Nagarik Suraksha Sanhita, whatever the punishment for the offence?",
    options: ["1 month", "3 months", "12 months", "24 months"],
    correct: "2",
    exptext: "✅ The maximum jail term in a summary trial is three months. 📌 Summary means short, and three months is short. ❌ 12 months is wrong because it is too long for a quick trial."
  },
  16: {
    questext: "The Bharatiya Nagarik Suraksha Sanhita allows a trial to go on in the absence of the accused in certain cases. This applies specifically to:",
    options: ["Any accused person who fails to appear", "Only foreign nationals", "Proclaimed offenders who abscond", "Accused persons who are gravely ill"],
    correct: "3",
    exptext: "✅ The provision applies to proclaimed offenders who abscond. 📌 A runaway does not stop the trial. ❌ Any accused who fails to appear is wrong because the rule is only for proclaimed offenders."
  },
  17: {
    type: "concept", icon: "💻", accent: "#8b5cf6", pauseTimer: true,
    title: "Technology in Courts",
    html: `
      <p class="cp-lead">The new law brings courts into the digital age. <u>Summons, warrants, hearings and witness statements can now use electronic means.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/9.png" alt="Four icons in a row: Electronic summons, Electronic warrant, Virtual hearing, Electronic r" data-caption="Four digital tools in the new procedure law: summons, warrants, hearings and testimony records." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/10.png" alt="A paper summons with two copies stacked and a stamp, next to a laptop showing a padlock an" data-caption="A summons is issued in duplicate, signed and sealed, or in an encrypted digital form." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Every summons issued by a court must be in writing, in duplicate, and signed and sealed by the presiding officer. It can also be sent in an encrypted digital form. The same idea applies to electronic warrants.</p>
      <table><thead><tr><th>Area</th><th>Technology used</th></tr></thead><tbody><tr><td>Summons</td><td>In duplicate, signed and sealed, or in encrypted digital form</td></tr><tr><td>Warrants</td><td>Electronic warrants</td></tr><tr><td>Hearings</td><td>Virtual court hearings</td></tr><tr><td>Evidence</td><td>Electronic recording of witness testimony</td></tr><tr><td>Aim</td><td>Reduce pending cases and improve access to justice</td></tr></tbody></table>
      <div class="cp-note trap">Technology is not forced in every part of the system. The law does not make artificial intelligence judgments, drone scanning of crime scenes or blockchain compulsory.</div>
      <div class="cp-note exam">The three electronic items to remember are electronic FIR, electronic summons and electronic warrants.</div>
    `
  },
  18: {
    questext: "As per the Bharatiya Nagarik Suraksha Sanhita, 2023, how should every summons issued by a court be made?",
    options: ["In duplicate, signed and sealed, or sent in encrypted digital form", "Only handwritten and sent by a personal messenger", "By spoken instructions from a court officer", "In a sealed envelope signed by any police officer"],
    correct: "1",
    exptext: "✅ A summons is made in duplicate, signed and sealed, or sent in encrypted digital form. 📌 Two copies, a seal, or a digital lock. ❌ Spoken instructions are wrong because a summons must be in writing."
  },
  19: {
    questext: "One of the key technological shifts in the Bharatiya Nagarik Suraksha Sanhita is the introduction of which of the following systems?",
    options: ["AI-based trial judgment generator", "Drone-based crime scene scanning", "Virtual-only courts for all offences", "Electronic FIR, electronic summons and electronic warrants"],
    correct: "4",
    exptext: "✅ The law brings in electronic FIR, summons and warrants. 📌 Three electronic papers. ❌ A virtual-only court for all offences is wrong because physical courts still work."
  },
  20: {
    questext: "What is one of the digital reforms included in the Bharatiya Nagarik Suraksha Sanhita for courts?",
    options: ["No trials allowed", "Online registration for judges", "Abolition of police reports", "Introduction of virtual court hearings"],
    correct: "4",
    exptext: "✅ Virtual court hearings were introduced. 📌 A court can meet on screen. ❌ Abolition of police reports is wrong because police reports are still part of the process."
  },
  21: {
    questext: "Consider the Assertion and the Reason.\n1. Assertion: The Bharatiya Nagarik Suraksha Sanhita, 2023 promotes electronic filing and virtual trials to speed up justice.\n2. Reason: The use of technology aims to reduce pending cases and improve access to justice.\nWhich of the following is correct?",
    options: ["Both Assertion and Reason are true, and the Reason is the correct explanation of the Assertion", "Both are true, but the Reason is not the correct explanation", "The Assertion is true, but the Reason is false", "The Assertion is false, but the Reason is true"],
    correct: "1",
    exptext: "✅ Both are true, and the Reason explains why technology is used. 📌 Technology leads to speed and access. ❌ Option 2 is wrong because the Reason does explain the Assertion."
  },
  22: {
    questext: "Which technological advance is explicitly included in the Bharatiya Nagarik Suraksha Sanhita, 2023 for faster justice?",
    options: ["Use of blockchain in contracts", "Live broadcast of trials", "Electronic recording of witness testimony", "Use of drones for crime scene inspection"],
    correct: "3",
    exptext: "✅ Witness testimony can be recorded by electronic means. 📌 Testimony goes digital. ❌ Drones are wrong because the law does not make them part of the trial process."
  },
  23: {
    type: "concept", icon: "🛡️", accent: "#84cc16", pauseTimer: true,
    title: "Witness Protection and Faster Trials",
    html: `
      <p class="cp-lead">A witness who is afraid will not speak the truth. <u>The new law asks each State to run a Witness Protection Scheme and speeds up trials through recording of statements.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/11.png" alt="A shield with a person inside it and the label Witness Protection Scheme, with a state gov" data-caption="A Witness Protection Scheme keeps witnesses safe so that they can speak without fear." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/12.png" alt="A video camera recording a person giving a statement, with the label Video recording of st" data-caption="Recording statements on video helps to speed up trials and keeps an exact record." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Witness protection means that the State protects a witness from threats. The law requires each State Government to prepare and notify such a scheme. Video recording of statements keeps an exact record, which also reduces disputes and delays.</p>
      <table><thead><tr><th>Measure</th><th>Purpose</th></tr></thead><tbody><tr><td>Witness Protection Scheme</td><td>Keeps witnesses safe from threat</td></tr><tr><td>Video recording of statements</td><td>Exact record, faster trial</td></tr><tr><td>Time limits and technology</td><td>Reduce delay in the trial</td></tr></tbody></table>
      <div class="cp-note trap">Witnesses are still required to give evidence. The law does not allow them to skip the trial, and it does not allow statements by text message.</div>
    `
  },
  24: {
    questext: "Which provision of the Bharatiya Nagarik Suraksha Sanhita strengthens witness protection during trial?",
    options: ["An anonymous jury system", "A Witness Protection Scheme prepared by each State Government", "Witnesses can record statements by text message", "Witnesses do not need to attend the trial"],
    correct: "2",
    exptext: "✅ Each State Government prepares a Witness Protection Scheme. 📌 Scheme means a plan to protect. ❌ An anonymous jury is wrong because India has no jury system."
  },
  25: {
    questext: "Which of the following changes has been introduced to ensure faster trials under the Bharatiya Nagarik Suraksha Sanhita?",
    options: ["Ban on legal representation", "Removal of judges", "Delay in filing charge sheets", "Video recording of statements"],
    correct: "4",
    exptext: "✅ Video recording of statements helps to speed up trials. 📌 Camera, clarity, speed. ❌ Delay in filing charge sheets is wrong because the new law tries to reduce delay."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a courtroom gavel, a laptop showing a video call and a calendar page with subtle gold lines" },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"District and Sessions Court building India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/1.png. a district court building where criminal cases are tried",
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/2.png": { t: "fig", about: "A pyramid of courts. Top: Court of Session. Middle: Judicial Magistrate of the First Class. Lower: Judicial Magistrate of the Second Class. Side box: Executive Magistrate." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/3.png": { t: "fig", about: "A horizontal timeline with three markers. Marker one: First hearing on charge. Marker two: 60 days, Charges framed by the Sessions Court. Marker three: End of arguments, then 30 days, extendable to 45, Judgment." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/4.png": { t: "fig", about: "A judge's desk with a calendar showing 30 days, and a small tag labelled extendable to 45 days." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/5.png": { t: "fig", about: "Two people at a table. One labelled Accused: Pleads guilty. The other labelled Prosecution and victim: Agree to a lighter punishment. A court seal above." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/6.png": { t: "fig", about: "A calendar with 30 days marked and an arrow from Charge framed to Plea application, with the label Section 290." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/7.png": { t: "fig", about: "A stopwatch next to a small file labelled Petty case, with the label Summary trial, maximum imprisonment 3 months." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/8.png": { t: "fig", about: "An empty chair in a courtroom with a label Proclaimed offender absconding, and a judge continuing the trial." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/9.png": { t: "fig", about: "Four icons in a row: Electronic summons, Electronic warrant, Virtual hearing, Electronic record of testimony." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/10.png": { t: "fig", about: "A paper summons with two copies stacked and a stamp, next to a laptop showing a padlock and the label Encrypted digital form." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/11.png": { t: "fig", about: "A shield with a person inside it and the label Witness Protection Scheme, with a state government building beside it." },
  "images/General_Awareness/Polity/BNSS_Trial_Courts_and_Technology/12.png": { t: "fig", about: "A video camera recording a person giving a statement, with the label Video recording of statements." }
});

/* CHANGE LOG
   - Summary trials: the maximum imprisonment that can be passed in a summary trial is three months, and the scope of summary trials has been widened, not limited.
   - Judgment must be pronounced within 30 days of the end of arguments, extendable to 45 days for recorded reasons.
   - Witness protection is provided through a Witness Protection Scheme prepared by each State Government.
   - Plea bargaining was introduced in the Code of Criminal Procedure by the 2005 amendment and continues in the Bharatiya Nagarik Suraksha Sanhita.
*/
