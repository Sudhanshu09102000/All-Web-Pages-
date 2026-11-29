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

/* Field: General_Awareness · Subject: Polity · Chapter: Bharatiya_Sakshya_Adhiniyam · 5 concept pages (+ overview) · 14 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "📑", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — The Bharatiya Sakshya Adhiniyam, 2023",
    thumb: {
      image: "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/thumbnail.png",
      banner: "SSC CGL 2026",
      line1: "BSA 2023",
      line2: "EVIDENCE LAW",
      line3: "DIGITAL PROOF",
      badge: "PART 5",
      ribbon: "DOCUMENT • PRIMARY EVIDENCE • ADMISSION",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Bharatiya Sakshya Adhiniyam 2023 | BSA Complete Class | SSC CGL Polity",
      altTitles: ["BSA 2023 Digital Evidence Explained Simply", "Evidence Act Replaced: BSA 170 Sections 12 Chapters"],
      description: "The Bharatiya Sakshya Adhiniyam replaced the Indian Evidence Act of 1872. In this class you learn its scope, documents, electronic records, primary evidence, admissions and the main digital reform in simple words.\n\n📌 IN THIS CLASS\n✅ Scope and structure\n✅ Documents and electronic records\n✅ Primary evidence\n✅ Admissions and confessions\n✅ Digital and forensic reforms\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Scope\n00:00 Documents\n00:00 Primary evidence\n00:00 Admissions\n00:00 Digital reforms\n\n👍 Like, share, subscribe.\n\n#SSCCGL #BSA #Polity",
      tags: ["bharatiya sakshya adhiniyam", "bsa 2023", "bsa for ssc cgl", "evidence act replaced", "indian evidence act 1872", "digital evidence bsa", "electronic records bsa", "primary evidence bsa", "admission bsa", "confession police bsa", "bsa 170 sections", "bsa 12 chapters", "bsa chapter 5", "bsa mcq", "new criminal laws", "ssc cgl polity", "ssc cgl general awareness", "evidence law gk", "document meaning bsa", "forensic evidence law", "courts martial evidence", "ssc chsl polity", "ssc mts gk", "railway ntpc polity", "banking polity gk", "Polity class"],
      hashtags: ["SSCCGL", "BSA", "Polity"],
      thumbText: "BHARATIYA SAKSHYA ADHINIYAM",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "📑 New class is live: Bharatiya Sakshya Adhiniyam, 2023. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Scope\n00:00 Documents\n00:00 Primary evidence\n00:00 Admissions\n00:00 Digital reforms",
      playlist: "SSC CGL Polity — New Criminal Laws"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the new law of evidence</u>. It tells a court what can be used as proof, and it now accepts digital proof in a big way.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>5</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>14</b><span>Questions</span></div>
        <div class="cp-stat"><b>~24 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Scope and Structure of the Adhiniyam</b><br>Where the law applies, where it does not, and how many chapters and sections it has.</li>
        <li><b>Documents and Electronic Records</b><br>What counts as a document, including emails and phone messages.</li>
        <li><b>Primary Evidence</b><br>The best kind of proof, and what is not primary evidence.</li>
        <li><b>Admissions and Confessions</b><br>What an admission is, and why a confession to the police is not freely allowed.</li>
        <li><b>Digital and Forensic Reforms</b><br>The main reform of the new law and its link with science and technology.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> The Bharatiya Sakshya Adhiniyam is the third of the three new laws, and questions on it are short and direct. Digital evidence is the idea that is asked most often.</div>
    `
  },
  2: {
    type: "concept", icon: "📚", accent: "#ef4444", pauseTimer: true,
    title: "Scope and Structure of the Adhiniyam",
    html: `
      <p class="cp-lead">Evidence is the proof that a court uses to decide a case. <u>The Bharatiya Sakshya Adhiniyam (BSA), 2023 replaced the Indian Evidence Act, 1872 and has 170 sections in 12 chapters.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/1.png" alt="A scale with an old book labelled Indian Evidence Act 1872 on the left and a new book labe" data-caption="The Bharatiya Sakshya Adhiniyam replaced the old Indian Evidence Act of 1872." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/2.png" alt="Two boxes. Box one labelled Applies to: Courts, including Courts-martial. Box two labelled" data-caption="Where the law applies and where it does not." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Adhiniyam applies to proceedings before courts, and this includes Courts-martial, which are military courts. It does not apply to affidavits, which are written sworn statements, or to arbitration, which is a private way of settling a dispute.</p>
      <table><thead><tr><th>Point</th><th>Detail</th></tr></thead><tbody><tr><td>Replaced law</td><td>Indian Evidence Act, 1872</td></tr><tr><td>Number of chapters and sections</td><td>12 chapters and 170 sections</td></tr><tr><td>Old law</td><td>11 chapters and 167 sections</td></tr><tr><td>Applies to</td><td>Courts, including Courts-martial</td></tr><tr><td>Does not apply to</td><td>Affidavits and arbitration</td></tr><tr><td>Pending cases</td><td>Cases already begun continue under the old Act</td></tr></tbody></table>
      <div class="cp-note trap">Do not think that the law excludes Courts-martial. It includes them. The excluded items are affidavits and arbitration.</div>
      <div class="cp-note exam">The correct name is Adhiniyam. Bharatiya Sakshya Sanhita is a name that does not exist.</div>
    `
  },
  3: {
    questext: "Consider the following statements about the Bharatiya Sakshya Adhiniyam, 2023:\n1. The Act applies to courts, including Courts-martial, but excludes affidavits and arbitration.\n2. The word Document includes emails, server logs and smartphone messages.\n3. Confessions to police officers are admissible without any restriction.\n4. The Indian Evidence Act, 1872 is repealed, but pending cases follow the old law.\nWhich of the statements given above are correct?",
    options: ["1, 2 and 3 only", "1, 2 and 4 only", "2, 3 and 4 only", "1, 2, 3 and 4"],
    correct: "2",
    exptext: "✅ Statements 1, 2 and 4 are correct. 📌 Police confessions are not freely allowed. ❌ Statement 3 is wrong because a confession made to a police officer cannot be freely used as proof against the accused."
  },
  4: {
    questext: "As per Chapter I of the Bharatiya Sakshya Adhiniyam, 2023, which of the following is not covered under the Act?",
    options: ["Affidavits submitted before a court officer", "Hearings before a District Magistrate", "Trials before a Court-martial", "Proceedings before a Civil Judge Court"],
    correct: "1",
    exptext: "✅ Affidavits are not covered by the Adhiniyam. 📌 Affidavits and arbitration are the two exclusions. ❌ Trials before a Court-martial are wrong because the Act covers them."
  },
  5: {
    questext: "How many sections does the Bharatiya Sakshya Adhiniyam, 2023 contain?",
    options: ["167", "358", "170", "531"],
    correct: "3",
    exptext: "✅ The Adhiniyam contains 170 sections in 12 chapters. 📌 The old Act had 167. ❌ 167 is wrong because it is the number of sections in the old Indian Evidence Act."
  },
  6: {
    type: "concept", icon: "💻", accent: "#0ea5e9", pauseTimer: true,
    title: "Documents and Electronic Records",
    html: `
      <p class="cp-lead">A document is a record that can prove a fact. <u>Under the new law a document includes electronic and digital records such as emails, server logs and smartphone messages.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/3.png" alt="A central box labelled Document with arrows to four icons: Paper, Email, Server log, Smart" data-caption="A document now includes paper records and electronic records." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/4.png" alt="A phone and a laptop with a small padlock and a tick, with the label Electronic record, sa" data-caption="An electronic record has the same legal effect as a paper record." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">In the old Evidence Act, the focus was on paper. The new law says clearly that an electronic or digital record is a document, and that it can be used as evidence like a paper record.</p>
      <table><thead><tr><th>Item</th><th>Counted as a document?</th></tr></thead><tbody><tr><td>Printed paper</td><td>Yes</td></tr><tr><td>Email</td><td>Yes</td></tr><tr><td>Server log</td><td>Yes</td></tr><tr><td>Smartphone message</td><td>Yes</td></tr><tr><td>Digital records on computers and laptops</td><td>Yes</td></tr></tbody></table>
      <p class="cp-lead">The word evidence also covers statements made by witnesses through electronic means. This allows a witness to give a statement by video link.</p>
      <div class="cp-note trap">Do not choose the option that says that only printed paper is a document. The new law is wider.</div>
    `
  },
  7: {
    questext: "According to the Bharatiya Sakshya Adhiniyam, 2023, which of the following is included in the meaning of the word Document?",
    options: ["Only printed paper", "Only handwritten notes", "Only government records", "Emails, server logs and smartphone messages"],
    correct: "4",
    exptext: "✅ A document includes emails, server logs and smartphone messages. 📌 If it records information, it is a document. ❌ Only printed paper is wrong because digital records are included."
  },
  8: {
    questext: "Which of the following is included in evidence under the Bharatiya Sakshya Adhiniyam, 2023?",
    options: ["Statements made by witnesses through electronic means", "Only statements made in person", "Only written statements", "Statements on social media only"],
    correct: "1",
    exptext: "✅ Evidence includes statements made by witnesses through electronic means. 📌 A video link can carry evidence. ❌ Only statements made in person is wrong because electronic statements are allowed."
  },
  9: {
    questext: "Consider the following statements about electronic evidence:\n1. An electronic or digital record has the same legal effect as a paper document.\n2. A witness may give a statement through electronic means.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Paper and digital are equal. ❌ Choosing only one is wrong because neither statement is false."
  },
  10: {
    type: "concept", icon: "🥇", accent: "#f97316", pauseTimer: true,
    title: "Primary Evidence",
    html: `
      <p class="cp-lead">Primary evidence is the best kind of proof, because it is the document itself. <u>It is found in Chapter V, which deals with documentary evidence.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/5.png" alt="An original signed document in a gold frame labelled Primary evidence. Beside it, a photoc" data-caption="The original document is primary evidence, and a copy is secondary evidence." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/6.png" alt="Two agreement papers each signed by one party, with the label Counterparts, each is primar" data-caption="Each counterpart is primary evidence against the party who signed it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Primary evidence means the document itself, produced for the inspection of the court. If a document is made in parts, each part is primary evidence. If a document is made in counterparts, each counterpart is primary evidence against the party who signed it.</p>
      <table><thead><tr><th>Kind of evidence</th><th>Example</th></tr></thead><tbody><tr><td>Primary</td><td>The original document, a counterpart signed by a party, an electronic file</td></tr><tr><td>Secondary</td><td>A photocopy, a typed copy, a handwritten summary made later</td></tr></tbody></table>
      <div class="cp-note trap">A photocopy, a typed copy and a later summary are not primary evidence. They are copies and fall in the secondary group.</div>
      <div class="cp-note exam">Chapter V is the chapter on documentary evidence, and primary evidence is in it.</div>
    `
  },
  11: {
    questext: "Under Chapter V of the Bharatiya Sakshya Adhiniyam, 2023, which of the following qualifies as primary evidence?",
    options: ["A photocopy of a document signed by a clerk", "A handwritten summary prepared later", "A typed copy of the original document", "A counterpart document executed by one of the parties"],
    correct: "4",
    exptext: "✅ A counterpart executed by a party is primary evidence against that party. 📌 Counterpart means a signed part. ❌ A photocopy is wrong because it is only a copy."
  },
  12: {
    questext: "The document itself, produced for the inspection of the court, is called:",
    options: ["Secondary evidence", "Primary evidence", "Hearsay evidence", "Oral evidence"],
    correct: "2",
    exptext: "✅ The document itself is primary evidence. 📌 Primary means first and original. ❌ Secondary evidence is wrong because it means a copy."
  },
  13: {
    type: "concept", icon: "🗣️", accent: "#14b8a6", pauseTimer: true,
    title: "Admissions and Confessions",
    html: `
      <p class="cp-lead">What a party says about a case can be used in court. <u>An admission is a statement by a party that acknowledges a fact, but a confession made to a police officer is not freely allowed as proof.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/7.png" alt="Two speech bubbles. Bubble one: I admit that I signed, labelled Admission by a party, can " data-caption="An admission by a party may be used, while a confession to the police is not freely allowed." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/8.png" alt="A pair of columns: Admission: voluntary, by a party. Not an admission: rumour, outsider, p" data-caption="What counts as an admission and what does not." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">An admission is a voluntary statement by a party acknowledging a fact. It may be oral, written or electronic. A rumour, a statement by a person who is not a party, or a statement made under pressure is not a good admission.</p>
      <table><thead><tr><th>Statement</th><th>Counted as admission?</th></tr></thead><tbody><tr><td>Voluntary statement by a party acknowledging a fact</td><td>Yes</td></tr><tr><td>Rumour repeated in court</td><td>No</td></tr><tr><td>Statement by a person not involved in the case</td><td>No</td></tr><tr><td>Statement made under duress</td><td>No</td></tr></tbody></table>
      <div class="cp-note trap">A confession made to a police officer is not admissible without restriction. The law keeps limits on it because the person may speak out of fear.</div>
    `
  },
  14: {
    questext: "Which of the following is considered an admission under the Bharatiya Sakshya Adhiniyam, 2023?",
    options: ["A rumour repeated in court", "A statement made by someone not involved in the case", "A statement made under duress", "A voluntary statement by a party acknowledging a fact"],
    correct: "4",
    exptext: "✅ A voluntary statement by a party acknowledging a fact is an admission. 📌 Voluntary and by a party. ❌ A statement under duress is wrong because it is not given freely."
  },
  15: {
    questext: "What is correct about confessions made to a police officer under the law of evidence?",
    options: ["They are always the best proof", "They are not freely admissible against the accused", "They are admissible without any restriction", "They replace the trial"],
    correct: "2",
    exptext: "✅ Confessions to a police officer are not freely admissible. 📌 Fear can produce false words. ❌ Admissible without restriction is wrong because it ignores this safeguard."
  },
  16: {
    type: "concept", icon: "🔬", accent: "#8b5cf6", pauseTimer: true,
    title: "Digital and Forensic Reforms",
    html: `
      <p class="cp-lead">Crime today leaves digital and scientific traces. <u>The main reform of the Bharatiya Sakshya Adhiniyam is the use of digital and electronic evidence, in line with forensic science and technology.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/9.png" alt="Three icons joined by arrows: Forensic science, Digital technology, Court evidence. A labe" data-caption="The law links court evidence with forensic science and digital technology." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/10.png" alt="A computer chip with a padlock and a label Authenticity of evidence, with a tick mark." data-caption="Technology helps to prove that digital evidence is genuine." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Adhiniyam aims to align the law of evidence with forensic science and digital technology. It also stresses the authenticity of evidence, which means proving that a record is genuine, and this matters most for digital and electronic evidence.</p>
      <table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody><tr><td>Major reform</td><td>Digitisation of evidence</td></tr><tr><td>Aligned with</td><td>Forensic science and digital technology</td></tr><tr><td>Technology matters most for</td><td>Digital and electronic evidence</td></tr><tr><td>Digital evidence as primary evidence</td><td>Allowed</td></tr></tbody></table>
      <div class="cp-note trap">The Adhiniyam does not replace the Code of Criminal Procedure. That was done by the Bharatiya Nagarik Suraksha Sanhita. It also does not limit the use of electronic records or apply only to civil cases.</div>
    `
  },
  17: {
    questext: "The Bharatiya Sakshya Adhiniyam aims to align Indian evidence law with advances in:",
    options: ["Forensic science and digital technology", "Traditional agricultural practices", "Ancient philosophical texts", "Oral storytelling traditions"],
    correct: "1",
    exptext: "✅ The Adhiniyam aims to align evidence law with forensic science and digital technology. 📌 Science and screens. ❌ Oral storytelling traditions is wrong because it has no link with modern evidence."
  },
  18: {
    questext: "The Bharatiya Sakshya Adhiniyam stresses the use of technology to ensure the authenticity of evidence. This is particularly relevant for:",
    options: ["Physical exhibits from crime scenes", "Hand-written diaries", "Oral confessions", "Digital and electronic evidence"],
    correct: "4",
    exptext: "✅ Authenticity matters most for digital and electronic evidence. 📌 Digital records can be changed, so proof of origin matters. ❌ Hand-written diaries is wrong because paper records have no such need."
  },
  19: {
    questext: "What major reform does the Bharatiya Sakshya Adhiniyam bring?",
    options: ["Introduction of new fundamental rights", "Digitisation of evidence", "Abolition of the Supreme Court", "Removal of all existing laws"],
    correct: "2",
    exptext: "✅ Digitisation of evidence is the major reform. 📌 Evidence goes digital. ❌ New fundamental rights is wrong because the Constitution decides rights, not an evidence law."
  },
  20: {
    questext: "Which one of these is TRUE about the Bharatiya Sakshya Adhiniyam?",
    options: ["It replaces the Code of Criminal Procedure", "It limits the use of electronic records", "It allows digital evidence as primary evidence", "It applies only to civil cases"],
    correct: "3",
    exptext: "✅ It allows digital evidence as primary evidence. 📌 Digital counts as first-class proof. ❌ It replaces the Code of Criminal Procedure is wrong because that was done by the Bharatiya Nagarik Suraksha Sanhita."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a sealed evidence bag, a laptop with a lock symbol and a magnifying glass on legal documents" },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/1.png": { t: "fig", about: "A scale with an old book labelled Indian Evidence Act 1872 on the left and a new book labelled Bharatiya Sakshya Adhiniyam 2023 on the right, with a label Replaced." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/2.png": { t: "fig", about: "Two boxes. Box one labelled Applies to: Courts, including Courts-martial. Box two labelled Does not apply to: Affidavits, Arbitration proceedings." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/3.png": { t: "fig", about: "A central box labelled Document with arrows to four icons: Paper, Email, Server log, Smartphone message." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/4.png": { t: "fig", about: "A phone and a laptop with a small padlock and a tick, with the label Electronic record, same legal effect as paper." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/5.png": { t: "fig", about: "An original signed document in a gold frame labelled Primary evidence. Beside it, a photocopy labelled Secondary evidence in a grey frame." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/6.png": { t: "fig", about: "Two agreement papers each signed by one party, with the label Counterparts, each is primary evidence against the party who signed it." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/7.png": { t: "fig", about: "Two speech bubbles. Bubble one: I admit that I signed, labelled Admission by a party, can be used. Bubble two: A statement to the police, labelled Confession to police, not freely allowed." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/8.png": { t: "fig", about: "A pair of columns: Admission: voluntary, by a party. Not an admission: rumour, outsider, pressure." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/9.png": { t: "fig", about: "Three icons joined by arrows: Forensic science, Digital technology, Court evidence. A label reads Aligned with modern advances." },
  "images/General_Awareness/Polity/Bharatiya_Sakshya_Adhiniyam/10.png": { t: "fig", about: "A computer chip with a padlock and a label Authenticity of evidence, with a tick mark." }
});

/* CHANGE LOG
   - The evidence law is called the Bharatiya Sakshya Adhiniyam, not Bharatiya Sakshya Sanhita; the name is written correctly everywhere.
   - Confessions made to police officers are not freely admissible; the statement that they are admissible without restriction is false.
   - The Adhiniyam applies to Courts-martial but does not apply to affidavits or arbitration proceedings.
   - The Adhiniyam has 170 sections and 12 chapters, compared with 167 sections and 11 chapters of the Indian Evidence Act, 1872.
*/
