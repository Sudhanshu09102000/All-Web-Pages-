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

/* Field: General_Awareness · Subject: Static_GK · Chapter: International_Organisations · 12 concept pages (+ overview) · 35 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🌍", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — International Organisations (Part 1: The United Nations)",
    thumb: {
      image: "images/General_Awareness/Static_GK/International_Organisations/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "STATIC GK",
      line2: "UNITED NATIONS",
      line3: "ORGANS & AGENCIES",
      badge: "PART 1",
      ribbon: "FACTS • TRICKS • QUESTIONS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "United Nations Organs & Programmes | Static GK for SSC CGL",
      altTitles: ["UN Security Council, General Assembly, ICJ in One Class", "UNICEF UNEP UNDP WFP Headquarters Trick"],
      description: "The United Nations is one of the most repeated topics in Static GK. In this class you learn it step by step, with simple words and small memory tricks.\n\n📌 IN THIS CLASS\n✅ United Nations: date, headquarters, languages\n✅ General Assembly, Security Council, Economic and Social Council\n✅ International Court of Justice, Trusteeship Council, Secretariat\n✅ UNICEF, UNEP, UNDP, UN-Habitat, World Food Programme\n✅ Exam-style practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 United Nations\n\n👍 Like, share, subscribe.\n\n#SSCCGL #StaticGK #UnitedNations",
      tags: ["united nations", "united nations static gk", "un general assembly", "un security council", "veto power", "international court of justice", "trusteeship council", "un secretariat", "unicef headquarters", "unep nairobi", "undp reports", "un habitat", "world food programme", "international organisations", "static gk for ssc cgl", "ssc cgl general awareness", "gk tricks", "important gk questions", "un organs", "banking railways defence gk", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "International Organisati"],
      hashtags: ["SSCCGL", "StaticGK", "UnitedNations"],
      thumbText: "UNITED NATIONS ORGANS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🌍 New class is live: United Nations and its six organs. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 United Nations",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the United Nations</u>. First we learn what the United Nations is, then its six main organs, and then its funds and programmes. Every fact is explained slowly, with a small memory trick.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>12</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>35</b><span>Questions</span></div>
        <div class="cp-stat"><b>~59 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>United Nations (UN)</b><br>When it started, where it sits, who began it and why it exists. We also learn its six official languages.</li>
        <li><b>UN General Assembly</b><br>The big meeting hall where every member country has one vote, and how its decisions are made.</li>
        <li><b>UN Security Council</b><br>The fifteen-member body that keeps world peace, and what the veto power really means.</li>
        <li><b>UN Economic and Social Council</b><br>The body that promotes economic and social cooperation, with its members and terms.</li>
        <li><b>UN International Court of Justice</b><br>The court of the United Nations, its city, its judges and the court that came before it.</li>
        <li><b>UN Trusteeship Council</b><br>Why this council stopped working, and which country's freedom ended its task.</li>
        <li><b>UN Secretariat</b><br>The office that runs daily work, led by the Secretary-General.</li>
        <li><b>UN Funds and Programmes</b><br>Five bodies that help children, the environment, poor countries, cities and hungry people: UNICEF, UNEP, UNDP, UN-Habitat and the World Food Programme.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short, plain explanation.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> General Awareness papers ask about the date, headquarters, members and head of each body again and again. Learning them as one connected family makes them much easier to remember.</div>
    `
  },
  2: {
    type: "concept", icon: "🌍", accent: "#3b82f6", pauseTimer: true,
    title: "United Nations (UN)",
    html: `
      <p class="cp-lead">The United Nations (UN) is a worldwide group of countries that work together to keep peace, protect human rights and help nations cooperate. <u>It was created on 24 October 1945</u>, soon after the Second World War ended.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/1.png" alt="United Nations headquarters New York Secretariat building photo" data-caption="The United Nations headquarters in New York, beside the East River." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Before the United Nations there was an earlier body with the same goal, called the League of Nations. It was formed by the Treaty of Versailles in 1919, but it could not stop the Second World War. So the world built a stronger organisation, and its plan was written at the United Nations Conference on International Organization in 1945.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Established</td><td>24 October 1945</td></tr><tr><td>Headquarters</td><td>New York, United States</td></tr><tr><td>Forerunner (earlier body)</td><td>League of Nations, formed by the Treaty of Versailles in 1919</td></tr><tr><td>Original signatories</td><td>50 countries, and Poland signed later</td></tr><tr><td>Total member countries</td><td>193</td></tr><tr><td>Logo</td><td>A globe held by olive branches</td></tr><tr><td>Term "United Nations" coined by</td><td>Franklin Delano Roosevelt</td></tr><tr><td>Secretary-General</td><td>António Guterres of Portugal</td></tr><tr><td>Official languages</td><td>Arabic, Chinese, English, French, Russian, Spanish</td></tr></tbody></table>
      <p class="cp-lead">The aim of the United Nations is to maintain international peace and security, to build friendly relations among nations and to achieve international cooperation. The globe on its logo stands for the whole world, and the olive branches are an old sign of peace.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/2.png" alt="The United Nations emblem: a blue circle with a white world globe in the centre, held by t" data-caption="The emblem of the United Nations: a globe held by olive branches, which stand for peace." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> Fifty-one countries started the United Nations in 1945, and today 193 countries belong to it. So 193 minus 51 means 142 countries joined later.</div>
      <div class="cp-note trap">Do not mix up the two bodies. The League of Nations came first, in 1919, and the United Nations came after the Second World War, in 1945. Also, the United Nations headquarters is in New York, but its court sits in The Hague.</div>
      <div class="cp-note exam">Questions often ask for the date (24 October 1945), the headquarters (New York) and the nationality of the Secretary-General (Portugal). Keep these three ready.</div>
      <div class="cp-mnemonic">The six official languages are already in alphabetical order: Arabic, Chinese, English, French, Russian, Spanish.</div>
    `
  },
  3: {
    questext: "On which date was the United Nations established?",
    options: ["24 October 1945", "26 June 1945", "10 January 1946", "15 October 1945"],
    correct: "1",
    exptext: "✅ The United Nations came into existence on 24 October 1945, which is celebrated as United Nations Day. 📌 Remember 24 October as the day the Charter came into force. ❌ 26 June 1945 is wrong because that is only the day the Charter was signed."
  },
  4: {
    questext: "The League of Nations, the forerunner of the United Nations, was formed by which treaty?",
    options: ["Treaty of Paris", "Treaty of Vienna", "Treaty of Versailles", "Treaty of Westphalia"],
    correct: "3",
    exptext: "✅ The League of Nations was created by the Treaty of Versailles in 1919, after the First World War. 📌 Versailles ended the First World War and began the League. ❌ The Treaty of Westphalia is wrong because it dates from 1648."
  },
  5: {
    questext: "Consider the following statements about the United Nations:\n1. The logo of the United Nations shows a globe surrounded by olive branches.\n2. The term \"United Nations\" was first used by Winston Churchill.\n3. Poland signed the Charter later and became the fifty-first original member.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 1 and 3", "Only 2 and 3", "1, 2 and 3"],
    correct: "2",
    exptext: "✅ Statements 1 and 3 are correct. The term was coined by Franklin Delano Roosevelt, not Winston Churchill. 📌 Roosevelt named it, and the globe with olive branches shows the world at peace. ❌ Choosing all three fails because statement 2 names the wrong person."
  },
  6: {
    questext: "Which of the following is NOT an official language of the United Nations?",
    options: ["Arabic", "Russian", "Spanish", "Hindi"],
    correct: "4",
    exptext: "✅ Hindi is not an official language. The six are Arabic, Chinese, English, French, Russian and Spanish. 📌 The six names are in alphabetical order, and Hindi does not fit anywhere in that list. ❌ Russian is wrong because it is on the official list."
  },
  7: {
    type: "concept", icon: "🏛️", accent: "#22c55e", pauseTimer: true,
    title: "UN General Assembly",
    html: `
      <p class="cp-lead">The General Assembly is the main discussion hall of the United Nations. <u>Every member country belongs to it</u>, and each country has one vote.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/3.png" alt="United Nations General Assembly Hall New York photo" data-caption="The General Assembly Hall in New York, where all member countries meet." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Important decisions need a two-thirds majority, which means at least two out of every three voting members must agree. All other decisions need only a simple majority, which means more than half of the voting members.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Members</td><td>All members of the United Nations</td></tr><tr><td>Major decisions</td><td>Two-thirds majority</td></tr><tr><td>Other decisions</td><td>Simple majority</td></tr><tr><td>Nature of decisions</td><td>Not binding on members</td></tr><tr><td>Budget</td><td>Approves the United Nations budget</td></tr><tr><td>Secretary-General</td><td>Appoints the Secretary-General</td></tr><tr><td>Method</td><td>Makes recommendations through resolutions</td></tr></tbody></table>
      <p class="cp-lead">Its decisions are not binding, which means the Assembly can request and recommend but cannot force a country to act. This is the biggest difference from the Security Council, whose decisions member countries must follow.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/4.png" alt="Two boxes side by side. Left box: Major decisions, with a bar showing two thirds filled. R" data-caption="Two kinds of voting: two-thirds for major decisions and a simple majority for the rest." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> If 150 countries vote, a major decision needs at least 100 votes, because that is two-thirds of 150. An ordinary decision needs only 76 votes, which is more than half.</div>
      <div class="cp-note trap">The General Assembly cannot order any country to do anything. Its resolutions are only recommendations, so a question that says "binding" is a trap.</div>
      <div class="cp-note exam">The Assembly approves the budget and appoints the Secretary-General, who is first recommended by the Security Council.</div>
    `
  },
  8: {
    questext: "Which principal organ of the United Nations includes all member countries?",
    options: ["Security Council", "General Assembly", "Economic and Social Council", "Trusteeship Council"],
    correct: "2",
    exptext: "✅ Every member country of the United Nations belongs to the General Assembly and has one vote. 📌 Think of \"General\" as meaning everyone. ❌ The Security Council is wrong because it has only fifteen members."
  },
  9: {
    questext: "A major decision in the United Nations General Assembly needs which kind of majority?",
    options: ["Simple majority", "Three-fourths majority", "Votes of all members", "Two-thirds majority"],
    correct: "4",
    exptext: "✅ Major decisions need a two-thirds majority, while all other decisions need only a simple majority. 📌 A bigger decision needs a bigger majority. ❌ A simple majority is wrong because it is enough only for ordinary matters."
  },
  10: {
    questext: "Consider the following statements about the United Nations General Assembly:\n1. It approves the budget of the United Nations.\n2. Its resolutions are binding on all member countries.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The Assembly approves the budget, but its resolutions are only recommendations. 📌 The Assembly advises, and the Security Council decides. ❌ Statement 2 fails because the Assembly cannot force any country."
  },
  11: {
    type: "concept", icon: "🛡️", accent: "#ef4444", pauseTimer: true,
    title: "UN Security Council",
    html: `
      <p class="cp-lead">The Security Council is the organ whose main duty is to keep peace in the world. <u>It has 15 members in total</u>: five permanent and ten non-permanent.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/5.png" alt="United Nations Security Council chamber New York photo" data-caption="The Security Council chamber at United Nations headquarters in New York." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Type</th><th>Number</th><th>Details</th></tr></thead><tbody><tr><td>Permanent members</td><td>5</td><td>United Kingdom, France, China, United States, Russia, all with veto power</td></tr><tr><td>Non-permanent members</td><td>10</td><td>Elected for a two-year term; originally there were 6</td></tr></tbody></table>
      <p class="cp-lead">Veto power means that if even one permanent member votes against a proposal, the proposal fails, even when every other member agrees. The ten elected members have no veto.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/6.png" alt="Five round badges in a row labelled United Kingdom, France, China, United States, Russia, " data-caption="Five permanent members hold the veto; ten elected members serve two years without it." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Two records are asked often. India has been a non-permanent member 8 times, and Japan has been elected as a non-permanent member more times than any other country.</p>
      <div class="cp-example"><b>Example:</b> Suppose 14 members vote yes, but one permanent member votes no. The proposal still fails, because that single no is a veto.</div>
      <div class="cp-note trap">Do not say that all fifteen members have a veto. Only the five permanent members have it.</div>
      <div class="cp-note exam">The number of non-permanent seats was originally six, and it became ten in 1965. That is why the total moved from eleven to fifteen.</div>
    `
  },
  12: {
    questext: "How many members does the United Nations Security Council have in total?",
    options: ["11", "13", "15", "21"],
    correct: "3",
    exptext: "✅ The Council has fifteen members: five permanent and ten non-permanent. 📌 Five plus ten gives fifteen. ❌ Eleven is wrong because that was the old strength, when only six members were elected."
  },
  13: {
    questext: "Which of the following countries is NOT a permanent member of the United Nations Security Council?",
    options: ["Japan", "France", "Russia", "China"],
    correct: "1",
    exptext: "✅ Japan is not permanent. The five permanent members are the United States, the United Kingdom, France, Russia and China. 📌 Japan is known for being elected the most times, not for being permanent. ❌ France is wrong because it holds a veto."
  },
  14: {
    questext: "Consider the following statements about the United Nations Security Council:\n1. The five permanent members hold veto power.\n2. Non-permanent members are elected for a two-year term.\n3. Originally the Council had six non-permanent members.\nWhich of the statements given above are correct?",
    options: ["Only 1", "Only 1 and 2", "Only 2 and 3", "1, 2 and 3"],
    correct: "4",
    exptext: "✅ All three statements are correct. 📌 Veto for five, two years for ten, and six at the start. ❌ Rejecting statement 3 is wrong because the Council began with six elected members and grew to ten later."
  },
  15: {
    questext: "Which country has been elected as a non-permanent member of the Security Council the most number of times?",
    options: ["India", "Japan", "Germany", "Pakistan"],
    correct: "2",
    exptext: "✅ Japan has been elected more times than any other country. India has served eight times, which is fewer. 📌 India eight, Japan the most. ❌ India is wrong because its eight terms are still behind Japan's count."
  },
  16: {
    type: "concept", icon: "📈", accent: "#f59e0b", pauseTimer: true,
    title: "UN Economic and Social Council",
    html: `
      <p class="cp-lead">The Economic and Social Council is the organ that looks after the world's economic and social needs. <u>Its job is to promote international economic and social cooperation.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/7.png" alt="A hub-and-spoke picture. Centre circle: Economic and Social Council. Three spokes: Economi" data-caption="The Council in the centre, linking economic cooperation, social cooperation and specialised agencies." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Think of it as the planning table for development. When countries want to work together on trade, jobs, health or education, this council is the place where such ideas are discussed.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Full name</td><td>United Nations Economic and Social Council</td></tr><tr><td>Main work</td><td>Promotes international economic and social cooperation</td></tr><tr><td>Number of members</td><td>54</td></tr><tr><td>Term of members</td><td>Three years</td></tr><tr><td>Who elects the members</td><td>The General Assembly (some members retire and new ones are elected each year)</td></tr></tbody></table>
      <p class="cp-lead">Compare the numbers carefully. The Security Council has 15 members who serve for two years, while this council has 54 members who serve for three years.</p>
      <div class="cp-example"><b>Example:</b> A country that wins a seat on this council is a member for three years. A country that wins a non-permanent seat on the Security Council stays for only two years.</div>
      <div class="cp-note trap">The Economic and Social Council does not decide legal disputes and does not keep peace. Those jobs belong to the International Court of Justice and the Security Council.</div>
      <div class="cp-note exam">The numbers 54 and three years are the two facts that questions usually test.</div>
    `
  },
  17: {
    questext: "How many members does the United Nations Economic and Social Council have?",
    options: ["15", "27", "54", "193"],
    correct: "3",
    exptext: "✅ The council has fifty-four members. 📌 Remember it as the large council: 54 seats against only 15 for the Security Council. ❌ Fifteen is wrong because that is the strength of the Security Council."
  },
  18: {
    questext: "Consider the following statements about the United Nations Economic and Social Council:\n1. Its members are elected for a term of three years.\n2. It mainly decides legal disputes between countries.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. Legal disputes are handled by the International Court of Justice. 📌 Economic and social work belongs here, and legal work belongs to the court. ❌ Statement 2 is wrong because this council promotes economic and social cooperation."
  },
  19: {
    type: "concept", icon: "⚖️", accent: "#8b5cf6", pauseTimer: true,
    title: "UN International Court of Justice",
    html: `
      <p class="cp-lead">The International Court of Justice is the judicial organ of the United Nations, which means it is the part that gives legal judgments. <u>It settles legal disputes between countries.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/8.png" alt="Peace Palace The Hague International Court of Justice building photo" data-caption="The Peace Palace in The Hague, where the International Court of Justice sits." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">It is the only principal organ of the United Nations that is not in New York. It sits in The Hague, a city in the Netherlands.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Role</td><td>Judicial organ of the United Nations</td></tr><tr><td>Location</td><td>The Hague, Netherlands</td></tr><tr><td>Number of judges</td><td>15</td></tr><tr><td>Term of judges</td><td>Nine years</td></tr><tr><td>Predecessor</td><td>Permanent Court of International Justice, established in 1920 under the League of Nations</td></tr></tbody></table>
      <p class="cp-lead">A predecessor is the body that came before. The Permanent Court of International Justice worked under the League of Nations, and when the United Nations was created, the International Court of Justice took its place as its successor.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/9.png" alt="A simple timeline in two boxes joined by an arrow. Left box: 1920, Permanent Court of Inte" data-caption="The earlier court of 1920 was replaced by the International Court of Justice." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> If two countries cannot agree on where their border runs, they can take the question to this court. Fifteen judges listen to both sides and give a legal judgment.</div>
      <div class="cp-note trap">Do not place this court in New York or Geneva. Its city is The Hague.</div>
      <div class="cp-note exam">Remember the two numbers in order: 15 judges and 9 years.</div>
    `
  },
  20: {
    questext: "The International Court of Justice is located in which city?",
    options: ["New York", "The Hague", "Geneva", "Vienna"],
    correct: "2",
    exptext: "✅ The court sits in The Hague, Netherlands, and it is the only principal organ not based in New York. 📌 Link \"Hague\" with law and justice. ❌ Geneva is wrong because it hosts many agencies but not this court."
  },
  21: {
    questext: "How many judges does the International Court of Justice have, and for how many years are they elected?",
    options: ["9 judges for 15 years", "15 judges for 5 years", "12 judges for 9 years", "15 judges for 9 years"],
    correct: "4",
    exptext: "✅ Fifteen judges are elected for nine-year terms. 📌 The numbers come in this order: fifteen, then nine. ❌ The first option is wrong because it swaps the two numbers."
  },
  22: {
    questext: "Which earlier court was the predecessor of the International Court of Justice?",
    options: ["International Criminal Court", "Permanent Court of Arbitration", "Permanent Court of International Justice", "European Court of Justice"],
    correct: "3",
    exptext: "✅ The Permanent Court of International Justice, set up in 1920 under the League of Nations, was succeeded by the International Court of Justice. 📌 Permanent Court first, International Court next. ❌ The Permanent Court of Arbitration is wrong because it is a separate body."
  },
  23: {
    type: "concept", icon: "🔒", accent: "#14b8a6", pauseTimer: true,
    title: "UN Trusteeship Council",
    html: `
      <p class="cp-lead">The Trusteeship Council was made to look after territories that were not yet ready to govern themselves. <u>It has been suspended since 1 November 1994.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/10.png" alt="A simple timeline with two points. Left: 1945, Trusteeship Council created. Right: 1 Novem" data-caption="From 1945 to 1994: the Council worked until the last territory became independent." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">These territories were called trust territories. The council watched over them until each one became independent. When Palau gained independence in 1994, no trust territory was left, so the council suspended its work.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Purpose</td><td>Supervise trust territories until they become independent</td></tr><tr><td>Last trust territory</td><td>Palau</td></tr><tr><td>Date of suspension</td><td>1 November 1994</td></tr><tr><td>Reason</td><td>Palau became independent, so no territory was left to supervise</td></tr></tbody></table>
      <p class="cp-lead">Suspended means the council still exists on paper but does not meet to do any work, because it has nothing left to do.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/11.png" alt="Palau Rock Islands aerial view photo" data-caption="The Rock Islands of Palau, the last territory under the Trusteeship Council." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A teacher's job is over when the last student has passed. In the same way, the council's job ended when the last trust territory, Palau, became free.</div>
      <div class="cp-note trap">Suspended does not mean the council was abolished. It stays among the six principal organs of the United Nations.</div>
      <div class="cp-note exam">Remember two facts: the date 1 November 1994 and the name Palau.</div>
    `
  },
  24: {
    questext: "The Trusteeship Council of the United Nations suspended its work on 1 November 1994 after the independence of which territory?",
    options: ["Palau", "Namibia", "Samoa", "Nauru"],
    correct: "1",
    exptext: "✅ Palau was the last trust territory, and its independence ended the council's work. 📌 Palau was the last one left. ❌ Namibia is tempting, but it became independent in 1990 and was not a trust territory."
  },
  25: {
    questext: "Which principal organ of the United Nations has suspended its operations?",
    options: ["Secretariat", "Economic and Social Council", "International Court of Justice", "Trusteeship Council"],
    correct: "4",
    exptext: "✅ The Trusteeship Council has been suspended since 1 November 1994. 📌 No trust territories left means no work left. ❌ The Economic and Social Council is wrong because it still works."
  },
  26: {
    type: "concept", icon: "🗂️", accent: "#ec4899", pauseTimer: true,
    title: "UN Secretariat",
    html: `
      <p class="cp-lead">The Secretariat is the office staff of the United Nations. <u>It is headed by the Secretary-General</u>, who is appointed for a five-year term.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/12.png" alt="A tree diagram. Top box: Secretary-General, 5-year term. Below, three boxes: Implements Un" data-caption="The Secretary-General at the top, with the three main tasks of the Secretariat below." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">While the other organs discuss and decide, the Secretariat carries the decisions into action. It also runs peacekeeping operations, which send soldiers and police to help keep peace in troubled areas.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Head</td><td>Secretary-General</td></tr><tr><td>Term</td><td>Five years</td></tr><tr><td>First task</td><td>Implements United Nations policies</td></tr><tr><td>Second task</td><td>Administers peacekeeping operations</td></tr><tr><td>Third task</td><td>Prepares reports</td></tr><tr><td>Current head</td><td>António Guterres of Portugal, whose second term ends on 31 December 2026</td></tr></tbody></table>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/13.png" alt="United Nations peacekeepers blue helmets photo" data-caption="United Nations peacekeepers in light-blue helmets, working under the Secretariat." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> The General Assembly passes a resolution asking for help for a flooded region. The Secretariat then plans the help, sends the staff and writes the report on how it went.</div>
      <div class="cp-note trap">The Secretariat does not pass resolutions and does not settle legal disputes. It only carries out and reports.</div>
      <div class="cp-note exam">Five years is the term of the Secretary-General, and Portugal is the home country of António Guterres.</div>
    `
  },
  27: {
    questext: "For how many years is the Secretary-General of the United Nations appointed?",
    options: ["3", "5", "7", "9"],
    correct: "2",
    exptext: "✅ The Secretary-General is appointed for five years. 📌 Five years, and the same person may serve a second term. ❌ Nine years is wrong because that is the term of the judges of the International Court of Justice."
  },
  28: {
    questext: "Which of the following is a function of the United Nations Secretariat?",
    options: ["Passing binding resolutions", "Deciding disputes between countries", "Administering peacekeeping operations", "Supervising trust territories"],
    correct: "3",
    exptext: "✅ The Secretariat implements policies, runs peacekeeping operations and prepares reports. 📌 It is the office staff of the United Nations. ❌ Deciding disputes is wrong because that is the job of the International Court of Justice."
  },
  29: {
    questext: "António Guterres, the ninth Secretary-General of the United Nations, is a citizen of which country?",
    options: ["Portugal", "Spain", "Brazil", "South Korea"],
    correct: "1",
    exptext: "✅ António Guterres is from Portugal. 📌 Portugal is the answer asked most often. ❌ South Korea is wrong because Ban Ki-moon, an earlier Secretary-General, was from there."
  },
  30: {
    type: "concept", icon: "🧒", accent: "#06b6d4", pauseTimer: true,
    title: "United Nations Children's Fund (UNICEF)",
    html: `
      <p class="cp-lead">The United Nations Children's Fund (UNICEF) works to give children around the world food, health care and a chance to learn. <u>It was established on 11 December 1946.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/14.png" alt="UNICEF logo children vaccination photo" data-caption="A health worker vaccinating a child in a programme supported by UNICEF." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Established</td><td>11 December 1946</td></tr><tr><td>Headquarters</td><td>New York, United States</td></tr><tr><td>Objective</td><td>Provide humanitarian aid to children worldwide</td></tr><tr><td>Key focus</td><td>Child nutrition, education, immunization</td></tr></tbody></table>
      <p class="cp-lead">Humanitarian aid means help given to people in need, such as food or medicine. Immunization means giving vaccines so that children do not fall ill from deadly diseases.</p>
      <p class="cp-lead">Its first name was the United Nations International Children's Emergency Fund. The words "International" and "Emergency" were dropped in 1953, but the short form UNICEF stayed the same.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/15.png" alt="Three round icons in a row: a bowl of food labelled Nutrition, an open book labelled Educa" data-caption="The three main areas of UNICEF work: nutrition, education and immunization." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A village has many children who are weak from hunger and miss school. UNICEF would help with food, with school supplies and with vaccines.</div>
      <div class="cp-note trap">Do not confuse UNICEF with the World Health Organization. UNICEF is for children and sits in New York, while the World Health Organization looks after health for everyone and sits in Geneva.</div>
      <div class="cp-note exam">Date, city and focus areas are the three tested points.</div>
    `
  },
  31: {
    questext: "The headquarters of the United Nations Children's Fund (UNICEF) is located in which city?",
    options: ["Geneva", "Rome", "Nairobi", "New York"],
    correct: "4",
    exptext: "✅ UNICEF's headquarters is in New York, United States. 📌 UNICEF shares its city with the United Nations headquarters. ❌ Geneva is wrong because it hosts agencies such as the World Health Organization."
  },
  32: {
    questext: "The United Nations Children's Fund (UNICEF) was established on which date?",
    options: ["24 October 1945", "11 December 1946", "5 June 1972", "7 April 1948"],
    correct: "2",
    exptext: "✅ UNICEF was set up on 11 December 1946. 📌 Eleven December, forty-six. ❌ 7 April 1948 is wrong because that is the date of the World Health Organization."
  },
  33: {
    questext: "Child nutrition, education and immunization are the key focus areas of which body?",
    options: ["United Nations Development Programme", "United Nations Environment Programme", "United Nations Children's Fund", "World Food Programme"],
    correct: "3",
    exptext: "✅ These three areas are the focus of the United Nations Children's Fund. 📌 Nutrition, education and immunization all build a healthy childhood. ❌ The World Food Programme is wrong because it fights hunger for all people, not only children."
  },
  34: {
    type: "concept", icon: "🌿", accent: "#84cc16", pauseTimer: true,
    title: "United Nations Environment Programme (UNEP)",
    html: `
      <p class="cp-lead">The United Nations Environment Programme (UNEP) is the main body of the United Nations that cares for nature and the climate. <u>It was founded in 1972</u> by the General Assembly, after the Stockholm Conference.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/16.png" alt="United Nations Office at Nairobi Gigiri complex photo" data-caption="The United Nations campus in Nairobi, Kenya, home of UNEP." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Established</td><td>1972 (the Stockholm Conference was held in June 1972)</td></tr><tr><td>Headquarters</td><td>Nairobi, Kenya</td></tr><tr><td>Founded by</td><td>United Nations General Assembly at the Stockholm Conference</td></tr><tr><td>Joint creation</td><td>UNEP and the World Meteorological Organization created the Intergovernmental Panel on Climate Change in 1988</td></tr></tbody></table>
      <p class="cp-lead">The Intergovernmental Panel on Climate Change is a group of scientists who study how the climate is changing. It was created in 1988 by two bodies working together, UNEP and the World Meteorological Organization.</p>
      <p class="cp-lead">The Stockholm Conference was the first big world meeting about the human environment, and that is why 5 June, the date it began, is celebrated as World Environment Day.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/17.png" alt="A Venn-style picture. Two overlapping circles: left United Nations Environment Programme, " data-caption="Two bodies together created the Intergovernmental Panel on Climate Change in 1988." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> When a question asks which body studies climate change using scientists, the link to remember is UNEP plus the World Meteorological Organization, which makes the Intergovernmental Panel on Climate Change.</div>
      <div class="cp-note trap">Do not place UNEP in New York. Its headquarters is in Nairobi, Kenya.</div>
      <div class="cp-note exam">Nairobi, 1972 and the Stockholm Conference form one chain of facts.</div>
    `
  },
  35: {
    questext: "The United Nations Environment Programme has its headquarters in which city?",
    options: ["Nairobi", "New York", "Rome", "Geneva"],
    correct: "1",
    exptext: "✅ UNEP is based in Nairobi, Kenya. 📌 UNEP and UN-Habitat share the city of Nairobi. ❌ New York is wrong because it hosts UNICEF and the United Nations Development Programme."
  },
  36: {
    questext: "The Intergovernmental Panel on Climate Change was created in 1988 by which two bodies together?",
    options: ["United Nations Development Programme and World Bank", "World Health Organization and Food and Agriculture Organization", "United Nations Environment Programme and World Meteorological Organization", "International Monetary Fund and World Bank"],
    correct: "3",
    exptext: "✅ The Intergovernmental Panel on Climate Change was created by the United Nations Environment Programme and the World Meteorological Organization. 📌 Environment plus weather makes climate. ❌ The first option is wrong because neither body studies the weather."
  },
  37: {
    questext: "The United Nations Environment Programme was established after which conference?",
    options: ["Rio Earth Summit", "Stockholm Conference", "Kyoto Conference", "Paris Conference"],
    correct: "2",
    exptext: "✅ UNEP was founded in 1972 after the Stockholm Conference on the human environment. 📌 Stockholm and 1972 go together. ❌ The Rio Earth Summit is wrong because it was held in 1992, twenty years later."
  },
  38: {
    type: "concept", icon: "📊", accent: "#f97316", pauseTimer: true,
    title: "United Nations Development Programme (UNDP)",
    html: `
      <p class="cp-lead">The United Nations Development Programme (UNDP) helps countries become richer, fairer and healthier. <u>It was established in 1965</u> and its headquarters is in New York.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/18.png" alt="Three report cards side by side labelled Human Development Report, Gender Inequality Index" data-caption="Three well-known reports linked with the United Nations Development Programme." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Its key focus is poverty eradication, inclusive growth, reducing inequalities and achieving the Sustainable Development Goals. Inclusive growth means growth that reaches every person, not only a few.</p>
      <table><thead><tr><th>Report or index</th><th>What it shows</th></tr></thead><tbody><tr><td>Human Development Report</td><td>How well countries are doing in health, education and income</td></tr><tr><td>Gender Inequality Index</td><td>How unequal women and men are in a country</td></tr><tr><td>Global Multidimensional Poverty Index</td><td>How many people are poor in many ways, not only in income</td></tr></tbody></table>
      <p class="cp-lead">The word "multidimensional" means having many sides. A person can be poor because of low income, but also because of poor health or little schooling, and this index counts all of them.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/19.png" alt="Human Development Report cover United Nations Development Programme" data-caption="A cover of the Human Development Report, published by the United Nations Development Programme." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> Two countries may earn the same income, but the one with better schools and health care scores higher in the Human Development Report.</div>
      <div class="cp-note trap">The World Bank publishes the World Development Report. The Human Development Report belongs to UNDP.</div>
      <div class="cp-note exam">The three reports are asked often, and so is the year 1965.</div>
    `
  },
  39: {
    questext: "The Human Development Report is published by which organisation?",
    options: ["United Nations Children's Fund", "World Bank", "United Nations Environment Programme", "United Nations Development Programme"],
    correct: "4",
    exptext: "✅ The Human Development Report is published by the United Nations Development Programme. 📌 D for Development, D for Development. ❌ The World Bank is tempting, but it publishes the World Development Report."
  },
  40: {
    questext: "The United Nations Development Programme was established in which year?",
    options: ["1965", "1972", "1946", "1977"],
    correct: "1",
    exptext: "✅ The United Nations Development Programme was established in 1965. 📌 Sixty-five: UNDP and the Security Council expansion share the year. ❌ 1972 is wrong because that is the year of UNEP."
  },
  41: {
    questext: "Consider the following statements about the United Nations Development Programme:\n1. The Human Development Report is released by the World Bank.\n2. The Gender Inequality Index is among the reports linked with it.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. The Human Development Report comes from the United Nations Development Programme, not the World Bank. 📌 Human development belongs to UNDP. ❌ Statement 1 fails because the World Bank issues a different report."
  },
  42: {
    type: "concept", icon: "🏙️", accent: "#a855f7", pauseTimer: true,
    title: "United Nations Human Settlements Programme (UN-Habitat)",
    html: `
      <p class="cp-lead">The United Nations Human Settlements Programme (UN-Habitat) works on towns, cities and housing. <u>It was established in 1977.</u> A human settlement is any place where people live, from a village to a big city.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/20.png" alt="A city picture with simple buildings, a road, a water tap and a tree. Labels: Housing, Roa" data-caption="A city with housing, roads, clean water and green space, the concerns of UN-Habitat." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Full name</td><td>United Nations Human Settlements Programme</td></tr><tr><td>Short form</td><td>UN-Habitat</td></tr><tr><td>Established</td><td>1977</td></tr><tr><td>Headquarters</td><td>Nairobi, Kenya</td></tr></tbody></table>
      <p class="cp-lead">Its aim is to help towns and cities grow in a safe, clean and fair way, so that every family has a decent home.</p>
      <p class="cp-lead">Notice that the headquarters of UN-Habitat and UNEP are both in Nairobi, Kenya, so this is one city to remember for two bodies.</p>
      <div class="cp-example"><b>Example:</b> A fast-growing city has many families living in crowded places without clean water. UN-Habitat is the body that works to improve housing and basic services there.</div>
      <div class="cp-note trap">Do not place UN-Habitat in New York or Geneva. The answer is Nairobi.</div>
      <div class="cp-note exam">Nairobi plus 1977 are the two answers. The year 1977 is different from 1972, the year of UNEP.</div>
    `
  },
  43: {
    questext: "The United Nations Human Settlements Programme (UN-Habitat) has its headquarters in which city?",
    options: ["Geneva", "Rome", "Nairobi", "Vienna"],
    correct: "3",
    exptext: "✅ UN-Habitat is headquartered in Nairobi, Kenya. 📌 It shares Nairobi with UNEP. ❌ Rome is wrong because it hosts the World Food Programme."
  },
  44: {
    questext: "The United Nations Human Settlements Programme (UN-Habitat) was established in which year?",
    options: ["1946", "1965", "1972", "1977"],
    correct: "4",
    exptext: "✅ UN-Habitat was established in 1977. 📌 Seventy-seven for settlements. ❌ 1972 is wrong because that is the year of the United Nations Environment Programme."
  },
  45: {
    type: "concept", icon: "🍚", accent: "#e11d48", pauseTimer: true,
    title: "World Food Programme (WFP)",
    html: `
      <p class="cp-lead">The World Food Programme (WFP) is the food-aid body of the United Nations. <u>It was established in 1961</u> and its headquarters is in Rome, Italy.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/International_Organisations/21.png" alt="World Food Programme food distribution photo" data-caption="The World Food Programme giving out food to people who face hunger." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">Its work is to fight hunger by bringing food to people hit by war, floods, drought or poverty. It is one of the few United Nations bodies that has won the Nobel Peace Prize.</p>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Established</td><td>1961</td></tr><tr><td>Headquarters</td><td>Rome, Italy</td></tr><tr><td>Main work</td><td>Food assistance and the fight against hunger</td></tr><tr><td>Honour</td><td>Nobel Peace Prize in 2020</td></tr></tbody></table>
      <p class="cp-lead">A Nobel Peace Prize is a world-famous award given each year for work that supports peace. The World Food Programme received it in 2020 because hunger is one of the main causes of conflict.</p>
      <div class="cp-example"><b>Example:</b> After a flood destroys the crops of a region, the World Food Programme can bring rice, pulses and oil to the families who have lost their food.</div>
      <div class="cp-note trap">Rome is the answer, not Geneva and not New York. Remember Rome and food together.</div>
      <div class="cp-note exam">The year 1961 and the Nobel Peace Prize of 2020 are the two facts that questions often use.</div>
    `
  },
  46: {
    questext: "The World Food Programme won the Nobel Peace Prize in which year?",
    options: ["2020", "2019", "2018", "2021"],
    correct: "1",
    exptext: "✅ The World Food Programme won the Nobel Peace Prize in 2020 for its fight against hunger. 📌 Twenty-twenty for food. ❌ 2019 is wrong because the prize in that year went to another winner."
  },
  47: {
    questext: "The headquarters of the World Food Programme is located in which city?",
    options: ["Geneva", "Rome", "Paris", "Vienna"],
    correct: "2",
    exptext: "✅ The World Food Programme is based in Rome, Italy. 📌 Food and Rome go together. ❌ Paris is wrong because the organisation for education and culture is based there."
  },
  48: {
    questext: "Which of the following pairs of body and headquarters is correctly matched?",
    options: ["United Nations Children's Fund and Rome", "United Nations Environment Programme and New York", "United Nations Development Programme and Nairobi", "World Food Programme and Rome"],
    correct: "4",
    exptext: "✅ The World Food Programme is based in Rome. 📌 Children and development are in New York, while environment is in Nairobi. ❌ The third pair is wrong because the Development Programme sits in New York."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/International_Organisations/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a softly lit globe held by gold olive branches, a small pale-blue flag, and a thin row of gold stars" },
  "images/General_Awareness/Static_GK/International_Organisations/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"United Nations headquarters New York Secretariat building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/1.png. the headquarters buildings beside the East River in New York",
  "images/General_Awareness/Static_GK/International_Organisations/2.png": { t: "fig", about: "The United Nations emblem: a blue circle with a white world globe in the centre, held by two olive branches. Labels: Globe = the whole world, Olive branches = peace." },
  "images/General_Awareness/Static_GK/International_Organisations/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"United Nations General Assembly Hall New York photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/3.png. the large hall with delegates seated by country",
  "images/General_Awareness/Static_GK/International_Organisations/4.png": { t: "fig", about: "Two boxes side by side. Left box: Major decisions, with a bar showing two thirds filled. Right box: Other decisions, with a bar showing just over half filled. Labels: Two-thirds majority, Simple majority." },
  "images/General_Awareness/Static_GK/International_Organisations/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"United Nations Security Council chamber New York photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/5.png. the horseshoe-shaped table of the Council chamber",
  "images/General_Awareness/Static_GK/International_Organisations/6.png": { t: "fig", about: "Five round badges in a row labelled United Kingdom, France, China, United States, Russia, each with a red stamp VETO. Below them, ten small grey circles labelled Elected for two years, no veto." },
  "images/General_Awareness/Static_GK/International_Organisations/7.png": { t: "fig", about: "A hub-and-spoke picture. Centre circle: Economic and Social Council. Three spokes: Economic cooperation, Social cooperation, Specialised agencies. Two small badges: 54 members, 3-year term." },
  "images/General_Awareness/Static_GK/International_Organisations/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Peace Palace The Hague International Court of Justice building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/8.png. the Peace Palace, seat of the court",
  "images/General_Awareness/Static_GK/International_Organisations/9.png": { t: "fig", about: "A simple timeline in two boxes joined by an arrow. Left box: 1920, Permanent Court of International Justice, League of Nations. Right box: After 1945, International Court of Justice, United Nations." },
  "images/General_Awareness/Static_GK/International_Organisations/10.png": { t: "fig", about: "A simple timeline with two points. Left: 1945, Trusteeship Council created. Right: 1 November 1994, Palau becomes independent, Council suspended." },
  "images/General_Awareness/Static_GK/International_Organisations/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Palau Rock Islands aerial view photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/11.png. green rock islands of Palau in blue sea",
  "images/General_Awareness/Static_GK/International_Organisations/12.png": { t: "fig", about: "A tree diagram. Top box: Secretary-General, 5-year term. Below, three boxes: Implements United Nations policies, Administers peacekeeping operations, Prepares reports." },
  "images/General_Awareness/Static_GK/International_Organisations/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"United Nations peacekeepers blue helmets photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/13.png. peacekeepers wearing light-blue helmets",
  "images/General_Awareness/Static_GK/International_Organisations/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"UNICEF logo children vaccination photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/14.png. a health worker vaccinating a child",
  "images/General_Awareness/Static_GK/International_Organisations/15.png": { t: "fig", about: "Three round icons in a row: a bowl of food labelled Nutrition, an open book labelled Education, a vaccine syringe labelled Immunization. A banner above reads UNICEF, New York." },
  "images/General_Awareness/Static_GK/International_Organisations/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"United Nations Office at Nairobi Gigiri complex photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/16.png. the United Nations campus in Nairobi, Kenya",
  "images/General_Awareness/Static_GK/International_Organisations/17.png": { t: "fig", about: "A Venn-style picture. Two overlapping circles: left United Nations Environment Programme, right World Meteorological Organization. Overlap labelled Intergovernmental Panel on Climate Change, 1988." },
  "images/General_Awareness/Static_GK/International_Organisations/18.png": { t: "fig", about: "Three report cards side by side labelled Human Development Report, Gender Inequality Index, Global Multidimensional Poverty Index, each with a small chart icon. A banner above reads UNDP, New York, 1965." },
  "images/General_Awareness/Static_GK/International_Organisations/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Human Development Report cover United Nations Development Programme\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/19.png. the cover of a Human Development Report",
  "images/General_Awareness/Static_GK/International_Organisations/20.png": { t: "fig", about: "A city picture with simple buildings, a road, a water tap and a tree. Labels: Housing, Roads, Clean water, Green space. A banner reads UN-Habitat, Nairobi, 1977." },
  "images/General_Awareness/Static_GK/International_Organisations/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"World Food Programme food distribution photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/International_Organisations/21.png. people receiving bags of food"
});

/* CHANGE LOG
   - Secretary-General: António Guterres (Portugal) is the ninth Secretary-General and his second term ends on 31 December 2026; a successor is being chosen.
   - Original signatories: 50 countries signed the Charter on 26 June 1945 and Poland signed later, making 51 original members.
   - United Nations Environment Programme: written as established in 1972 after the Stockholm Conference held in June 1972 (the General Assembly created it in December 1972); 5 June is World Environment Day.
   - Security Council: 'Britain' written as the United Kingdom; non-permanent seats rose from six to ten in 1965, giving fifteen members in total.
   - UNICEF: original name was United Nations International Children's Emergency Fund; the words 'International' and 'Emergency' were dropped in 1953 while the short form stayed.
*/
