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

/* Field: General_Awareness · Subject: Polity · Chapter: New_Criminal_Laws_Overview · 5 concept pages (+ overview) · 17 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "⚖️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — The Three New Criminal Laws",
    thumb: {
      image: "images/General_Awareness/Polity/New_Criminal_Laws_Overview/thumbnail.png",
      banner: "SSC CGL 2026",
      line1: "NEW CRIMINAL",
      line2: "LAWS",
      line3: "BNS • BNSS • BSA",
      badge: "PART 1",
      ribbon: "OVERVIEW • DATES • NUMBERS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "New Criminal Laws BNS BNSS BSA Overview | SSC CGL Polity",
      altTitles: ["IPC CrPC Evidence Act Replaced: Complete Table for SSC", "Bharatiya Nyaya Sanhita Basics in One Class"],
      description: "India has replaced three old criminal laws with three new laws. In this class you learn which law replaced which, the important dates, and the number of chapters and sections, all in simple words.\n\n📌 IN THIS CLASS\n✅ The three new laws and the laws they replaced\n✅ Enactment dates and the ministry\n✅ Chapters and sections\n✅ Aims of the reform\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Three new laws\n00:00 Enactment\n00:00 Structure\n00:00 Aims\n00:00 Basic ideas\n\n👍 Like, share, subscribe.\n\n#SSCCGL #Polity #BNS",
      tags: ["new criminal laws", "bharatiya nyaya sanhita", "bns 2023", "bnss 2023", "bsa 2023", "ipc replaced", "crpc replaced", "evidence act replaced", "ssc cgl polity", "ssc cgl general awareness", "new criminal laws for ssc", "bns sections", "bns chapters", "criminal law mcq", "ssc cgl 2026", "ssc cgl static gk", "indian polity", "bharatiya sakshya adhiniyam", "amit shah criminal laws", "1 july 2024 laws", "ssc chsl polity", "ssc mts general awareness", "railway ntpc polity", "banking polity gk", "criminal law basics", "new laws in india", "concept class"],
      hashtags: ["SSCCGL", "Polity", "BNS"],
      thumbText: "NEW CRIMINAL LAWS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "⚖️ New class is live: the three new criminal laws. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Three new laws\n00:00 Enactment\n00:00 Structure\n00:00 Aims\n00:00 Basic ideas",
      playlist: "SSC CGL Polity — New Criminal Laws"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the three new criminal laws of India</u>. These laws replaced very old laws, and questions on them now come again and again in competitive exams.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>5</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>17</b><span>Questions</span></div>
        <div class="cp-stat"><b>~27 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>The Three New Criminal Laws</b><br>Which new law replaced which old law, and what job each new law does.</li>
        <li><b>Enactment and Introduction</b><br>When the laws were passed, when they started working, and which ministry brought them.</li>
        <li><b>Structure of the Bharatiya Nyaya Sanhita</b><br>How many chapters and sections the new law has, compared with the old law.</li>
        <li><b>Aims and Approach</b><br>Why the laws were changed and what new ideas they follow.</li>
        <li><b>Basic Ideas of Criminal Law</b><br>The meaning of a child in law, and how a criminal case differs from a civil case.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> General Awareness papers regularly ask for the names of the new laws, the old laws they replaced, and simple numbers such as sections and dates. These are easy marks when you learn them well.</div>
    `
  },
  2: {
    type: "concept", icon: "📜", accent: "#22c55e", pauseTimer: true,
    title: "The Three New Criminal Laws",
    html: `
      <p class="cp-lead">India replaced three old criminal laws with three new laws. <u>Each new law has its own job: one names the crimes, one explains how a case is run, and one explains how facts are proved.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/1.png" alt="Supreme Court of India building New Delhi photo" data-caption="The Supreme Court of India in New Delhi, the highest court that applies criminal law." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/2.png" alt="Three columns. Left column OLD LAWS: Indian Penal Code 1860, Code of Criminal Procedure 19" data-caption="Each old criminal law is joined to the new law that replaced it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/3.png" alt="Three pillars holding up a roof. Pillar labels: Crime, Procedure, Proof. Under the pillars" data-caption="Three pillars of criminal law: crime, procedure and proof, each with its new law." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Bharatiya Nyaya Sanhita (BNS) replaced the Indian Penal Code (IPC), 1860. The Bharatiya Nagarik Suraksha Sanhita (BNSS) replaced the Code of Criminal Procedure (CrPC), 1973. The Bharatiya Sakshya Adhiniyam (BSA) replaced the Indian Evidence Act, 1872.</p>
      <table><thead><tr><th>New law</th><th>Old law replaced</th><th>What it deals with</th></tr></thead><tbody><tr><td>Bharatiya Nyaya Sanhita, 2023</td><td>Indian Penal Code, 1860</td><td>Defines crimes and their punishments</td></tr><tr><td>Bharatiya Nagarik Suraksha Sanhita, 2023</td><td>Code of Criminal Procedure, 1973</td><td>Steps of arrest, investigation, bail and trial</td></tr><tr><td>Bharatiya Sakshya Adhiniyam, 2023</td><td>Indian Evidence Act, 1872</td><td>Rules on what can be used as proof in court</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> Suppose a mobile phone is stolen. The Bharatiya Nyaya Sanhita says that theft is a crime and gives the punishment. The Bharatiya Nagarik Suraksha Sanhita tells the police how to register the case and investigate it. The Bharatiya Sakshya Adhiniyam decides whether a video recording can be used as proof.</div>
      <div class="cp-note trap">The evidence law is called an Adhiniyam, which means Act. It is not called a Sanhita. Questions often use the wrong name Bharatiya Sakshya Sanhita as a tempting option.</div>
      <div class="cp-note exam">The Police Act, 1861 was not replaced by any of these three laws, and examiners like to use it as a wrong option.</div>
      <div class="cp-mnemonic">Nyaya names the crime, Nagarik Suraksha navigates the case, Sakshya shows the proof.</div>
    `
  },
  3: {
    questext: "Which law replaced the Indian Penal Code, 1860?",
    options: ["Bharatiya Nagarik Suraksha Sanhita", "Bharatiya Sakshya Adhiniyam", "Bharatiya Nyaya Sanhita", "Uniform Civil Code"],
    correct: "3",
    exptext: "✅ The Bharatiya Nyaya Sanhita, 2023 replaced the Indian Penal Code, 1860. 📌 Nyaya means justice, and this law names the crimes. ❌ The Bharatiya Nagarik Suraksha Sanhita is wrong because it replaced the procedure code, not the penal code."
  },
  4: {
    questext: "Which new law replaced the Code of Criminal Procedure, 1973?",
    options: ["Bharatiya Nagarik Suraksha Sanhita", "Bharatiya Nyaya Sanhita", "Bharatiya Sakshya Adhiniyam", "Criminal Justice Reform Act"],
    correct: "1",
    exptext: "✅ The Bharatiya Nagarik Suraksha Sanhita replaced the Code of Criminal Procedure. 📌 Nagarik Suraksha means citizen safety, and the code explains the steps of a case. ❌ The Bharatiya Nyaya Sanhita is wrong because it deals with crimes and punishments."
  },
  5: {
    questext: "The Indian Evidence Act, 1872 was replaced by which law?",
    options: ["Bharatiya Nyaya Sanhita", "Bharatiya Nagarik Suraksha Sanhita", "Bharatiya Sakshya Sanhita", "Bharatiya Sakshya Adhiniyam"],
    correct: "4",
    exptext: "✅ The Bharatiya Sakshya Adhiniyam, 2023 replaced the Indian Evidence Act. 📌 Sakshya means evidence, and the word Adhiniyam means Act. ❌ Bharatiya Sakshya Sanhita is wrong because no law has that name."
  },
  6: {
    questext: "Which of the following was NOT replaced by any of the three new criminal laws?",
    options: ["Indian Penal Code, 1860", "Police Act, 1861", "Code of Criminal Procedure, 1973", "Indian Evidence Act, 1872"],
    correct: "2",
    exptext: "✅ The Police Act, 1861 was not replaced by the three new laws. 📌 The new laws cover crime, procedure and evidence, not the structure of the police. ❌ The other three options are wrong because each of them was replaced."
  },
  7: {
    type: "concept", icon: "🗓️", accent: "#f59e0b", pauseTimer: true,
    title: "Enactment and Introduction",
    html: `
      <p class="cp-lead">A law has a birth date and a start date. <u>The three new criminal laws were passed in December 2023 and began to work on 1 July 2024.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/4.png" alt="Lok Sabha chamber Parliament of India photo" data-caption="The Lok Sabha chamber, where the Bills for the three new laws were introduced." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/5.png" alt="A horizontal timeline with four points: August 2023 Bills introduced, December 2023 Second" data-caption="The path of the new laws from introduction to coming into force." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The first Bills were brought in the Lok Sabha in August 2023. They were then replaced by new versions, and that is why the titles carry the word Second, for example the Bharatiya Nyaya (Second) Sanhita, 2023.</p>
      <table><thead><tr><th>Step</th><th>Detail</th></tr></thead><tbody><tr><td>First Bills introduced in the Lok Sabha</td><td>August 2023</td></tr><tr><td>New versions called Second introduced</td><td>December 2023</td></tr><tr><td>Passed by both Houses of Parliament</td><td>20 and 21 December 2023</td></tr><tr><td>President gives assent (enactment)</td><td>25 December 2023</td></tr><tr><td>Laws come into force</td><td>1 July 2024</td></tr></tbody></table>
      <p class="cp-lead">The Bills were brought by the Ministry of Home Affairs, and Union Home Minister Amit Shah introduced them in the Lok Sabha. The Ministry of Law and Justice did not bring them.</p>
      <div class="cp-note trap">Enactment and coming into force are two different dates. A law is enacted when the President gives assent, which was 25 December 2023, and it starts working later, on 1 July 2024.</div>
      <div class="cp-note exam">Remember the ministry as Home Affairs. Options such as Law and Justice, Finance and Health are the usual wrong choices.</div>
    `
  },
  8: {
    questext: "When was the Bharatiya Nyaya Sanhita enacted, that is, when did it receive the assent of the President?",
    options: ["1 January 2024", "25 December 2023", "15 June 2024", "31 December 2024"],
    correct: "2",
    exptext: "✅ The President gave assent on 25 December 2023. 📌 Think of the date as Christmas Day 2023. ❌ 1 January 2024 is wrong because the laws did not start working on that day, and they began working only on 1 July 2024."
  },
  9: {
    questext: "The three new criminal laws came into force on which date?",
    options: ["25 December 2023", "1 January 2024", "15 August 2024", "1 July 2024"],
    correct: "4",
    exptext: "✅ The new laws came into force on 1 July 2024. 📌 Enactment was in December 2023, and the start was seven months later. ❌ 25 December 2023 is wrong because that was only the date of assent."
  },
  10: {
    questext: "The Bharatiya Nagarik Suraksha Sanhita Bill, 2023 was introduced by which ministry?",
    options: ["Ministry of Home Affairs", "Ministry of Law and Justice", "Ministry of Finance", "Ministry of Health"],
    correct: "1",
    exptext: "✅ The Ministry of Home Affairs brought the Bill, and Home Minister Amit Shah introduced it. 📌 Criminal law and police matters sit with Home Affairs. ❌ Law and Justice is the tempting wrong option because it sounds like the right ministry."
  },
  11: {
    questext: "Consider the following statements about the new criminal laws:\n1. The Bharatiya Nagarik Suraksha Sanhita Bill was introduced by the Ministry of Home Affairs.\n2. The three new criminal laws came into force on 1 July 2024.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. The Home Affairs ministry brought the Bill, and the laws began working on 1 July 2024. 📌 Home Affairs and July 2024 go together. ❌ Choosing only one statement is wrong because neither is false."
  },
  12: {
    type: "concept", icon: "🔢", accent: "#06b6d4", pauseTimer: true,
    title: "Structure of the Bharatiya Nyaya Sanhita",
    html: `
      <p class="cp-lead">A new law is often shorter and neater than the old one. <u>The Bharatiya Nyaya Sanhita has 20 chapters and 358 sections, while the Indian Penal Code had 23 chapters and 511 sections.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/6.png" alt="Bar chart with two bars. Bar one: Indian Penal Code 511 sections (grey). Bar two: Bharatiy" data-caption="A bar chart showing that the new law has fewer sections than the old law." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/7.png" alt="old Indian Penal Code 1860 book cover photo" data-caption="A printed copy of the Indian Penal Code, which the new Sanhita replaced." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Fewer sections do not mean fewer crimes. Many old sections were joined together, some were removed, and some new offences were added.</p>
      <table><thead><tr><th>Law</th><th>Chapters</th><th>Sections</th></tr></thead><tbody><tr><td>Indian Penal Code, 1860</td><td>23</td><td>511</td></tr><tr><td>Bharatiya Nyaya Sanhita, 2023</td><td>20</td><td>358</td></tr><tr><td>Code of Criminal Procedure, 1973</td><td>37</td><td>484</td></tr><tr><td>Bharatiya Nagarik Suraksha Sanhita, 2023</td><td>39</td><td>531</td></tr><tr><td>Indian Evidence Act, 1872</td><td>11</td><td>167</td></tr><tr><td>Bharatiya Sakshya Adhiniyam, 2023</td><td>12</td><td>170</td></tr></tbody></table>
      <p class="cp-lead">Notice the pattern. The penal law became shorter, but the procedure law became longer because it now includes many new steps such as electronic records and video recording.</p>
      <div class="cp-note trap">Do not mix the numbers of different laws. The number 511 belongs to the old Indian Penal Code, 484 belongs to the old procedure code, and 531 belongs to the new procedure law.</div>
      <div class="cp-note exam">For the Bharatiya Nyaya Sanhita, learn the pair 20 and 358 together. Options such as 25 chapters and 400 sections are made up to confuse you.</div>
    `
  },
  13: {
    questext: "How many chapters and sections does the Bharatiya Nyaya Sanhita, 2023 have?",
    options: ["25 chapters and 400 sections", "20 chapters and 358 sections", "30 chapters and 500 sections", "18 chapters and 450 sections"],
    correct: "2",
    exptext: "✅ The Bharatiya Nyaya Sanhita has 20 chapters and 358 sections. 📌 Remember 20 and 358 as a pair. ❌ 30 chapters and 500 sections is wrong because it is close to the size of the old Indian Penal Code, not the new law."
  },
  14: {
    questext: "How many sections does the Bharatiya Nyaya Sanhita, 2023 contain?",
    options: ["511", "400", "358", "300"],
    correct: "3",
    exptext: "✅ The Bharatiya Nyaya Sanhita contains 358 sections. 📌 It is shorter than the old law. ❌ 511 is wrong because that was the number of sections in the Indian Penal Code."
  },
  15: {
    questext: "How many sections did the old Indian Penal Code, 1860 have?",
    options: ["358", "484", "531", "511"],
    correct: "4",
    exptext: "✅ The Indian Penal Code had 511 sections. 📌 The new law cut this down to 358. ❌ 484 is wrong because that is the number of sections in the old Code of Criminal Procedure, and 531 belongs to the new procedure law."
  },
  16: {
    questext: "Consider the following statements about the Bharatiya Nyaya Sanhita:\n1. It contains 358 sections.\n2. It contains more sections than the Indian Penal Code had.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct, since the law has 358 sections. 📌 The new law is shorter than the 511 sections of the old law. ❌ Statement 2 is wrong because 358 is less than 511."
  },
  17: {
    type: "concept", icon: "🎯", accent: "#ec4899", pauseTimer: true,
    title: "Aims and Approach of the New Laws",
    html: `
      <p class="cp-lead">The old laws were made during British rule. <u>The new laws aim to modernise the criminal justice system and to free it from colonial thinking.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/8.png" alt="A balance scale. Left side labelled Old colonial laws with a small heavy chain. Right side" data-caption="A balance showing the shift from old colonial laws to modern, victim-centred law." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/9.png" alt="Indian citizens in a court reception area photo" data-caption="People waiting at an Indian court, who are the ones the new laws aim to serve." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Even the name shows the change. The old law was called a Penal Code, which stresses punishment. The new law uses the word Nyaya, which means justice.</p>
      <table><thead><tr><th>Aim</th><th>What it means</th></tr></thead><tbody><tr><td>Decolonise</td><td>Remove old laws made by the British rulers and replace them with Indian laws</td></tr><tr><td>Modernise</td><td>Add new offences and use technology such as electronic records</td></tr><tr><td>Victim-centric justice</td><td>Give importance to the rights of the victim, including speedy justice and rehabilitation</td></tr><tr><td>Reformative approach</td><td>Help offenders return to society, for example through community service for small offences</td></tr></tbody></table>
      <p class="cp-lead">Community service means that a person does useful work for society as a punishment, instead of going to jail. It is meant for petty offences, so that people who commit small wrongs stay out of prison.</p>
      <div class="cp-note tip">Summary trials, which are quick short trials for small cases, were also made wider in scope by the new procedure law, so that small cases finish sooner.</div>
      <div class="cp-note trap">Victim-centric justice does not mean that the victim decides the punishment, and it does not mean punishing a person without a trial. The court still decides the punishment.</div>
    `
  },
  18: {
    questext: "What was the main aim behind the Bharatiya Nyaya Sanhita?",
    options: ["To codify personal laws", "To introduce a new taxation policy", "To modernise and decolonise the criminal justice system", "To merge civil and criminal courts"],
    correct: "3",
    exptext: "✅ The law aims to modernise and decolonise criminal justice by replacing old colonial laws. 📌 Think of two words: modern and Indian. ❌ Codifying personal laws is wrong because personal laws such as marriage laws are a different subject."
  },
  19: {
    questext: "Consider the following statements about the new criminal laws:\n1. The Bharatiya Nyaya Sanhita introduces community service as a punishment for minor offences.\n2. The reformative approach aims at the return of offenders to society.\n3. The new procedure law widens the scope of summary trials.\nWhich of the statements given above is/are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: "4",
    exptext: "✅ All three statements are correct. Community service, reform and wider summary trials are features of the new laws. 📌 Small offences get small, quick and reformative treatment. ❌ Dropping any statement is wrong because none of them is false."
  },
  20: {
    questext: "What does the principle of victim-centric justice emphasise?",
    options: ["Giving media coverage first place in each case", "The rights of the victim, including speedy justice and rehabilitation", "Punishing the accused without a trial", "Letting victims decide the punishment"],
    correct: "2",
    exptext: "✅ Victim-centric justice stresses the rights of the victim, such as speedy justice and rehabilitation. 📌 Put the victim at the centre. ❌ Letting victims decide the punishment is wrong because only the court decides it."
  },
  21: {
    type: "concept", icon: "👶", accent: "#8b5cf6", pauseTimer: true,
    title: "Basic Ideas: Child and Criminal Law",
    html: `
      <p class="cp-lead">Before reading about crimes, you must know two basic ideas. <u>Under the Bharatiya Nyaya Sanhita a child is a person below 18 years of age, and a criminal case is different from a civil case.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/10.png" alt="Two panels. Left panel Child: a small figure with the label Below 18 years. Right panel Ad" data-caption="A simple picture showing that a person below 18 years is a child in law." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Polity/New_Criminal_Laws_Overview/11.png" alt="Two-column comparison. Column Criminal law: Murder, Theft, Dowry harassment, with the labe" data-caption="A comparison of examples of criminal cases and civil cases." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Section 2 of the Bharatiya Nyaya Sanhita explains that a child means any person below the age of eighteen years. Age and maturity matter in law, because the law treats children more gently than adults.</p>
      <table><thead><tr><th>Type of law</th><th>Meaning</th><th>Examples</th></tr></thead><tbody><tr><td>Criminal law</td><td>The state punishes acts that harm society</td><td>Murder, theft, harassment for dowry</td></tr><tr><td>Civil law</td><td>The court settles a dispute between people or families</td><td>Divorce, property dispute, contract dispute</td></tr></tbody></table>
      <p class="cp-lead">In a criminal case the person who commits the crime can be sent to jail or fined. In a civil case the court mainly decides who is right and may order payment or a settlement, and it does not punish in the same way.</p>
      <div class="cp-note trap">Dowry harassment is a criminal offence, even though it takes place inside a family. A divorce case is the example of a case that is not under criminal law.</div>
      <div class="cp-note exam">Remember the age line as 18. Options such as 16, 17 and 21 are the usual wrong choices.</div>
    `
  },
  22: {
    questext: "The Bharatiya Nyaya Sanhita, 2023 defines a child as a person below which age?",
    options: ["Sixteen years", "Seventeen years", "Eighteen years", "Twenty-one years"],
    correct: "3",
    exptext: "✅ A child is any person below eighteen years of age. 📌 Eighteen is the age of adulthood in law. ❌ Twenty-one years is wrong because that was an old age limit for some other purposes, not the age used for a child here."
  },
  23: {
    questext: "Which of the following is NOT a criminal law case?",
    options: ["Divorce case", "Murder", "Theft", "Harassment for dowry"],
    correct: "1",
    exptext: "✅ A divorce case is a family and civil matter. 📌 Crimes harm society and are punished by the state. ❌ Harassment for dowry is wrong as an answer because it is a criminal offence, even though it happens in a family."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "golden scales of justice, a gavel on a wooden block and three closed law books with subtle gold lines" },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Supreme Court of India building New Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/New_Criminal_Laws_Overview/1.png. the highest court of India, which applies these criminal laws",
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/2.png": { t: "fig", about: "Three columns. Left column OLD LAWS: Indian Penal Code 1860, Code of Criminal Procedure 1973, Indian Evidence Act 1872. Right column NEW LAWS: Bharatiya Nyaya Sanhita 2023, Bharatiya Nagarik Suraksha Sanhita 2023, Bharatiya Sakshya Adhiniyam 2023. A straight line joins each old law to its new law." },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/3.png": { t: "fig", about: "Three pillars holding up a roof. Pillar labels: Crime, Procedure, Proof. Under the pillars: Nyaya, Nagarik Suraksha, Sakshya." },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Lok Sabha chamber Parliament of India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/New_Criminal_Laws_Overview/4.png. the Lok Sabha hall where the Bills were introduced",
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/5.png": { t: "fig", about: "A horizontal timeline with four points: August 2023 Bills introduced, December 2023 Second Bills introduced, 25 December 2023 President gives assent, 1 July 2024 laws come into force." },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/6.png": { t: "fig", about: "Bar chart with two bars. Bar one: Indian Penal Code 511 sections (grey). Bar two: Bharatiya Nyaya Sanhita 358 sections (green). A label shows 153 fewer sections." },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"old Indian Penal Code 1860 book cover photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/New_Criminal_Laws_Overview/7.png. a printed copy of the old penal code",
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/8.png": { t: "fig", about: "A balance scale. Left side labelled Old colonial laws with a small heavy chain. Right side labelled New laws with a book and a lightbulb. Labels around: Modernise, Decolonise, Victim first, Reform." },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian citizens in a court reception area photo\". Download a clear, suitable photo and save it as images/General_Awareness/Polity/New_Criminal_Laws_Overview/9.png. people waiting for justice at an Indian court",
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/10.png": { t: "fig", about: "Two panels. Left panel Child: a small figure with the label Below 18 years. Right panel Adult: a taller figure with the label 18 years and above. A line marks 18 in the middle." },
  "images/General_Awareness/Polity/New_Criminal_Laws_Overview/11.png": { t: "fig", about: "Two-column comparison. Column Criminal law: Murder, Theft, Dowry harassment, with the label State punishes the wrong. Column Civil law: Divorce, Property dispute, Contract dispute, with the label Court settles a dispute between people." }
});

/* CHANGE LOG
   - The scope of summary trials has been widened by the Bharatiya Nagarik Suraksha Sanhita (offences up to three years), not limited to serious offences; the question content was written with the correct position.
   - The evidence law is the Bharatiya Sakshya Adhiniyam, not a Sanhita; the name is written correctly everywhere.
   - The Bharatiya Nagarik Suraksha Sanhita has 39 chapters and 531 sections; the Bharatiya Nyaya Sanhita has 20 chapters and 358 sections.
*/
