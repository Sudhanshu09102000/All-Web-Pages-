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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Census · 18 concept pages (+ overview) · 57 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🎯", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Census of India",
    thumb: {
      image: "images/General_Awareness/Static_GK/Census/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "CENSUS OF INDIA",
      line2: "CENSUS 2011",
      line3: "ALL FACTS + MCQ",
      badge: "FULL CLASS",
      ribbon: "HISTORY • DATA • TRICKS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Census of India Complete Chapter | Census 2011 Static GK for SSC CGL",
      altTitles: ["Census 2011 All Highest Lowest Facts in One Class", "Census of India Tricks for SSC CGL Static GK"],
      description: "The Census of India is one of the most repeated chapters in Static GK. In this class we learn every important fact about the Census in simple words, from its history to Census 2011 data.\n\n📌 IN THIS CLASS\n✅ History of the Census from 1830 to 1951\n✅ Population, growth rate, sex ratio and literacy\n✅ Rural, urban, caste, religion and language facts\n✅ Practice questions with explanations\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #Census #StaticGK",
      tags: ["census of india", "census 2011", "census static gk", "ssc cgl static gk", "census highest lowest", "sex ratio 2011", "literacy rate 2011", "population of india", "census tricks", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "concept class", "one shot", "static GK", "Census Static_GK for all exams", "Census Static_GK Census exam p", "sus Static_GK Census exam prep", "Static_GK Census exam preparat", "Census class"],
      hashtags: ["SSCCGL", "Census", "StaticGK"],
      thumbText: "CENSUS OF INDIA",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "📊 New class is live: Census of India with all Census 2011 facts. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Full Chapter Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the Census of India</u>. We learn what a Census is, how it began, and every important figure of Census 2011 that Staff Selection Commission papers repeat.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>18</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>57</b><span>Questions</span></div>
        <div class="cp-stat"><b>~93 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Census — Meaning and Legal Framework</b><br>What a Census is, how often it is held, who conducts it and which law governs it.</li>
        <li><b>History of Census in India</b><br>How the Census began in 1830, when the first full Census was held in 1881 and which Census was the first after Independence.</li>
        <li><b>Census 2011 — Basic Facts</b><br>The officers, the motto, the two phases and the special terms of Census 2011.</li>
        <li><b>Population, Growth Rate and Density</b><br>India's size, which states are biggest and smallest, how fast the population grew and how crowded each region is.</li>
        <li><b>Sex Ratio and Child Population</b><br>How many females live for every 1000 males, and the same figure for children aged 0 to 6 years.</li>
        <li><b>Literacy, Rural and Urban Divide</b><br>Who is counted as literate, the best and weakest states, and how people are divided between villages and cities.</li>
        <li><b>Caste, Religion and Language</b><br>Scheduled Caste and Scheduled Tribe numbers, the share and growth of each religion, and the main languages.</li>
        <li><b>Workforce, Migration and Other Facts</b><br>Working-age people, why people move, the Census of 1951 and the digital Census.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short explanation in plain words.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Census facts such as highest and lowest states, sex ratio and literacy are asked in almost every Staff Selection Commission paper, and the same ideas help in Banking, Railways and Defence exams.</div>
    `
  },
  2: {
    type: "concept", icon: "🧾", accent: "#ef4444", pauseTimer: true,
    title: "Census — Meaning and Legal Framework",
    html: `
      <p class="cp-lead">A Census is the <u>official counting of all the people of a country</u>, done again and again after a fixed gap of time by the government.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/1.png" alt="Census enumerator visiting house India photo" data-caption="A census enumerator records the details of a family at their home in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/2.png" alt="Simple flow diagram: Government - Ministry of Home Affairs - Registrar General and Census " data-caption="The chain of authority that carries out the Census, from the government down to every household." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">In India the Census is held once in every <b>10 years</b>. Counting every person takes a very large team, so one office is made responsible for the whole work.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Meaning</td><td>Official counting of the population</td></tr><tr><td>Gap between two Censuses</td><td>Every 10 years</td></tr><tr><td>Conducting authority</td><td>Registrar General and Census Commissioner of India</td></tr><tr><td>Parent ministry</td><td>Ministry of Home Affairs</td></tr><tr><td>Governing law</td><td>Census Act, 1948</td></tr></tbody></table>
      <p class="cp-lead">For example, if one Census is held in 2001, the next one is due in 2011. The office of the Registrar General plans the work, and the Ministry of Home Affairs supervises it.</p>
      <div class="cp-note trap">Do not confuse the Census Act, 1948 with the year of the first Census. The law is from 1948, but India has been counting people since 1872.</div>
      <div class="cp-note exam">Remember the two key words: <b>every 10 years</b> and <b>Registrar General and Census Commissioner of India</b>.</div>
      <div class="cp-mnemonic">Ten years, Home Affairs, Act of 1948.</div>
    `
  },
  3: {
    questext: "Which law governs the conduct of the Census in India?",
    options: ["Registration Act, 1908", "Statistics Act, 1950", "Population Control Act, 1952", "Census Act, 1948"],
    correct: "4",
    exptext: "✅ The Census Act, 1948 governs how the Census is carried out. 📌 Census and 1948 go together, the year after Independence. ❌ The Registration Act, 1908 is about registering property documents, not counting people."
  },
  4: {
    questext: "The Census in India is conducted under the Ministry of",
    options: ["Finance", "Home Affairs", "Statistics and Programme Implementation", "Health and Family Welfare"],
    correct: "2",
    exptext: "✅ The Registrar General and Census Commissioner of India works under the Ministry of Home Affairs. 📌 Counting every citizen is treated as a matter of internal administration. ❌ The Ministry of Statistics collects other surveys, but it does not run the Census."
  },
  5: {
    questext: "Consider the following statements about the Census in India:\n1. The Census is carried out once in every 10 years.\n2. It is conducted by the Registrar General and Census Commissioner of India.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. The gap is ten years and the Registrar General runs the work. 📌 Ten years and Registrar General are the two anchor facts. ❌ Choosing only one statement ignores that both facts are standard."
  },
  6: {
    type: "concept", icon: "📜", accent: "#f97316", pauseTimer: true,
    title: "History of Census in India",
    html: `
      <p class="cp-lead">India's Census story has three steps: <u>a city count in 1830, a partial Census in 1872 and the first full Census in 1881</u>.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/3.png" alt="Dhaka Bangladesh old city historic photo" data-caption="The old city of Dhaka, where the first Census of a city was held in 1830." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/4.png" alt="Timeline with four dots labelled 1830 Dacca (Henry Walter), 1872 first Census (Lord Mayo)," data-caption="A timeline of the four key steps in the history of the Indian Census." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/5.png" alt="Lord Ripon Viceroy portrait photo" data-caption="Lord Ripon, the Viceroy of India during the first complete Census of 1881." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Year</th><th>Event</th><th>Person</th></tr></thead><tbody><tr><td>1830</td><td>First city Census, at Dacca (now Dhaka in Bangladesh)</td><td>Henry Walter, called the Father of the Indian Census</td></tr><tr><td>1872</td><td>First Census, not held on one date everywhere</td><td>Viceroy Lord Mayo (1869 to 1872)</td></tr><tr><td>1881</td><td>First complete Census, held on one date everywhere</td><td>W. C. Plowden, with Viceroy Lord Ripon (1880 to 1884)</td></tr><tr><td>1951</td><td>First Census after Independence</td><td>Independent India</td></tr></tbody></table>
      <p class="cp-lead">A Census is called <b>synchronous</b> when the whole country is counted on the same date. The Census of 1872 was not like this, so it is called incomplete. From 1881 the counting was done together, so it is complete.</p>
      <p class="cp-lead">The Census of 2011 was the 15th Census counted from 1872 and the 7th Census after Independence. The Census planned for 2021 was postponed because of the pandemic.</p>
      <div class="cp-note trap">The first Census (1872) and the first complete Census (1881) are different. Mayo goes with 1872, and Ripon with 1881.</div>
      <div class="cp-note exam">In 1830 only the city of Dacca was counted. It was not a Census of the whole country.</div>
      <div class="cp-mnemonic">Walter 1830, Mayo 1872, Plowden 1881.</div>
    `
  },
  7: {
    questext: "Who is known as the Father of the Indian Census?",
    options: ["W. C. Plowden", "Lord Mayo", "Lord Ripon", "Henry Walter"],
    correct: "4",
    exptext: "✅ Henry Walter conducted the first city Census at Dacca in 1830. 📌 Walter is the Father, Plowden is the first complete Census. ❌ W. C. Plowden is tempting, but he led the Census of 1881."
  },
  8: {
    questext: "In which year was the first complete (synchronous) Census of India conducted?",
    options: ["1872", "1881", "1891", "1951"],
    correct: "2",
    exptext: "✅ The first complete Census was held in 1881, when the whole country was counted on one date. 📌 Eighty-one means all one. ❌ 1872 was the first Census, but it was not held on the same date everywhere."
  },
  9: {
    questext: "Consider the following statements about the history of the Census in India:\n1. The first Census of India was conducted in 1872 during the time of Lord Mayo.\n2. The first complete Census was conducted in 1881 under W. C. Plowden.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are true. Mayo was Viceroy in 1872 and Plowden led the Census of 1881. 📌 Remember the pairs: Mayo 1872 and Plowden 1881. ❌ Rejecting statement 1 mixes up the first Census with the first complete Census."
  },
  10: {
    questext: "Which Census was the first one conducted after India became independent?",
    options: ["1951", "1941", "1961", "1971"],
    correct: "1",
    exptext: "✅ The Census of 1951 was the first after Independence in 1947. 📌 Independence 1947, first Census 1951. ❌ The Census of 1941 was held under British rule."
  },
  11: {
    type: "concept", icon: "🗂️", accent: "#f59e0b", pauseTimer: true,
    title: "Census 2011 — Basic Facts",
    html: `
      <p class="cp-lead">Census 2011 was the <u>15th Census of India</u> and the 7th Census after Independence. It had its own officer, its own motto and was held in two phases.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/6.png" alt="Census 2011 India logo enumeration photo" data-caption="Census 2011 materials used during the population enumeration across India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/7.png" alt="Two-step flow: Phase 1 House Listing (April to September 2010) - Phase 2 Population Enumer" data-caption="The two phases of Census 2011 with their dates." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Registrar General of Census 2011</td><td>C. Chandramouli</td></tr><tr><td>Registrar General at present</td><td>Mritunjay Kumar Narayan</td></tr><tr><td>Motto</td><td>Our Census, Our Future</td></tr><tr><td>Phase 1</td><td>House Listing, April to September 2010</td></tr><tr><td>Phase 2</td><td>Population Enumeration, 9 to 28 February 2011</td></tr><tr><td>Questions in Phase 2</td><td>29</td></tr><tr><td>Areas covered</td><td>35 States and Union Territories, 640 districts</td></tr></tbody></table>
      <p class="cp-lead">In the first phase, every building and house was listed. In the second phase, officers visited each home and asked the people living there 29 questions.</p>
      <div class="cp-note tip">The Standard Urban Area concept was introduced in the Census of 1971. Maharashtra has the highest slum population among states, and Delhi has the highest among Union Territories.</div>
      <div class="cp-note trap">The count of 640 districts and 35 States and Union Territories belongs to Census 2011. Do not mix it with the older Censuses.</div>
      <div class="cp-mnemonic">Our Census, Our Future.</div>
    `
  },
  12: {
    questext: "What was the motto of Census 2011?",
    options: ["Count Every Citizen", "Know Your India", "Together We Count", "Our Census, Our Future"],
    correct: "4",
    exptext: "✅ The motto of Census 2011 was Our Census, Our Future. 📌 Census and Future go together in the line. ❌ The other lines sound natural, but they were not the official motto."
  },
  13: {
    questext: "The date of enumeration in Census 2011 was",
    options: ["1 to 15 March 2011", "9 to 28 February 2011", "1 to 28 February 2010", "9 to 28 March 2011"],
    correct: "2",
    exptext: "✅ Population enumeration was carried out from 9 to 28 February 2011. 📌 Nine to twenty-eight, in February. ❌ The house listing phase happened earlier, in 2010, so 2010 options are wrong."
  },
  14: {
    questext: "Which one of the following was the Registrar General and Census Commissioner for Census 2011?",
    options: ["C. Chandramouli", "R. K. Gupta", "A. R. Nanda", "J. K. Banthia"],
    correct: "1",
    exptext: "✅ C. Chandramouli was the Registrar General for Census 2011. 📌 Chandramouli, 2011. ❌ J. K. Banthia was Registrar General for Census 2001, so he is the tempting wrong answer."
  },
  15: {
    type: "concept", icon: "👥", accent: "#eab308", pauseTimer: true,
    title: "India's Population in 2011",
    html: `
      <p class="cp-lead">According to Census 2011, India had <u>about 1.21 billion people</u>, which is the sum of 623.7 million males and 586.46 million females.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/8.png" alt="Pie chart: Male 51.54 percent (blue) and Female 48.46 percent (pink), with the centre labe" data-caption="The share of males and females in the population of India in Census 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/9.png" alt="Two bars: India 17.5 percent and China 19.4 percent of world population, with the title Sh" data-caption="India held 17.5 percent of the world population and China held 19.4 percent." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Figure</th></tr></thead><tbody><tr><td>Total population</td><td>1.21 billion (1210.2 million)</td></tr><tr><td>Male population</td><td>623.7 million (51.54 percent)</td></tr><tr><td>Female population</td><td>586.46 million (48.46 percent)</td></tr><tr><td>India's share of world population</td><td>17.5 percent</td></tr><tr><td>China's share of world population</td><td>19.4 percent</td></tr></tbody></table>
      <p class="cp-lead">Males are more than females, so the sex ratio is below 1000. China was still bigger than India in 2011, so India ranked second in the world.</p>
      <div class="cp-note trap">India's share of world population is 17.5 percent, not 19.4 percent. The 19.4 percent figure is for China.</div>
      <div class="cp-note exam">Total population: 121 crore. Males: about 62 crore. Females: about 59 crore.</div>
    `
  },
  16: {
    questext: "What was the total population of India according to Census 2011?",
    options: ["1.31 billion", "1.12 billion", "1.02 billion", "1.21 billion"],
    correct: "4",
    exptext: "✅ The total population was 1210.2 million, which is about 1.21 billion. 📌 Think 121 crore. ❌ 1.02 billion is the figure near Census 2001."
  },
  17: {
    questext: "What was the share of India in the world population in Census 2011?",
    options: ["15.5 percent", "17.5 percent", "16.5 percent", "19.4 percent"],
    correct: "2",
    exptext: "✅ India held 17.5 percent of the world population. 📌 Remember seventeen and a half out of every hundred people in the world. ❌ 19.4 percent was China's share."
  },
  18: {
    questext: "Consider the following statements about the population of India in Census 2011:\n1. The male population was 623.7 million.\n2. The female population was more than the male population.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. Males were 51.54 percent and females 48.46 percent. 📌 In India males always outnumber females in the Census count. ❌ Statement 2 is wrong because females were fewer."
  },
  19: {
    type: "concept", icon: "📍", accent: "#84cc16", pauseTimer: true,
    title: "Highest and Lowest Population",
    html: `
      <p class="cp-lead">Every Census question about population asks one thing: <u>which place is the biggest and which is the smallest</u>. Learn the pairs once and they are easy.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/10.png" alt="Mumbai skyline crowded city aerial photo" data-caption="Mumbai, the most populous city of India in Census 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/11.png" alt="Dibang Valley Arunachal Pradesh landscape photo" data-caption="The Dibang Valley in Arunachal Pradesh, the least populated district of India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/12.png" alt="Comparison picture: left column Highest (Uttar Pradesh, Delhi, Thane, Mumbai), right colum" data-caption="Highest and lowest population at the level of state, Union Territory, district and city." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Category</th><th>Highest</th><th>Lowest</th></tr></thead><tbody><tr><td>State</td><td>Uttar Pradesh (about 16 percent of India), then Maharashtra, then Bihar</td><td>Sikkim, then Mizoram, then Arunachal Pradesh</td></tr><tr><td>Union Territory</td><td>Delhi</td><td>Lakshadweep</td></tr><tr><td>District</td><td>Thane (Maharashtra)</td><td>Dibang Valley (Arunachal Pradesh)</td></tr><tr><td>City</td><td>Mumbai</td><td>Kapurthala (Punjab)</td></tr></tbody></table>
      <p class="cp-lead">Uttar Pradesh alone holds about one out of every six Indians. Mizoram and Sikkim are small hill states, so their populations are small.</p>
      <div class="cp-note tip">By area, the largest Union Territory is Andaman and Nicobar Islands, and the smallest is Lakshadweep.</div>
      <div class="cp-note trap">Maharashtra is second in population, not first. Thane is a district of Maharashtra, while Mumbai is a city.</div>
      <div class="cp-mnemonic">Uttar Pradesh up, Sikkim small.</div>
    `
  },
  20: {
    questext: "Which state has the highest population in India according to Census 2011?",
    options: ["Uttar Pradesh", "Maharashtra", "Bihar", "West Bengal"],
    correct: "1",
    exptext: "✅ Uttar Pradesh has about 16 percent of India's people. 📌 Uttar Pradesh first, Maharashtra second, Bihar third. ❌ Maharashtra is tempting because of its big cities, but its total is lower."
  },
  21: {
    questext: "Which Union Territory has the lowest population?",
    options: ["Daman and Diu", "Puducherry", "Andaman and Nicobar Islands", "Lakshadweep"],
    correct: "4",
    exptext: "✅ Lakshadweep has the lowest population among the Union Territories. 📌 Tiny islands, tiny count. ❌ Andaman and Nicobar Islands is far larger in area, but not the least populated."
  },
  22: {
    questext: "Which district is the most populous district of India?",
    options: ["Mumbai", "Thane", "Kolkata", "Bengaluru Urban"],
    correct: "2",
    exptext: "✅ Thane in Maharashtra is the most populous district. 📌 Thane is the biggest district, Mumbai the biggest city. ❌ Mumbai is the largest city, so many learners choose it wrongly."
  },
  23: {
    questext: "Which of the following states has the lowest population in India?",
    options: ["Sikkim", "Mizoram", "Arunachal Pradesh", "Goa"],
    correct: "1",
    exptext: "✅ Sikkim is the least populated state. 📌 Sikkim, then Mizoram, then Arunachal Pradesh. ❌ Mizoram is second lowest, so it is the tempting wrong option."
  },
  24: {
    type: "concept", icon: "📈", accent: "#22c55e", pauseTimer: true,
    title: "Growth Rate",
    html: `
      <p class="cp-lead">Growth rate tells us <u>how fast the population grew in ten years</u>. A negative rate means the population became smaller.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/13.png" alt="Line chart of India's population: 1901 238 million, 1951 361 million, 2011 1210 million, w" data-caption="India's population from 1901 to 2011, with 1921 marked as the Year of the Great Divide." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/14.png" alt="Famine 1918 India influenza epidemic historical photo" data-caption="People affected by the 1918 influenza and famine, which cut the population in 1911 to 1921." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/15.png" alt="Bar chart: highest decadal growth 1961 to 1971 24.8 percent (green) and lowest 1911 to 192" data-caption="The highest and lowest decadal growth rates recorded in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Decadal growth rate 2001 to 2011</td><td>17.64 percent (male 17.19, female 18.12)</td></tr><tr><td>People added in the decade</td><td>About 181 million (18.19 crore)</td></tr><tr><td>Population in 1901</td><td>238 million</td></tr><tr><td>Population in 1951</td><td>361 million</td></tr><tr><td>Highest decadal growth rate</td><td>24.8 percent (1961 to 1971)</td></tr><tr><td>Lowest decadal growth rate</td><td>Minus 0.31 percent (1911 to 1921)</td></tr></tbody></table>
      <p class="cp-lead">The year <b>1921</b> is called the Year of the Great Divide. Before 1921 many people died of famine and disease, so the population stayed unstable. After 1921 the death rate fell and the population began to rise steadily.</p>
      <table><thead><tr><th>Category</th><th>Highest</th><th>Lowest</th></tr></thead><tbody><tr><td>State, 2001 to 2011</td><td>Meghalaya (27.8 percent), then Arunachal Pradesh, then Bihar</td><td>Nagaland (minus 0.47 percent), then Kerala, then Goa</td></tr><tr><td>Union Territory</td><td>Dadra and Nagar Haveli (55.5 percent)</td><td>Lakshadweep (6.23 percent)</td></tr><tr><td>District</td><td>Kurung Kumey, Arunachal Pradesh</td><td>Longleng, Nagaland</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix the highest growth decade (1961 to 1971) with the Great Divide (1921). The lowest growth decade, 1911 to 1921, was caused by famine.</div>
    `
  },
  25: {
    questext: "Which year is known as the Year of the Great Divide in the population history of India?",
    options: ["1901", "1911", "1931", "1921"],
    correct: "4",
    exptext: "✅ After 1921 the death rate fell and the population started rising steadily. 📌 Great Divide equals 1921. ❌ 1911 is tempting because that decade had the lowest growth, but the turning point is 1921."
  },
  26: {
    questext: "In which decade did India record the highest decadal growth rate of population?",
    options: ["1951 to 1961", "1961 to 1971", "1971 to 1981", "1981 to 1991"],
    correct: "2",
    exptext: "✅ The decade 1961 to 1971 recorded the highest growth rate of 24.8 percent. 📌 Sixty-one to seventy-one, nearly 25. ❌ 1951 to 1961 had lower growth, near 21.5 percent."
  },
  27: {
    questext: "Which state recorded negative decadal growth in the population between 2001 and 2011?",
    options: ["Nagaland", "Kerala", "Goa", "Mizoram"],
    correct: "1",
    exptext: "✅ Nagaland recorded a decline of 0.47 percent. 📌 Nagaland is the only state with a fall. ❌ Kerala and Goa have the lowest growth after Nagaland, but they still grew."
  },
  28: {
    questext: "Consider the following statements about growth rate in Census 2011:\n1. The decadal growth rate of India between 2001 and 2011 was 17.64 percent.\n2. Meghalaya had the highest decadal growth rate among the states.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. Meghalaya grew by 27.8 percent. 📌 Meghalaya is the fast mover, Nagaland the one that fell. ❌ Doubting statement 2 mixes up Meghalaya with Bihar."
  },
  29: {
    type: "concept", icon: "🧒", accent: "#10b981", pauseTimer: true,
    title: "Child Population",
    html: `
      <p class="cp-lead">Child population means the number of children aged <u>0 to 6 years</u>. It shows how many young people are growing up.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/16.png" alt="Indian school children primary classroom photo" data-caption="Young children of the age group 0 to 6 years form the child population." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/17.png" alt="Donut chart: Children 0 to 6 years 13.1 percent (orange) and rest of population 86.9 perce" data-caption="Children aged 0 to 6 years were 13.1 percent of the total population in 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Age group</td><td>0 to 6 years</td></tr><tr><td>Child population</td><td>About 158.8 million</td></tr><tr><td>Share of total population</td><td>13.1 percent</td></tr><tr><td>Highest child population (state)</td><td>Uttar Pradesh</td></tr><tr><td>Lowest child population (Union Territory)</td><td>Lakshadweep</td></tr></tbody></table>
      <p class="cp-lead">Uttar Pradesh has the most children because it has the largest population. Lakshadweep has the fewest because it has the smallest.</p>
      <div class="cp-note trap">Child population is for ages 0 to 6, but literacy is counted from age 7. This is why children below seven are not included in literacy.</div>
    `
  },
  30: {
    questext: "What is the age group of child population in the Census of India?",
    options: ["0 to 14 years", "5 to 12 years", "0 to 10 years", "0 to 6 years"],
    correct: "4",
    exptext: "✅ The Census counts children from birth up to six years. 📌 Child is zero to six, literate is seven and above. ❌ 0 to 14 years is used for labour laws, not for the Census child population."
  },
  31: {
    questext: "Which state has the highest child population in India according to Census 2011?",
    options: ["Bihar", "Maharashtra", "Uttar Pradesh", "Rajasthan"],
    correct: "3",
    exptext: "✅ Uttar Pradesh has the highest child population. 📌 Largest population means the most children. ❌ Bihar has more children per family, but fewer in total."
  },
  32: {
    type: "concept", icon: "⚖️", accent: "#14b8a6", pauseTimer: true,
    title: "Sex Ratio",
    html: `
      <p class="cp-lead">Sex ratio means the <u>number of females for every 1000 males</u> in a place at a given time.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/18.png" alt="Balance scale with 1000 male icons on one side and 943 female icons on the other, labelled" data-caption="A balance showing 943 females for every 1000 males in Census 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/19.png" alt="Kerala women farmers village photo" data-caption="Women in Kerala, the state with the highest sex ratio in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Sex ratio 1951</td><td>946</td></tr><tr><td>Sex ratio 2001</td><td>933</td></tr><tr><td>Sex ratio 2011</td><td>943</td></tr><tr><td>Highest state</td><td>Kerala (1084), then Tamil Nadu, then Andhra Pradesh</td></tr><tr><td>Lowest state</td><td>Haryana (879), then Jammu and Kashmir</td></tr><tr><td>Highest Union Territory</td><td>Puducherry (1037)</td></tr><tr><td>Lowest Union Territory</td><td>Daman and Diu (618)</td></tr><tr><td>Highest district</td><td>Mahe (Puducherry)</td></tr><tr><td>Lowest district</td><td>Daman</td></tr></tbody></table>
      <p class="cp-lead">A sex ratio above 1000 means there are more females than males. Kerala and Puducherry are the only ones above 1000 in the Census 2011 list.</p>
      <div class="cp-note trap">Sex ratio is females per 1000 males, not males per 1000 females. The value 943 is for all ages.</div>
      <div class="cp-mnemonic">Kerala king, Haryana low.</div>
    `
  },
  33: {
    questext: "What was the sex ratio of India in Census 2011?",
    options: ["933", "943", "946", "927"],
    correct: "2",
    exptext: "✅ India had 943 females for every 1000 males in 2011. 📌 Census 2001 was 933, and 2011 went up by ten. ❌ 933 is the Census 2001 figure."
  },
  34: {
    questext: "Which state has the highest sex ratio in India according to Census 2011?",
    options: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Odisha"],
    correct: "1",
    exptext: "✅ Kerala has 1084 females per 1000 males. 📌 Kerala is the only major state above 1000. ❌ Tamil Nadu is second with 996, which is below 1000."
  },
  35: {
    questext: "Which state has the lowest sex ratio according to Census 2011?",
    options: ["Punjab", "Jammu and Kashmir", "Delhi", "Haryana"],
    correct: "4",
    exptext: "✅ Haryana has the lowest sex ratio with 879. 📌 Haryana is lowest, Kerala is highest. ❌ Jammu and Kashmir is second lowest with 889."
  },
  36: {
    questext: "Consider the following statements about the sex ratio:\n1. The sex ratio of India in 2011 was higher than in 2001.\n2. The Union Territory with the highest sex ratio is Puducherry.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. The ratio rose from 933 to 943, and Puducherry has 1037. 📌 933 became 943. ❌ Choosing only one ignores that both facts are standard."
  },
  37: {
    type: "concept", icon: "👧", accent: "#06b6d4", pauseTimer: true,
    title: "Child Sex Ratio",
    html: `
      <p class="cp-lead">Child sex ratio is the number of girls for every 1000 boys in the age group <u>0 to 6 years</u>. It is a warning signal for how a society treats girls.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/20.png" alt="Two bars: Census 2001 927 (teal) and Census 2011 919 (red), arrow pointing down labelled f" data-caption="The child sex ratio fell from 927 in 2001 to 919 in 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/21.png" alt="Haryana girl child Beti Bachao Beti Padhao campaign photo" data-caption="A campaign encouraging families to protect and educate girls in Haryana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Child sex ratio 2001</td><td>927</td></tr><tr><td>Child sex ratio 2011</td><td>919</td></tr><tr><td>Provisional figure of 2011</td><td>914</td></tr><tr><td>Highest state</td><td>Arunachal Pradesh (972), then Mizoram</td></tr><tr><td>Lowest state</td><td>Haryana (834)</td></tr><tr><td>Highest Union Territory</td><td>Andaman and Nicobar Islands (968)</td></tr><tr><td>Lowest Union Territory</td><td>Daman and Diu</td></tr><tr><td>Highest district</td><td>Lahaul and Spiti (Himachal Pradesh)</td></tr><tr><td>Lowest district</td><td>Jhajjar (Haryana)</td></tr></tbody></table>
      <p class="cp-lead">The overall sex ratio rose from 933 to 943, but the child sex ratio fell. This means the number of girls among small children became lower, even as the total count of females improved.</p>
      <div class="cp-note trap">Provisional means early figures that can still change. The provisional child sex ratio was 914, while the final figure is 919.</div>
      <div class="cp-note exam">In Census 2011, Maharashtra recorded a negative growth in the child sex ratio.</div>
    `
  },
  38: {
    questext: "What was the child sex ratio of India in Census 2011?",
    options: ["927", "914", "919", "943"],
    correct: "3",
    exptext: "✅ The child sex ratio in 2011 was 919 girls per 1000 boys. 📌 Down by eight from 927. ❌ 914 was only the provisional figure."
  },
  39: {
    questext: "Which state has the lowest child sex ratio?",
    options: ["Punjab", "Haryana", "Rajasthan", "Delhi"],
    correct: "2",
    exptext: "✅ Haryana has the lowest child sex ratio of 834. 📌 Haryana is lowest in both sex ratio and child sex ratio. ❌ Punjab is also low, but it is above Haryana."
  },
  40: {
    questext: "Which state has the highest child sex ratio according to Census 2011?",
    options: ["Arunachal Pradesh", "Kerala", "Mizoram", "Chhattisgarh"],
    correct: "1",
    exptext: "✅ Arunachal Pradesh has the highest child sex ratio of 972. 📌 Here the highest is not Kerala. ❌ Kerala leads overall sex ratio, so it is the tempting wrong answer."
  },
  41: {
    type: "concept", icon: "📖", accent: "#0ea5e9", pauseTimer: true,
    title: "Literacy Rate",
    html: `
      <p class="cp-lead">In Census a person is literate if they <u>can read and write with understanding in any language</u>. Only people aged <b>7 years and above</b> are counted.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/22.png" alt="Bar chart: Literacy 2001 64.83 percent and 2011 74.04 percent with the label Increase 9.2 " data-caption="Literacy rose from 64.83 percent in 2001 to 74.04 percent in 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/23.png" alt="Kerala school students classroom photo" data-caption="Students in a Kerala classroom, in the state with the highest literacy rate." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/24.png" alt="Serchhip Mizoram town photo" data-caption="Serchhip town in Mizoram, the district with the highest literacy rate." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>2001</th><th>2011</th></tr></thead><tbody><tr><td>Overall literacy</td><td>64.83 percent</td><td>74.04 percent</td></tr><tr><td>Male literacy</td><td>75.85 percent</td><td>82.14 percent</td></tr><tr><td>Female literacy</td><td>54.16 percent</td><td>65.46 percent</td></tr></tbody></table>
      <p class="cp-lead">The gap between male and female literacy in 2011 was 16.68 percentage points. Rajasthan had the largest gap, then Jharkhand. Meghalaya had the smallest gap, then Kerala. The biggest improvement in the last decade was among rural females.</p>
      <table><thead><tr><th>Category</th><th>Highest</th><th>Lowest</th></tr></thead><tbody><tr><td>State</td><td>Kerala (94 percent), then Mizoram</td><td>Bihar (61.8 percent), then Arunachal Pradesh</td></tr><tr><td>Union Territory</td><td>Lakshadweep</td><td>Dadra and Nagar Haveli</td></tr><tr><td>District</td><td>Serchhip (Mizoram)</td><td>Alirajpur (Madhya Pradesh)</td></tr></tbody></table>
      <p class="cp-lead">By gender, Kerala is highest for males and Lakshadweep or Kerala for females. Bihar is lowest for both. By category, literacy of Scheduled Castes was 66.1 percent and of Scheduled Tribes was 59 percent.</p>
      <div class="cp-note trap">The Census counts literacy from age 7, not from birth. A child below seven is never counted as illiterate.</div>
      <div class="cp-mnemonic">Seven and above, Kerala on top, Bihar at the bottom.</div>
    `
  },
  42: {
    questext: "From what age are people considered for calculating the literacy rate in the Census?",
    options: ["5 years", "6 years", "10 years", "7 years"],
    correct: "4",
    exptext: "✅ Only people aged 7 years and above are counted for literacy. 📌 Child is 0 to 6, literacy starts at 7. ❌ Six years is tempting because the child group ends at six."
  },
  43: {
    questext: "What was the literacy rate of India in Census 2011?",
    options: ["64.83 percent", "72.98 percent", "74.04 percent", "82.14 percent"],
    correct: "3",
    exptext: "✅ The literacy rate in 2011 was 74.04 percent. 📌 Seventy-four, up 9.2 points from 2001. ❌ 72.98 percent was the provisional figure."
  },
  44: {
    questext: "Which state has the highest literacy rate in India as per Census 2011?",
    options: ["Mizoram", "Kerala", "Goa", "Tripura"],
    correct: "2",
    exptext: "✅ Kerala is at the top with 94 percent. 📌 Kerala is first, Mizoram is second. ❌ Mizoram is close with 91.33 percent, but it is second."
  },
  45: {
    questext: "Which state has the lowest literacy rate in Census 2011?",
    options: ["Bihar", "Arunachal Pradesh", "Rajasthan", "Jharkhand"],
    correct: "1",
    exptext: "✅ Bihar has the lowest literacy rate of 61.8 percent. 📌 Bihar is at the bottom. ❌ Arunachal Pradesh is next lowest, so it is a tempting wrong option."
  },
  46: {
    questext: "Consider the following statements about literacy in Census 2011:\n1. The state with the largest gap between male and female literacy is Rajasthan.\n2. Meghalaya has the smallest gap between male and female literacy.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. Rajasthan has a gap of 27.85 percentage points and Meghalaya the least gap. 📌 Rajasthan widest, Meghalaya narrowest. ❌ Statement 2 can look wrong because Kerala is more famous, but it is second."
  },
  47: {
    type: "concept", icon: "🏘️", accent: "#3b82f6", pauseTimer: true,
    title: "Population Density",
    html: `
      <p class="cp-lead">Population density is the <u>number of people living in one square kilometre</u>. A high density means a crowded place.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/25.png" alt="Two crowded squares: left square dense dots labelled Bihar, right square few dots labelled" data-caption="A picture comparing a crowded square and an almost empty square to explain density." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/26.png" alt="Delhi crowded street market photo" data-caption="A crowded street in Delhi, which has the highest density among Union Territories." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Density in 1951</td><td>117</td></tr><tr><td>Density in 2001</td><td>325</td></tr><tr><td>Density in 2011</td><td>382</td></tr><tr><td>Highest state</td><td>Bihar, then West Bengal, then Kerala</td></tr><tr><td>Lowest state</td><td>Arunachal Pradesh (17), then Mizoram (52)</td></tr><tr><td>Highest Union Territory</td><td>Delhi (above 11,000), then Chandigarh</td></tr><tr><td>Lowest Union Territory</td><td>Andaman and Nicobar Islands (46)</td></tr><tr><td>Highest district</td><td>North East Delhi</td></tr><tr><td>Lowest district</td><td>Dibang Valley (Arunachal Pradesh)</td></tr></tbody></table>
      <p class="cp-lead">Density depends on the size of the land as well as the people. Arunachal Pradesh has a very low density because its hills are large but few people live there.</p>
      <div class="cp-note trap">Uttar Pradesh has the most people but not the highest density. Bihar tops the list among states.</div>
    `
  },
  48: {
    questext: "What was the population density of India as per Census 2011?",
    options: ["325", "117", "412", "382"],
    correct: "4",
    exptext: "✅ The density was 382 persons per square kilometre. 📌 325 became 382 in ten years. ❌ 325 was the density in Census 2001."
  },
  49: {
    questext: "Which state has the highest population density?",
    options: ["Uttar Pradesh", "West Bengal", "Bihar", "Kerala"],
    correct: "3",
    exptext: "✅ Bihar has the highest density among states. 📌 Bihar crowded, Arunachal empty. ❌ West Bengal is second, and Uttar Pradesh has more people but more land."
  },
  50: {
    questext: "Which state has the lowest density of population?",
    options: ["Mizoram", "Arunachal Pradesh", "Sikkim", "Nagaland"],
    correct: "2",
    exptext: "✅ Arunachal Pradesh has only 17 persons per square kilometre. 📌 Seventeen in the hills. ❌ Mizoram is next with 52."
  },
  51: {
    type: "concept", icon: "🏙️", accent: "#8b5cf6", pauseTimer: true,
    title: "Rural and Urban Divide",
    html: `
      <p class="cp-lead">The Census divides India into <u>villages and towns</u>. About two out of three Indians still lived in villages in 2011.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/27.png" alt="Split pie chart: Rural 68.8 percent (green) with 833.1 million, Urban 31.2 percent (blue) " data-caption="The share of rural and urban population of India in Census 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/28.png" alt="Goa Panaji city aerial photo" data-caption="Panaji in Goa, the state with the highest share of urban population." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/29.png" alt="Himachal Pradesh village terraced fields photo" data-caption="A village in Himachal Pradesh, the state with the highest share of rural population." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Rural population</td><td>833.1 million (68.8 percent)</td></tr><tr><td>Urban population</td><td>377.1 million (31.2 percent)</td></tr><tr><td>Top rural states by number</td><td>Uttar Pradesh, Bihar, West Bengal</td></tr><tr><td>Top urban states by number</td><td>Maharashtra, Uttar Pradesh, Tamil Nadu</td></tr><tr><td>Highest rural share (state)</td><td>Himachal Pradesh, then Bihar, then Assam</td></tr><tr><td>Highest urban share (state)</td><td>Goa, then Tamil Nadu, then Kerala</td></tr><tr><td>Highest urban share (Union Territory)</td><td>Delhi</td></tr><tr><td>Highest rural share (Union Territory)</td><td>Dadra and Nagar Haveli</td></tr></tbody></table>
      <p class="cp-lead">Number and share are different ideas. Uttar Pradesh has the most rural people, but Himachal Pradesh has the highest share of rural people.</p>
      <div class="cp-note trap">Do not mix the largest number with the highest share. Maharashtra has the largest urban population, but Goa has the highest urban share.</div>
    `
  },
  52: {
    questext: "What was the share of rural population in India in Census 2011?",
    options: ["68.8 percent", "61.8 percent", "72.2 percent", "31.2 percent"],
    correct: "1",
    exptext: "✅ Rural people were 68.8 percent of the population. 📌 Rural 68.8, urban 31.2, which add up to 100. ❌ 31.2 percent is the urban share."
  },
  53: {
    questext: "Which state has the highest percentage of urban population?",
    options: ["Maharashtra", "Tamil Nadu", "Kerala", "Goa"],
    correct: "4",
    exptext: "✅ Goa has 62.17 percent urban people. 📌 Goa is share, Maharashtra is number. ❌ Maharashtra has the largest urban number, so it is tempting."
  },
  54: {
    questext: "Which state has the highest percentage of rural population?",
    options: ["Bihar", "Assam", "Himachal Pradesh", "Uttar Pradesh"],
    correct: "3",
    exptext: "✅ Himachal Pradesh has about 90 percent rural people. 📌 Hills mean villages. ❌ Bihar is second, and Uttar Pradesh has the largest number but not the highest share."
  },
  55: {
    type: "concept", icon: "🏛️", accent: "#a855f7", pauseTimer: true,
    title: "Caste-Based Population",
    html: `
      <p class="cp-lead">The Census counts the <u>Scheduled Caste and Scheduled Tribe</u> populations separately, because the government plans special help for them.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/30.png" alt="Two donut charts: Scheduled Caste 16.6 percent (201 million) and Scheduled Tribe 8.6 perce" data-caption="The share of Scheduled Castes and Scheduled Tribes in India in Census 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/31.png" alt="Santhal tribal dance Jharkhand photo" data-caption="Tribal dancers in traditional dress, a sample of India's Scheduled Tribe communities." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Scheduled Caste</th><th>Scheduled Tribe</th></tr></thead><tbody><tr><td>Population</td><td>201 million (16.6 percent)</td><td>104.3 million (8.6 percent)</td></tr><tr><td>Highest population</td><td>Uttar Pradesh</td><td>Madhya Pradesh</td></tr><tr><td>Highest share</td><td>Punjab</td><td>Lakshadweep</td></tr><tr><td>Lowest population</td><td>Mizoram</td><td>Union Territories and states with none</td></tr><tr><td>Zero population</td><td>Nagaland, Arunachal Pradesh, Andaman and Nicobar Islands, Lakshadweep</td><td>Haryana, Punjab, Delhi, Puducherry, Chandigarh</td></tr></tbody></table>
      <p class="cp-lead">Notice that the highest Scheduled Caste share is in Punjab, while the highest number is in Uttar Pradesh. The same difference holds for the Scheduled Tribe numbers.</p>
      <div class="cp-note trap">Highest number and highest share are different. Madhya Pradesh has the most Scheduled Tribe people, but Lakshadweep has the highest share.</div>
    `
  },
  56: {
    questext: "Which state has the highest Scheduled Caste population?",
    options: ["Bihar", "Uttar Pradesh", "West Bengal", "Punjab"],
    correct: "2",
    exptext: "✅ Uttar Pradesh has the largest number of Scheduled Caste people. 📌 Number goes with the largest state. ❌ Punjab has the highest share, not the highest number."
  },
  57: {
    questext: "Which state has the highest Scheduled Tribe population?",
    options: ["Madhya Pradesh", "Odisha", "Jharkhand", "Chhattisgarh"],
    correct: "1",
    exptext: "✅ Madhya Pradesh has the largest Scheduled Tribe population. 📌 Madhya Pradesh is in the middle of tribal India. ❌ Odisha is second, so it is the tempting option."
  },
  58: {
    questext: "Which state has the highest percentage of Scheduled Caste population?",
    options: ["Uttar Pradesh", "Himachal Pradesh", "West Bengal", "Punjab"],
    correct: "4",
    exptext: "✅ Punjab has the highest percentage of Scheduled Caste people. 📌 Share is Punjab, number is Uttar Pradesh. ❌ Himachal Pradesh is second but below Punjab."
  },
  59: {
    type: "concept", icon: "🕊️", accent: "#d946ef", pauseTimer: true,
    title: "Religion Based",
    html: `
      <p class="cp-lead">Census 2011 counted every major religious group. <u>Hindus were about 79.8 percent and Muslims about 14.2 percent</u> of the population.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/32.png" alt="Pie chart of religions in 2011: Hindu 79.8, Muslim 14.2, Christian 2.3, Sikh 1.7, Buddhist" data-caption="The share of each religious group in the population of India in 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/33.png" alt="Lakshadweep islands beach aerial photo" data-caption="Lakshadweep islands, where Muslims form the highest share of the population." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/34.png" alt="Kerala church backwaters photo" data-caption="An old church in Kerala, the state with the largest Christian population." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Group</th><th>Change from 2001 to 2011</th></tr></thead><tbody><tr><td>Hindu</td><td>Share fell by about 0.7 percentage points</td></tr><tr><td>Muslim</td><td>Share rose by about 0.8 percentage points</td></tr><tr><td>Sikh</td><td>Share fell by about 0.2 percentage points</td></tr><tr><td>Buddhist</td><td>Share fell by about 0.1 percentage points</td></tr></tbody></table>
      <p class="cp-lead">Muslims had the highest decadal growth rate, 24.6 percent. Jains had the lowest growth rate and the highest literacy among all communities.</p>
      <table><thead><tr><th>Item</th><th>State</th></tr></thead><tbody><tr><td>Largest Hindu population</td><td>Uttar Pradesh</td></tr><tr><td>Largest Muslim population</td><td>Uttar Pradesh</td></tr><tr><td>Largest Christian population</td><td>Kerala</td></tr><tr><td>Largest Buddhist and Jain population</td><td>Maharashtra</td></tr><tr><td>Highest percentage of Hindus</td><td>Himachal Pradesh</td></tr><tr><td>Highest percentage of Muslims</td><td>Lakshadweep (96.58 percent) among all, Jammu and Kashmir among states</td></tr></tbody></table>
      <div class="cp-note trap">A percentage point is the simple gap between two percentages. A fall of 0.7 percentage points is not the same as a fall of 0.7 percent.</div>
      <div class="cp-note exam">Highest growth: Muslims. Lowest growth: Jains. Highest literacy: Jains.</div>
    `
  },
  60: {
    questext: "Which religious group had the highest decadal growth rate from 2001 to 2011?",
    options: ["Hindus", "Christians", "Muslims", "Sikhs"],
    correct: "3",
    exptext: "✅ Muslims grew by 24.6 percent in the decade. 📌 Muslims highest, Jains lowest. ❌ Hindus grew by 16.8 percent, which is lower."
  },
  61: {
    questext: "Which religious group has the lowest decadal growth rate and the highest literacy rate?",
    options: ["Sikhs", "Jains", "Buddhists", "Christians"],
    correct: "2",
    exptext: "✅ Jains grew the slowest and are the most literate. 📌 Jain equals small and learned. ❌ Sikhs are near the bottom, but Jains are lowest."
  },
  62: {
    questext: "Which state has the largest Christian population?",
    options: ["Kerala", "Nagaland", "Meghalaya", "Goa"],
    correct: "1",
    exptext: "✅ Kerala has the largest number of Christians. 📌 Number goes with Kerala, share goes with Nagaland. ❌ Nagaland has the highest share, not the highest number."
  },
  63: {
    questext: "Consider the following statements about religion in Census 2011:\n1. Uttar Pradesh has the largest Hindu population.\n2. Lakshadweep has the highest percentage of Muslim population.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. Uttar Pradesh is the largest state and Lakshadweep is 96.58 percent Muslim. 📌 Big state, big count. ❌ Neither is wrong, so options excluding one fail."
  },
  64: {
    type: "concept", icon: "💼", accent: "#ec4899", pauseTimer: true,
    title: "Demographic Dividend and Work Force",
    html: `
      <p class="cp-lead">A demographic dividend is a period of <u>economic growth that comes when many people are of working age</u> compared with the very young and the old.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/35.png" alt="Age pyramid with the middle band 15 to 64 years highlighted and labelled Working-age group" data-caption="A population pyramid with the working-age group of 15 to 64 years highlighted." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/36.png" alt="Indian workers factory production line photo" data-caption="Working-age people in a factory, who create the demographic dividend." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Working age group in India</td><td>15 to 64 years (some use 15 to 59)</td></tr><tr><td>Male work force participation</td><td>53.26 percent</td></tr><tr><td>Female work force participation</td><td>25.5 percent</td></tr><tr><td>Highest female participation in rural India</td><td>Himachal Pradesh (47.4 percent)</td></tr><tr><td>Highest female participation in urban India</td><td>Tamil Nadu</td></tr></tbody></table>
      <p class="cp-lead">When many young adults work, the country earns more and saves more. It is a chance for faster growth, but only if those people have education and jobs.</p>
      <div class="cp-note trap">Female work force participation is far lower than male. Do not reverse the two numbers.</div>
    `
  },
  65: {
    questext: "What is the working age group of India?",
    options: ["0 to 14 years", "18 to 70 years", "5 to 59 years", "15 to 64 years"],
    correct: "4",
    exptext: "✅ The working age group is 15 to 64 years, though some use 15 to 59. 📌 Working begins at 15. ❌ 0 to 14 years is the child group."
  },
  66: {
    questext: "Which state has the highest female work force participation rate in rural India?",
    options: ["Tamil Nadu", "Kerala", "Himachal Pradesh", "Maharashtra"],
    correct: "3",
    exptext: "✅ Himachal Pradesh has 47.4 percent in rural areas. 📌 Hills women work in farms. ❌ Tamil Nadu leads urban India, not rural."
  },
  67: {
    type: "concept", icon: "🚆", accent: "#f43f5e", pauseTimer: true,
    title: "Migration Trends",
    html: `
      <p class="cp-lead">Migration means <u>people moving from one place to another to live</u>. Some states send out people and some receive them.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/37.png" alt="Map-style schematic, not a map: arrows from boxes Uttar Pradesh and Bihar pointing toward " data-caption="A simple picture of people leaving Uttar Pradesh and Bihar for Maharashtra." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/38.png" alt="Mumbai railway station crowd commuters photo" data-caption="A crowded railway station in Mumbai, where many migrants arrive from other states." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Highest out-migration states</td><td>Uttar Pradesh, then Bihar</td></tr><tr><td>Highest in-migration state</td><td>Maharashtra</td></tr><tr><td>Main reason for men</td><td>Work and employment</td></tr><tr><td>Main reason for women</td><td>Marriage</td></tr><tr><td>Migrants from Nepal</td><td>15.1 percent of total migrants</td></tr><tr><td>Migrants from Sri Lanka</td><td>2.9 percent of total migrants</td></tr></tbody></table>
      <p class="cp-lead">Men move mainly for jobs, so they travel to big cities. Women move mainly because of marriage, as they join the home of their husband.</p>
      <div class="cp-note trap">Do not reverse the reasons. Work is for men and marriage is for women.</div>
    `
  },
  68: {
    questext: "Which state has the highest in-migration in India?",
    options: ["Delhi", "Maharashtra", "Gujarat", "Karnataka"],
    correct: "2",
    exptext: "✅ Maharashtra receives the most migrants. 📌 Mumbai attracts the most. ❌ Delhi is a big destination, but its total is lower."
  },
  69: {
    questext: "What is the main reason for migration of women in India?",
    options: ["Marriage", "Work", "Education", "Business"],
    correct: "1",
    exptext: "✅ Most women migrate because of marriage. 📌 Women marry, men work. ❌ Work is the main reason for men, not women."
  },
  70: {
    type: "concept", icon: "🗣️", accent: "#0d9488", pauseTimer: true,
    title: "Language",
    html: `
      <p class="cp-lead">India has hundreds of mother tongues. In Census 2011, <u>Hindi was the most spoken language</u>, followed by Bengali, Marathi and Telugu.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/39.png" alt="Horizontal bars ranked: Hindi, Bengali, Marathi, Telugu, Tamil, with the label Sanskrit le" data-caption="A ranking of the most spoken languages of India in Census 2011." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/40.png" alt="Sanskrit manuscript palm leaf photo" data-caption="A Sanskrit manuscript, a language spoken by the fewest people in the Census." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Rank</th><th>Language</th></tr></thead><tbody><tr><td>1</td><td>Hindi</td></tr><tr><td>2</td><td>Bengali</td></tr><tr><td>3</td><td>Marathi</td></tr><tr><td>4</td><td>Telugu</td></tr><tr><td>5</td><td>Tamil</td></tr><tr><td>Least spoken</td><td>Sanskrit</td></tr></tbody></table>
      <p class="cp-lead">Hindi is spoken by the largest part of the people. Sanskrit is rich in history but spoken in daily life by very few people.</p>
      <div class="cp-note trap">English is widely used in offices, but it is not among the top mother tongues.</div>
    `
  },
  71: {
    questext: "Which language is spoken by the largest number of people in India?",
    options: ["English", "Bengali", "Marathi", "Hindi"],
    correct: "4",
    exptext: "✅ Hindi has the largest number of speakers. 📌 Hindi first, Bengali second. ❌ English is a common second language, not a mother tongue for most."
  },
  72: {
    questext: "Which language has the lowest number of speakers in the Census?",
    options: ["Maithili", "Assamese", "Sanskrit", "Punjabi"],
    correct: "3",
    exptext: "✅ Sanskrit has the fewest speakers. 📌 Old and rare. ❌ Maithili has more speakers than Sanskrit."
  },
  73: {
    type: "concept", icon: "📚", accent: "#7c3aed", pauseTimer: true,
    title: "Census 1951 and Miscellaneous Facts",
    html: `
      <p class="cp-lead">Census 1951 was the <u>first Census after Independence</u>, and it gives the starting point for many later comparisons.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/41.png" alt="Dashboard with four boxes: Population 361 million, Literacy 18.33 percent, Sex ratio 946, " data-caption="The main figures of Census 1951 in one picture." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Census/42.png" alt="Census India digital tablet enumerator photo" data-caption="A digital device used for the Census in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Population 1951</td><td>361 million</td></tr><tr><td>Literacy 1951</td><td>18.33 percent (male 27.16, female 5.56)</td></tr><tr><td>Sex ratio 1951</td><td>946</td></tr><tr><td>Density 1951</td><td>117</td></tr><tr><td>National Population Policy 2000</td><td>Aims at a stable population by 2045</td></tr><tr><td>Disabled people in 2011</td><td>2.21 percent (26.8 million)</td></tr><tr><td>Adolescent population (10 to 19 years)</td><td>21 percent</td></tr><tr><td>Next Census</td><td>Digital, through the Census Management and Monitoring System</td></tr></tbody></table>
      <p class="cp-lead">The Socio-Economic and Caste Census of 2011 was the first caste Census since 1931. The next Census will be done digitally and include caste.</p>
      <div class="cp-note trap">Do not mix the dates. The Census of 1951 had literacy of 18.33 percent, and Census 2011 had 74.04 percent.</div>
    `
  },
  74: {
    questext: "What was the sex ratio of India in Census 1951?",
    options: ["933", "946", "943", "927"],
    correct: "2",
    exptext: "✅ The sex ratio in 1951 was 946. 📌 Nine four six. ❌ 933 is the figure of 2001."
  },
  75: {
    questext: "The National Population Policy 2000 aims to achieve a stable population by",
    options: ["2045", "2025", "2035", "2055"],
    correct: "1",
    exptext: "✅ The aim is a stable population by 2045. 📌 Policy 2000, goal 2045. ❌ 2035 is tempting, but it is not the target year."
  },
  76: {
    questext: "What percentage of India's population was disabled according to Census 2011?",
    options: ["1.21 percent", "3.21 percent", "4.21 percent", "2.21 percent"],
    correct: "4",
    exptext: "✅ Disabled people were 2.21 percent, which is 26.8 million. 📌 Twenty-two point one. ❌ 1.21 is just the population in billions."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Census/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a stylised map outline of India made of tiny people icons, a clipboard with a census form, and a subtle rising population bar chart" },
  "images/General_Awareness/Static_GK/Census/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Census enumerator visiting house India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/1.png. an enumerator noting down details of a family at their door",
  "images/General_Awareness/Static_GK/Census/2.png": { t: "fig", about: "Simple flow diagram: Government -> Ministry of Home Affairs -> Registrar General and Census Commissioner of India -> Enumerators -> Households, each in a rounded box." },
  "images/General_Awareness/Static_GK/Census/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dhaka Bangladesh old city historic photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/3.png. a historic view of Dhaka, where the first city Census was held",
  "images/General_Awareness/Static_GK/Census/4.png": { t: "fig", about: "Timeline with four dots labelled 1830 Dacca (Henry Walter), 1872 first Census (Lord Mayo), 1881 first complete Census (W. C. Plowden, Lord Ripon), 1951 first after Independence." },
  "images/General_Awareness/Static_GK/Census/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Lord Ripon Viceroy portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/5.png. a portrait of Lord Ripon, Viceroy of India",
  "images/General_Awareness/Static_GK/Census/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Census 2011 India logo enumeration photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/6.png. the Census 2011 logo or an enumeration scene",
  "images/General_Awareness/Static_GK/Census/7.png": { t: "fig", about: "Two-step flow: Phase 1 House Listing (April to September 2010) -> Phase 2 Population Enumeration (9 to 28 February 2011, 29 questions)." },
  "images/General_Awareness/Static_GK/Census/8.png": { t: "fig", about: "Pie chart: Male 51.54 percent (blue) and Female 48.46 percent (pink), with the centre label India 1210.2 million." },
  "images/General_Awareness/Static_GK/Census/9.png": { t: "fig", about: "Two bars: India 17.5 percent and China 19.4 percent of world population, with the title Share in world population." },
  "images/General_Awareness/Static_GK/Census/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mumbai skyline crowded city aerial photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/10.png. a crowded Mumbai skyline",
  "images/General_Awareness/Static_GK/Census/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dibang Valley Arunachal Pradesh landscape photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/11.png. a green mountain valley with few houses",
  "images/General_Awareness/Static_GK/Census/12.png": { t: "fig", about: "Comparison picture: left column Highest (Uttar Pradesh, Delhi, Thane, Mumbai), right column Lowest (Sikkim, Lakshadweep, Dibang Valley, Kapurthala)." },
  "images/General_Awareness/Static_GK/Census/13.png": { t: "fig", about: "Line chart of India's population: 1901 238 million, 1951 361 million, 2011 1210 million, with a bold marker at 1921 labelled Great Divide." },
  "images/General_Awareness/Static_GK/Census/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Famine 1918 India influenza epidemic historical photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/14.png. a historic photo of the 1918 influenza epidemic in India",
  "images/General_Awareness/Static_GK/Census/15.png": { t: "fig", about: "Bar chart: highest decadal growth 1961 to 1971 24.8 percent (green) and lowest 1911 to 1921 minus 0.31 percent (red)." },
  "images/General_Awareness/Static_GK/Census/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian school children primary classroom photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/16.png. young children in a primary classroom",
  "images/General_Awareness/Static_GK/Census/17.png": { t: "fig", about: "Donut chart: Children 0 to 6 years 13.1 percent (orange) and rest of population 86.9 percent (grey)." },
  "images/General_Awareness/Static_GK/Census/18.png": { t: "fig", about: "Balance scale with 1000 male icons on one side and 943 female icons on the other, labelled Sex ratio 2011 = 943." },
  "images/General_Awareness/Static_GK/Census/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kerala women farmers village photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/19.png. women in a Kerala village",
  "images/General_Awareness/Static_GK/Census/20.png": { t: "fig", about: "Two bars: Census 2001 927 (teal) and Census 2011 919 (red), arrow pointing down labelled fall of 8." },
  "images/General_Awareness/Static_GK/Census/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Haryana girl child Beti Bachao Beti Padhao campaign photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/21.png. a campaign poster for girls",
  "images/General_Awareness/Static_GK/Census/22.png": { t: "fig", about: "Bar chart: Literacy 2001 64.83 percent and 2011 74.04 percent with the label Increase 9.2 percentage points; small male and female sub-bars." },
  "images/General_Awareness/Static_GK/Census/23.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kerala school students classroom photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/23.png. students in a Kerala classroom",
  "images/General_Awareness/Static_GK/Census/24.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Serchhip Mizoram town photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/24.png. a hill town in Mizoram",
  "images/General_Awareness/Static_GK/Census/25.png": { t: "fig", about: "Two crowded squares: left square dense dots labelled Bihar, right square few dots labelled Arunachal Pradesh 17." },
  "images/General_Awareness/Static_GK/Census/26.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Delhi crowded street market photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/26.png. a busy market street in Delhi",
  "images/General_Awareness/Static_GK/Census/27.png": { t: "fig", about: "Split pie chart: Rural 68.8 percent (green) with 833.1 million, Urban 31.2 percent (blue) with 377.1 million." },
  "images/General_Awareness/Static_GK/Census/28.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Goa Panaji city aerial photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/28.png. a green coastal city",
  "images/General_Awareness/Static_GK/Census/29.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Himachal Pradesh village terraced fields photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/29.png. a hill village",
  "images/General_Awareness/Static_GK/Census/30.png": { t: "fig", about: "Two donut charts: Scheduled Caste 16.6 percent (201 million) and Scheduled Tribe 8.6 percent (104.3 million) of total population." },
  "images/General_Awareness/Static_GK/Census/31.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Santhal tribal dance Jharkhand photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/31.png. tribal dancers in traditional dress",
  "images/General_Awareness/Static_GK/Census/32.png": { t: "fig", about: "Pie chart of religions in 2011: Hindu 79.8, Muslim 14.2, Christian 2.3, Sikh 1.7, Buddhist 0.7, Jain 0.4, others 0.9 percent." },
  "images/General_Awareness/Static_GK/Census/33.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Lakshadweep islands beach aerial photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/33.png. tropical islands",
  "images/General_Awareness/Static_GK/Census/34.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kerala church backwaters photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/34.png. an old church in Kerala",
  "images/General_Awareness/Static_GK/Census/35.png": { t: "fig", about: "Age pyramid with the middle band 15 to 64 years highlighted and labelled Working-age group, with children at the bottom and elders at the top." },
  "images/General_Awareness/Static_GK/Census/36.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian workers factory production line photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/36.png. workers in a factory",
  "images/General_Awareness/Static_GK/Census/37.png": { t: "fig", about: "Map-style schematic, not a map: arrows from boxes Uttar Pradesh and Bihar pointing toward a box Maharashtra, with labels out-migration and in-migration." },
  "images/General_Awareness/Static_GK/Census/38.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mumbai railway station crowd commuters photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/38.png. a busy railway station",
  "images/General_Awareness/Static_GK/Census/39.png": { t: "fig", about: "Horizontal bars ranked: Hindi, Bengali, Marathi, Telugu, Tamil, with the label Sanskrit least spoken at the bottom." },
  "images/General_Awareness/Static_GK/Census/40.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sanskrit manuscript palm leaf photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/40.png. an old Sanskrit manuscript",
  "images/General_Awareness/Static_GK/Census/41.png": { t: "fig", about: "Dashboard with four boxes: Population 361 million, Literacy 18.33 percent, Sex ratio 946, Density 117." },
  "images/General_Awareness/Static_GK/Census/42.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Census India digital tablet enumerator photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Census/42.png. an enumerator using a tablet"
});

/* CHANGE LOG
   - Muslim population share rose by about 0.8 percentage points between 2001 and 2011; it did not decline. Hindu, Sikh and Buddhist shares fell.
   - The state with the largest Muslim population is Uttar Pradesh; Jammu and Kashmir has the highest percentage of Muslims among states.
   - The Socio-Economic and Caste Census 2011 was the first caste census since 1931; it was conducted by the Ministry of Rural Development and the Ministry of Housing and Urban Poverty Alleviation, not in 1931 by that ministry.
   - The current Registrar General and Census Commissioner is Mritunjay Kumar Narayan.
   - Census 2021 was postponed because of the pandemic; the next Census has 1 March 2027 as its reference date and is being conducted digitally in two phases, with caste enumeration included.
   - Mother-tongue figures of Census 2011: Hindi about 44 percent, Bengali about 8 percent, Marathi about 7 percent; the printed table of speakers mixed in second-language speakers, so only the ranking is used.
   - Printed figures for density, literacy and sex ratio tables were replaced with the widely published Census 2011 values or with rankings where the printed figures differed.
*/