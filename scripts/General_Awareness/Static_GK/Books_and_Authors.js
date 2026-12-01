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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Books_and_Authors · 10 concept pages (+ overview) · 40 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "📚", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Books and Authors",
    thumb: {
      image: "images/General_Awareness/Static_GK/Books_and_Authors/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "BOOKS AND",
      line2: "AUTHORS",
      line3: "WHO WROTE WHAT",
      badge: "FULL CLASS",
      ribbon: "BOOKS • AUTHORS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Books and Authors Static GK | Who Wrote What | SSC CGL",
      altTitles: ["Important Books and Authors Trick for All Exams", "Autobiographies and Authors in One Class"],
      description: "Books and Authors questions come in every Staff Selection Commission exam. In this class we learn the books group by group, with one clue for each, so that you remember them easily.\n\n📌 IN THIS CLASS\n✅ Books by sports personalities and leaders\n✅ Classical, modern and foreign authors\n✅ Practice questions with simple explanations\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Sports personalities\n\n👍 Like, share, subscribe.\n\n#SSCCGL #BooksAndAuthors #StaticGK",
      tags: ["books and authors", "books and authors 2026", "books and authors static gk", "books and authors for ssc cgl", "books and authors for railways", "books and authors for banking", "important books and authors", "famous books and authors", "who wrote what", "autobiographies and authors", "books by sports personalities", "indian authors and books", "foreign authors and books", "classical indian writers", "static gk", "static gk for ssc cgl", "static gk tricks", "general awareness", "general awareness for ssc", "ssc cgl books authors quiz"],
      hashtags: ["SSCCGL", "BooksAndAuthors", "StaticGK"],
      thumbText: "BOOKS AND AUTHORS",
      pinnedComment: "📌 Solve the questions and write your score below 👇",
      communityPost: "📚 New class is live: Books and Authors. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Sports personalities",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, group-by-group class on famous books and the people who wrote them</u>. Exams ask 'Who wrote this book?' again and again, so we will learn each book together with its author and one small clue to remember it.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>10</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>40</b><span>Questions</span></div>
        <div class="cp-stat"><b>~60 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Books by Sports Personalities</b><br>The life stories of cricketers, boxers, athletes and chess players. We learn which champion wrote which book.</li>
        <li><b>Books by Political and Historical Figures: Indian Leaders</b><br>Books written by freedom fighters, thinkers and leaders of India, such as Mahatma Gandhi, Jawaharlal Nehru and Bhimrao Ramji Ambedkar.</li>
        <li><b>Books by Political and Historical Figures: World Leaders</b><br>Books written by leaders and public figures from other countries, such as Nelson Mandela and the Dalai Lama.</li>
        <li><b>Classical Old Indian Writers</b><br>The great works of ancient and medieval India, from Panini and Kalidasa to Tulsidas, and the travellers who wrote about India.</li>
        <li><b>New and Modern Indian Writers</b><br>The famous novels, stories and poems of Rabindranath Tagore, Premchand, Rasipuram Krishnaswami Narayan and others.</li>
        <li><b>Books by Indian Authors</b><br>Today's popular Indian writers and their best known books, with the writers who won the Booker Prize.</li>
        <li><b>Books by Foreign Authors</b><br>Famous novels from Britain, Russia, America and Japan, and who wrote them.</li>
        <li><b>Books by Foreign Authors: Non-Fiction</b><br>Famous books on economics, science, history and life, from Adam Smith to Stephen Hawking.</li>
        <li><b>Books by Film and Music Personalities</b><br>The life stories of actors, directors and musicians.</li>
        <li><b>Other Notable Autobiographies</b><br>Special life stories that were the first of their kind, and other well known memoirs.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Staff Selection Commission papers ask direct author-and-book questions every year. A clear group-wise memory wins these marks in seconds.</div>
    `
  },
  2: {
    type: "concept", icon: "🏏", accent: "#22c55e", pauseTimer: true,
    title: "Books by Sports Personalities",
    html: `
      <p class="cp-lead">Many champions have written the story of their own lives. <u>Learn the title together with the sport of the writer, because the title often hints at the sport.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/1.png" alt="Sachin Tendulkar batting portrait photo" data-caption="Sachin Tendulkar, the cricketer who wrote Playing It My Way with Boria Majumdar." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/2.png" alt="Mary Kom boxer portrait photo" data-caption="Mary Kom, the boxer from Manipur whose autobiography is called Unbreakable." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">An autobiography is the story of a person's life written by that person. A biography is written by someone else, for example The Nice Guy Who Finished First, which is the life story of cricketer Rahul Dravid written by Devendra Prabhudesai.</p>
      <table><thead><tr><th>Author</th><th>Book</th><th>Sport</th></tr></thead><tbody><tr><td>Sachin Tendulkar</td><td>Playing It My Way</td><td>Cricket</td></tr><tr><td>Sourav Ganguly</td><td>A Century Is Not Enough</td><td>Cricket</td></tr><tr><td>Kapil Dev</td><td>Straight from the Heart</td><td>Cricket</td></tr><tr><td>Yuvraj Singh</td><td>The Test of My Life</td><td>Cricket</td></tr><tr><td>Mary Kom</td><td>Unbreakable</td><td>Boxing</td></tr><tr><td>Sania Mirza</td><td>Ace Against Odds</td><td>Tennis</td></tr><tr><td>Saina Nehwal</td><td>Playing to Win</td><td>Badminton</td></tr><tr><td>Abhinav Bindra</td><td>A Shot at History</td><td>Shooting</td></tr><tr><td>Milkha Singh</td><td>The Race of My Life</td><td>Running</td></tr><tr><td>Vishwanathan Anand</td><td>Mind Master</td><td>Chess</td></tr><tr><td>Major Dhyan Chand</td><td>Goal</td><td>Hockey</td></tr></tbody></table>
      <table><thead><tr><th>Author</th><th>Book</th><th>Country</th></tr></thead><tbody><tr><td>Usain Bolt</td><td>Faster than Lightning</td><td>Jamaica</td></tr><tr><td>David Beckham</td><td>My Side</td><td>England</td></tr><tr><td>Mike Tyson</td><td>Undisputed Truth</td><td>United States</td></tr><tr><td>Maria Sharapova</td><td>Unstoppable</td><td>Russia</td></tr><tr><td>Muhammad Ali</td><td>The Soul of a Butterfly</td><td>United States</td></tr><tr><td>Shane Warne</td><td>No Spin</td><td>Australia</td></tr><tr><td>Chris Gayle</td><td>Six Machine</td><td>West Indies</td></tr></tbody></table>
      <div class="cp-note tip">The title often gives the clue. A Shot at History is about shooting, Ace Against Odds is about tennis, and Mind Master is about chess.</div>
      <div class="cp-note trap">Milkha Singh wrote The Race of My Life, and Usain Bolt wrote Faster than Lightning. Both are runners, so do not swap the two titles.</div>
      <div class="cp-note exam">Tendulkar's Playing It My Way was written with the help of Boria Majumdar, and Ganguly's A Century Is Not Enough also has a co-writer.</div>
      <div class="cp-mnemonic">Sachin plays it his way, Mary stays unbreakable.</div>
    `
  },
  3: {
    questext: "Playing It My Way is the autobiography of which sportsperson?",
    options: ["Sachin Tendulkar", "Sourav Ganguly", "Kapil Dev", "Yuvraj Singh"],
    correct: "1",
    exptext: "✅ Sachin Tendulkar wrote Playing It My Way with the help of Boria Majumdar. 📌 Playing a cricket shot is playing it your way. ❌ Sourav Ganguly is tempting because he also wrote a cricket book, but his title is A Century Is Not Enough."
  },
  4: {
    questext: "Which book is written by the boxer Mary Kom?",
    options: ["Ace Against Odds", "Unbreakable", "Playing to Win", "Goal"],
    correct: "2",
    exptext: "✅ Mary Kom wrote Unbreakable about her life as a boxer. 📌 A boxer who never breaks is unbreakable. ❌ Ace Against Odds is tempting because it is also by an Indian woman, but it was written by the tennis player Sania Mirza."
  },
  5: {
    questext: "Consider the following statements:\n1. Faster than Lightning is the autobiography of Usain Bolt.\n2. Mind Master is the autobiography of Milkha Singh.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 2", "Only 1", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Only statement 1 is correct. Mind Master was written by the chess player Vishwanathan Anand. 📌 Mind goes with chess, and lightning goes with a sprinter. ❌ Statement 2 mixes up a chess champion with a runner."
  },
  6: {
    questext: "Which of the following pairs is NOT correctly matched?",
    options: ["Saina Nehwal and Playing to Win", "Abhinav Bindra and A Shot at History", "Sania Mirza and Ace Against Odds", "Kapil Dev and The Race of My Life"],
    correct: "4",
    exptext: "✅ Kapil Dev wrote Straight from the Heart, while The Race of My Life was written by Milkha Singh. 📌 Kapil's heart won the World Cup. ❌ The other three pairs are correct, so they cannot be the answer."
  },
  7: {
    type: "concept", icon: "🗽", accent: "#f59e0b", pauseTimer: true,
    title: "Books by Political and Historical Figures: Indian Leaders",
    html: `
      <p class="cp-lead">Our freedom fighters and leaders wrote books that explain their ideas. <u>These books are among the most repeated author questions in every exam.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/3.png" alt="Jawaharlal Nehru portrait photo" data-caption="Jawaharlal Nehru, who wrote The Discovery of India while he was in prison." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/4.png" alt="Bhimrao Ramji Ambedkar portrait photo" data-caption="Bhimrao Ramji Ambedkar, the writer of Annihilation of Caste and The Buddha and His Dhamma." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Jawaharlal Nehru wrote The Discovery of India in prison at Ahmednagar Fort. He also wrote Glimpses of World History, Letters from a Father to His Daughter, A Bunch of Old Letters and An Autobiography, which is also called Toward Freedom.</p>
      <table><thead><tr><th>Author</th><th>Book</th></tr></thead><tbody><tr><td>Mahatma Gandhi</td><td>The Story of My Experiments with Truth; Hind Swaraj</td></tr><tr><td>Jawaharlal Nehru</td><td>The Discovery of India; Glimpses of World History</td></tr><tr><td>Maulana Abul Kalam Azad</td><td>India Wins Freedom</td></tr><tr><td>Bhimrao Ramji Ambedkar</td><td>Annihilation of Caste; The Buddha and His Dhamma; Riddles in Hinduism; Waiting for a Visa</td></tr><tr><td>Dadabhai Naoroji</td><td>Poverty and Un-British Rule in India</td></tr><tr><td>Surendranath Banerjee</td><td>A Nation in Making</td></tr><tr><td>Lala Lajpat Rai</td><td>Young India</td></tr><tr><td>Bal Gangadhar Tilak</td><td>The Arctic Home in the Vedas</td></tr><tr><td>Bipin Chandra Pal</td><td>Memories of My Life and Time</td></tr><tr><td>Bhagat Singh</td><td>Why I Am an Atheist</td></tr><tr><td>Swami Vivekananda</td><td>Raja Yoga; Karma Yoga</td></tr><tr><td>Sarojini Naidu</td><td>The Golden Threshold</td></tr><tr><td>Indira Gandhi</td><td>My Truth</td></tr><tr><td>Annie Besant</td><td>New India; Common Weal</td></tr></tbody></table>
      <table><thead><tr><th>Author</th><th>Book</th></tr></thead><tbody><tr><td>Lal Krishna Advani</td><td>My Country My Life</td></tr><tr><td>Pranab Mukherjee</td><td>The Coalition Years</td></tr><tr><td>Jaswant Singh</td><td>Defending India</td></tr><tr><td>Shashi Tharoor</td><td>The Great Indian Novel; An Era of Darkness; Why I Am a Hindu</td></tr><tr><td>Kiran Bedi</td><td>Fearless Governance</td></tr><tr><td>Sheikh Muhammad Abdullah</td><td>Aatish-e-Chinar</td></tr><tr><td>Jyotiba Phule</td><td>Gulamgiri; Sarvajanik Satyadharma</td></tr><tr><td>Tarabai Shinde</td><td>Stripurush Tulna</td></tr><tr><td>Dina Bandhu Mitra</td><td>Neel Darpan</td></tr><tr><td>Bankim Chandra Chattopadhyay</td><td>Anandmath</td></tr></tbody></table>
      <div class="cp-note trap">Gandhi wrote Hind Swaraj, and Lala Lajpat Rai wrote Young India. Do not confuse the book titled Young India with the weekly newspaper that Gandhi edited.</div>
      <div class="cp-note exam">Neel Darpan is a play about the cruelty of indigo planters, and Anandmath is the novel that contains the song Vande Mataram.</div>
      <div class="cp-mnemonic">Nehru discovered India, Ambedkar annihilated caste.</div>
    `
  },
  8: {
    questext: "Who wrote The Discovery of India?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose", "Sardar Vallabhbhai Patel"],
    correct: "2",
    exptext: "✅ Jawaharlal Nehru wrote The Discovery of India while he was in prison at Ahmednagar Fort. 📌 A prime minister discovering his country. ❌ Mahatma Gandhi is tempting because he also wrote about India, but his book is Hind Swaraj."
  },
  9: {
    questext: "Hind Swaraj, written in 1909, is a book by which person?",
    options: ["Bal Gangadhar Tilak", "Lala Lajpat Rai", "Mahatma Gandhi", "Dadabhai Naoroji"],
    correct: "3",
    exptext: "✅ Mahatma Gandhi wrote Hind Swaraj in 1909. 📌 Hind Swaraj means India's self-rule, which was Gandhi's dream. ❌ Lala Lajpat Rai wrote Young India, which is easy to confuse with Gandhi's newspaper."
  },
  10: {
    questext: "Poverty and Un-British Rule in India is a famous book by which leader?",
    options: ["Surendranath Banerjee", "Bipin Chandra Pal", "Gopal Krishna Gokhale", "Dadabhai Naoroji"],
    correct: "4",
    exptext: "✅ Dadabhai Naoroji wrote this book to explain the drain of wealth from India. 📌 Naoroji is the Grand Old Man of India. ❌ Surendranath Banerjee is tempting because he wrote A Nation in Making."
  },
  11: {
    questext: "Consider the following statements:\n1. Why I Am an Atheist was written by Bhagat Singh.\n2. India Wins Freedom was written by Maulana Abul Kalam Azad.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Both are correct. Bhagat Singh wrote about his beliefs, and Azad wrote the story of the freedom struggle. 📌 Azad wins freedom. ❌ Choosing only one statement is the common mistake."
  },
  12: {
    type: "concept", icon: "🌍", accent: "#ef4444", pauseTimer: true,
    title: "Books by Political and Historical Figures: World Leaders",
    html: `
      <p class="cp-lead">Leaders and public figures from other countries have also written famous books. <u>Learn each book with the name of its writer and the country of the writer.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/5.png" alt="Nelson Mandela portrait photo" data-caption="Nelson Mandela, who wrote Long Walk to Freedom about his fight against apartheid." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Nelson Mandela wrote Long Walk to Freedom about his long fight against apartheid, which was a system of unfair rules based on race in South Africa. The 14th Dalai Lama wrote Freedom in Exile about his life after he left Tibet.</p>
      <table><thead><tr><th>Author</th><th>Book</th></tr></thead><tbody><tr><td>Nelson Mandela</td><td>Long Walk to Freedom</td></tr><tr><td>The 14th Dalai Lama</td><td>Freedom in Exile</td></tr><tr><td>Michelle Obama</td><td>Becoming</td></tr><tr><td>Barack Obama</td><td>Dreams from My Father</td></tr><tr><td>Hillary Rodham Clinton</td><td>Living History; What Happened</td></tr><tr><td>Benazir Bhutto</td><td>Daughter of Destiny</td></tr><tr><td>Bill Gates</td><td>The Road Ahead</td></tr><tr><td>Arnold Schwarzenegger</td><td>Total Recall</td></tr><tr><td>Anne Frank</td><td>The Diary of a Young Girl</td></tr><tr><td>Adolf Hitler</td><td>Mein Kampf</td></tr></tbody></table>
      <div class="cp-note tip">The title often points to the person. Becoming is the story of Michelle Obama's journey, and Daughter of Destiny is the story of Benazir Bhutto, who was a daughter of a Prime Minister.</div>
      <div class="cp-note trap">Do not give Becoming to Barack Obama. Barack Obama wrote Dreams from My Father, and Becoming was written by his wife, Michelle Obama.</div>
      <div class="cp-note exam">The Diary of a Young Girl was written by Anne Frank when she was hiding in Amsterdam during the Second World War.</div>
      <div class="cp-mnemonic">Mandela walks long, the Dalai Lama lives in exile.</div>
    `
  },
  13: {
    questext: "Long Walk to Freedom is the autobiography of which leader?",
    options: ["Mahatma Gandhi", "Martin Luther King", "Nelson Mandela", "Barack Obama"],
    correct: "3",
    exptext: "✅ Nelson Mandela wrote Long Walk to Freedom about his fight against apartheid in South Africa. 📌 A long walk equals a long prison term. ❌ Mahatma Gandhi is tempting because he also fought for freedom, but he wrote another book."
  },
  14: {
    questext: "Freedom in Exile is the autobiography of which person?",
    options: ["Mother Teresa", "Nelson Mandela", "Aung San Suu Kyi", "The 14th Dalai Lama"],
    correct: "4",
    exptext: "✅ The 14th Dalai Lama wrote Freedom in Exile about his life after leaving Tibet. 📌 Exile means living away from home. ❌ Nelson Mandela is tempting because the title is about freedom, but his book is Long Walk to Freedom."
  },
  15: {
    questext: "Which of the following books was written by Michelle Obama?",
    options: ["Becoming", "Dreams from My Father", "The Road Ahead", "Total Recall"],
    correct: "1",
    exptext: "✅ Michelle Obama wrote Becoming. 📌 Michelle is becoming a writer after being First Lady. ❌ Dreams from My Father is tempting because it is also by an Obama, but it was written by Barack Obama."
  },
  16: {
    questext: "Consider the following statements:\n1. Mein Kampf was written by Adolf Hitler.\n2. Dreams from My Father was written by Barack Obama.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Both 1 and 2", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Both are correct. Hitler wrote Mein Kampf, and Barack Obama wrote Dreams from My Father. 📌 Obama's father is the dream. ❌ Choosing only one statement is the common mistake."
  },
  17: {
    type: "concept", icon: "🏛️", accent: "#8b5cf6", pauseTimer: true,
    title: "Classical Old Indian Writers",
    html: `
      <p class="cp-lead">India has a very old tradition of writing, from grammar and poetry to history and plays. <u>Learn each classical book with its writer, because exams almost always ask the pair.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/6.png" alt="Rajatarangini manuscript Kalhana Kashmir photo" data-caption="An old manuscript of the Rajatarangini, the history of Kashmir written by Kalhana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/7.png" alt="Raja Ravi Varma Shakuntala painting" data-caption="Shakuntala, the heroine of the play Abhijnana Shakuntalam by Kalidasa." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Kalidasa is called the greatest Sanskrit poet and playwright. His works include the plays Abhijnana Shakuntalam and Malvikagnimitra, the poems Raghuvamsha and Kumarasambhava, and the poems Meghaduta and Ritusamhara.</p>
      <table><thead><tr><th>Writer</th><th>Work</th><th>What it is</th></tr></thead><tbody><tr><td>Panini</td><td>Ashtadhyayi</td><td>Sanskrit grammar</td></tr><tr><td>Kalidasa</td><td>Abhijnana Shakuntalam; Meghaduta; Raghuvamsha</td><td>Plays and poems</td></tr><tr><td>Asvaghosha</td><td>Buddhacharita</td><td>Life of the Buddha</td></tr><tr><td>Vatsyayana</td><td>Kama Sutra</td><td>A book on human relations</td></tr><tr><td>Vishnu Sharma</td><td>Panchatantra</td><td>Animal stories with morals</td></tr><tr><td>Kalhana</td><td>Rajatarangini</td><td>History of Kashmir</td></tr><tr><td>Jayadeva</td><td>Gita Govinda</td><td>Poem on Krishna and Radha</td></tr><tr><td>Nandikeshvara</td><td>Abhinaya Darpan</td><td>Dance and drama</td></tr><tr><td>Sarngadeva</td><td>Sangita Ratnakar</td><td>Book on music</td></tr><tr><td>Adikavi Pampa</td><td>Vikramarjuna Vijaya</td><td>Kannada epic</td></tr><tr><td>Bhaskara</td><td>Lilavati</td><td>Mathematics</td></tr><tr><td>Bhavabhuti</td><td>Malatimadhava</td><td>A play</td></tr><tr><td>Tulsidas</td><td>Ramcharitmanas</td><td>Story of Rama</td></tr><tr><td>Malik Muhammad Jayasi</td><td>Padmavat</td><td>Epic poem</td></tr></tbody></table>
      <table><thead><tr><th>Traveller</th><th>Book</th><th>Country of the traveller</th></tr></thead><tbody><tr><td>Megasthenes</td><td>Indica</td><td>Greece</td></tr><tr><td>Hiuen Tsiang</td><td>Si-Yu-Ki</td><td>China</td></tr><tr><td>Al-Biruni</td><td>Kitab-ul-Hind</td><td>Central Asia</td></tr></tbody></table>
      <div class="cp-note trap">Kalhana wrote the Rajatarangini, which is the first great history book of India. Do not confuse it with the work of Kalidasa, who wrote poems and plays.</div>
      <div class="cp-note exam">Megasthenes wrote Indica after visiting the court of Chandragupta Maurya, and Hiuen Tsiang came in the time of Harshavardhana.</div>
      <div class="cp-mnemonic">Kalidasa wrote the poems; Kalhana kept the history of Kashmir.</div>
    `
  },
  18: {
    questext: "Rajatarangini, the history of Kashmir, was written by",
    options: ["Banabhatta", "Bilhana", "Vishakhadatta", "Kalhana"],
    correct: "4",
    exptext: "✅ Kalhana wrote the Rajatarangini in the twelfth century. 📌 Kalhana, Kashmir, and K sound the same. ❌ Bilhana is tempting because he was also from Kashmir, but he wrote a different poem."
  },
  19: {
    questext: "Which of the following is NOT a work of Kalidasa?",
    options: ["Buddhacharita", "Meghaduta", "Raghuvamsha", "Abhijnana Shakuntalam"],
    correct: "1",
    exptext: "✅ Buddhacharita was written by Asvaghosha, and it tells the life of the Buddha. 📌 Buddha equals Asvaghosha. ❌ Meghaduta is tempting as a wrong answer, but it is a famous poem by Kalidasa."
  },
  20: {
    questext: "The Panchatantra, a collection of animal stories, was written by",
    options: ["Jayadeva", "Vishnu Sharma", "Vatsyayana", "Panini"],
    correct: "2",
    exptext: "✅ Vishnu Sharma wrote the Panchatantra to teach wisdom to princes. 📌 Pancha means five, and tantra means books, so the work has five parts. ❌ Vatsyayana is tempting because he is also a classical writer, but he wrote the Kama Sutra."
  },
  21: {
    questext: "Consider the following statements:\n1. Kama Sutra was written by Vatsyayana.\n2. Gita Govinda was written by Jayadeva.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. Vatsyayana wrote the Kama Sutra, and Jayadeva wrote the Gita Govinda. 📌 Jayadeva sang to Govinda, who is Krishna. ❌ Choosing only one statement is the common mistake."
  },
  22: {
    type: "concept", icon: "🖋️", accent: "#0ea5e9", pauseTimer: true,
    title: "New and Modern Indian Writers",
    html: `
      <p class="cp-lead">This group has the writers who shaped modern Indian writing in many languages. <u>Learn each famous book with its writer and the language of the writer where it helps.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/8.png" alt="Rabindranath Tagore portrait Nobel Prize 1913 photo" data-caption="Rabindranath Tagore, who won the Nobel Prize in Literature in 1913 for Gitanjali." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/9.png" alt="Munshi Premchand portrait photo" data-caption="Munshi Premchand, the writer of Godan, Gaban and Nirmala." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Rabindranath Tagore won the Nobel Prize in Literature in 1913 for Gitanjali, which makes him the first Asian to win this prize. Munshi Premchand wrote the novels Godan, Gaban and Nirmala and many short stories.</p>
      <table><thead><tr><th>Writer</th><th>Famous books</th></tr></thead><tbody><tr><td>Rabindranath Tagore</td><td>Gitanjali; Kabuliwala; Galpaguchchha; Nationalism</td></tr><tr><td>Munshi Premchand</td><td>Godan; Gaban; Nirmala; Kaphan; Idgah; Namak ka Daroga; Mansarovar</td></tr><tr><td>Harivansh Rai Bachchan</td><td>Madhushala; In the Afternoon of Time</td></tr><tr><td>Raja Rao</td><td>Kanthapura</td></tr><tr><td>Rasipuram Krishnaswami Narayan</td><td>Swami and Friends; Malgudi Days; The Guide; The English Teacher; The Dark Room</td></tr><tr><td>Mulk Raj Anand</td><td>Untouchable; Coolie; Sword and Sickle; The Village; Across the Black Waters; Seven Summers</td></tr><tr><td>Sri Aurobindo</td><td>The Life Divine; The Secret of the Veda</td></tr><tr><td>Paramahansa Yogananda</td><td>Autobiography of a Yogi</td></tr><tr><td>Vikram Seth</td><td>A Suitable Boy</td></tr><tr><td>Khushwant Singh</td><td>A Train to Pakistan; Truth, Love and a Little Malice</td></tr></tbody></table>
      <div class="cp-note trap">Rasipuram Krishnaswami Narayan created the imaginary town of Malgudi, and Mulk Raj Anand wrote about the poor and the untouchables. Do not swap their books.</div>
      <div class="cp-note exam">Madhushala is a poem written by Harivansh Rai Bachchan, who is the father of the actor Amitabh Bachchan.</div>
      <div class="cp-mnemonic">Tagore sang Gitanjali, Premchand gave Godan.</div>
    `
  },
  23: {
    questext: "Gitanjali, for which the Nobel Prize in Literature was awarded in 1913, was written by",
    options: ["Rabindranath Tagore", "Sarojini Naidu", "Bankim Chandra Chattopadhyay", "Mulk Raj Anand"],
    correct: "1",
    exptext: "✅ Rabindranath Tagore won the Nobel Prize in Literature in 1913 for Gitanjali. 📌 Gitanjali means an offering of songs. ❌ Bankim Chandra Chattopadhyay is tempting because he was also from Bengal, but he wrote Anandmath."
  },
  24: {
    questext: "Godan is a famous novel by which writer?",
    options: ["Rasipuram Krishnaswami Narayan", "Munshi Premchand", "Raja Rao", "Harivansh Rai Bachchan"],
    correct: "2",
    exptext: "✅ Munshi Premchand wrote Godan, which tells the story of a poor farmer. 📌 Go means cow, and Godan means the gift of a cow. ❌ Rasipuram Krishnaswami Narayan is tempting because he is also a famous novelist, but he wrote about Malgudi."
  },
  25: {
    questext: "Untouchable and Coolie are novels by which writer?",
    options: ["Khushwant Singh", "Vikram Seth", "Mulk Raj Anand", "Raja Rao"],
    correct: "3",
    exptext: "✅ Mulk Raj Anand wrote about the poor and the people who were treated as untouchable. 📌 Anand is the voice of the poor. ❌ Khushwant Singh is tempting because he wrote about the partition, in A Train to Pakistan."
  },
  26: {
    questext: "Consider the following statements:\n1. Madhushala was written by Harivansh Rai Bachchan.\n2. Kanthapura was written by Raja Rao.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Neither 1 nor 2", "Both 1 and 2"],
    correct: "4",
    exptext: "✅ Both are correct. Harivansh Rai Bachchan wrote Madhushala, and Raja Rao wrote Kanthapura. 📌 Madhushala means a house of wine, and it was written by the father of Amitabh. ❌ Choosing only one statement is the common mistake."
  },
  27: {
    type: "concept", icon: "📖", accent: "#ec4899", pauseTimer: true,
    title: "Books by Indian Authors",
    html: `
      <p class="cp-lead">This group has the popular Indian writers of today. <u>Some of them have won the Booker Prize, which is one of the biggest prizes in English writing, so learn those first.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/10.png" alt="Arundhati Roy author portrait photo" data-caption="Arundhati Roy, who won the Booker Prize in 1997 for The God of Small Things." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/11.png" alt="Aravind Adiga author portrait photo" data-caption="Aravind Adiga, who won the Booker Prize in 2008 for The White Tiger." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Three Indian writers won the Booker Prize in this group. Arundhati Roy won in 1997 for The God of Small Things, Kiran Desai won in 2006 for The Inheritance of Loss, and Aravind Adiga won in 2008 for The White Tiger.</p>
      <table><thead><tr><th>Writer</th><th>Famous books</th></tr></thead><tbody><tr><td>Arundhati Roy</td><td>The God of Small Things; The Ministry of Utmost Happiness</td></tr><tr><td>Aravind Adiga</td><td>The White Tiger; Selection Day; Last Man in Tower</td></tr><tr><td>Kiran Desai</td><td>The Inheritance of Loss</td></tr><tr><td>Salman Rushdie</td><td>Midnight's Children; The Satanic Verses; Knife</td></tr><tr><td>Jhumpa Lahiri</td><td>Interpreter of Maladies; The Namesake; Unaccustomed Earth</td></tr><tr><td>Amitav Ghosh</td><td>Sea of Poppies; River of Smoke; The Hungry Tide</td></tr><tr><td>Rohinton Mistry</td><td>A Fine Balance</td></tr><tr><td>Vikas Swarup</td><td>Slumdog Millionaire</td></tr><tr><td>Taslima Nasrin</td><td>Lajja</td></tr></tbody></table>
      <table><thead><tr><th>Writer</th><th>Famous books</th></tr></thead><tbody><tr><td>Chetan Bhagat</td><td>Half Girlfriend; Five Point Someone; One Night at the Call Centre; Revolution 2020</td></tr><tr><td>Amish Tripathi</td><td>The Immortals of Meluha; The Secret of the Nagas; The Oath of the Vayuputras; Raavan</td></tr><tr><td>Devdutt Pattanaik</td><td>Myth = Mithya; Sita</td></tr><tr><td>Ruskin Bond</td><td>The Room on the Roof; The Blue Umbrella</td></tr><tr><td>Sudha Murty</td><td>The Gopi Diaries; Wise and Otherwise; Dollar Bahu</td></tr><tr><td>Chitra Banerjee Divakaruni</td><td>The Palace of Illusions; The Forest of Enchantments</td></tr><tr><td>Anita Desai</td><td>Fasting, Feasting; In Custody</td></tr><tr><td>Nirad Chandra Chaudhuri</td><td>The Autobiography of an Unknown Indian</td></tr></tbody></table>
      <div class="cp-note tip">Amish Tripathi writes about Lord Shiva in a series of three books: The Immortals of Meluha, The Secret of the Nagas and The Oath of the Vayuputras.</div>
      <div class="cp-note trap">Do not give The White Tiger to Arundhati Roy because both won the Booker Prize. The White Tiger was written by Aravind Adiga.</div>
      <div class="cp-note exam">The film Slumdog Millionaire was based on the novel Q and A by Vikas Swarup, who is a diplomat.</div>
      <div class="cp-mnemonic">Roy had small things, Adiga had the white tiger, Desai had a loss.</div>
    `
  },
  28: {
    questext: "The God of Small Things, which won the Booker Prize in 1997, was written by",
    options: ["Kiran Desai", "Arundhati Roy", "Anita Desai", "Jhumpa Lahiri"],
    correct: "2",
    exptext: "✅ Arundhati Roy won the Booker Prize in 1997 for her first novel. 📌 Roy and small things. ❌ Kiran Desai is tempting because she also won the Booker Prize, but her prize came in 2006 for The Inheritance of Loss."
  },
  29: {
    questext: "Which novel won the Booker Prize in 2008 and was written by Aravind Adiga?",
    options: ["The Inheritance of Loss", "A Fine Balance", "The White Tiger", "Interpreter of Maladies"],
    correct: "3",
    exptext: "✅ Aravind Adiga won the Booker Prize in 2008 for The White Tiger. 📌 A white tiger is a rare thing, like a Booker win. ❌ The Inheritance of Loss is tempting because it won the Booker Prize earlier, in 2006, but it is by Kiran Desai."
  },
  30: {
    questext: "The Immortals of Meluha is the first book of a series written by",
    options: ["Devdutt Pattanaik", "Chetan Bhagat", "Ruskin Bond", "Amish Tripathi"],
    correct: "4",
    exptext: "✅ Amish Tripathi wrote the Shiva Trilogy, which starts with The Immortals of Meluha. 📌 Meluha begins the Shiva story. ❌ Devdutt Pattanaik is tempting because he also writes on mythology, but his books explain myths."
  },
  31: {
    questext: "Consider the following statements:\n1. Five Point Someone was written by Chetan Bhagat.\n2. The Namesake was written by Chetan Bhagat.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The Namesake was written by Jhumpa Lahiri. 📌 Five Point Someone is about students, so it is Bhagat. ❌ Statement 2 is a trap because both writers are Indian and popular."
  },
  32: {
    type: "concept", icon: "🌐", accent: "#14b8a6", pauseTimer: true,
    title: "Books by Foreign Authors",
    html: `
      <p class="cp-lead">Many world famous novels are asked in exams. <u>Learn the writer and the country, and remember that many titles are easy to guess from the story.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/12.png" alt="Leo Tolstoy portrait photo" data-caption="Leo Tolstoy, the Russian writer of Anna Karenina and War and Peace." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/13.png" alt="George Orwell portrait photo" data-caption="George Orwell, the writer of Animal Farm and Nineteen Eighty-Four." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Leo Tolstoy was a Russian writer. Jane Austen and Thomas Hardy were English writers, and Mark Twain and Harper Lee were American writers. Haruki Murakami and Kenzaburo Oe are Japanese writers.</p>
      <table><thead><tr><th>Writer</th><th>Famous books</th><th>Country</th></tr></thead><tbody><tr><td>Leo Tolstoy</td><td>Anna Karenina; War and Peace; Resurrection</td><td>Russia</td></tr><tr><td>Jane Austen</td><td>Pride and Prejudice; Sense and Sensibility; Mansfield Park; Emma</td><td>England</td></tr><tr><td>Thomas Hardy</td><td>Tess of the d'Urbervilles</td><td>England</td></tr><tr><td>Lewis Carroll</td><td>Alice's Adventures in Wonderland</td><td>England</td></tr><tr><td>Edward Morgan Forster</td><td>A Passage to India</td><td>England</td></tr><tr><td>George Orwell</td><td>Animal Farm</td><td>England</td></tr><tr><td>Rudyard Kipling</td><td>The Jungle Book; The Man Who Would Be King; Rikki-Tikki-Tavi</td><td>England</td></tr><tr><td>Roald Dahl</td><td>Charlie and the Chocolate Factory; Boy</td><td>England</td></tr><tr><td>Joanne Kathleen Rowling</td><td>Harry Potter and the Prisoner of Azkaban; The Tales of Beedle the Bard</td><td>England</td></tr><tr><td>Anna Sewell</td><td>Black Beauty</td><td>England</td></tr></tbody></table>
      <table><thead><tr><th>Writer</th><th>Famous books</th><th>Country</th></tr></thead><tbody><tr><td>Mark Twain</td><td>The Adventures of Huckleberry Finn; The Gilded Age</td><td>United States</td></tr><tr><td>Harper Lee</td><td>To Kill a Mockingbird</td><td>United States</td></tr><tr><td>Francis Scott Fitzgerald</td><td>The Great Gatsby</td><td>United States</td></tr><tr><td>Ernest Hemingway</td><td>A Movable Feast</td><td>United States</td></tr><tr><td>Margaret Atwood</td><td>The Handmaid's Tale; The Testaments</td><td>Canada</td></tr><tr><td>Bernardine Evaristo</td><td>Girl, Woman, Other</td><td>England</td></tr><tr><td>Haruki Murakami</td><td>A Wild Sheep Chase</td><td>Japan</td></tr><tr><td>Kenzaburo Oe</td><td>The Silent Cry</td><td>Japan</td></tr><tr><td>George Bernard Shaw</td><td>Caesar and Cleopatra</td><td>Ireland</td></tr><tr><td>Arthur Charles Clarke</td><td>2001: A Space Odyssey</td><td>England</td></tr></tbody></table>
      <div class="cp-note trap">The Handmaid's Tale and its sequel, The Testaments, were written by Margaret Atwood, who is Canadian. Do not give them to an American writer.</div>
      <div class="cp-note exam">A Passage to India is written by an English writer, but it is about India during British rule.</div>
      <div class="cp-mnemonic">Tolstoy wrote a long war and an unhappy Anna.</div>
    `
  },
  33: {
    questext: "Anna Karenina and War and Peace were written by which writer?",
    options: ["Fyodor Dostoevsky", "Anton Chekhov", "Leo Tolstoy", "Maxim Gorky"],
    correct: "3",
    exptext: "✅ Leo Tolstoy wrote both Anna Karenina and War and Peace. 📌 Tolstoy equals Russia equals war and peace. ❌ Fyodor Dostoevsky is tempting because he was also a great Russian novelist, but he wrote Crime and Punishment."
  },
  34: {
    questext: "A Passage to India is a novel by",
    options: ["Rudyard Kipling", "George Orwell", "Salman Rushdie", "Edward Morgan Forster"],
    correct: "4",
    exptext: "✅ Edward Morgan Forster wrote A Passage to India in 1924. 📌 A passage is a way to India. ❌ Rudyard Kipling is tempting because he also wrote about India, but his famous work is The Jungle Book."
  },
  35: {
    questext: "Animal Farm, a story in which animals rule a farm, was written by",
    options: ["George Orwell", "Roald Dahl", "Lewis Carroll", "Anna Sewell"],
    correct: "1",
    exptext: "✅ George Orwell wrote Animal Farm in 1945. 📌 Orwell has a farm. ❌ Anna Sewell is tempting because she also wrote about animals, but her book is Black Beauty."
  },
  36: {
    questext: "Which of the following pairs is NOT correctly matched?",
    options: ["Thomas Hardy and Tess of the d'Urbervilles", "Margaret Atwood and The Great Gatsby", "Harper Lee and To Kill a Mockingbird", "Mark Twain and The Adventures of Huckleberry Finn"],
    correct: "2",
    exptext: "✅ The Great Gatsby was written by Francis Scott Fitzgerald, not Margaret Atwood. 📌 Gatsby is a Fitzgerald. ❌ The other three pairs are correct, so they are not the answer."
  },
  37: {
    type: "concept", icon: "🧠", accent: "#f97316", pauseTimer: true,
    title: "Books by Foreign Authors: Non-Fiction",
    html: `
      <p class="cp-lead">Not every famous book is a story. Some explain money, science, history or how to live. <u>Learn the writer of each, because the title alone does not tell you the subject.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/14.png" alt="Stephen Hawking portrait wheelchair photo" data-caption="Stephen Hawking, the physicist who wrote A Brief History of Time." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/15.png" alt="Charles Darwin portrait photo" data-caption="Charles Darwin, the scientist who wrote On the Origin of Species." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Adam Smith, a Scottish thinker, wrote The Inquiry into the Nature and Causes of the Wealth of Nations, which is the first great book on economics. John Maynard Keynes wrote The General Theory of Employment, Interest and Money, which explains how governments can fight unemployment.</p>
      <table><thead><tr><th>Writer</th><th>Book</th><th>Subject</th></tr></thead><tbody><tr><td>Adam Smith</td><td>The Wealth of Nations; The Theory of Moral Sentiments</td><td>Economics</td></tr><tr><td>John Maynard Keynes</td><td>The General Theory of Employment, Interest and Money</td><td>Economics</td></tr><tr><td>John Hicks</td><td>Capital and Growth</td><td>Economics</td></tr><tr><td>Stephen Hawking</td><td>A Brief History of Time</td><td>Science</td></tr><tr><td>Charles Darwin</td><td>On the Origin of Species</td><td>Science</td></tr><tr><td>William Dalrymple</td><td>The Anarchy; The Last Mughal; White Mughals; The Golden Road</td><td>History</td></tr><tr><td>Viktor Frankl</td><td>Man's Search for Meaning</td><td>Life and mind</td></tr><tr><td>David Vise</td><td>The Google Story</td><td>Business</td></tr><tr><td>Maya Angelou</td><td>I Know Why the Caged Bird Sings</td><td>Life story</td></tr><tr><td>Stephen King</td><td>On Writing</td><td>Writing</td></tr></tbody></table>
      <div class="cp-note tip">The Anarchy is about the East India Company, and The Last Mughal is about the fall of the Delhi dynasty in 1857. Both are by William Dalrymple.</div>
      <div class="cp-note trap">Do not give A Brief History of Time to Charles Darwin. Darwin explained how species change, and Hawking explained the universe.</div>
      <div class="cp-note exam">The Wealth of Nations was published in 1776, and Charles Darwin published On the Origin of Species in 1859.</div>
      <div class="cp-mnemonic">Smith counts wealth, Keynes counts jobs, Hawking counts time.</div>
    `
  },
  38: {
    questext: "The Inquiry into the Nature and Causes of the Wealth of Nations was written by",
    options: ["John Maynard Keynes", "David Ricardo", "Karl Marx", "Adam Smith"],
    correct: "4",
    exptext: "✅ Adam Smith published this book in 1776, and he is called the father of modern economics. 📌 Smith is the first economist. ❌ John Maynard Keynes is tempting because he also wrote on economics, but his work is The General Theory."
  },
  39: {
    questext: "A Brief History of Time is a book on the universe written by",
    options: ["Stephen Hawking", "Albert Einstein", "Carl Sagan", "Isaac Newton"],
    correct: "1",
    exptext: "✅ Stephen Hawking explained the universe in simple words in A Brief History of Time. 📌 Hawking looks at time. ❌ Albert Einstein is tempting because he is linked to time and space, but he did not write this book."
  },
  40: {
    questext: "On the Origin of Species was written by",
    options: ["Gregor Mendel", "Charles Darwin", "Louis Pasteur", "Alfred Russel Wallace"],
    correct: "2",
    exptext: "✅ Charles Darwin published On the Origin of Species in 1859 to explain evolution. 📌 Darwin and origin both talk about beginnings. ❌ Alfred Russel Wallace is tempting because he shared the idea, but he did not write this book."
  },
  41: {
    questext: "The General Theory of Employment, Interest and Money was written by",
    options: ["Adam Smith", "John Hicks", "John Maynard Keynes", "Milton Friedman"],
    correct: "3",
    exptext: "✅ John Maynard Keynes wrote this book in 1936. 📌 Keynes is for jobs and money. ❌ John Hicks is tempting because he is also an economist, but he wrote Capital and Growth."
  },
  42: {
    type: "concept", icon: "🎬", accent: "#d946ef", pauseTimer: true,
    title: "Books by Film and Music Personalities",
    html: `
      <p class="cp-lead">Actors, directors and musicians have also written the story of their lives. <u>Learn the title together with the name of the artist.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/16.png" alt="Dev Anand actor portrait black and white photo" data-caption="Dev Anand, the evergreen actor who wrote Romancing with Life." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/17.png" alt="Ravi Shankar sitar player portrait photo" data-caption="Pandit Ravi Shankar, the sitar player who wrote Raga Mala." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Dev Anand wrote Romancing with Life, and Rishi Kapoor wrote Khullam Khulla. Michael Jackson wrote Moonwalk, and Pandit Ravi Shankar wrote Raga Mala.</p>
      <table><thead><tr><th>Personality</th><th>Book</th><th>Field</th></tr></thead><tbody><tr><td>Rishi Kapoor</td><td>Khullam Khulla</td><td>Film</td></tr><tr><td>Dev Anand</td><td>Romancing with Life</td><td>Film</td></tr><tr><td>Shatrughan Sinha</td><td>Anything But Khamosh</td><td>Film</td></tr><tr><td>Ayushmann Khurrana</td><td>Cracking the Code: My Journey to Bollywood</td><td>Film</td></tr><tr><td>Karan Johar</td><td>An Unsuitable Boy</td><td>Film</td></tr><tr><td>Sonu Sood</td><td>I Am No Messiah</td><td>Film</td></tr><tr><td>Balraj Sahni</td><td>Meri Filmy Atmakatha</td><td>Film</td></tr><tr><td>Pandit Ravi Shankar</td><td>Raga Mala</td><td>Music</td></tr><tr><td>Shiv Kumar Sharma</td><td>Journey with a Hundred Strings: My Life in Music</td><td>Music</td></tr><tr><td>Ramakrishnabuwa Vaze</td><td>Sangeet Kala Prakash</td><td>Music</td></tr><tr><td>Michael Jackson</td><td>Moonwalk</td><td>Music</td></tr><tr><td>James Brown</td><td>The Godfather of Soul</td><td>Music</td></tr><tr><td>Johnny Marr</td><td>Set the Boy Free</td><td>Music</td></tr></tbody></table>
      <div class="cp-note tip">The titles hint at the person. Journey with a Hundred Strings is the life of Shiv Kumar Sharma, who played the santoor, which has about one hundred strings.</div>
      <div class="cp-note trap">Rishi Kapoor wrote Khullam Khulla, which means openly, and Shatrughan Sinha wrote Anything But Khamosh. Both are about film actors, so do not swap them.</div>
      <div class="cp-note exam">Raga Mala is the autobiography of Pandit Ravi Shankar, and Shantaram is not a music book at all, because its writer is Gregory David Roberts.</div>
      <div class="cp-mnemonic">Rishi speaks khullam khulla, Dev romances with life.</div>
    `
  },
  43: {
    questext: "Khullam Khulla is the autobiography of which actor?",
    options: ["Rishi Kapoor", "Shatrughan Sinha", "Dev Anand", "Ayushmann Khurrana"],
    correct: "1",
    exptext: "✅ Rishi Kapoor wrote Khullam Khulla, which means speaking openly. 📌 Khullam Khulla means frankly. ❌ Shatrughan Sinha is tempting because his title is also a bold phrase, but it is Anything But Khamosh."
  },
  44: {
    questext: "Moonwalk is the autobiography of which singer?",
    options: ["Elvis Presley", "Michael Jackson", "James Brown", "Johnny Marr"],
    correct: "2",
    exptext: "✅ Michael Jackson wrote Moonwalk, named after his famous dance step. 📌 The moonwalk was his signature step. ❌ James Brown is tempting because he is also a singer, but his book is The Godfather of Soul."
  },
  45: {
    questext: "Romancing with Life is the autobiography of which actor?",
    options: ["Rishi Kapoor", "Balraj Sahni", "Dev Anand", "Shatrughan Sinha"],
    correct: "3",
    exptext: "✅ Dev Anand wrote Romancing with Life. 📌 Dev stayed romantic all his life. ❌ Balraj Sahni is tempting because he also wrote his own story, but in Hindi, as Meri Filmy Atmakatha."
  },
  46: {
    questext: "Consider the following statements:\n1. An Unsuitable Boy is the autobiography of Karan Johar.\n2. I Am No Messiah is the autobiography of Sonu Sood.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Neither 1 nor 2", "Both 1 and 2"],
    correct: "4",
    exptext: "✅ Both are correct. Karan Johar wrote An Unsuitable Boy, and Sonu Sood wrote I Am No Messiah. 📌 Karan is the unsuitable boy, and Sonu says he is no messiah. ❌ Choosing only one statement is the common mistake."
  },
  47: {
    type: "concept", icon: "🪞", accent: "#84cc16", pauseTimer: true,
    title: "Other Notable Autobiographies",
    html: `
      <p class="cp-lead">Some autobiographies are special because they were the first of their kind. <u>Learn these first, because exams love firsts.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/18.png" alt="Amrita Pritam writer portrait photo" data-caption="Amrita Pritam, the Punjabi writer whose autobiography is called Revenue Stamp." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Books_and_Authors/19.png" alt="Kamala Das writer portrait photo" data-caption="Kamala Das, the writer of My Story, her honest life story." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Rassundari Devi wrote Amar Jiban in Bengali, and it is the first autobiography written by an Indian woman. Banarasi Das Jain wrote Ardhakathanaka in the seventeenth century, and it is often called the first autobiography in Hindi.</p>
      <table><thead><tr><th>Writer</th><th>Book</th><th>Fact</th></tr></thead><tbody><tr><td>Rassundari Devi</td><td>Amar Jiban</td><td>First autobiography by an Indian woman, in Bengali</td></tr><tr><td>Banarasi Das Jain</td><td>Ardhakathanaka</td><td>Often called the first autobiography in Hindi</td></tr><tr><td>Amrita Pritam</td><td>Revenue Stamp</td><td>A Punjabi writer's life</td></tr><tr><td>Kamala Das</td><td>My Story</td><td>An honest account of her life</td></tr><tr><td>Shantabai Krushnaji Kumble</td><td>Majya Jalmachi Chittarkatha</td><td>A Marathi autobiography</td></tr><tr><td>Karan Thapar</td><td>Devil's Advocate: The Untold Story</td><td>A journalist's story</td></tr><tr><td>Baba Ramdev</td><td>My Life, My Mission</td><td>A yoga teacher's story</td></tr><tr><td>Malala Yousafzai</td><td>We Are Displaced</td><td>Stories of refugees</td></tr><tr><td>Jay Shetty</td><td>Think Like a Monk</td><td>A self help book</td></tr><tr><td>Wendell Rodricks</td><td>Poskem: Goans in the Shadows</td><td>A fashion designer's book on Goa</td></tr></tbody></table>
      <div class="cp-note trap">Amrita Pritam wrote Revenue Stamp, and Kamala Das wrote My Story. Both are women writers of the twentieth century, so do not swap them.</div>
      <div class="cp-note exam">Revenue Stamp is a name that comes from the small stamp that is stuck on papers, and it is a very popular exam title.</div>
      <div class="cp-mnemonic">Rassundari is the first, Banarasi is the first in Hindi.</div>
    `
  },
  48: {
    questext: "Revenue Stamp is the autobiography of which writer?",
    options: ["Kamala Das", "Amrita Pritam", "Mahasweta Devi", "Ismat Chughtai"],
    correct: "2",
    exptext: "✅ Amrita Pritam wrote Revenue Stamp about her life. 📌 A stamp on a letter is small, but her life story is big. ❌ Kamala Das is tempting because she also wrote her own life, in My Story."
  },
  49: {
    questext: "My Story is an autobiography by which writer?",
    options: ["Amrita Pritam", "Rassundari Devi", "Kamala Das", "Shantabai Krushnaji Kumble"],
    correct: "3",
    exptext: "✅ Kamala Das wrote My Story, a very honest account of her life. 📌 Her story is simply My Story. ❌ Amrita Pritam is tempting because she is also a woman writer, but she wrote Revenue Stamp."
  },
  50: {
    questext: "Amar Jiban, the first autobiography written by an Indian woman, was written by",
    options: ["Kamala Das", "Amrita Pritam", "Sarojini Naidu", "Rassundari Devi"],
    correct: "4",
    exptext: "✅ Rassundari Devi wrote Amar Jiban in Bengali, and it was published in 1876. 📌 Amar Jiban means my life. ❌ Sarojini Naidu is tempting because she is a famous woman writer, but she wrote poems."
  },
  51: {
    questext: "Ardhakathanaka, often called the first autobiography in Hindi, was written by",
    options: ["Banarasi Das Jain", "Tulsidas", "Kabir", "Surdas"],
    correct: "1",
    exptext: "✅ Banarasi Das Jain wrote Ardhakathanaka in 1641. 📌 Ardha means half and kathanaka means story, so the title means the half story. ❌ Tulsidas is tempting because he is a famous poet of the same period, but he wrote Ramcharitmanas."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Books_and_Authors/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a neat stack of elegant old books, a gold fountain pen and an open book with softly glowing pages" },
  "images/General_Awareness/Static_GK/Books_and_Authors/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sachin Tendulkar batting portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/1.png. the cricketer in his batting stance",
  "images/General_Awareness/Static_GK/Books_and_Authors/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mary Kom boxer portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/2.png. the boxer in her gloves",
  "images/General_Awareness/Static_GK/Books_and_Authors/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jawaharlal Nehru portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/3.png. the first Prime Minister of India",
  "images/General_Awareness/Static_GK/Books_and_Authors/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bhimrao Ramji Ambedkar portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/4.png. the architect of the Constitution",
  "images/General_Awareness/Static_GK/Books_and_Authors/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nelson Mandela portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/5.png. the leader of South Africa",
  "images/General_Awareness/Static_GK/Books_and_Authors/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rajatarangini manuscript Kalhana Kashmir photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/6.png. an old manuscript",
  "images/General_Awareness/Static_GK/Books_and_Authors/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Raja Ravi Varma Shakuntala painting\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/7.png. a famous painting of Shakuntala",
  "images/General_Awareness/Static_GK/Books_and_Authors/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rabindranath Tagore portrait Nobel Prize 1913 photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/8.png. the poet with a long white beard",
  "images/General_Awareness/Static_GK/Books_and_Authors/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Munshi Premchand portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/9.png. the writer of Hindi and Urdu stories",
  "images/General_Awareness/Static_GK/Books_and_Authors/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Arundhati Roy author portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/10.png. the writer at a literary event",
  "images/General_Awareness/Static_GK/Books_and_Authors/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Aravind Adiga author portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/11.png. the novelist in a portrait",
  "images/General_Awareness/Static_GK/Books_and_Authors/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Leo Tolstoy portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/12.png. the Russian novelist with a long beard",
  "images/General_Awareness/Static_GK/Books_and_Authors/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"George Orwell portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/13.png. the English writer",
  "images/General_Awareness/Static_GK/Books_and_Authors/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Stephen Hawking portrait wheelchair photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/14.png. the physicist in his wheelchair",
  "images/General_Awareness/Static_GK/Books_and_Authors/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Charles Darwin portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/15.png. the scientist with a white beard",
  "images/General_Awareness/Static_GK/Books_and_Authors/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dev Anand actor portrait black and white photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/16.png. the actor in a classic portrait",
  "images/General_Awareness/Static_GK/Books_and_Authors/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ravi Shankar sitar player portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/17.png. the sitar player with his instrument",
  "images/General_Awareness/Static_GK/Books_and_Authors/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Amrita Pritam writer portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/18.png. the Punjabi poet and novelist",
  "images/General_Awareness/Static_GK/Books_and_Authors/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kamala Das writer portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Books_and_Authors/19.png. the poet and writer"
});

/* CHANGE LOG
   - Shantaram is written by Gregory David Roberts. The source printed the author name incorrectly.
   - The Manimekalai was written by Sittalai Sattanar, who is also spelled Chithalai Chathanar.
   - Q and A was the original title of the novel that became the film Slumdog Millionaire, by Vikas Swarup.
   - The Discovery of India was written by Jawaharlal Nehru during his imprisonment at Ahmednagar Fort between 1942 and 1945.
*/