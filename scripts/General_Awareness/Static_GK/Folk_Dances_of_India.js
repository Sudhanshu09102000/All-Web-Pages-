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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Folk_Dances_of_India · 29 concept pages (+ overview) · 68 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "💃", accent: "#f59e0b", pauseTimer: true,
    title: "Class Overview — Folk Dances of India",
    thumb: {
      image: "images/General_Awareness/Static_GK/Folk_Dances_of_India/thumbnail.png",
      banner: "STATIC GK FOR ALL EXAMS 2026",
      line1: "FOLK DANCES",
      line2: "OF INDIA",
      line3: "STATE-WISE TRICKS",
      badge: "FULL CHAPTER",
      ribbon: "DANCES • TRIBES • FESTIVALS • TRICKS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Folk Dances of India State-wise | Static GK Tricks for SSC CGL",
      altTitles: ["All Folk Dances of India in One Class | Easy Tricks", "Folk Dance and State Matching Trick for SSC CGL"],
      description: "Folk dances of India are a sure scoring topic in Static GK. In this class we go state by state and learn every important dance, the tribe or community that performs it, and the festival it belongs to, with simple memory tricks.\n\n📌 IN THIS CLASS\n✅ Dances of all states, from Andhra Pradesh to West Bengal\n✅ Martial art dances and their states\n✅ Practice questions in exam style\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share and subscribe for more Static GK classes.\n\n#SSCCGL #StaticGK #FolkDances",
      tags: ["folk dances of india", "folk dance trick", "static gk", "static gk for ssc cgl", "ssc cgl 2026", "indian folk dance state wise", "dances of india", "classical and folk dances", "tribal dances of india", "martial art dances", "folk dance questions", "ssc gk tricks", "general awareness", "gk for competitive exams", "culture of india", "indian culture", "bihu dance", "garba and dandiya", "kalbeliya dance", "chhau dance", "ssc chsl", "railway ntpc gk", "banking gk", "state wise dance list", "SSC CGL", "UPSC", "Banking", "Railways", "k Dances of India Sta"],
      hashtags: ["SSCCGL", "StaticGK", "FolkDances"],
      thumbText: "FOLK DANCES OF INDIA",
      pinnedComment: "📌 Which state's dances did you find hardest to remember? Write below 👇",
      communityPost: "💃 New class is live: Folk Dances of India, state by state with easy tricks. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, state-by-state class on the folk dances of India</u>. Every state has its own dances, and exams like to ask which dance belongs to which state, tribe or festival. We will learn them slowly, with easy memory tricks.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>29</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>68</b><span>Questions</span></div>
        <div class="cp-stat"><b>~126 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Andhra Pradesh</b><br>Veeranatyam, Lambadi, Dhimsa, Kolattam, Bhamakalapam and Burrakatha, with the community that performs each one.</li>
        <li><b>Arunachal Pradesh</b><br>Rikhampada, Aji Lamu, Wancho, Buiya, Pasi Kongki and the mask dances of the Monpa tribe.</li>
        <li><b>Assam</b><br>Bihu, Bagurumba, Ojapali, Bhortal, Deodhani and Jhumur, with their tribes and festivals.</li>
        <li><b>Bihar</b><br>Natwa, Jat-Jatin, Sohar Khelwana and Jhumeri, and the region and season of each.</li>
        <li><b>Chhattisgarh</b><br>Kaksar, Suwa, Karma, Panthi and Pandavani, and the people who made them famous.</li>
        <li><b>Gujarat</b><br>Garba, Dandiya Raas, Tippani, Padhar and Siddhi Dhamal.</li>
        <li><b>Goa</b><br>Mando, Ghode Modni, Fugdi, Dekhni, Dhalo and Shigmo festival dances.</li>
        <li><b>Himachal Pradesh</b><br>Nati, Cham, Dhaman, Rakshas Nritya and Cholamba.</li>
        <li><b>Haryana</b><br>Khoria, Daph, Manjira, Jhumar, Dhamaal, Phag and Loor.</li>
        <li><b>Jammu and Kashmir</b><br>Rouf, Bhand Pather, Dumhal, Kud and Hikat.</li>
        <li><b>Jharkhand</b><br>Karam, Paika, Mundari, Domkach, Jhumair and the three kinds of Chhau.</li>
        <li><b>Kerala</b><br>Ottamthullal, Kaliyattam, Koodiyattam, Kolkali, Chakyar Koothu and Puli Kali.</li>
        <li><b>Karnataka</b><br>Yakshagana, Dollu Kunitha, Kamsale, Nagamandala and Veeragase.</li>
        <li><b>Madhya Pradesh</b><br>Matki, Phulpati, Jawara, Maach, Bhagoria and Kaksar.</li>
        <li><b>Manipur</b><br>Thang-Ta, Lai Haraoba, Pung Cholom, Dhol Cholom and Jagoi.</li>
        <li><b>Meghalaya</b><br>Nongkrem, Wangala, Behdeinkhlam, Laho and Shad Suk Mynsiem.</li>
        <li><b>Mizoram</b><br>Khuallam, Chailam, Zangtalam, Cheraw and Chheihlam.</li>
        <li><b>Maharashtra</b><br>Koli, Lavani, Povadas, Lezim, Tamasha, Dhangari and Gafa.</li>
        <li><b>Nagaland</b><br>Bamboo dance, Rengma, Aaluyattu, Changai, Zeliang and Modse.</li>
        <li><b>Odisha</b><br>Gotipua, Dalkhai, Ghumura, Danda Nata, Ranappa and Chhau.</li>
        <li><b>Rajasthan</b><br>Gangaur, Kalbeliya, Ghoomar, Chari, Terah Taali and Khayal.</li>
        <li><b>Sikkim</b><br>Chu-Faat, Sikmari, Zo-Mal-Lok, Singhi Chham, Yakcham and Maruni.</li>
        <li><b>Tamil Nadu</b><br>Kolattam, Silambattam, Oyilattam, Devarattam, Kummi and Kavadi Attam.</li>
        <li><b>Telangana</b><br>Dhimsa, Lambadi, Gussadi, Mathuri and Bonalu.</li>
        <li><b>Tripura</b><br>Bijhu, Hojagiri, Hai Hak, Garia and Sangrai.</li>
        <li><b>Uttar Pradesh</b><br>Charkula, Raslila, Nautanki, Kajri, Ramlila and Dadra.</li>
        <li><b>Uttarakhand</b><br>Chanchari, Jhora, Chholiya, Tandi, Chhapeli and Thadiya.</li>
        <li><b>West Bengal</b><br>Gambhira, Purulia Chhau, Tusu, Bhadu and Ranpa.</li>
        <li><b>Martial Art Dances</b><br>Which fighting art belongs to which state: Gatka, Kalaripayattu, Silambam, Thang-Ta and more.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> in every Staff Selection Commission paper, Static General Knowledge asks one or two questions on folk dances, and they are usually of the type: which dance belongs to which state, tribe or festival. Learning the pairs once gives easy marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🎭", accent: "#f59e0b", pauseTimer: true,
    title: "Andhra Pradesh",
    html: `
      <p class="cp-lead">Andhra Pradesh has dances of brave warriors, of tribal women and of story-telling. <u>Each dance is linked with one community or festival</u>, and that link is what the exam asks.</p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/1.png" alt="Veeranatyam dance Andhra Pradesh photo" data-caption="Veeranatyam, the dance of the brave, performed by men in bold costumes." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/2.png" alt="Dhimsa dance Araku valley tribal women photo" data-caption="Dhimsa, danced by women of the Araku valley holding each other in a chain." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/3.png" alt="Butta Bommalu mask dance West Godavari photo" data-caption="Butta Bommalu dancers wear large masks that look like toy baskets." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Veeranatyam means the "dance of the brave". It is performed by the Veeramusti community, who are believed to be followers of Veerabhadra, a form of Lord Shiva.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it or what it is</th></tr></thead><tbody><tr><td>Veeranatyam</td><td>Veeramusti community, followers of Veerabhadra</td></tr><tr><td>Lambadi</td><td>Banjara tribe</td></tr><tr><td>Dhimsa</td><td>Women of the Araku valley tribe, 15 to 20 of them forming a chain</td></tr><tr><td>Bhamakalapam</td><td>Dance-drama composed by Sidhyendra Yogi</td></tr><tr><td>Butta Bommalu</td><td>Mask dance of West Godavari; the name means "basket toys"</td></tr><tr><td>Kolannalu</td><td>Stick dance</td></tr></tbody></table>
      <div class="cp-note trap">Bonalu is a festival of Goddess Mahakali, but it is celebrated mainly in Telangana, so do not mark Andhra Pradesh for it.</div>
      <div class="cp-note exam">Burrakatha is a story-telling art, Kolattam and Kolannalu are stick dances, and Dappu Nrityam is a drum dance.</div>
      <div class="cp-mnemonic">Veer Logon Ke Liye Dhimese Koyle Ki Bhaap Se Burra Banalu (Veeranatyam, Lambadi, Dhimsa, Kolattam, Bhamakalapam, Burrakatha).</div>
    `
  },
  3: {
    questext: "Veeranatyam, a folk dance of Andhra Pradesh, is performed by which community?",
    options: ["Veeramusti community", "Banjara tribe", "Kuruba community", "Kamar tribe"],
    correct: "1",
    exptext: "✅ Veeranatyam is performed by the Veeramusti community, who are believed to be followers of Veerabhadra. 📌 Veer in Veeranatyam goes with Veeramusti. ❌ The Banjara tribe is wrong because it performs the Lambadi dance."
  },
  4: {
    questext: "What does the name of the Andhra Pradesh mask dance Butta Bommalu mean?",
    options: ["Dance of guests", "Dance of the brave", "Basket toys", "Song of the celestial beings"],
    correct: "3",
    exptext: "✅ Butta Bommalu means \"basket toys\", because the masks look like baskets. 📌 Butta is a basket and Bommalu are toys. ❌ Dance of the brave is wrong because that is the meaning of Veeranatyam."
  },
  5: {
    questext: "Consider the following statements about the dances of Andhra Pradesh:\n1. Lambadi is performed by the Banjara tribe.\n2. Bhamakalapam is a stick dance performed by fishermen.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. Lambadi belongs to the Banjara tribe. 📌 Bhamakalapam is a dance-drama, not a stick dance. ❌ Statement 2 is wrong because Bhamakalapam was composed by Sidhyendra Yogi."
  },
  6: {
    type: "concept", icon: "🏔️", accent: "#ec4899", pauseTimer: true,
    title: "Arunachal Pradesh",
    html: `
      <p class="cp-lead">The dances of Arunachal Pradesh belong to hill tribes such as the Mishmi, Monpa, Adi and Nocte. <u>Many are linked with Buddhist beliefs or with festivals of the tribe.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/4.png" alt="Rikhampada dance Mishmi tribe Arunachal photo" data-caption="Rikhampada, a dance of the Mishmi tribe of Arunachal Pradesh." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/5.png" alt="Yak Chham mask dance Arunachal Pradesh photo" data-caption="The Yak Chham mask dance, also called the yak dance." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Monpa tribe performs Aji Lamu and the Lion and Peacock dance. The Sherdukpen people perform Bardo Chham, a dance of twelve zodiac signs linked with Tibetan Buddhism.</p>
      <table><thead><tr><th>Dance</th><th>Tribe or detail</th></tr></thead><tbody><tr><td>Rikhampada</td><td>Mishmi tribe</td></tr><tr><td>Aji Lamu</td><td>Monpa tribe</td></tr><tr><td>Wancho</td><td>Wancho tribe, in March or April during the Oriah festival</td></tr><tr><td>Buiya</td><td>Digaru Mishmi tribe</td></tr><tr><td>Pasi Kongki</td><td>Adi tribe, performed on Abhang songs</td></tr><tr><td>Chalo Loku</td><td>Nocte tribe, in October and November</td></tr><tr><td>Lion and Peacock</td><td>Monpa tribe</td></tr><tr><td>Popir</td><td>Garo tribe, in honour of Mopin, the goddess of prosperity and fertility</td></tr></tbody></table>
      <div class="cp-note trap">Mishmi tribe has more than one dance here (Rikhampada and Buiya), so check the dance name carefully and do not match every Mishmi dance with the same name.</div>
      <div class="cp-note exam">Yak Chham is a mask dance and is also known as the yak dance.</div>
      <div class="cp-mnemonic">Rekha Aruna Aji Wancho Baua Ke Pas Chalo Sham Ko Aur Mask Lagake Lion and Peacock Dance Dekho.</div>
    `
  },
  7: {
    questext: "Aji Lamu, a folk dance of Arunachal Pradesh, is performed by which tribe?",
    options: ["Adi", "Nocte", "Wancho", "Monpa"],
    correct: "4",
    exptext: "✅ Aji Lamu is performed by the Monpa tribe. 📌 Aji goes with Monpa, and the Lion and Peacock dance is also Monpa. ❌ Adi is wrong because the Adi tribe performs Pasi Kongki."
  },
  8: {
    questext: "Which dance of Arunachal Pradesh is performed by the Nocte tribe in October and November?",
    options: ["Chalo Loku", "Wancho", "Rikhampada", "Buiya"],
    correct: "1",
    exptext: "✅ Chalo Loku is the Nocte tribe dance. 📌 Chalo and Nocte both sound alike in the trick line. ❌ Wancho is wrong because it belongs to the Wancho tribe and is held in March or April."
  },
  9: {
    type: "concept", icon: "🌾", accent: "#84cc16", pauseTimer: true,
    title: "Assam",
    html: `
      <p class="cp-lead">Assam is the land of Bihu. Its dances come from many tribes and also from the Satriya monasteries started by Sankardev. <u>Remember the tribe or festival for each dance.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/6.png" alt="Bihu dance Assam photo" data-caption="Bihu dancers in traditional Assamese dress during the spring festival." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/7.png" alt="Ojapali dance Assam photo" data-caption="Ojapali performers in white clothes telling stories through song and dance." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/8.png" alt="Bagurumba dance Bodo tribe photo" data-caption="Bagurumba, the Bodo dance performed during the Bwisagu festival." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Bihu is both a dance and a festival. Bagurumba belongs to the Bodo tribe and is performed during the Bwisagu festival, when women wear Dokhona or Aronai dress.</p>
      <table><thead><tr><th>Dance</th><th>Tribe, place or detail</th></tr></thead><tbody><tr><td>Ali Ai Ligang</td><td>Mishing tribe performs the Gumrag dance in this festival</td></tr><tr><td>Bhortal</td><td>Developed by Narhari Burha Bhakat, performed by the Satriya community in Barpeta</td></tr><tr><td>Deodhani</td><td>In honour of Goddess Mansa, the snake goddess</td></tr><tr><td>Ankiya Naat</td><td>One-act play about Lord Krishna and the Vaishnavite faith</td></tr><tr><td>Ojapali</td><td>Semi-dramatic folk dance tradition</td></tr><tr><td>Jhumur</td><td>Kulis, the people who work in tea gardens</td></tr><tr><td>Bagurumba</td><td>Bodo tribe, Bwisagu festival</td></tr><tr><td>Baidima</td><td>Dimasa tribe</td></tr><tr><td>Bawang</td><td>Karbi Anglong tribe</td></tr></tbody></table>
      <div class="cp-note trap">Bihu is a festival as well as a dance, so a question may ask for "the festival of Assam" and still be about Bihu.</div>
      <div class="cp-note exam">Bwisagu is the festival of the Bodo tribe, and Bagurumba is its dance. The Jhumur dance belongs to tea garden workers.</div>
      <div class="cp-mnemonic">Ali Bhor Main Deo Ke Pass Gaya, Hey Bhagawan Maths Main Ank Dila Dena Iss Pali Main Jhum Ke Nachunga.</div>
    `
  },
  10: {
    questext: "Bagurumba, a folk dance of Assam, is performed by which tribe during the Bwisagu festival?",
    options: ["Mishing", "Karbi", "Bodo", "Dimasa"],
    correct: "3",
    exptext: "✅ Bagurumba is performed by the Bodo tribe during Bwisagu. 📌 Bagurumba has Bwisagu in the same line. ❌ Dimasa is wrong because that tribe performs Baidima."
  },
  11: {
    questext: "The Jhumur dance of Assam is associated with which group of people?",
    options: ["Fishermen", "Tea garden workers", "Shepherds", "Snake charmers"],
    correct: "2",
    exptext: "✅ Jhumur is performed by the Kulis, who work in tea gardens. 📌 Jhum sounds like the swing of tea pickers. ❌ Snake charmers is wrong because the snake goddess is honoured in Deodhani, a different dance."
  },
  12: {
    questext: "Consider the following statements about the dances of Assam:\n1. Bhortal dance was developed by Narhari Burha Bhakat.\n2. Deodhani is performed to honour Goddess Mansa.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. Bhortal was developed by Narhari Burha Bhakat and Deodhani honours Mansa, the snake goddess. 📌 Deo goes with Mansa. ❌ Neither is wrong because both facts are standard."
  },
  13: {
    type: "concept", icon: "🪔", accent: "#10b981", pauseTimer: true,
    title: "Bihar",
    html: `
      <p class="cp-lead">Bihar has a small but often asked set of folk dances. <u>Most are performed in the Mithila region or by one community.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/9.png" alt="Jat-Jatin dance Bihar photo" data-caption="Jat-Jatin, a dance of the Mithila region, performed by a pair of dancers." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/10.png" alt="Jhijhiya dance Mithila women photo" data-caption="Women in the Jhijhiya dance balance pots with lamps on their heads." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Dance</th><th>Who performs it or when</th></tr></thead><tbody><tr><td>Natwa</td><td>Chamar community</td></tr><tr><td>Jat-Jatin</td><td>Shows the sad love story of Jat and Jatin, in Mithila on moonlit nights in the monsoon</td></tr><tr><td>Sohar Khelwana</td><td>Performed at the birth of a child</td></tr><tr><td>Jhumeri</td><td>Mithilanchal region in the month of Karthik (October and November)</td></tr><tr><td>Bidesia</td><td>Dance about social issues</td></tr><tr><td>Jharni</td><td>Juhula community</td></tr><tr><td>Jhijhiya</td><td>Women of the Mithila region balance lamps</td></tr><tr><td>Kajari</td><td>Monsoon season</td></tr></tbody></table>
      <div class="cp-note trap">Sohar Khelwana is for the birth of a child, not for a harvest festival.</div>
      <div class="cp-note exam">Jat-Jatin is performed in the monsoon on moonlit nights, and its story is of the love of Jat and Jatin.</div>
      <div class="cp-mnemonic">Do Natwe Jat-Jatin Apna Sohar Khila Rahe Hai Jhum Ke.</div>
    `
  },
  14: {
    questext: "Which Bihar folk dance is performed at the time of child birth?",
    options: ["Natwa", "Jhumeri", "Sohar Khelwana", "Jat-Jatin"],
    correct: "3",
    exptext: "✅ Sohar Khelwana is performed when a child is born. 📌 Sohar is a song of birth. ❌ Jat-Jatin is wrong because it shows a sad love story."
  },
  15: {
    questext: "Which of the following Bihar folk dances is performed by women who balance lamps on their heads?",
    options: ["Bidesia", "Jharni", "Kajari", "Jhijhiya"],
    correct: "4",
    exptext: "✅ Jhijhiya is performed by women of the Mithila region who balance pots with lamps. 📌 Jhijhiya means lamp-balancing. ❌ Bidesia is wrong because it tells about social issues."
  },
  16: {
    type: "concept", icon: "🌳", accent: "#d946ef", pauseTimer: true,
    title: "Chhattisgarh",
    html: `
      <p class="cp-lead">Chhattisgarh has some of the best-known tribal dances. <u>They are linked with trees, harvests and tales from the Mahabharata.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/11.png" alt="Karma dance Chhattisgarh tribal photo" data-caption="The Karma dance, performed during the Karma festival around a sacred tree." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/12.png" alt="Pandavani Teejan Bai performance photo" data-caption="Pandavani singer telling stories of the Mahabharata with song and gesture." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/13.png" alt="Suwa Nacha parrot dance women photo" data-caption="Suwa Nacha, the parrot dance, performed by women." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Karma Nacha is danced around the sacred Karma tree. Pandavani is a style of folk singing that tells tales from the Mahabharata. Teejan Bai received the Padma Vibhushan in 2019 and Usha Barle received the Padma Shri in 2023.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it</th></tr></thead><tbody><tr><td>Kaksar</td><td>Abujhmaria tribe of Bastar</td></tr><tr><td>Suwa Nacha</td><td>Parrot dance of the Kamar tribe</td></tr><tr><td>Karma Nacha</td><td>During the Karma festival around the sacred Karma tree</td></tr><tr><td>Panthi Nacha</td><td>Satnami community, followers of the Satnam panth</td></tr><tr><td>Pandavani</td><td>Folk singing of tales from the Mahabharata</td></tr><tr><td>Gaur Maria</td><td>Dance of the Maria tribe</td></tr></tbody></table>
      <div class="cp-note trap">Kaksar is danced by the Abujhmaria tribe of Chhattisgarh and also by the Muria tribe in Madhya Pradesh, so look at the state in the question.</div>
      <div class="cp-note exam">Famous Pandavani singers are Teejan Bai (Padma Vibhushan in 2019) and Usha Barle (Padma Shri in 2023).</div>
      <div class="cp-mnemonic">Aksar Suwa Karma Na Karke Gendiya Marte Hai Pagalpanti Karte Hai Aur Pandavo Ke Saath Jhumur Ke Niche Saila Dance Karte Hai.</div>
    `
  },
  17: {
    questext: "Panthi Nacha of Chhattisgarh is performed by which community?",
    options: ["Satnami community", "Kamar tribe", "Abujhmaria tribe", "Maria tribe"],
    correct: "1",
    exptext: "✅ Panthi Nacha is performed by the Satnami community, the followers of the Satnam panth. 📌 Panthi means panth. ❌ Kamar is wrong because that tribe performs Suwa Nacha."
  },
  18: {
    questext: "Teejan Bai is a famous exponent of which folk art of Chhattisgarh?",
    options: ["Karma Nacha", "Pandavani", "Suwa Nacha", "Kaksar"],
    correct: "2",
    exptext: "✅ Teejan Bai is a famous Pandavani singer and received the Padma Vibhushan in 2019. 📌 Pandavani goes with Pandavas and Teejan Bai. ❌ Karma Nacha is wrong because it is a tree festival dance."
  },
  19: {
    questext: "The Suwa Nacha of Chhattisgarh is also known by which English name?",
    options: ["Peacock dance", "Tiger dance", "Parrot dance", "Bamboo dance"],
    correct: "3",
    exptext: "✅ Suwa Nacha is the parrot dance. 📌 Suwa means parrot. ❌ Tiger dance is wrong because it belongs to Odisha."
  },
  20: {
    type: "concept", icon: "🌸", accent: "#c026d3", pauseTimer: true,
    title: "Gujarat",
    html: `
      <p class="cp-lead">Gujarat is famous for the nine nights of Navratri. <u>Garba and Dandiya Raas are the dances that most people know, but the exam also asks about the lesser-known ones.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/14.png" alt="Garba dance Navratri Gujarat photo" data-caption="Garba, a graceful dance performed during Navratri." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/15.png" alt="Dandiya Raas Navratri photo" data-caption="Dandiya Raas dancers strike sticks in rhythm during Navratri." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/16.png" alt="Tippani dance Gujarat Chorwad photo" data-caption="Tippani, a work dance of the Chorwad region." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Dandiya Raas shows the fight between Goddess Durga and the demon Mahishasura. It is performed during Navratri after the evening prayer (aarti). Garba is also performed before the aarti.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it</th></tr></thead><tbody><tr><td>Gop Raas</td><td>Dance of the Gopis</td></tr><tr><td>Dandiya Raas</td><td>Fight of Durga and Mahishasura, in Navratri after the aarti</td></tr><tr><td>Garba</td><td>Graceful dance in Navratri before the aarti</td></tr><tr><td>Siddhi Dhamal</td><td>Siddhi community</td></tr><tr><td>Matukadi</td><td>Ravari and Bharwad community</td></tr><tr><td>Padhar</td><td>Padhar community</td></tr><tr><td>Tippani</td><td>Koli and Kharwa tribe of the Chorwad district</td></tr><tr><td>Hudo</td><td>Bharwad tribe, shepherd community</td></tr></tbody></table>
      <div class="cp-note trap">Garba is danced before the aarti and Dandiya Raas after the aarti. Do not swap the two.</div>
      <div class="cp-note exam">Tippani belongs to the Chorwad district of Gujarat and Hudo is danced by the Bharwad shepherds.</div>
      <div class="cp-mnemonic">Gujarat Ki Gopiyan Dandiya aur Garba Khelne Siddiyon Se Matak Ke Padhar Rahi Hai.</div>
    `
  },
  21: {
    questext: "The Dandiya Raas of Gujarat depicts the fight between which two figures?",
    options: ["Rama and Ravana", "Krishna and Kansa", "Arjuna and Karna", "Durga and Mahishasura"],
    correct: "4",
    exptext: "✅ Dandiya Raas shows the fight between Goddess Durga and the demon Mahishasura. 📌 Durga's nine nights are Navratri. ❌ Rama and Ravana is wrong because that story is shown in Ramlila."
  },
  22: {
    questext: "The Siddhi Dhamal dance of Gujarat is performed by which community?",
    options: ["Padhar", "Bharwad", "Siddhi", "Ravari"],
    correct: "3",
    exptext: "✅ Siddhi Dhamal is performed by the Siddhi community. 📌 The name already carries the answer. ❌ Padhar is wrong because that community has its own Padhar dance."
  },
  23: {
    type: "concept", icon: "🌴", accent: "#ef4444", pauseTimer: true,
    title: "Goa",
    html: `
      <p class="cp-lead">Goa's dances mix Indian, Portuguese and Western styles. <u>They are linked with festivals like Ganesh Chaturthi, Shigmo and Holi.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/17.png" alt="Ghode Modni dance Goa photo" data-caption="Ghode Modni, a Goa dance that honours the bravery of Maratha warriors." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/18.png" alt="Fugdi dance Goa women photo" data-caption="Fugdi, danced by women during Ganesh Chaturthi in Goa." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Ghode Modni is the dance of bravery and honours the Maratha warriors. Mando is a dance of love and romance.</p>
      <table><thead><tr><th>Dance</th><th>Meaning or festival</th></tr></thead><tbody><tr><td>Mando</td><td>Love and romance</td></tr><tr><td>Ghode Modni</td><td>Bravery and victory, honours Maratha warriors</td></tr><tr><td>Talgadi and Fugdi</td><td>Ganesh Chaturthi</td></tr><tr><td>Jagor</td><td>Starts at midnight and continues till early morning</td></tr><tr><td>Dekhni</td><td>Christian girls in Indian clothes, with a blend of Indian melody and Western rhythm</td></tr><tr><td>Tarangmel</td><td>Holi and Dussehra festivals</td></tr><tr><td>Dhalo</td><td>Women in two parallel rows with arms interlocked</td></tr><tr><td>Gonf</td><td>Festivals after the harvest</td></tr><tr><td>Romat</td><td>Shigmo festival in Phalgun (February and March)</td></tr><tr><td>Sao Jao</td><td>Sao Jao festival in June</td></tr></tbody></table>
      <div class="cp-note trap">Dekhni mixes Indian music with Western rhythm; students often choose Mando for this, but Mando is the love dance.</div>
      <div class="cp-note exam">Romat belongs to the Shigmo festival of Goa in the month of Phalgun.</div>
      <div class="cp-mnemonic">Mandvi Ghode Gadi Jaguar Dekhne Aur Patang Udane Goa Ja Rahi Hai Chalo Gaon Romat So Jao Jake.</div>
    `
  },
  24: {
    questext: "Which dance of Goa honours the bravery of Maratha warriors?",
    options: ["Mando", "Dekhni", "Ghode Modni", "Dhalo"],
    correct: "3",
    exptext: "✅ Ghode Modni depicts bravery and victory and honours Maratha warriors. 📌 Ghode means horse, a warrior's animal. ❌ Mando is wrong because it is a dance of love and romance."
  },
  25: {
    questext: "The Fugdi dance of Goa is mainly performed during which festival?",
    options: ["Holi", "Ganesh Chaturthi", "Dussehra", "Diwali"],
    correct: "2",
    exptext: "✅ Fugdi, with Talgadi, is performed during Ganesh Chaturthi. 📌 Gadi and Fugdi belong together. ❌ Holi is wrong because Tarangmel is performed during Holi and Dussehra."
  },
  26: {
    type: "concept", icon: "⛰️", accent: "#ec4899", pauseTimer: true,
    title: "Himachal Pradesh",
    html: `
      <p class="cp-lead">The dances of Himachal Pradesh come from the mountain valleys of Kullu, Sirmaur, Chamba and Lahaul. <u>Some are for festivals and some are performed by Buddhist monks.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/19.png" alt="Nati dance Kullu Himachal Pradesh photo" data-caption="Nati, the dance of Kullu, performed in long lines of dancers." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/20.png" alt="Rakshas Nritya Himachal Pradesh demon mask dance photo" data-caption="Rakshas Nritya is danced wearing a demon mask." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/21.png" alt="Cham dance Buddhist monks mask photo" data-caption="Cham, a mask dance of Buddhist monks to ward off evil spirits." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Nati holds the Guinness World Record for the largest number of dancers, 9,892, who took part together in Kullu district. Cham is performed by Buddhist monks to ward off evil spirits.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Nati</td><td>World record dance with 9,892 dancers in Kullu</td></tr><tr><td>Jhora or Jhali</td><td>Folk dance of Himachal Pradesh</td></tr><tr><td>Dhaman</td><td>Dussehra festival in Kullu</td></tr><tr><td>Rakshas Nritya</td><td>Performed wearing a demon mask</td></tr><tr><td>Cholamba</td><td>Oldest dance, performed after killing a tiger</td></tr><tr><td>Kayang Mala</td><td>Boys and girls interlock arms in a garland-like pattern</td></tr><tr><td>Shand or Shabu</td><td>Buddhist monasteries and Lahaul</td></tr><tr><td>Cham</td><td>Buddhist monks, to ward off evil spirits</td></tr><tr><td>Chapeli</td><td>Sirmaur and Chamba districts</td></tr><tr><td>Rasa</td><td>Sirmaur district</td></tr></tbody></table>
      <div class="cp-note trap">Cham belongs to Buddhist monks of Himachal Pradesh, but a similar mask dance named Chham is also found in Sikkim and Arunachal Pradesh. Check the state.</div>
      <div class="cp-note exam">The Nati dance holds a Guinness World Record, and this fact is repeated in exams.</div>
      <div class="cp-mnemonic">Nata Chhora Aman Him Pe Rakshasho Ka Chola Aur Mala Oidh Ke Sandh Per Baithkar Dang Lekar Chapa Chap.</div>
    `
  },
  27: {
    questext: "Which Himachal Pradesh dance holds the Guinness World Record for the most dancers dancing together?",
    options: ["Cham", "Nati", "Dhaman", "Cholamba"],
    correct: "2",
    exptext: "✅ Nati holds the record, with 9,892 dancers taking part in Kullu district. 📌 Nati and the Kullu record go together. ❌ Cham is wrong because it is a mask dance of Buddhist monks."
  },
  28: {
    questext: "Cham, a mask dance of Himachal Pradesh, is performed by whom, and for what purpose?",
    options: ["Farmers, to bless the harvest", "Buddhist monks, to ward off evil spirits", "Shepherds, to honour animals", "Fishermen, to bring a good catch"],
    correct: "2",
    exptext: "✅ Cham is performed by Buddhist monks to ward off evil spirits. 📌 Remember: masks, monks and evil spirits go together. ❌ Farmers is wrong because harvest dances belong to other regions."
  },
  29: {
    questext: "Cholamba is the oldest dance of Himachal Pradesh. It is performed after which event?",
    options: ["Killing a tiger", "A good harvest", "A wedding", "The Dussehra festival"],
    correct: "1",
    exptext: "✅ Cholamba is the oldest dance and is performed after killing a tiger. 📌 Chola in the trick line means Cholamba. ❌ Dussehra is wrong because that is when Dhaman is performed in Kullu."
  },
  30: {
    type: "concept", icon: "🌼", accent: "#06b6d4", pauseTimer: true,
    title: "Haryana",
    html: `
      <p class="cp-lead">Haryana's dances are danced in spring and in the festival of Holi. <u>Each one is linked with a season or a community.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/22.png" alt="Khoria dance Haryana photo" data-caption="Khoria, a Haryana dance, is a variety of the Jhumar dance style." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/23.png" alt="Dhamal dance Haryana Ahir men photo" data-caption="Dhamaal is danced by men of the Ahir community in moonlight." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Khoria is a variety of the Jhumar dance style. Dhamaal is performed by men of the Ahir community outside, in the moonlight, in the month of Phalgun. Its roots are traced to the Mahabharata.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Khoria</td><td>A variety of Jhumar dance style</td></tr><tr><td>Daph</td><td>Spring season, to celebrate a bountiful harvest</td></tr><tr><td>Manjira</td><td>Mewat district</td></tr><tr><td>Jhumar</td><td>Young married girls</td></tr><tr><td>Dhamaal</td><td>Men of the Ahir community in Phalgun</td></tr><tr><td>Phag</td><td>Phalgun, during Holi</td></tr><tr><td>Loor</td><td>Girls of the Bangar region, during Holi</td></tr><tr><td>Saang</td><td>Popular folk theatre</td></tr><tr><td>Gugga</td><td>Men, in memory of Saint Gugga</td></tr></tbody></table>
      <div class="cp-note trap">Jhumar is danced by married girls of Haryana, but a different Jhumair dance belongs to Jharkhand. Do not confuse the two names.</div>
      <div class="cp-note exam">Phag and Loor are both danced in Phalgun, during Holi.</div>
      <div class="cp-mnemonic">Haryana Ki Choriya Daphli aur Manjira Leke Jhumar Ke Niche Dhamaal Macha Rahe Phalgun Main.</div>
    `
  },
  31: {
    questext: "The Dhamaal dance of Haryana is performed by men of which community?",
    options: ["Bhil", "Gond", "Ahir", "Kuruba"],
    correct: "3",
    exptext: "✅ Dhamaal is performed by men of the Ahir community, in moonlight in Phalgun. 📌 Dhamaal and Ahir both belong to the Phalgun moonlit nights. ❌ Bhil is wrong because the Bhil tribe is linked with dances of Rajasthan and Madhya Pradesh."
  },
  32: {
    questext: "Which Haryana dance is performed in spring to celebrate a bountiful harvest?",
    options: ["Daph", "Khoria", "Manjira", "Loor"],
    correct: "1",
    exptext: "✅ Daph is performed in the spring season to celebrate a bountiful harvest. 📌 Daphli in the trick line gives Daph. ❌ Loor is wrong because it is performed by girls in Phalgun during Holi."
  },
  33: {
    type: "concept", icon: "🏞️", accent: "#10b981", pauseTimer: true,
    title: "Jammu and Kashmir",
    html: `
      <p class="cp-lead">The Kashmir valley has gentle dances of women and strong dances of men. <u>Many are linked with Eid, spring and the harvest.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/24.png" alt="Rouf dance Kashmir women photo" data-caption="Rouf is performed by women standing in two rows." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/25.png" alt="Bhand Pather Kashmir folk theatre photo" data-caption="Bhand Pather is a dance-drama of Kashmir." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Rouf is performed by women who stand in rows during Eid and Ramadan, and it also marks the arrival of spring. Dumhal is performed by men of the Wattal tribe.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Rouf</td><td>Women stand in rows during Eid and Ramadan, in spring</td></tr><tr><td>Bhand Pather</td><td>Dance-drama</td></tr><tr><td>Dumhal</td><td>Men of the Wattal tribe</td></tr><tr><td>Kud</td><td>At night, to honour Lok Devta</td></tr><tr><td>Hikat</td><td>Spring in the harvest season; participants join hands and spin while singing</td></tr><tr><td>Damali</td><td>Folk dance of Kashmir</td></tr></tbody></table>
      <div class="cp-note trap">Bhand Pather is a dance-drama and not a martial dance.</div>
      <div class="cp-note exam">Dumhal belongs to the Wattal tribe, Kud is danced at night to honour the local god.</div>
      <div class="cp-mnemonic">Harris Rouf Bhand Hoke Dhul Main Kud Raha Hai Manali (Hikat, Rouf, Bhand Pather, Dumhal, Kud, Damali).</div>
    `
  },
  34: {
    questext: "Dumhal, a folk dance of Jammu and Kashmir, is performed by men of which tribe?",
    options: ["Wattal", "Gujjar", "Bakarwal", "Dogra"],
    correct: "1",
    exptext: "✅ Dumhal is performed by men of the Wattal tribe. 📌 Dumhal is the men's dance of the Wattal. ❌ Gujjar is wrong because that community performs Chari in Rajasthan."
  },
  35: {
    questext: "Which folk dance of Jammu and Kashmir is a dance-drama?",
    options: ["Rouf", "Kud", "Bhand Pather", "Hikat"],
    correct: "3",
    exptext: "✅ Bhand Pather is a dance-drama. 📌 Pather means a play. ❌ Rouf is wrong because it is a women's dance performed in rows."
  },
  36: {
    type: "concept", icon: "🥁", accent: "#d946ef", pauseTimer: true,
    title: "Jharkhand",
    html: `
      <p class="cp-lead">Jharkhand's dances belong to tribes such as the Oraon, Munda and Santhal. <u>Most are linked with the farming year, with festivals or with fighting skills.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/26.png" alt="Karam dance Oraon tribe Jharkhand photo" data-caption="Karam is danced by the Oraon tribe in the Karam festival." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/27.png" alt="Seraikella Chhau dance Jharkhand mask photo" data-caption="Seraikella Chhau, a martial art dance of Jharkhand." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/28.png" alt="Mundari dance Munda tribe Jharkhand photo" data-caption="Mundari dance of the Munda community during harvest festivals." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Karam or Karma dance is performed by the Oraon tribe, who worship the Kadam tree during the autumn festival. Chhau is a martial art dance with three types: Purulia in West Bengal, Seraikella in Jharkhand and Mayurbhanj in Odisha.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it or detail</th></tr></thead><tbody><tr><td>Karam or Karma</td><td>Oraon tribe, worship of the Kadam tree in the autumn festival</td></tr><tr><td>Paika</td><td>Martial art dance of the Munda tribe or Sadar community</td></tr><tr><td>Mundari</td><td>Munda community during harvest festivals</td></tr><tr><td>Domkach</td><td>Nagpuri folk dance</td></tr><tr><td>Jhumair</td><td>Sadan community</td></tr><tr><td>Chhau</td><td>Martial art dance with three types</td></tr><tr><td>Santhali</td><td>Santhal tribe, also known as Jhika Dasain, in October</td></tr><tr><td>Hunta</td><td>Santhal tribe; a form of preparation for hunting</td></tr></tbody></table>
      <div class="cp-note trap">Chhau has three types and three states, so do not mark all of them with Jharkhand.</div>
      <div class="cp-note exam">Purulia Chhau (West Bengal), Seraikella Chhau (Jharkhand) and Mayurbhanj Chhau (Odisha).</div>
      <div class="cp-mnemonic">Karam Oraon, Paika Munda, Jhumair Sadan, Hunta Santhal.</div>
    `
  },
  37: {
    questext: "Seraikella Chhau is a martial art dance of which state?",
    options: ["Odisha", "West Bengal", "Bihar", "Jharkhand"],
    correct: "4",
    exptext: "✅ Seraikella Chhau belongs to Jharkhand. 📌 Seraikella is in Jharkhand. ❌ West Bengal is wrong because Purulia Chhau belongs there."
  },
  38: {
    questext: "The Karam dance, in which the Kadam tree is worshipped, is performed by which tribe of Jharkhand?",
    options: ["Santhal", "Oraon", "Munda", "Ho"],
    correct: "2",
    exptext: "✅ Karam is performed by the Oraon tribe, who worship the Kadam tree. 📌 Karam and Kadam both start with K. ❌ Munda is wrong because that tribe performs Paika and Mundari."
  },
  39: {
    type: "concept", icon: "🐘", accent: "#2dd4bf", pauseTimer: true,
    title: "Kerala",
    html: `
      <p class="cp-lead">Kerala has dances that are also temple theatre. <u>Many of them are linked with stories from the Ramayana and the Mahabharata.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/29.png" alt="Kathakali Ottamthullal Kerala photo" data-caption="Ottamthullal, a dance-drama introduced by Kunchan Nambiar." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/30.png" alt="Theyyam Kaliyattam Kerala photo" data-caption="Kaliyattam, also called Theyyam, depicts religious rituals of sacred groves." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/31.png" alt="Puli Kali tiger dance Onam Thrissur photo" data-caption="Puli Kali dancers painted as tigers during Onam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Ottamthullal is a dance-drama introduced by Kunchan Nambiar. Kaliyattam, also known as Theyyam, shows religious rituals of the sacred groves of the Malabar coast.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Ottamthullal</td><td>Dance-drama introduced by Kunchan Nambiar</td></tr><tr><td>Kaliyattam</td><td>Also known as Theyyam, rituals of sacred groves of Malabar coast</td></tr><tr><td>Koodiyattam</td><td>Traditional Sanskrit theatre art dance</td></tr><tr><td>Kolkali</td><td>Dancers move in a circle, striking small sticks in rhythm</td></tr><tr><td>Chakyar Koothu</td><td>A monologue where the performer narrates episodes from Hindu epics</td></tr><tr><td>Puli Kali</td><td>Performed during Onam, depicting tiger hunting</td></tr></tbody></table>
      <div class="cp-note trap">Kolkali is a circle dance with sticks, but Kolattam belongs to Andhra Pradesh and Tamil Nadu, so look at the state.</div>
      <div class="cp-note exam">Koodiyattam is a Sanskrit theatre of Kerala and is listed by the United Nations Educational, Scientific and Cultural Organization.</div>
    `
  },
  40: {
    questext: "Who introduced the Ottamthullal dance-drama of Kerala?",
    options: ["Kunchan Nambiar", "Sankardev", "Jayadeva", "Kalidasa"],
    correct: "1",
    exptext: "✅ Ottamthullal was introduced by Kunchan Nambiar. 📌 Ottam means a run, and Nambiar belongs to Kerala. ❌ Sankardev is wrong because he is linked with Assam."
  },
  41: {
    questext: "Puli Kali of Kerala, performed during Onam, depicts which animal?",
    options: ["Elephant", "Peacock", "Snake", "Tiger"],
    correct: "4",
    exptext: "✅ Puli Kali depicts tiger hunting. 📌 Puli means tiger in Malayalam. ❌ Elephant is wrong because the elephant is shown in temple festivals, not in this dance."
  },
  42: {
    questext: "Which dance of Kerala is also known as Theyyam?",
    options: ["Kaliyattam", "Koodiyattam", "Kolkali", "Chakyar Koothu"],
    correct: "1",
    exptext: "✅ Kaliyattam is also known as Theyyam. 📌 Both words end in a religious ritual. ❌ Koodiyattam is wrong because it is a Sanskrit theatre art."
  },
  43: {
    type: "concept", icon: "🎪", accent: "#ef4444", pauseTimer: true,
    title: "Karnataka",
    html: `
      <p class="cp-lead">Karnataka's dances come from the coastal region and the villages. <u>Many are performed by one community or for one god.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/32.png" alt="Yakshagana performance Karnataka photo" data-caption="Yakshagana, the song of the celestial beings, in colourful dress." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/33.png" alt="Dollu Kunitha drum dance Karnataka photo" data-caption="Dollu Kunitha, a drum dance of the Kuruba community." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Yakshagana means "song of the celestial beings". Dollu Kunitha is performed by the Kuruba community, and dollu means "drum" in Kannada.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Yakshagana</td><td>In coastal regions, in colourful dress</td></tr><tr><td>Kamsale</td><td>Devotees of God Mahadeshwara; Kamsale is a brass instrument</td></tr><tr><td>Dollu Kunitha</td><td>Drum dance of the Kuruba community</td></tr><tr><td>Bhootha Aradhane</td><td>A ritual dance of coastal regions linking human, nature and the divine</td></tr><tr><td>Nagamandala</td><td>Two priests, one acts as a male snake and the other as a female snake</td></tr><tr><td>Veeragase</td><td>Virabhadra community during Dussehra</td></tr><tr><td>Bolak and Karga</td><td>Folk dances of Karnataka</td></tr></tbody></table>
      <div class="cp-note trap">Kuruba community performs Dollu Kunitha, a drum dance, so do not link it with a stick dance.</div>
      <div class="cp-note exam">Yakshagana is a theatre dance of coastal Karnataka.</div>
      <div class="cp-mnemonic">Yash Bola Kam Kar Saale Doll Bhootha Nagamandali Veerta Khatam Karegi.</div>
    `
  },
  44: {
    questext: "Yakshagana, a folk art of Karnataka, means what?",
    options: ["Dance of guests", "Song of the celestial beings", "Dance of the brave", "Dance of gods"],
    correct: "2",
    exptext: "✅ Yakshagana means \"song of the celestial beings\". 📌 Yaksha means a celestial being and gana means song. ❌ Dance of gods is wrong because that is the meaning of Devarattam in Tamil Nadu."
  },
  45: {
    questext: "Dollu Kunitha is a drum dance of which community of Karnataka?",
    options: ["Gond", "Bhil", "Santhal", "Kuruba"],
    correct: "4",
    exptext: "✅ Dollu Kunitha is performed by the Kuruba community. 📌 Kuruba matches Kunitha. ❌ Gond is wrong because that tribe belongs to central India."
  },
  46: {
    type: "concept", icon: "🌾", accent: "#ec4899", pauseTimer: true,
    title: "Madhya Pradesh",
    html: `
      <p class="cp-lead">Madhya Pradesh has the Malwa region dances and tribal dances. <u>The Malwa dances are the ones that exams ask the most.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/34.png" alt="Matki dance Malwa Madhya Pradesh photo" data-caption="Matki dance of the Malwa region, danced with a pot on the head." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/35.png" alt="Bhagoria dance Bhil tribe Jhabua photo" data-caption="Bhagoria, a dance of the Bhil tribe in Jhabua district." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Matki is performed in the Malwa region. Aada is a variation of the Matki dance. Phulpati is performed by unmarried girls of Malwa.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it or detail</th></tr></thead><tbody><tr><td>Kaksar</td><td>Abujhmaria or Muria tribe of Madhya Pradesh and Chhattisgarh</td></tr><tr><td>Bhagoria</td><td>Bhil tribe of Jhabua district</td></tr><tr><td>Aada</td><td>A variation of Matki dance in Malwa</td></tr><tr><td>Matki</td><td>Malwa region</td></tr><tr><td>Jawara</td><td>Harvest dance</td></tr><tr><td>Phulpati</td><td>Unmarried girls of Malwa</td></tr><tr><td>Maach</td><td>Malwa region</td></tr><tr><td>Khada Nach</td><td>Folk dance of Madhya Pradesh</td></tr><tr><td>Saila</td><td>Performed during Dussehra</td></tr></tbody></table>
      <div class="cp-note trap">Matki dance belongs to Malwa in Madhya Pradesh. Do not link it with Rajasthan because of the similar clay-pot dances there.</div>
      <div class="cp-note exam">Phulpati is performed by unmarried girls in Malwa.</div>
      <div class="cp-mnemonic">Aksar Goriya Ada Dikhane Ke Liye Matki Main Jawara Aur Phulpati Rakhke Manch Pe Khada Nachti Hai Aur Tali Bajati Hai.</div>
    `
  },
  47: {
    questext: "Bhagoria, a folk dance of Madhya Pradesh, is performed by which tribe of Jhabua district?",
    options: ["Gond", "Bhil", "Kamar", "Muria"],
    correct: "2",
    exptext: "✅ Bhagoria is performed by the Bhil tribe of Jhabua district. 📌 Bhagoria and Bhil both begin with Bh. ❌ Muria is wrong because that tribe performs Kaksar."
  },
  48: {
    questext: "Phulpati, a folk dance of Madhya Pradesh, is performed by whom?",
    options: ["Unmarried girls of Malwa", "Married men", "Fishermen", "Monks"],
    correct: "1",
    exptext: "✅ Phulpati is performed by unmarried girls of Malwa. 📌 Phul means flower, like young girls. ❌ Married men is wrong because the question concerns girls only."
  },
  49: {
    type: "concept", icon: "🥋", accent: "#84cc16", pauseTimer: true,
    title: "Manipur",
    html: `
      <p class="cp-lead">Manipur is famous for the Meitei people and for Manipuri dance. <u>Its folk dances are linked with its martial art, its drum songs and its festivals.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/36.png" alt="Thang-Ta martial art Manipur photo" data-caption="Thang-Ta, the martial art dance of Manipur." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/37.png" alt="Pung Cholom drum dance Manipur photo" data-caption="Pung Cholom drummers dance while playing the drum." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Thang-Ta is a martial art dance. Pung Cholom is also known as Mridanga kirtan or Dhumal. Jagoi is also known as Manipuri Raasleela.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Thang-Ta</td><td>Martial art dance of Manipur</td></tr><tr><td>Lai Haraoba</td><td>Meitei tribe</td></tr><tr><td>Dhol Cholom</td><td>Drum dance during Holi</td></tr><tr><td>Pung Cholom</td><td>Also known as Mridanga kirtan or Dhumal</td></tr><tr><td>Jagoi</td><td>Also known as Manipuri Raasleela</td></tr><tr><td>Khamba Thoibi</td><td>Meitei tribe</td></tr><tr><td>Nupa</td><td>Folk dance of Manipur</td></tr></tbody></table>
      <div class="cp-note trap">Thang-Ta is also written as Sarit Sarak in the martial art list, and it is not Kalaripayattu, which belongs to Kerala.</div>
      <div class="cp-note exam">Lai Haraoba and Khamba Thoibi are both linked with the Meitei.</div>
    `
  },
  50: {
    questext: "Thang-Ta, a martial art dance, belongs to which state?",
    options: ["Mizoram", "Manipur", "Meghalaya", "Madhya Pradesh"],
    correct: "2",
    exptext: "✅ Thang-Ta belongs to Manipur. 📌 Thang-Ta is the sword-and-spear art of the Meitei people of Manipur. ❌ Mizoram is wrong because its martial art is Inbuan."
  },
  51: {
    questext: "Pung Cholom of Manipur is also known by which name?",
    options: ["Mridanga kirtan", "Raasleela", "Tiger dance", "Dance of guests"],
    correct: "1",
    exptext: "✅ Pung Cholom is also known as Mridanga kirtan or Dhumal. 📌 Pung is a drum and mridanga is a drum. ❌ Raasleela is wrong because that is the name of Jagoi."
  },
  52: {
    type: "concept", icon: "☔", accent: "#e11d48", pauseTimer: true,
    title: "Meghalaya",
    html: `
      <p class="cp-lead">Meghalaya is the home of three tribes, the Khasi, Jaintia and Garo. <u>Each tribe has its own dances, and one question usually asks which dance belongs to which tribe.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/38.png" alt="Wangala dance Garo festival Meghalaya photo" data-caption="Wangala dance of the Garo tribe, played with long drums." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/39.png" alt="Nongkrem dance Khasi tribe Meghalaya photo" data-caption="Nongkrem dance of the Khasi tribe in traditional silver crowns." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Wangala is performed by the Garo tribe during the Wangala festival, which is also known as the "Festival of Hundred Drums".</p>
      <table><thead><tr><th>Dance</th><th>Tribe</th></tr></thead><tbody><tr><td>Nongkrem</td><td>Khasi tribe</td></tr><tr><td>Wangala</td><td>Garo tribe, Wangala festival, also called Festival of Hundred Drums</td></tr><tr><td>Behdeinkhlam</td><td>Jaintia tribe</td></tr><tr><td>Laho</td><td>Jaintia tribe</td></tr><tr><td>Shad Suk Mynsiem</td><td>Khasi tribe</td></tr></tbody></table>
      <div class="cp-note trap">Khasi tribe has two dances here (Nongkrem and Shad Suk Mynsiem) and Jaintia tribe also has two (Behdeinkhlam and Laho).</div>
      <div class="cp-note exam">Wangala is called the Festival of Hundred Drums.</div>
    `
  },
  53: {
    questext: "Wangala dance of Meghalaya is performed by which tribe?",
    options: ["Khasi", "Jaintia", "Garo", "Meitei"],
    correct: "3",
    exptext: "✅ Wangala is performed by the Garo tribe. 📌 Wangala is the Festival of Hundred Drums. ❌ Jaintia is wrong because that tribe performs Behdeinkhlam and Laho."
  },
  54: {
    questext: "Which of the following dances is performed by the Khasi tribe of Meghalaya?",
    options: ["Behdeinkhlam", "Laho", "Wangala", "Shad Suk Mynsiem"],
    correct: "4",
    exptext: "✅ Shad Suk Mynsiem is a dance of the Khasi tribe. 📌 Khasi has two: Nongkrem and Shad Suk Mynsiem. ❌ Laho is wrong because it belongs to the Jaintia tribe."
  },
  55: {
    type: "concept", icon: "🎋", accent: "#0ea5e9", pauseTimer: true,
    title: "Mizoram",
    html: `
      <p class="cp-lead">Mizoram's dances are simple and joyful, and many use bamboo. <u>They are danced at festivals and when guests arrive.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/40.png" alt="Cheraw bamboo dance Mizoram photo" data-caption="Cheraw, the bamboo dance of Mizoram." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/41.png" alt="Khuallam dance Mizoram photo" data-caption="Khuallam, the dance of guests in Mizoram." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Khuallam is also known as the "Dance of Guests". Chailam is performed during the Chapchar Kut festival. Cheraw is also known as the bamboo dance.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Khuallam</td><td>Dance of guests</td></tr><tr><td>Chailam</td><td>Chapchar Kut festival</td></tr><tr><td>Zangtalam</td><td>Paite tribe</td></tr><tr><td>Cheraw</td><td>Also known as the bamboo dance</td></tr><tr><td>Chheihlam</td><td>Folk dance of Mizoram</td></tr></tbody></table>
      <div class="cp-note trap">The Cheraw bamboo dance is Mizoram, but bamboo dances of Nagaland and Tripura also exist, so read the state.</div>
      <div class="cp-note exam">Chapchar Kut is the festival of Mizoram, linked with Chailam.</div>
    `
  },
  56: {
    questext: "Which Mizoram dance is also known as the \"Dance of Guests\"?",
    options: ["Cheraw", "Zangtalam", "Chailam", "Khuallam"],
    correct: "4",
    exptext: "✅ Khuallam is known as the Dance of Guests. 📌 Khu and guests both start with a welcome. ❌ Cheraw is wrong because it is the bamboo dance."
  },
  57: {
    questext: "Chailam is performed during which festival of Mizoram?",
    options: ["Hornbill", "Chapchar Kut", "Bwisagu", "Wangala"],
    correct: "2",
    exptext: "✅ Chailam is performed during the Chapchar Kut festival. 📌 Chailam and Chapchar both begin with Ch. ❌ Hornbill is wrong because it belongs to Nagaland."
  },
  58: {
    type: "concept", icon: "🌊", accent: "#fb7185", pauseTimer: true,
    title: "Maharashtra",
    html: `
      <p class="cp-lead">Maharashtra's dances are lively and often linked with the Maratha history. <u>Lavani is the most famous and is asked again and again.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/42.png" alt="Lavani dance Maharashtra photo" data-caption="Lavani is danced to the beat of the dholki drum." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/43.png" alt="Koli dance Maharashtra fishermen photo" data-caption="Koli, the dance of the fisherman community." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/44.png" alt="Dhangari Gaja dance Sholapur photo" data-caption="Dhangari dance of shepherds from Sholapur." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Lavani is a combination of traditional song and dance performed to the beats of the Dholki. Povadas describes events in the life of Chhatrapati Shivaji. Baithakichi Lavani is performed for a private audience.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Koli</td><td>Fisherman community</td></tr><tr><td>Povadas</td><td>Events in the life of Chhatrapati Shivaji</td></tr><tr><td>Lavani</td><td>Song and dance to the Dholki</td></tr><tr><td>Lezim</td><td>Acrobatic dance with exercise moves</td></tr><tr><td>Tamasha</td><td>Derived from Sanskrit drama "Prahsana" and "Bhana"</td></tr><tr><td>Gafa</td><td>Gond tribe in Vidarbha</td></tr><tr><td>Dhangari</td><td>Shepherds, cowherds and blanket weavers of Sholapur</td></tr><tr><td>Mouni and Natak</td><td>Folk dances of Maharashtra</td></tr></tbody></table>
      <div class="cp-note trap">Lavani is performed to the beats of the Dholki, not to a flute or any other drum.</div>
      <div class="cp-note exam">Sulochana Chavan is known as Lavani Samradhni, the Lavani Queen.</div>
      <div class="cp-mnemonic">Eh Kohli Vadapav Lana, Lazy Kahin Ki Tamasha Kar Rahi Hai, Dafa Hoja Varna Mouni Jo Dhangka Natak Karti Hai Uske Paas Chala Jaunga.</div>
    `
  },
  59: {
    questext: "Lavani, a folk dance of Maharashtra, is performed to the beats of which instrument?",
    options: ["Dholki", "Tabla", "Sitar", "Flute"],
    correct: "1",
    exptext: "✅ Lavani is performed to the beats of the Dholki. 📌 Lavani and Dholki go together. ❌ Tabla is wrong because it is used in classical music."
  },
  60: {
    questext: "Which Maharashtra dance describes events in the life of Chhatrapati Shivaji?",
    options: ["Lezim", "Povadas", "Koli", "Tamasha"],
    correct: "2",
    exptext: "✅ Povadas describes events from the life of Chhatrapati Shivaji. 📌 Povada is a ballad about heroes. ❌ Koli is wrong because it is the fishermen's dance."
  },
  61: {
    questext: "Consider the following statements:\n1. Sulochana Chavan is known as the Lavani Queen.\n2. Gafa dance is performed by the Gond tribe in Vidarbha.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. Sulochana Chavan is called Lavani Samradhni and Gafa is a Gond dance. 📌 Gafa starts with G like Gond. ❌ Neither is wrong because both facts are standard."
  },
  62: {
    type: "concept", icon: "🦅", accent: "#f59e0b", pauseTimer: true,
    title: "Nagaland",
    html: `
      <p class="cp-lead">Nagaland has sixteen major tribes and a rich dance tradition. <u>Warrior dances and the Hornbill festival are important for the exam.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/45.png" alt="Hornbill Festival Nagaland dance photo" data-caption="Warrior dance at the Hornbill Festival in Nagaland." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/46.png" alt="Bamboo dance Nagaland photo" data-caption="Bamboo dance, a popular dance of the Northeast." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Rengma is a warrior dance performed during the Hornbill Festival, which is held from 1 to 10 December.</p>
      <table><thead><tr><th>Dance</th><th>Tribe or detail</th></tr></thead><tbody><tr><td>Bamboo</td><td>Kuki tribe</td></tr><tr><td>Rengma</td><td>Warrior dance, during the Hornbill Festival from 1 to 10 December</td></tr><tr><td>Aaluyattu</td><td>Konyak tribe</td></tr><tr><td>Butterfly</td><td>Zeliang tribe</td></tr><tr><td>Changai</td><td>Changai tribe</td></tr><tr><td>Zeilang</td><td>Zeliang tribe</td></tr><tr><td>Modse</td><td>Ao tribe</td></tr></tbody></table>
      <div class="cp-note trap">Hornbill Festival is held from 1 to 10 December and is not linked with Mizoram or Assam.</div>
      <div class="cp-note exam">Aaluyattu is performed by the Konyak tribe and Modse by the Ao tribe.</div>
      <div class="cp-mnemonic">Nagaland Ke Log Bamboo Main Naag, Aloo, Butterfly Gai Dalke Kha Rahe.</div>
    `
  },
  63: {
    questext: "Aaluyattu, a dance of Nagaland, is performed by which tribe?",
    options: ["Ao", "Zeliang", "Konyak", "Kuki"],
    correct: "3",
    exptext: "✅ Aaluyattu is performed by the Konyak tribe. 📌 Aloo in the trick line gives Aaluyattu. ❌ Ao is wrong because that tribe performs Modse."
  },
  64: {
    questext: "The Rengma warrior dance of Nagaland is performed during which festival?",
    options: ["Chapchar Kut", "Hornbill", "Wangala", "Bwisagu"],
    correct: "2",
    exptext: "✅ Rengma is performed during the Hornbill Festival, from 1 to 10 December. 📌 Warrior and hornbill bird go together. ❌ Chapchar Kut is wrong because it belongs to Mizoram."
  },
  65: {
    type: "concept", icon: "🔱", accent: "#14b8a6", pauseTimer: true,
    title: "Odisha",
    html: `
      <p class="cp-lead">Odisha is the land of Lord Jagannath. <u>Its dances are linked with temples, tribes and districts such as Sambalpur, Kalahandi and Ganjam.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/47.png" alt="Gotipua dance Odisha photo" data-caption="Gotipua dancers, young boys dressed as women, in Odisha." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/48.png" alt="Dalkhai dance Sambalpur Odisha photo" data-caption="Dalkhai, danced in the Sambalpur region." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/49.png" alt="Mayurbhanj Chhau dance Odisha photo" data-caption="Mayurbhanj Chhau, the Odisha form of Chhau." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Gotipua is performed by young boys dressed as women to praise Lord Jagannath and Lord Krishna. Ghumura is the tiger dance of Kalahandi district.</p>
      <table><thead><tr><th>Dance</th><th>District or detail</th></tr></thead><tbody><tr><td>Gotipua</td><td>Young boys dressed as women, to praise Jagannath and Krishna</td></tr><tr><td>Dalkhai</td><td>Sambalpur region</td></tr><tr><td>Danda Nata</td><td>Kalahandi district</td></tr><tr><td>Ghumura</td><td>Tiger dance of Kalahandi district</td></tr><tr><td>Bagha Nacha</td><td>Tiger dance of Ganjam district</td></tr><tr><td>Ranappa</td><td>Ganjam district, dedicated to Lord Krishna</td></tr><tr><td>Chhau</td><td>Mayurbhanj Chhau</td></tr><tr><td>Chaiti Ghoda</td><td>Folk dance of Odisha</td></tr></tbody></table>
      <div class="cp-note trap">Gotipua is performed by boys dressed as women, not by women.</div>
      <div class="cp-note exam">Odisha has two tiger dances, Ghumura of Kalahandi and Bagha Nacha of Ganjam.</div>
      <div class="cp-mnemonic">Pua Khaya Dalkhai Danda Leke Ghum Raha Bhaga Nacha.</div>
    `
  },
  66: {
    questext: "Which Odisha dance is performed by young boys dressed as women?",
    options: ["Dalkhai", "Gotipua", "Ghumura", "Ranappa"],
    correct: "2",
    exptext: "✅ Gotipua is performed by young boys dressed as women, to praise Lord Jagannath and Lord Krishna. 📌 Goti means a boy. ❌ Dalkhai is wrong because it belongs to Sambalpur."
  },
  67: {
    questext: "Dalkhai, a folk dance of Odisha, is performed in which region?",
    options: ["Ganjam", "Kalahandi", "Sambalpur", "Mayurbhanj"],
    correct: "3",
    exptext: "✅ Dalkhai is performed in the Sambalpur region. 📌 Dalkhai and Sambalpur sound alike. ❌ Ganjam is wrong because Ranappa and Bagha Nacha belong there."
  },
  68: {
    questext: "Which Odisha dance is known as the Tiger dance of Kalahandi?",
    options: ["Ghumura", "Danda Nata", "Chaiti Ghoda", "Dalkhai"],
    correct: "1",
    exptext: "✅ Ghumura is the tiger dance of Kalahandi district. 📌 Ghum in the trick line gives Ghumura. ❌ Danda Nata is wrong because it is a separate dance of the same district."
  },
  69: {
    type: "concept", icon: "🏜️", accent: "#84cc16", pauseTimer: true,
    title: "Rajasthan",
    html: `
      <p class="cp-lead">Rajasthan's dances come from its deserts and its communities. <u>Kalbeliya and Ghoomar are the two names that appear most often.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/50.png" alt="Kalbeliya dance Rajasthan photo" data-caption="Kalbeliya, the dance of the snake charmers of Rajasthan." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/51.png" alt="Ghoomar dance Rajasthan photo" data-caption="Ghoomar, danced by women in long flowing skirts." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/52.png" alt="Terah Taali dance Rajasthan photo" data-caption="Terah Taali dancers play small cymbals tied to their body." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Kalbeliya, also called the Sapera dance, is performed by the Kalbeliya tribe, who are known as snake charmers. Gulabo Sapera is a well-known Kalbeliya dancer.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it</th></tr></thead><tbody><tr><td>Gangaur</td><td>Worship of Mata Gauri, the wife of Lord Shiva</td></tr><tr><td>Kalbeliya</td><td>Kalbeliya tribe, the snake charmers</td></tr><tr><td>Ghoomar</td><td>Bhil tribe</td></tr><tr><td>Chari</td><td>Women of the Gujjar community</td></tr><tr><td>Terah Taali</td><td>Kamar tribe</td></tr><tr><td>Khayal</td><td>Bhawai tribe</td></tr><tr><td>Suisini</td><td>Folk dance of Rajasthan</td></tr></tbody></table>
      <div class="cp-note trap">Kalbeliya is performed by snake charmers, and Gulabo Sapera is its well-known dancer.</div>
      <div class="cp-note exam">Kalbeliya is also called Sapera dance.</div>
      <div class="cp-mnemonic">Raja Ganga Kal Ghoom Rahe The Chaar Thali Leke Susaini Ke Saath Lekin Khayalon Main.</div>
    `
  },
  70: {
    questext: "Gulabo Sapera is a well-known dancer of which Rajasthan dance?",
    options: ["Ghoomar", "Chari", "Terah Taali", "Kalbeliya"],
    correct: "4",
    exptext: "✅ Gulabo Sapera is a well-known Kalbeliya dancer. 📌 Sapera means snake charmer. ❌ Ghoomar is wrong because it is danced by the Bhil tribe."
  },
  71: {
    questext: "Terah Taali of Rajasthan is performed by which tribe?",
    options: ["Kamar", "Bhil", "Gujjar", "Bhawai"],
    correct: "1",
    exptext: "✅ Terah Taali is performed by the Kamar tribe. 📌 Taali goes with Kamar in the trick line. ❌ Gujjar is wrong because that community performs Chari."
  },
  72: {
    questext: "Gangaur is performed in Rajasthan to worship which goddess?",
    options: ["Mata Gauri", "Mansa", "Mahakali", "Durga"],
    correct: "1",
    exptext: "✅ Gangaur is performed to worship Mata Gauri, the wife of Lord Shiva. 📌 Gangaur contains Gauri. ❌ Mansa is wrong because Deodhani honours Mansa in Assam."
  },
  73: {
    type: "concept", icon: "🏔️", accent: "#10b981", pauseTimer: true,
    title: "Sikkim",
    html: `
      <p class="cp-lead">Sikkim's dances belong to the Lepcha, Bhutia and Nepali communities. <u>Many honour the mountain, the yak or a festival.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/53.png" alt="Chu Faat dance Lepcha Sikkim photo" data-caption="Chu-Faat, a Lepcha dance in honour of Mount Kanchenjunga." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/54.png" alt="Singhi Chham snow lion dance Sikkim photo" data-caption="Singhi Chham, the snow lion dance of Sikkim." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Chu-Faat is performed by the Lepcha tribe during the Pang Lhabsol festival to honour God Kanchenjunga. Singhi Chham, the Kanchendzonga dance, is performed by the Bhutia tribe during the same festival.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it or detail</th></tr></thead><tbody><tr><td>Chu-Faat</td><td>Lepcha tribe, Pang Lhabsol festival, honours Kanchenjunga</td></tr><tr><td>Sikmari</td><td>Lepcha tribe, to celebrate the beauty of nature</td></tr><tr><td>Zo-Mal-Lok</td><td>Yak dance of the Lepcha tribe</td></tr><tr><td>Singhi Chham</td><td>Kanchendzonga dance of the Bhutia tribe</td></tr><tr><td>Yakcham</td><td>In honour of the yak during the Losar festival</td></tr><tr><td>Maruni</td><td>Nepali folk dance of the Magar community</td></tr><tr><td>Kagyed and Ghantu</td><td>Folk dances of Sikkim</td></tr></tbody></table>
      <div class="cp-note trap">Singhi Chham is the Bhutia dance and Chu-Faat is the Lepcha dance, but both are performed during the Pang Lhabsol festival.</div>
      <div class="cp-note exam">The Yak dance of Sikkim is Zo-Mal-Lok, and Yakcham is danced for the yak during Losar.</div>
      <div class="cp-mnemonic">Chandni Sikkim Ki Zameen Pe Singh Ke Saath Ghante Bhar Se Yatra Kar Rahi Hai.</div>
    `
  },
  74: {
    questext: "Chu-Faat, a dance of Sikkim, is performed by which tribe?",
    options: ["Bhutia", "Magar", "Lepcha", "Limbu"],
    correct: "3",
    exptext: "✅ Chu-Faat is performed by the Lepcha tribe during Pang Lhabsol. 📌 Chu-Faat and Lepcha both honour Kanchenjunga. ❌ Bhutia is wrong because that tribe performs Singhi Chham."
  },
  75: {
    questext: "Singhi Chham, also called the Kanchendzonga dance, is performed by which tribe of Sikkim?",
    options: ["Lepcha", "Bhutia", "Magar", "Gurung"],
    correct: "2",
    exptext: "✅ Singhi Chham is performed by the Bhutia tribe during Pang Lhabsol. 📌 Singhi is a snow lion, a symbol of the Bhutia. ❌ Lepcha is wrong because that tribe performs Chu-Faat and Sikmari."
  },
  76: {
    type: "concept", icon: "🎶", accent: "#d946ef", pauseTimer: true,
    title: "Tamil Nadu",
    html: `
      <p class="cp-lead">Tamil Nadu has dances of sticks, swords and gods. <u>Some of them are performed in one district or one festival only.</u></p>
      <div class="cp-figrow n3"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/55.png" alt="Kolattam dance Tamil Nadu photo" data-caption="Kolattam, a stick dance of Tamil Nadu." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/56.png" alt="Silambattam stick fighting Tamil Nadu photo" data-caption="Silambattam, the martial art of Tamil Nadu." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/57.png" alt="Kavadi Attam Murugan Tamil Nadu photo" data-caption="Kavadi Attam, danced to worship Lord Murugan." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Kolattam is a stick dance where women use sticks to create rhythmic beats. Silambattam is a martial art dance. Oyilattam is performed in the Madurai region.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Kolattam</td><td>Stick dance, women use sticks to create rhythm</td></tr><tr><td>Silambattam</td><td>Martial art dance</td></tr><tr><td>Oyilattam</td><td>Madurai region</td></tr><tr><td>Devarattam</td><td>Dance of gods</td></tr><tr><td>Kudirai Attam or Poikkal Kuthirai Attam</td><td>Dancers wear a dummy horse structure</td></tr><tr><td>Kummi</td><td>Women during the Pongal festival</td></tr><tr><td>Kavadi Attam</td><td>Burden dance to worship Lord Murugan, devotees carry decorated kavadis on the head</td></tr></tbody></table>
      <div class="cp-note trap">Kavadi Attam is a worship of Lord Murugan and not of Lord Vishnu.</div>
      <div class="cp-note exam">Devarattam is the dance of the gods, and Kummi is performed during Pongal.</div>
    `
  },
  77: {
    questext: "Which Tamil Nadu dance is performed by women during the Pongal festival?",
    options: ["Oyilattam", "Silambattam", "Devarattam", "Kummi"],
    correct: "4",
    exptext: "✅ Kummi is performed by women during the Pongal harvest festival. 📌 Pongal and Kummi both are harvest songs. ❌ Oyilattam is wrong because it is performed in Madurai."
  },
  78: {
    questext: "Kavadi Attam in Tamil Nadu is performed to worship which god?",
    options: ["Murugan", "Vishnu", "Shiva", "Ganesha"],
    correct: "1",
    exptext: "✅ Kavadi Attam is danced to worship Lord Murugan, with decorated kavadis carried on the head. 📌 Kavadi means burden. ❌ Shiva is wrong because the question asks about the son, Murugan."
  },
  79: {
    questext: "Which Tamil Nadu dance is also known as the \"Dance of Gods\"?",
    options: ["Kummi", "Devarattam", "Kolattam", "Oyilattam"],
    correct: "2",
    exptext: "✅ Devarattam means the dance of gods. 📌 Deva means god. ❌ Oyilattam is wrong because it is performed in the Madurai region."
  },
  80: {
    type: "concept", icon: "🌺", accent: "#c026d3", pauseTimer: true,
    title: "Telangana",
    html: `
      <p class="cp-lead">Telangana's dances belong to its tribes and its festivals. <u>Bonalu is the biggest festival and Gussadi is the best-known tribal dance.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/58.png" alt="Gussadi dance Raj Gond Telangana photo" data-caption="Gussadi, the Raj Gond dance in Dandari festival." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/59.png" alt="Lambadi dance Banjara women Telangana photo" data-caption="Lambadi, danced by women of the Banjara tribe." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Gussadi is performed by the Raj Gond tribe during the Dandari festival (Dussehra or Diwali). Bonalu is performed during the Bonalu festival to honour Goddess Mahakali.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it</th></tr></thead><tbody><tr><td>Dhimsa</td><td>Women of the Porja tribe in Telangana and Andhra Pradesh</td></tr><tr><td>Lambadi</td><td>Lambadi tribe</td></tr><tr><td>Gussadi</td><td>Raj Gond tribe, Dandari festival</td></tr><tr><td>Mathuri</td><td>Adilabad district</td></tr><tr><td>Bonalu</td><td>Bonalu festival, to honour Goddess Mahakali</td></tr></tbody></table>
      <div class="cp-note trap">Bonalu belongs to Telangana, though it was listed along with Andhra Pradesh in some lists.</div>
      <div class="cp-note exam">Gussadi is performed by the Raj Gond tribe during the Dandari festival.</div>
      <div class="cp-mnemonic">Dhime Se Gadi Gusa Lun Madhuri.</div>
    `
  },
  81: {
    questext: "Gussadi dance of Telangana is performed by which tribe?",
    options: ["Banjara", "Porja", "Kamar", "Raj Gond"],
    correct: "4",
    exptext: "✅ Gussadi is performed by the Raj Gond tribe during the Dandari festival. 📌 Gusa goes with Gond. ❌ Porja is wrong because that tribe performs Dhimsa."
  },
  82: {
    questext: "Bonalu is performed to honour which goddess?",
    options: ["Mahakali", "Mansa", "Durga", "Lakshmi"],
    correct: "1",
    exptext: "✅ Bonalu honours Goddess Mahakali. 📌 Bonalu and Mahakali both belong to Telangana. ❌ Lakshmi is wrong because Hai Hak in Tripura honours Lakshmi."
  },
  83: {
    type: "concept", icon: "🎋", accent: "#ef4444", pauseTimer: true,
    title: "Tripura",
    html: `
      <p class="cp-lead">Tripura has dances of the Chakma, Reang, Halam and Mog communities. <u>Each one is linked with a harvest or a festival.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/60.png" alt="Hojagiri dance Reang Tripura photo" data-caption="Hojagiri, danced by the Reang community of Tripura." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/61.png" alt="Bizu dance Chakma Tripura photo" data-caption="Bizu dance of the Chakma community." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Hojagiri is performed by the Reang or Bru community. Hai Hak is performed by the Halam community to honour Goddess Lakshmi after the harvest.</p>
      <table><thead><tr><th>Dance</th><th>Who performs it or detail</th></tr></thead><tbody><tr><td>Bijhu</td><td>Chakma tribe</td></tr><tr><td>Hojagiri</td><td>Reang (Bru) community</td></tr><tr><td>Hai Hak</td><td>Halam community, to honour Goddess Lakshmi after the harvest</td></tr><tr><td>Garia</td><td>Garia festival, in spring</td></tr><tr><td>Lebang</td><td>Harvest dance where bamboo clappers catch insects</td></tr><tr><td>Sangrai</td><td>Mog tribe, in the Sangrai festival in the month of Chaitra</td></tr></tbody></table>
      <div class="cp-note trap">Hai Hak is linked with Goddess Lakshmi, while Bonalu honours Mahakali.</div>
      <div class="cp-note exam">Sangrai is performed by the Mog tribe in Chaitra, according to the Bengali calendar year.</div>
      <div class="cp-mnemonic">Biju Dadagiri Mata Pe Haq Hai Sang Ghar Le Jaunga.</div>
    `
  },
  84: {
    questext: "Hojagiri, a folk dance of Tripura, is performed by which community?",
    options: ["Chakma", "Reang", "Halam", "Mog"],
    correct: "2",
    exptext: "✅ Hojagiri is performed by the Reang or Bru community. 📌 Hojagiri has the sound of Reang. ❌ Chakma is wrong because that tribe performs Bijhu."
  },
  85: {
    questext: "Hai Hak is performed by the Halam community to honour which goddess?",
    options: ["Mahakali", "Gauri", "Lakshmi", "Mansa"],
    correct: "3",
    exptext: "✅ Hai Hak honours Goddess Lakshmi after the harvest. 📌 Hai Hak and Halam both begin with H. ❌ Mansa is wrong because that goddess is honoured in Deodhani of Assam."
  },
  86: {
    type: "concept", icon: "🎬", accent: "#ec4899", pauseTimer: true,
    title: "Uttar Pradesh",
    html: `
      <p class="cp-lead">Uttar Pradesh dances come from the Braj region of Lord Krishna and the Bhojpuri region. <u>Many are folk theatre as well as dance.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/62.png" alt="Raslila dance Vrindavan photo" data-caption="Raslila shows scenes from the life of Lord Krishna." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/63.png" alt="Charkula dance Braj Uttar Pradesh photo" data-caption="Charkula, a dance of the Braj region." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Raslila shows scenes from the life of Lord Krishna. Ramlila is a dramatic folk dance that re-enacts the life of Lord Rama. Kajri is performed in the rainy season.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Charkula</td><td>Braj region of Uttar Pradesh</td></tr><tr><td>Raslila</td><td>Scenes from the life of Lord Krishna</td></tr><tr><td>Nautanki</td><td>Folk theatre of music, dance, dialogue and narration</td></tr><tr><td>Kajri</td><td>Rainy season, Bhojpuri region of Uttar Pradesh and Bihar</td></tr><tr><td>Ramlila</td><td>Re-enacts the life of Lord Rama</td></tr><tr><td>Dadra</td><td>Semi-classical romantic dance, from Mirzapur district, by men and women</td></tr></tbody></table>
      <div class="cp-note trap">Raslila is linked with Lord Krishna, and Ramlila with Lord Rama. One letter changes the answer.</div>
      <div class="cp-note exam">Dadra started in Mirzapur district, and Kajri is a rainy-season dance.</div>
    `
  },
  87: {
    questext: "Raslila of Uttar Pradesh depicts scenes from the life of which god?",
    options: ["Lord Rama", "Lord Krishna", "Lord Shiva", "Lord Hanuman"],
    correct: "2",
    exptext: "✅ Raslila depicts scenes from the life of Lord Krishna. 📌 Ras means the love dance of Krishna. ❌ Lord Rama is wrong because Ramlila is about Rama."
  },
  88: {
    questext: "The Dadra dance originated in which district of Uttar Pradesh?",
    options: ["Mathura", "Agra", "Mirzapur", "Lucknow"],
    correct: "3",
    exptext: "✅ Dadra originated in Mirzapur district. 📌 Dadra and Mirzapur both have D and M sounds. ❌ Mathura is wrong because Charkula and Raslila belong to the Braj region."
  },
  89: {
    questext: "Kajri is performed in which season?",
    options: ["Spring", "Winter", "Summer", "Rainy season"],
    correct: "4",
    exptext: "✅ Kajri is performed during the rainy season in the Bhojpuri region of Uttar Pradesh and Bihar. 📌 Kajal means dark clouds. ❌ Spring is wrong because Daph and Hikat are spring dances."
  },
  90: {
    type: "concept", icon: "🪵", accent: "#06b6d4", pauseTimer: true,
    title: "Uttarakhand",
    html: `
      <p class="cp-lead">Uttarakhand dances belong to the Kumaon and Garhwal regions. <u>Look at the region first and the name second.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/64.png" alt="Chholiya sword dance Kumaon photo" data-caption="Chholiya, a sword dance of the Kumaoni people." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/65.png" alt="Chhapeli dance Kumaon photo" data-caption="Chhapeli, a dance of Kumaon." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Chholiya is a sword dance that shows the martial traditions of the Kumaoni people. Thadiya is performed in Garhwal, where dancers form semi-circle arcs by holding each other's shoulders.</p>
      <table><thead><tr><th>Dance</th><th>Region or detail</th></tr></thead><tbody><tr><td>Chanchari</td><td>Kumaon and Garhwal</td></tr><tr><td>Jhora</td><td>Kumaon region</td></tr><tr><td>Chholiya</td><td>Sword dance showing martial traditions of the Kumaoni people</td></tr><tr><td>Tandi</td><td>Men in half circles</td></tr><tr><td>Chhapeli</td><td>Kumaon region</td></tr><tr><td>Thadiya</td><td>Garhwal region</td></tr></tbody></table>
      <div class="cp-note trap">Chholiya is a sword dance of Kumaon and not of Garhwal.</div>
      <div class="cp-note exam">Thadiya belongs to Garhwal and Chhapeli to Kumaon.</div>
      <div class="cp-mnemonic">Ashish Chanchlani Chora Hai Jhola Leke Dandi Rakh Chapa Chap Kar Raha Hai.</div>
    `
  },
  91: {
    questext: "Chholiya, a sword dance of Uttarakhand, belongs to which region?",
    options: ["Garhwal", "Kumaon", "Jaunsar", "Tehri"],
    correct: "2",
    exptext: "✅ Chholiya is a sword dance of the Kumaoni people. 📌 Chholiya starts with Ch and so does Kumaoni. ❌ Garhwal is wrong because Thadiya belongs there."
  },
  92: {
    questext: "Thadiya, a folk dance of Uttarakhand, is performed in which region?",
    options: ["Kumaon", "Jaunsar", "Garhwal", "Terai"],
    correct: "3",
    exptext: "✅ Thadiya is performed in the Garhwal region. 📌 Thadiya and Garhwal both have a hard sound. ❌ Kumaon is wrong because Chhapeli belongs there."
  },
  93: {
    type: "concept", icon: "🦁", accent: "#10b981", pauseTimer: true,
    title: "West Bengal",
    html: `
      <p class="cp-lead">West Bengal has dances of the villages and martial art dances. <u>Purulia Chhau is the best-known.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/66.png" alt="Purulia Chhau dance West Bengal photo" data-caption="Purulia Chhau, a martial art dance of West Bengal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/67.png" alt="Gambhira dance Malda West Bengal photo" data-caption="Gambhira, a mask dance of West Bengal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Chhau has three types, and Purulia Chhau belongs to West Bengal.</p>
      <table><thead><tr><th>Dance</th><th>Detail</th></tr></thead><tbody><tr><td>Gambhira</td><td>Folk dance of West Bengal</td></tr><tr><td>Purulia Chhau</td><td>Martial art dance of West Bengal</td></tr><tr><td>Tusu</td><td>Folk dance of West Bengal</td></tr><tr><td>Bhadu</td><td>Folk dance of West Bengal</td></tr><tr><td>Ranpa</td><td>Folk dance of West Bengal</td></tr></tbody></table>
      <div class="cp-note trap">Purulia Chhau is of West Bengal, Seraikella Chhau is of Jharkhand and Mayurbhanj Chhau is of Odisha.</div>
      <div class="cp-note exam">Purulia is in West Bengal, so Purulia Chhau belongs there.</div>
    `
  },
  94: {
    questext: "Purulia Chhau is a martial art dance of which state?",
    options: ["West Bengal", "Jharkhand", "Odisha", "Bihar"],
    correct: "1",
    exptext: "✅ Purulia Chhau belongs to West Bengal. 📌 Purulia is a district of West Bengal. ❌ Jharkhand is wrong because Seraikella Chhau belongs there."
  },
  95: {
    type: "concept", icon: "🛡️", accent: "#0ea5e9", pauseTimer: true,
    title: "Martial Art Dances",
    html: `
      <p class="cp-lead">Many Indian states have a fighting art that is also a dance. <u>The exam asks you to match the art with its state.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/68.png" alt="Kalaripayattu Kerala martial art photo" data-caption="Kalaripayattu, the martial art of Kerala." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Folk_Dances_of_India/69.png" alt="Gatka Punjab martial art photo" data-caption="Gatka, the Sikh martial art of Punjab." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Martial art dance</th><th>State</th></tr></thead><tbody><tr><td>Lathi</td><td>Punjab and West Bengal</td></tr><tr><td>Gatka</td><td>Punjab</td></tr><tr><td>Silambam</td><td>Tamil Nadu</td></tr><tr><td>Sarit Sarak or Thang-Ta</td><td>Manipur</td></tr><tr><td>Kalaripayattu</td><td>Kerala</td></tr><tr><td>Thoda</td><td>Himachal Pradesh</td></tr><tr><td>Inbuan</td><td>Mizoram</td></tr><tr><td>Mardani Khel</td><td>Maharashtra</td></tr><tr><td>Pari Khanda</td><td>Bihar</td></tr><tr><td>Mallakhamba</td><td>Madhya Pradesh</td></tr><tr><td>Mushti Yudha</td><td>Varanasi</td></tr></tbody></table>
      <div class="cp-note trap">Kalaripayattu belongs to Kerala, and Silambam to Tamil Nadu. Do not swap the two.</div>
      <div class="cp-note exam">Mallakhamba is of Madhya Pradesh and Mardani Khel is of Maharashtra.</div>
    `
  },
  96: {
    questext: "Which martial art is linked with Kerala?",
    options: ["Gatka", "Silambam", "Thoda", "Kalaripayattu"],
    correct: "4",
    exptext: "✅ Kalaripayattu belongs to Kerala. 📌 Kalari is a training ground in Malayalam. ❌ Silambam is wrong because it belongs to Tamil Nadu."
  },
  97: {
    questext: "Inbuan, a martial art, belongs to which state?",
    options: ["Mizoram", "Manipur", "Nagaland", "Assam"],
    correct: "1",
    exptext: "✅ Inbuan belongs to Mizoram. 📌 Inbuan and Mizoram sound alike. ❌ Manipur is wrong because Thang-Ta belongs there."
  },
  98: {
    questext: "Mardani Khel is a martial art of which state?",
    options: ["Bihar", "Himachal Pradesh", "Maharashtra", "Madhya Pradesh"],
    correct: "3",
    exptext: "✅ Mardani Khel belongs to Maharashtra. 📌 Mardani Khel and Maharashtra both begin with M. ❌ Madhya Pradesh is wrong because Mallakhamba belongs there."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/thumbnail.png": { t: "thumb", accent: "#f59e0b", objects: "colourful traditional folk dancers in silhouette, a decorated drum and a subtle map of India outline" },
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Veeranatyam dance Andhra Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/1.png. a group of men performing the Veeranatyam dance",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dhimsa dance Araku valley tribal women photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/2.png. tribal women in a chain at Araku valley",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Butta Bommalu mask dance West Godavari photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/3.png. dancers wearing large basket-like masks",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rikhampada dance Mishmi tribe Arunachal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/4.png. Mishmi dancers in traditional dress",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Yak Chham mask dance Arunachal Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/5.png. masked yak dance by monks",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bihu dance Assam photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/6.png. young men and women dancing Bihu",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ojapali dance Assam photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/7.png. Ojapali performers in white",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bagurumba dance Bodo tribe photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/8.png. Bodo women dancing",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jat-Jatin dance Bihar photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/9.png. folk dancers performing Jat-Jatin",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jhijhiya dance Mithila women photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/10.png. women balancing lantern pots on their heads",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Karma dance Chhattisgarh tribal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/11.png. tribal men and women in a Karma circle",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandavani Teejan Bai performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/12.png. a woman singer performing Pandavani",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Suwa Nacha parrot dance women photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/13.png. women dancing around a parrot in a basket",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Garba dance Navratri Gujarat photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/14.png. women dancing Garba in a circle",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dandiya Raas Navratri photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/15.png. dancers with sticks",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tippani dance Gujarat Chorwad photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/16.png. women with long sticks",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ghode Modni dance Goa photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/17.png. dancers with horse costumes",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Fugdi dance Goa women photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/18.png. women in a circle in Goa",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nati dance Kullu Himachal Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/19.png. dancers in a long Nati line in Kullu",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rakshas Nritya Himachal Pradesh demon mask dance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/20.png. dancer wearing a demon mask",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Cham dance Buddhist monks mask photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/21.png. monks in colourful masks",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/22.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Khoria dance Haryana photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/22.png. women in Khoria costume",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/23.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dhamal dance Haryana Ahir men photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/23.png. men dancing outdoors",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/24.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rouf dance Kashmir women photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/24.png. women in two rows dancing Rouf",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/25.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bhand Pather Kashmir folk theatre photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/25.png. actors performing Bhand Pather",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/26.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Karam dance Oraon tribe Jharkhand photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/26.png. Oraon dancers in Karam festival",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/27.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Seraikella Chhau dance Jharkhand mask photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/27.png. Chhau dancer with mask",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/28.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mundari dance Munda tribe Jharkhand photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/28.png. Munda dancers in a line",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/29.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kathakali Ottamthullal Kerala photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/29.png. Ottamthullal performer in colourful costume",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/30.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Theyyam Kaliyattam Kerala photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/30.png. Theyyam performer in large headdress",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/31.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Puli Kali tiger dance Onam Thrissur photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/31.png. painted tiger dancers",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/32.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Yakshagana performance Karnataka photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/32.png. Yakshagana artists in heavy costume",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/33.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dollu Kunitha drum dance Karnataka photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/33.png. men dancing with large drums",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/34.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Matki dance Malwa Madhya Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/34.png. woman dancing with pot",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/35.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bhagoria dance Bhil tribe Jhabua photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/35.png. Bhil dancers in a festival",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/36.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Thang-Ta martial art Manipur photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/36.png. men performing Thang-Ta with sword and spear",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/37.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pung Cholom drum dance Manipur photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/37.png. drummers leaping with drums",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/38.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Wangala dance Garo festival Meghalaya photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/38.png. Garo dancers with drums",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/39.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nongkrem dance Khasi tribe Meghalaya photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/39.png. Khasi dancers in silver crowns",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/40.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Cheraw bamboo dance Mizoram photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/40.png. dancers stepping between bamboo poles",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/41.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Khuallam dance Mizoram photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/41.png. Mizo dancers in traditional dress",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/42.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Lavani dance Maharashtra photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/42.png. Lavani dancer in a nine yard saree",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/43.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Koli dance Maharashtra fishermen photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/43.png. fishermen dancers",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/44.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dhangari Gaja dance Sholapur photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/44.png. shepherds dancing",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/45.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Hornbill Festival Nagaland dance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/45.png. warrior dancers at Hornbill",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/46.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bamboo dance Nagaland photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/46.png. dancers with bamboo poles",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/47.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gotipua dance Odisha photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/47.png. boys dressed as girls dancing Gotipua",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/48.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dalkhai dance Sambalpur Odisha photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/48.png. women dancing Dalkhai",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/49.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mayurbhanj Chhau dance Odisha photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/49.png. Chhau dancer in Odisha",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/50.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kalbeliya dance Rajasthan photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/50.png. Kalbeliya dancers in black costumes",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/51.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ghoomar dance Rajasthan photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/51.png. women whirling in Ghoomar",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/52.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Terah Taali dance Rajasthan photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/52.png. woman seated with cymbals",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/53.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Chu Faat dance Lepcha Sikkim photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/53.png. Lepcha dancers in traditional dress",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/54.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Singhi Chham snow lion dance Sikkim photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/54.png. snow lion dance",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/55.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kolattam dance Tamil Nadu photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/55.png. women with sticks in Kolattam",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/56.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Silambattam stick fighting Tamil Nadu photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/56.png. stick fighters",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/57.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kavadi Attam Murugan Tamil Nadu photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/57.png. devotees carrying kavadi",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/58.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gussadi dance Raj Gond Telangana photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/58.png. Gussadi dancers with headgear",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/59.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Lambadi dance Banjara women Telangana photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/59.png. Banjara women in colourful dress",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/60.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Hojagiri dance Reang Tripura photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/60.png. girls balancing pots in Hojagiri",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/61.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bizu dance Chakma Tripura photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/61.png. Chakma dancers in festival",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/62.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Raslila dance Vrindavan photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/62.png. Raslila artists as Radha and Krishna",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/63.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Charkula dance Braj Uttar Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/63.png. women with lamps balanced on a wheel",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/64.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Chholiya sword dance Kumaon photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/64.png. men in sword dance",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/65.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Chhapeli dance Kumaon photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/65.png. couples in Chhapeli",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/66.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Purulia Chhau dance West Bengal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/66.png. masked Chhau dancers",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/67.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gambhira dance Malda West Bengal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/67.png. masked Gambhira dancers",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/68.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kalaripayattu Kerala martial art photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/68.png. fighters with swords",
  "images/General_Awareness/Static_GK/Folk_Dances_of_India/69.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gatka Punjab martial art photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Folk_Dances_of_India/69.png. Nihang with swords"
});

/* CHANGE LOG
   - Bonalu is kept only under Telangana, where the festival belongs.
   - Sangrai dance is kept only under Tripura; the repeated entry under West Bengal was removed.
   - Repeated names (Gambhira) listed once under West Bengal.
   - Bhaga Nacha (tiger dance) written in its standard spelling, Bagha Nacha.
   - Dhimsa is placed under Andhra Pradesh and Telangana tribes (Porja and Araku valley tribes).
   - Saila dance is described by its harvest and Dussehra season only; tribe details that vary between regions were left out.
*/