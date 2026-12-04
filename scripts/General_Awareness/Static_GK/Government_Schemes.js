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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Government_Schemes · 8 concept pages (+ overview) · 30 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🏛️", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Central Government Schemes",
    thumb: {
      image: "images/General_Awareness/Static_GK/Government_Schemes/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "GOVERNMENT",
      line2: "SCHEMES",
      line3: "YEAR • MINISTRY • AIM",
      badge: "PART 1",
      ribbon: "CENTRAL SCHEMES • MCQs • TRICKS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Central Government Schemes Part 1 | Year, Ministry, Purpose | Static GK for SSC CGL",
      altTitles: ["Government Schemes of India Static GK in One Class", "PMGSY to PM SVANidhi: Schemes with Ministry and Year"],
      description: "Central government schemes are a high-scoring part of Static GK. In this class we learn each scheme with its year of launch, its ministry and its purpose, in simple words.\n\n📌 IN THIS CLASS\n✅ Rural roads, schools, jobs and health schemes\n✅ Food security, Jan Dhan and Swachh Bharat\n✅ Make in India, Awas Yojana, Digital India\n✅ Mudra, Ujjwala, Fasal Bima and more\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #GovernmentSchemes #StaticGK",
      tags: ["government schemes", "central government schemes", "government schemes static gk", "schemes for ssc cgl", "static gk", "general awareness", "ssc cgl 2026", "ssc cgl static gk", "pmgsy", "mgnrega", "vb g ram g", "swachh bharat mission", "pradhan mantri jan dhan yojana", "make in india", "digital india", "pm awas yojana", "mudra yojana", "beti bachao beti padhao", "ujjwala yojana", "fasal bima yojana", "ayushman bharat", "pm kisan", "jal jeevan mission", "scheme and ministry", "railway banking defence gk", "SSC CGL", "Government Schemes Static_GK G"],
      hashtags: ["SSCCGL", "GovernmentSchemes", "StaticGK"],
      thumbText: "GOVERNMENT SCHEMES",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🏛️ New class is live: Central Government Schemes with year, ministry and purpose. Try the questions and share your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>clear, step-by-step class on the central government schemes of India</u>, with the year, the ministry and the purpose of each one. Every Static General Knowledge paper asks several questions from this list, so we will learn it slowly and in groups.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>8</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>30</b><span>Questions</span></div>
        <div class="cp-stat"><b>~46 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Roads, Schools, Jobs and Health</b><br>The four early schemes of 2000 to 2005: rural roads, elementary education, the rural jobs guarantee and the rural health mission.</li>
        <li><b>Food, Bank Accounts and Cleanliness</b><br>The food security law, Jan Dhan accounts and the Swachh Bharat Mission, with the two ministries of the cleanliness mission.</li>
        <li><b>Factories, Homes and the Internet</b><br>Make in India, Pradhan Mantri Awas Yojana and Digital India.</li>
        <li><b>Loans, Girls, Cooking Gas and Crop Insurance</b><br>Mudra loans, Beti Bachao Beti Padhao, Ujjwala and Fasal Bima, with the loan groups and insurance premiums.</li>
        <li><b>Startups, Health Cover and Backward Districts</b><br>Startup India, Stand-Up India, Ayushman Bharat and the Aspirational Districts Programme.</li>
        <li><b>Farmers, Ration, Water and Street Vendors</b><br>PM-KISAN, One Nation One Ration Card, Jal Jeevan Mission and PM SVANidhi.</li>
        <li><b>Free Grain, Education, Digital Health and Logistics</b><br>Garib Kalyan Anna Yojana, National Education Policy 2020, the digital health mission and PM Gati Shakti.</li>
        <li><b>Schools, Farm Loans and Social Harmony</b><br>PM-SHRI, Kisan Rin Portal and the inter-caste marriage scheme.</li>
        <li><b>Practice</b><br>Short questions after every group, each with a simple explanation.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Schemes are a sure source of questions in General Awareness. The questions nearly always ask for the year of launch, the ministry or the main purpose, so we learn those three things for every scheme.</div>
    `
  },
  2: {
    type: "concept", icon: "🛣️", accent: "#f59e0b", pauseTimer: true,
    title: "Pradhan Mantri Gram Sadak Yojana, Sarva Shiksha Abhiyan, MGNREGA and National Rural Health Mission",
    html: `
      <p class="cp-lead">Four early schemes built the base of village life in India: <b>roads, schools, jobs and health care</b>. <u>For each one, learn the year and the ministry.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/1.png" alt="Pradhan Mantri Gram Sadak Yojana rural road village photo" data-caption="A paved all-weather road built under the scheme links a village to the nearby town." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Pradhan Mantri Gram Sadak Yojana started in <b>2000</b> under the Ministry of Rural Development. It builds all-weather roads, which stay usable even in the rainy season, so that every village is joined to markets, schools and hospitals.</p>
      <p class="cp-lead">The Sarva Shiksha Abhiyan started in <b>2001</b> under the Ministry of Education. It aimed to give free and compulsory elementary education to every child aged <b>6 to 14 years</b>, which means Class 1 to Class 8. It is now a part of the larger Samagra Shiksha scheme.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry</th><th>Main purpose</th></tr></thead><tbody><tr><td>Pradhan Mantri Gram Sadak Yojana</td><td>2000</td><td>Rural Development</td><td>All-weather roads to villages</td></tr><tr><td>Sarva Shiksha Abhiyan</td><td>2001</td><td>Education</td><td>Free elementary education for ages 6 to 14</td></tr><tr><td>Mahatma Gandhi National Rural Employment Guarantee Act</td><td>2005 (effective 2006)</td><td>Rural Development</td><td>Guaranteed wage work for rural households</td></tr><tr><td>National Rural Health Mission</td><td>2005</td><td>Health and Family Welfare</td><td>Better health care in villages, fewer infant deaths</td></tr></tbody></table>
      <p class="cp-lead">The Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) was passed in <b>2005</b> as the National Rural Employment Guarantee Act and became effective in <b>2006</b>. On 2 October 2009 it was renamed after Mahatma Gandhi. It guaranteed <b>100 days</b> of wage work per rural household each year. From 1 July 2026 a new law, the Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin) Act, replaced it and raised the guarantee to <b>125 days</b>.</p>
      <p class="cp-lead">The National Rural Health Mission started in <b>2005</b> to improve health care in villages. It built health centres, trained community health workers and worked to lower the number of infant deaths. Today it works as a part of the wider National Health Mission.</p>
      <div class="cp-example"><b>Example:</b> A hill village gets a new road, the daughter of a family joins a free school, the father earns wages by digging a village pond, and the mother visits the health centre. Each help comes from one of the four schemes.</div>
      <div class="cp-note trap">The rural jobs law was passed in 2005 but became effective in 2006, so do not mix the two years. The name of Mahatma Gandhi was added only in 2009.</div>
      <div class="cp-note exam">Questions often ask for the ministry. Both the road scheme and the rural jobs scheme belong to the Ministry of Rural Development, not to the road transport ministry.</div>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/2.png" alt="Simple timeline in four rounded boxes: 2000 Roads, 2001 Schools, 2005 Jobs, 2005 Health, e" data-caption="The four early schemes in order: roads in 2000, schools in 2001, jobs and health in 2005." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-mnemonic">Road, School, then Jobs and Health together: 2000, 2001, 2005, 2005.</div>
    `
  },
  3: {
    questext: "The Pradhan Mantri Gram Sadak Yojana was launched in which year?",
    options: ["1998", "2000", "2001", "2005"],
    correct: "2",
    exptext: "✅ The scheme began in 2000 to join villages with all-weather roads. 📌 Remember: 2000 brought roads and 2001 brought schools. ❌ 2001 is wrong because that year belongs to the Sarva Shiksha Abhiyan."
  },
  4: {
    questext: "The Sarva Shiksha Abhiyan aims to give free and compulsory elementary education to children of which age group?",
    options: ["3 to 6 years", "5 to 10 years", "6 to 18 years", "6 to 14 years"],
    correct: "4",
    exptext: "✅ The age group is 6 to 14 years, which is Class 1 to Class 8. 📌 Elementary means the first eight classes. ❌ 6 to 18 years is wrong because it also covers secondary school."
  },
  5: {
    questext: "Consider the following statements about the Mahatma Gandhi National Rural Employment Guarantee Act:\n1. It was renamed after Mahatma Gandhi on 2 October 2009.\n2. From 1 July 2026 it continues to guarantee 100 days of work and has not been replaced.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 The 2009 renaming is a fixed fact. ❌ Statement 2 is wrong because from 1 July 2026 a new law replaced the Act and raised the guarantee to 125 days."
  },
  6: {
    questext: "Which scheme and ministry pair is correctly matched?",
    options: ["Pradhan Mantri Gram Sadak Yojana — Ministry of Road Transport and Highways", "Sarva Shiksha Abhiyan — Ministry of Rural Development", "National Rural Health Mission — Ministry of Health and Family Welfare", "Mahatma Gandhi National Rural Employment Guarantee Act — Ministry of Labour and Employment"],
    correct: "3",
    exptext: "✅ The health mission belongs to the Ministry of Health and Family Welfare. 📌 Village roads and village jobs both sit with Rural Development. ❌ Option 1 is wrong because village roads are not under the road transport ministry."
  },
  7: {
    type: "concept", icon: "🍚", accent: "#3b82f6", pauseTimer: true,
    title: "National Food Security Act, Pradhan Mantri Jan Dhan Yojana and Swachh Bharat Mission",
    html: `
      <p class="cp-lead">Three schemes of 2013 and 2014 reach the basic needs of the poor: <b>food, a bank account and cleanliness</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/3.png" alt="Swachh Bharat Mission toilet cleanliness campaign India photo" data-caption="Clean toilets in an Indian village, built to end open defecation." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The National Food Security Act was passed in <b>2013</b>. It gives subsidised food grains such as rice, wheat and coarse cereals through the Public Distribution System, which means the government ration shops. It covers about <b>67 percent</b> of India's people, which is about 75 percent of rural and 50 percent of urban people.</p>
      <p class="cp-lead">The Pradhan Mantri Jan Dhan Yojana started in <b>2014</b> under the Ministry of Finance. It opens zero-balance bank accounts, which need no minimum money, and gives insurance and an overdraft facility. In this way, poor people who never had a bank account can join the banking system.</p>
      <p class="cp-lead">The Swachh Bharat Mission started on <b>2 October 2014</b>, the birthday of Mahatma Gandhi. It aims to end open defecation and to improve solid waste management. The urban part is run by the Ministry of Housing and Urban Affairs and the rural part by the Ministry of Jal Shakti.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry</th><th>Purpose</th></tr></thead><tbody><tr><td>National Food Security Act</td><td>2013</td><td>Consumer Affairs, Food and Public Distribution</td><td>Cheap grain for about 67 percent of people</td></tr><tr><td>Pradhan Mantri Jan Dhan Yojana</td><td>2014</td><td>Finance</td><td>Zero-balance accounts, insurance, overdraft</td></tr><tr><td>Swachh Bharat Mission (Urban)</td><td>2014</td><td>Housing and Urban Affairs</td><td>End open defecation, manage waste</td></tr><tr><td>Swachh Bharat Mission (Gramin)</td><td>2014</td><td>Jal Shakti</td><td>End open defecation in villages</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A daily wage worker opens a zero-balance account and gets a debit card with insurance. His family buys cheap rice at the ration shop, and his village builds toilets under the cleanliness mission.</div>
      <div class="cp-note trap">The Swachh Bharat Mission has two ministries. Urban means Housing and Urban Affairs, and rural means Jal Shakti. Do not write Rural Development for the rural part.</div>
      <div class="cp-note exam">Jan Dhan is the scheme of zero-balance accounts for the unbanked poor. The food law covers about 67 percent of the population.</div>
      <div class="cp-mnemonic">Food in 2013; Bank and Broom (cleanliness) in 2014.</div>
    `
  },
  8: {
    questext: "Which ministry looks after the National Food Security Act?",
    options: ["Ministry of Agriculture and Farmers Welfare", "Ministry of Finance", "Ministry of Consumer Affairs, Food and Public Distribution", "Ministry of Rural Development"],
    correct: "3",
    exptext: "✅ Ration shops and grain distribution are handled by the Ministry of Consumer Affairs, Food and Public Distribution. 📌 Food and distribution are in the ministry name. ❌ Agriculture is tempting but it deals with farming, not ration."
  },
  9: {
    questext: "The Pradhan Mantri Jan Dhan Yojana mainly provides what to the unbanked poor?",
    options: ["Zero-balance bank accounts with insurance and an overdraft facility", "Free cooking gas connections", "Crop insurance at a low premium", "Free houses in villages"],
    correct: "1",
    exptext: "✅ Jan Dhan gives zero-balance bank accounts with insurance and overdraft. 📌 Dhan means money, so think of bank accounts. ❌ Free cooking gas belongs to the Ujjwala scheme."
  },
  10: {
    questext: "The Swachh Bharat Mission (Urban) is run by which ministry?",
    options: ["Ministry of Jal Shakti", "Ministry of Rural Development", "Ministry of Health and Family Welfare", "Ministry of Housing and Urban Affairs"],
    correct: "4",
    exptext: "✅ The urban part belongs to the Ministry of Housing and Urban Affairs. 📌 Urban goes with Urban Affairs. ❌ Jal Shakti is wrong because it runs only the rural part."
  },
  11: {
    questext: "Consider the following statements:\n1. The Pradhan Mantri Jan Dhan Yojana was launched in 2016.\n2. The National Food Security Act covers about 67 percent of India's population.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. 📌 Remember Jan Dhan with 2014, the same year as Swachh Bharat. ❌ Statement 1 is wrong because Jan Dhan began in 2014, not 2016."
  },
  12: {
    type: "concept", icon: "🏭", accent: "#e11d48", pauseTimer: true,
    title: "Make in India, Pradhan Mantri Awas Yojana and Digital India",
    html: `
      <p class="cp-lead">These three flagship schemes of 2014 to 2016 aim at <b>factories, homes and the internet</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/4.png" alt="Make in India lion logo gears photo" data-caption="The Make in India logo is a lion made of gear wheels, showing manufacturing strength." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Make in India began on <b>25 September 2014</b> under the Ministry of Commerce and Industry. It aims to boost manufacturing, attract foreign direct investment, which means money that foreign companies invest in India, and create jobs. The goal is to make India a global manufacturing hub.</p>
      <p class="cp-lead">The Pradhan Mantri Awas Yojana gives affordable housing to the urban and rural poor. The urban part began in <b>2015</b> under the Ministry of Housing and Urban Affairs. The rural part, called Gramin, began in <b>2016</b> under the Ministry of Rural Development.</p>
      <p class="cp-lead">Digital India began on <b>1 July 2015</b> under the Ministry of Electronics and Information Technology. It aims to make India a digitally empowered society through e-governance, which means government services online, broadband connectivity and digital literacy.</p>
      <table><thead><tr><th>Scheme</th><th>Launched</th><th>Ministry</th><th>Purpose</th></tr></thead><tbody><tr><td>Make in India</td><td>2014</td><td>Commerce and Industry</td><td>Manufacturing, investment, jobs</td></tr><tr><td>Pradhan Mantri Awas Yojana (Urban)</td><td>2015</td><td>Housing and Urban Affairs</td><td>Affordable houses in cities</td></tr><tr><td>Pradhan Mantri Awas Yojana (Gramin)</td><td>2016</td><td>Rural Development</td><td>Affordable houses in villages</td></tr><tr><td>Digital India</td><td>2015</td><td>Electronics and Information Technology</td><td>E-governance, broadband, digital literacy</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A company opens a phone factory in India (Make in India). Its workers pay bills on a mobile app (Digital India), and one worker moves into a house built with government help (Awas Yojana).</div>
      <div class="cp-note trap">The Awas Yojana has two parts and two ministries. Urban goes with Housing and Urban Affairs, and rural goes with Rural Development.</div>
      <div class="cp-note exam">Make in India belongs to Commerce and Industry, but Digital India belongs to Electronics and Information Technology. If an exam asks only for the launch year of the Awas Yojana, the usual answer is 2015.</div>
      <div class="cp-mnemonic">The lion roars in 2014; Digital India and urban homes follow in 2015.</div>
    `
  },
  13: {
    questext: "Make in India is run by which ministry?",
    options: ["Ministry of Commerce and Industry", "Ministry of Electronics and Information Technology", "Ministry of Finance", "Ministry of Micro, Small and Medium Enterprises"],
    correct: "1",
    exptext: "✅ Make in India belongs to the Ministry of Commerce and Industry. 📌 Make means trade and industry. ❌ Electronics and Information Technology is tempting, but it runs Digital India."
  },
  14: {
    questext: "The Pradhan Mantri Awas Yojana (Gramin) is run by which ministry?",
    options: ["Ministry of Housing and Urban Affairs", "Ministry of Panchayati Raj", "Ministry of Rural Development", "Ministry of Social Justice and Empowerment"],
    correct: "3",
    exptext: "✅ The rural housing part is run by the Ministry of Rural Development. 📌 Gramin means village, so think of Rural Development. ❌ Housing and Urban Affairs runs only the urban part."
  },
  15: {
    questext: "Digital India was launched in which year?",
    options: ["2014", "2015", "2016", "2017"],
    correct: "2",
    exptext: "✅ Digital India began on 1 July 2015. 📌 Make in India came first in 2014, and Digital India followed a year later. ❌ 2014 is wrong because that year belongs to Make in India."
  },
  16: {
    type: "concept", icon: "💰", accent: "#d946ef", pauseTimer: true,
    title: "Pradhan Mantri Mudra Yojana, Beti Bachao Beti Padhao, Pradhan Mantri Ujjwala Yojana and Pradhan Mantri Fasal Bima Yojana",
    html: `
      <p class="cp-lead">These four schemes of 2015 and 2016 help <b>small businesses, girls, women and farmers</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/5.png" alt="Four step boxes rising from left to right: Shishu up to 50,000 rupees; Kishor 50,000 to 5 " data-caption="Mudra loan groups rise in four steps from small to large business loans." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Pradhan Mantri Mudra Yojana (2015, Ministry of Finance) gives loans to micro and small businesses and entrepreneurs. The loans come in four groups: Shishu, Kishor, Tarun and Tarun Plus. The highest limit is now 20 lakh rupees.</p>
      <p class="cp-lead">Beti Bachao Beti Padhao (2015, Ministry of Women and Child Development) was started from Panipat in Haryana. It aims to improve the education of girls, reduce gender discrimination and stop female foeticide, which means ending the life of a girl child before birth.</p>
      <p class="cp-lead">The Pradhan Mantri Ujjwala Yojana (2016, Ministry of Petroleum and Natural Gas) gives free cooking gas connections to women from families below the poverty line. It was started from Ballia in Uttar Pradesh. Gas is a cleaner fuel than wood smoke.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/6.png" alt="Pradhan Mantri Ujjwala Yojana LPG cylinder rural woman kitchen photo" data-caption="A village woman cooks on a gas stove received under the Ujjwala scheme." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Pradhan Mantri Fasal Bima Yojana (2016, Ministry of Agriculture and Farmers Welfare) is a crop insurance scheme. It pays the farmer when natural disasters destroy the crop. The farmer pays only a small premium: <b>2 percent</b> for Kharif crops, <b>1.5 percent</b> for Rabi crops and <b>5 percent</b> for commercial and horticultural crops.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry</th><th>Purpose</th></tr></thead><tbody><tr><td>Pradhan Mantri Mudra Yojana</td><td>2015</td><td>Finance</td><td>Loans for micro and small businesses</td></tr><tr><td>Beti Bachao Beti Padhao</td><td>2015</td><td>Women and Child Development</td><td>Girl child education, stop foeticide</td></tr><tr><td>Pradhan Mantri Ujjwala Yojana</td><td>2016</td><td>Petroleum and Natural Gas</td><td>Free cooking gas for poor women</td></tr><tr><td>Pradhan Mantri Fasal Bima Yojana</td><td>2016</td><td>Agriculture and Farmers Welfare</td><td>Crop insurance at a low premium</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A woman starts a tailoring shop with a Shishu loan. Her kitchen gets a gas stove under Ujjwala. When floods destroy her brother's field, crop insurance pays him.</div>
      <div class="cp-note trap">Mudra and Beti Bachao Beti Padhao are of 2015, while Ujjwala and Fasal Bima are of 2016. Kharif premium is 2 percent and Rabi premium is 1.5 percent, so do not swap them.</div>
      <div class="cp-note exam">The Mudra groups in order of size are Shishu, Kishor, Tarun and Tarun Plus. The names mean child, youth and adult in that order.</div>
      <div class="cp-mnemonic">Kharif pays two, Rabi pays one and a half.</div>
    `
  },
  17: {
    questext: "Under the Pradhan Mantri Mudra Yojana, which group gives loans above 5 lakh rupees and up to 10 lakh rupees?",
    options: ["Shishu", "Kishor", "Tarun Plus", "Tarun"],
    correct: "4",
    exptext: "✅ Tarun covers loans above 5 lakh and up to 10 lakh rupees. 📌 The order is Shishu, Kishor, Tarun, Tarun Plus. ❌ Tarun Plus is wrong because it covers 10 lakh to 20 lakh rupees."
  },
  18: {
    questext: "Beti Bachao Beti Padhao was launched from Panipat in which state?",
    options: ["Punjab", "Haryana", "Rajasthan", "Uttar Pradesh"],
    correct: "2",
    exptext: "✅ Panipat is in Haryana, where the scheme began in 2015. 📌 Panipat and Haryana go together. ❌ Uttar Pradesh is tempting because the Ujjwala scheme began there, from Ballia."
  },
  19: {
    questext: "The Pradhan Mantri Ujjwala Yojana provides free cooking gas connections to whom?",
    options: ["Women from families below the poverty line", "All households of a village", "Farmers with small land", "Senior citizens living alone"],
    correct: "1",
    exptext: "✅ The connections go to women from families below the poverty line. 📌 Ujjwala means bright, a bright kitchen without smoke. ❌ All households is wrong because only poor families qualify."
  },
  20: {
    questext: "The premium paid by farmers for Kharif crops under the Pradhan Mantri Fasal Bima Yojana is:",
    options: ["1.5 percent", "5 percent", "2 percent", "10 percent"],
    correct: "3",
    exptext: "✅ The Kharif premium is 2 percent. 📌 Kharif two, Rabi one and a half. ❌ 1.5 percent is wrong because it is the Rabi premium."
  },
  21: {
    type: "concept", icon: "🚀", accent: "#22c55e", pauseTimer: true,
    title: "Startup India, Stand-Up India, Ayushman Bharat Pradhan Mantri Jan Arogya Yojana and Aspirational Districts Programme",
    html: `
      <p class="cp-lead">These four schemes of 2016 to 2018 support <b>new businesses, health cover and backward districts</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/7.png" alt="Hub and spoke picture: the centre is labelled Aspirational Districts, with five spokes: He" data-caption="Five development themes on which the Aspirational Districts Programme tracks progress." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Startup India (16 January 2016, Ministry of Commerce and Industry) promotes new startups through tax benefits, funding support and simpler rules.</p>
      <p class="cp-lead">Stand-Up India (2016, Ministry of Finance) promotes entrepreneurship among Scheduled Castes, Scheduled Tribes and women. Banks give loans between <b>10 lakh and 1 crore rupees</b> to start a new business.</p>
      <p class="cp-lead">The Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (2018, Ministry of Health and Family Welfare) is the world's largest government-funded health insurance scheme. It gives cover of <b>5 lakh rupees per family per year</b> for hospital treatment to poor and vulnerable families. Since 2024, all citizens aged 70 years and above are also covered, whatever their income.</p>
      <p class="cp-lead">The Aspirational Districts Programme began in January 2018 and is led by NITI Aayog, the National Institution for Transforming India. It focuses on <b>112 backward districts</b>. Each district is ranked on health, education, farming, money matters and basic facilities.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry or body</th><th>Purpose</th></tr></thead><tbody><tr><td>Startup India</td><td>2016</td><td>Commerce and Industry</td><td>Tax benefits, funding, simple rules</td></tr><tr><td>Stand-Up India</td><td>2016</td><td>Finance</td><td>Loans of 10 lakh to 1 crore for Scheduled Caste, Scheduled Tribe and women</td></tr><tr><td>Ayushman Bharat Pradhan Mantri Jan Arogya Yojana</td><td>2018</td><td>Health and Family Welfare</td><td>Health cover of 5 lakh rupees per family</td></tr><tr><td>Aspirational Districts Programme</td><td>2018</td><td>NITI Aayog</td><td>Develop 112 backward districts</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/8.png" alt="Ayushman Bharat golden card health insurance hospital photo" data-caption="An Ayushman Bharat card is used for cashless treatment in a hospital." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A poor family needs a 3 lakh rupee operation. The Ayushman card covers it without payment. A young woman from a Scheduled Caste starts a dairy with a Stand-Up India loan.</div>
      <div class="cp-note trap">Startup India and Stand-Up India are both of 2016 but belong to different ministries. Startup is Commerce and Industry, and Stand-Up is Finance. The Aspirational Districts Programme is led by NITI Aayog, not by a ministry.</div>
      <div class="cp-note exam">Remember the numbers: 112 districts, 5 lakh rupees of cover, and loans of 10 lakh to 1 crore rupees.</div>
      <div class="cp-mnemonic">Startup starts in Commerce; Stand-Up stands on Finance.</div>
    `
  },
  22: {
    questext: "How many districts are covered by the Aspirational Districts Programme?",
    options: ["100", "112", "125", "150"],
    correct: "2",
    exptext: "✅ The programme focuses on 112 backward districts. 📌 Think of 112, the same as the emergency number. ❌ 100 is a tempting round number but it is wrong."
  },
  23: {
    questext: "Which body leads the Aspirational Districts Programme?",
    options: ["Finance Commission", "Ministry of Home Affairs", "NITI Aayog", "Reserve Bank of India"],
    correct: "3",
    exptext: "✅ NITI Aayog leads and ranks the districts. 📌 The programme is about planning and development, which is the work of NITI Aayog. ❌ Finance Commission only recommends how tax money is shared."
  },
  24: {
    questext: "Banks give loans in what range under Stand-Up India?",
    options: ["1 lakh to 10 lakh rupees", "5 lakh to 25 lakh rupees", "10 lakh to 50 lakh rupees", "10 lakh to 1 crore rupees"],
    correct: "4",
    exptext: "✅ The loans range from 10 lakh to 1 crore rupees. 📌 Stand-Up starts at ten lakh and ends at one crore. ❌ Mudra loans are the smaller ones, so low ranges are wrong here."
  },
  25: {
    questext: "Consider the following statements:\n1. The Ayushman Bharat Pradhan Mantri Jan Arogya Yojana gives health cover of 5 lakh rupees per family per year.\n2. Startup India was launched in 2018.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Startup India and Stand-Up India are both of 2016. ❌ Statement 2 is wrong because 2018 is the year of Ayushman Bharat."
  },
  26: {
    type: "concept", icon: "🌾", accent: "#ec4899", pauseTimer: true,
    title: "Pradhan Mantri Kisan Samman Nidhi, One Nation One Ration Card, Jal Jeevan Mission and PM SVANidhi",
    html: `
      <p class="cp-lead">Four schemes of 2019 and 2020 help <b>farmers, migrant workers, rural homes and street vendors</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/9.png" alt="Three equal boxes each labelled 2,000 rupees, joined by arrows to one total box labelled 6" data-caption="The yearly 6,000 rupees is paid in three equal instalments of 2,000 rupees." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Pradhan Mantri Kisan Samman Nidhi (PM-KISAN, 2019, Ministry of Agriculture and Farmers Welfare) gives direct income support of <b>6,000 rupees a year</b>. It is paid in three instalments of 2,000 rupees straight into the bank account of the farmer family. It began for small and marginal farmers and was soon extended to all landholding farmer families.</p>
      <p class="cp-lead">One Nation One Ration Card (2019, Ministry of Consumer Affairs, Food and Public Distribution) lets a person take ration from any ration shop in India. In this way, migrant workers do not lose food benefits when they move to another state. It now works in all states and union territories.</p>
      <p class="cp-lead">The Jal Jeevan Mission (2019, Ministry of Jal Shakti) gives piped drinking water to every rural household, called Har Ghar Jal. The first target was 2024, but in March 2026 the Union Cabinet extended it to December 2028 as Jal Jeevan Mission 2.0.</p>
      <p class="cp-lead">PM SVANidhi (2020, Ministry of Housing and Urban Affairs) gives micro-credit of up to <b>10,000 rupees</b> to street vendors whose work was hit by COVID-19. The name stands for Street Vendor's Atmanirbhar Nidhi.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry</th><th>Purpose</th></tr></thead><tbody><tr><td>PM-KISAN</td><td>2019</td><td>Agriculture and Farmers Welfare</td><td>6,000 rupees a year to farmer families</td></tr><tr><td>One Nation One Ration Card</td><td>2019</td><td>Consumer Affairs, Food and Public Distribution</td><td>Ration anywhere in India</td></tr><tr><td>Jal Jeevan Mission</td><td>2019</td><td>Jal Shakti</td><td>Piped water to every rural household</td></tr><tr><td>PM SVANidhi</td><td>2020</td><td>Housing and Urban Affairs</td><td>Loans up to 10,000 rupees for street vendors</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A farmer gets 2,000 rupees in his account every four months. A mason from Bihar working in Kerala still collects ration there, and a fruit seller takes a 10,000 rupee loan to restart her cart.</div>
      <div class="cp-note trap">PM-KISAN pays 6,000 rupees a year, not a month, and in three instalments. The Jal Jeevan Mission target year is now 2028, not 2024.</div>
      <div class="cp-note exam">PM SVANidhi belongs to Housing and Urban Affairs because street vendors work in towns. One Nation One Ration Card and Jal Jeevan Mission are both of 2019 but have different ministries.</div>
      <div class="cp-mnemonic">Kisan gets six thousand in three parts; vendors get ten thousand.</div>
    `
  },
  27: {
    questext: "How much yearly income support does PM-KISAN give to farmer families?",
    options: ["6,000 rupees in three instalments", "12,000 rupees in four instalments", "3,000 rupees in one instalment", "10,000 rupees in two instalments"],
    correct: "1",
    exptext: "✅ The support is 6,000 rupees a year in three equal instalments of 2,000 rupees. 📌 Six thousand, three parts. ❌ 12,000 rupees is wrong because it doubles the real amount."
  },
  28: {
    questext: "What is the main purpose of One Nation One Ration Card?",
    options: ["Free houses for migrant workers", "Loans for migrant workers", "One voter list for the country", "Ration benefits that can be taken anywhere in India"],
    correct: "4",
    exptext: "✅ It makes ration portable across India. 📌 One nation, one card, ration anywhere. ❌ A single voter list is a different idea and has nothing to do with food."
  },
  29: {
    questext: "The Jal Jeevan Mission is run by which ministry?",
    options: ["Ministry of Rural Development", "Ministry of Health and Family Welfare", "Ministry of Jal Shakti", "Ministry of Housing and Urban Affairs"],
    correct: "3",
    exptext: "✅ The Ministry of Jal Shakti runs the mission. 📌 Jal means water. ❌ Rural Development is tempting because the water goes to villages, but it does not run the mission."
  },
  30: {
    questext: "PM SVANidhi gives micro-credit of up to 10,000 rupees to which group?",
    options: ["Small farmers", "Street vendors", "Fishermen", "Handloom weavers"],
    correct: "2",
    exptext: "✅ PM SVANidhi supports street vendors. 📌 Vendor appears in the name, Street Vendor's Nidhi. ❌ Farmers are covered by PM-KISAN."
  },
  31: {
    type: "concept", icon: "📚", accent: "#a855f7", pauseTimer: true,
    title: "Pradhan Mantri Garib Kalyan Anna Yojana, National Education Policy 2020, National Digital Health Mission and PM Gati Shakti",
    html: `
      <p class="cp-lead">Four schemes of 2020 and 2021 deal with <b>free food, school education, digital health and transport planning</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/10.png" alt="Four stacked blocks labelled 5 years Foundation, 3 years Preparatory, 3 years Middle, 4 ye" data-caption="School years split into 5, 3, 3 and 4 stages." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/11.png" alt="PM Gati Shakti National Master Plan launch event photo" data-caption="The launch of PM Gati Shakti, 13 October 2021." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">The Pradhan Mantri Garib Kalyan Anna Yojana started in <b>2020</b> as relief during COVID-19. It gives <b>5 kilograms</b> of free food grains per person per month to about 80 crore people. The Ministry of Consumer Affairs, Food and Public Distribution looks after it. Since January 2023 the free grain is given under the National Food Security Act, and it was extended for five years from 1 January 2024.</p>
      <p class="cp-lead">The National Education Policy 2020 (Ministry of Education) replaced the policy of 1986. It focuses on skill development, learning in the mother tongue and other languages, and digital learning. It changes the school system from 10 plus 2 to <b>5 plus 3 plus 3 plus 4</b>.</p>
      <p class="cp-lead">The National Digital Health Mission (2020, Ministry of Health and Family Welfare) creates digital health IDs and one joined health system for smooth medical services. It is now called the Ayushman Bharat Digital Mission, and it was launched across the country on 27 September 2021.</p>
      <p class="cp-lead">PM Gati Shakti (2021, Ministry of Commerce and Industry) is a National Master Plan for multi-modal connectivity, which means roads, railways and ports planned together. It aims to make the movement of goods cheaper and faster.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry</th><th>Purpose</th></tr></thead><tbody><tr><td>Pradhan Mantri Garib Kalyan Anna Yojana</td><td>2020</td><td>Consumer Affairs, Food and Public Distribution</td><td>Free grain, 5 kilograms per person per month</td></tr><tr><td>National Education Policy</td><td>2020</td><td>Education</td><td>New school structure, skills, languages</td></tr><tr><td>National Digital Health Mission</td><td>2020</td><td>Health and Family Welfare</td><td>Digital health IDs</td></tr><tr><td>PM Gati Shakti</td><td>2021</td><td>Commerce and Industry</td><td>One master plan for transport and logistics</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A family receives free grain every month. Their child studies in the mother tongue in the early classes, the mother's medical records are kept under a digital health ID, and a new rail line is planned together with a port road.</div>
      <div class="cp-note trap">The National Education Policy replaced the 1986 policy, not the 1968 policy. The National Digital Health Mission is the old name, and today it is the Ayushman Bharat Digital Mission.</div>
      <div class="cp-note exam">PM Gati Shakti is of the Ministry of Commerce and Industry, not of the transport ministries. The free grain is 5 kilograms per person.</div>
      <div class="cp-mnemonic">Free grain 5, school 5-3-3-4, Gati Shakti joins roads, rails and ports.</div>
    `
  },
  32: {
    questext: "The Pradhan Mantri Garib Kalyan Anna Yojana provides how much free food grain per person per month?",
    options: ["3 kilograms", "10 kilograms", "5 kilograms", "7 kilograms"],
    correct: "3",
    exptext: "✅ The scheme gives 5 kilograms per person per month. 📌 Five kilograms, eighty crore people. ❌ 10 kilograms is wrong because it doubles the real quantity."
  },
  33: {
    questext: "The National Education Policy 2020 replaced the national education policy of which year?",
    options: ["1968", "1986", "1992", "2005"],
    correct: "2",
    exptext: "✅ The 2020 policy replaced the policy of 1986. 📌 Thirty-four years separate the two policies. ❌ 1968 was the first national policy and was replaced earlier."
  },
  34: {
    questext: "PM Gati Shakti, the National Master Plan for multi-modal connectivity, was launched in which year?",
    options: ["2021", "2019", "2020", "2022"],
    correct: "1",
    exptext: "✅ PM Gati Shakti was launched on 13 October 2021. 📌 Gati Shakti came a year after the education policy of 2020. ❌ 2020 is wrong because it belongs to the education policy and the grain scheme."
  },
  35: {
    questext: "The National Digital Health Mission is now known as:",
    options: ["Ayushman Bharat Pradhan Mantri Jan Arogya Yojana", "National Health Mission", "e-Sanjeevani Mission", "Ayushman Bharat Digital Mission"],
    correct: "4",
    exptext: "✅ It was renamed the Ayushman Bharat Digital Mission. 📌 Digital stays in the name. ❌ The Jan Arogya Yojana is the insurance scheme, not the digital one."
  },
  36: {
    type: "concept", icon: "🏫", accent: "#0d9488", pauseTimer: true,
    title: "PM Schools for Rising India, Kisan Rin Portal and Dr. Ambedkar Scheme for Social Integration through Inter-Caste Marriages",
    html: `
      <p class="cp-lead">Three schemes of 2013, 2022 and 2023 deal with <b>modern schools, farm loans and social harmony</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Government_Schemes/12.png" alt="modern government school digital classroom India smart class photo" data-caption="Students learn in a digital classroom of a government school." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The PM Schools for Rising India (PM-SHRI) scheme began in <b>2022</b> under the Ministry of Education. It aims to modernise <b>14,500 schools</b> with digital labs, vocational training and holistic education. It was announced on Teachers' Day, 5 September 2022.</p>
      <p class="cp-lead">The Kisan Rin Portal (2023, Ministry of Agriculture and Farmers Welfare) is a digital platform where farmers can get subsidised loans under the Kisan Credit Card, which is a card that gives farmers easy bank credit for farming needs.</p>
      <p class="cp-lead">The Dr. Ambedkar Scheme for Social Integration through Inter-Caste Marriages (2013, Ministry of Social Justice and Empowerment) gives <b>2.5 lakh rupees</b> to a couple in which one partner belongs to a Scheduled Caste. It aims to promote social harmony.</p>
      <table><thead><tr><th>Scheme</th><th>Year</th><th>Ministry</th><th>Purpose</th></tr></thead><tbody><tr><td>PM Schools for Rising India</td><td>2022</td><td>Education</td><td>Modernise 14,500 schools</td></tr><tr><td>Kisan Rin Portal</td><td>2023</td><td>Agriculture and Farmers Welfare</td><td>Subsidised loans under the Kisan Credit Card</td></tr><tr><td>Inter-Caste Marriage Scheme</td><td>2013</td><td>Social Justice and Empowerment</td><td>2.5 lakh rupees for the couple</td></tr></tbody></table>
      <div class="cp-example"><b>Example:</b> A government school gets a digital lab (PM-SHRI). A farmer renews his Kisan Credit Card loan online. A couple from different castes receives 2.5 lakh rupees to start their home.</div>
      <div class="cp-note trap">The number of schools under PM-SHRI is 14,500, not 15,000. The inter-caste marriage grant is 2.5 lakh rupees per couple.</div>
      <div class="cp-note exam">All three are pairs of scheme and ministry. PM-SHRI goes with Education, the portal with Agriculture and the marriage grant with Social Justice.</div>
    `
  },
  37: {
    questext: "How many schools are to be modernised under PM Schools for Rising India?",
    options: ["5,000", "10,000", "12,500", "14,500"],
    correct: "4",
    exptext: "✅ The target is 14,500 schools. 📌 Remember one four five zero zero. ❌ 10,000 is wrong because it is only a round guess."
  },
  38: {
    questext: "The Dr. Ambedkar Scheme for Social Integration through Inter-Caste Marriages gives how much to a couple?",
    options: ["2.5 lakh rupees", "1 lakh rupees", "5 lakh rupees", "50,000 rupees"],
    correct: "1",
    exptext: "✅ The incentive is 2.5 lakh rupees per couple. 📌 Two and a half lakh for social harmony. ❌ 5 lakh rupees is wrong because it is the sum some states offer on their own."
  },
  39: {
    questext: "The Kisan Rin Portal helps farmers to get what?",
    options: ["Free seeds", "Subsidised loans under the Kisan Credit Card", "Crop insurance claims", "Free electricity"],
    correct: "2",
    exptext: "✅ The portal gives access to subsidised loans under the Kisan Credit Card. 📌 Rin means loan. ❌ Crop insurance claims go through the Fasal Bima scheme."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Government_Schemes/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "an elegant Indian Parliament-style dome, a thin gold-lined scroll with a rising arrow, and a few real-looking gold coins" },
  "images/General_Awareness/Static_GK/Government_Schemes/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pradhan Mantri Gram Sadak Yojana rural road village photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/1.png. a smooth all-weather road leading into an Indian village",
  "images/General_Awareness/Static_GK/Government_Schemes/2.png": { t: "fig", about: "Simple timeline in four rounded boxes: 2000 Roads, 2001 Schools, 2005 Jobs, 2005 Health, each with a small icon." },
  "images/General_Awareness/Static_GK/Government_Schemes/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Swachh Bharat Mission toilet cleanliness campaign India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/3.png. clean toilets and a cleanliness drive in an Indian village",
  "images/General_Awareness/Static_GK/Government_Schemes/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Make in India lion logo gears photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/4.png. the Make in India lion made of gear wheels",
  "images/General_Awareness/Static_GK/Government_Schemes/5.png": { t: "fig", about: "Four step boxes rising from left to right: Shishu up to 50,000 rupees; Kishor 50,000 to 5 lakh rupees; Tarun 5 lakh to 10 lakh rupees; Tarun Plus 10 lakh to 20 lakh rupees." },
  "images/General_Awareness/Static_GK/Government_Schemes/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pradhan Mantri Ujjwala Yojana LPG cylinder rural woman kitchen photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/6.png. a village woman cooking on a gas stove",
  "images/General_Awareness/Static_GK/Government_Schemes/7.png": { t: "fig", about: "Hub and spoke picture: the centre is labelled Aspirational Districts, with five spokes: Health and Nutrition, Education, Agriculture and Water, Financial Inclusion and Skills, Basic Infrastructure." },
  "images/General_Awareness/Static_GK/Government_Schemes/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ayushman Bharat golden card health insurance hospital photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/8.png. a patient showing an Ayushman card at a hospital desk",
  "images/General_Awareness/Static_GK/Government_Schemes/9.png": { t: "fig", about: "Three equal boxes each labelled 2,000 rupees, joined by arrows to one total box labelled 6,000 rupees per year, with a small bank icon." },
  "images/General_Awareness/Static_GK/Government_Schemes/10.png": { t: "fig", about: "Four stacked blocks labelled 5 years Foundation, 3 years Preparatory, 3 years Middle, 4 years Secondary, with 5 plus 3 plus 3 plus 4 written above." },
  "images/General_Awareness/Static_GK/Government_Schemes/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"PM Gati Shakti National Master Plan launch event photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/11.png. the Prime Minister launching PM Gati Shakti in October 2021",
  "images/General_Awareness/Static_GK/Government_Schemes/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"modern government school digital classroom India smart class photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Government_Schemes/12.png. students using a digital lab in a school"
});

/* CHANGE LOG
   - The Mahatma Gandhi National Rural Employment Guarantee Act was repealed and replaced by the Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin) Act, 2025 from 1 July 2026, with 125 days of guaranteed work. Both are taught, with the old facts kept for exam questions.
   - National Rural Health Mission: written as part of the National Health Mission (merged in 2013); it is not a part of Ayushman Bharat.
   - Sarva Shiksha Abhiyan: now part of Samagra Shiksha (from 2018).
   - Pradhan Mantri Awas Yojana: the urban part began in 2015, the rural part (Gramin) in 2016; both shown separately.
   - Pradhan Mantri Mudra Yojana: the Tarun Plus group (10 to 20 lakh rupees) is added, so the highest limit is 20 lakh rupees.
   - Ayushman Bharat Pradhan Mantri Jan Arogya Yojana: cover extended to all citizens aged 70 years and above (2024).
   - PM-KISAN: written for all landholding farmer families (extended soon after launch), not only small and marginal farmers.
   - One Nation One Ration Card: written as working in all states and union territories.
   - Jal Jeevan Mission: target year moved from 2024 to December 2028 (Jal Jeevan Mission 2.0, approved March 2026).
   - Pradhan Mantri Garib Kalyan Anna Yojana: free grain now continues under the National Food Security Act and was extended for five years from 1 January 2024.
   - National Digital Health Mission: now called Ayushman Bharat Digital Mission (nationwide launch 27 September 2021).
   - The scheme listed as Anand Matrimony Scheme is the Dr. Ambedkar Scheme for Social Integration through Inter-Caste Marriages (Ministry of Social Justice and Empowerment, 2013, 2.5 lakh rupees per couple); the page uses the correct name and year.
*/
