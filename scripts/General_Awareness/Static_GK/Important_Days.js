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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Important_Days · 12 concept pages (+ overview) · 48 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "📅", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Important Days",
    thumb: {
      image: "images/General_Awareness/Static_GK/Important_Days/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "IMPORTANT",
      line2: "DAYS",
      line3: "JAN TO DEC",
      badge: "FULL CLASS",
      ribbon: "DATES • REASONS • PRACTICE",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Important Days of the Year Month-wise | Static GK for SSC CGL",
      altTitles: ["All Important National and International Days in One Class", "Important Days Trick: Remember Every Date Easily"],
      description: "Important Days come in every Staff Selection Commission exam. In this class we learn every month, one by one, with the reason behind each day so that you remember it for ever.\n\n📌 IN THIS CLASS\n✅ January to December important days\n✅ Days that fall on a weekday of a month\n✅ Practice questions with simple explanations\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 January\n\n👍 Like, share, subscribe.\n\n#SSCCGL #ImportantDays #StaticGK",
      tags: ["important days", "important days 2026", "important days and dates", "important days static gk", "important days for ssc cgl", "important days for railways", "important days for banking", "important days for defence", "important days month wise", "important days trick", "days and dates gk", "static gk", "static gk for ssc cgl", "static gk tricks", "general awareness", "general awareness for ssc", "ssc cgl general awareness", "ssc cgl 2026", "ssc cgl static gk", "world days list", "national days of india", "united nations days", "full class"],
      hashtags: ["SSCCGL", "ImportantDays", "StaticGK"],
      thumbText: "IMPORTANT DAYS JAN TO DEC",
      pinnedComment: "📌 Solve the questions and write your score below 👇",
      communityPost: "📅 New class is live: Important Days, month by month. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 January",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, month-by-month class on the important national and international days</u> of the year. Every month has a few days that come again and again in exams, so we will learn the dates together with the reason behind each day.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>12</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>48</b><span>Questions</span></div>
        <div class="cp-stat"><b>~72 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>January</b><br>The days of youth, the army, the voters and the freedom fighters. We learn why each day is celebrated and which dates are easy to confuse.</li>
        <li><b>February</b><br>The days of wetlands, cancer, mother language and science. We learn the famous Raman effect story and the Ramsar Convention.</li>
        <li><b>March</b><br>The days of women, wildlife, water, forests and tuberculosis. We learn which days belong to the United Nations and which belong to India.</li>
        <li><b>April</b><br>The days of health, heritage, the Earth and Panchayati Raj. We learn the Jallianwala Bagh story and the amendment behind Panchayati Raj.</li>
        <li><b>May</b><br>The days of labour, nurses, the Red Cross and technology. We learn the days that fall on a weekday of the month instead of a fixed date.</li>
        <li><b>June</b><br>The days of the environment, yoga, blood donors and statistics. We learn the story of Professor Mahalanobis.</li>
        <li><b>July</b><br>The days of doctors, population, Kargil and tigers. We learn the Kargil Vijay story and the tiger declaration.</li>
        <li><b>August</b><br>The days of Hiroshima, Quit India, handloom, organ donation and sports. We learn why 29 August is National Sports Day.</li>
        <li><b>September</b><br>The days of teachers, literacy, Hindi, ozone and tourism. We learn the Montreal Protocol and the Hindi story.</li>
        <li><b>October</b><br>The days of Gandhi, the Air Force, the girl child and national unity. We learn why 31 October is National Unity Day.</li>
        <li><b>November</b><br>The days of state formation, Children's Day, Constitution Day and more. We learn which eight states were formed on 1 November.</li>
        <li><b>December</b><br>The days of the Navy, human rights, Vijay Diwas and Goa Liberation. We learn the victories of 1961 and 1971.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Staff Selection Commission papers ask direct questions such as 'Which day is celebrated on this date?' every year. A clear month-wise memory of dates, themes and reasons wins these marks quickly.</div>
    `
  },
  2: {
    type: "concept", icon: "🎆", accent: "#0ea5e9", pauseTimer: true,
    title: "January",
    html: `
      <p class="cp-lead">January begins the year, and its important days celebrate youth, the army, voters and our freedom fighters. <u>Learn the date first, then the reason behind it.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/1.png" alt="Army Day parade Delhi Cantonment 15 January photo" data-caption="Soldiers march on Army Day, which is held every year on 15 January." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/2.png" alt="Swami Vivekananda Chicago 1893 portrait photo" data-caption="Swami Vivekananda, whose birth anniversary is celebrated as National Youth Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Army Day is on 15 January because on that day in 1949 Field Marshal Kodandera Madappa Cariappa became the first Indian Commander-in-Chief of the Indian Army. Before him, only British officers held this post.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>9 January</td><td>Pravasi Bharatiya Diwas</td><td>Honours Non-Resident Indians; Mahatma Gandhi returned to India on this day in 1915</td></tr><tr><td>10 January</td><td>World Hindi Day</td><td>Marks the first World Hindi Conference held in Nagpur in 1975</td></tr><tr><td>12 January</td><td>National Youth Day</td><td>Birth anniversary of Swami Vivekananda, who was born in 1863</td></tr><tr><td>15 January</td><td>Army Day</td><td>Cariappa became the first Indian chief in 1949</td></tr><tr><td>16 January</td><td>National Startup Day</td><td>Celebrates new business ideas of young Indians</td></tr><tr><td>23 January</td><td>Parakram Diwas</td><td>Birth anniversary of Subhas Chandra Bose</td></tr><tr><td>24 January</td><td>National Girl Child Day</td><td>Raises awareness about the rights of girls</td></tr><tr><td>25 January</td><td>National Voters Day</td><td>The Election Commission of India was established on 25 January 1950</td></tr><tr><td>30 January</td><td>Martyrs' Day</td><td>Death anniversary of Mahatma Gandhi</td></tr></tbody></table>
      <p class="cp-lead">Some days are easy to miss. World Braille Day is on 4 January, National Birds Day on 5 January, World War Orphans Day on 6 January and International Customs Day on 26 January. International Holocaust Remembrance Day falls on 27 January, and the birth anniversary of Lala Lajpat Rai on 28 January.</p>
      <div class="cp-note trap">Do not mix up the two Gandhi days. Martyrs' Day on 30 January remembers his death, and Gandhi Jayanti on 2 October celebrates his birth.</div>
      <div class="cp-note exam">Netaji's birth anniversary on 23 January is now observed as Parakram Diwas. The word "Parakram" means courage, and this is a favourite question.</div>
      <div class="cp-mnemonic">Twelve for youth, fifteen for the army, twenty-five for the voters.</div>
    `
  },
  3: {
    questext: "The Indian Army celebrates Army Day every year on 15 January because on that day in 1949, an Indian officer first became the Commander-in-Chief. Who was this officer?",
    options: ["Sam Manekshaw", "Kodandera Madappa Cariappa", "Rajendra Sinhji", "Kodandera Subayya Thimayya"],
    correct: "2",
    exptext: "✅ Field Marshal Kodandera Madappa Cariappa became the first Indian Commander-in-Chief on 15 January 1949. 📌 Remember: Army Day equals Cariappa. ❌ Sam Manekshaw became a Field Marshal later, but he was not the first Indian chief."
  },
  4: {
    questext: "National Youth Day is celebrated every year on 12 January on the birth anniversary of which person?",
    options: ["Subhas Chandra Bose", "Lala Lajpat Rai", "Swami Vivekananda", "Lal Bahadur Shastri"],
    correct: "3",
    exptext: "✅ Swami Vivekananda was born on 12 January 1863, so this date is National Youth Day. 📌 Think of the word \"youth\" and the young monk. ❌ Subhas Chandra Bose is remembered on 23 January, which is a different day."
  },
  5: {
    questext: "Consider the following statements about important days in January:\n1. Parakram Diwas is celebrated on 23 January.\n2. Martyrs' Day is celebrated on 23 January.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 1 is correct. Parakram Diwas is on 23 January, while Martyrs' Day is on 30 January. 📌 Remember: 23 for Netaji, 30 for Gandhi. ❌ Statement 2 is wrong because the two dates are often confused."
  },
  6: {
    questext: "Which of the following days is NOT celebrated in the month of January?",
    options: ["National Voters Day", "Pravasi Bharatiya Diwas", "Army Day", "National Science Day"],
    correct: "4",
    exptext: "✅ National Science Day is celebrated on 28 February, not in January. 📌 Science Day belongs to the Raman effect, which was announced in February. ❌ National Voters Day on 25 January is tempting, but it is correctly placed in January."
  },
  7: {
    type: "concept", icon: "🔬", accent: "#22c55e", pauseTimer: true,
    title: "February",
    html: `
      <p class="cp-lead">February has the days of wetlands, cancer, mother language and science. <u>The biggest day of the month is National Science Day on 28 February.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/3.png" alt="Chilika Lake Odisha Ramsar wetland birds photo" data-caption="Chilika Lake in Odisha, a wetland protected under the Ramsar Convention." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/4.png" alt="Chandrasekhara Venkata Raman Nobel Prize physicist portrait photo" data-caption="Chandrasekhara Venkata Raman, who won the Nobel Prize in Physics in 1930." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">National Science Day is celebrated on 28 February because on that day in 1928, Sir Chandrasekhara Venkata Raman and his student Kariamanikkam Srinivasa Krishnan announced the discovery of the Raman effect. Raman received the Nobel Prize in Physics for it in 1930 and the Bharat Ratna in 1954.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 February</td><td>Indian Coast Guard Day</td><td>Celebrates the Indian Coast Guard</td></tr><tr><td>2 February</td><td>World Wetlands Day</td><td>The Ramsar Convention was adopted on this day in 1971 in Ramsar, Iran</td></tr><tr><td>4 February</td><td>World Cancer Day</td><td>Spreads awareness about cancer</td></tr><tr><td>6 February</td><td>Day of Zero Tolerance for Female Genital Mutilation</td><td>Fights a harmful practice against girls</td></tr><tr><td>10 February</td><td>World Pulses Day</td><td>Celebrates pulses such as lentils and chickpeas</td></tr><tr><td>11 February</td><td>Day of Women and Girls in Science</td><td>Encourages girls to study science</td></tr><tr><td>21 February</td><td>International Mother Language Day</td><td>Protects the languages people speak at home</td></tr><tr><td>28 February</td><td>National Science Day</td><td>Discovery of the Raman effect in 1928</td></tr></tbody></table>
      <p class="cp-lead">Other days to know are Safer Internet Day on 8 February, World Thinking Day on 22 February, Central Excise Day on 24 February and World Non-Governmental Organisation Day on 27 February. India also aims to remove lymphatic filariasis, a disease spread by mosquitoes, by 2027.</p>
      <div class="cp-note trap">The Ramsar Convention is named after a city in Iran, but it is about wetlands, not about a treaty on rivers or oceans.</div>
      <div class="cp-note exam">Ask yourself "Which day belongs to a scientist?" The answer is the Raman effect on 28 February, and the Nobel Prize came two years after the 1928 discovery.</div>
      <div class="cp-mnemonic">Second of the second month for wetlands, twenty-eighth for science.</div>
    `
  },
  8: {
    questext: "National Science Day is celebrated on 28 February to mark the discovery of which effect?",
    options: ["Doppler effect", "Compton effect", "Raman effect", "Hall effect"],
    correct: "3",
    exptext: "✅ The Raman effect was announced on 28 February 1928 by Chandrasekhara Venkata Raman. 📌 Raman equals Science Day. ❌ The Compton effect is wrong because it is linked to another physicist and another date."
  },
  9: {
    questext: "World Wetlands Day is celebrated on 2 February because the Ramsar Convention was adopted in 1971 in which place?",
    options: ["Ramsar, Iran", "Geneva, Switzerland", "Paris, France", "Kyoto, Japan"],
    correct: "1",
    exptext: "✅ The convention was adopted in the Iranian city of Ramsar in 1971, which gave it its name. 📌 The city name and the treaty name are the same. ❌ Kyoto is tempting, but it is linked to the climate agreement."
  },
  10: {
    questext: "Consider the following statements about days in February:\n1. International Mother Language Day is celebrated on 21 February.\n2. World Cancer Day is celebrated on 4 March.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 1 is correct. World Cancer Day is on 4 February, not 4 March. 📌 Cancer Day is on the fourth day of the second month. ❌ Statement 2 is a trap, because the date is right but the month is wrong."
  },
  11: {
    questext: "Which day is celebrated on 10 February to highlight the value of lentils, peas and chickpeas?",
    options: ["World Food Day", "World Milk Day", "World Nutrition Day", "World Pulses Day"],
    correct: "4",
    exptext: "✅ World Pulses Day is celebrated on 10 February to spread awareness of pulses as a healthy food. 📌 Pulses are lentils, peas and chickpeas. ❌ World Food Day is on 16 October, so it is not the answer."
  },
  12: {
    type: "concept", icon: "🌍", accent: "#ec4899", pauseTimer: true,
    title: "March",
    html: `
      <p class="cp-lead">March has many days about the planet: wildlife, forests, water and weather. <u>Most of them were started by the United Nations, so their dates are fixed and easy to learn in order.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/5.png" alt="Earth Hour city skyline lights switched off photo" data-caption="A city skyline during Earth Hour, when people switch off lights for one hour." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/6.png" alt="house sparrow male bird perched photo" data-caption="A male house sparrow, the bird remembered on World Sparrow Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Earth Hour is celebrated on the last Saturday of March, from 8:30 pm to 9:30 pm local time. People are asked to turn off non-essential lights for one hour to raise awareness about environmental issues.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 March</td><td>Zero Discrimination Day</td><td>Calls for equal treatment of every person</td></tr><tr><td>3 March</td><td>World Wildlife Day</td><td>Protects wild animals and plants</td></tr><tr><td>4 March</td><td>National Safety Day</td><td>Spreads awareness about safety at work</td></tr><tr><td>8 March</td><td>International Women's Day</td><td>Honours the achievements of women</td></tr><tr><td>10 March</td><td>Central Industrial Security Force Raising Day</td><td>Marks the raising of this force</td></tr><tr><td>14 March</td><td>Pi Day</td><td>Pi is about 3.14, so the date is 3 and 14</td></tr><tr><td>15 March</td><td>World Consumer Rights Day</td><td>Protects buyers from unfair practices</td></tr><tr><td>16 March</td><td>National Vaccination Day</td><td>Encourages vaccines for children</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>20 March</td><td>International Day of Happiness; World Sparrow Day</td><td>Two days share one date</td></tr><tr><td>21 March</td><td>International Day of Forests</td><td>Protects the forests of the world</td></tr><tr><td>22 March</td><td>World Water Day</td><td>Saves fresh water</td></tr><tr><td>23 March</td><td>World Meteorological Day</td><td>Marks the work of weather scientists</td></tr><tr><td>24 March</td><td>World Tuberculosis Day</td><td>Fights a disease of the lungs</td></tr></tbody></table>
      <p class="cp-lead">Some days fall on a weekday of the month instead of a fixed date. No Smoking Day is on the second Wednesday of March, and Earth Hour is on the last Saturday of March.</p>
      <div class="cp-note trap">Do not mix up 21 March and 22 March. Forests belong to 21 March, and water belongs to 22 March.</div>
      <div class="cp-note exam">Questions often ask for the date of Earth Hour. The answer is the last Saturday of March, not a fixed date like 22 March.</div>
      <div class="cp-mnemonic">Twenty-one trees, twenty-two taps.</div>
    `
  },
  13: {
    questext: "Earth Hour, when people turn off non-essential lights for one hour, is celebrated on which day?",
    options: ["The first Sunday of March", "The second Wednesday of March", "The last Saturday of March", "The twenty-second of March"],
    correct: "3",
    exptext: "✅ Earth Hour is held on the last Saturday of March from 8:30 pm to 9:30 pm local time. 📌 Remember: Last Saturday, Lights off. ❌ The second Wednesday is No Smoking Day, so it is the tempting wrong choice."
  },
  14: {
    questext: "World Water Day is celebrated every year on which date?",
    options: ["21 March", "22 March", "23 March", "24 March"],
    correct: "2",
    exptext: "✅ World Water Day is on 22 March. 📌 Twenty-two taps, one for each drop saved. ❌ 21 March is the Day of Forests, and 23 March is World Meteorological Day."
  },
  15: {
    questext: "Consider the following statements about days in March:\n1. World Tuberculosis Day is celebrated on 24 March.\n2. Pi Day is celebrated on 14 March.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Both are correct. Tuberculosis Day is on 24 March, and Pi Day is on 14 March because pi is about 3.14. 📌 Pi is 3.14, so it is 3 and 14. ❌ Choosing only one statement is the common mistake."
  },
  16: {
    questext: "Which of the following days is NOT celebrated in the month of March?",
    options: ["World Environment Day", "World Wildlife Day", "World Consumer Rights Day", "World Meteorological Day"],
    correct: "1",
    exptext: "✅ World Environment Day is celebrated on 5 June, not in March. 📌 Environment belongs to June, like Yoga Day. ❌ World Wildlife Day is a March day on 3 March, so it fails as the answer."
  },
  17: {
    type: "concept", icon: "🩺", accent: "#f59e0b", pauseTimer: true,
    title: "April",
    html: `
      <p class="cp-lead">April carries the days of health, heritage, the Earth and village government. <u>Three days here are asked very often: World Health Day, Jallianwala Bagh Massacre Day and Panchayati Raj Day.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/7.png" alt="Jallianwala Bagh memorial Amritsar well gate photo" data-caption="The memorial at Jallianwala Bagh in Amritsar, where the massacre of 1919 took place." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/8.png" alt="World Health Organization headquarters Geneva building photo" data-caption="The headquarters of the World Health Organization in Geneva, Switzerland." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">World Health Day is celebrated on 7 April because the World Health Organization was established on that day in 1948. National Panchayati Raj Day on 24 April remembers the Seventy-third Constitutional Amendment Act, which was passed in 1992 and gave the village panchayats constitutional status.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 April</td><td>Odisha Foundation Day</td><td>The state of Odisha was formed</td></tr><tr><td>2 April</td><td>World Autism Awareness Day</td><td>Spreads awareness about autism</td></tr><tr><td>5 April</td><td>National Maritime Day</td><td>Honours Indian sea trade</td></tr><tr><td>7 April</td><td>World Health Day</td><td>The World Health Organization was established in 1948</td></tr><tr><td>10 April</td><td>World Homoeopathy Day</td><td>Honours the birth of Samuel Hahnemann</td></tr><tr><td>13 April</td><td>Jallianwala Bagh Massacre Day</td><td>The massacre in Amritsar in 1919</td></tr><tr><td>14 April</td><td>Bhimrao Ramji Ambedkar Remembrance Day</td><td>Birth anniversary of Doctor Ambedkar</td></tr><tr><td>17 April</td><td>World Haemophilia Day</td><td>Blood does not clot due to the deficiency of certain clotting factors</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>18 April</td><td>World Heritage Day</td><td>Protects monuments and places of heritage</td></tr><tr><td>21 April</td><td>National Civil Services Day</td><td>Honours government officers</td></tr><tr><td>22 April</td><td>World Earth Day</td><td>Protects the planet</td></tr><tr><td>24 April</td><td>National Panchayati Raj Day</td><td>The Seventy-third Constitutional Amendment Act</td></tr><tr><td>25 April</td><td>World Malaria Day</td><td>Fights a disease spread by mosquitoes</td></tr><tr><td>26 April</td><td>World Intellectual Property Day</td><td>Protects inventions and creative work</td></tr><tr><td>28 April</td><td>World Day for Safety and Health at Work</td><td>Safe workplaces</td></tr></tbody></table>
      <div class="cp-note trap">The Seventy-third Constitutional Amendment Act was passed in 1992, but it came into force on 24 April 1993. That is why the day is on 24 April.</div>
      <div class="cp-note exam">Haemophilia is a disease in which blood does not clot properly because some clotting factors are missing.</div>
      <div class="cp-mnemonic">Seven for health, thirteen for Jallianwala, twenty-four for the panchayats.</div>
    `
  },
  18: {
    questext: "World Health Day on 7 April marks the establishment of the World Health Organization in which year?",
    options: ["1945", "1948", "1950", "1952"],
    correct: "2",
    exptext: "✅ The World Health Organization was established on 7 April 1948. 📌 The year 1948 is also the year after Independence. ❌ 1945 is tempting because the United Nations was founded that year, but the health body came later."
  },
  19: {
    questext: "National Panchayati Raj Day on 24 April is linked to which Constitutional Amendment Act?",
    options: ["Forty-second", "Forty-fourth", "Seventy-third", "Seventy-fourth"],
    correct: "3",
    exptext: "✅ The Seventy-third Constitutional Amendment Act gave constitutional status to village panchayats. 📌 Seventy-three for the village, seventy-four for the town. ❌ The Seventy-fourth Amendment is about municipalities, which are city bodies."
  },
  20: {
    questext: "Consider the following statements about days in April:\n1. Jallianwala Bagh Massacre Day is observed on 13 April.\n2. National Civil Services Day is observed on 24 April.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 2", "Only 1", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Only statement 1 is correct. National Civil Services Day is on 21 April, and 24 April is Panchayati Raj Day. 📌 Civil servants get 21, villages get 24. ❌ Statement 2 is a swap of two nearby dates."
  },
  21: {
    questext: "World Haemophilia Day on 17 April is about a disease in which blood does not clot properly. What is the reason?",
    options: ["The body lacks certain clotting factors", "The body lacks enough haemoglobin", "The body makes too many white cells", "The body lacks insulin"],
    correct: "1",
    exptext: "✅ In haemophilia, some clotting factors are missing, so blood does not clot properly. 📌 Think of a cut that keeps bleeding. ❌ Lack of haemoglobin is thalassemia, which is a different blood disease."
  },
  22: {
    type: "concept", icon: "🩹", accent: "#14b8a6", pauseTimer: true,
    title: "May",
    html: `
      <p class="cp-lead">May has the days of workers, nurses, technology and health. <u>Some of its days do not have a fixed date, because they fall on a weekday of the month.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/9.png" alt="Florence Nightingale portrait nurse lamp painting" data-caption="Florence Nightingale, the founder of modern nursing, who is called the Lady with the Lamp." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/10.png" alt="Rabindranath Tagore portrait white beard photo" data-caption="Rabindranath Tagore, the poet whose birth anniversary is remembered on 9 May." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">International Nurses Day is celebrated on 12 May because that is the birth date of Florence Nightingale, the founder of modern nursing. She was called the Lady with the Lamp because she walked through hospital wards at night with a lamp.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 May</td><td>International Labour Day; Maharashtra Day; Gujarat Day</td><td>Honours workers; two states were formed</td></tr><tr><td>3 May</td><td>World Press Freedom Day</td><td>Protects free news reporting</td></tr><tr><td>7 May</td><td>World Athletics Day</td><td>Celebrates track and field sports</td></tr><tr><td>8 May</td><td>World Red Cross Day; World Thalassemia Day</td><td>Thalassemia occurs when the body does not make enough haemoglobin</td></tr><tr><td>9 May</td><td>Rabindranath Tagore Jayanti</td><td>Birth anniversary of the poet</td></tr><tr><td>11 May</td><td>National Technology Day</td><td>Celebrates scientific progress</td></tr><tr><td>12 May</td><td>International Nurses Day</td><td>Birth date of Florence Nightingale</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>16 May</td><td>Buddha Jayanti or Buddha Purnima</td><td>Celebrates the birth of Gautama Buddha</td></tr><tr><td>17 May</td><td>World Telecommunication Day; World Hypertension Day</td><td>Two days share one date</td></tr><tr><td>18 May</td><td>International Museum Day</td><td>Promotes museums</td></tr><tr><td>21 May</td><td>National Anti-Terrorism Day; International Tea Day</td><td>Two days share one date</td></tr><tr><td>25 May</td><td>Thyroid Day</td><td>Spreads awareness about the thyroid gland</td></tr><tr><td>31 May</td><td>World Anti-Tobacco Day</td><td>Protects people from tobacco</td></tr></tbody></table>
      <p class="cp-lead">Four days follow a weekday rule. World Laughter Day is on the first Sunday of May, World Asthma Day is on the first Tuesday of May, and Mother's Day is on the second Sunday of May.</p>
      <div class="cp-note trap">Haemoglobin is the red substance in blood that carries oxygen. In thalassemia the body does not make enough of it, but in haemophilia the blood does not clot.</div>
      <div class="cp-note exam">World Asthma Day is on the first Tuesday of May, and Mother's Day is on the second Sunday. A question may ask for the rule, not the date.</div>
      <div class="cp-mnemonic">First Tuesday for breath, second Sunday for mother.</div>
    `
  },
  23: {
    questext: "International Nurses Day is celebrated on 12 May in honour of the birth of which person?",
    options: ["Clara Barton", "Mother Teresa", "Sarojini Naidu", "Florence Nightingale"],
    correct: "4",
    exptext: "✅ Florence Nightingale was born on 12 May 1820 and is called the founder of modern nursing. 📌 Nurse and Nightingale both start with N. ❌ Mother Teresa is tempting because she served the poor, but she is not linked to this date."
  },
  24: {
    questext: "World Anti-Tobacco Day is celebrated every year on which date?",
    options: ["31 May", "7 April", "5 June", "12 May"],
    correct: "1",
    exptext: "✅ World Anti-Tobacco Day is on 31 May. 📌 The last day of May is the day to quit. ❌ 7 April is World Health Day, which is tempting because the topic is also health."
  },
  25: {
    questext: "Consider the following statements about days in May:\n1. World Red Cross Day and World Thalassemia Day are both celebrated on 8 May.\n2. Mother's Day is celebrated on the second Sunday of May.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. Two health days share 8 May, and Mother's Day follows the second Sunday rule. 📌 Eight is for the Red Cross. ❌ Choosing only one statement is the common mistake."
  },
  26: {
    questext: "World Asthma Day is celebrated on which day of May?",
    options: ["The first Sunday", "The first Tuesday", "The second Sunday", "The last Thursday"],
    correct: "2",
    exptext: "✅ World Asthma Day is on the first Tuesday of May. 📌 Tuesday, take a breath. ❌ The first Sunday is World Laughter Day, which is tempting because both are early in the month."
  },
  27: {
    type: "concept", icon: "🧘", accent: "#84cc16", pauseTimer: true,
    title: "June",
    html: `
      <p class="cp-lead">June is the month of the environment, yoga, oceans and blood donors. <u>Learn the dates in order, starting with the Environment Day on 5 June.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/11.png" alt="International Yoga Day mass yoga session India photo" data-caption="A mass yoga session on International Yoga Day, which is celebrated on 21 June." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/12.png" alt="Prasanta Chandra Mahalanobis statistician portrait photo" data-caption="Prasanta Chandra Mahalanobis, whose birth anniversary is National Statistics Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">International Yoga Day on 21 June was declared by the United Nations in 2014 and was first celebrated in 2015. National Statistics Day on 29 June is the birth anniversary of Prasanta Chandra Mahalanobis, who is called the father of Indian statistics.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 June</td><td>World Milk Day</td><td>Celebrates milk as a food</td></tr><tr><td>2 June</td><td>Telangana Formation Day; International Sex Workers' Day</td><td>The state of Telangana was formed in 2014</td></tr><tr><td>5 June</td><td>World Environment Day</td><td>Protects nature</td></tr><tr><td>7 June</td><td>World Food Safety Day</td><td>Safe and clean food</td></tr><tr><td>8 June</td><td>World Oceans Day</td><td>Protects the oceans</td></tr><tr><td>12 June</td><td>World Day Against Child Labour</td><td>Stops work by children</td></tr><tr><td>14 June</td><td>World Blood Donor Day</td><td>Thanks the people who give blood</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>20 June</td><td>World Refugee Day</td><td>Supports people who had to leave their homes</td></tr><tr><td>21 June</td><td>International Yoga Day</td><td>Declared by the United Nations in 2014</td></tr><tr><td>23 June</td><td>International Olympic Day</td><td>Promotes sport</td></tr><tr><td>27 June</td><td>Micro, Small and Medium-sized Enterprises Day</td><td>Supports small business</td></tr><tr><td>29 June</td><td>National Statistics Day</td><td>Birth anniversary of Prasanta Chandra Mahalanobis</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix up 20 June and 21 June. Refugees are on 20 June, and yoga is on 21 June.</div>
      <div class="cp-note exam">Yoga Day is on 21 June, the longest day of the year in the northern half of the world. That helps to remember the date.</div>
      <div class="cp-mnemonic">Five for the Earth, twenty-one for the yoga mat.</div>
    `
  },
  28: {
    questext: "World Environment Day is celebrated every year on which date?",
    options: ["5 May", "21 June", "14 June", "5 June"],
    correct: "4",
    exptext: "✅ World Environment Day is celebrated on 5 June. 📌 Think of five fingers on a tree. ❌ 21 June is tempting because it is also a June day, but it belongs to yoga."
  },
  29: {
    questext: "National Statistics Day on 29 June is celebrated on the birth anniversary of which scientist?",
    options: ["Prasanta Chandra Mahalanobis", "Srinivasa Ramanujan", "Satyendra Nath Bose", "Harish-Chandra"],
    correct: "1",
    exptext: "✅ Prasanta Chandra Mahalanobis was born on 29 June 1893 and is called the father of Indian statistics. 📌 Mahalanobis equals Statistics. ❌ Srinivasa Ramanujan is tempting because he is linked to mathematics, but his day is 22 December."
  },
  30: {
    questext: "Consider the following statements about days in June:\n1. Telangana Formation Day is celebrated on 2 June.\n2. International Yoga Day is celebrated on 22 June.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 1 is correct. Yoga Day is on 21 June, not 22 June. 📌 Yoga on the twenty-first, water on 22 March. ❌ Statement 2 changes one number, which is a typical trap."
  },
  31: {
    questext: "Which of the following days is NOT celebrated in the month of June?",
    options: ["World Oceans Day", "World Refugee Day", "World Population Day", "World Food Safety Day"],
    correct: "3",
    exptext: "✅ World Population Day is celebrated on 11 July. 📌 Population comes in July with the doctors. ❌ World Refugee Day is a June day on 20 June, so it cannot be the answer."
  },
  32: {
    type: "concept", icon: "🐅", accent: "#f97316", pauseTimer: true,
    title: "July",
    html: `
      <p class="cp-lead">July has the days of doctors, population, the Kargil heroes and tigers. <u>Each of these four big days has a clear story, so learn the story and the date will follow.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/13.png" alt="Kargil War Memorial Dras Ladakh photo" data-caption="The Kargil War Memorial at Dras, built to honour the soldiers of 1999." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/14.png" alt="Bengal tiger in forest photo" data-caption="A Bengal tiger, the animal remembered on International Tiger Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Kargil Vijay Diwas on 26 July marks India's victory in the Kargil War of 1999. International Tiger Day on 29 July remembers the Saint Petersburg Declaration on Tiger Conservation, which was made on 29 July 2010 to raise awareness about tigers and the efforts to protect them.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 July</td><td>National Doctors' Day; National Postal Worker Day; Chartered Accountants Day</td><td>Three days share one date</td></tr><tr><td>11 July</td><td>World Population Day</td><td>The world population reached 5 billion on this day in 1987</td></tr><tr><td>26 July</td><td>Kargil Vijay Diwas</td><td>India won the Kargil War in 1999</td></tr><tr><td>28 July</td><td>World Hepatitis Day; Nature Conservation Day</td><td>Two days share one date</td></tr><tr><td>29 July</td><td>International Tiger Day</td><td>Saint Petersburg Declaration on Tiger Conservation, 2010</td></tr></tbody></table>
      <div class="cp-note trap">World Population Day is on 11 July because the world reached 5 billion people in 1987. The number is 5 billion, not 6 billion, and the year is 1987.</div>
      <div class="cp-note exam">Questions often ask about the Kargil year. The answer is 1999, and the war was fought in the mountains of Ladakh.</div>
      <div class="cp-mnemonic">One for doctors, eleven for people, twenty-six for Kargil.</div>
    `
  },
  33: {
    questext: "Kargil Vijay Diwas is celebrated on 26 July to mark the victory of India in the Kargil War in which year?",
    options: ["1962", "1965", "1971", "1999"],
    correct: "4",
    exptext: "✅ The Kargil War was fought in 1999, and India won it by 26 July. 📌 Kargil came at the end of the century. ❌ 1971 is tempting because it was the victory over Pakistan that created Bangladesh, but that was a different war."
  },
  34: {
    questext: "World Population Day on 11 July marks the day on which the world population reached 5 billion in which year?",
    options: ["1967", "1977", "1997", "1987"],
    correct: "4",
    exptext: "✅ The world reached 5 billion people on 11 July 1987. 📌 Remember: 5 billion in 1987. ❌ 1997 is tempting because it is close, but the number was reached a decade earlier."
  },
  35: {
    questext: "Consider the following statements about days in July:\n1. National Doctors' Day is celebrated on 1 July.\n2. International Tiger Day is celebrated on 29 July.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. Doctors' Day falls on 1 July, and Tiger Day falls on 29 July. 📌 July begins with doctors and ends with tigers. ❌ Choosing only one statement is the common mistake."
  },
  36: {
    questext: "Which of the following days is NOT celebrated in the month of July?",
    options: ["Kargil Vijay Diwas", "National Sports Day", "World Hepatitis Day", "International Tiger Day"],
    correct: "2",
    exptext: "✅ National Sports Day is celebrated on 29 August. 📌 Sports come in August with Major Dhyan Chand. ❌ World Hepatitis Day on 28 July is a July day, so it is not the answer."
  },
  37: {
    type: "concept", icon: "💥", accent: "#ef4444", pauseTimer: true,
    title: "August",
    html: `
      <p class="cp-lead">August is a month of remembrance. It holds the atomic bomb days, the Quit India Movement, Independence Day and National Sports Day. <u>Many questions ask which bomb fell on which city.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/15.png" alt="Hiroshima Atomic Bomb Dome memorial photo" data-caption="The Atomic Bomb Dome in Hiroshima, which stands as a memorial of the bombing of 1945." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/16.png" alt="Major Dhyan Chand hockey player statue photo" data-caption="A statue of Major Dhyan Chand, the hockey wizard whose birth anniversary is National Sports Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Hiroshima Day is on 6 August because on that day in 1945 an atomic bomb named Little Boy was dropped on Hiroshima in Japan. Nagasaki Day is on 9 August because on that day an atomic bomb named Fat Man was dropped on Nagasaki in Japan.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>6 August</td><td>Hiroshima Day</td><td>The bomb named Little Boy was dropped in 1945</td></tr><tr><td>7 August</td><td>National Handloom Day</td><td>Supports weavers</td></tr><tr><td>8 August</td><td>Quit India Movement Day</td><td>The Quit India Movement began in 1942</td></tr><tr><td>9 August</td><td>Nagasaki Day; International Day of the World's Indigenous Peoples</td><td>The bomb named Fat Man was dropped in 1945</td></tr><tr><td>12 August</td><td>International Youth Day; World Elephant Day</td><td>Two days share one date</td></tr><tr><td>13 August</td><td>World Organ Donation Day</td><td>Encourages people to donate organs</td></tr><tr><td>15 August</td><td>Independence Day of India; National Mourning Day of Bangladesh</td><td>Two countries remember on one date</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>16 August</td><td>Parsi New Year (Nowruz)</td><td>The new year of the Parsi community</td></tr><tr><td>19 August</td><td>World Humanitarian Day</td><td>Honours aid workers</td></tr><tr><td>20 August</td><td>World Mosquito Day; Sadbhavana Diwas</td><td>Two days share one date</td></tr><tr><td>26 August</td><td>Women's Equality Day</td><td>Marks equal rights for women</td></tr><tr><td>29 August</td><td>National Sports Day</td><td>Birth anniversary of Major Dhyan Chand</td></tr></tbody></table>
      <p class="cp-lead">Friendship Day is celebrated on the first Sunday of August, so its date changes every year.</p>
      <div class="cp-note trap">Do not swap the two bombs. Little Boy fell on Hiroshima on 6 August, and Fat Man fell on Nagasaki on 9 August.</div>
      <div class="cp-note exam">Sadbhavana Diwas on 20 August is the birth anniversary of Rajiv Gandhi, and it often appears together with World Mosquito Day.</div>
      <div class="cp-mnemonic">Hiroshima first, the little boy first; Nagasaki next, the fat man next.</div>
    `
  },
  38: {
    questext: "The atomic bomb dropped on Nagasaki on 9 August 1945 was named",
    options: ["Fat Man", "Little Boy", "Trinity", "Gadget"],
    correct: "1",
    exptext: "✅ The bomb dropped on Nagasaki was named Fat Man. 📌 Little Boy came first on Hiroshima, and Fat Man came second on Nagasaki. ❌ Little Boy is the tempting wrong option because it was the first bomb."
  },
  39: {
    questext: "National Sports Day on 29 August is celebrated on the birth anniversary of which sportsperson?",
    options: ["Milkha Singh", "Pullela Gopichand", "Major Dhyan Chand", "Abhinav Bindra"],
    correct: "3",
    exptext: "✅ Major Dhyan Chand was born on 29 August 1905, and he is remembered as the hockey wizard. 📌 Dhyan Chand equals hockey equals Sports Day. ❌ Milkha Singh is tempting because he is a famous runner, but he is not linked to this date."
  },
  40: {
    questext: "Consider the following statements about days in August:\n1. Hiroshima Day is celebrated on 9 August.\n2. Nagasaki Day is celebrated on 6 August.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "4",
    exptext: "✅ Neither is correct. Hiroshima Day is on 6 August, and Nagasaki Day is on 9 August. 📌 Hiroshima comes first, so it gets the earlier date. ❌ Both statements swap the dates, which is a favourite trap."
  },
  41: {
    questext: "National Handloom Day, which supports the weavers of India, is celebrated on which date?",
    options: ["6 August", "7 August", "8 August", "9 August"],
    correct: "2",
    exptext: "✅ National Handloom Day is celebrated on 7 August. 📌 Seven threads for the loom. ❌ 8 August is Quit India Movement Day, so it is the tempting wrong choice."
  },
  42: {
    type: "concept", icon: "🍎", accent: "#8b5cf6", pauseTimer: true,
    title: "September",
    html: `
      <p class="cp-lead">September has the days of teachers, literacy, Hindi, the ozone layer and tourism. <u>Two days are especially important: Teachers' Day and World Ozone Day.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/17.png" alt="Sarvepalli Radhakrishnan portrait second President of India photo" data-caption="Sarvepalli Radhakrishnan, whose birth anniversary is celebrated as Teachers' Day in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/18.png" alt="ozone hole Antarctica satellite image" data-caption="A satellite picture of the ozone hole above Antarctica." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Teachers' Day is on 5 September because that is the birth anniversary of Doctor Sarvepalli Radhakrishnan, the teacher who later became the President of India. World Ozone Day is on 16 September because the Montreal Protocol was signed on that day in 1987 at Montreal in Canada to protect the ozone layer.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 to 7 September</td><td>National Nutrition Week</td><td>Spreads awareness about healthy food</td></tr><tr><td>5 September</td><td>International Day of Charity; Teachers' Day</td><td>Birth anniversary of Sarvepalli Radhakrishnan</td></tr><tr><td>8 September</td><td>International Literacy Day</td><td>Promotes reading and writing</td></tr><tr><td>10 September</td><td>World Suicide Prevention Day</td><td>Spreads awareness and care</td></tr><tr><td>14 September</td><td>Hindi Diwas</td><td>Hindi was adopted as an official language of India in 1949</td></tr><tr><td>15 September</td><td>Engineer's Day in India; International Day of Democracy</td><td>Two days share one date</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>16 September</td><td>World Ozone Day</td><td>The Montreal Protocol was signed in 1987</td></tr><tr><td>21 September</td><td>International Day of Peace; World Alzheimer's Day</td><td>Two days share one date</td></tr><tr><td>22 September</td><td>Rose Day; World Rhino Day</td><td>Rose Day is for the welfare of cancer patients</td></tr><tr><td>27 September</td><td>World Tourism Day</td><td>Promotes travel</td></tr></tbody></table>
      <p class="cp-lead">Two days follow a weekday rule. World First Aid Day is on the second Saturday of September, and World Maritime Day is on the last Thursday of September.</p>
      <div class="cp-note trap">The 1987 agreement is the Montreal Protocol, not the Kyoto Protocol. Kyoto is about climate change, and Montreal is about the ozone layer.</div>
      <div class="cp-note exam">Hindi Diwas is on 14 September because Hindi was adopted as an official language of India on 14 September 1949, and the Constitution came into force later in 1950.</div>
      <div class="cp-mnemonic">Teachers on the fifth, Hindi on the fourteenth, ozone on the sixteenth.</div>
    `
  },
  43: {
    questext: "Teachers' Day in India is celebrated on 5 September on the birth anniversary of which person?",
    options: ["Sarvepalli Radhakrishnan", "Rajendra Prasad", "Zakir Husain", "Jawaharlal Nehru"],
    correct: "1",
    exptext: "✅ Sarvepalli Radhakrishnan was born on 5 September 1888, and he was a great teacher before he became the President. 📌 Radhakrishnan equals Teachers. ❌ Jawaharlal Nehru is tempting because his birth anniversary is Children's Day on 14 November."
  },
  44: {
    questext: "World Ozone Day on 16 September marks the signing of which agreement in 1987 to protect the ozone layer?",
    options: ["Kyoto Protocol", "Vienna Convention", "Paris Agreement", "Montreal Protocol"],
    correct: "4",
    exptext: "✅ The Montreal Protocol was signed in 1987 to stop the use of substances that harm the ozone layer. 📌 Montreal equals ozone. ❌ The Vienna Convention is tempting because it is also about ozone, but it came earlier, in 1985."
  },
  45: {
    questext: "Consider the following statements about days in September:\n1. Hindi Diwas is celebrated on 14 September.\n2. Hindi was adopted as an official language of India in 1949.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Both are correct. Hindi was adopted in 1949, and Hindi Diwas is celebrated on 14 September. 📌 The year 1949 is the year Hindi Diwas began. ❌ Choosing only one statement is the common mistake."
  },
  46: {
    questext: "World Tourism Day is celebrated every year on which date?",
    options: ["22 September", "21 September", "16 September", "27 September"],
    correct: "4",
    exptext: "✅ World Tourism Day is on 27 September. 📌 Think of a holiday on the twenty-seventh. ❌ 22 September is tempting because it is Rose Day and World Rhino Day, which are different days."
  },
  47: {
    type: "concept", icon: "🕊️", accent: "#06b6d4", pauseTimer: true,
    title: "October",
    html: `
      <p class="cp-lead">October holds the days of Gandhi, the Air Force, the girl child and national unity. <u>Learn these as a group of four big days: 2 October, 8 October, 24 October and 31 October.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/19.png" alt="Statue of Unity Sardar Vallabhbhai Patel Gujarat photo" data-caption="The Statue of Unity in Gujarat, built to honour Sardar Vallabhbhai Patel." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/20.png" alt="Indian Air Force Day flypast fighter jets photo" data-caption="Fighter jets of the Indian Air Force in formation on Air Force Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Rashtriya Ekta Diwas, also called National Unity Day, is on 31 October because that is the birth anniversary of Sardar Vallabhbhai Patel, the first Home Minister of India. He joined the many princely states into one India.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 October</td><td>International Day of Older Persons</td><td>Honours old people</td></tr><tr><td>2 October</td><td>Gandhi Jayanti; International Day of Non-Violence</td><td>Birth anniversary of Mahatma Gandhi</td></tr><tr><td>5 October</td><td>World Teachers' Day</td><td>Honours teachers across the world</td></tr><tr><td>8 October</td><td>Indian Air Force Day</td><td>Celebrates the Indian Air Force</td></tr><tr><td>9 October</td><td>World Postal Day</td><td>Marks the work of the post</td></tr><tr><td>10 October</td><td>World Mental Health Day</td><td>Spreads awareness about the mind</td></tr><tr><td>11 October</td><td>International Day of the Girl Child</td><td>Protects the rights of girls</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>13 October</td><td>International Day for Disaster Risk Reduction</td><td>Prepares people for disasters</td></tr><tr><td>17 October</td><td>International Day for the Eradication of Poverty</td><td>Fights poverty</td></tr><tr><td>20 October</td><td>World Statistics Day</td><td>Marks the value of data</td></tr><tr><td>24 October</td><td>United Nations Day; World Development Information Day</td><td>The United Nations came into being in 1945</td></tr><tr><td>31 October</td><td>Rashtriya Ekta Diwas</td><td>Birth anniversary of Sardar Vallabhbhai Patel</td></tr></tbody></table>
      <div class="cp-note trap">World Teachers' Day is on 5 October, but Teachers' Day in India is on 5 September. Only the month is different.</div>
      <div class="cp-note exam">Gandhi Jayanti on 2 October is also the International Day of Non-Violence, which the United Nations declared in 2007.</div>
      <div class="cp-mnemonic">Gandhi on the second, Air Force on the eighth, Patel on the thirty-first.</div>
    `
  },
  48: {
    questext: "National Unity Day on 31 October is celebrated on the birth anniversary of which leader?",
    options: ["Sardar Vallabhbhai Patel", "Jawaharlal Nehru", "Subhas Chandra Bose", "Bhagat Singh"],
    correct: "1",
    exptext: "✅ Sardar Vallabhbhai Patel was born on 31 October 1875 and was the first Home Minister of India. 📌 Patel joined the states, so he is the man of unity. ❌ Jawaharlal Nehru is tempting because he was the first Prime Minister, not the first Home Minister."
  },
  49: {
    questext: "Indian Air Force Day is celebrated every year on which date?",
    options: ["15 October", "1 October", "8 November", "8 October"],
    correct: "4",
    exptext: "✅ Indian Air Force Day is celebrated on 8 October. 📌 Eight is the shape of a loop in the sky. ❌ 1 October is tempting because it is also an October date, but it belongs to Older Persons."
  },
  50: {
    questext: "Consider the following statements:\n1. World Teachers' Day is celebrated on 5 October.\n2. Teachers' Day in India is celebrated on 5 October.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 1 is correct. Teachers' Day in India is on 5 September. 📌 The world is in October, India is in September. ❌ Statement 2 is wrong because the month is wrong."
  },
  51: {
    questext: "United Nations Day is celebrated every year on which date?",
    options: ["31 October", "2 October", "24 October", "1 October"],
    correct: "3",
    exptext: "✅ United Nations Day is on 24 October, because the organisation came into being on that day in 1945. 📌 Twenty-four for the world body. ❌ 2 October is tempting because it is also a day of peace, but it is the birth anniversary of Gandhi."
  },
  52: {
    type: "concept", icon: "📜", accent: "#d946ef", pauseTimer: true,
    title: "November",
    html: `
      <p class="cp-lead">November has the days of state formation, children, education and the Constitution. <u>The two biggest days are Children's Day on 14 November and Constitution Day on 26 November.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/21.png" alt="Jawaharlal Nehru with children photo" data-caption="Jawaharlal Nehru with children, whose birth anniversary is Children's Day." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/22.png" alt="Samvidhan Sadan Constitution Hall Parliament photo" data-caption="The Constitution Hall in New Delhi, where the Constitution of India was adopted." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Constitution Day is on 26 November because the Constitution of India was adopted on 26 November 1949. It came into force later, on 26 January 1950, which is Republic Day.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 November</td><td>Formation Day of eight states</td><td>Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, Punjab, Haryana, Chhattisgarh and Madhya Pradesh</td></tr><tr><td>6 November</td><td>International Day for Preventing the Exploitation of the Environment in War and Armed Conflict</td><td>Protects nature during war</td></tr><tr><td>7 November</td><td>Infant Protection Day; National Cancer Awareness Day</td><td>Two days share one date</td></tr><tr><td>11 November</td><td>National Education Day</td><td>Birth anniversary of Maulana Abul Kalam Azad</td></tr><tr><td>14 November</td><td>World Diabetes Day; Children's Day</td><td>Children's Day honours Jawaharlal Nehru</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>19 November</td><td>International Men's Day; World Toilet Day; National Integration Day</td><td>National Integration Day honours the birth anniversary of Indira Gandhi</td></tr><tr><td>25 November</td><td>International Day for the Elimination of Violence against Women</td><td>Ends violence against women</td></tr><tr><td>26 November</td><td>Constitution Day</td><td>The Constitution of India was adopted in 1949</td></tr><tr><td>29 November</td><td>International Day of Solidarity with the Palestinian People</td><td>Supports the Palestinian people</td></tr></tbody></table>
      <div class="cp-note trap">The Constitution was adopted on 26 November 1949 but came into force on 26 January 1950. Do not mix up the two years.</div>
      <div class="cp-note exam">Remember the eight states of 1 November by their regions: four in the south, two in the north and two in the centre.</div>
      <div class="cp-mnemonic">Fourteen for children, twenty-six for the Constitution.</div>
    `
  },
  53: {
    questext: "Constitution Day on 26 November marks the day on which the Constitution of India was adopted in which year?",
    options: ["1946", "1947", "1950", "1949"],
    correct: "4",
    exptext: "✅ The Constitution of India was adopted on 26 November 1949. 📌 Adopted in 1949, enforced in 1950. ❌ 1950 is tempting because that is the year it came into force, which is celebrated as Republic Day."
  },
  54: {
    questext: "Children's Day on 14 November is celebrated on the birth anniversary of which person?",
    options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Vallabhbhai Patel", "Maulana Abul Kalam Azad"],
    correct: "1",
    exptext: "✅ Jawaharlal Nehru was born on 14 November 1889 and loved children. 📌 Nehru is Chacha Nehru for children. ❌ Maulana Abul Kalam Azad is tempting because his day, National Education Day, is on 11 November."
  },
  55: {
    questext: "Consider the following statements about days in November:\n1. World Diabetes Day and Children's Day are both celebrated on 14 November.\n2. International Men's Day is celebrated on 19 December.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 1 is correct. International Men's Day is celebrated on 19 November, not in December. 📌 The nineteenth of November has three days. ❌ Statement 2 is a trap because the date is right but the month is wrong."
  },
  56: {
    questext: "Which of the following states was NOT formed on 1 November?",
    options: ["Kerala", "Haryana", "Gujarat", "Karnataka"],
    correct: "3",
    exptext: "✅ Gujarat was formed on 1 May 1960, which is why 1 May is Gujarat Day. 📌 Gujarat equals May. ❌ Haryana is tempting because it is a newer state, but it was formed on 1 November 1966."
  },
  57: {
    type: "concept", icon: "⚓", accent: "#3b82f6", pauseTimer: true,
    title: "December",
    html: `
      <p class="cp-lead">December has the days of the Navy, human rights, the victory of 1971 and the liberation of Goa. <u>The two most asked dates are 16 December for Vijay Diwas and 19 December for Goa Liberation Day.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/23.png" alt="Instrument of Surrender 1971 Dhaka Pakistan Army signing photo" data-caption="The surrender of the Pakistani army in Dhaka on 16 December 1971." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Important_Days/24.png" alt="Goa Liberation Day Panaji celebration photo" data-caption="Goa celebrates its liberation from Portuguese rule every year on 19 December." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <p class="cp-lead">Vijay Diwas is on 16 December because on that day in 1971 India won the war against Pakistan, and Bangladesh came into being. Goa Liberation Day is on 19 December because on that day in 1961, Operation Vijay freed Goa, Daman and Diu from Portuguese rule.</p>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>1 December</td><td>World AIDS Day</td><td>Spreads awareness about the disease</td></tr><tr><td>2 December</td><td>National Pollution Control Day; International Day for the Abolition of Slavery</td><td>Two days share one date</td></tr><tr><td>3 December</td><td>International Day of Persons with Disabilities</td><td>Supports people with disabilities</td></tr><tr><td>4 December</td><td>Indian Navy Day</td><td>Honours the Indian Navy</td></tr><tr><td>5 December</td><td>International Volunteer Day; World Soil Day</td><td>Two days share one date</td></tr><tr><td>7 December</td><td>Armed Forces Flag Day; International Civil Aviation Day</td><td>Two days share one date</td></tr><tr><td>9 December</td><td>International Anti-Corruption Day</td><td>Fights bribery</td></tr></tbody></table>
      <table><thead><tr><th>Date</th><th>Day</th><th>Reason or fact</th></tr></thead><tbody><tr><td>10 December</td><td>Human Rights Day</td><td>Marks human rights for all</td></tr><tr><td>11 December</td><td>International Mountain Day</td><td>Protects mountains</td></tr><tr><td>14 December</td><td>National Energy Conservation Day</td><td>Saves energy</td></tr><tr><td>16 December</td><td>Vijay Diwas</td><td>India won the war of 1971</td></tr><tr><td>18 December</td><td>Minorities Rights Day in India; International Migrants Day</td><td>Two days share one date</td></tr><tr><td>19 December</td><td>Goa Liberation Day</td><td>Operation Vijay in 1961</td></tr><tr><td>20 December</td><td>International Human Solidarity Day</td><td>Unity of all people</td></tr><tr><td>22 December</td><td>National Mathematics Day</td><td>Birth anniversary of Srinivasa Ramanujan</td></tr><tr><td>23 December</td><td>Kisan Diwas</td><td>Honours farmers</td></tr><tr><td>24 December</td><td>National Consumer Rights Day</td><td>Protects buyers</td></tr><tr><td>25 December</td><td>National Good Governance Day</td><td>Birth anniversary of Atal Bihari Vajpayee, who was born in 1924</td></tr><tr><td>26 December</td><td>Veer Bal Diwas</td><td>Honours the four sons of Guru Gobind Singh</td></tr></tbody></table>
      <div class="cp-note trap">Do not mix up Vijay Diwas on 16 December, which is about the war of 1971, with Kargil Vijay Diwas on 26 July, which is about 1999.</div>
      <div class="cp-note exam">Operation Vijay in 1961 freed Goa, Daman and Diu from Portuguese rule, and the same word "Vijay" is used for the Kargil operation too.</div>
      <div class="cp-mnemonic">Sixteen for the victory of 1971, nineteen for Goa, twenty-two for Ramanujan.</div>
    `
  },
  58: {
    questext: "Vijay Diwas on 16 December commemorates the victory of India over Pakistan in which year?",
    options: ["1971", "1965", "1962", "1999"],
    correct: "1",
    exptext: "✅ The war ended on 16 December 1971, and Bangladesh came into being. 📌 Seventy-one on the sixteenth. ❌ 1999 is tempting because of Kargil Vijay Diwas, but that day is 26 July."
  },
  59: {
    questext: "Goa Liberation Day is celebrated every year on which date?",
    options: ["16 December", "18 December", "20 December", "19 December"],
    correct: "4",
    exptext: "✅ Goa was freed from Portuguese rule through Operation Vijay on 19 December 1961. 📌 Nineteen for Goa. ❌ 16 December is tempting because it is Vijay Diwas, but it belongs to the war of 1971."
  },
  60: {
    questext: "Consider the following statements about days in December:\n1. National Mathematics Day is celebrated on 22 December.\n2. National Consumer Rights Day is celebrated on 23 December.\nWhich of the statements given above is correct?",
    options: ["Both 1 and 2", "Only 1", "Only 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 1 is correct. National Consumer Rights Day is on 24 December, and 23 December is Kisan Diwas. 📌 Consumer on twenty-four, farmer on twenty-three. ❌ Statement 2 is a trap because the dates are next to each other."
  },
  61: {
    questext: "Veer Bal Diwas on 26 December honours the extraordinary sacrifices of the four sons of which Sikh Guru?",
    options: ["Guru Nanak", "Guru Arjan", "Guru Gobind Singh", "Guru Tegh Bahadur"],
    correct: "3",
    exptext: "✅ Veer Bal Diwas honours the four sons of Guru Gobind Singh. 📌 Veer means brave and Bal means child. ❌ Guru Tegh Bahadur is tempting because he was Guru Gobind Singh's father, but the day is about the sons."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Important_Days/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "an elegant gold-lined wall calendar, a small globe, and a tricolour ribbon" },
  "images/General_Awareness/Static_GK/Important_Days/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Army Day parade Delhi Cantonment 15 January photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/1.png. a parade of soldiers on Army Day",
  "images/General_Awareness/Static_GK/Important_Days/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Swami Vivekananda Chicago 1893 portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/2.png. the famous portrait of Swami Vivekananda",
  "images/General_Awareness/Static_GK/Important_Days/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Chilika Lake Odisha Ramsar wetland birds photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/3.png. a large wetland with birds",
  "images/General_Awareness/Static_GK/Important_Days/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Chandrasekhara Venkata Raman Nobel Prize physicist portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/4.png. the portrait of the scientist",
  "images/General_Awareness/Static_GK/Important_Days/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Earth Hour city skyline lights switched off photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/5.png. a city skyline with lights turned off",
  "images/General_Awareness/Static_GK/Important_Days/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"house sparrow male bird perched photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/6.png. a house sparrow on a branch",
  "images/General_Awareness/Static_GK/Important_Days/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jallianwala Bagh memorial Amritsar well gate photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/7.png. the memorial garden in Amritsar",
  "images/General_Awareness/Static_GK/Important_Days/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"World Health Organization headquarters Geneva building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/8.png. the headquarters building",
  "images/General_Awareness/Static_GK/Important_Days/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Florence Nightingale portrait nurse lamp painting\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/9.png. the nurse who carried a lamp",
  "images/General_Awareness/Static_GK/Important_Days/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rabindranath Tagore portrait white beard photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/10.png. the poet in his old age",
  "images/General_Awareness/Static_GK/Important_Days/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"International Yoga Day mass yoga session India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/11.png. thousands of people doing yoga together",
  "images/General_Awareness/Static_GK/Important_Days/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Prasanta Chandra Mahalanobis statistician portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/12.png. the portrait of the statistician",
  "images/General_Awareness/Static_GK/Important_Days/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kargil War Memorial Dras Ladakh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/13.png. the memorial at Dras",
  "images/General_Awareness/Static_GK/Important_Days/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bengal tiger in forest photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/14.png. a tiger standing in a forest",
  "images/General_Awareness/Static_GK/Important_Days/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Hiroshima Atomic Bomb Dome memorial photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/15.png. the bombed building in Hiroshima",
  "images/General_Awareness/Static_GK/Important_Days/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Major Dhyan Chand hockey player statue photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/16.png. the statue of the hockey player",
  "images/General_Awareness/Static_GK/Important_Days/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sarvepalli Radhakrishnan portrait second President of India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/17.png. the portrait of the teacher and President",
  "images/General_Awareness/Static_GK/Important_Days/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"ozone hole Antarctica satellite image\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/18.png. a satellite picture of the ozone layer",
  "images/General_Awareness/Static_GK/Important_Days/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Statue of Unity Sardar Vallabhbhai Patel Gujarat photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/19.png. the tall statue of Sardar Patel",
  "images/General_Awareness/Static_GK/Important_Days/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian Air Force Day flypast fighter jets photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/20.png. fighter jets flying in formation",
  "images/General_Awareness/Static_GK/Important_Days/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jawaharlal Nehru with children photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/21.png. the first Prime Minister with children",
  "images/General_Awareness/Static_GK/Important_Days/22.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Samvidhan Sadan Constitution Hall Parliament photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/22.png. the old Parliament building",
  "images/General_Awareness/Static_GK/Important_Days/23.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Instrument of Surrender 1971 Dhaka Pakistan Army signing photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/23.png. the signing of the surrender document",
  "images/General_Awareness/Static_GK/Important_Days/24.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Goa Liberation Day Panaji celebration photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Important_Days/24.png. a celebration in Goa"
});

/* CHANGE LOG
   - January 10: World Hindi Day marks the first World Hindi Conference held in Nagpur in 1975. The earlier claim linking it to a speech at the United Nations General Assembly in 1949 was removed. Hindi was adopted as the official language of India on 14 September 1949.
   - December 25: Atal Bihari Vajpayee was born in 1924, not 1954 as printed earlier.
   - September 16: the 1987 agreement is the Montreal Protocol on Substances that Deplete the Ozone Layer, not a convention. The Vienna Convention is the earlier 1985 agreement.
   - September 14: World First Aid Day is on the second Saturday of September, so it is not a fixed date.
   - January 30: World Leprosy Eradication Day is observed in India on 30 January, which is also Martyrs' Day.
   - December and November: National Integration Day, in honour of the birth anniversary of Indira Gandhi, is celebrated on 19 November and not 19 December. Goa Liberation Day is on 19 December.
*/