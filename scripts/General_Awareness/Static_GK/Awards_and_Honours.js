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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Awards_and_Honours · 11 concept pages (+ overview) · 36 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🏆", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Awards and Honours",
    thumb: {
      image: "images/General_Awareness/Static_GK/Awards_and_Honours/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "AWARDS",
      line2: "AND HONOURS",
      line3: "FIRSTS • LATEST WINNERS",
      badge: "FULL CLASS",
      ribbon: "BHARAT RATNA • NOBEL • OSCAR • MORE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Awards and Honours Static GK | Bharat Ratna, Padma, Nobel, Oscar | SSC CGL",
      altTitles: ["Awards and Honours in One Class with Latest Winners", "First Recipients and Latest Winners of Famous Awards"],
      description: "Awards and Honours are a favourite of General Awareness papers. In this class we learn each award with its starting year, its first recipient and the latest winners, in simple words.\n\n📌 IN THIS CLASS\n✅ Bharat Ratna and Padma Awards 2026\n✅ Gallantry and sports awards\n✅ Jnanpith, Phalke and National Film Awards\n✅ Nobel Prize 2026, Booker, Oscars 2026\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #AwardsAndHonours #StaticGK",
      tags: ["awards and honours", "awards and honours static gk", "static gk", "general awareness", "ssc cgl static gk", "ssc cgl 2026", "bharat ratna", "padma awards 2026", "padma vibhushan 2026", "gallantry awards", "param vir chakra", "khel ratna award", "arjuna award", "dronacharya award", "jnanpith award", "sahitya akademi award", "dadasaheb phalke award", "national film awards", "nobel prize 2026", "pulitzer prize", "ramon magsaysay award", "booker prize 2026", "oscars 2026 winners", "first recipient awards", "awards current affairs", "Static_GK class"],
      hashtags: ["SSCCGL", "AwardsAndHonours", "StaticGK"],
      thumbText: "AWARDS AND HONOURS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🏆 New class is live: Awards and Honours with first recipients and the latest winners. Try the questions and share your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the awards and honours of India and the world</u>: civilian, gallantry, sports, literary, film and global awards. These facts, with the first recipients and the latest winners, come again and again in General Awareness papers.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>11</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>36</b><span>Questions</span></div>
        <div class="cp-stat"><b>~58 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Civilian Awards — Bharat Ratna</b><br>India's highest civilian honour, its first recipients, the special names and the group of 2024.</li>
        <li><b>Padma Awards</b><br>Padma Vibhushan, Padma Bhushan and Padma Shri: their rank, the first recipients and the lists of 2026.</li>
        <li><b>Gallantry Awards</b><br>The three wartime and the three peacetime awards of bravery, in the right order.</li>
        <li><b>Sports Awards — Khel Ratna and Arjuna</b><br>The highest sporting honours, the first recipients, prize money and the latest cycle.</li>
        <li><b>Sports Awards — Dronacharya and Dhyan Chand</b><br>Awards for coaches and for lifetime contribution to sports.</li>
        <li><b>Literary Awards — Jnanpith and Sahitya Akademi</b><br>The highest literary honours, first recipients and the latest Jnanpith winners.</li>
        <li><b>Saraswati Samman, Vyas Samman and Kalidas Samman</b><br>Three more literary and arts awards, with the body that gives each one.</li>
        <li><b>Film Awards</b><br>Dadasaheb Phalke Award, National Film Awards and Filmfare Awards.</li>
        <li><b>Nobel Prize</b><br>The six prizes, the Indian winners and the winners of 2026.</li>
        <li><b>Pulitzer Prize and Ramon Magsaysay Award</b><br>Two famous international awards and the Indians who won them.</li>
        <li><b>Booker Prize and Oscar Awards</b><br>The Booker winners, the Indian Oscar firsts and the Oscars of 2026.</li>
        <li><b>Practice</b><br>Short questions after every group, each with a simple explanation.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Awards are a sure source of questions in General Awareness. The questions ask about the first recipient, the highest award in a field, the body that gives the award and the latest winner, so we learn those four things for every award.</div>
    `
  },
  2: {
    type: "concept", icon: "🏅", accent: "#f59e0b", pauseTimer: true,
    title: "Civilian Awards — Bharat Ratna",
    html: `
      <p class="cp-lead">The Bharat Ratna is the <b>highest civilian award</b> of India. It honours exceptional service in any field of human effort.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/1.png" alt="Bharat Ratna medal peepal leaf photo" data-caption="The Bharat Ratna medal is shaped like a peepal leaf and comes with a certificate signed by the President." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Civilian awards honour work in arts, literature, science, public service and social work. They are announced every year around Republic Day (26 January) and given by the President of India at Rashtrapati Bhavan. The Bharat Ratna began in <b>1954</b>, and any person can receive it, whatever the nationality of the person.</p>
      <p class="cp-lead">The first three recipients in 1954 were C. Rajagopalachari, Dr. S. Radhakrishnan and Dr. C. V. Raman. Indira Gandhi (1971) was the first woman. Lal Bahadur Shastri (1966) was the first person to receive it after death. Sachin Tendulkar (2014) was the youngest recipient, at age 40, and the first sportsperson.</p>
      <p class="cp-lead">Two people who were not Indian citizens have received it: Khan Abdul Ghaffar Khan (1987) and Nelson Mandela (1990). In 2024 five people were honoured. Together with them, the total number of recipients is <b>53</b>.</p>
      <table><thead><tr><th>Bharat Ratna 2024</th><th>Field</th></tr></thead><tbody><tr><td>Karpoori Thakur (after death)</td><td>Public Affairs</td></tr><tr><td>Lal Krishna Advani</td><td>Public Affairs</td></tr><tr><td>P. V. Narasimha Rao (after death)</td><td>Public Affairs</td></tr><tr><td>Chaudhary Charan Singh (after death)</td><td>Public Affairs</td></tr><tr><td>M. S. Swaminathan (after death)</td><td>Science and Engineering (Agriculture)</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> If a question asks for the first woman who received the Bharat Ratna, the answer is Indira Gandhi in 1971. If it asks for the first sportsperson, the answer is Sachin Tendulkar in 2014.</div>
      <div class="cp-note trap">The usual limit is three Bharat Ratna awards in a year. Four were given in 1999 and five in 2024, so do not treat three as a fixed rule.</div>
      <div class="cp-note exam">Learn the "first" facts: 1954 first group, Indira Gandhi first woman, Lal Bahadur Shastri first after death, Sachin Tendulkar youngest and first sportsperson.</div>
      <div class="cp-mnemonic">Three R's started it in 1954: Rajagopalachari, Radhakrishnan and Raman.</div>
    `
  },
  3: {
    questext: "How many people have received the Bharat Ratna as of 2024?",
    options: ["48", "53", "56", "60"],
    correct: "2",
    exptext: "✅ A total of 53 people have received the Bharat Ratna after the five awards of 2024. 📌 Five awards in 2024 took the count to fifty-three. ❌ 48 is wrong because it is the count before 2024."
  },
  4: {
    questext: "Who was the first woman to receive the Bharat Ratna?",
    options: ["Lata Mangeshkar", "Mother Teresa", "Aruna Asaf Ali", "Indira Gandhi"],
    correct: "4",
    exptext: "✅ Indira Gandhi received it in 1971. 📌 First woman, 1971. ❌ Mother Teresa is tempting but she received it in 1980, after Indira Gandhi."
  },
  5: {
    questext: "Consider the following statements about the Bharat Ratna:\n1. Khan Abdul Ghaffar Khan and Nelson Mandela are the two persons who were not Indian citizens to receive it.\n2. The Bharat Ratna carries a cash prize of 11 lakh rupees.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Think of Ghaffar Khan in 1987 and Mandela in 1990. ❌ Statement 2 is wrong because the Bharat Ratna gives a medal and a certificate, not money."
  },
  6: {
    type: "concept", icon: "🎖️", accent: "#e11d48", pauseTimer: true,
    title: "Padma Awards — Padma Vibhushan, Padma Bhushan and Padma Shri",
    html: `
      <p class="cp-lead">The Padma Awards are the next three civilian honours after the Bharat Ratna. They began in <b>1954</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/2.png" alt="Pyramid of three layers: Padma Vibhushan at the top (second-highest), Padma Bhushan in the" data-caption="The three Padma Awards in order: Vibhushan is second-highest, Bhushan third-highest and Shri fourth-highest." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Ministry of Home Affairs announces the Padma Awards on the eve of Republic Day, and the President gives them. They cover art, literature, education, industry, science, sports, medicine, social work and public affairs. They are not titles, so a winner cannot write them before or after his or her name.</p>
      <p class="cp-lead">Padma Vibhushan is for exceptional and distinguished service. Padma Bhushan is for distinguished service of a high order. Padma Shri is for distinguished service in any field. The first Padma Vibhushan recipients of 1954 were Satyendra Nath Bose, Nandalal Bose, Zakir Husain, Balasaheb Gangadhar Kher, V. K. Krishna Menon and Jigme Dorji Wangchuk.</p>
      <p class="cp-lead">Among the first Padma Bhushan recipients of 1954 were Homi J. Bhabha, Shanti Swaroop Bhatnagar and M. S. Subbulakshmi, who was the first woman recipient. In 2026 a total of <b>131</b> awards were announced: 5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri. Sixteen of them were given after death.</p>
      <table><thead><tr><th>Padma Vibhushan 2026</th><th>Field</th></tr></thead><tbody><tr><td>Dharmendra (after death)</td><td>Art</td></tr><tr><td>K. T. Thomas</td><td>Public Affairs</td></tr><tr><td>N. Rajam</td><td>Art (violin music)</td></tr><tr><td>P. Narayanan</td><td>Literature and Education</td></tr><tr><td>V. S. Achuthanandan (after death)</td><td>Public Affairs</td></tr></tbody></table>
      <p class="cp-lead">Padma Bhushan 2026 includes Alka Yagnik, Mammootty, Uday Kotak, Vijay Amritraj and Shibu Soren, who received it after death.</p>
      <div class="cp-example"><b>Example:</b> A famous playback singer is honoured on 25 January with the Padma Bhushan. She is added to the list of 13 Padma Bhushan awardees of that year.</div>
      <div class="cp-note trap">Padma Bhushan is third-highest, not second-highest. The second-highest award is Padma Vibhushan.</div>
      <div class="cp-note exam">Rank order of all civilian honours is Bharat Ratna, Padma Vibhushan, Padma Bhushan, Padma Shri.</div>
      <div class="cp-mnemonic">Vibhushan 2nd, Bhushan 3rd, Shri 4th: the letters V, B, S go with 2, 3, 4.</div>
    `
  },
  7: {
    questext: "The Padma Bhushan is which rank among the civilian honours of India?",
    options: ["Highest", "Second-highest", "Third-highest", "Fourth-highest"],
    correct: "3",
    exptext: "✅ Padma Bhushan is third-highest after Bharat Ratna and Padma Vibhushan. 📌 Bhushan is the middle of the three Padma awards. ❌ Second-highest is Padma Vibhushan."
  },
  8: {
    questext: "Which person was among the Padma Vibhushan awardees of 2026?",
    options: ["Dharmendra", "Mammootty", "Alka Yagnik", "Uday Kotak"],
    correct: "1",
    exptext: "✅ Dharmendra received the Padma Vibhushan after death. 📌 Remember the five: Dharmendra, K. T. Thomas, N. Rajam, P. Narayanan, V. S. Achuthanandan. ❌ Mammootty, Alka Yagnik and Uday Kotak received the Padma Bhushan."
  },
  9: {
    questext: "How many Padma Awards in all were announced for 2026?",
    options: ["106", "119", "139", "131"],
    correct: "4",
    exptext: "✅ The total was 131: 5 plus 13 plus 113. 📌 Add the three parts to check. ❌ 139 is tempting but it belongs to an earlier year."
  },
  10: {
    type: "concept", icon: "⚔️", accent: "#22c55e", pauseTimer: true,
    title: "Gallantry Awards",
    html: `
      <p class="cp-lead">Gallantry awards honour <b>bravery and courage in the face of danger</b>. They go to military personnel and to civilians, and they are of two kinds: wartime and peacetime.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/3.png" alt="Param Vir Chakra medal photo" data-caption="The Param Vir Chakra, the highest wartime gallantry medal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/4.png" alt="Two ladders side by side: Wartime with Param Vir Chakra, Maha Vir Chakra, Vir Chakra; Peac" data-caption="Wartime and peacetime awards, highest at the top." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The wartime awards are for acts of bravery in battle against an enemy. The Param Vir Chakra is the highest, the Maha Vir Chakra is second and the Vir Chakra is third.</p>
      <p class="cp-lead">The peacetime awards are for bravery shown away from a war, for example in a rescue or against terrorists. The Ashoka Chakra is the highest, the Kirti Chakra is second and the Shaurya Chakra is third.</p>
      <table><thead><tr><th>Award</th><th>Type</th><th>Rank</th></tr></thead><tbody><tr><td>Param Vir Chakra</td><td>Wartime</td><td>Highest</td></tr><tr><td>Maha Vir Chakra</td><td>Wartime</td><td>Second-highest</td></tr><tr><td>Vir Chakra</td><td>Wartime</td><td>Third-highest</td></tr><tr><td>Ashoka Chakra</td><td>Peacetime</td><td>Highest</td></tr><tr><td>Kirti Chakra</td><td>Peacetime</td><td>Second-highest</td></tr><tr><td>Shaurya Chakra</td><td>Peacetime</td><td>Third-highest</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A soldier who wins a fierce battle in a war may receive a Vir Chakra. A soldier who stops a terror attack in a time of peace may receive a Shaurya Chakra.</div>
      <div class="cp-note trap">Vir Chakra belongs to wartime. Do not place it in the peacetime list because it has the word Chakra, like the others.</div>
      <div class="cp-note exam">The first Param Vir Chakra went to Major Somnath Sharma. The word Param means supreme.</div>
      <div class="cp-mnemonic">War: Param, Maha, Vir. Peace: Ashoka, Kirti, Shaurya.</div>
    `
  },
  11: {
    questext: "Which is the highest wartime gallantry award of India?",
    options: ["Maha Vir Chakra", "Param Vir Chakra", "Vir Chakra", "Kirti Chakra"],
    correct: "2",
    exptext: "✅ The Param Vir Chakra is the highest award for bravery in war. 📌 Param means supreme. ❌ Maha Vir Chakra is second in the wartime list."
  },
  12: {
    questext: "Which is the highest peacetime gallantry award of India?",
    options: ["Ashoka Chakra", "Kirti Chakra", "Shaurya Chakra", "Vir Chakra"],
    correct: "1",
    exptext: "✅ The Ashoka Chakra is the highest peacetime gallantry award. 📌 Ashoka stands first among the three peace awards. ❌ Kirti Chakra is only second in the peacetime list."
  },
  13: {
    questext: "Which of the following is NOT a peacetime gallantry award?",
    options: ["Ashoka Chakra", "Kirti Chakra", "Shaurya Chakra", "Vir Chakra"],
    correct: "4",
    exptext: "✅ Vir Chakra is a wartime award. 📌 Peace has Ashoka, Kirti and Shaurya. ❌ The other three are all peacetime awards, so they cannot be the answer."
  },
  14: {
    type: "concept", icon: "🥇", accent: "#3b82f6", pauseTimer: true,
    title: "Sports Awards — Major Dhyan Chand Khel Ratna Award and Arjuna Award",
    html: `
      <p class="cp-lead">Sports awards honour excellence in sports and games. The President presents them every year, and they are named after great sports figures.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/5.png" alt="Arjuna Award bronze statuette archer photo" data-caption="The Arjuna Award trophy is a bronze statue of the archer Arjuna." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Major Dhyan Chand Khel Ratna Award is the <b>highest sporting honour</b>. It began in 1991-92 as the Rajiv Gandhi Khel Ratna Award, and in August 2021 it was renamed after the hockey wizard Major Dhyan Chand. It carries <b>25 lakh rupees</b>. The first recipient was the chess player Viswanathan Anand.</p>
      <p class="cp-lead">The Khel Ratna of 2024 went to four sportspersons: D. Gukesh (chess), Harmanpreet Singh (hockey), Praveen Kumar (para-athletics) and Manu Bhaker (shooting). For 2025 the Sports Ministry chose nobody, the first time since 2014 that the award was not given. The list of 2025 was announced on 18 August 2026.</p>
      <p class="cp-lead">The Arjuna Award is the <b>second-highest sporting honour</b>. It began in 1961 and carries <b>15 lakh rupees</b>. The first recipients of 1961 included P. G. Sethi (golf), Karni Singh (shooting), P. K. Banerjee (football) and Salim Durani (cricket). For 2025 there were 17 Arjuna awardees, including Tejaswin Shankar, Divya Deshmukh, Vidit Gujrathi and the badminton pair Gayatri Gopichand and Treesa Jolly.</p>
      <table><thead><tr><th>Award</th><th>Started</th><th>Cash prize</th><th>Rank</th></tr></thead><tbody><tr><td>Major Dhyan Chand Khel Ratna</td><td>1991-92</td><td>25 lakh rupees</td><td>Highest</td></tr><tr><td>Arjuna Award</td><td>1961</td><td>15 lakh rupees</td><td>Second-highest</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A shooter who wins two medals at the Olympic Games may receive the Khel Ratna. A young athlete with a fine record at the Asian Games may receive the Arjuna Award.</div>
      <div class="cp-note trap">The old name of the Khel Ratna was Rajiv Gandhi Khel Ratna, and it was changed in 2021. Do not confuse the new name with the Dhyan Chand Award, which is a different award.</div>
      <div class="cp-note exam">Khel Ratna means 25 lakh rupees and Arjuna means 15 lakh rupees. Viswanathan Anand is the first Khel Ratna recipient.</div>
      <div class="cp-mnemonic">Khel Ratna is the bigger one: 25 lakh. Arjuna is the next one: 15 lakh.</div>
    `
  },
  15: {
    questext: "Who was the first recipient of the Khel Ratna Award?",
    options: ["Sachin Tendulkar", "Major Dhyan Chand", "Viswanathan Anand", "Leander Paes"],
    correct: "3",
    exptext: "✅ Viswanathan Anand received the first award in 1991-92. 📌 First Khel Ratna, first chess player. ❌ Major Dhyan Chand is wrong because the award is named after him but he never received it."
  },
  16: {
    questext: "What is the cash prize of the Arjuna Award?",
    options: ["10 lakh rupees", "15 lakh rupees", "25 lakh rupees", "5 lakh rupees"],
    correct: "2",
    exptext: "✅ The Arjuna Award carries 15 lakh rupees. 📌 Arjuna is second, so its prize is smaller than the 25 lakh of the Khel Ratna. ❌ 25 lakh rupees belongs to the Khel Ratna."
  },
  17: {
    questext: "How many sportspersons were chosen for the Major Dhyan Chand Khel Ratna Award for the year 2025?",
    options: ["None", "One", "Two", "Four"],
    correct: "1",
    exptext: "✅ No sportsperson was chosen for 2025. 📌 It was the first such year since 2014. ❌ Four is the number for 2024, when Gukesh, Harmanpreet Singh, Praveen Kumar and Manu Bhaker won."
  },
  18: {
    type: "concept", icon: "🏑", accent: "#14b8a6", pauseTimer: true,
    title: "Sports Awards — Dronacharya Award and Dhyan Chand Award",
    html: `
      <p class="cp-lead">Some sports awards honour people behind the athletes. The <b>Dronacharya Award</b> is for coaches, and the <b>Dhyan Chand Award</b> is for lifetime service to sports.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/6.png" alt="Dronacharya Award statuette teacher teaching archer photo" data-caption="The Dronacharya Award statue honours coaches who train champion athletes." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Dronacharya Award began in <b>1985</b>. It is given to coaches who produce outstanding sportspersons at the international level. The first recipients were Bhalchandra Bhaskar Bhagwat (wrestling), O. M. Nambiar (athletics) and Om Prakash Bharadwaj (boxing). It has two groups: a regular group and a lifetime group.</p>
      <p class="cp-lead">The Dhyan Chand Award, whose full name is the Dhyan Chand Award for Lifetime Achievement in Sports and Games, began in <b>2002</b>. It is given to retired sportspersons for their lifetime contribution to sports. The first recipients were Shahuraj Birajdar (boxing), Ashok Diwan (hockey) and Aparna Ghosh (basketball).</p>
      <p class="cp-lead">In the National Sports Awards of 2025, three coaches received the regular Dronacharya Award and two coaches received the lifetime Dronacharya Award.</p>
      <table><thead><tr><th>Award</th><th>Started</th><th>Given to</th></tr></thead><tbody><tr><td>Arjuna Award</td><td>1961</td><td>Sportspersons for outstanding performance</td></tr><tr><td>Dronacharya Award</td><td>1985</td><td>Coaches</td></tr><tr><td>Dhyan Chand Award</td><td>2002</td><td>Retired sportspersons for lifetime contribution</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A wrestling coach whose students win many world medals may get the Dronacharya Award. A retired hockey player who served the game for forty years may get the Dhyan Chand Award.</div>
      <div class="cp-note trap">The Dhyan Chand Award is not the Khel Ratna. The Khel Ratna is for a top performance, but the Dhyan Chand Award is for a lifetime of service by a retired sportsperson.</div>
      <div class="cp-note exam">Remember the years in order: 1961 Arjuna, 1985 Dronacharya, 2002 Dhyan Chand.</div>
      <div class="cp-mnemonic">Years grow with each award: 61, 85, 02 (2002).</div>
    `
  },
  19: {
    questext: "The Dronacharya Award is given to which group?",
    options: ["Umpires", "Sports journalists", "Sports organisations", "Coaches"],
    correct: "4",
    exptext: "✅ The Dronacharya Award is for coaches. 📌 Dronacharya was the teacher of the Pandavas. ❌ Umpires have no such national award in this list."
  },
  20: {
    questext: "In which year was the Dhyan Chand Award for Lifetime Achievement in Sports and Games started?",
    options: ["2002", "1985", "1991", "2009"],
    correct: "1",
    exptext: "✅ The Dhyan Chand Award began in 2002. 📌 Think of 2002, the same year the first three awardees were named. ❌ 1985 is the year of the Dronacharya Award."
  },
  21: {
    questext: "Consider the following statements:\n1. The Dronacharya Award was started in 1985.\n2. The Dhyan Chand Award is given to retired sportspersons for their lifetime contribution to sports.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Dronacharya is the coach award of 1985. ❌ Saying only one is correct would miss either the year of the coach award or the lifetime idea of the Dhyan Chand Award."
  },
  22: {
    type: "concept", icon: "📚", accent: "#8b5cf6", pauseTimer: true,
    title: "Literary Awards — Jnanpith Award and Sahitya Akademi Award",
    html: `
      <p class="cp-lead">The <b>Jnanpith Award</b> is the highest literary honour of India. The Sahitya Akademi Award is also a major honour for writers.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/7.png" alt="Jnanpith Award bronze Goddess Saraswati statue photo" data-caption="The Jnanpith Award includes a bronze statue of Goddess Saraswati." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Jnanpith Award is given by the Bharatiya Jnanpith to writers for excellence in any of the 22 languages of the Eighth Schedule of the Constitution of India. It was started in <b>1961</b> and first given in 1965. It carries <b>11 lakh rupees</b>, a citation and a bronze statue of Goddess Saraswati.</p>
      <p class="cp-lead">The first recipient (1965) was G. Sankara Kurup, a Malayalam poet, for his poems Odakkuzhal, which means The Bamboo Flute. The first woman recipient (1976) was Ashapoorna Devi for her novel Pratham Pratishruti. Damodar Mauzo, a Konkani writer, received the 57th award. Vinod Kumar Shukla received the 59th award (2024).</p>
      <p class="cp-lead">The 60th Jnanpith Award, for the year 2025, went to the Tamil poet and lyricist R. Vairamuthu. He is the third Tamil writer to win it, after Akilan (1975) and Jayakanthan (2002). The 58th award went to Gulzar (Urdu) and Jagadguru Rambhadracharya (Sanskrit).</p>
      <p class="cp-lead">The Sahitya Akademi Award began in <b>1954</b> and recognises the best literary work in one of 24 languages, which are the 22 languages of the Eighth Schedule plus English and Rajasthani. The first award for Hindi was given in 1955 to Makhan Lal Chaturvedi for the poems Him Tarangini. The first award for English went to R. K. Narayan in 1960 for his novel The Guide.</p>
      <table><thead><tr><th>Award</th><th>Started</th><th>First recipient</th></tr></thead><tbody><tr><td>Jnanpith Award</td><td>1961 (first given 1965)</td><td>G. Sankara Kurup (Malayalam)</td></tr><tr><td>Sahitya Akademi Award (Hindi)</td><td>1954</td><td>Makhan Lal Chaturvedi, Him Tarangini</td></tr><tr><td>Sahitya Akademi Award (English)</td><td>1954</td><td>R. K. Narayan, The Guide</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A Tamil poet is chosen for the Jnanpith Award in 2026 for the year 2025. The award is named after the year of the work, not the year of the announcement.</div>
      <div class="cp-note trap">The Jnanpith Award was started in 1961 but was first given in 1965. A question may ask for either year.</div>
      <div class="cp-note exam">The three latest Jnanpith winners to remember are Gulzar and Rambhadracharya (58th), Vinod Kumar Shukla (59th) and R. Vairamuthu (60th).</div>
      <div class="cp-mnemonic">Kurup was the first, Ashapoorna the first woman, Vairamuthu the 60th.</div>
    `
  },
  23: {
    questext: "Who was the first recipient of the Jnanpith Award?",
    options: ["Ashapoorna Devi", "G. Sankara Kurup", "R. K. Narayan", "Vinod Kumar Shukla"],
    correct: "2",
    exptext: "✅ G. Sankara Kurup received the first Jnanpith Award in 1965. 📌 Remember the book name: The Bamboo Flute. ❌ Ashapoorna Devi was the first woman, in 1976."
  },
  24: {
    questext: "The 60th Jnanpith Award, for the year 2025, was given to whom?",
    options: ["Gulzar", "Vinod Kumar Shukla", "Damodar Mauzo", "R. Vairamuthu"],
    correct: "4",
    exptext: "✅ The Tamil poet R. Vairamuthu received the 60th award. 📌 Sixtieth award, third Tamil writer. ❌ Vinod Kumar Shukla received the 59th award."
  },
  25: {
    questext: "Which novel won R. K. Narayan the first Sahitya Akademi Award for English in 1960?",
    options: ["The Guide", "Malgudi Days", "Swami and Friends", "The Financial Expert"],
    correct: "1",
    exptext: "✅ The Guide won the award in 1960. 📌 The Guide is the novel that was also made into a film. ❌ Malgudi Days is a collection of stories, so it is not the answer."
  },
  26: {
    type: "concept", icon: "📖", accent: "#ec4899", pauseTimer: true,
    title: "Saraswati Samman, Vyas Samman and Kalidas Samman",
    html: `
      <p class="cp-lead">Three more awards honour writers and artists: the <b>Saraswati Samman</b>, the <b>Vyas Samman</b> and the <b>Kalidas Samman</b>. The key point is who gives each one.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/8.png" alt="Three side by side cards: Saraswati Samman (1991, K.K. Birla Foundation, 22 languages); Vy" data-caption="Three awards compared by year started and the body that gives each one." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Saraswati Samman is a yearly award for outstanding literary work in any of the 22 languages of the Eighth Schedule. It was started in <b>1991</b> and is given by the K. K. Birla Foundation. The first recipient was Harivansh Rai Bachchan (Hindi).</p>
      <p class="cp-lead">The Vyas Samman is a yearly award for outstanding literary work in Hindi. It was also started in <b>1991</b> by the K. K. Birla Foundation. The first recipient was Ram Vilas Sharma for his book Bharat ke Pracheen Bhasha Pariwar aur Hindi.</p>
      <p class="cp-lead">The Kalidas Samman is given by the Government of Madhya Pradesh in the fields of classical music, classical dance, theatre and fine arts. It began in <b>1980</b> and is named after the Sanskrit poet Kalidasa. The first recipients (1980) were Semmangudi Srinivasa Iyer and Mallikarjun Mansur, and the first woman recipient (1988) was M. S. Subbulakshmi.</p>
      <table><thead><tr><th>Award</th><th>Started</th><th>Given by</th><th>Field</th></tr></thead><tbody><tr><td>Saraswati Samman</td><td>1991</td><td>K. K. Birla Foundation</td><td>Literature in 22 languages</td></tr><tr><td>Vyas Samman</td><td>1991</td><td>K. K. Birla Foundation</td><td>Hindi literature</td></tr><tr><td>Kalidas Samman</td><td>1980</td><td>Government of Madhya Pradesh</td><td>Classical arts</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A Hindi novel is chosen for the Vyas Samman, and a Tamil poetry book is chosen for the Saraswati Samman. Both are given by the same foundation in the same year.</div>
      <div class="cp-note trap">The Saraswati Samman and the Vyas Samman are both given by the K. K. Birla Foundation. The Kalidas Samman is the odd one: it is given by a state government.</div>
      <div class="cp-note exam">Saraswati Samman means 22 languages and the Vyas Samman means Hindi only.</div>
      <div class="cp-mnemonic">Birla gives Saraswati and Vyas (both 1991). Madhya Pradesh gives Kalidas (1980).</div>
    `
  },
  27: {
    questext: "The Saraswati Samman is given by which body?",
    options: ["Sahitya Akademi", "Bharatiya Jnanpith", "K. K. Birla Foundation", "Government of Madhya Pradesh"],
    correct: "3",
    exptext: "✅ The K. K. Birla Foundation gives the Saraswati Samman. 📌 Birla gives Saraswati and Vyas. ❌ Bharatiya Jnanpith gives the Jnanpith Award, which is a different award."
  },
  28: {
    questext: "The Kalidas Samman is given by which government?",
    options: ["Government of Uttar Pradesh", "Government of Madhya Pradesh", "Government of Maharashtra", "Government of Karnataka"],
    correct: "2",
    exptext: "✅ The Government of Madhya Pradesh gives the Kalidas Samman. 📌 Kalidasa and Madhya Pradesh go together in this list. ❌ Uttar Pradesh is wrong because it has no such award in this group."
  },
  29: {
    questext: "Consider the following statements:\n1. The Vyas Samman is given for outstanding works in Hindi.\n2. The Kalidas Samman is given by the K. K. Birla Foundation.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Vyas means Hindi works, from 1991. ❌ Statement 2 is wrong because the Kalidas Samman is given by the Government of Madhya Pradesh."
  },
  30: {
    type: "concept", icon: "🎬", accent: "#f97316", pauseTimer: true,
    title: "Film Awards — Dadasaheb Phalke Award, National Film Awards and Filmfare Awards",
    html: `
      <p class="cp-lead">The <b>Dadasaheb Phalke Award</b> is the highest honour in Indian cinema. The National Film Awards are the government awards, and the Filmfare Awards are a famous private award.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/9.png" alt="Swarna Kamal golden lotus National Film Award medal photo" data-caption="The golden lotus medal is given with the Dadasaheb Phalke Award." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Dadasaheb Phalke Award was started in <b>1969</b> to honour Dadasaheb Phalke, the father of Indian cinema, for lifetime contribution to Indian cinema. The first recipient was the actress Devika Rani. The award carries 10 lakh rupees, a golden lotus and a shawl. Recent awardees are Mithun Chakraborty (for 2022), Mohanlal (for 2023) and Anant Nag (for 2024).</p>
      <p class="cp-lead">The National Film Awards are given by the President for the best films of a year. The 72nd awards, for films certified in 2024, were announced on 18 July 2026 and presented on 22 September 2026 at Ekta Nagar in Gujarat. It was the first time that the ceremony was held outside Delhi. Anant Nag received the Dadasaheb Phalke Award at this function.</p>
      <table><thead><tr><th>Edition</th><th>Films of year</th><th>Best Feature Film</th></tr></thead><tbody><tr><td>70th</td><td>2022</td><td>Aattam</td></tr><tr><td>71st</td><td>2023</td><td>12th Fail</td></tr><tr><td>72nd</td><td>2024</td><td>Article 370</td></tr></tbody></table>
      <p class="cp-lead">At the 72nd awards, Kartik Aaryan (Chandu Champion) and Mammootty (Bramayugam) shared Best Actor. Yami Gautam (Article 370) won Best Actress, and Rajkumar Periasamy (Amaran) won Best Director. At the 71st awards, Shah Rukh Khan (Jawan) and Vikrant Massey (12th Fail) shared Best Actor, and Rani Mukerji (Mrs Chatterjee versus Norway) won Best Actress.</p>
      <p class="cp-lead">At the Filmfare Awards 2024, the film 12th Fail won Best Film. Ranbir Kapoor (Animal) won Best Actor, Alia Bhatt (Rocky Aur Rani Kii Prem Kahaani) won Best Actress, and Vidhu Vinod Chopra won Best Director for 12th Fail.</p>
      <div class="cp-example"><b>Example:</b> A film made in 2024 wins at the 72nd National Film Awards held in 2026. The number of the award follows the count of ceremonies, not the year of the film.</div>
      <div class="cp-note trap">The Dadasaheb Phalke Award has no entries. It is chosen by a committee, while the other National Film Awards are chosen by juries from the submitted films.</div>
      <div class="cp-note exam">Remember the first recipient Devika Rani (1969) and the latest, Anant Nag (for 2024).</div>
      <div class="cp-mnemonic">Phalke in 1969, first Devika Rani, latest Anant Nag.</div>
    `
  },
  31: {
    questext: "Who was the first recipient of the Dadasaheb Phalke Award?",
    options: ["Raj Kapoor", "Satyajit Ray", "Lata Mangeshkar", "Devika Rani"],
    correct: "4",
    exptext: "✅ Devika Rani received it first, in 1969. 📌 First lady of Indian cinema, first Phalke award. ❌ Raj Kapoor and Satyajit Ray received it later."
  },
  32: {
    questext: "The Dadasaheb Phalke Award for 2024 was given to whom?",
    options: ["Mohanlal", "Anant Nag", "Mithun Chakraborty", "Waheeda Rehman"],
    correct: "2",
    exptext: "✅ The Kannada actor Anant Nag received it for 2024. 📌 Latest first: Anant Nag, then Mohanlal, then Mithun Chakraborty. ❌ Mohanlal received it for 2023."
  },
  33: {
    questext: "Which film won the Best Feature Film award at the 72nd National Film Awards?",
    options: ["Article 370", "12th Fail", "Aattam", "Amaran"],
    correct: "1",
    exptext: "✅ Article 370 won Best Feature Film for the year 2024. 📌 The 70th was Aattam, the 71st was 12th Fail and the 72nd was Article 370. ❌ 12th Fail was the winner at the 71st awards."
  },
  34: {
    questext: "In which year was the Dadasaheb Phalke Award started?",
    options: ["1954", "1961", "1969", "1985"],
    correct: "3",
    exptext: "✅ It was started in 1969. 📌 Phalke and 1969 go together. ❌ 1954 is the year of the Bharat Ratna and the Padma Awards."
  },
  35: {
    type: "concept", icon: "🌍", accent: "#06b6d4", pauseTimer: true,
    title: "Global Awards — Nobel Prize",
    html: `
      <p class="cp-lead">The <b>Nobel Prize</b> is the most famous award in the world. It honours great work in science, literature and peace.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/10.png" alt="Nobel Prize medal Alfred Nobel photo" data-caption="The Nobel Prize medal shows the face of Alfred Nobel, the Swedish inventor." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/11.png" alt="Six boxes in two rows: Peace (Oslo, Norway); Physics, Chemistry, Medicine, Literature, Eco" data-caption="The six Nobel Prizes and the city where each is awarded." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Nobel Prize began in <b>1901</b> by the will of Alfred Nobel, the Swedish inventor of dynamite. The prizes are Peace, Literature, Physics, Chemistry, Medicine and Economics. The Peace Prize is awarded in Oslo in Norway, and all the others are awarded in Stockholm in Sweden. The Economics prize was started in 1968 by Sweden's central bank (Sveriges Riksbank) in memory of Alfred Nobel.</p>
      <p class="cp-lead">The first recipient was Wilhelm Conrad Röntgen (Physics, 1901) for the discovery of X-rays. The first woman recipient was Marie Curie (1903), who is the only woman to win two Nobel Prizes: Physics in 1903 and Chemistry in 1911.</p>
      <table><thead><tr><th>Indian winner</th><th>Prize</th><th>Year</th></tr></thead><tbody><tr><td>Rabindranath Tagore</td><td>Literature (Geetanjali)</td><td>1913</td></tr><tr><td>C. V. Raman</td><td>Physics</td><td>1930</td></tr><tr><td>Mother Teresa</td><td>Peace</td><td>1979</td></tr><tr><td>Amartya Sen</td><td>Economics</td><td>1998</td></tr><tr><td>Venkatraman Ramakrishnan</td><td>Chemistry</td><td>2009</td></tr><tr><td>Kailash Satyarthi</td><td>Peace</td><td>2014</td></tr><tr><td>Abhijit Banerjee</td><td>Economics</td><td>2019</td></tr></tbody></table>
      <p class="cp-lead">In 2026 the winners were Karl Deisseroth, Peter Hegemann and Georg Nagel (Medicine, for optogenetics), Francis Halzen (Physics), Henri Kagan and Kenso Soai (Chemistry), Anne Carson (Literature), Navi Pillay (Peace) and Robert Hall and Michael Woodford (Economics).</p>
      <div class="cp-example"><b>Example:</b> Navi Pillay, a South African judge of Indian origin, received the Peace Prize for her efforts to promote peace and international law.</div>
      <div class="cp-note trap">The Abel Prize is called the Nobel Prize of mathematics because there is no Nobel Prize for mathematics.</div>
      <div class="cp-note exam">Rabindranath Tagore (1913) was the first Indian and the first Asian to win a Nobel Prize.</div>
      <div class="cp-mnemonic">Tagore 13, Raman 30, Teresa 79, Sen 98, Ramakrishnan 09, Satyarthi 14, Banerjee 19.</div>
    `
  },
  36: {
    questext: "Who was the first Indian to win a Nobel Prize?",
    options: ["C. V. Raman", "Amartya Sen", "Rabindranath Tagore", "Mother Teresa"],
    correct: "3",
    exptext: "✅ Rabindranath Tagore won in Literature in 1913 for Geetanjali. 📌 First Indian, first Asian, 1913. ❌ C. V. Raman won in Physics later, in 1930."
  },
  37: {
    questext: "In which city is the Nobel Peace Prize awarded?",
    options: ["Oslo", "Stockholm", "Geneva", "Copenhagen"],
    correct: "1",
    exptext: "✅ The Peace Prize is awarded in Oslo, Norway. 📌 Peace in Oslo, all others in Stockholm. ❌ Stockholm is tempting because the other five prizes are awarded there."
  },
  38: {
    questext: "Who won the Nobel Peace Prize in 2026?",
    options: ["Anne Carson", "Francis Halzen", "Karl Deisseroth", "Navi Pillay"],
    correct: "4",
    exptext: "✅ Navi Pillay of South Africa won the Peace Prize of 2026. 📌 Pillay for Peace, Carson for Literature. ❌ Anne Carson won the Literature prize of 2026."
  },
  39: {
    questext: "Who is the only woman to have won two Nobel Prizes?",
    options: ["Dorothy Hodgkin", "Marie Curie", "Mother Teresa", "Irène Joliot-Curie"],
    correct: "2",
    exptext: "✅ Marie Curie won in Physics (1903) and in Chemistry (1911). 📌 Two prizes, two subjects. ❌ Irène Joliot-Curie, her daughter, won only one prize."
  },
  40: {
    type: "concept", icon: "📰", accent: "#84cc16", pauseTimer: true,
    title: "Global Awards — Pulitzer Prize and Ramon Magsaysay Award",
    html: `
      <p class="cp-lead">Two famous international awards are the <b>Pulitzer Prize</b> for journalism and writing and the <b>Ramon Magsaysay Award</b> for service in Asia.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/12.png" alt="Ramon Magsaysay Award medal photo" data-caption="The Ramon Magsaysay Award medallion shows the face of the former Philippine President." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Pulitzer Prize was started in <b>1917</b> by the will of Joseph Pulitzer of the United States. It is awarded by Columbia University in New York. The fields are journalism, literature, drama and music. The first recipient was Herbert Bayard Swope (Reporting, 1917), and the first Indian was Gobind Behari Lal (Journalism, 1937).</p>
      <p class="cp-lead">Other Indian winners are Jhumpa Lahiri (Fiction, 2000, Interpreter of Maladies), Geeta Anand (Wall Street Journal reporting, 2003), Siddhartha Mukherjee (General Nonfiction, 2011, The Emperor of All Maladies) and the Indian staff of Reuters (Photography, 2020, for coverage of protests in Hong Kong).</p>
      <p class="cp-lead">The Ramon Magsaysay Award was started in <b>1957</b> by the Rockefeller Brothers Fund. It is named after Ramon Magsaysay, the former President of the Philippines, who was known for integrity and public service. The first Indian winner was Acharya Vinoba Bhave in 1958.</p>
      <table><thead><tr><th>Indian winner</th><th>Field</th><th>Year</th></tr></thead><tbody><tr><td>Acharya Vinoba Bhave</td><td>Public Service</td><td>1958</td></tr><tr><td>Kiran Bedi</td><td>Government Service</td><td>1994</td></tr><tr><td>Aruna Roy</td><td>Community Leadership</td><td>2000</td></tr><tr><td>Bezwada Wilson</td><td>Emergent Leadership</td><td>2016</td></tr><tr><td>Ravish Kumar</td><td>Journalism</td><td>2019</td></tr><tr><td>Dr. Ravi Kannan</td><td>Public service in the medical field</td><td>2023</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A journalist from New Delhi won the Magsaysay Award in 2019, which makes Ravish Kumar the latest journalist in this list.</div>
      <div class="cp-note trap">The Magsaysay Award is called the Nobel Prize of Asia, but it is not a Nobel Prize. It is given for service in Asia and is named after a Philippine President.</div>
      <div class="cp-note exam">Remember the first Indians: Vinoba Bhave (Magsaysay, 1958) and Gobind Behari Lal (Pulitzer, 1937).</div>
      <div class="cp-mnemonic">Pulitzer is in Columbia, Magsaysay is in the Philippines.</div>
    `
  },
  41: {
    questext: "Who was the first Indian to win the Ramon Magsaysay Award?",
    options: ["Kiran Bedi", "Aruna Roy", "Ravish Kumar", "Acharya Vinoba Bhave"],
    correct: "4",
    exptext: "✅ Acharya Vinoba Bhave won it in 1958. 📌 First Indian, 1958. ❌ Kiran Bedi won much later, in 1994."
  },
  42: {
    questext: "Who was the first Indian to win the Pulitzer Prize?",
    options: ["Jhumpa Lahiri", "Gobind Behari Lal", "Geeta Anand", "Siddhartha Mukherjee"],
    correct: "2",
    exptext: "✅ Gobind Behari Lal won for Journalism in 1937. 📌 First Indian, 1937. ❌ Jhumpa Lahiri won in 2000, many years later."
  },
  43: {
    questext: "The Pulitzer Prize is awarded by which university?",
    options: ["Harvard University", "Yale University", "Columbia University", "Oxford University"],
    correct: "3",
    exptext: "✅ Columbia University in New York awards the Pulitzer Prize. 📌 Pulitzer and Columbia both start with a hard sound, like a pair. ❌ Harvard is tempting but it does not award this prize."
  },
  44: {
    type: "concept", icon: "🏆", accent: "#a855f7", pauseTimer: true,
    title: "Global Awards — Booker Prize and Oscar Awards",
    html: `
      <p class="cp-lead">The <b>Booker Prize</b> honours the best novel written in English. The <b>Oscar Awards</b> are the top honour of world cinema.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/13.png" alt="Oscar statuette Academy Award gold photo" data-caption="The golden Oscar statuette given at the Academy Awards." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Awards_and_Honours/14.png" alt="Booker Prize trophy novel winner photo" data-caption="The Booker Prize trophy, given to the best novel in English." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Booker Prize began in <b>1969</b> in the United Kingdom for the best original novel written in English and published in the United Kingdom or Ireland. The first winner was P. H. Newby for Something to Answer For (1969). The first Indian winner was Arundhati Roy for The God of Small Things (1997). Other Indian winners are Kiran Desai (2006, The Inheritance of Loss) and Aravind Adiga (2008, The White Tiger).</p>
      <p class="cp-lead">The International Booker Prize is for a book translated into English, and the prize is shared by the author and the translator. Geetanjali Shree won it in 2022 for Tomb of Sand, and Banu Mushtaq won it in 2025 for Heart Lamp. The Booker Prize 2025 went to David Szalay for Flesh. The Booker Prize 2026 went to M. John Harrison for The End of Everything, and at the age of 81 he is the oldest winner.</p>
      <p class="cp-lead">The Oscar Awards, also called the Academy Awards, began in <b>1929</b>. The first winners were Emil Jannings (Best Actor) and Janet Gaynor (Best Actress). The first Indian winner was Bhanu Athaiya (Best Costume Design, Gandhi, 1983). Satyajit Ray received an Honorary Oscar in 1992, and A. R. Rahman won two Oscars in the same year (2009). The Elephant Whisperers (2023) won in the Documentary Short Film category.</p>
      <table><thead><tr><th>98th Oscars (2026)</th><th>Winner</th></tr></thead><tbody><tr><td>Best Picture</td><td>One Battle After Another</td></tr><tr><td>Best Director</td><td>Paul Thomas Anderson</td></tr><tr><td>Best Actor</td><td>Michael B. Jordan (Sinners)</td></tr><tr><td>Best Actress</td><td>Jessie Buckley (Hamnet)</td></tr><tr><td>Best Supporting Actress</td><td>Amy Madigan (Weapons)</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> Emmy Awards are given in the television industry and Grammy Awards in the music industry, so a famous singer wins a Grammy, not an Oscar.</div>
      <div class="cp-note trap">The Booker Prize is for novels in English, while the International Booker Prize is for translated books. Geetanjali Shree won the International Booker, not the Booker.</div>
      <div class="cp-note exam">Arundhati Roy (1997) is the first Indian Booker winner, and Bhanu Athaiya (1983) is the first Indian Oscar winner.</div>
      <div class="cp-mnemonic">Roy 1997, Desai 2006, Adiga 2008: R, D, A in order.</div>
    `
  },
  45: {
    questext: "Who was the first Indian to win the Booker Prize?",
    options: ["Arundhati Roy", "Kiran Desai", "Aravind Adiga", "Salman Rushdie"],
    correct: "1",
    exptext: "✅ Arundhati Roy won in 1997 for The God of Small Things. 📌 First Indian, first Roy. ❌ Kiran Desai won in 2006."
  },
  46: {
    questext: "Who was the first Indian to win an Oscar?",
    options: ["Satyajit Ray", "A. R. Rahman", "Bhanu Athaiya", "Resul Pookutty"],
    correct: "3",
    exptext: "✅ Bhanu Athaiya won in 1983 for costume design in Gandhi. 📌 First Indian Oscar, 1983. ❌ Satyajit Ray received an Honorary Oscar in 1992, not a regular one."
  },
  47: {
    questext: "Which film won Best Picture at the 98th Academy Awards in 2026?",
    options: ["Sinners", "Hamnet", "Frankenstein", "One Battle After Another"],
    correct: "4",
    exptext: "✅ One Battle After Another won Best Picture. 📌 It also won Best Director for Paul Thomas Anderson. ❌ Sinners won Best Actor and other awards but not Best Picture."
  },
  48: {
    questext: "Who won the Booker Prize in 2026?",
    options: ["David Szalay", "M. John Harrison", "Samantha Harvey", "Douglas Stuart"],
    correct: "2",
    exptext: "✅ M. John Harrison won for The End of Everything. 📌 Oldest winner, age 81. ❌ David Szalay won in 2025 for Flesh."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Awards_and_Honours/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a thin gold-lined laurel wreath, a few real-looking gold medals with ribbons and a subtle golden trophy" },
  "images/General_Awareness/Static_GK/Awards_and_Honours/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bharat Ratna medal peepal leaf photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/1.png. the Bharat Ratna medal shaped like a peepal leaf",
  "images/General_Awareness/Static_GK/Awards_and_Honours/2.png": { t: "fig", about: "Pyramid of three layers: Padma Vibhushan at the top (second-highest), Padma Bhushan in the middle (third-highest), Padma Shri at the base (fourth-highest)." },
  "images/General_Awareness/Static_GK/Awards_and_Honours/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Param Vir Chakra medal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/3.png. the Param Vir Chakra medal",
  "images/General_Awareness/Static_GK/Awards_and_Honours/4.png": { t: "fig", about: "Two ladders side by side: Wartime with Param Vir Chakra, Maha Vir Chakra, Vir Chakra; Peacetime with Ashoka Chakra, Kirti Chakra, Shaurya Chakra; the highest award at the top of each ladder." },
  "images/General_Awareness/Static_GK/Awards_and_Honours/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Arjuna Award bronze statuette archer photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/5.png. the Arjuna Award bronze statue of an archer with a bow",
  "images/General_Awareness/Static_GK/Awards_and_Honours/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dronacharya Award statuette teacher teaching archer photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/6.png. the Dronacharya Award bronze statue",
  "images/General_Awareness/Static_GK/Awards_and_Honours/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jnanpith Award bronze Goddess Saraswati statue photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/7.png. the bronze statue of Goddess Saraswati given with the award",
  "images/General_Awareness/Static_GK/Awards_and_Honours/8.png": { t: "fig", about: "Three side by side cards: Saraswati Samman (1991, K.K. Birla Foundation, 22 languages); Vyas Samman (1991, K.K. Birla Foundation, Hindi); Kalidas Samman (1980, Government of Madhya Pradesh, arts)." },
  "images/General_Awareness/Static_GK/Awards_and_Honours/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Swarna Kamal golden lotus National Film Award medal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/9.png. the golden lotus medal of the Dadasaheb Phalke Award",
  "images/General_Awareness/Static_GK/Awards_and_Honours/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nobel Prize medal Alfred Nobel photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/10.png. the Nobel Prize gold medal showing Alfred Nobel",
  "images/General_Awareness/Static_GK/Awards_and_Honours/11.png": { t: "fig", about: "Six boxes in two rows: Peace (Oslo, Norway); Physics, Chemistry, Medicine, Literature, Economics (Stockholm, Sweden); each box with its place name." },
  "images/General_Awareness/Static_GK/Awards_and_Honours/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ramon Magsaysay Award medal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/12.png. the medallion of the Ramon Magsaysay Award",
  "images/General_Awareness/Static_GK/Awards_and_Honours/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Oscar statuette Academy Award gold photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/13.png. the golden Oscar statuette",
  "images/General_Awareness/Static_GK/Awards_and_Honours/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Booker Prize trophy novel winner photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Awards_and_Honours/14.png. a Booker Prize trophy beside a winning novel"
});

/* CHANGE LOG
   - Civilian awards: the announcement is written as made on the eve of Republic Day (the award is given by the President afterwards).
   - Padma Awards: the lists of 2026 (5 Padma Vibhushan, 13 Padma Bhushan, 113 Padma Shri, 131 in all) replace the older list of 2025.
   - Major Dhyan Chand Khel Ratna Award: no one was chosen for 2025 (announced 18 August 2026, awards given 13 November 2026), the first such year since 2014. The Arjuna list of 2025 (17 awardees) replaces the list of 2024.
   - Jnanpith Award: the 60th award (for 2025) went to R. Vairamuthu (Tamil). The 57th award (2022) went to Damodar Mauzo, a Konkani writer; the older text calling him the first writer in English is corrected.
   - Dadasaheb Phalke Award: Mohanlal (for 2023) and Anant Nag (for 2024, given on 22 September 2026) added after Mithun Chakraborty.
   - National Film Awards: the 71st (films of 2023) and the 72nd (films of 2024, given on 22 September 2026 at Ekta Nagar, Gujarat) are added.
   - Nobel Prize: the winners of 2026 replace the older winners.
   - Booker Prize: the winners of 2025 (David Szalay) and 2026 (M. John Harrison) are added; the International Booker of 2025 (Banu Mushtaq) is added.
   - Oscar Awards: the winners of the 98th Academy Awards (2026) replace the list of 2025.
   - Filmfare Awards: the list of 2024 is kept; later editions are not added.
*/
