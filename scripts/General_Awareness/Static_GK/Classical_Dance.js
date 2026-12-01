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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Classical_Dance · 12 concept pages (+ overview) · 54 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "💃", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — What We Will Learn Today",
    thumb: {
      image: "images/General_Awareness/Static_GK/Classical_Dance/thumbnail.png",
      banner: "SSC CGL 2026 STATIC GK",
      line1: "CLASSICAL",
      line2: "DANCES",
      line3: "OF INDIA",
      badge: "FULL CLASS",
      ribbon: "DANCES • EXPONENTS • TRICKS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Classical Dances of India Full Class | Static GK for SSC CGL",
      altTitles: ["Indian Classical Dance Exponents Tricks in One Class", "8 Classical Dances of India with States and Dancers"],
      description: "Classical dances of India give you easy marks in General Awareness. In this full class we learn every dance, its state, its special facts and its famous dancers in a very simple way.\n\n📌 IN THIS CLASS\n✅ Bharatnatyam, Kuchipudi, Odissi and Kathak\n✅ Mohiniyattam, Kathakali, Manipuri and Sattriya\n✅ Famous exponents with easy tricks\n✅ Dance institutions and their founders\n✅ Practice questions for SSC CGL\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share and subscribe.\n\n#SSCCGL #StaticGK #ClassicalDance",
      tags: ["classical dance of india", "indian classical dance", "classical dance tricks", "static gk classical dance", "bharatnatyam", "kuchipudi", "odissi", "kathak", "mohiniyattam", "kathakali", "manipuri dance", "sattriya dance", "dance exponents tricks", "ssc cgl static gk", "general awareness", "art and culture", "indian culture", "gk for competitive exams", "important questions", "previous year questions", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "exam preparation", "Classical Dance St"],
      hashtags: ["SSCCGL", "StaticGK", "ClassicalDance"],
      thumbText: "CLASSICAL DANCES OF INDIA",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "💃 New class is live: Classical Dances of India. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Indian Dance Forms\n00:00 Classical Dance Forms\n00:00 Bharatnatyam\n00:00 Kuchipudi\n00:00 Odissi\n00:00 Kathak\n00:00 Mohiniyattam\n00:00 Kathakali\n00:00 Manipuri\n00:00 Sattriya\n00:00 Various Organisations",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the Classical Dances of India</u>. Every year, Static General Knowledge questions come from the state, the exponents and the special facts of each dance, so we will learn them slowly and clearly.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>12</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>54</b><span>Questions</span></div>
        <div class="cp-stat"><b>~78 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Indian Dance Forms</b><br>The two types of Indian dance, and how a classical dance is different from a folk dance.</li>
        <li><b>Classical Dance Forms</b><br>How many classical dances India has, and the key words such as Natya Shastra, Nritta and Nritya.</li>
        <li><b>Bharatnatyam</b><br>The oldest solo classical dance of Tamil Nadu, its earlier names, its revival and the stages of a performance.</li>
        <li><b>Bharatnatyam Exponents</b><br>The famous dancers of Bharatnatyam, with the awards and special facts that questions are built on.</li>
        <li><b>Kuchipudi</b><br>The dance-drama of Andhra Pradesh, its founders, its parts and its famous dancers.</li>
        <li><b>Odissi</b><br>The dance of Odisha, the Gotipua tradition, its parts and its famous dancers.</li>
        <li><b>Kathak</b><br>The storytelling dance of Uttar Pradesh, its three gharanas and its famous dancers.</li>
        <li><b>Mohiniyattam</b><br>The graceful dance of Kerala, its history and the people who brought it back to life.</li>
        <li><b>Kathakali</b><br>The mask-like dance of Kerala, with its five types of makeup and its famous dancers.</li>
        <li><b>Manipuri</b><br>The gentle dance of Manipur and its three forms.</li>
        <li><b>Sattriya</b><br>The Assamese dance founded by Srimanta Sankaradeva.</li>
        <li><b>Various Organisations</b><br>The schools and institutions of dance, with their founders and cities.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> questions on dance forms, states, exponents and institutions appear again and again in General Awareness papers, so this one chapter can give you easy and sure marks.</div>
    `
  },
  2: {
    type: "concept", icon: "💃", accent: "#22c55e", pauseTimer: true,
    title: "Indian Dance Forms",
    html: `
      <p class="cp-lead">Indian dance forms are divided into <b>two types</b>: classical dance forms and folk dance forms. <u>Know the difference, because exam questions often test it.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/1.png" alt="Two-column comparison picture. Left column titled Classical Dance with a small temple icon" data-caption="Classical dance follows fixed steps, while folk dance is performed freely during rituals and festivals." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>Steps</th><th>Where it is performed</th></tr></thead><tbody><tr><td>Classical dance</td><td>Particular steps that must be followed</td><td>Mostly in temples</td></tr><tr><td>Folk dance</td><td>No particular steps are defined</td><td>In a specific ritual</td></tr></tbody></table>
      <p class="cp-lead">A classical dance has strict rules, so every dancer learns the same steps in the same way. A folk dance is passed from one person to another in a village, so it has no fixed steps.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/2.png" alt="Indian classical dancer performing on stage photo" data-caption="A classical dancer performing on stage in a traditional costume and jewellery." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Do not mix the two types. A dance with particular steps that was performed in temples is classical, while a dance linked to a village ritual is folk.</div>
      <div class="cp-note exam">Questions often ask which type has particular steps. The answer is always the classical dance forms.</div>
    `
  },
  3: {
    questext: "Which type of Indian dance has particular steps that are mostly performed in temples?",
    options: ["Tribal dance", "Classical dance", "Folk dance", "Street dance"],
    correct: "2",
    exptext: "✅ Classical dance forms have particular steps and were mostly performed in temples. 📌 Think of \"classical\" as \"classic rules\". ❌ Folk dance is wrong because it has no particular steps and is linked to a ritual."
  },
  4: {
    questext: "Consider the following statements about Indian dance forms:\n1. Classical dance forms have particular steps.\n2. Folk dance forms have strict fixed steps.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct, because classical dances follow particular steps. 📌 Folk means free and fixed means classical. ❌ Statement 2 is wrong because folk dance forms have no particular steps."
  },
  5: {
    type: "concept", icon: "🎭", accent: "#f59e0b", pauseTimer: true,
    title: "Classical Dance Forms",
    html: `
      <p class="cp-lead">The Sangeet Natak Akademi, whose headquarters are in New Delhi, recognises <b>eight</b> classical dances. The Ministry of Culture recognises <b>nine</b>, because it also counts Chhau.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/3.png" alt="A grid of nine boxes. Eight blue boxes labelled Bharatnatyam, Kathak, Kuchipudi, Odissi, K" data-caption="The eight classical dances recognised by the Akademi, plus Chhau, which the Ministry of Culture adds." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Natya Shastra</td><td>The ancient text on dance and drama, written by Bharat Muni and called the "Fifth Veda"</td></tr><tr><td>Abhinaya Darpana</td><td>A text by Nandikeshvara that describes expressions, movements and gestures</td></tr><tr><td>Nritta</td><td>The pure form of dance, with movement only</td></tr><tr><td>Nritya</td><td>The expressive form of dance, which is pure dance plus expression</td></tr><tr><td>Lasya</td><td>The soft, feminine style, linked to Goddess Parvati</td></tr><tr><td>Tandava</td><td>The strong, masculine style, linked to Lord Shiva</td></tr></tbody></table>
      <p class="cp-lead">All classical dances are rooted in the Natya Shastra. Each dance later grew in its own state with its own costume, music and style.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/4.png" alt="A simple tree. The root is Natya Shastra. Two branches: Nritta labelled Pure movement and " data-caption="How the key terms connect: Nritta is pure movement, while Nritya adds expression and feeling." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/5.png" alt="Chhau dance mask performance photo" data-caption="A Chhau dancer wearing a colourful mask during a stage performance." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">The Akademi counts eight classical dances and the Ministry of Culture counts nine. The ninth dance is Chhau.</div>
      <div class="cp-mnemonic">Nritta is only movement. Nritya is movement plus feeling.</div>
    `
  },
  6: {
    questext: "Which ancient text, called the \"Fifth Veda\", is the root of Indian classical dance?",
    options: ["Abhinaya Darpana", "Cilappatikaram", "Natya Shastra", "Manimegalai"],
    correct: "3",
    exptext: "✅ The Natya Shastra, written by Bharat Muni, is called the Fifth Veda. 📌 Natya means drama and dance. ❌ Abhinaya Darpana is wrong because it is a later text on gestures by Nandikeshvara."
  },
  7: {
    questext: "How many classical dances does the Ministry of Culture recognise, counting Chhau?",
    options: ["Seven", "Eight", "Ten", "Nine"],
    correct: "4",
    exptext: "✅ The Ministry of Culture recognises nine, which is eight classical dances plus Chhau. 📌 Remember 8 + 1. ❌ Eight is the count of the Sangeet Natak Akademi, so it does not include Chhau."
  },
  8: {
    questext: "Abhinaya Darpana, which describes expressions, movements and gestures, was written by whom?",
    options: ["Bharat Muni", "Nandikeshvara", "Jayadeva", "Narayan Teertha"],
    correct: "2",
    exptext: "✅ Nandikeshvara wrote the Abhinaya Darpana. 📌 Abhinaya means expression. ❌ Bharat Muni is wrong because he wrote the Natya Shastra, which is a different and earlier text."
  },
  9: {
    questext: "Which term means the expressive form of dance, which is pure dance plus expression?",
    options: ["Nritya", "Nritta", "Tandava", "Lasya"],
    correct: "1",
    exptext: "✅ Nritya is the expressive form of dance. 📌 Nritta is only movement, and Nritya adds feeling. ❌ Nritta is wrong because it is the pure form of dance with no expression."
  },
  10: {
    questext: "Consider the following statements about styles of dance:\n1. Lasya is the feminine style linked to Parvati.\n2. Tandava is the masculine style linked to Shiva.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. Lasya is soft and feminine, and Tandava is strong and masculine. 📌 Lasya goes with Parvati, Tandava goes with Shiva. ❌ Only 1 or Only 2 is wrong because each statement is true."
  },
  11: {
    type: "concept", icon: "🪔", accent: "#ef4444", pauseTimer: true,
    title: "Bharatnatyam",
    html: `
      <p class="cp-lead">Bharatnatyam comes from <b>Tamil Nadu</b>. It is the <u>oldest classical dance of India</u> that is performed solo, by a single person, so it is also known as <b>Ekaharya</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/6.png" alt="Bharatnatyam dancer pose photo" data-caption="A Bharatnatyam dancer in the typical bent-knee pose with hands raised in a gesture." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Tamil Nadu</td></tr><tr><td>Earlier names</td><td>Sadirattam, Thevarattam, Parathaiyar Attam and Dasiattam</td></tr><tr><td>Traditionally performed by</td><td>Devadasis, who were female temple dancers</td></tr><tr><td>Last surviving devadasi</td><td>R. Muthukannammal</td></tr><tr><td>Symbolises</td><td>Fire</td></tr><tr><td>Main hand gesture</td><td>Kataka Mukha Hasta</td></tr><tr><td>Styles</td><td>Pandanallur, Vazhuvoor, Kalakshetra, Melattur and Tanjore</td></tr><tr><td>Mentioned in</td><td>Cilappatikaram by Ilango Adigal and Manimegalai by Chithalai Chathanar</td></tr></tbody></table>
      <p class="cp-lead">In the past, devadasis danced in the temples, so the dance was also called Dasiattam. Certain families of the Tanjore district performed it, and these inheritors were known as Nattuvanar.</p>
      <p class="cp-lead">The dance has two forms. The Shaivite form, which is the majority, is dedicated to Lord Shiva and is masculine. The Vaishnavite form is dedicated to Lord Vishnu and is feminine.</p>
      <div class="cp-note tip">Bharatnatyam is also shown in the carvings on the temple gateway, called the Gopuram, of the Chidambaram Temple.</div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/7.png" alt="A horizontal timeline with four boxes: Sadirattam in temples by devadasis, Banned in 1910," data-caption="The dance was banned in 1910, then revived and renamed Bharatnatyam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The British banned the dance in 1910, but it was later revived by E. Krishna Iyer and Rukmini Devi Arundale. They renamed Sadirattam as Bharatnatyam.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/8.png" alt="Seven boxes in a row in this order: Alarippu, Jatiswaram, Shabdam, Varnam, Padam, Tillana," data-caption="The seven stages of a Bharatnatyam performance, starting with Alarippu and ending with Mangalam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note exam">The stages in order are Alarippu (flowers offering), Jatiswaram, Shabdam, Varnam, Padam, Tillana and Mangalam.</div>
    `
  },
  12: {
    questext: "Which classical dance is the oldest in India that is performed solo and is known as Ekaharya?",
    options: ["Kathak", "Odissi", "Manipuri", "Bharatnatyam"],
    correct: "4",
    exptext: "✅ Bharatnatyam is the oldest solo classical dance, so it is called Ekaharya. 📌 Eka means one. ❌ Kathak is wrong because it is a storytelling dance of Uttar Pradesh and not the oldest."
  },
  13: {
    questext: "Bharatnatyam was traditionally performed in temples by female dancers called what?",
    options: ["Maharis", "Nattuvanars", "Devadasis", "Gotipuas"],
    correct: "3",
    exptext: "✅ Devadasis were the female temple dancers of Bharatnatyam. 📌 Dasiattam means dance of the devadasis. ❌ Maharis are wrong because they were the temple dancers of Odissi."
  },
  14: {
    questext: "Who revived Bharatnatyam with Rukmini Devi Arundale and renamed Sadirattam as Bharatnatyam?",
    options: ["E. Krishna Iyer", "Kelucharan Mohapatra", "Birju Maharaj", "Ilango Adigal"],
    correct: "1",
    exptext: "✅ E. Krishna Iyer and Rukmini Devi Arundale revived the dance after the British ban. 📌 Think Krishna Iyer with Rukmini Devi. ❌ Ilango Adigal is wrong because he wrote the Cilappatikaram."
  },
  15: {
    questext: "Which element does Bharatnatyam symbolise?",
    options: ["Water", "Fire", "Earth", "Air"],
    correct: "2",
    exptext: "✅ Bharatnatyam symbolises fire. 📌 Fire, Water, Earth, Air go with Bharatnatyam, Odissi, Kuchipudi, Mohiniyattam. ❌ Water is wrong because it belongs to Odissi."
  },
  16: {
    questext: "Consider the following statements about Bharatnatyam:\n1. Its main hand gesture is Kataka Mukha Hasta.\n2. A performance begins with Mangalam.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 A performance starts with Alarippu and ends with Mangalam. ❌ Statement 2 is wrong because Mangalam is the closing stage, not the opening one."
  },
  17: {
    type: "concept", icon: "🌟", accent: "#8b5cf6", pauseTimer: true,
    title: "Bharatnatyam Exponents",
    html: `
      <p class="cp-lead">Many famous dancers made Bharatnatyam popular. <u>Learn each name together with its special fact.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/9.png" alt="Rukmini Devi Arundale portrait photo" data-caption="Rukmini Devi Arundale, the founder of the Kalakshetra dance school in Chennai." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Special fact</th></tr></thead><tbody><tr><td>Rukmini Devi Arundale</td><td>First woman to be nominated to the Rajya Sabha; founder of Kalakshetra in 1936; received the Padma Bhushan in 1956</td></tr><tr><td>Yamini Krishnamurthy</td><td>Given the title "Asthana Narthaki", which means resident dancer, by the Tirumala Tirupati Devasthanams; also a Kuchipudi exponent</td></tr><tr><td>Sonal Mansingh</td><td>Youngest recipient of the Padma Vibhushan (2003); also an Odissi exponent</td></tr><tr><td>Padma Subrahmanyam</td><td>A leading figure of Bharatnatyam</td></tr><tr><td>Alarmel Valli</td><td>Associated with the Pandanallur style</td></tr><tr><td>Mrinalini Sarabhai</td><td>Also a Kathakali exponent</td></tr><tr><td>Mallika Sarabhai</td><td>Also a Kuchipudi exponent</td></tr></tbody></table>
      <p class="cp-lead">Rukmini Devi Arundale is also called the mother of modern Bharatnatyam. Her school, Kalakshetra, was started in 1936 and still trains dancers today.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/10.png" alt="A timeline of awards for Yamini Krishnamurthy with four boxes: Padma Shri 1968, Sangeet Na" data-caption="The awards of Yamini Krishnamurthy in order: Padma Shri, Akademi Award, Padma Bhushan and Padma Vibhushan." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Other exponents of Bharatnatyam</th></tr></thead><tbody><tr><td>Bala Saraswati</td></tr><tr><td>Meenakshi Sundaram Pillai</td></tr><tr><td>Leela Samson</td></tr><tr><td>Shanta Dhananjayan and V. P. Dhananjayan</td></tr><tr><td>Rama Vaidyanathan</td></tr><tr><td>Meenakshi Chittaranjan</td></tr><tr><td>Narthaki Nataraj</td></tr><tr><td>Urmila Satyanarayanan</td></tr><tr><td>M. K. Saroja</td></tr><tr><td>Radha Sridhar</td></tr><tr><td>Deepak Mazumdar</td></tr><tr><td>C. V. Chandrasekhar</td></tr></tbody></table>
      <div class="cp-mnemonic">भरत : Bharatnatyam | अलार्म : Alarmel Valli | रुक्मिणी देवी : Rukmini Devi Arundale | पदम : Padma Subrahmanyam | मीनाक्षी : Meenakshi Sundaram Pillai | भाई : Mrinalini Sarabhai | बाल : Bala Saraswati | कृष्ण : Yamini Krishnamurthy | लीला : Leela Samson | धन : Shanta Dhananjayan | सो गया : Sonal Mansingh</div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/11.png" alt="Kalakshetra Foundation Chennai campus photo" data-caption="The Kalakshetra campus in Chennai, where Bharatnatyam is taught." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Yamini Krishnamurthy is an exponent of both Bharatnatyam and Kuchipudi, and Sonal Mansingh is an exponent of both Bharatnatyam and Odissi.</div>
    `
  },
  18: {
    questext: "Who was the first woman to be nominated to the Rajya Sabha and founded Kalakshetra?",
    options: ["Sonal Mansingh", "Yamini Krishnamurthy", "Rukmini Devi Arundale", "Sitara Devi"],
    correct: "3",
    exptext: "✅ Rukmini Devi Arundale was the first woman nominated to the Rajya Sabha and founded Kalakshetra in 1936. 📌 Rukmini means Kalakshetra. ❌ Sonal Mansingh is wrong because she is known for the Padma Vibhushan at a young age."
  },
  19: {
    questext: "Who was given the title \"Asthana Narthaki\" by the Tirumala Tirupati Devasthanams?",
    options: ["Rukmini Devi Arundale", "Sonal Mansingh", "Leela Samson", "Yamini Krishnamurthy"],
    correct: "4",
    exptext: "✅ Yamini Krishnamurthy received the title Asthana Narthaki, which means resident dancer. 📌 Asthana means resident. ❌ Rukmini Devi Arundale is wrong because she is known for Kalakshetra and the Rajya Sabha."
  },
  20: {
    questext: "Who is the youngest recipient of the Padma Vibhushan among dancers?",
    options: ["Yamini Krishnamurthy", "Sonal Mansingh", "Leela Samson", "Padma Subrahmanyam"],
    correct: "2",
    exptext: "✅ Sonal Mansingh is the youngest recipient of the Padma Vibhushan, received in 2003. 📌 Sonal is the youngest. ❌ Yamini Krishnamurthy is wrong because she received the Padma Vibhushan later, in 2016."
  },
  21: {
    questext: "In which year was the Kalakshetra School of Dance established by Rukmini Devi Arundale?",
    options: ["1926", "1946", "1956", "1936"],
    correct: "4",
    exptext: "✅ Kalakshetra was established in 1936. 📌 Remember 1936 for Kalakshetra. ❌ 1956 is wrong because it is the year Rukmini Devi Arundale received the Padma Bhushan."
  },
  22: {
    questext: "Which of the following is NOT an exponent of Bharatnatyam?",
    options: ["Kelucharan Mohapatra", "Leela Samson", "Padma Subrahmanyam", "Alarmel Valli"],
    correct: "1",
    exptext: "✅ Kelucharan Mohapatra is an Odissi legend, not a Bharatnatyam dancer. 📌 Mohapatra means Odissi. ❌ Leela Samson, Padma Subrahmanyam and Alarmel Valli are all Bharatnatyam dancers."
  },
  23: {
    type: "concept", icon: "🏵️", accent: "#14b8a6", pauseTimer: true,
    title: "Kuchipudi",
    html: `
      <p class="cp-lead">Kuchipudi comes from <b>Andhra Pradesh</b>. It began as a dance-drama that was <u>initially performed by Brahmin boys</u>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/12.png" alt="Kuchipudi dancer in classical pose photo" data-caption="A Kuchipudi dancer in a bright traditional costume and jewellery." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Andhra Pradesh</td></tr><tr><td>Earlier known as</td><td>Bhagavata Mela</td></tr><tr><td>Modern form attributed to</td><td>Tirtha Narayana Yati and Siddhendra Yogi</td></tr><tr><td>Famous dance-drama</td><td>Bhama Kalapam, the story of Satyabhama, the charming but jealous wife of Lord Krishna</td></tr><tr><td>Symbolises</td><td>Earth</td></tr><tr><td>Written by Narayan Teertha</td><td>Sri Krishna Leela Tarangini</td></tr><tr><td>Earlier form of presentation</td><td>Yakshagana, presented from dusk till dawn</td></tr></tbody></table>
      <p class="cp-lead">Siddhendra Yogi developed Kuchipudi as a dance-drama with the story of Bhama Kalapam. In the past, boys from Brahmin families played even the female roles.</p>
      <p class="cp-lead">A Kuchipudi performance has these parts in order: Ganesha Vandana, Jatiswaram, Shabdam, Kalapam, Padam and Tarangam. <u>Tarangam is the concluding part</u>, where the dancer dances on the rim of a brass plate.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/13.png" alt="Six boxes in a row in this order: Ganesha Vandana, Jatiswaram, Shabdam, Kalapam, Padam, Ta" data-caption="The parts of a Kuchipudi performance in order, ending with Tarangam on a brass plate." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/14.png" alt="Tarangam dance on brass plate photo" data-caption="A Kuchipudi dancer performing Tarangam while balancing on the rim of a brass plate." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>Raja Reddy, Radha Reddy, Padmaja Reddy, Bhavana Reddy, Yamini Reddy</td><td>Kuchipudi dancers who carry the surname Reddy</td></tr><tr><td>Yamini Krishnamurthy and Mallika Sarabhai</td><td>Also exponents of Bharatnatyam</td></tr><tr><td>Vempati Chinna Satyam</td><td>A famous Kuchipudi teacher and dancer</td></tr><tr><td>Aparna Satheesh, Lakshmi Narayan Shastri, Swapna Sundari, Shobha Naidu, Halim Khan</td><td>Other Kuchipudi exponents</td></tr><tr><td>Vedantam Satyanarayana</td><td>A Padma Shri awardee</td></tr></tbody></table>
      <div class="cp-mnemonic">जिसके सरनेम में Reddy दिख जाए, वह Kuchipudi से related होगा।</div>
      <div class="cp-mnemonic">सत्यम और सतीश : Vempati Chinna Satyam, Aparna Satheesh | लक्ष्मी, सत्यनारायण : Lakshmi Narayan Shastri, Vedantam Satyanarayana | सुंदर, शोभा : Swapna Sundari, Shobha Naidu | कुर्ची पूड़ी : Kuchipudi</div>
      <div class="cp-note trap">Mallika Sarabhai is listed as a Kuchipudi exponent, but she is also a Bharatnatyam dancer like her mother Mrinalini Sarabhai.</div>
    `
  },
  24: {
    questext: "In Kuchipudi, the concluding part called Tarangam is danced on the rim of which object?",
    options: ["A clay pot", "A wooden plank", "A brass plate", "A copper coin"],
    correct: "3",
    exptext: "✅ In Tarangam the dancer dances on the rim of a brass plate. 📌 Tarangam means a wave, so the plate moves like a wave. ❌ A clay pot is wrong because no such object is used in the dance."
  },
  25: {
    questext: "Bhama Kalapam, the story of Satyabhama, is a famous dance-drama of which dance?",
    options: ["Kuchipudi", "Kathak", "Manipuri", "Odissi"],
    correct: "1",
    exptext: "✅ Siddhendra Yogi developed Kuchipudi with the dance-drama Bhama Kalapam. 📌 Bhama Kalapam means Kuchipudi. ❌ Odissi is wrong because it comes from Odisha and is linked with the Mahari and Gotipua tradition."
  },
  26: {
    questext: "Which element does Kuchipudi symbolise?",
    options: ["Fire", "Water", "Air", "Earth"],
    correct: "4",
    exptext: "✅ Kuchipudi symbolises earth. 📌 Kuchipudi starts with K and earth is the \"ground\" of the stage. ❌ Water is wrong because it belongs to Odissi."
  },
  27: {
    questext: "Which of the following is an exponent of Kuchipudi?",
    options: ["Kelucharan Mohapatra", "Raja Reddy", "Birju Maharaj", "Sitara Devi"],
    correct: "2",
    exptext: "✅ Raja Reddy is a Kuchipudi dancer. 📌 A surname of Reddy points to Kuchipudi. ❌ Birju Maharaj is wrong because he is a Kathak legend."
  },
  28: {
    questext: "Consider the following statements about Kuchipudi:\n1. It was initially performed by Brahmin boys.\n2. Sri Krishna Leela Tarangini was written by Narayan Teertha.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Brahmin boys played all roles, and Narayan Teertha wrote the Tarangini. ❌ Only 1 or Only 2 is wrong because each statement is true."
  },
  29: {
    type: "concept", icon: "🌊", accent: "#ec4899", pauseTimer: true,
    title: "Odissi",
    html: `
      <p class="cp-lead">Odissi comes from <b>Odisha</b> and symbolises <u>water</u>. It was first performed by female temple dancers called Maharis.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/15.png" alt="Odissi dancer tribhanga pose photo" data-caption="An Odissi dancer in the graceful three-bend pose with an ornate silver headdress." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Odisha</td></tr><tr><td>Symbolises</td><td>Water</td></tr><tr><td>Earlier dancers</td><td>Maharis, who were female temple dancers</td></tr><tr><td>Precursor</td><td>Gotipua, in which young boys dance in the style of the Maharis</td></tr><tr><td>Father of Odissi</td><td>Kelucharan Mohapatra, who popularised the dance and received the Padma Vibhushan in 2000</td></tr><tr><td>Adiguru of Odissi</td><td>Pankaj Charan Das</td></tr><tr><td>Parts of the dance</td><td>Mangalacharan, Batu Nritya, Pallavi, Tharijham and Moksha</td></tr><tr><td>Dance village</td><td>Nrityagram, founded by Protima Gauri in Karnataka</td></tr></tbody></table>
      <p class="cp-lead">Today, young boys perform the Gotipua dance in the style of the Maharis. Gotipua grew into the classical Odissi dance that we see now.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/16.png" alt="Gotipua dancers Odisha young boys photo" data-caption="Young boys performing the Gotipua dance, which is the forerunner of Odissi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>Kelucharan Mohapatra, Sujata Mohapatra</td><td>Odissi dancers with the surname Mohapatra</td></tr><tr><td>Leela Mohanty, Niharika Mohanty</td><td>Odissi dancers with the surname Mohanty</td></tr><tr><td>Sanjukta Panigrahi, Sonal Mansingh, Madhavi Mudgal</td><td>Famous Odissi dancers</td></tr><tr><td>Gangadhar Pradhan, Bijayani Satpathy, Sudhakar Sahu</td><td>Other Odissi exponents</td></tr><tr><td>Shagun Bhutani, Sutapa Talukdar</td><td>Other Odissi exponents</td></tr><tr><td>Kiran Sehgal, Mayadhar Raut, Indrani Rehman</td><td>Other Odissi exponents</td></tr><tr><td>Protima Gauri</td><td>Founded Nrityagram and popularised Odissi</td></tr></tbody></table>
      <div class="cp-mnemonic">अगर नाम में Mohapatra और Mohanty दिख जाए, तो Odissi से related है।</div>
      <div class="cp-mnemonic">भूदान : Shagun Bhutani | प्रधान : Gangadhar Pradhan | माथली : Madhavi Mudgal | उड़ीशा : Odissi | विजय : Bijayani Satpathy | संजू : Sanjukta Panigrahi | साहू : Sudhakar Sahu</div>
      <div class="cp-note trap">Nrityagram was founded by Protima Gauri to popularise Odissi, but it is a dance village in Karnataka, not in Odisha.</div>
    `
  },
  30: {
    questext: "Which element does Odissi symbolise?",
    options: ["Air", "Water", "Fire", "Earth"],
    correct: "2",
    exptext: "✅ Odissi symbolises water. 📌 The flowing, wave-like body movement matches water. ❌ Fire is wrong because it belongs to Bharatnatyam."
  },
  31: {
    questext: "Which dance form has the Gotipua tradition as its precursor?",
    options: ["Kuchipudi", "Kathak", "Mohiniyattam", "Odissi"],
    correct: "4",
    exptext: "✅ Gotipua is the forerunner of the classical Odissi dance. 📌 Gotipua boys copied the Maharis of Odisha. ❌ Kuchipudi is wrong because its early performers were Brahmin boys of Andhra Pradesh."
  },
  32: {
    questext: "Who was the first Odissi dancer to receive the Padma Vibhushan and is called the father of Odissi?",
    options: ["Kelucharan Mohapatra", "Pankaj Charan Das", "Sanjukta Panigrahi", "Madhavi Mudgal"],
    correct: "1",
    exptext: "✅ Kelucharan Mohapatra received the Padma Vibhushan in 2000. 📌 Father of Odissi means Kelucharan. ❌ Pankaj Charan Das is wrong because he is known as the Adiguru of Odissi."
  },
  33: {
    questext: "Nrityagram, a dance village that popularised Odissi, was founded by Protima Gauri in which state?",
    options: ["Odisha", "Kerala", "Karnataka", "Tamil Nadu"],
    correct: "3",
    exptext: "✅ Nrityagram is a dance village in Karnataka. 📌 Protima Gauri worked in Karnataka, not in Odisha. ❌ Odisha is the tempting answer because Odissi comes from there, but the village is elsewhere."
  },
  34: {
    questext: "Which of the following is NOT a part of an Odissi performance?",
    options: ["Mangalacharan", "Batu Nritya", "Pallavi", "Tarangam"],
    correct: "4",
    exptext: "✅ Tarangam is the concluding part of Kuchipudi, not Odissi. 📌 Odissi ends with Moksha. ❌ Mangalacharan, Batu Nritya and Pallavi are all parts of Odissi."
  },
  35: {
    type: "concept", icon: "🎶", accent: "#3b82f6", pauseTimer: true,
    title: "Kathak",
    html: `
      <p class="cp-lead">The name Kathak comes from <b>Katha</b>, which means storytelling. It is the <u>only classical dance with Persian elements</u>, and it comes from Uttar Pradesh.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/17.png" alt="Kathak dancer chakkar spin photo" data-caption="A Kathak dancer in a fast spin, a famous move of the dance." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Uttar Pradesh</td></tr><tr><td>Name comes from</td><td>Katha, which means storytelling</td></tr><tr><td>Special feature</td><td>The only classical dance with Persian elements</td></tr><tr><td>Patronised by</td><td>The Mughals</td></tr><tr><td>Music</td><td>Hindustani music and Urdu ghazals</td></tr><tr><td>Famous patron</td><td>Wajid Ali Shah, the last Nawab of Awadh</td></tr><tr><td>Parts of the dance</td><td>Amad, Thaat (standing position), Tukra, Paran, Jugalbandi, Tarana and Bhav</td></tr></tbody></table>
      <p class="cp-lead">Kathak grew in the royal courts of the Mughals, so it took in Persian style, Hindustani music and Urdu poetry. The Nawab of Awadh, Wajid Ali Shah, widely supported the dance.</p>
      <table><thead><tr><th>Gharana</th><th>Founder</th></tr></thead><tbody><tr><td>Lucknow Gharana</td><td>Ishwari Prasad</td></tr><tr><td>Jaipur Gharana</td><td>Bhanuji Maharaj</td></tr><tr><td>Banaras Gharana</td><td>Janaki Prasad</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/18.png" alt="Three boxes side by side titled Lucknow Gharana, Jaipur Gharana and Banaras Gharana. Under" data-caption="The three Kathak gharanas with their founders: Lucknow, Jaipur and Banaras." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Birju Maharaj belongs to the Kalka Bindadin Gharana of Lucknow. He received the Padma Vibhushan in 1986 and founded the Kalashram dance school in Delhi in 1998.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/19.png" alt="Birju Maharaj Kathak legend photo" data-caption="Birju Maharaj, the Kathak legend of the Lucknow gharana, who founded Kalashram in Delhi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>Birju Maharaj, Lacchu Maharaj, Acchan Maharaj</td><td>Famous Kathak dancers with the title Maharaj</td></tr><tr><td>Shovna Narayan, Sitara Devi</td><td>Famous Kathak dancers</td></tr><tr><td>Kamini Asthana, Nalini Asthana</td><td>Kathak dancers with the surname Asthana</td></tr><tr><td>Narayan Prasad, Kalka Prasad, Ishwari Prasad</td><td>Kathak dancers with the name Prasad</td></tr><tr><td>Vidhya Gauri Adkar, Kumudini Lakhia</td><td>Famous Kathak dancers</td></tr><tr><td>Aditi Mangal Das, Kumkum Dhar, Roshan Kumari</td><td>Other Kathak exponents</td></tr><tr><td>Gopi Krishan, Rani Kasna, Geetanjali Lal, Maulik Shah</td><td>Other Kathak exponents</td></tr></tbody></table>
      <div class="cp-mnemonic">महाराज : Birju, Lacchu, Acchan Maharaj | नारायण : Shovna Narayan | देवी : Sitara Devi | आस्था : Kamini and Nalini Asthana | प्रसाद : Narayan, Kalka, Ishwari Prasad | विद्या : Vidhya Gauri Adkar | लखपति : Kumudini Lakhia | मंगल : Aditi Mangal Das</div>
    `
  },
  36: {
    questext: "Which is the only classical dance of India that has Persian elements?",
    options: ["Odissi", "Kathak", "Manipuri", "Sattriya"],
    correct: "2",
    exptext: "✅ Kathak is the only classical dance with Persian elements, because the Mughals patronised it. 📌 Mughals brought Persia to Kathak. ❌ Manipuri is wrong because it is a Vaishnavite dance of Manipur."
  },
  37: {
    questext: "Which last Nawab of Awadh widely supported the Kathak dance?",
    options: ["Bahadur Shah Zafar", "Tipu Sultan", "Wajid Ali Shah", "Siraj-ud-Daulah"],
    correct: "3",
    exptext: "✅ Wajid Ali Shah was the last Nawab of Awadh and a great patron of Kathak. 📌 Awadh means Lucknow, and Lucknow means Kathak. ❌ Bahadur Shah Zafar is wrong because he was the last Mughal emperor."
  },
  38: {
    questext: "Who is the founder of the Lucknow Gharana of Kathak?",
    options: ["Ishwari Prasad", "Bhanuji Maharaj", "Janaki Prasad", "Birju Maharaj"],
    correct: "1",
    exptext: "✅ Ishwari Prasad founded the Lucknow Gharana. 📌 Prasad goes with Lucknow. ❌ Bhanuji Maharaj is wrong because he founded the Jaipur Gharana."
  },
  39: {
    questext: "Who is the founder of the Jaipur Gharana of Kathak?",
    options: ["Janaki Prasad", "Ishwari Prasad", "Birju Maharaj", "Bhanuji Maharaj"],
    correct: "4",
    exptext: "✅ Bhanuji Maharaj founded the Jaipur Gharana. 📌 Jaipur means Bhanuji. ❌ Janaki Prasad is wrong because he founded the Banaras Gharana."
  },
  40: {
    questext: "In which year did Birju Maharaj found the Kalashram Kathak school in Delhi?",
    options: ["1967", "1964", "1998", "2000"],
    correct: "3",
    exptext: "✅ Birju Maharaj founded Kalashram in Delhi in 1998. 📌 Remember 1998 for Kalashram. ❌ 1964 is wrong because it is the year of the National Institute of Kathak."
  },
  41: {
    type: "concept", icon: "🌿", accent: "#f97316", pauseTimer: true,
    title: "Mohiniyattam",
    html: `
      <p class="cp-lead">Mohiniyattam comes from <b>Kerala</b> and is linked with Lord Vishnu, who took the female form of <b>Mohini</b>. It is also called the <u>"Dance of Enchanters"</u>, which means a graceful dance.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/20.png" alt="Mohiniyattam dancer white and gold costume photo" data-caption="A Mohiniyattam dancer in the traditional white and gold costume of Kerala." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Kerala</td></tr><tr><td>Linked with</td><td>Lord Vishnu in his female avatar, Mohini</td></tr><tr><td>Symbolises</td><td>Air</td></tr><tr><td>Mentioned in</td><td>Vyavaharamala, an ancient text written by Mazhamangalam Narayanan Namputiri</td></tr><tr><td>Style</td><td>Smooth performance with no abrupt jerks</td></tr><tr><td>Hand gestures</td><td>24</td></tr><tr><td>Parts of the dance</td><td>Cholkettu, Jatiswaram, Padavarnam, Padam, Tillana, Slokam and Saptam</td></tr><tr><td>Dance forms</td><td>Tevitichiyattam, Nangai Natakam and Dasiyattam</td></tr></tbody></table>
      <p class="cp-lead">The dance moves in soft waves, like a gentle breeze, so it symbolises air. There are no sharp jerks in the movement.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/21.png" alt="Two simple pictures side by side. Left: a smooth wavy line labelled Mohiniyattam, smooth w" data-caption="Mohiniyattam moves in smooth waves and has no sharp jerks." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Person</th><th>Contribution</th></tr></thead><tbody><tr><td>Kalyanikutty Amma</td><td>Played a major role in reviving Mohiniyattam; received the Sangeet Natak Akademi Award in 1974; founder of Kerala Kalyanam (1952)</td></tr><tr><td>Vallathol Narayana Menon</td><td>Helped repeal the ban on temple dancing in Kerala, which revived Mohiniyattam</td></tr><tr><td>King Swathi Thirunal</td><td>Revived Mohiniyattam and added Carnatic classical music to the dance</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/22.png" alt="Three boxes in a row. Box 1: Kalyanikutty Amma, major role in revival. Box 2: Vallathol Na" data-caption="The three people who revived Mohiniyattam, with the role of each." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>Gopika Verma, Kanak Rele, Sunanda Nair</td><td>Famous Mohiniyattam dancers</td></tr><tr><td>Jayaprabha Menon, Radha Dutta, Pallavi Krishnan</td><td>Famous Mohiniyattam dancers</td></tr><tr><td>Kalyanikutty Amma</td><td>Called a pioneer of the revival of the dance</td></tr></tbody></table>
      <div class="cp-mnemonic">मोहिनी : Mohiniyattam | गोपी : Gopika Verma | कान : Kanak Rele | सुना : Sunanda Nair | जय : Jayaprabha Menon | राधा : Radha Dutta | कृष्णा : Pallavi Krishnan | अम्मा : Kalyanikutty Amma</div>
    `
  },
  42: {
    questext: "Mohiniyattam is associated with the female avatar, Mohini, of which Hindu god?",
    options: ["Shiva", "Brahma", "Krishna", "Vishnu"],
    correct: "4",
    exptext: "✅ Mohini was the female avatar of Lord Vishnu. 📌 Mohini means a woman who charms. ❌ Krishna is wrong because Krishna is the theme of Manipuri and Sattriya."
  },
  43: {
    questext: "Which element does Mohiniyattam symbolise?",
    options: ["Air", "Water", "Earth", "Fire"],
    correct: "1",
    exptext: "✅ Mohiniyattam symbolises air. 📌 Smooth, soft movement is like a gentle breeze. ❌ Water is wrong because it belongs to Odissi."
  },
  44: {
    questext: "Mohiniyattam is known to have how many hand gestures?",
    options: ["9", "24", "32", "8"],
    correct: "2",
    exptext: "✅ Mohiniyattam has 24 hand gestures. 📌 Remember 24 for Mohiniyattam. ❌ Nine is wrong because it matches the number of expressions in Kathakali."
  },
  45: {
    questext: "Who helped repeal the ban on temple dancing in Kerala, which revived Mohiniyattam?",
    options: ["King Swathi Thirunal", "Kalyanikutty Amma", "Vallathol Narayana Menon", "Mazhamangalam Narayanan Namputiri"],
    correct: "3",
    exptext: "✅ Vallathol Narayana Menon helped repeal the ban on temple dancing. 📌 Menon removed the ban. ❌ King Swathi Thirunal is wrong because he added Carnatic music to the dance."
  },
  46: {
    questext: "Consider the following statements about Mohiniyattam:\n1. Its performance is full of abrupt jerks.\n2. It is also called the Dance of Enchanters.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. 📌 Mohiniyattam is smooth and graceful. ❌ Statement 1 is wrong because Mohiniyattam has no abrupt jerks."
  },
  47: {
    type: "concept", icon: "🎭", accent: "#84cc16", pauseTimer: true,
    title: "Kathakali",
    html: `
      <p class="cp-lead">Kathakali comes from <b>Kerala</b>. The word <b>Katha</b> means "story" and <b>Kali</b> means "performance", so it is a <u>story told through dance</u>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/23.png" alt="Kathakali Pacha green makeup performer photo" data-caption="A Kathakali dancer with green face makeup and a tall crown." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Kerala</td></tr><tr><td>Performed by</td><td>Male performers, usually in temples after the Sevakali session</td></tr><tr><td>Language of the songs</td><td>Sanskritised Malayalam</td></tr><tr><td>Based on</td><td>The epics Ramayana and Mahabharata</td></tr><tr><td>Special feature</td><td>Facial expressions and face colour; the painted face is like a mask, so it is called a mask dance</td></tr><tr><td>Counts</td><td>5 veshams (makeup types), 9 expressions and 24 hand gestures</td></tr><tr><td>Forms</td><td>Natyam, Nritham, Nrithyam, Sangeetam and Vadya</td></tr><tr><td>Parts of the dance</td><td>Kelikottu, Thodayam, Purappadu, Tiranokku, Ilakiyattam and Kalasam</td></tr></tbody></table>
      <p class="cp-lead">The colour of the face tells the audience about the character. Green shows strength and a noble nature, and red shows evil. The word Aharya means costume and makeup in Sanskrit.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/24.png" alt="Five round face symbols in a row: Pacha (green), Kathi (green with a knife mark), Thadi (b" data-caption="The five veshams of Kathakali, drawn as simple face symbols with their names." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Vesham</th><th>Meaning</th></tr></thead><tbody><tr><td>Pacha</td><td>Green, for noble, heroic and generous characters</td></tr><tr><td>Kathi</td><td>Knife, for villainous characters</td></tr><tr><td>Thadi</td><td>Beard, for characters with beards</td></tr><tr><td>Kari</td><td>Black, for evil characters</td></tr><tr><td>Minukku</td><td>Radiant, for noble and virtuous female characters</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/25.png" alt="five Kathakali veshams Pacha Kathi Thadi Kari Minukku photo" data-caption="A collage of the five Kathakali makeup types: Pacha, Kathi, Thadi, Kari and Minukku." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>P. V. Balakrishna, Milena Salvini</td><td>Famous Kathakali dancers</td></tr><tr><td>Kunchu Kurup, Gopi Nath</td><td>Famous Kathakali dancers</td></tr><tr><td>Kottakal Nandakumaran Nair, Mrinalini Sarabhai</td><td>Famous Kathakali dancers</td></tr></tbody></table>
      <div class="cp-mnemonic">बाल : P. V. Balakrishna | मिले : Milena Salvini | कुछ : Kunchu Kurup | गोपी : Gopi Nath | कली : Kottakal Nandakumaran Nair and Mrinalini Sarabhai</div>
      <div class="cp-note trap">Kalaripayattu is a martial art of Kerala. It is not a classical dance, so do not mix it with Kathakali.</div>
    `
  },
  48: {
    questext: "The words Katha and Kali in Kathakali mean what?",
    options: ["Song and music", "Dance and drama", "Story and performance", "Mask and costume"],
    correct: "3",
    exptext: "✅ Katha means story and Kali means performance. 📌 A story told through performance. ❌ Mask and costume is wrong because that describes the makeup, not the name."
  },
  49: {
    questext: "In Kathakali, which vesham is green and is used for noble, heroic and generous characters?",
    options: ["Kari", "Thadi", "Minukku", "Pacha"],
    correct: "4",
    exptext: "✅ Pacha is the green makeup for noble, heroic and generous characters. 📌 Pacha means green. ❌ Kari is wrong because it is black and is used for evil characters."
  },
  50: {
    questext: "In Kathakali, which vesham, shown with a knife, is used for villainous characters?",
    options: ["Kathi", "Pacha", "Thadi", "Minukku"],
    correct: "1",
    exptext: "✅ Kathi means knife and is used for villainous characters. 📌 Kathi sounds like knife. ❌ Pacha is wrong because it is green and is used for noble characters."
  },
  51: {
    questext: "Which of the following is a martial art of Kerala?",
    options: ["Thang-Ta", "Kalaripayattu", "Gatka", "Chhau"],
    correct: "2",
    exptext: "✅ Kalaripayattu is a martial art of Kerala. 📌 Kalari means a training place in Kerala. ❌ Thang-Ta is wrong because it is the martial art of Manipur."
  },
  52: {
    questext: "Consider the following statements about Kathakali:\n1. It is mostly performed by female dancers.\n2. Its vocal performance is in Sanskritised Malayalam.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. The songs are in Sanskritised Malayalam. 📌 Kathakali is a male performance. ❌ Statement 1 is wrong because Kathakali is performed by male performers."
  },
  53: {
    type: "concept", icon: "🥁", accent: "#06b6d4", pauseTimer: true,
    title: "Manipuri",
    html: `
      <p class="cp-lead">Manipuri comes from <b>Manipur</b>. It is an <u>introverted</u>, gentle dance form that is based on <b>Vaishnavism</b>, the worship of Lord Vishnu and Lord Krishna.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/26.png" alt="Manipuri Raas Leela dancers photo" data-caption="Manipuri dancers in the traditional costume performing the Raas Leela." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Form</th><th>Fact</th></tr></thead><tbody><tr><td>Raas Leela</td><td>Shows the love story of Krishna and Radha; the propounder was Rajarshi Bhagya Chandra</td></tr><tr><td>Sankirtana tradition</td><td>Has two parts, Jagoi and Cholom; Cholom is the masculine side, in which the pung drum is used</td></tr><tr><td>Thang-Ta</td><td>A martial art</td></tr></tbody></table>
      <p class="cp-lead">The Ashtapadis of Jayadeva's Gita Govinda are sung in Manipuri. They describe the love of Radha and Krishna.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/27.png" alt="Three boxes in a row. Box 1: Raas Leela, love story of Krishna and Radha. Box 2: Sankirtan" data-caption="The three forms of Manipuri: Raas Leela, Sankirtana and Thang-Ta." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/28.png" alt="Pung Cholom drum dancers Manipur photo" data-caption="Men dancing with the pung drum in the Cholom tradition of Manipur." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>Kalavati Devi, Gambhini Devi, Bimbavati Devi</td><td>Manipuri dancers with the surname Devi</td></tr><tr><td>Jhaveri sisters, Nirmala Mehta</td><td>Famous Manipuri dancers</td></tr><tr><td>Guru Bipin Singh</td><td>Received the title "Hanjaba"</td></tr><tr><td>Charu Mathur, Devyani Chalia, Aluna Kabuini</td><td>Other Manipuri exponents</td></tr><tr><td>Rajkumar Singhajit Singh, Nileshwar Mukherjee</td><td>Other Manipuri exponents</td></tr></tbody></table>
      <div class="cp-note tip">The surname Devi is mostly linked with Manipuri dancers, for example Kalavati Devi, Gambhini Devi and Bimbavati Devi.</div>
    `
  },
  54: {
    questext: "Manipuri dance is based on which form of worship?",
    options: ["Shaivism", "Shaktism", "Buddhism", "Vaishnavism"],
    correct: "4",
    exptext: "✅ Manipuri is based on Vaishnavism, the worship of Vishnu and Krishna. 📌 Manipuri means Vaishnavite. ❌ Shaivism is wrong because it is the worship of Lord Shiva."
  },
  55: {
    questext: "Who was the propounder of the Raas Leela form of Manipuri dance?",
    options: ["Rajarshi Bhagya Chandra", "Jayadeva", "Guru Bipin Singh", "Srimanta Sankaradeva"],
    correct: "1",
    exptext: "✅ Rajarshi Bhagya Chandra was the propounder of Raas Leela. 📌 Bhagya Chandra means Manipuri. ❌ Srimanta Sankaradeva is wrong because he founded Sattriya."
  },
  56: {
    questext: "In which Manipuri tradition is the pung drum used for the masculine side called Cholom?",
    options: ["Raas Leela", "Thang-Ta", "Sankirtana", "Jagoi"],
    correct: "3",
    exptext: "✅ Cholom is a part of the Sankirtana tradition, and the pung drum is used there. 📌 Jagoi and Cholom are the two parts of Sankirtana. ❌ Thang-Ta is wrong because it is a martial art."
  },
  57: {
    questext: "Thang-Ta is a martial art of which state?",
    options: ["Assam", "Manipur", "Kerala", "Punjab"],
    correct: "2",
    exptext: "✅ Thang-Ta is the martial art linked with Manipur. 📌 Thang-Ta goes with Manipuri. ❌ Kerala is wrong because its martial art is Kalaripayattu."
  },
  58: {
    type: "concept", icon: "🪘", accent: "#a855f7", pauseTimer: true,
    title: "Sattriya",
    html: `
      <p class="cp-lead">Sattriya comes from <b>Assam</b>. It is a <u>Vaishnavite</u> dance that was included in the classical dance category in <b>2000</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/29.png" alt="Sattriya dancers Assam photo" data-caption="Two Sattriya dancers in traditional Assamese silk costume." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Topic</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Assam</td></tr><tr><td>Type</td><td>Vaishnavite</td></tr><tr><td>Included as classical</td><td>2000</td></tr><tr><td>Theme</td><td>Lord Krishna</td></tr><tr><td>Founder</td><td>Srimanta Sankaradeva</td></tr><tr><td>Ankiya Naat</td><td>A one-act play written in Brajavali</td></tr><tr><td>Bhaona</td><td>The name in Assam for a traditional art form that combines dance, music and visual art</td></tr><tr><td>Dance numbers</td><td>Chali, Jhumura and Nadu Bhangi</td></tr></tbody></table>
      <p class="cp-lead">Srimanta Sankaradeva created Sattriya to tell the stories of Lord Krishna. In Assam, the play form is called Bhaona.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/30.png" alt="A fact card with four lines: Founder Srimanta Sankaradeva, Classical status 2000, Language" data-caption="A fact card of Sattriya: founder, year of classical status, language and theme." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/31.png" alt="Bhaona performance Assam Sattra photo" data-caption="A Bhaona play being performed at a Sattra, a Vaishnavite monastery of Assam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Exponent</th><th>Fact</th></tr></thead><tbody><tr><td>Jatin Goswami, Guru Ghanakanta Bora</td><td>Famous Sattriya dancers</td></tr><tr><td>Indira Bora, Maniram Dutta</td><td>Famous Sattriya dancers</td></tr><tr><td>Krishnakshi Kashyap, Meenakshi Medhi, Sharodi Saikia</td><td>Other Sattriya exponents</td></tr></tbody></table>
    `
  },
  59: {
    questext: "Who is the founder of the Sattriya dance?",
    options: ["Jayadeva", "Rajarshi Bhagya Chandra", "Srimanta Sankaradeva", "Narayan Teertha"],
    correct: "3",
    exptext: "✅ Srimanta Sankaradeva founded Sattriya. 📌 Sankaradeva means Sattriya. ❌ Rajarshi Bhagya Chandra is wrong because he is linked with Manipuri."
  },
  60: {
    questext: "In which year was Sattriya included in the classical dance category?",
    options: ["1996", "1998", "2004", "2000"],
    correct: "4",
    exptext: "✅ Sattriya became a classical dance in 2000. 📌 Remember the year 2000. ❌ 1998 is wrong because that year is the year Birju Maharaj founded Kalashram."
  },
  61: {
    questext: "Ankiya Naat, a one-act play of Assam, is written in which language?",
    options: ["Brajavali", "Sanskrit", "Persian", "Tamil"],
    correct: "1",
    exptext: "✅ Ankiya Naat is written in Brajavali. 📌 Ankiya means one act. ❌ Sanskrit is wrong because the plays use the Brajavali language."
  },
  62: {
    questext: "Which of the following is NOT a dance number of Sattriya?",
    options: ["Chali", "Tillana", "Jhumura", "Nadu Bhangi"],
    correct: "2",
    exptext: "✅ Tillana is a part of Bharatnatyam and Mohiniyattam, not of Sattriya. 📌 Sattriya numbers are Chali, Jhumura and Nadu Bhangi. ❌ Chali, Jhumura and Nadu Bhangi are all real Sattriya numbers."
  },
  63: {
    type: "concept", icon: "🏛️", accent: "#e11d48", pauseTimer: true,
    title: "Various Organisations",
    html: `
      <p class="cp-lead">Many schools and institutions train dancers and protect the classical dances. <u>Learn each institution with its founder, year and city.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/32.png" alt="Kalakshetra Foundation Rukmini Devi school photo" data-caption="The Kalakshetra school in Chennai, founded by Rukmini Devi Arundale." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institution</th><th>Fact</th></tr></thead><tbody><tr><td>Sangeet Natak Akademi, Indian National School of Dance</td><td>Delhi</td></tr><tr><td>Kalakshetra School of Dance</td><td>Founded by Rukmini Devi Arundale, the mother of modern Bharatnatyam</td></tr><tr><td>National Institute of Kathak</td><td>1964, New Delhi</td></tr><tr><td>Nehru Manipur Dance Academy</td><td>1954, Imphal</td></tr><tr><td>Govindji Nrityalaya</td><td>Manipur</td></tr><tr><td>Darpana Academy of Performing Arts</td><td>Established by Mrinalini Sarabhai and Vikram Sarabhai in 1949, Ahmedabad</td></tr><tr><td>Nalanda Nritya Kala Mahavidyalaya</td><td>Mumbai</td></tr><tr><td>National Institute of Performing Arts</td><td>Mumbai</td></tr><tr><td>Kalashram Kathak School</td><td>Established by Birju Maharaj, New Delhi</td></tr><tr><td>Kadam School of Dance and Music</td><td>Founded by Kumudini Lakhia in 1967, Ahmedabad</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/33.png" alt="Four city groups drawn as boxes, schematic and not a map. Delhi: Sangeet Natak Akademi, Na" data-caption="Dance institutions grouped by city: Delhi, Ahmedabad, Mumbai and Manipur." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Classical_Dance/34.png" alt="Sangeet Natak Akademi Rabindra Bhavan Delhi photo" data-caption="The Sangeet Natak Akademi building in New Delhi, which supports the performing arts." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-note trap">Two schools of Ahmedabad are easy to mix up. Darpana was founded in 1949 by the Sarabhais, and Kadam was founded in 1967 by Kumudini Lakhia.</div>
    `
  },
  64: {
    questext: "The Darpana Academy of Performing Arts, started by Mrinalini Sarabhai and Vikram Sarabhai in 1949, is in which city?",
    options: ["Mumbai", "Delhi", "Imphal", "Ahmedabad"],
    correct: "4",
    exptext: "✅ Darpana Academy was established in Ahmedabad in 1949. 📌 Sarabhai means Ahmedabad. ❌ Mumbai is wrong because the Nalanda school and the National Institute of Performing Arts are there."
  },
  65: {
    questext: "The Nehru Manipur Dance Academy, established in 1954, is located in which city?",
    options: ["Imphal", "Guwahati", "Kolkata", "Mumbai"],
    correct: "1",
    exptext: "✅ The Nehru Manipur Dance Academy is in Imphal. 📌 The academy matches the Manipuri dance. ❌ Guwahati is wrong because it is the city of Assam."
  },
  66: {
    questext: "Which Kathak school in New Delhi was established by Birju Maharaj?",
    options: ["Kadam", "Darpana", "Kalashram", "Kalakshetra"],
    correct: "3",
    exptext: "✅ Birju Maharaj established Kalashram in New Delhi. 📌 Kalashram is the Maharaj school. ❌ Kalakshetra is wrong because it was founded by Rukmini Devi Arundale."
  },
  67: {
    questext: "The Kadam School of Dance and Music was founded in 1967 in Ahmedabad by whom?",
    options: ["Mrinalini Sarabhai", "Kumudini Lakhia", "Sonal Mansingh", "Protima Gauri"],
    correct: "2",
    exptext: "✅ Kumudini Lakhia founded Kadam in 1967. 📌 Lakhia means Kadam. ❌ Mrinalini Sarabhai is wrong because she founded Darpana with her husband."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Classical_Dance/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a pair of gold ghungroo anklets, a classical dancer's hand in a graceful mudra and a lit brass diya" },
  "images/General_Awareness/Static_GK/Classical_Dance/1.png": { t: "fig", about: "Two-column comparison picture. Left column titled Classical Dance with a small temple icon and the label Fixed steps. Right column titled Folk Dance with a small village circle icon and the label No fixed steps." },
  "images/General_Awareness/Static_GK/Classical_Dance/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian classical dancer performing on stage photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/2.png. a dancer in a classical costume on a stage",
  "images/General_Awareness/Static_GK/Classical_Dance/3.png": { t: "fig", about: "A grid of nine boxes. Eight blue boxes labelled Bharatnatyam, Kathak, Kuchipudi, Odissi, Kathakali, Mohiniyattam, Manipuri and Sattriya. One amber box labelled Chhau. A label under the grid: 8 + 1 = 9." },
  "images/General_Awareness/Static_GK/Classical_Dance/4.png": { t: "fig", about: "A simple tree. The root is Natya Shastra. Two branches: Nritta labelled Pure movement and Nritya labelled Movement plus expression. Two small side boxes: Lasya labelled Soft and Tandava labelled Strong." },
  "images/General_Awareness/Static_GK/Classical_Dance/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Chhau dance mask performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/5.png. a Chhau dancer wearing a colourful mask",
  "images/General_Awareness/Static_GK/Classical_Dance/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bharatnatyam dancer pose photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/6.png. a dancer in the typical bent-knee pose with raised hands",
  "images/General_Awareness/Static_GK/Classical_Dance/7.png": { t: "fig", about: "A horizontal timeline with four boxes: Sadirattam in temples by devadasis, Banned in 1910, Revival by E. Krishna Iyer and Rukmini Devi Arundale, Renamed Bharatnatyam." },
  "images/General_Awareness/Static_GK/Classical_Dance/8.png": { t: "fig", about: "Seven boxes in a row in this order: Alarippu, Jatiswaram, Shabdam, Varnam, Padam, Tillana, Mangalam. Under Alarippu write Flowers offering." },
  "images/General_Awareness/Static_GK/Classical_Dance/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rukmini Devi Arundale portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/9.png. a portrait of the founder of Kalakshetra",
  "images/General_Awareness/Static_GK/Classical_Dance/10.png": { t: "fig", about: "A timeline of awards for Yamini Krishnamurthy with four boxes: Padma Shri 1968, Sangeet Natak Akademi Award 1977, Padma Bhushan 2001, Padma Vibhushan 2016." },
  "images/General_Awareness/Static_GK/Classical_Dance/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kalakshetra Foundation Chennai campus photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/11.png. the campus of the dance school founded by Rukmini Devi",
  "images/General_Awareness/Static_GK/Classical_Dance/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kuchipudi dancer in classical pose photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/12.png. a Kuchipudi dancer in a bright costume",
  "images/General_Awareness/Static_GK/Classical_Dance/13.png": { t: "fig", about: "Six boxes in a row in this order: Ganesha Vandana, Jatiswaram, Shabdam, Kalapam, Padam, Tarangam. Under Tarangam write Concluding part, brass plate." },
  "images/General_Awareness/Static_GK/Classical_Dance/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tarangam dance on brass plate photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/14.png. a dancer balancing on the rim of a brass plate",
  "images/General_Awareness/Static_GK/Classical_Dance/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Odissi dancer tribhanga pose photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/15.png. an Odissi dancer in the graceful three-bend pose",
  "images/General_Awareness/Static_GK/Classical_Dance/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gotipua dancers Odisha young boys photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/16.png. young boys performing the Gotipua dance",
  "images/General_Awareness/Static_GK/Classical_Dance/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kathak dancer chakkar spin photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/17.png. a Kathak dancer in a fast spin",
  "images/General_Awareness/Static_GK/Classical_Dance/18.png": { t: "fig", about: "Three boxes side by side titled Lucknow Gharana, Jaipur Gharana and Banaras Gharana. Under them the founders: Ishwari Prasad, Bhanuji Maharaj and Janaki Prasad." },
  "images/General_Awareness/Static_GK/Classical_Dance/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Birju Maharaj Kathak legend photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/19.png. a portrait of the Kathak legend",
  "images/General_Awareness/Static_GK/Classical_Dance/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mohiniyattam dancer white and gold costume photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/20.png. a dancer in a white and gold costume",
  "images/General_Awareness/Static_GK/Classical_Dance/21.png": { t: "fig", about: "Two simple pictures side by side. Left: a smooth wavy line labelled Mohiniyattam, smooth waves. Right: a zigzag line labelled Sharp jerks, not used." },
  "images/General_Awareness/Static_GK/Classical_Dance/22.png": { t: "fig", about: "Three boxes in a row. Box 1: Kalyanikutty Amma, major role in revival. Box 2: Vallathol Narayana Menon, ban on temple dancing repealed. Box 3: King Swathi Thirunal, Carnatic music added." },
  "images/General_Awareness/Static_GK/Classical_Dance/23.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kathakali Pacha green makeup performer photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/23.png. a Kathakali dancer with green face makeup and a tall crown",
  "images/General_Awareness/Static_GK/Classical_Dance/24.png": { t: "fig", about: "Five round face symbols in a row: Pacha (green), Kathi (green with a knife mark), Thadi (beard), Kari (black), Minukku (radiant yellow). Each is labelled with its name." },
  "images/General_Awareness/Static_GK/Classical_Dance/25.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"five Kathakali veshams Pacha Kathi Thadi Kari Minukku photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/25.png. a collage of five Kathakali makeup types",
  "images/General_Awareness/Static_GK/Classical_Dance/26.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Manipuri Raas Leela dancers photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/26.png. two Manipuri dancers in the cylindrical skirt costume",
  "images/General_Awareness/Static_GK/Classical_Dance/27.png": { t: "fig", about: "Three boxes in a row. Box 1: Raas Leela, love story of Krishna and Radha. Box 2: Sankirtana, Jagoi and Cholom, with a drum. Box 3: Thang-Ta, martial art." },
  "images/General_Awareness/Static_GK/Classical_Dance/28.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pung Cholom drum dancers Manipur photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/28.png. men dancing with the pung drum",
  "images/General_Awareness/Static_GK/Classical_Dance/29.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sattriya dancers Assam photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/29.png. two Sattriya dancers in white and gold silk",
  "images/General_Awareness/Static_GK/Classical_Dance/30.png": { t: "fig", about: "A fact card with four lines: Founder Srimanta Sankaradeva, Classical status 2000, Language Brajavali, Theme Lord Krishna." },
  "images/General_Awareness/Static_GK/Classical_Dance/31.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bhaona performance Assam Sattra photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/31.png. a Bhaona play being performed at an Assam monastery",
  "images/General_Awareness/Static_GK/Classical_Dance/32.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kalakshetra Foundation Rukmini Devi school photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/32.png. the Kalakshetra school buildings",
  "images/General_Awareness/Static_GK/Classical_Dance/33.png": { t: "fig", about: "Four city groups drawn as boxes, schematic and not a map. Delhi: Sangeet Natak Akademi, National Institute of Kathak, Kalashram. Ahmedabad: Darpana Academy, Kadam School. Mumbai: Nalanda Nritya Kala Mahavidyalaya, National Institute of Performing Arts. Manipur: Nehru Manipur Dance Academy, Govindji Nrityalaya." },
  "images/General_Awareness/Static_GK/Classical_Dance/34.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sangeet Natak Akademi Rabindra Bhavan Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Classical_Dance/34.png. the building of the national academy for performing arts"
});

/* CHANGE LOG
   - Removed the claim that Alarmel Valli is also an exponent of Odissi; she is a Bharatnatyam dancer of the Pandanallur style.
   - Removed Bhupen Hazarika from the Sattriya exponents; he was a singer and composer, not a Sattriya dancer.
   - Kalaripayattu is written as a martial art, not a martial dance.
   - Spelling corrected: Ilango Adigal, Vempati Chinna Satyam, Aparna Satheesh, Vedantam Satyanarayana; V N Menon written in full as Vallathol Narayana Menon.
   - The Padma Vibhushan of Birju Maharaj (1986) and the Padma Vibhushan of Kelucharan Mohapatra (2000) are kept with the correct dancer.
*/
