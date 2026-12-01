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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Gharanas · 29 concept pages (+ overview) · 53 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🎤", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Gharanas of Indian Music",
    thumb: {
      image: "images/General_Awareness/Static_GK/Gharanas/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "GHARANAS",
      line2: "FOUNDER + SINGER",
      line3: "ALL PAIRS + MCQ",
      badge: "FULL CLASS",
      ribbon: "KHAYAL • DHRUPAD • KATHAK • MCQ",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Gharanas of Indian Music Complete Chapter | Static GK for SSC CGL",
      altTitles: ["Gharana Founder and Singer Pairs Trick for SSC CGL", "Hindustani and Carnatic Music Basics in One Class"],
      description: "Gharanas are a favourite Static GK topic. In this class we learn Hindustani and Carnatic music, the vocal forms, and every major gharana with its founder and famous singers, in simple words.\n\n📌 IN THIS CLASS\n✅ Hindustani and Carnatic music basics\n✅ Dhrupad, Khayal and Tarana\n✅ Every major gharana and its singers\n✅ Practice questions with explanations\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #Gharanas #StaticGK",
      tags: ["gharanas of indian music", "gharana founder and singer", "ssc cgl static gk", "hindustani music", "carnatic music", "khayal dhrupad tarana", "kathak gharanas", "static gk music", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "concept class", "one shot", "static GK", "Static_GK Gharanas exam tricks", "Gharanas Static_GK Gharanas ex", "as Static_GK Gharanas exam pre", "Static_GK Gharanas exam prepar", "Gharanas S"],
      hashtags: ["SSCCGL", "Gharanas", "StaticGK"],
      thumbText: "GHARANAS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🎤 New class is live: Gharanas of Indian Music with every founder and singer. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Full Chapter Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on Indian classical music and its gharanas</u>. A gharana is a school of music, and every gharana is linked with a founder, a place and famous singers.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>29</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>53</b><span>Questions</span></div>
        <div class="cp-stat"><b>~111 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Indian Classical Music</b><br>The two traditions, Hindustani and Carnatic, and the languages and styles of each.</li>
        <li><b>Raga, Taal, Sruti and the Seven Swaras</b><br>The basic building blocks of music that both traditions share.</li>
        <li><b>Important Personalities</b><br>The great teachers and singers of Hindustani and Carnatic music.</li>
        <li><b>Vocal Forms</b><br>Dhrupad, Khayal, Tarana, the lighter forms and the major styles of Carnatic music.</li>
        <li><b>Major Gharanas</b><br>Gwalior, Kirana, Maihar, Indore, Jaipur-Atrauli, Patiala, Punjab, Mewati, Benaras, Rampur Sahaswan, Bhendi Bazar, Agra, Delhi, Darbhanga, Dumrao and Dagar.</li>
        <li><b>Gharanas of Kathak Dance</b><br>The four schools of Kathak: Lucknow, Benaras, Jaipur and Raigarh.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short explanation in plain words.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Staff Selection Commission papers regularly ask which singer belongs to which gharana, and who founded it. Learning the pairs once saves many marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🎵", accent: "#d2402c", pauseTimer: true,
    title: "Indian Classical Music",
    html: `
      <p class="cp-lead">Indian classical music has <u>two great traditions</u>: Hindustani music of North India and Carnatic music of South India.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/1.png" alt="Simple map-like schematic, not a map: left box North India labelled Hindustani, right box " data-caption="The two traditions of Indian classical music and the languages sung in each." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/2.png" alt="Hindustani classical vocal concert tanpura photo" data-caption="A Hindustani classical singer performing with a tanpura behind." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Tradition</th><th>Region</th><th>Languages sung</th></tr></thead><tbody><tr><td>Hindustani</td><td>North India</td><td>Hindi, Braj, Awadhi, Rajasthani, Marathi</td></tr><tr><td>Carnatic</td><td>South India</td><td>Sanskrit, Kannada, Telugu, Malayalam, Tamil</td></tr></tbody></table>
      <div class="cp-note trap">Carnatic music is sung in the four Southern languages and Sanskrit. Hindi is not a Carnatic language.</div>
    `
  },
  3: {
    questext: "Hindustani music is mainly associated with",
    options: ["South India", "East India only", "Western ghats only", "North India"],
    correct: "4",
    exptext: "✅ Hindustani music belongs to North India. 📌 Hindustani, Hindi belt. ❌ South India has Carnatic music."
  },
  4: {
    questext: "Which of the following languages is used in Carnatic music?",
    options: ["Awadhi", "Kannada", "Braj", "Rajasthani"],
    correct: "2",
    exptext: "✅ Carnatic music uses Sanskrit, Kannada, Telugu, Malayalam and Tamil. 📌 Southern languages. ❌ Awadhi, Braj and Rajasthani belong to Hindustani music."
  },
  5: {
    type: "concept", icon: "🧩", accent: "#d2622c", pauseTimer: true,
    title: "Common Elements in Both Traditions",
    html: `
      <p class="cp-lead">Both traditions rest on three ideas: <b>raga</b>, <b>taal</b> and <b>sruti</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/3.png" alt="Three rounded boxes: Raga melodic framework, Taal rhythm cycle, Sruti smallest pitch step," data-caption="The three shared building blocks of Hindustani and Carnatic music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/4.png" alt="Tabla taal rhythm cycle performance photo" data-caption="A tabla player keeping the rhythm cycle called taal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Element</th><th>Meaning</th></tr></thead><tbody><tr><td>Raga</td><td>A melodic framework, each linked with a special emotion or time of the day; example: Miyan ki Todi is sung in the late morning</td></tr><tr><td>Taal</td><td>A rhythmic framework based on cyclic time units</td></tr><tr><td>Sruti</td><td>The smallest measurable difference between musical pitches</td></tr></tbody></table>
      <div class="cp-note trap">Raga is about melody and taal is about rhythm. Do not swap them.</div>
    `
  },
  6: {
    questext: "A melodic framework linked with an emotion or a time of the day is called",
    options: ["Taal", "Sruti", "Gharana", "Raga"],
    correct: "4",
    exptext: "✅ A raga is a melodic framework. 📌 Raga means colour of emotion. ❌ Taal is the rhythm cycle."
  },
  7: {
    questext: "The smallest measurable difference between musical pitches is called",
    options: ["Taal", "Raga", "Sruti", "Swara"],
    correct: "3",
    exptext: "✅ Sruti is the smallest pitch difference. 📌 Sruti is tiny. ❌ A swara is a full note."
  },
  8: {
    type: "concept", icon: "🎹", accent: "#d2852c", pauseTimer: true,
    title: "7 Basic Swaras in Indian Music (Sargam)",
    html: `
      <p class="cp-lead">Indian music has seven basic notes, called <u>swaras</u>, and together they are called sargam.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/5.png" alt="Seven stepped boxes in a row labelled Sa Shadjam, Re Rishabham, Ga Gandharam, Ma Madhyamam" data-caption="The seven swaras of Indian music with their full names." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/6.png" alt="Harmonium keys sargam practice photo" data-caption="A harmonium used for practising the seven notes of sargam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Short</th><th>Full name</th></tr></thead><tbody><tr><td>Sa</td><td>Shadjam</td></tr><tr><td>Re</td><td>Rishabham</td></tr><tr><td>Ga</td><td>Gandharam</td></tr><tr><td>Ma</td><td>Madhyamam</td></tr><tr><td>Pa</td><td>Panchamam</td></tr><tr><td>Da</td><td>Dhaivatham</td></tr><tr><td>Ni</td><td>Nishadham</td></tr></tbody></table>
      <p class="cp-lead">The raga Bhoop of Hindustani music corresponds to the raga Mohanam of Carnatic music.</p>
      <div class="cp-note exam">Bhoop (Hindustani) equals Mohanam (Carnatic).</div>
    `
  },
  9: {
    questext: "What is the full name of the swara Pa?",
    options: ["Madhyamam", "Panchamam", "Dhaivatham", "Gandharam"],
    correct: "2",
    exptext: "✅ Pa stands for Panchamam. 📌 Pa and Pancha, both mean five. ❌ Ma stands for Madhyamam."
  },
  10: {
    questext: "Which raga of Hindustani music corresponds to Mohanam of Carnatic music?",
    options: ["Bhoop", "Yaman", "Bhairav", "Darbari"],
    correct: "1",
    exptext: "✅ Bhoop is the Hindustani form of Mohanam. 📌 Bhoop equals Mohanam. ❌ Yaman and Bhairav are different ragas."
  },
  11: {
    type: "concept", icon: "🧑‍🏫", accent: "#d2a72c", pauseTimer: true,
    title: "Important Personalities in Hindustani Music",
    html: `
      <p class="cp-lead">Two great reformers shaped modern Hindustani music: <u>Vishnu Narayan Bhatkhande</u> and <u>Vishnu Digambar Paluskar</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/7.png" alt="Vishnu Narayan Bhatkhande portrait photo" data-caption="Vishnu Narayan Bhatkhande, who put ragas into a clear system." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/8.png" alt="Vishnu Digambar Paluskar portrait photo" data-caption="Vishnu Digambar Paluskar, who founded a famous music school." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Person</th><th>Contribution</th></tr></thead><tbody><tr><td>Vishnu Narayan Bhatkhande</td><td>Grouped ragas into 10 basic musical scales called thaats</td></tr><tr><td>Vishnu Digambar Paluskar</td><td>Founded the Gandharva Mahavidyalaya in Lahore in 1901</td></tr></tbody></table>
      <div class="cp-note trap">Both names begin with Vishnu. Bhatkhande made the thaat system, and Paluskar founded the school.</div>
    `
  },
  12: {
    questext: "Who categorised ragas into 10 basic thaats?",
    options: ["Vishnu Digambar Paluskar", "Tansen", "Purandar Das", "Vishnu Narayan Bhatkhande"],
    correct: "4",
    exptext: "✅ Bhatkhande grouped ragas into ten thaats. 📌 Bhatkhande, ten thaats. ❌ Paluskar founded a school, not the thaat system."
  },
  13: {
    questext: "Gandharva Mahavidyalaya was founded in 1901 in",
    options: ["Delhi", "Mumbai", "Lahore", "Gwalior"],
    correct: "3",
    exptext: "✅ Vishnu Digambar Paluskar founded it in Lahore. 📌 Paluskar, Lahore. ❌ Mumbai got a branch later."
  },
  14: {
    type: "concept", icon: "🎶", accent: "#d2c92c", pauseTimer: true,
    title: "Important Personalities in Carnatic Music",
    html: `
      <p class="cp-lead">Carnatic music remembers <u>Purandar Das, M. S. Subbulakshmi and the Trinity</u> of Tyagaraja, Muthuswami Dikshitar and Syama Sastri.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/9.png" alt="M S Subbulakshmi concert portrait photo" data-caption="M. S. Subbulakshmi, the Queen of Carnatic Music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/10.png" alt="Tyagaraja Muthuswami Dikshitar Syama Sastri trinity picture" data-caption="The Trinity of Carnatic music: Tyagaraja, Muthuswami Dikshitar and Syama Sastri." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Person</th><th>Title or fact</th></tr></thead><tbody><tr><td>Purandar Das</td><td>Father of Carnatic Music</td></tr><tr><td>M. S. Subbulakshmi</td><td>Queen of Carnatic Music; first musician to receive the Bharat Ratna, in 1998</td></tr><tr><td>Trinity (18th century)</td><td>Tyagaraja, Muthuswami Dikshitar, Syama Sastri</td></tr><tr><td>Number of basic talams</td><td>7</td></tr></tbody></table>
      <div class="cp-note trap">M. S. Subbulakshmi got the Bharat Ratna in 1998, before Ravi Shankar in 1999.</div>
    `
  },
  15: {
    questext: "Who is known as the Father of Carnatic Music?",
    options: ["Tyagaraja", "Purandar Das", "Tansen", "Amir Khusrau"],
    correct: "2",
    exptext: "✅ Purandar Das is the Father of Carnatic Music. 📌 Purandar is the pioneer. ❌ Tyagaraja is one of the Trinity."
  },
  16: {
    questext: "Who was the first musician to receive the Bharat Ratna?",
    options: ["M. S. Subbulakshmi", "Ravi Shankar", "Bismillah Khan", "Bhimsen Joshi"],
    correct: "1",
    exptext: "✅ M. S. Subbulakshmi received it in 1998. 📌 Queen first. ❌ Ravi Shankar followed in 1999."
  },
  17: {
    questext: "Consider the following statements about Carnatic music:\n1. Tyagaraja, Muthuswami Dikshitar and Syama Sastri are the Three Jewels of Carnatic music.\n2. Purandar Das is called the Queen of Carnatic Music.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The Queen of Carnatic Music is M. S. Subbulakshmi. 📌 Das is the Father, Subbulakshmi is the Queen. ❌ Statement 2 mixes up the two titles."
  },
  18: {
    type: "concept", icon: "🔱", accent: "#b8d22c", pauseTimer: true,
    title: "Dhrupad",
    html: `
      <p class="cp-lead">Dhrupad is the <u>oldest and most serious vocal form</u> of Hindustani music, sung with a tanpura and a pakhawaj.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/11.png" alt="Dagar brothers Dhrupad singing photo" data-caption="Dhrupad singers performing with a tanpura and a pakhawaj." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/12.png" alt="Raja Man Singh Tomar Gwalior fort photo" data-caption="Gwalior Fort, where Raja Man Singh Tomar encouraged Dhrupad." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Instruments</td><td>Tanpura and Pakhawaj</td></tr><tr><td>Linked with</td><td>Miyan Tansen, one of its greatest singers</td></tr><tr><td>Carried forward by</td><td>Dagar family and the Darbhanga Gharana</td></tr></tbody></table>
      <div class="cp-note trap">Dhrupad uses the pakhawaj, not the tabla.</div>
    `
  },
  19: {
    questext: "Which drum accompanies Dhrupad singing?",
    options: ["Tabla", "Dholak", "Nagara", "Pakhawaj"],
    correct: "4",
    exptext: "✅ Dhrupad is sung with the tanpura and the pakhawaj. 📌 Dhrupad pairs with the deep pakhawaj. ❌ The tabla goes with Khayal."
  },
  20: {
    questext: "Dhrupad was carried forward by the",
    options: ["Kirana Gharana", "Patiala Gharana", "Dagar family and Darbhanga Gharana", "Agra Gharana only"],
    correct: "3",
    exptext: "✅ The Dagar family and the Darbhanga Gharana preserved Dhrupad. 📌 Dagar equals Dhrupad. ❌ Kirana is a Khayal gharana."
  },
  21: {
    type: "concept", icon: "🌸", accent: "#96d22c", pauseTimer: true,
    title: "Khayal",
    html: `
      <p class="cp-lead">Khayal is a <u>more lyrical, expressive form</u> that grew out of Dhrupad. It gives more freedom for expression and romantic themes.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/13.png" alt="Amir Khusrau portrait painting photo" data-caption="Amir Khusrau, who is believed to have first composed Khayal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/14.png" alt="Khayal vocal recital Hindustani tabla harmonium photo" data-caption="A Khayal recital with a harmonium and a tabla." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Evolved from</td><td>Dhrupad</td></tr><tr><td>Known for</td><td>Freedom of expression and romantic themes</td></tr><tr><td>First composed by</td><td>Amir Khusrau</td></tr></tbody></table>
      <div class="cp-note trap">Dhrupad is serious and old. Khayal is the later, freer form.</div>
    `
  },
  22: {
    questext: "Which vocal form evolved from Dhrupad?",
    options: ["Thumri", "Khayal", "Ghazal", "Tappa"],
    correct: "2",
    exptext: "✅ Khayal grew out of Dhrupad. 📌 Khayal is the child of Dhrupad. ❌ Thumri is a lighter form."
  },
  23: {
    questext: "Who is credited with composing the first Khayal?",
    options: ["Amir Khusrau", "Tansen", "Bhatkhande", "Purandar Das"],
    correct: "1",
    exptext: "✅ Khayal is traditionally credited to Amir Khusrau. 📌 Khusrau means Khayal. ❌ Tansen is linked with Dhrupad."
  },
  24: {
    type: "concept", icon: "🎼", accent: "#74d22c", pauseTimer: true,
    title: "Tarana",
    html: `
      <p class="cp-lead">Tarana is performed towards the <u>end of a concert</u> to convey the mood of elation. Its Carnatic form is the Tillana.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/15.png" alt="Two-box comparison: Hindustani Tarana and Carnatic Tillana, both marked end of concert, mo" data-caption="The Hindustani Tarana and the Carnatic Tillana compared." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/16.png" alt="Classical vocal concert finale photo" data-caption="A vocalist ending a classical concert with a lively piece." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Time in a concert</td><td>The end</td></tr><tr><td>Mood</td><td>Elation</td></tr><tr><td>Carnatic form</td><td>Tillana</td></tr></tbody></table>
    `
  },
  25: {
    questext: "Tillana of Carnatic music is based on which Hindustani form?",
    options: ["Dhrupad", "Thumri", "Bhajan", "Tarana"],
    correct: "4",
    exptext: "✅ Tillana is similar to Tarana. 📌 Tillana equals Tarana. ❌ Dhrupad is a serious form."
  },
  26: {
    type: "concept", icon: "💃", accent: "#51d22c", pauseTimer: true,
    title: "Lighter Vocal Forms of Hindustani Music",
    html: `
      <p class="cp-lead">Besides the three major forms, there are <u>lighter, semi-classical forms</u> such as Thumri, Ghazal, Bhajan, Kajri, Tappa, Tripal and Chaiti. Dhamar is also considered a classical form associated with Dhrupad.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/17.png" alt="Begum Akhtar Ghazal singer portrait photo" data-caption="Begum Akhtar, famous for Thumri and Ghazal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/18.png" alt="Thumri Kajri folk festival singer photo" data-caption="A singer performing a semi-classical song in a festival setting." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Form</th><th>Kind</th></tr></thead><tbody><tr><td>Thumri, Ghazal, Bhajan</td><td>Semi-classical</td></tr><tr><td>Kajri, Chaiti, Tappa, Tripal</td><td>Semi-classical</td></tr><tr><td>Dhamar</td><td>Classical, linked with Dhrupad</td></tr></tbody></table>
    `
  },
  27: {
    questext: "Which of the following is a semi-classical form of Hindustani music?",
    options: ["Dhrupad", "Khayal", "Thumri", "Tarana"],
    correct: "3",
    exptext: "✅ Thumri is a semi-classical form. 📌 Light forms: Thumri, Ghazal, Bhajan. ❌ Dhrupad, Khayal and Tarana are the major forms."
  },
  28: {
    type: "concept", icon: "🪔", accent: "#2fd22c", pauseTimer: true,
    title: "Major Styles of Carnatic Music",
    html: `
      <p class="cp-lead">Carnatic music has <u>seven major styles</u>: Gitam, Svarajati, Kirtanam, Tillana, Kriti, Suladi and Padam.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/19.png" alt="Seven stepped boxes: Gitam, Svarajati, Kirtanam, Tillana, Kriti, Suladi, Padam, each with " data-caption="The seven major styles of Carnatic music in a row." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/20.png" alt="Carnatic vocal concert violin mridangam photo" data-caption="A Carnatic vocal concert with a violin and a mridangam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Style</th><th>Meaning</th></tr></thead><tbody><tr><td>Gitam</td><td>Simple melodic extension of the raga with a uniform tempo; an introductory piece</td></tr><tr><td>Svarajati</td><td>Mix of devotional and heroic elements; learnt after Gitam</td></tr><tr><td>Kirtanam</td><td>Devotional songs</td></tr><tr><td>Tillana</td><td>Short, crisp compositions, similar to Tarana</td></tr><tr><td>Kriti</td><td>Highly evolved musical composition, developed from Kirtana</td></tr><tr><td>Suladi</td><td>An extension of raga-based compositions</td></tr><tr><td>Padam</td><td>A love poem set to tempo</td></tr></tbody></table>
      <div class="cp-note trap">Gitam is learnt first, then Svarajati.</div>
    `
  },
  29: {
    questext: "Which Carnatic style is a simple introductory piece with a uniform tempo?",
    options: ["Kriti", "Gitam", "Padam", "Tillana"],
    correct: "2",
    exptext: "✅ Gitam is the simple introductory piece. 📌 Gitam, the Gateway. ❌ Kriti is highly evolved."
  },
  30: {
    questext: "Padam in Carnatic music is",
    options: ["A love poem", "A devotional song", "A short crisp piece", "A rhythm cycle"],
    correct: "1",
    exptext: "✅ Padam is a love poem. 📌 Padam, passion. ❌ Kirtanam is devotional."
  },
  31: {
    type: "concept", icon: "🏯", accent: "#2cd24b", pauseTimer: true,
    title: "Gwalior Gharana",
    html: `
      <p class="cp-lead">A <u>gharana</u> is a school of music handed down in a family or line of teachers. The Gwalior Gharana is the <u>oldest and most influential Khyal Gharana</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/21.png" alt="Gwalior Fort Madhya Pradesh photo" data-caption="Gwalior Fort in Madhya Pradesh, the home of the Gwalior Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/22.png" alt="Miyan Tansen tomb Gwalior photo" data-caption="The tomb of Miyan Tansen in Gwalior." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Oldest and most influential Khyal Gharana</td></tr><tr><td>Emerged</td><td>During the reign of Mughal Emperor Akbar (16th century)</td></tr><tr><td>Famous singer</td><td>Ramtanu Pandey, known as Miyan Tansen, the title Miyan given by Akbar</td></tr><tr><td>Founders</td><td>Hassu Khan, Haddu Khan, Nathoo Khan, Nathan Pir Baksh</td></tr><tr><td>Exponents</td><td>Raja Bhaiya Poonchwale, Krishnarao Shankar Pandit, Omkarnath Thakur, Vishnu Digambar Paluskar, Bade Mohammad Khan</td></tr><tr><td>Contemporary</td><td>Sarod artist Sharad Sathe</td></tr><tr><td>Tansen's start</td><td>Court of Raja Ramchandra Singh of Rewa</td></tr><tr><td>Guru of Tansen</td><td>Saint Haridas, who started the Dagar Gharana</td></tr></tbody></table>
      <div class="cp-note trap">Gwalior is the oldest Khyal gharana. Tansen sang at the court of Akbar, but began in Rewa.</div>
    `
  },
  32: {
    questext: "Which is the oldest Khyal Gharana?",
    options: ["Agra", "Kirana", "Patiala", "Gwalior"],
    correct: "4",
    exptext: "✅ The Gwalior Gharana is the oldest and most influential. 📌 Gwalior first. ❌ Kirana and Agra came later."
  },
  33: {
    questext: "Tansen initially served in the court of",
    options: ["Akbar", "Shah Jahan", "Raja Ramchandra Singh of Rewa", "Man Singh Tomar"],
    correct: "3",
    exptext: "✅ Tansen began at the court of Raja Ramchandra Singh of Rewa before joining Akbar. 📌 Rewa, then Akbar. ❌ Akbar came later."
  },
  34: {
    questext: "Which Mughal emperor gave Ramtanu Pandey the title Miyan?",
    options: ["Babur", "Akbar", "Jahangir", "Aurangzeb"],
    correct: "2",
    exptext: "✅ Akbar gave the title Miyan. 📌 Akbar and Miyan. ❌ Others are later rulers."
  },
  35: {
    type: "concept", icon: "🎤", accent: "#2cd26e", pauseTimer: true,
    title: "Kirana Gharana",
    html: `
      <p class="cp-lead">The Kirana Gharana of <u>Uttar Pradesh</u> is known for its perfect note rendition, called sargam.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/23.png" alt="Bhimsen Joshi Hindustani vocalist portrait photo" data-caption="Pandit Bhimsen Joshi, the best-known singer of the Kirana Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/24.png" alt="Abdul Karim Khan Kirana Gharana founder photo" data-caption="Ustad Abdul Karim Khan, a founder of the Kirana Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Uttar Pradesh</td></tr><tr><td>Founders</td><td>Abdul Karim Khan and Abdul Wahid Khan</td></tr><tr><td>Pandit Bhimsen Joshi (from Karnataka)</td><td>Padma Bhushan 1985, Padma Vibhushan 1999, Bharat Ratna 2008</td></tr><tr><td>Other exponents</td><td>Sawai Gandharva (guru of Bhimsen Joshi), Gangubai Hangal, Prabha Atre, Manik Varma, Chhannulal Mishra</td></tr></tbody></table>
      <div class="cp-note trap">Bhimsen Joshi is from Karnataka but belongs to the Kirana Gharana of Uttar Pradesh.</div>
    `
  },
  36: {
    questext: "The Kirana Gharana is known for its",
    options: ["Perfect note rendition (sargam)", "Tarana", "Thumri", "Dhrupad"],
    correct: "1",
    exptext: "✅ Kirana is known for perfect rendition of notes. 📌 Kirana, clear notes. ❌ Tarana is linked with other forms."
  },
  37: {
    questext: "Pandit Bhimsen Joshi received the Bharat Ratna in",
    options: ["2001", "1999", "1985", "2008"],
    correct: "4",
    exptext: "✅ He received it in 2008. 📌 Bhimsen Bharat Ratna 2008. ❌ 1999 is his Padma Vibhushan."
  },
  38: {
    questext: "Who are the founders of the Kirana Gharana?",
    options: ["Haddu Khan and Hassu Khan", "Alladiya Khan and Bande Ali Khan", "Abdul Karim Khan and Abdul Wahid Khan", "Inayat Khan and Mahbub Khan"],
    correct: "3",
    exptext: "✅ Abdul Karim Khan and Abdul Wahid Khan founded it. 📌 Both Abdul. ❌ The second pair belongs to Gwalior."
  },
  39: {
    type: "concept", icon: "🕉️", accent: "#2cd290", pauseTimer: true,
    title: "Kumara Gandharva",
    html: `
      <p class="cp-lead">Kumara Gandharva, whose original name was <b>Shivaputra Siddaramaiah Komkalimath</b>, is a singer from Karnataka who <u>refused to be associated with any gharana</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/25.png" alt="Kumar Gandharva classical singer portrait photo" data-caption="Kumar Gandharva, the singer who kept himself free of any gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/26.png" alt="Simple card: name Kumara Gandharva, original name Shivaputra Siddaramaiah Komkalimath, sta" data-caption="A summary card of Kumara Gandharva, the singer without a gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
    `
  },
  40: {
    questext: "Which famous singer from Karnataka refused to be associated with any gharana?",
    options: ["Bhimsen Joshi", "Kumara Gandharva", "Gangubai Hangal", "Mallikarjun Mansur"],
    correct: "2",
    exptext: "✅ Kumara Gandharva did not join any gharana. 📌 Kumara, free spirit. ❌ Bhimsen Joshi belongs to Kirana."
  },
  41: {
    type: "concept", icon: "🎸", accent: "#2cd2b2", pauseTimer: true,
    title: "Maihar Gharana",
    html: `
      <p class="cp-lead">The Maihar Gharana is known for its <u>blending of Hindustani and Carnatic elements</u> and for its influence on Western music. Its founder was <b>Ustad Allauddin Khan</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/27.png" alt="Ustad Allauddin Khan Maihar portrait photo" data-caption="Ustad Allauddin Khan, founder of the Maihar Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/28.png" alt="Ravi Shankar Ali Akbar Khan Maihar students photo" data-caption="Ravi Shankar and Ali Akbar Khan, famous students of the Maihar Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Ustad Allauddin Khan</td></tr><tr><td>Annapurna Devi</td><td>Surbahar player and daughter of Allauddin Khan</td></tr><tr><td>Ali Akbar Khan</td><td>Sarod, son of Allauddin Khan</td></tr><tr><td>Ravi Shankar, Nikhil Banerjee</td><td>Sitar</td></tr><tr><td>Hariprasad Chaurasia, Pannalal Ghosh</td><td>Flute</td></tr><tr><td>V. G. Jog</td><td>Violin</td></tr></tbody></table>
      <div class="cp-note trap">Maihar is an instrumental gharana. Do not confuse it with a vocal Khayal gharana.</div>
    `
  },
  42: {
    questext: "Who founded the Maihar Gharana?",
    options: ["Ustad Allauddin Khan", "Ustad Amir Khan", "Alladiya Khan", "Ustad Bade Ghulam Ali Khan"],
    correct: "1",
    exptext: "✅ Ustad Allauddin Khan founded Maihar. 📌 Maihar and Allauddin. ❌ Amir Khan founded the Indore Gharana."
  },
  43: {
    questext: "Which musician is NOT associated with the Maihar Gharana?",
    options: ["Ravi Shankar", "Annapurna Devi", "Hariprasad Chaurasia", "Bhimsen Joshi"],
    correct: "4",
    exptext: "✅ Bhimsen Joshi is of the Kirana Gharana. 📌 Maihar is instrumental. ❌ The others learned from Allauddin Khan."
  },
  44: {
    type: "concept", icon: "🎙️", accent: "#2ccfd2", pauseTimer: true,
    title: "Indore Gharana",
    html: `
      <p class="cp-lead">The Indore Gharana was founded by <b>Ustad Amir Khan</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/29.png" alt="Ustad Amir Khan Indore Gharana portrait photo" data-caption="Ustad Amir Khan, founder of the Indore Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/30.png" alt="Indore city Rajwada palace photo" data-caption="The Rajwada palace in Indore, the city that gives the gharana its name." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Ustad Amir Khan</td></tr><tr><td>Exponents</td><td>Sultan Khan (Sarangi), Pandit Amarnath, Shankar Lal Mishra, Kalyan Banerjee, Purabi Mukherjee</td></tr></tbody></table>
    `
  },
  45: {
    questext: "Who founded the Indore Gharana?",
    options: ["Allauddin Khan", "Mian Kallu", "Ustad Amir Khan", "Lal Bhavani Singh"],
    correct: "3",
    exptext: "✅ Ustad Amir Khan founded Indore. 📌 Indore and Amir. ❌ Mian Kallu is linked with Patiala."
  },
  46: {
    type: "concept", icon: "🏜️", accent: "#2cadd2", pauseTimer: true,
    title: "Jaipur Atrauli Gharana",
    html: `
      <p class="cp-lead">The Jaipur Atrauli Gharana was founded by <b>Alladiya Khan</b>, who came from Aligarh and then moved to Jaipur.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/31.png" alt="Kishori Amonkar Hindustani vocalist photo" data-caption="Kishori Amonkar, a famous singer of the Jaipur Atrauli Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/32.png" alt="Alladiya Khan portrait Jaipur Atrauli photo" data-caption="Ustad Alladiya Khan, founder of the Jaipur Atrauli Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Alladiya Khan</td></tr><tr><td>Exponents</td><td>Kesarbai Kerkar, Mallikarjun Mansur, Vidyadhar Vyas, Bande Ali Khan (Rudra Veena), Pandit Lakshman Prasad, Kishori Amonkar</td></tr></tbody></table>
    `
  },
  47: {
    questext: "Who founded the Jaipur Atrauli Gharana?",
    options: ["Abdul Karim Khan", "Alladiya Khan", "Faiyaz Khan", "Chhajju Khan"],
    correct: "2",
    exptext: "✅ Alladiya Khan founded it. 📌 Atrauli and Alladiya both start with A. ❌ Abdul Karim Khan founded Kirana."
  },
  48: {
    questext: "Kishori Amonkar belongs to which gharana?",
    options: ["Jaipur Atrauli", "Kirana", "Agra", "Gwalior"],
    correct: "1",
    exptext: "✅ Kishori Amonkar belongs to Jaipur Atrauli. 📌 Kishori, Jaipur. ❌ Gangubai Hangal is of Kirana."
  },
  49: {
    type: "concept", icon: "🎼", accent: "#2c8bd2", pauseTimer: true,
    title: "Patiala Gharana",
    html: `
      <p class="cp-lead">The Patiala Gharana is known for <u>Ghazal, Khayal and Thumri</u> and was inspired by four other gharanas: Delhi, Rewa, Gwalior and Jaipur.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/33.png" alt="Bade Ghulam Ali Khan Patiala Gharana photo" data-caption="Ustad Bade Ghulam Ali Khan, the great singer of the Patiala Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/34.png" alt="Begum Akhtar Ghazal queen portrait photo" data-caption="Begum Akhtar, famous for Ghazal and linked with the Patiala style." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Mian Kallu (he played the Sarangi)</td></tr><tr><td>Propounded by</td><td>Ustad Bade Fateh Ali Khan and Ustad Ali Baksh Jarnail Khan</td></tr><tr><td>Exponents</td><td>Bade Ghulam Ali Khan, Begum Akhtar, Ajay Chakraborty, Naina Devi, Parveen Sultana, Lakshmi Shankar, Amanat Ali Khan</td></tr></tbody></table>
    `
  },
  50: {
    questext: "The Patiala Gharana is known for",
    options: ["Only Dhrupad", "Only Tarana", "Only instrumental music", "Ghazal, Khayal and Thumri"],
    correct: "4",
    exptext: "✅ Patiala is known for Ghazal, Khayal and Thumri. 📌 Patiala, light and tuneful. ❌ Dhrupad is linked with Dagar."
  },
  51: {
    questext: "Who is the founder of the Patiala Gharana?",
    options: ["Alladiya Khan", "Haji Sujan Khan", "Mian Kallu", "Sidhar Khan Dhadi"],
    correct: "3",
    exptext: "✅ Mian Kallu founded Patiala. 📌 Kallu, Patiala. ❌ Haji Sujan Khan is linked with Agra."
  },
  52: {
    questext: "Which of the following is a singer of the Patiala Gharana?",
    options: ["Kesarbai Kerkar", "Bade Ghulam Ali Khan", "Gangubai Hangal", "Mallikarjun Mansur"],
    correct: "2",
    exptext: "✅ Bade Ghulam Ali Khan is a leading name of Patiala. 📌 Bade, Patiala. ❌ The others belong to Jaipur Atrauli or Kirana."
  },
  53: {
    type: "concept", icon: "🥁", accent: "#2c68d2", pauseTimer: true,
    title: "Punjab Gharana",
    html: `
      <p class="cp-lead">The Punjab Gharana is a <u>tabla gharana</u> founded by <b>Lal Bhavani Singh</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/35.png" alt="Ustad Alla Rakha tabla maestro photo" data-caption="Ustad Alla Rakha, a great tabla player of the Punjab Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/36.png" alt="Zakir Hussain tabla Punjab Gharana photo" data-caption="Zakir Hussain, son of Alla Rakha and a leading tabla artist." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Lal Bhavani Singh</td></tr><tr><td>Exponents</td><td>Alla Rakha (guru and father of Zakir Hussain), Zakir Hussain (Padma Vibhushan 2023), Shafaat Ahmed Khan, Ustad Ashfaque Hussain, Miyan Qadir Baksh</td></tr></tbody></table>
    `
  },
  54: {
    questext: "Alla Rakha and Zakir Hussain belong to which gharana?",
    options: ["Punjab", "Benaras", "Delhi", "Farrukhabad"],
    correct: "1",
    exptext: "✅ Both belong to the Punjab Gharana of tabla. 📌 Father and son, Punjab. ❌ Benaras is the home of Kishan Maharaj."
  },
  55: {
    type: "concept", icon: "🐎", accent: "#2c46d2", pauseTimer: true,
    title: "Mewati Gharana",
    html: `
      <p class="cp-lead">The Mewati Gharana of <u>Haryana</u> was founded by <b>Ghagge Nazir Khan</b>. Its best-known singer is Pandit Jasraj.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/37.png" alt="Pandit Jasraj Hindustani vocalist portrait photo" data-caption="Pandit Jasraj, the great singer of the Mewati Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/38.png" alt="Mewat region Haryana landscape photo" data-caption="The Mewat region of Haryana, which gives the gharana its name." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Haryana</td></tr><tr><td>Founder</td><td>Ghagge Nazir Khan</td></tr><tr><td>Pandit Jasraj</td><td>Introduced Jasrangi, a jugalbandi form of singing; Padma Vibhushan 2000</td></tr><tr><td>Other exponents</td><td>Maniram, Kala Ramnath (violin), Tripti Mukherjee, Ratan Mohan Sharma, Arvind Thatte</td></tr></tbody></table>
    `
  },
  56: {
    questext: "Pandit Jasraj belongs to which gharana?",
    options: ["Gwalior", "Kirana", "Agra", "Mewati"],
    correct: "4",
    exptext: "✅ Pandit Jasraj is the best-known name of the Mewati Gharana. 📌 Jasraj, Mewat. ❌ Kirana belongs to Bhimsen Joshi."
  },
  57: {
    questext: "In which year did Pandit Jasraj receive the Padma Vibhushan?",
    options: ["1990", "1999", "2000", "2008"],
    correct: "3",
    exptext: "✅ He received it in 2000. 📌 Jasraj, 2000. ❌ 1999 is the Padma Vibhushan year of Bhimsen Joshi."
  },
  58: {
    type: "concept", icon: "🛕", accent: "#352cd2", pauseTimer: true,
    title: "Benaras Gharana of Khayal",
    html: `
      <p class="cp-lead">The Benaras Gharana of Khayal was founded by <b>Pandit Gopal Mishra</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/39.png" alt="Varanasi ghats Ganga evening photo" data-caption="The ghats of Varanasi, the home of the Benaras Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/40.png" alt="Khayal vocalist Varanasi concert photo" data-caption="A Khayal singer performing in Varanasi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Pandit Gopal Mishra</td></tr></tbody></table>
    `
  },
  59: {
    questext: "Who founded the Benaras Gharana of Khayal?",
    options: ["Pandit Ram Sahai", "Pandit Gopal Mishra", "Raja Chakradhar Singh", "Ishwari Prasad"],
    correct: "2",
    exptext: "✅ Pandit Gopal Mishra founded it. 📌 Gopal, Benaras Khayal. ❌ Ram Sahai founded Benaras Tabla."
  },
  60: {
    type: "concept", icon: "🪘", accent: "#572cd2", pauseTimer: true,
    title: "Benaras Gharana of Tabla",
    html: `
      <p class="cp-lead">The Benaras Gharana of Tabla was founded by <b>Pandit Ram Sahai</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/41.png" alt="Pandit Kishan Maharaj tabla Benaras photo" data-caption="Pandit Kishan Maharaj, a tabla master of Benaras." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/42.png" alt="Ustad Bismillah Khan Varanasi shehnai photo" data-caption="Ustad Bismillah Khan, the shehnai player who lived in Benaras." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Pandit Ram Sahai</td></tr><tr><td>Exponents</td><td>Pandit Anokhelal Mishra, Pandit Kishan Maharaj, Santa Prasad, Pandit Kanthe Maharaj</td></tr><tr><td>Ustad Bismillah Khan</td><td>Shehnai, Bharat Ratna 2001</td></tr></tbody></table>
    `
  },
  61: {
    questext: "Who founded the Benaras Gharana of Tabla?",
    options: ["Pandit Ram Sahai", "Pandit Gopal Mishra", "Lal Bhavani Singh", "Mian Kallu"],
    correct: "1",
    exptext: "✅ Pandit Ram Sahai founded it. 📌 Ram Sahai, tabla. ❌ Lal Bhavani Singh founded the Punjab Gharana."
  },
  62: {
    type: "concept", icon: "🎙️", accent: "#792cd2", pauseTimer: true,
    title: "Rampur Sehaswan Gharana",
    html: `
      <p class="cp-lead">The Rampur Sehaswan Gharana of <u>Uttar Pradesh</u> was founded by <b>Ustad Inayat Khan</b> and Mahbub Khan.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/43.png" alt="Ustad Rashid Khan Rampur Sahaswan singer photo" data-caption="Ustad Rashid Khan, a famous singer of the Rampur Sehaswan Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/44.png" alt="Rampur Uttar Pradesh Raza Library photo" data-caption="The Raza Library in Rampur, a city of music and culture." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Uttar Pradesh</td></tr><tr><td>Founders</td><td>Ustad Inayat Khan and Mahbub Khan</td></tr><tr><td>Exponents</td><td>Ghulam Mustafa Khan, Rashid Khan, Nisar Hussain Khan, Sadik Khan, Zeeshan Khan, Abbas Khan</td></tr></tbody></table>
    `
  },
  63: {
    questext: "Ustad Rashid Khan belongs to which gharana?",
    options: ["Patiala", "Indore", "Mewati", "Rampur Sehaswan"],
    correct: "4",
    exptext: "✅ He belongs to the Rampur Sehaswan Gharana. 📌 Rashid, Rampur. ❌ Patiala has Bade Ghulam Ali Khan."
  },
  64: {
    type: "concept", icon: "🎬", accent: "#9b2cd2", pauseTimer: true,
    title: "Bhendi Bazar Gharana",
    html: `
      <p class="cp-lead">The Bhendi Bazar Gharana of <u>Mumbai</u> was founded by <b>Ustad Chhajju Khan</b> of Moradabad, Uttar Pradesh.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/45.png" alt="Lata Mangeshkar singer portrait photo" data-caption="Lata Mangeshkar, the Nightingale of India, trained in the Bhendi Bazar Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/46.png" alt="Bhendi Bazar Mumbai street photo" data-caption="A busy street in Bhendi Bazar, Mumbai." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Ustad Chhajju Khan</td></tr><tr><td>Exponents</td><td>Aman Ali Khan, Lata Mangeshkar, Anjanibai Malpekar, Shashikala Koratkar</td></tr><tr><td>Lata Mangeshkar</td><td>Padma Bhushan 1969, Dadasaheb Phalke Award 1989, Padma Vibhushan 1999, Bharat Ratna 2001</td></tr></tbody></table>
      <div class="cp-note trap">Lata Mangeshkar's awards in order: 1969, 1989, 1999, 2001.</div>
    `
  },
  65: {
    questext: "Which famous playback singer belongs to the Bhendi Bazar Gharana?",
    options: ["Kishori Amonkar", "Begum Akhtar", "Lata Mangeshkar", "Gangubai Hangal"],
    correct: "3",
    exptext: "✅ Lata Mangeshkar is linked with the Bhendi Bazar Gharana. 📌 Bhendi Bazar, Bollywood. ❌ Kishori Amonkar is of Jaipur Atrauli."
  },
  66: {
    questext: "Lata Mangeshkar received the Bharat Ratna in which year?",
    options: ["1999", "2001", "1989", "1969"],
    correct: "2",
    exptext: "✅ She received it in 2001. 📌 Bharat Ratna is the last of her four. ❌ 1999 is her Padma Vibhushan."
  },
  67: {
    type: "concept", icon: "🕰️", accent: "#be2cd2", pauseTimer: true,
    title: "Agra Gharana",
    html: `
      <p class="cp-lead">The Agra Gharana is known for its blend of <u>Khayal and Dhrupad-Dhamar</u> styles. Its singers are descendants of the Nauhar Bani.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/47.png" alt="Ustad Faiyaz Khan Agra Gharana portrait photo" data-caption="Ustad Faiyaz Khan, the great singer of the Agra Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/48.png" alt="Agra Fort Uttar Pradesh photo" data-caption="The Agra Fort in the city that names the gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Blend</td><td>Khayal and Dhrupad-Dhamar</td></tr><tr><td>Descendants of</td><td>Nauhar Bani</td></tr><tr><td>Founder</td><td>Haji Sujan Khan</td></tr><tr><td>Exponents</td><td>Faiyaz Khan, Malka Jaan, Latafat Hussain Khan, Dinkar Kaikini, Vijay Kichlu, Lalita Rao, Ghagge Khuda Baksh</td></tr></tbody></table>
    `
  },
  68: {
    questext: "Who is the founder of the Agra Gharana?",
    options: ["Haji Sujan Khan", "Mian Kallu", "Alladiya Khan", "Chhajju Khan"],
    correct: "1",
    exptext: "✅ Haji Sujan Khan founded the Agra Gharana. 📌 Agra, Haji. ❌ Mian Kallu founded Patiala."
  },
  69: {
    questext: "Ustad Faiyaz Khan belongs to the",
    options: ["Kirana Gharana", "Gwalior Gharana", "Dagar Gharana", "Agra Gharana"],
    correct: "4",
    exptext: "✅ Faiyaz Khan is the best-known name of Agra. 📌 Faiyaz, Agra. ❌ Dagar is a Dhrupad gharana."
  },
  70: {
    type: "concept", icon: "🏛️", accent: "#d22cc4", pauseTimer: true,
    title: "Delhi Gharana",
    html: `
      <p class="cp-lead">The Delhi Gharana was founded by <b>Sidhar Khan Dhadi</b>. Its well-known exponent was Tanras Khan.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/49.png" alt="Red Fort Delhi old photo" data-caption="The Red Fort in Delhi, a centre of music in Mughal times." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/50.png" alt="Mughal court musicians painting Delhi photo" data-caption="A painting of court musicians from the time of the Mughal rulers." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Sidhar Khan Dhadi</td></tr><tr><td>Exponent</td><td>Tanras Khan</td></tr></tbody></table>
    `
  },
  71: {
    questext: "Who founded the Delhi Gharana?",
    options: ["Haji Sujan Khan", "Amir Khan", "Sidhar Khan Dhadi", "Alladiya Khan"],
    correct: "3",
    exptext: "✅ Sidhar Khan Dhadi founded it. 📌 Delhi, Dhadi. ❌ Haji Sujan Khan is of Agra."
  },
  72: {
    type: "concept", icon: "🪷", accent: "#d22ca1", pauseTimer: true,
    title: "Darbhanga Gharana",
    html: `
      <p class="cp-lead">The Darbhanga Gharana of <u>Bihar</u> sings the <b>Khandar Vani</b> and <b>Gauhar Vani</b> forms of Dhrupad singing.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/51.png" alt="Darbhanga Raj Fort Bihar photo" data-caption="The Darbhanga Raj Fort in Bihar, where the gharana grew." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/52.png" alt="Mallick family Dhrupad singers Darbhanga photo" data-caption="Dhrupad singers of the Mallick family of Darbhanga." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>State</td><td>Bihar</td></tr><tr><td>Forms sung</td><td>Khandar Vani and Gauhar Vani</td></tr><tr><td>Founders</td><td>Radha Krishna and Karta Ram</td></tr><tr><td>Exponents</td><td>Ram Chatur Mallick, Premkumar Mallick, Siyaram Tiwari, Vidur Mallick</td></tr></tbody></table>
    `
  },
  73: {
    questext: "The Darbhanga Gharana belongs to which state?",
    options: ["Uttar Pradesh", "Bihar", "Haryana", "Madhya Pradesh"],
    correct: "2",
    exptext: "✅ Darbhanga is in Bihar. 📌 Darbhanga, Bihar. ❌ Rampur Sehaswan is in Uttar Pradesh."
  },
  74: {
    questext: "Which forms of singing does the Darbhanga Gharana follow?",
    options: ["Khandar Vani and Gauhar Vani", "Khayal and Tarana", "Thumri and Tappa", "Ghazal and Qawwali"],
    correct: "1",
    exptext: "✅ Darbhanga sings Khandar Vani and Gauhar Vani. 📌 Vani for Darbhanga. ❌ The other pairs belong to other gharanas."
  },
  75: {
    type: "concept", icon: "🪕", accent: "#d22c7f", pauseTimer: true,
    title: "Dumrao Gharana",
    html: `
      <p class="cp-lead">The Dumrao Gharana was founded by <b>Pandit Ghanarang Baba</b>. Its exponents include Pandit Tilak Chand Dubey and Ramjee Mishra.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/53.png" alt="Dumraon Bihar town photo" data-caption="The town of Dumraon in Bihar." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/54.png" alt="Dhrupad singer Bihar classical performance photo" data-caption="A classical singer performing in the tradition of Bihar." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Founder</td><td>Pandit Ghanarang Baba</td></tr><tr><td>Exponents</td><td>Pandit Tilak Chand Dubey, Ramjee Mishra</td></tr></tbody></table>
    `
  },
  76: {
    questext: "Who founded the Dumrao Gharana?",
    options: ["Gopal Mishra", "Radha Krishna", "Ram Sahai", "Ghanarang Baba"],
    correct: "4",
    exptext: "✅ Pandit Ghanarang Baba founded the Dumrao Gharana. 📌 Dumrao, Ghanarang. ❌ Radha Krishna founded Darbhanga."
  },
  77: {
    type: "concept", icon: "🔊", accent: "#d22c5d", pauseTimer: true,
    title: "Dagar Gharana",
    html: `
      <p class="cp-lead">The Dagar Gharana is famous for its <u>Dhrupad styles</u>. It is a distinct Dhrupad style associated with Bishnupur Gharana.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/55.png" alt="Zia Mohiuddin Dagar Rudra Veena photo" data-caption="Zia Mohiuddin Dagar, a Rudra Veena player of the Dagar Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/56.png" alt="Gundecha Brothers Dhrupad concert photo" data-caption="The Gundecha Brothers singing Dhrupad." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Famous for</td><td>Dhrupad</td></tr><tr><td>Exponents</td><td>Gundecha Brothers (Padma Shri 2012), Zia Mohiuddin Dagar (Rudra Veena)</td></tr><tr><td>Guru of Tansen</td><td>Saint Haridas, who started the Dagar Gharana</td></tr></tbody></table>
    `
  },
  78: {
    questext: "The Dagar Gharana is famous for",
    options: ["Thumri", "Tarana", "Dhrupad", "Tabla"],
    correct: "3",
    exptext: "✅ Dagar is famous for Dhrupad. 📌 Dagar, Dhrupad. ❌ Tabla belongs to Punjab and Benaras."
  },
  79: {
    questext: "The Gundecha Brothers are exponents of which gharana?",
    options: ["Patiala", "Dagar", "Agra", "Mewati"],
    correct: "2",
    exptext: "✅ They are Dhrupad singers of the Dagar Gharana. 📌 Gundecha, Dagar. ❌ Mewati is Pandit Jasraj."
  },
  80: {
    type: "concept", icon: "💃", accent: "#d22c3b", pauseTimer: true,
    title: "Gharanas of Kathak Dance",
    html: `
      <p class="cp-lead">Kathak, the classical dance of North India, has <u>four main gharanas</u>: Lucknow, Benaras, Jaipur and Raigarh.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/57.png" alt="Pandit Birju Maharaj Kathak dance photo" data-caption="Pandit Birju Maharaj, the great Kathak dancer of the Lucknow Gharana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Gharanas/58.png" alt="Four boxes: Lucknow founder Ishwari Prasad, Benaras founder Janaki Prasad, Jaipur founder " data-caption="The four Kathak gharanas with their founders." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Gharana</th><th>Founder</th><th>Exponents</th></tr></thead><tbody><tr><td>Lucknow</td><td>Ishwari Prasad</td><td>Pandit Birju Maharaj, Shambhu Maharaj, Lachhu Maharaj, Kalika Prasad, Manjari Chaturvedi</td></tr><tr><td>Benaras (Uttar Pradesh)</td><td>Janaki Prasad</td><td>Janaki Prasad</td></tr><tr><td>Jaipur</td><td>Bhanu Ji Maharaj</td><td>Vidyagauri Adkar</td></tr><tr><td>Raigarh</td><td>Raja Chakradhar Singh</td><td>Raja Chakradhar Singh</td></tr></tbody></table>
      <div class="cp-note trap">Birju Maharaj is the Lucknow Gharana. Raigarh was founded by a king.</div>
    `
  },
  81: {
    questext: "Who founded the Lucknow Gharana of Kathak?",
    options: ["Ishwari Prasad", "Janaki Prasad", "Bhanu Ji Maharaj", "Raja Chakradhar Singh"],
    correct: "1",
    exptext: "✅ Ishwari Prasad founded it. 📌 Lucknow, Ishwari. ❌ Janaki Prasad is of Benaras."
  },
  82: {
    questext: "The Raigarh Gharana of Kathak was founded by",
    options: ["Birju Maharaj", "Lachhu Maharaj", "Shambhu Maharaj", "Raja Chakradhar Singh"],
    correct: "4",
    exptext: "✅ Raja Chakradhar Singh founded Raigarh. 📌 Raja and Raigarh. ❌ Birju Maharaj is a dancer of Lucknow."
  },
  83: {
    questext: "Consider the following statements about the Kathak gharanas:\n1. Pandit Birju Maharaj belongs to the Lucknow Gharana.\n2. The Jaipur Gharana of Kathak was founded by Bhanu Ji Maharaj.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. 📌 Birju Maharaj is Lucknow, Bhanu Ji is Jaipur. ❌ Choosing only one ignores the facts."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Gharanas/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a tanpura, a pair of tabla drums, a classical singer silhouette with raised hand and soft musical notes" },
  "images/General_Awareness/Static_GK/Gharanas/1.png": { t: "fig", about: "Simple map-like schematic, not a map: left box North India labelled Hindustani, right box South India labelled Carnatic, with languages listed below each." },
  "images/General_Awareness/Static_GK/Gharanas/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Hindustani classical vocal concert tanpura photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/2.png. a Hindustani singer with a tanpura",
  "images/General_Awareness/Static_GK/Gharanas/3.png": { t: "fig", about: "Three rounded boxes: Raga melodic framework, Taal rhythm cycle, Sruti smallest pitch step, each with a small icon." },
  "images/General_Awareness/Static_GK/Gharanas/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tabla taal rhythm cycle performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/4.png. a tabla player keeping the rhythm cycle",
  "images/General_Awareness/Static_GK/Gharanas/5.png": { t: "fig", about: "Seven stepped boxes in a row labelled Sa Shadjam, Re Rishabham, Ga Gandharam, Ma Madhyamam, Pa Panchamam, Da Dhaivatham, Ni Nishadham." },
  "images/General_Awareness/Static_GK/Gharanas/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Harmonium keys sargam practice photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/6.png. harmonium keys used for practising sargam",
  "images/General_Awareness/Static_GK/Gharanas/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Vishnu Narayan Bhatkhande portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/7.png. a portrait of Vishnu Narayan Bhatkhande",
  "images/General_Awareness/Static_GK/Gharanas/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Vishnu Digambar Paluskar portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/8.png. a portrait of Vishnu Digambar Paluskar",
  "images/General_Awareness/Static_GK/Gharanas/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"M S Subbulakshmi concert portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/9.png. M. S. Subbulakshmi singing",
  "images/General_Awareness/Static_GK/Gharanas/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tyagaraja Muthuswami Dikshitar Syama Sastri trinity picture\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/10.png. the three composers together",
  "images/General_Awareness/Static_GK/Gharanas/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dagar brothers Dhrupad singing photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/11.png. Dhrupad singers in performance",
  "images/General_Awareness/Static_GK/Gharanas/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Raja Man Singh Tomar Gwalior fort photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/12.png. Gwalior Fort of Raja Man Singh Tomar",
  "images/General_Awareness/Static_GK/Gharanas/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Amir Khusrau portrait painting photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/13.png. a portrait of Amir Khusrau",
  "images/General_Awareness/Static_GK/Gharanas/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Khayal vocal recital Hindustani tabla harmonium photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/14.png. a Khayal recital",
  "images/General_Awareness/Static_GK/Gharanas/15.png": { t: "fig", about: "Two-box comparison: Hindustani Tarana and Carnatic Tillana, both marked end of concert, mood of elation." },
  "images/General_Awareness/Static_GK/Gharanas/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Classical vocal concert finale photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/16.png. a vocalist ending a concert",
  "images/General_Awareness/Static_GK/Gharanas/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Begum Akhtar Ghazal singer portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/17.png. a portrait of Begum Akhtar",
  "images/General_Awareness/Static_GK/Gharanas/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Thumri Kajri folk festival singer photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/18.png. a singer performing semi-classical songs",
  "images/General_Awareness/Static_GK/Gharanas/19.png": { t: "fig", about: "Seven stepped boxes: Gitam, Svarajati, Kirtanam, Tillana, Kriti, Suladi, Padam, each with a one-word clue." },
  "images/General_Awareness/Static_GK/Gharanas/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Carnatic vocal concert violin mridangam photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/20.png. a Carnatic concert",
  "images/General_Awareness/Static_GK/Gharanas/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gwalior Fort Madhya Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/21.png. the Gwalior Fort",
  "images/General_Awareness/Static_GK/Gharanas/22.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Miyan Tansen tomb Gwalior photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/22.png. the tomb of Tansen",
  "images/General_Awareness/Static_GK/Gharanas/23.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bhimsen Joshi Hindustani vocalist portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/23.png. Pandit Bhimsen Joshi",
  "images/General_Awareness/Static_GK/Gharanas/24.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Abdul Karim Khan Kirana Gharana founder photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/24.png. Abdul Karim Khan",
  "images/General_Awareness/Static_GK/Gharanas/25.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kumar Gandharva classical singer portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/25.png. Kumar Gandharva",
  "images/General_Awareness/Static_GK/Gharanas/26.png": { t: "fig", about: "Simple card: name Kumara Gandharva, original name Shivaputra Siddaramaiah Komkalimath, state Karnataka, label No gharana." },
  "images/General_Awareness/Static_GK/Gharanas/27.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Allauddin Khan Maihar portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/27.png. Ustad Allauddin Khan",
  "images/General_Awareness/Static_GK/Gharanas/28.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ravi Shankar Ali Akbar Khan Maihar students photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/28.png. Ravi Shankar and Ali Akbar Khan",
  "images/General_Awareness/Static_GK/Gharanas/29.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Amir Khan Indore Gharana portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/29.png. Ustad Amir Khan",
  "images/General_Awareness/Static_GK/Gharanas/30.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indore city Rajwada palace photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/30.png. the Rajwada palace in Indore",
  "images/General_Awareness/Static_GK/Gharanas/31.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kishori Amonkar Hindustani vocalist photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/31.png. Kishori Amonkar",
  "images/General_Awareness/Static_GK/Gharanas/32.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Alladiya Khan portrait Jaipur Atrauli photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/32.png. Alladiya Khan",
  "images/General_Awareness/Static_GK/Gharanas/33.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bade Ghulam Ali Khan Patiala Gharana photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/33.png. Bade Ghulam Ali Khan",
  "images/General_Awareness/Static_GK/Gharanas/34.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Begum Akhtar Ghazal queen portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/34.png. Begum Akhtar",
  "images/General_Awareness/Static_GK/Gharanas/35.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Alla Rakha tabla maestro photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/35.png. Ustad Alla Rakha",
  "images/General_Awareness/Static_GK/Gharanas/36.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Zakir Hussain tabla Punjab Gharana photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/36.png. Zakir Hussain",
  "images/General_Awareness/Static_GK/Gharanas/37.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandit Jasraj Hindustani vocalist portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/37.png. Pandit Jasraj",
  "images/General_Awareness/Static_GK/Gharanas/38.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mewat region Haryana landscape photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/38.png. the Mewat region of Haryana",
  "images/General_Awareness/Static_GK/Gharanas/39.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Varanasi ghats Ganga evening photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/39.png. the ghats of Varanasi",
  "images/General_Awareness/Static_GK/Gharanas/40.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Khayal vocalist Varanasi concert photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/40.png. a Khayal singer",
  "images/General_Awareness/Static_GK/Gharanas/41.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandit Kishan Maharaj tabla Benaras photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/41.png. Pandit Kishan Maharaj",
  "images/General_Awareness/Static_GK/Gharanas/42.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Bismillah Khan Varanasi shehnai photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/42.png. Ustad Bismillah Khan",
  "images/General_Awareness/Static_GK/Gharanas/43.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Rashid Khan Rampur Sahaswan singer photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/43.png. Ustad Rashid Khan",
  "images/General_Awareness/Static_GK/Gharanas/44.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rampur Uttar Pradesh Raza Library photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/44.png. the Raza Library in Rampur",
  "images/General_Awareness/Static_GK/Gharanas/45.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Lata Mangeshkar singer portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/45.png. Lata Mangeshkar",
  "images/General_Awareness/Static_GK/Gharanas/46.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bhendi Bazar Mumbai street photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/46.png. a street in Bhendi Bazar",
  "images/General_Awareness/Static_GK/Gharanas/47.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Faiyaz Khan Agra Gharana portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/47.png. Ustad Faiyaz Khan",
  "images/General_Awareness/Static_GK/Gharanas/48.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Agra Fort Uttar Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/48.png. the Agra Fort",
  "images/General_Awareness/Static_GK/Gharanas/49.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Red Fort Delhi old photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/49.png. the Red Fort in Delhi",
  "images/General_Awareness/Static_GK/Gharanas/50.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mughal court musicians painting Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/50.png. a painting of court musicians",
  "images/General_Awareness/Static_GK/Gharanas/51.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Darbhanga Raj Fort Bihar photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/51.png. the Darbhanga Raj Fort",
  "images/General_Awareness/Static_GK/Gharanas/52.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mallick family Dhrupad singers Darbhanga photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/52.png. Dhrupad singers of the Mallick family",
  "images/General_Awareness/Static_GK/Gharanas/53.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dumraon Bihar town photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/53.png. the town of Dumraon",
  "images/General_Awareness/Static_GK/Gharanas/54.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Dhrupad singer Bihar classical performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/54.png. a classical singer from Bihar",
  "images/General_Awareness/Static_GK/Gharanas/55.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Zia Mohiuddin Dagar Rudra Veena photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/55.png. Zia Mohiuddin Dagar",
  "images/General_Awareness/Static_GK/Gharanas/56.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Gundecha Brothers Dhrupad concert photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/56.png. the Gundecha Brothers",
  "images/General_Awareness/Static_GK/Gharanas/57.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandit Birju Maharaj Kathak dance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Gharanas/57.png. Pandit Birju Maharaj",
  "images/General_Awareness/Static_GK/Gharanas/58.png": { t: "fig", about: "Four boxes: Lucknow founder Ishwari Prasad, Benaras founder Janaki Prasad, Jaipur founder Bhanu Ji Maharaj, Raigarh founder Raja Chakradhar Singh." }
});

/* CHANGE LOG
   - Dhrupad is traditionally credited to Raja Man Singh Tomar of Gwalior, and Miyan Tansen is among its greatest singers; Tansen is not described as its first composer.
   - The Mewati Gharana is described through its founder, region and Pandit Jasraj; the printed claim that it is known for Tarana is left out as doubtful.
   - Pandit Jasraj is credited with the Jasrangi style, a jugalbandi of a male and a female singer in two different ragas.
   - Raga count: Vishnu Narayan Bhatkhande grouped ragas into 10 basic thaats.
   - The Senani Gharana mention beside Annapurna Devi is left out as unclear.
   - Ustad Bismillah Khan is listed with the Benaras tradition as a shehnai player, not as a tabla player.
*/