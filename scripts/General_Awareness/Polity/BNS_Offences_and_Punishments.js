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

/* Field: General_Awareness · Subject: Polity · Chapter: BNS_Offences_and_Punishments · 7 concept pages (+ overview) · 23 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "⚖️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Offences and Punishments in the Bharatiya Nyaya Sanhita",
    thumb: {
      image: "images/General_Awareness/Polity/BNS_Offences_and_Punishments/thumbnail.png",
      banner: "SSC CGL 2026",
      line1: "BNS OFFENCES",
      line2: "PUNISHMENTS",
      line3: "SECTION NUMBERS",
      badge: "PART 2",
      ribbon: "SEDITION • LYNCHING • COMMUNITY SERVICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "BNS Offences and Punishments | Sedition, Mob Lynching, Community Service | SSC CGL",
      altTitles: ["BNS Section Numbers 111 112 113 152 103 106 Trick", "New Punishments in Bharatiya Nyaya Sanhita for SSC"],
      description: "The Bharatiya Nyaya Sanhita brought new crimes and new punishments. In this class you learn the important section numbers and punishment limits in simple words.\n\n📌 IN THIS CLASS\n✅ Section 152 and terrorist act\n✅ Organised crime\n✅ Mob lynching and hit and run\n✅ Community service and fines\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 State offences\n00:00 Organised crime\n00:00 Lynching and hit and run\n00:00 Women and children\n00:00 Community service\n00:00 Fines and food\n00:00 Abetment\n\n👍 Like, share, subscribe.\n\n#SSCCGL #BNS #Polity",
      tags: ["bns offences", "bns punishments", "bns section 152", "bns section 113", "bns section 111", "bns section 103", "bns section 106", "sedition removed", "mob lynching bns", "organised crime bns", "community service punishment", "hit and run bns", "bharatiya nyaya sanhita", "bns for ssc cgl", "bns mcq", "ssc cgl polity", "ssc cgl general awareness", "new criminal laws", "bns 2023 sections", "ipc 124a sedition", "ipc 377 removed", "bns defamation", "bns default imprisonment", "bns abetment", "bns general exceptions", "food safety act 2006", "full class"],
      hashtags: ["SSCCGL", "BNS", "Polity"],
      thumbText: "BNS OFFENCES AND PUNISHMENTS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "⚖️ New class is live: BNS offences and punishments. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 State offences\n00:00 Organised crime\n00:00 Lynching and hit and run\n00:00 Women and children\n00:00 Community service\n00:00 Fines and food\n00:00 Abetment",
      playlist: "SSC CGL Polity — New Criminal Laws"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the new crimes and new punishments in the Bharatiya Nyaya Sanhita</u>. Section numbers and punishment limits from this chapter are asked again and again in exams.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>7</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>23</b><span>Questions</span></div>
        <div class="cp-stat"><b>~37 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Offences Against the State and Terrorism</b><br>What replaced sedition, and how a terrorist act is now defined.</li>
        <li><b>Organised Crime</b><br>What organised crime and petty organised crime mean, and their section numbers.</li>
        <li><b>Mob Lynching and Hit and Run</b><br>The punishment for these two serious offences.</li>
        <li><b>Offences Against Women and Children</b><br>Which chapter covers them and the new strict punishments.</li>
        <li><b>Community Service and Other New Punishments</b><br>How the new law keeps small offenders out of jail.</li>
        <li><b>Fines and Food Adulteration</b><br>Jail terms for not paying a fine, and the punishment for adulterated food.</li>
        <li><b>Abetment and General Exceptions</b><br>Who is liable for helping a crime, and when an act is not a crime.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Exam setters love numbers such as section numbers, years of jail and the count of offences. If you learn the pairs in this class, many questions become direct marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🛡️", accent: "#ef4444", pauseTimer: true,
    title: "Offences Against the State and Terrorism",
    html: `
      <p class="cp-lead">Some crimes threaten the country itself. <u>The Bharatiya Nyaya Sanhita removed the old offence of sedition and added Section 152, which punishes acts that endanger the sovereignty, unity and integrity of India.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/1.png" alt="Indian national flag Red Fort Delhi photo" data-caption="The Indian flag at the Red Fort, a symbol of the unity of the country." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/2.png" alt="Two boxes side by side. Left box labelled Old law: Sedition, Section 124A of the Indian Pe" data-caption="Sedition was removed and Section 152 was added in its place." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/3.png" alt="A shield made of three bricks labelled Sovereignty, Unity, Integrity." data-caption="A shield of three bricks that Section 152 protects: sovereignty, unity and integrity." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Sovereignty means that India governs itself and no outside power rules it. Unity means that the country stays together, and integrity means that its territory stays whole. Section 152 punishes acts that harm these three things.</p>
      <table><thead><tr><th>Subject</th><th>Old law</th><th>New law</th></tr></thead><tbody><tr><td>Sedition</td><td>Section 124A of the Indian Penal Code</td><td>Removed</td></tr><tr><td>Acts endangering sovereignty, unity and integrity</td><td>No such section</td><td>Section 152</td></tr><tr><td>Terrorist act</td><td>Not defined in the penal code</td><td>Section 113 defines it</td></tr><tr><td>Unnatural offences</td><td>Section 377 of the Indian Penal Code</td><td>No matching section in the new law</td></tr></tbody></table>
      <div class="cp-note trap">Section 152 is not about general public unrest, hate speech or defamation. It is about acts that endanger the sovereignty, unity and integrity of India.</div>
      <div class="cp-note exam">Learn the pair: Section 152 for the unity of the country and Section 113 for a terrorist act.</div>
    `
  },
  3: {
    questext: "What does Section 152 of the Bharatiya Nyaya Sanhita, 2023 focus on, in place of the old idea of sedition?",
    options: ["Acts causing public unrest and disturbance", "Acts endangering the sovereignty, unity and integrity of India", "Crimes of hate speech and defamation", "Crimes against the property of the government"],
    correct: "2",
    exptext: "✅ Section 152 punishes acts that endanger the sovereignty, unity and integrity of India. 📌 Remember three words: sovereignty, unity, integrity. ❌ Public unrest is wrong because the section is about threats to the country, not about every disturbance."
  },
  4: {
    questext: "Which colonial-era offence was removed from the Bharatiya Nyaya Sanhita and replaced with a new offence linked to the security of the country?",
    options: ["Sedition", "Treason", "Riot", "Blasphemy"],
    correct: "1",
    exptext: "✅ Sedition under Section 124A of the Indian Penal Code was removed, and Section 152 took its place in new form. 📌 Old name out, new section in. ❌ Riot is wrong because rioting is still an offence in the new law."
  },
  5: {
    questext: "Which of the following is a new offence defined in the Bharatiya Nyaya Sanhita, 2023?",
    options: ["Criminal intimidation", "Adultery", "Terrorist act", "Sedition"],
    correct: "3",
    exptext: "✅ A terrorist act is defined for the first time in Section 113 of the new law. 📌 The old penal code had no section for terrorism. ❌ Criminal intimidation is wrong because it was already an offence in the old code, and sedition was removed."
  },
  6: {
    questext: "What did Section 377 of the old Indian Penal Code deal with?",
    options: ["Triple talaq", "Surrogacy", "Entry of women into temples", "Unnatural offences"],
    correct: "4",
    exptext: "✅ Section 377 dealt with unnatural offences, and the new law has no matching section. 📌 Number 377 means unnatural offences. ❌ Triple talaq is wrong because it was dealt with by a separate law, not by the penal code."
  },
  7: {
    type: "concept", icon: "🕸️", accent: "#0ea5e9", pauseTimer: true,
    title: "Organised Crime and Petty Organised Crime",
    html: `
      <p class="cp-lead">One person stealing is a small crime, but a gang that works again and again is a bigger danger. <u>The new law names organised crime in Section 111 and petty organised crime in Section 112.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/4.png" alt="A network diagram. A central circle labelled Crime syndicate connected to four smaller cir" data-caption="A crime syndicate links many members who commit serious crimes together." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/5.png" alt="Comparison of two boxes. Box one labelled Section 111 Organised crime: serious continuing " data-caption="Section 111 covers serious organised crime and Section 112 covers petty organised crime." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Organised crime means continuing unlawful activity, such as kidnapping, robbery, extortion or contract killing, done by a person or a group acting for a crime syndicate. A crime syndicate is a group of two or more people who work together again and again to commit such crimes.</p>
      <table><thead><tr><th>Section</th><th>Offence</th><th>Example</th></tr></thead><tbody><tr><td>111</td><td>Organised crime</td><td>Contract killing, large scale drug trafficking, extortion by a syndicate</td></tr><tr><td>112</td><td>Petty organised crime</td><td>Theft committed by a gang</td></tr><tr><td>113</td><td>Terrorist act</td><td>An act meant to threaten the unity or security of the country</td></tr></tbody></table>
      <div class="cp-note trap">A terrorist act is not a petty organised crime. Terrorism has its own Section 113, and it is treated as much more serious.</div>
      <div class="cp-note exam">Number order: 111 is organised crime, 112 is petty organised crime, and 113 is a terrorist act.</div>
    `
  },
  8: {
    questext: "Organised crime is recognised as an offence in the Bharatiya Nyaya Sanhita when it is committed on behalf of which of the following?",
    options: ["A crime syndicate", "A trade association", "A registered charity", "A public sector company"],
    correct: "1",
    exptext: "✅ Organised crime means continuing crime done on behalf of a crime syndicate. 📌 The word organised points to a gang. ❌ A trade association is wrong because lawful groups are not syndicates."
  },
  9: {
    questext: "Which of the following may fall under petty organised crime in the Bharatiya Nyaya Sanhita?",
    options: ["A terrorist act", "Theft committed by a gang", "Large scale drug trafficking", "Murder for hire"],
    correct: "2",
    exptext: "✅ Theft by a gang is a small crime done in an organised way, so it is petty organised crime. 📌 Small crime plus a gang means Section 112. ❌ Murder for hire is wrong because it is a serious organised crime under Section 111."
  },
  10: {
    questext: "Consider the following statements about the Bharatiya Nyaya Sanhita:\n1. Section 111 deals with organised crime.\n2. Section 113 deals with a terrorist act.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. Section 111 is organised crime and Section 113 is a terrorist act. 📌 Think of the run 111, 112, 113. ❌ Choosing only one statement is wrong because neither is false."
  },
  11: {
    type: "concept", icon: "👥", accent: "#f97316", pauseTimer: true,
    title: "Mob Lynching and Hit and Run",
    html: `
      <p class="cp-lead">Two modern problems got their own sections. <u>Mob lynching is punished with life imprisonment or death under Section 103(2), and hit and run is punished with up to ten years of jail and a fine under Section 106(2).</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/6.png" alt="A group of five stick figures surrounding one figure, with a label Five or more persons an" data-caption="Mob lynching means murder by a group of five or more people on identity grounds." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/7.png" alt="A road with a car leaving the scene and a warning sign. Labels: Rash and negligent driving" data-caption="The hit and run offence: death caused and the driver fails to report it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Mob lynching means murder by a group of five or more persons acting together on grounds such as race, caste, community, sex, place of birth, language or personal belief. Every member of the group can be punished.</p>
      <table><thead><tr><th>Offence</th><th>Section</th><th>Punishment</th></tr></thead><tbody><tr><td>Murder by a mob on identity grounds</td><td>103(2)</td><td>Death or life imprisonment, and a fine</td></tr><tr><td>Hit and run causing death by rash and negligent driving</td><td>106(2)</td><td>Imprisonment up to 10 years and a fine</td></tr></tbody></table>
      <p class="cp-lead">In a hit and run case the driver causes death by rash and negligent driving and then runs away without telling a police officer or a Magistrate. The longer punishment is given because the driver also leaves the victim without help.</p>
      <div class="cp-note trap">Do not mix the punishments. Mob lynching can lead to death or life imprisonment, but hit and run leads to jail up to ten years and a fine.</div>
    `
  },
  12: {
    questext: "What is the punishment for murder committed by a mob on specified identity grounds under the Bharatiya Nyaya Sanhita?",
    options: ["Imprisonment up to seven years", "Imprisonment up to ten years", "Community service", "Life imprisonment or death"],
    correct: "4",
    exptext: "✅ Murder by a mob on identity grounds is punished with death or life imprisonment under Section 103(2). 📌 Murder by a mob is treated like the most serious murder. ❌ Imprisonment up to ten years is wrong because that is the limit for hit and run."
  },
  13: {
    questext: "Under Section 106(2) of the Bharatiya Nyaya Sanhita, what is the maximum punishment if a driver causes death by rash and negligent driving and fails to inform a police officer or a Magistrate?",
    options: ["Life imprisonment", "Imprisonment up to 5 years and a fine", "Imprisonment up to 10 years and a fine", "Imprisonment up to 7 years and a fine"],
    correct: "3",
    exptext: "✅ The maximum punishment is imprisonment up to ten years and a fine. 📌 Ten years for running away. ❌ Life imprisonment is wrong because it is for mob lynching, not for hit and run."
  },
  14: {
    questext: "Which of the following offences has been newly and clearly defined in the Bharatiya Nyaya Sanhita, 2023?",
    options: ["Theft", "Mob lynching", "Defamation", "Cheating"],
    correct: "2",
    exptext: "✅ Mob lynching is clearly defined as a separate offence in the new law. 📌 Theft, cheating and defamation were already in the old code. ❌ Defamation is wrong because the old code already had it, and the new law only added community service as a punishment."
  },
  15: {
    type: "concept", icon: "👩", accent: "#db2777", pauseTimer: true,
    title: "Offences Against Women and Children",
    html: `
      <p class="cp-lead">The new law gives a separate chapter to crimes against women and children. <u>Chapter V of the Bharatiya Nyaya Sanhita deals with offences against woman and child, and it has very strict punishments.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/8.png" alt="A book with its Chapter V page open. Heading: Chapter V Offences against woman and child. " data-caption="Chapter V of the Bharatiya Nyaya Sanhita covers offences against women and children." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/9.png" alt="A simple ladder of punishment. Bottom rung: Minimum 3 years, hiring a child to commit an o" data-caption="A ladder showing the rise of punishment for crimes against women and children." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The new law added death as a possible punishment for the gang rape of a woman below 18 years of age. The other punishment is imprisonment for life, which means the rest of the natural life of the person.</p>
      <table><thead><tr><th>Offence</th><th>Section</th><th>Punishment</th></tr></thead><tbody><tr><td>Gang rape of a woman under 18 years</td><td>70(2)</td><td>Imprisonment for life or death</td></tr><tr><td>Hiring or engaging a child to commit an offence</td><td>95</td><td>Minimum 3 years, up to 10 years, and a fine</td></tr></tbody></table>
      <p class="cp-lead">Hiring or engaging a child to commit an offence means that an adult uses a child to commit a crime. The law gives a minimum jail term, so the court cannot give a very light punishment.</p>
      <div class="cp-note exam">Chapter V is the chapter of the new law about women and children. Options such as Chapter III, VII and IX are the usual wrong choices.</div>
    `
  },
  16: {
    questext: "Which chapter of the Bharatiya Nyaya Sanhita focuses on offences against woman and child?",
    options: ["Chapter V", "Chapter III", "Chapter VII", "Chapter IX"],
    correct: "1",
    exptext: "✅ Chapter V deals with offences against woman and child. 📌 Five for women and children. ❌ Chapter VII is wrong because it covers a different subject, offences against the State and the armed forces."
  },
  17: {
    questext: "Which new punishment provision was added in the Bharatiya Nyaya Sanhita for the gang rape of a woman under 18 years of age?",
    options: ["Fine only", "Imprisonment up to 5 years", "Imprisonment up to 10 years", "Imprisonment for life or death"],
    correct: "4",
    exptext: "✅ The punishment is imprisonment for life or death. 📌 The younger the victim, the stricter the punishment. ❌ Imprisonment up to ten years is wrong because it is far below the real punishment."
  },
  18: {
    questext: "Which offence is punishable with a minimum imprisonment of 3 years, extendable up to 10 years, along with a fine?",
    options: ["Kidnapping a minor", "Using a child for begging", "Hiring or engaging a child to commit an offence", "Leaving a child under 12 years"],
    correct: "3",
    exptext: "✅ Hiring or engaging a child to commit an offence carries three to ten years and a fine. 📌 Three years is the lowest, ten the highest. ❌ Kidnapping a minor is wrong because it has a different punishment."
  },
  19: {
    type: "concept", icon: "🤝", accent: "#14b8a6", pauseTimer: true,
    title: "Community Service and Other New Punishments",
    html: `
      <p class="cp-lead">Not every wrong needs a jail cell. <u>The new law adds community service as a punishment for petty offences, so that small offenders can stay out of prison.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/10.png" alt="A person in a bright vest picking up litter in a park, with a label Community service and " data-caption="Community service means useful work for society instead of time in jail." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/11.png" alt="Four tall bars labelled Offences with higher imprisonment 33, Higher fines 83, Mandatory m" data-caption="A chart of how many offences have stricter terms, fines, minimum punishments or community service." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Community service is unpaid work that benefits society. It is meant for six petty offences, and it reduces the number of people sent to jail for small wrongs.</p>
      <table><thead><tr><th>Change</th><th>Number of offences</th></tr></thead><tbody><tr><td>Increased imprisonment terms</td><td>33</td></tr><tr><td>Increased fines</td><td>83</td></tr><tr><td>Mandatory minimum punishment</td><td>23</td></tr><tr><td>Community service introduced</td><td>6</td></tr></tbody></table>
      <p class="cp-lead">Defamation now carries simple imprisonment up to two years, or a fine, or both, or community service. Drunken misconduct in public, which was punished with jail up to 24 hours or a fine up to 10 rupees under Section 510 of the old Indian Penal Code, is also dealt with by community service in the new law.</p>
      <div class="cp-note trap">Do not think that community service is the only punishment for defamation. It is an option, and the court can also give a fine or jail.</div>
      <div class="cp-note exam">Learn the four numbers together: 33, 83, 23 and 6. The number 33 is for increased imprisonment terms.</div>
    `
  },
  20: {
    questext: "What new form of punishment introduced by the Bharatiya Nyaya Sanhita aims to keep convicts out of prison for minor offences?",
    options: ["Life imprisonment for minor offences", "Community service", "Death for lesser crimes", "Fine and retribution"],
    correct: "2",
    exptext: "✅ Community service is the new punishment for petty offences. 📌 Useful work in place of jail. ❌ Fine and retribution is wrong because fines already existed and retribution is not a new punishment."
  },
  21: {
    questext: "What punishment does the Bharatiya Nyaya Sanhita prescribe for defamation?",
    options: ["Life imprisonment", "Imprisonment up to five years", "A fine only", "Simple imprisonment up to two years, a fine, both, or community service"],
    correct: "4",
    exptext: "✅ Defamation can be punished with up to two years of simple imprisonment, a fine, both, or community service. 📌 Community service is the new choice. ❌ Five years is wrong because the maximum jail term is only two years."
  },
  22: {
    questext: "How many offences in the Bharatiya Nyaya Sanhita, 2023 now carry increased imprisonment terms?",
    options: ["33", "43", "63", "13"],
    correct: "1",
    exptext: "✅ Increased imprisonment terms apply to 33 offences. 📌 The number 83 belongs to fines and 23 to mandatory minimum punishments. ❌ 63 is wrong because it matches none of the changes."
  },
  23: {
    questext: "According to Section 510 of the old Indian Penal Code, a drunken person who misconducts himself in public could be punished with simple imprisonment up to twenty-four hours or a fine of up to how many rupees?",
    options: ["500 rupees", "100 rupees", "10 rupees", "1,000 rupees"],
    correct: "3",
    exptext: "✅ The fine could extend only to 10 rupees, a very small amount from old times. 📌 Old punishments were small, and the new law uses community service for such cases. ❌ 100 and 1,000 rupees are wrong because they are far larger than the old limit."
  },
  24: {
    questext: "Consider the Assertion and the Reason.\n1. Assertion: The Bharatiya Nyaya Sanhita includes a provision for community service as a punishment.\n2. Reason: This reform aims to reduce jail time by using community service for petty offences.\nWhich of the following is correct?",
    options: ["Both Assertion and Reason are true, and the Reason is the correct explanation of the Assertion", "Both are true, but the Reason is not the correct explanation", "The Assertion is true, but the Reason is false", "The Assertion is false, but the Reason is true"],
    correct: "1",
    exptext: "✅ Both are true, and the Reason explains the Assertion, because community service keeps petty offenders out of jail. 📌 Cause and effect match. ❌ Option 2 is wrong because the Reason does explain why the provision exists."
  },
  25: {
    type: "concept", icon: "💰", accent: "#a855f7", pauseTimer: true,
    title: "Fines and Food Adulteration",
    html: `
      <p class="cp-lead">A fine must be paid, but what if a person cannot pay? <u>The law sets a limit on the jail term that can be given for failing to pay a fine, and the limit grows as the fine grows.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/12.png" alt="A staircase with three steps. Step one: Fine up to 5,000 rupees, 2 months. Step two: Fine " data-caption="Longer default jail terms apply as the amount of fine goes up." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/13.png" alt="packaged food adulteration inspection India photo" data-caption="A food safety officer checking food samples for adulteration in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Fine amount</th><th>Maximum default imprisonment</th></tr></thead><tbody><tr><td>Not more than 5,000 rupees</td><td>2 months</td></tr><tr><td>Not more than 10,000 rupees</td><td>4 months</td></tr><tr><td>Any other case</td><td>1 year</td></tr></tbody></table>
      <p class="cp-lead">Default imprisonment is the jail term served by a person who does not pay a fine. It is a simple imprisonment, which means no hard labour.</p>
      <p class="cp-lead">Adulteration of food or drink meant for sale is also an offence in the Bharatiya Nyaya Sanhita, with imprisonment up to six months. A stronger special law covers unsafe food: the Food Safety and Standards Act, 2006 gives up to life imprisonment in the most serious cases.</p>
      <div class="cp-note trap">The old Prevention of Food Adulteration Act, 1954 was replaced by the Food Safety and Standards Act, 2006. Do not choose the old Act.</div>
      <div class="cp-note exam">A special law can give a bigger punishment than the penal code, so the penal code is not always the strongest law on a subject.</div>
    `
  },
  26: {
    questext: "Under the Bharatiya Nyaya Sanhita, 2023, what is the maximum term of simple imprisonment if a person fails to pay a fine that does not exceed 10,000 rupees?",
    options: ["Two months", "Four months", "Six months", "One year"],
    correct: "2",
    exptext: "✅ A fine up to 10,000 rupees means a maximum default jail term of four months. 📌 Two months for 5,000, four months for 10,000. ❌ Two months is wrong because it applies only to fines up to 5,000 rupees."
  },
  27: {
    questext: "Adulteration of food or drink for sale is punishable with up to six months of imprisonment under the penal law. Which special law gives a punishment up to life imprisonment for unsafe food?",
    options: ["Prevention of Food Adulteration Act, 1954", "Food Safety and Standards Act, 2006", "Essential Commodities Act, 1955", "Consumer Protection Act, 2019"],
    correct: "2",
    exptext: "✅ The Food Safety and Standards Act, 2006 gives punishment up to life imprisonment in serious cases. 📌 The 2006 Act is the modern food law. ❌ The 1954 Act is wrong because it was replaced."
  },
  28: {
    type: "concept", icon: "🧩", accent: "#84cc16", pauseTimer: true,
    title: "Abetment and General Exceptions",
    html: `
      <p class="cp-lead">Helping a crime can be a crime too, and some acts that look wrong are not crimes at all. <u>An abettor is punished along with the offender, but acts done in good faith or under a lawful duty are protected.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/14.png" alt="A diagram with three arrows pointing to a central box labelled Abetment. The arrows are la" data-caption="Three ways to abet a crime: instigating, conspiring, and intentionally helping." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/BNS_Offences_and_Punishments/15.png" alt="Two panels. Panel one: a soldier obeying a lawful order, label No offence. Panel two: a su" data-caption="Examples of acts that are not offences because they are done under duty or in good faith." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Abetment is defined in Section 45 of the Bharatiya Nyaya Sanhita, and the person who abets is an abettor under Section 46. An abettor is a person who instigates the offence, joins a conspiracy for it, or intentionally helps in it. The abettor does not need to be present at the scene.</p>
      <table><thead><tr><th>Idea</th><th>Meaning</th><th>Result</th></tr></thead><tbody><tr><td>Abetment</td><td>Instigating, conspiring or intentionally aiding a crime</td><td>The abettor is liable</td></tr><tr><td>Act under lawful order</td><td>A soldier or officer follows a lawful order or a duty of law</td><td>No offence</td></tr><tr><td>Act in good faith for benefit</td><td>An act done honestly to help a person, such as an urgent operation</td><td>No offence</td></tr></tbody></table>
      <div class="cp-note trap">Only the person who directly commits the crime is not the only one who can be held liable. Helpers and instigators are also punished.</div>
      <div class="cp-note exam">The key words for General Exceptions are good faith and lawful duty.</div>
    `
  },
  29: {
    questext: "Under the Bharatiya Nyaya Sanhita, 2023, who can be held liable for abetment of an offence?",
    options: ["Only a person who helps physically", "Anyone who instigates, conspires or intentionally aids the offence", "Only persons present at the scene", "Only the person who directly commits the crime"],
    correct: "2",
    exptext: "✅ Anyone who instigates, joins a conspiracy or intentionally aids an offence is an abettor. 📌 Think of instigate, conspire, aid. ❌ Only a person present at the scene is wrong because an abettor can be far away."
  },
  30: {
    questext: "A soldier fires on a mob in obedience to the lawful order of his superior officer and in line with the law. Has he committed an offence?",
    options: ["No, because an act done in obedience to a lawful order under the law is not an offence", "Yes, because he could have disobeyed", "Yes, because violence is always punishable", "Yes, because he fired on citizens"],
    correct: "1",
    exptext: "✅ An act done under a lawful order and in line with the law is not an offence. 📌 Lawful duty means protection. ❌ Yes, because he could have disobeyed, is wrong because the law protects a person who follows a lawful order."
  },
  31: {
    questext: "A person, in good faith and for the benefit of a child, allows a surgeon to perform a risky operation without the child's consent, knowing that it may cause death. What is the legal position?",
    options: ["The person is guilty of grievous hurt", "The person is guilty of culpable homicide", "The person is not guilty, because the act was done in good faith for the child's benefit", "The person is liable for endangering a minor's life"],
    correct: "3",
    exptext: "✅ The person is not guilty, because the act was done in good faith for the child's benefit and not to cause harm. 📌 Honest help is protected. ❌ Culpable homicide is wrong because there was no intention to cause death."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a golden gavel, a pair of scales of justice and a closed law book with subtle gold section-sign symbols" },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian national flag Red Fort Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/BNS_Offences_and_Punishments/1.png. the tricolour flying at the Red Fort",
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/2.png": { t: "fig", about: "Two boxes side by side. Left box labelled Old law: Sedition, Section 124A of the Indian Penal Code, with a cross mark. Right box labelled New law: Section 152, Acts endangering sovereignty, unity and integrity of India, with a tick mark." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/3.png": { t: "fig", about: "A shield made of three bricks labelled Sovereignty, Unity, Integrity." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/4.png": { t: "fig", about: "A network diagram. A central circle labelled Crime syndicate connected to four smaller circles labelled Kidnapping, Extortion, Cyber crime, Contract killing." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/5.png": { t: "fig", about: "Comparison of two boxes. Box one labelled Section 111 Organised crime: serious continuing crimes by a syndicate. Box two labelled Section 112 Petty organised crime: small crimes such as theft by a gang." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/6.png": { t: "fig", about: "A group of five stick figures surrounding one figure, with a label Five or more persons and a label Murder on grounds such as race, caste, language." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/7.png": { t: "fig", about: "A road with a car leaving the scene and a warning sign. Labels: Rash and negligent driving, Death caused, Fails to report to police officer or Magistrate, Up to 10 years and fine." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/8.png": { t: "fig", about: "A book with its Chapter V page open. Heading: Chapter V Offences against woman and child. Three small icons: a woman, a child, a scale." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/9.png": { t: "fig", about: "A simple ladder of punishment. Bottom rung: Minimum 3 years, hiring a child to commit an offence. Top rung: Life imprisonment or death, gang rape of a woman under 18." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/10.png": { t: "fig", about: "A person in a bright vest picking up litter in a park, with a label Community service and a small crossed-out jail door." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/11.png": { t: "fig", about: "Four tall bars labelled Offences with higher imprisonment 33, Higher fines 83, Mandatory minimum punishment 23, Community service 6." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/12.png": { t: "fig", about: "A staircase with three steps. Step one: Fine up to 5,000 rupees, 2 months. Step two: Fine up to 10,000 rupees, 4 months. Step three: Any other fine, 1 year." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"packaged food adulteration inspection India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/BNS_Offences_and_Punishments/13.png. a food safety officer checking food samples",
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/14.png": { t: "fig", about: "A diagram with three arrows pointing to a central box labelled Abetment. The arrows are labelled Instigates, Conspires, Intentionally aids." },
  "images/General_Awareness/Polity/BNS_Offences_and_Punishments/15.png": { t: "fig", about: "Two panels. Panel one: a soldier obeying a lawful order, label No offence. Panel two: a surgeon operating to save a child, label Good faith, no offence." }
});

/* CHANGE LOG
   - Section 152 of the Bharatiya Nyaya Sanhita covers acts endangering the sovereignty, unity and integrity of India; sedition (Section 124A of the Indian Penal Code) was removed.
   - Hiring or engaging a child to commit an offence is placed under the Bharatiya Nyaya Sanhita (Section 95), not the Bharatiya Nagarik Suraksha Sanhita.
   - The claim that the new law makes rape gender neutral was left out, because the offence of rape in the new law still treats a woman as the victim.
   - Default imprisonment for non-payment of fine: two months up to 5,000 rupees, four months up to 10,000 rupees, and one year in other cases.
   - Numbers of offences: imprisonment increased in 33 offences, fines increased in 83 offences, mandatory minimum punishment in 23 offences, and community service in 6 offences.
*/
