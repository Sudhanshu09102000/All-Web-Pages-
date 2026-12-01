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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Musical_Instruments · 24 concept pages (+ overview) · 46 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🎶", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Musical Instruments of India",
    thumb: {
      image: "images/General_Awareness/Static_GK/Musical_Instruments/thumbnail.png",
      banner: "STATIC GK 2026",
      line1: "MUSICAL INSTRUMENTS",
      line2: "INSTRUMENT + ARTIST",
      line3: "ALL PAIRS + MCQ",
      badge: "FULL CLASS",
      ribbon: "SITAR • TABLA • FLUTE • SHEHNAI",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Musical Instruments of India Complete Chapter | Static GK for SSC CGL",
      altTitles: ["Instrument and Artist Pairs Trick for SSC CGL", "Indian Musical Instruments and Exponents in One Class"],
      description: "Musical Instruments is a favourite Static GK topic. In this class we learn the four types of Indian instruments and match every instrument with its famous players, awards and Grammys, in simple words.\n\n📌 IN THIS CLASS\n✅ Four types of instruments from the Natya Shastra\n✅ String, wind and percussion instruments\n✅ Famous artists, awards and Grammys\n✅ Practice questions with explanations\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #MusicalInstruments #StaticGK",
      tags: ["musical instruments of india", "ssc cgl static gk", "sitar sarod santoor", "tabla zakir hussain", "bismillah khan shehnai", "static gk music", "instrument artist pairs", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "tricks", "questions", "MCQ", "previous year questions", "exam preparation", "important questions", "concept class", "one shot", "static GK", "ical Instruments Static_GK Mus", "l Instruments Static_GK Musica", "nstruments Static_GK Musical I", "ruments Static_GK Musical Inst", "Musical Instrumen"],
      hashtags: ["SSCCGL", "MusicalInstruments", "StaticGK"],
      thumbText: "MUSICAL INSTRUMENTS",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🎶 New class is live: Musical Instruments of India with all famous artists. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Full Chapter Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on the musical instruments of India</u> and the great artists who played them. We learn the four types of instruments, then each instrument one by one.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>24</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>46</b><span>Questions</span></div>
        <div class="cp-stat"><b>~94 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Types of Musical Instruments of India</b><br>How the Natya Shastra divides all instruments into four types, and which instruments belong to each type.</li>
        <li><b>Percussion and Traditional Instruments</b><br>Idiophones and membranophones, and four traditional instruments from Rajasthan, Madhya Pradesh, Manipur and Assam.</li>
        <li><b>String Instruments</b><br>Sitar, Sarod, Santoor, Sarangi, Veena, Violin, Guitar and others, with the famous players of each.</li>
        <li><b>Wind Instruments</b><br>Flute, Shehnai, Nadaswaram and Harmonium, and the artists who made them famous.</li>
        <li><b>Percussion Instruments</b><br>Tabla, Pakhawaj, Mridangam, Ghatam and Drums, with their best-known players.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short explanation in plain words.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Staff Selection Commission papers often ask which artist is linked to which instrument, and which award or Grammy they won. Learning the pairs once saves many marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🎼", accent: "#ef4444", pauseTimer: true,
    title: "Types of Musical Instruments of India",
    html: `
      <p class="cp-lead">The ancient book <b>Natya Shastra</b>, written by <b>Bharat Muni</b>, divides Indian musical instruments into <u>four types according to how they make sound</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/1.png" alt="Four rounded boxes in a row: Tantu Vadya (strings), Sushira Vadya (air), Avanaddha Vadya (" data-caption="The four types of Indian musical instruments with one example of each." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/2.png" alt="Sitar tabla flute shehnai instruments together photo" data-caption="Sitar, tabla, flute and shehnai: one instrument from each family of Indian music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Type</th><th>Modern name</th><th>Sound is made by</th><th>Examples</th></tr></thead><tbody><tr><td>Tantu Vadya</td><td>Chordophones</td><td>Plucking or bowing stretched strings</td><td>Sitar, Sarod, Santoor, Veena, Rudraveena, Violin, Guitar</td></tr><tr><td>Sushira Vadya</td><td>Aerophones</td><td>Blowing air through the instrument</td><td>Flute, Shehnai, Nadaswaram</td></tr><tr><td>Avanaddha Vadya</td><td>Membranophones</td><td>Striking a stretched skin</td><td>Tabla, Pakhawaj, Mridangam, Drums</td></tr><tr><td>Ghana Vadya</td><td>Idiophones</td><td>Striking or shaking solid materials</td><td>Ghatam, Manjira, Kartal</td></tr></tbody></table>
      <p class="cp-lead">Tantu means string, sushira means hollow or with holes, avanaddha means covered, and ghana means solid. The name of each type already tells you how its sound is made.</p>
      <div class="cp-note trap">Tabla is covered with skin, so it is an Avanaddha Vadya. It is not a Ghana Vadya, even though it is a percussion instrument.</div>
      <div class="cp-mnemonic">Tantu string, Sushira air, Avanaddha skin, Ghana solid.</div>
    `
  },
  3: {
    questext: "Who wrote the Natya Shastra, which divides Indian instruments into four types?",
    options: ["Kalidasa", "Panini", "Patanjali", "Bharat Muni"],
    correct: "4",
    exptext: "✅ Bharat Muni wrote the Natya Shastra, the ancient book on drama, dance and music. 📌 Bharat means the performing arts here. ❌ Patanjali wrote on yoga and Panini on grammar."
  },
  4: {
    questext: "Instruments that produce sound by blowing air are called",
    options: ["Tantu Vadya", "Avanaddha Vadya", "Sushira Vadya", "Ghana Vadya"],
    correct: "3",
    exptext: "✅ Sushira Vadya are wind instruments such as the flute and the shehnai. 📌 Sushira means hollow, where air passes. ❌ Tantu Vadya are string instruments."
  },
  5: {
    questext: "Which one of the following is an Avanaddha Vadya?",
    options: ["Sitar", "Mridangam", "Ghatam", "Shehnai"],
    correct: "2",
    exptext: "✅ The mridangam has a stretched skin, so it is an Avanaddha Vadya. 📌 Skin means Avanaddha. ❌ The ghatam is a clay pot, so it belongs to the solid Ghana Vadya type."
  },
  6: {
    type: "concept", icon: "🥁", accent: "#f97316", pauseTimer: true,
    title: "Percussion instruments are of two types",
    html: `
      <p class="cp-lead">Percussion instruments make sound when they are <u>struck</u>. They are of two types: <b>idiophones</b> and <b>membranophones</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/3.png" alt="Xylophone and bells percussion instruments photo" data-caption="A xylophone and bells, which make sound from their own solid body." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/4.png" alt="Tabla and mridangam stretched skin drums photo" data-caption="The tabla and the mridangam, drums whose sound comes from a stretched skin." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Type</th><th>How it makes sound</th><th>Examples</th></tr></thead><tbody><tr><td>Idiophone</td><td>The body of the instrument itself vibrates, without air flow, strings, membranes or electricity</td><td>Xylophones, bells</td></tr><tr><td>Membranophone</td><td>A stretched membrane (skin) is struck or vibrated</td><td>Tabla, Pakhawaj, Mridangam</td></tr></tbody></table>
      <p class="cp-lead">In an idiophone, the whole body gives the sound, like a bell. In a membranophone, only the stretched skin on top gives the sound, like a drum.</p>
      <div class="cp-note trap">Do not mix up the two names. Idio means self, so the instrument itself makes the sound. Membrane means skin.</div>
    `
  },
  7: {
    questext: "An instrument that makes sound by the vibration of its own body is called a/an",
    options: ["Aerophone", "Chordophone", "Membranophone", "Idiophone"],
    correct: "4",
    exptext: "✅ An idiophone vibrates by itself when struck. 📌 Idio means self. ❌ A membranophone needs a stretched skin to make sound."
  },
  8: {
    questext: "Which of the following is a membranophone?",
    options: ["Bell", "Xylophone", "Tabla", "Kartal"],
    correct: "3",
    exptext: "✅ The tabla has stretched skin. 📌 Skin equals membrane. ❌ Bell, xylophone and kartal produce sound from solid bodies, so they are idiophones."
  },
  9: {
    type: "concept", icon: "🪕", accent: "#f59e0b", pauseTimer: true,
    title: "Some Traditional Instruments",
    html: `
      <p class="cp-lead">Many regions keep their own <u>folk instruments</u>. Four are asked often: Kamaicha, Kartal, Chinkara and Pena.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/5.png" alt="Kamaicha Manganiar Rajasthan folk musician photo" data-caption="A Manganiar musician playing the kamaicha in the desert of Rajasthan." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/6.png" alt="Kartal wooden clappers Rajasthan folk music photo" data-caption="Kartal, a pair of wooden clappers used in Rajasthani folk music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Instrument</th><th>Kind</th><th>Region</th></tr></thead><tbody><tr><td>Kamaicha</td><td>Bowed string instrument played by the Manganiar community</td><td>West Rajasthan</td></tr><tr><td>Kartal</td><td>Wooden clapper, an idiophone</td><td>Rajasthan</td></tr><tr><td>Chinkara</td><td>Stringed instrument</td><td>Madhya Pradesh</td></tr><tr><td>Pena</td><td>Traditional stringed instrument</td><td>Manipur and Assam</td></tr></tbody></table>
      <div class="cp-note trap">Kartal is an idiophone because it is a solid clapper. Do not call it a wind or string instrument.</div>
    `
  },
  10: {
    questext: "The Kamaicha is played by the community of",
    options: ["Bhils of Gujarat", "Manganiars of West Rajasthan", "Santhals of Jharkhand", "Nagas of Nagaland"],
    correct: "2",
    exptext: "✅ The Manganiars of western Rajasthan play the kamaicha. 📌 Kamaicha equals Manganiar. ❌ The other communities are known for other folk arts."
  },
  11: {
    questext: "Pena is a traditional stringed instrument of",
    options: ["Manipur and Assam", "Gujarat and Goa", "Kerala and Tamil Nadu", "Punjab and Haryana"],
    correct: "1",
    exptext: "✅ The pena is played in Manipur and Assam. 📌 Pena belongs to the North East. ❌ The chinkara is the one linked to Madhya Pradesh."
  },
  12: {
    type: "concept", icon: "🎸", accent: "#eab308", pauseTimer: true,
    title: "Sitar",
    html: `
      <p class="cp-lead">The sitar is a <u>plucked string instrument</u> and the best-known instrument of Hindustani classical music.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/7.png" alt="Pandit Ravi Shankar playing sitar photo" data-caption="Pandit Ravi Shankar playing the sitar, which made him famous across the world." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/8.png" alt="Sitar instrument close up photo" data-caption="A sitar with its long neck, frets and many strings." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Plucked string instrument (Tantu Vadya)</td></tr><tr><td>Music</td><td>Hindustani classical</td></tr><tr><td>Greatest exponent</td><td>Pandit Ravi Shankar</td></tr><tr><td>Other exponents</td><td>Anoushka Shankar, Vilayat Khan, Imrat Khan, Nikhil Banerjee, Budhaditya Mukherjee, Harashankar Bhattacharya, Arvind Parikh, Anupama Bhagwat, Rajeeva Janardhan</td></tr></tbody></table>
      <p class="cp-lead">Pandit Ravi Shankar was the first Indian to win a Grammy, for the album <b>West Meets East</b> in 1968. He received the Bharat Ratna in 1999, as the second Indian musician to get India's highest civilian award.</p>
      <div class="cp-note trap">West Meets East is the album, and Ravi Shankar is the artist. His brother was the dancer Uday Shankar.</div>
      <div class="cp-mnemonic">Sitar equals Shankar.</div>
    `
  },
  13: {
    questext: "Who was the first Indian to win a Grammy Award, for the album West Meets East?",
    options: ["Zakir Hussain", "Ustad Bismillah Khan", "Hariprasad Chaurasia", "Pandit Ravi Shankar"],
    correct: "4",
    exptext: "✅ Pandit Ravi Shankar won the Grammy in 1968 for West Meets East. 📌 Shankar played sitar and led the way. ❌ Zakir Hussain won Grammys much later, in 2009 and 2024."
  },
  14: {
    questext: "Pandit Ravi Shankar received the Bharat Ratna in which year?",
    options: ["1991", "2001", "1999", "2008"],
    correct: "3",
    exptext: "✅ He received the Bharat Ratna in 1999. 📌 Second musician after M. S. Subbulakshmi. ❌ 2001 is the year of the Bharat Ratna to Ustad Bismillah Khan."
  },
  15: {
    questext: "Which of the following is a sitar player?",
    options: ["Hariprasad Chaurasia", "Nikhil Banerjee", "Shivkumar Sharma", "Amjad Ali Khan"],
    correct: "2",
    exptext: "✅ Nikhil Banerjee was a famous sitar player. 📌 Nikhil is sitar. ❌ Chaurasia plays the flute, Shivkumar Sharma the santoor, and Amjad Ali Khan the sarod."
  },
  16: {
    type: "concept", icon: "🎻", accent: "#84cc16", pauseTimer: true,
    title: "Sarod",
    html: `
      <p class="cp-lead">The sarod is a <u>stringed instrument known for its deep, resonant sound</u>. Its greatest name is Ustad Amjad Ali Khan.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/9.png" alt="Amjad Ali Khan sarod performance photo" data-caption="Ustad Amjad Ali Khan playing the sarod on stage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/10.png" alt="Sarod instrument metal fingerboard photo" data-caption="A sarod, a fretless stringed instrument with a smooth metal fingerboard." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Artist</th><th>Fact</th></tr></thead><tbody><tr><td>Amjad Ali Khan</td><td>Known as Sarod Samrat; known for fast and clear ekhara taan; Padma Bhushan 1991 and Padma Vibhushan 2001</td></tr><tr><td>Allauddin Khan</td><td>Maihar Gharana</td></tr><tr><td>Ali Akbar Khan</td><td>Maihar Gharana</td></tr><tr><td>Others</td><td>Hafiz Ali Khan, Rajeev Taranath (disciple of Ali Akbar Khan), Buddhadev Dasgupta</td></tr></tbody></table>
      <p class="cp-lead">Samrat means emperor. So Sarod Samrat means the emperor of the sarod.</p>
      <div class="cp-note trap">Amjad Ali Khan is a sarod player, not a sitar player. Ravi Shankar is the sitar name to remember.</div>
    `
  },
  17: {
    questext: "Who is known as Sarod Samrat?",
    options: ["Amjad Ali Khan", "Ali Akbar Khan", "Rajeev Taranath", "Hafiz Ali Khan"],
    correct: "1",
    exptext: "✅ Ustad Amjad Ali Khan is called Sarod Samrat. 📌 Samrat equals Amjad. ❌ Ali Akbar Khan is also a great sarod player, but the title belongs to Amjad Ali Khan."
  },
  18: {
    questext: "Allauddin Khan and Ali Akbar Khan belong to which gharana?",
    options: ["Agra Gharana", "Jaipur Gharana", "Benaras Gharana", "Maihar Gharana"],
    correct: "4",
    exptext: "✅ They belong to the Maihar Gharana. 📌 Maihar and sarod go together. ❌ Benaras Gharana is linked to the tabla player Ananda Gopal Bandopadhyay."
  },
  19: {
    type: "concept", icon: "🔔", accent: "#22c55e", pauseTimer: true,
    title: "Santoor",
    html: `
      <p class="cp-lead">The santoor is a <u>hammered string instrument</u>. In Sanskrit it is called <b>Shatatantri Veena</b>, meaning the veena of a hundred strings.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/11.png" alt="Pandit Shivkumar Sharma santoor photo" data-caption="Pandit Shivkumar Sharma, who made the santoor famous in classical music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/12.png" alt="Santoor instrument trapezoid wooden hammers photo" data-caption="A santoor with its two light wooden mallets used to strike the strings." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Sanskrit name</td><td>Shatatantri Veena</td></tr><tr><td>Strings</td><td>About 72</td></tr><tr><td>Popularised by</td><td>Pandit Shivkumar Sharma</td></tr><tr><td>Awards of Shivkumar Sharma</td><td>Sangeet Natak Akademi Award 1986 and Padma Vibhushan 2001</td></tr><tr><td>Other exponents</td><td>Rahul Sharma, Ulhas Bapat, Bhajan Sopori, Tarun Bhattacharya</td></tr></tbody></table>
      <p class="cp-lead">Tarun Bhattacharya won the Sangeet Natak Akademi Award in 2018. Rahul Sharma is the son of Shivkumar Sharma.</p>
      <div class="cp-note trap">The santoor is struck with mallets, not plucked with a plectrum. The sitar is the plucked one.</div>
    `
  },
  20: {
    questext: "By what Sanskrit name is the Santoor known?",
    options: ["Rudra Veena", "Vichitra Veena", "Shatatantri Veena", "Saraswati Veena"],
    correct: "3",
    exptext: "✅ Shatatantri Veena means veena of a hundred strings. 📌 Shata means hundred. ❌ Saraswati Veena is the name for the South Indian veena."
  },
  21: {
    questext: "Which musician popularised the Santoor in classical music?",
    options: ["Hariprasad Chaurasia", "Shivkumar Sharma", "Amjad Ali Khan", "Zakir Hussain"],
    correct: "2",
    exptext: "✅ Pandit Shivkumar Sharma made the santoor famous. 📌 Santoor equals Shivkumar. ❌ Chaurasia plays the flute and Zakir Hussain the tabla."
  },
  22: {
    type: "concept", icon: "🎻", accent: "#10b981", pauseTimer: true,
    title: "Sarangi",
    html: `
      <p class="cp-lead">The sarangi is a <u>bowed, short-necked instrument</u> often used in both classical and folk music.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/13.png" alt="Pandit Ram Narayan sarangi photo" data-caption="Pandit Ram Narayan, who brought the sarangi to the concert stage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/14.png" alt="Sarangi instrument bowed short neck photo" data-caption="A sarangi with its short neck and bow, used in classical and folk music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Artist</th><th>Fact</th></tr></thead><tbody><tr><td>Pandit Ram Narayan</td><td>Padma Vibhushan 2005</td></tr><tr><td>Other exponents</td><td>Ustad Sabri Khan, Bundu Khan, Binda Khan, Shakoor Khan, Abdul Latif Khan, Ustad Sultan Khan</td></tr></tbody></table>
      <p class="cp-lead">The sarangi is played with a bow, so it is a bowed string instrument, not a plucked one. The sitar and the sarod are plucked.</p>
      <div class="cp-note trap">Sarangi is bowed. Sitar, sarod and santoor are plucked or struck.</div>
    `
  },
  23: {
    questext: "Which musician is famous for playing the Sarangi?",
    options: ["Ram Narayan", "Nikhil Banerjee", "Brij Bhushan Kabra", "Lalgudi Jayaraman"],
    correct: "1",
    exptext: "✅ Pandit Ram Narayan is the leading sarangi player. 📌 Ram is sarangi. ❌ Lalgudi Jayaraman played the violin."
  },
  24: {
    questext: "The sarangi is played",
    options: ["By blowing air", "By striking with mallets", "By shaking", "With a bow"],
    correct: "4",
    exptext: "✅ The sarangi is a bowed instrument. 📌 Short neck, bow. ❌ Mallets are used for the santoor."
  },
  25: {
    type: "concept", icon: "🪕", accent: "#14b8a6", pauseTimer: true,
    title: "Veena",
    html: `
      <p class="cp-lead">The veena is an <u>ancient, revered stringed instrument</u> and a symbol of knowledge and music.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/15.png" alt="Saraswati Veena South Indian classical instrument photo" data-caption="A Saraswati Veena, the South Indian form of the ancient instrument." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/16.png" alt="Samudragupta coin playing veena Gupta gold coin photo" data-caption="A Gupta gold coin showing Emperor Samudragupta playing the veena." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Ruler shown on coins playing it</td><td>Samudragupta (Gupta Dynasty)</td></tr><tr><td>Famous players</td><td>Mughal Emperor Aurangzeb and former President A. P. J. Abdul Kalam</td></tr><tr><td>Wood used for Saraswati Veena</td><td>Jackfruit</td></tr><tr><td>Exponents</td><td>S. Balachander, Jayanthi Kumaresh, Chitti Babu, E. Sankara Sastry, Doraiswamy Iyengar</td></tr></tbody></table>
      <p class="cp-lead">Jayanthi Kumaresh plays the Saraswati Veena. The coins of Samudragupta prove that the veena was played in India about 1600 years ago.</p>
      <div class="cp-note trap">Samudragupta of the Gupta Dynasty is linked with the veena on coins. Do not connect it with the flute of Krishna.</div>
    `
  },
  26: {
    questext: "Which Gupta ruler is shown playing the Veena on his coins?",
    options: ["Chandragupta II", "Skandagupta", "Samudragupta", "Kumaragupta"],
    correct: "3",
    exptext: "✅ Samudragupta is shown playing the veena on some of his coins. 📌 Samudra plays Veena. ❌ Chandragupta II is famous for his title Vikramaditya."
  },
  27: {
    questext: "The Saraswati Veena is made from the wood of which tree?",
    options: ["Teak", "Jackfruit", "Rosewood", "Sandalwood"],
    correct: "2",
    exptext: "✅ The body is made from jackfruit wood. 📌 Veena from jackfruit. ❌ Rosewood is used for many other instruments."
  },
  28: {
    type: "concept", icon: "🪕", accent: "#06b6d4", pauseTimer: true,
    title: "Rudraveena",
    html: `
      <p class="cp-lead">The rudraveena is a <u>large string instrument used in Dhrupad music</u>, the oldest style of Hindustani music.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/17.png" alt="Rudra Veena Zia Mohiuddin Dagar photo" data-caption="A musician playing the rudraveena, the instrument of Dhrupad music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/18.png" alt="Rudra Veena instrument two large gourds photo" data-caption="A rudraveena with its two large gourds at each end." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Music</td><td>Dhrupad</td></tr><tr><td>Exponents</td><td>Asad Ali Khan, Zia Mohiuddin Dagar, Sadik Ali Khan</td></tr></tbody></table>
      <div class="cp-note trap">Rudraveena is a Dhrupad instrument, while Saraswati Veena belongs to South Indian music.</div>
    `
  },
  29: {
    questext: "The rudraveena is mainly used in",
    options: ["Dhrupad music", "Qawwali", "Thumri", "Folk music"],
    correct: "1",
    exptext: "✅ The rudraveena is the main string instrument of Dhrupad. 📌 Rudra and Dhrupad, both deep and serious. ❌ Qawwali is Sufi devotional music."
  },
  30: {
    questext: "Who is an exponent of the Rudraveena?",
    options: ["Pandit Ram Narayan", "Hariprasad Chaurasia", "Zakir Hussain", "Zia Mohiuddin Dagar"],
    correct: "4",
    exptext: "✅ Zia Mohiuddin Dagar was a great rudraveena player. 📌 Dagar and Dhrupad. ❌ Ram Narayan plays the sarangi."
  },
  31: {
    type: "concept", icon: "🎼", accent: "#0ea5e9", pauseTimer: true,
    title: "Surbahar",
    html: `
      <p class="cp-lead">The surbahar is a <u>plucked string instrument also known as the bass sitar</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/19.png" alt="Surbahar instrument bass sitar photo" data-caption="A surbahar, a large bass sitar with deep sound." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/20.png" alt="Annapurna Devi surbahar musician photo" data-caption="Annapurna Devi, a legendary surbahar player." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Other name</td><td>Bass sitar</td></tr><tr><td>Exponents</td><td>Annapurna Devi, Ustad Imrat Khan, Wahid Khan, Imdad Khan</td></tr></tbody></table>
      <div class="cp-note trap">Surbahar is the bass sitar. It is not the sarod, even though both are plucked.</div>
    `
  },
  32: {
    questext: "Which instrument is also known as the bass sitar?",
    options: ["Sarod", "Santoor", "Surbahar", "Sarangi"],
    correct: "3",
    exptext: "✅ The surbahar is the bass sitar. 📌 Sur bahar means a spring of notes, deep like a bass. ❌ The sarod has a metal fingerboard and is not called a bass sitar."
  },
  33: {
    questext: "Annapurna Devi is known for playing the",
    options: ["Sarod", "Surbahar", "Santoor", "Flute"],
    correct: "2",
    exptext: "✅ Annapurna Devi was a famous surbahar player. 📌 Annapurna Devi, the lady of the bass sitar. ❌ The flute is linked with Hariprasad Chaurasia."
  },
  34: {
    type: "concept", icon: "🎻", accent: "#3b82f6", pauseTimer: true,
    title: "Violin",
    html: `
      <p class="cp-lead">The violin is a stringed instrument with <u>four strings</u>, held against the shoulder under the chin and <b>played with a bow</b>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/21.png" alt="T N Krishnan violin concert photo" data-caption="T. N. Krishnan playing the violin in a Carnatic concert." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/22.png" alt="Violin and bow close up photo" data-caption="A violin with its four strings and its bow." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Artist</th><th>Award</th></tr></thead><tbody><tr><td>T. N. Krishnan</td><td>Padma Bhushan 1992</td></tr><tr><td>Lalgudi Jayaraman</td><td>Padma Bhushan 2001</td></tr><tr><td>M. S. Gopalakrishnan</td><td>Padma Bhushan 2012</td></tr><tr><td>Others</td><td>Nagai Muralidharan, M. Chandrasekaran (Madras Music Academy's Kalanidhi), Dwaram Venkataswamy Naidu, Mysore Nagaraj and Manjunath (Mysore Brothers)</td></tr></tbody></table>
      <div class="cp-note trap">Violin has four strings and is bowed. Guitar has six strings and is plucked or strummed.</div>
    `
  },
  35: {
    questext: "How many strings does a violin have?",
    options: ["4", "3", "5", "6"],
    correct: "1",
    exptext: "✅ A violin has four strings. 📌 Four for violin, six for guitar. ❌ Six is the number of strings on a guitar."
  },
  36: {
    questext: "Lalgudi Jayaraman was a famous exponent of which instrument?",
    options: ["Flute", "Veena", "Tabla", "Violin"],
    correct: "4",
    exptext: "✅ Lalgudi Jayaraman was a great violinist who received the Padma Bhushan in 2001. 📌 Lalgudi equals violin. ❌ Flute and veena have other well-known players."
  },
  37: {
    type: "concept", icon: "🎸", accent: "#8b5cf6", pauseTimer: true,
    title: "Mandolin",
    html: `
      <p class="cp-lead">A mandolin is a <u>stringed instrument of the lute family</u>, generally plucked with a pick.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/23.png" alt="U Srinivas mandolin concert photo" data-caption="U. Srinivas, who brought the mandolin into Carnatic music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/24.png" alt="Mandolin instrument close up photo" data-caption="A mandolin with its small round body and plectrum." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Family</td><td>Lute family</td></tr><tr><td>Played with</td><td>A pick</td></tr><tr><td>Exponents</td><td>U. Srinivas, Nagen Dey, Khagen Dey</td></tr></tbody></table>
    `
  },
  38: {
    questext: "Which musician is famous for playing the mandolin?",
    options: ["T. N. Krishnan", "Tulsidas Borkar", "U. Srinivas", "Kelucharan Mohapatra"],
    correct: "3",
    exptext: "✅ U. Srinivas made the mandolin famous in Indian classical music. 📌 Srinivas, small lute. ❌ Tulsidas Borkar is known for the harmonium."
  },
  39: {
    questext: "The mandolin is generally played by",
    options: ["Bowing", "Plucking with a pick", "Blowing", "Striking with hands"],
    correct: "2",
    exptext: "✅ A mandolin is plucked with a pick. 📌 Mandolin pick. ❌ Bowing is for violin and sarangi."
  },
  40: {
    type: "concept", icon: "🎸", accent: "#a855f7", pauseTimer: true,
    title: "Guitar",
    html: `
      <p class="cp-lead">The guitar is a stringed instrument with <u>six strings</u>, played by plucking or strumming.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/25.png" alt="Brij Bhushan Kabra Hawaiian guitar photo" data-caption="Brij Bhushan Kabra, who played classical Indian music on the guitar." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/26.png" alt="Acoustic guitar six strings close up photo" data-caption="An acoustic guitar with six strings." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Strings</td><td>6</td></tr><tr><td>Played by</td><td>Plucking or strumming</td></tr><tr><td>Exponents</td><td>Brij Bhushan Kabra (Sangeet Natak Akademi Award 2005), Thakur Chakrapani Singh</td></tr></tbody></table>
    `
  },
  41: {
    questext: "Brij Bhushan Kabra is associated with which instrument?",
    options: ["Guitar", "Tabla", "Shehnai", "Sarod"],
    correct: "1",
    exptext: "✅ Brij Bhushan Kabra is known for playing classical music on the guitar. 📌 Kabra, guitar. ❌ Bismillah Khan is the shehnai name."
  },
  42: {
    type: "concept", icon: "🎸", accent: "#d946ef", pauseTimer: true,
    title: "Mohan Veena",
    html: `
      <p class="cp-lead">The Mohan Veena is a <u>modified Hawaiian guitar with 20 strings</u>, created for Indian classical music.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/27.png" alt="Vishwa Mohan Bhatt Mohan Veena photo" data-caption="Pandit Vishwa Mohan Bhatt playing the Mohan Veena." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/28.png" alt="Mohan Veena instrument close up photo" data-caption="A Mohan Veena, a modified guitar with many strings." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Modified Hawaiian guitar with 20 strings</td></tr><tr><td>Exponent</td><td>Pandit Vishwa Mohan Bhatt</td></tr><tr><td>Grammy</td><td>1994, album A Meeting by the River</td></tr><tr><td>Other awards</td><td>Sangeet Natak Akademi Award, Padma Bhushan 2017</td></tr></tbody></table>
      <p class="cp-lead">The Grammy was won for the album A Meeting by the River in 1994.</p>
      <div class="cp-note trap">Do not mix the Mohan Veena with the Saraswati Veena. The Mohan Veena is based on the guitar.</div>
    `
  },
  43: {
    questext: "Pandit Vishwa Mohan Bhatt won a Grammy in 1994 for which album?",
    options: ["West Meets East", "Pashto", "This Moment", "A Meeting by the River"],
    correct: "4",
    exptext: "✅ He won for A Meeting by the River in 1994. 📌 River and Mohan Veena. ❌ West Meets East is the album of Ravi Shankar."
  },
  44: {
    questext: "The Mohan Veena is a modified form of the",
    options: ["Violin", "Sitar", "Hawaiian guitar", "Harmonium"],
    correct: "3",
    exptext: "✅ It is a modified Hawaiian guitar with 20 strings. 📌 Mohan equals guitar. ❌ The surbahar is the bass sitar."
  },
  45: {
    type: "concept", icon: "🌾", accent: "#ec4899", pauseTimer: true,
    title: "Ektara",
    html: `
      <p class="cp-lead">The ektara is a <u>single-string instrument</u> made using bamboo and a gourd, played mostly by traditional folk singers in Maharashtra.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/29.png" alt="Ektara folk instrument gourd bamboo photo" data-caption="An ektara, a folk instrument with a single string." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/30.png" alt="Baul singer playing ektara photo" data-caption="A folk singer playing an ektara while singing." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Strings</td><td>One</td></tr><tr><td>Made of</td><td>Bamboo and a gourd</td></tr><tr><td>Used by</td><td>Traditional folk singers</td></tr></tbody></table>
    `
  },
  46: {
    questext: "How many strings does an ektara have?",
    options: ["2", "1", "3", "4"],
    correct: "2",
    exptext: "✅ Ektara means one string. 📌 Ek means one. ❌ The violin has four."
  },
  47: {
    type: "concept", icon: "🪈", accent: "#f43f5e", pauseTimer: true,
    title: "Flute (Bansuri)",
    html: `
      <p class="cp-lead">The bansuri is a <u>wind instrument made of a tube</u> with 6 or 7 fingerholes. Its greatest name is Pandit Hariprasad Chaurasia.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/31.png" alt="Hariprasad Chaurasia bansuri flute concert photo" data-caption="Pandit Hariprasad Chaurasia playing the bansuri on stage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/32.png" alt="Bansuri bamboo flute fingerholes photo" data-caption="A bamboo bansuri showing its fingerholes." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Wind instrument (Sushira Vadya)</td></tr><tr><td>Fingerholes</td><td>6 or 7</td></tr><tr><td>Hariprasad Chaurasia</td><td>Born in Prayagraj; Padma Bhushan 1992; Padma Vibhushan 2000</td></tr><tr><td>Other exponents</td><td>Pannalal Ghosh (original name Amal Jyoti Ghosh), Rajendra Prasanna, Rajendra Kulkarni, Rakesh Chaurasiya, Prabhat Sharma</td></tr></tbody></table>
      <div class="cp-note trap">Pannalal Ghosh also plays the flute. Do not link him with the sitar.</div>
    `
  },
  48: {
    questext: "Which musician is famous for playing the Bansuri?",
    options: ["Hariprasad Chaurasia", "Ravi Shankar", "Ram Narayan", "Zakir Hussain"],
    correct: "1",
    exptext: "✅ Pandit Hariprasad Chaurasia is the most famous bansuri player. 📌 Chaurasia, bamboo flute. ❌ Ravi Shankar plays the sitar."
  },
  49: {
    questext: "Hariprasad Chaurasia received the Padma Vibhushan in which year?",
    options: ["1992", "2010", "2018", "2000"],
    correct: "4",
    exptext: "✅ He received the Padma Vibhushan in 2000. 📌 Padma Bhushan 1992, Padma Vibhushan 2000. ❌ 1992 is the year of his Padma Bhushan."
  },
  50: {
    type: "concept", icon: "🎺", accent: "#0d9488", pauseTimer: true,
    title: "Shehnai",
    html: `
      <p class="cp-lead">The shehnai is a <u>wooden wind instrument</u> with about 7 fingerholes, also known as <b>Mangala Vadya</b>, the auspicious instrument.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/33.png" alt="Ustad Bismillah Khan shehnai photo" data-caption="Ustad Bismillah Khan playing the shehnai." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/34.png" alt="Shehnai wind instrument photo" data-caption="A shehnai, the wooden reed instrument played at weddings and festivals." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Birthplace of Bismillah Khan</td><td>Dumraon, Bihar</td></tr><tr><td>Historic event</td><td>Played at Red Fort on the first Independence Day, 15 August 1947</td></tr><tr><td>Awards</td><td>Padma Shri 1961, Padma Bhushan 1968, Padma Vibhushan 1980, Bharat Ratna 2001</td></tr><tr><td>Honour</td><td>An auditorium in Tehran, Iran is named after him</td></tr><tr><td>Bharat Ratna rank</td><td>Third Indian musician to receive it</td></tr><tr><td>Other exponents</td><td>Raghunath Prasanna, S. Ballesh, Ali Ahmed Hussain, Krishna Chaudhary, Bageswari Qamar</td></tr></tbody></table>
      <p class="cp-lead">Bismillah Khan is the only instrument player in this chapter who has received all four civilian awards, from Padma Shri to the Bharat Ratna.</p>
      <div class="cp-note trap">The Bharat Ratna to Bismillah Khan came in 2001, after Ravi Shankar's in 1999. Do not reverse the order.</div>
    `
  },
  51: {
    questext: "Who played the Shehnai at the Red Fort on the first Independence Day?",
    options: ["Hariprasad Chaurasia", "Ustad Vilayat Khan", "Ustad Bismillah Khan", "Pandit Ravi Shankar"],
    correct: "3",
    exptext: "✅ Ustad Bismillah Khan played the shehnai on 15 August 1947. 📌 Independence and shehnai. ❌ Ravi Shankar is a sitar player."
  },
  52: {
    questext: "Ustad Bismillah Khan was born in",
    options: ["Prayagraj", "Dumraon, Bihar", "Lucknow", "Mysore"],
    correct: "2",
    exptext: "✅ He was born in Dumraon in Bihar. 📌 Dumraon equals Bismillah. ❌ Prayagraj is the birthplace of Hariprasad Chaurasia."
  },
  53: {
    questext: "Consider the following statements about Ustad Bismillah Khan:\n1. He received the Bharat Ratna in 2001.\n2. He was the second Indian musician to receive the Bharat Ratna.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. He was the third musician, after M. S. Subbulakshmi and Ravi Shankar. 📌 Ravi Shankar was second. ❌ Statement 2 is wrong because the second was Ravi Shankar."
  },
  54: {
    type: "concept", icon: "🎷", accent: "#7c3aed", pauseTimer: true,
    title: "Nadaswaram",
    html: `
      <p class="cp-lead">The nadaswaram is <u>similar to the shehnai but larger in size</u>, and it is mostly played in South Indian temples.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/35.png" alt="Nadaswaram temple musicians South India photo" data-caption="Nadaswaram players performing at a South Indian temple." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/36.png" alt="Nadaswaram instrument close up photo" data-caption="A nadaswaram, a long wind instrument larger than the shehnai." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Compared with shehnai</td><td>Larger</td></tr><tr><td>Played in</td><td>South Indian temples</td></tr><tr><td>Exponents</td><td>T. N. Rajarathinam Pillai, Rajaratna Pillai, Neeru Swami Pillai, Sheikh Chinna Maulana</td></tr></tbody></table>
    `
  },
  55: {
    questext: "The nadaswaram is mostly played in",
    options: ["South Indian temples", "North Indian courts", "Bengal villages", "Punjab fairs"],
    correct: "1",
    exptext: "✅ It is a temple instrument of South India. 📌 Nadaswaram means south and temple. ❌ The shehnai is the one more linked with the north."
  },
  56: {
    type: "concept", icon: "🎹", accent: "#dc2626", pauseTimer: true,
    title: "Harmonium",
    html: `
      <p class="cp-lead">A harmonium is a <u>keyboard instrument</u> that produces sound by blowing air through metal reeds.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/37.png" alt="Harmonium keyboard instrument photo" data-caption="A harmonium with its keys and bellows." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/38.png" alt="Tulsidas Borkar harmonium player photo" data-caption="Tulsidas Borkar, a well-known harmonium player." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Keyboard instrument</td></tr><tr><td>Sound</td><td>Air through metal reeds</td></tr><tr><td>Exponent</td><td>Tulsidas Borkar</td></tr></tbody></table>
    `
  },
  57: {
    questext: "Tulsidas Borkar is a famous exponent of",
    options: ["Mridangam", "Shehnai", "Sarod", "Harmonium"],
    correct: "4",
    exptext: "✅ Tulsidas Borkar is a renowned harmonium player. 📌 Tulsidas and harmonium. ❌ The mridangam belongs to Umayalpuram Sivaraman."
  },
  58: {
    type: "concept", icon: "🥁", accent: "#ea580c", pauseTimer: true,
    title: "Tabla",
    html: `
      <p class="cp-lead">The tabla is a <u>pair of drums</u> and the leading percussion instrument of Hindustani music. Its most famous name is Ustad Zakir Hussain.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/39.png" alt="Zakir Hussain tabla performance photo" data-caption="Ustad Zakir Hussain playing the tabla on stage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/40.png" alt="Tabla pair drums close up photo" data-caption="A pair of tabla drums with their stretched skins." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Membranophone (Avanaddha Vadya)</td></tr><tr><td>Total Grammys of Zakir Hussain</td><td>4</td></tr><tr><td>Grammy in 2009</td><td>Global Drum Project, 4th Grammy</td></tr><tr><td>Grammys in 2024</td><td>Pashto, As We Speak, This Moment (3 awards)</td></tr><tr><td>Fusion group</td><td>Shakti</td></tr><tr><td>Padma awards</td><td>Padma Bhushan 2002, Padma Vibhushan 2023</td></tr><tr><td>Other exponents</td><td>Nikhil Ghosh (Padma Bhushan 1990), Bickram Ghosh, Ananda Gopal Bandopadhyay (Benaras Gharana), Anokhelal Mishra, Swapan Chaudhary, Shubhankar Banerjee, Shreya Bhattacharjee</td></tr></tbody></table>
      <p class="cp-lead">Zakir Hussain won three Grammys in 2024. Together with the earlier Grammy of 2009, this made a total of four.</p>
      <div class="cp-note trap">Zakir Hussain received the Padma Bhushan in 2002 and the Padma Vibhushan in 2023. Do not swap the years.</div>
    `
  },
  59: {
    questext: "How many Grammy Awards in total has Zakir Hussain won?",
    options: ["2", "3", "4", "5"],
    correct: "3",
    exptext: "✅ He won one Grammy in 2009 and three in 2024, so four in total. 📌 One plus three. ❌ Three is the number won in 2024 alone."
  },
  60: {
    questext: "Zakir Hussain is associated with the fusion music group",
    options: ["Euphoria", "Shakti", "Indian Ocean", "Agnee"],
    correct: "2",
    exptext: "✅ He is a member of Shakti, a fusion group. 📌 Shakti and Zakir. ❌ The other bands are not linked with him."
  },
  61: {
    questext: "Nikhil Ghosh received the Padma Bhushan in which year?",
    options: ["1990", "1995", "2002", "2012"],
    correct: "1",
    exptext: "✅ Nikhil Ghosh received the Padma Bhushan in 1990. 📌 Nineteen-ninety, Nikhil. ❌ 2002 is the Padma Bhushan year of Zakir Hussain."
  },
  62: {
    type: "concept", icon: "🥁", accent: "#ca8a04", pauseTimer: true,
    title: "Pakhawaj",
    html: `
      <p class="cp-lead">The pakhawaj is a <u>barrel-shaped drum used in Dhrupad music</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/41.png" alt="Pakhawaj drum Dhrupad performance photo" data-caption="A musician playing the pakhawaj in Dhrupad music." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/42.png" alt="Pakhawaj instrument close up photo" data-caption="A pakhawaj, a long barrel-shaped drum." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Music</td><td>Dhrupad</td></tr><tr><td>Exponents</td><td>Kunal Patil, Tota Ram Sharma, Bhavani Shankar, Ustad Rahman Khan, Kelucharan Mohapatra</td></tr></tbody></table>
    `
  },
  63: {
    questext: "The pakhawaj is used in",
    options: ["Qawwali", "Carnatic music", "Bollywood songs only", "Dhrupad music"],
    correct: "4",
    exptext: "✅ The pakhawaj goes with Dhrupad. 📌 Pakhawaj and Dhrupad. ❌ Carnatic music uses the mridangam."
  },
  64: {
    type: "concept", icon: "🥁", accent: "#65a30d", pauseTimer: true,
    title: "Mridangam",
    html: `
      <p class="cp-lead">The mridangam is a <u>double-headed drum</u> used in South Indian classical music.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/43.png" alt="Umayalpuram K Sivaraman mridangam photo" data-caption="Umayalpuram K. Sivaraman, a great mridangam player." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/44.png" alt="Mridangam double headed drum photo" data-caption="A mridangam, a double-headed drum from South India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Artist</th><th>Awards</th></tr></thead><tbody><tr><td>Umayalpuram K. Sivaraman</td><td>Sangeet Natak Akademi 1992; Padma Bhushan 2003; Padma Vibhushan 2010</td></tr><tr><td>Other exponents</td><td>Guruvayur Dorai, Rajna Swaminathan, R. V. Raghavan</td></tr></tbody></table>
    `
  },
  65: {
    questext: "Umayalpuram K. Sivaraman is famous for playing the",
    options: ["Ghatam", "Tabla", "Mridangam", "Violin"],
    correct: "3",
    exptext: "✅ He is a famous mridangam player. 📌 Sivaraman and mridangam. ❌ The ghatam is linked with E. M. Subramaniyam."
  },
  66: {
    questext: "Mridangam is used in",
    options: ["Hindustani classical music", "South Indian classical music", "Folk music of Punjab", "Western orchestra"],
    correct: "2",
    exptext: "✅ The mridangam is the main drum of South Indian music. 📌 South, mridangam. ❌ Hindustani music uses the tabla and pakhawaj."
  },
  67: {
    type: "concept", icon: "🏺", accent: "#16a34a", pauseTimer: true,
    title: "Ghatam",
    html: `
      <p class="cp-lead">The ghatam is a <u>clay pot used as a percussion instrument</u>.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/45.png" alt="Ghatam clay pot percussion instrument photo" data-caption="A ghatam, a clay pot used as a percussion instrument." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/46.png" alt="Vikku Vinayakram ghatam player photo" data-caption="Vikku Vinayakram, a famous ghatam player." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Artist</th><th>Fact</th></tr></thead><tbody><tr><td>E. M. Subramaniyam</td><td>Title Kalaimamani 2000; Sangeet Natak Akademi Award 2011</td></tr><tr><td>T. H. Vinayakram (Vikku Vinayakram)</td><td>Padma Bhushan 2014</td></tr><tr><td>Related instrument</td><td>Pudukkottai Dakshinamurthi Pillai is renowned for the kanjira</td></tr></tbody></table>
      <div class="cp-note trap">The ghatam is a clay pot, so it is an idiophone, not a membranophone.</div>
    `
  },
  68: {
    questext: "Which instrument is a clay pot used for percussion?",
    options: ["Ghatam", "Tabla", "Pakhawaj", "Mridangam"],
    correct: "1",
    exptext: "✅ The ghatam is made of clay and struck with the hands. 📌 Ghatam equals pot. ❌ The tabla, pakhawaj and mridangam have skin."
  },
  69: {
    questext: "Vikku Vinayakram is associated with the",
    options: ["Sitar", "Flute", "Guitar", "Ghatam"],
    correct: "4",
    exptext: "✅ T. H. Vinayakram is a famous ghatam player who received the Padma Bhushan in 2014. 📌 Vikku, pot. ❌ The sitar belongs to Ravi Shankar."
  },
  70: {
    type: "concept", icon: "🥁", accent: "#059669", pauseTimer: true,
    title: "Drums",
    html: `
      <p class="cp-lead">Drums <u>make sound when they are struck</u>. In Indian music, the best-known modern drummer is Sivamani.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/47.png" alt="Sivamani drummer live concert photo" data-caption="Sivamani playing a drum kit on stage." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Musical_Instruments/48.png" alt="Drum kit close up photo" data-caption="A drum kit with its drums and cymbals." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Type</td><td>Percussion</td></tr><tr><td>Exponent</td><td>Sivamani</td></tr></tbody></table>
    `
  },
  71: {
    questext: "Which musician is a well-known exponent of the drums?",
    options: ["Zakir Hussain", "Ravi Shankar", "Sivamani", "Ram Narayan"],
    correct: "3",
    exptext: "✅ Sivamani is the famous drummer. 📌 Sivamani, the drummer. ❌ Zakir Hussain plays the tabla."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Musical_Instruments/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a gold-lined sitar, a pair of tabla drums, a bamboo flute and a shehnai arranged elegantly with soft musical notes" },
  "images/General_Awareness/Static_GK/Musical_Instruments/1.png": { t: "fig", about: "Four rounded boxes in a row: Tantu Vadya (strings), Sushira Vadya (air), Avanaddha Vadya (stretched skin), Ghana Vadya (solid), each with one example below." },
  "images/General_Awareness/Static_GK/Musical_Instruments/2.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sitar tabla flute shehnai instruments together photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/2.png. four Indian instruments placed together",
  "images/General_Awareness/Static_GK/Musical_Instruments/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Xylophone and bells percussion instruments photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/3.png. a xylophone and bells",
  "images/General_Awareness/Static_GK/Musical_Instruments/4.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tabla and mridangam stretched skin drums photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/4.png. tabla and mridangam",
  "images/General_Awareness/Static_GK/Musical_Instruments/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kamaicha Manganiar Rajasthan folk musician photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/5.png. a Manganiar musician playing the kamaicha",
  "images/General_Awareness/Static_GK/Musical_Instruments/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kartal wooden clappers Rajasthan folk music photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/6.png. wooden clappers in a performer's hands",
  "images/General_Awareness/Static_GK/Musical_Instruments/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandit Ravi Shankar playing sitar photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/7.png. Ravi Shankar seated with his sitar",
  "images/General_Awareness/Static_GK/Musical_Instruments/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sitar instrument close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/8.png. the neck and strings of a sitar",
  "images/General_Awareness/Static_GK/Musical_Instruments/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Amjad Ali Khan sarod performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/9.png. Ustad Amjad Ali Khan playing the sarod",
  "images/General_Awareness/Static_GK/Musical_Instruments/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sarod instrument metal fingerboard photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/10.png. a sarod with a metal fingerboard",
  "images/General_Awareness/Static_GK/Musical_Instruments/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandit Shivkumar Sharma santoor photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/11.png. Shivkumar Sharma playing the santoor",
  "images/General_Awareness/Static_GK/Musical_Instruments/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Santoor instrument trapezoid wooden hammers photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/12.png. a santoor with two wooden mallets",
  "images/General_Awareness/Static_GK/Musical_Instruments/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pandit Ram Narayan sarangi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/13.png. Pandit Ram Narayan playing the sarangi",
  "images/General_Awareness/Static_GK/Musical_Instruments/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sarangi instrument bowed short neck photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/14.png. a sarangi lying with its bow",
  "images/General_Awareness/Static_GK/Musical_Instruments/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Saraswati Veena South Indian classical instrument photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/15.png. a Saraswati Veena",
  "images/General_Awareness/Static_GK/Musical_Instruments/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Samudragupta coin playing veena Gupta gold coin photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/16.png. a gold coin showing a king with a veena",
  "images/General_Awareness/Static_GK/Musical_Instruments/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rudra Veena Zia Mohiuddin Dagar photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/17.png. a musician with a rudraveena",
  "images/General_Awareness/Static_GK/Musical_Instruments/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Rudra Veena instrument two large gourds photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/18.png. a rudraveena with two gourds",
  "images/General_Awareness/Static_GK/Musical_Instruments/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Surbahar instrument bass sitar photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/19.png. a surbahar",
  "images/General_Awareness/Static_GK/Musical_Instruments/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Annapurna Devi surbahar musician photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/20.png. Annapurna Devi playing the surbahar",
  "images/General_Awareness/Static_GK/Musical_Instruments/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"T N Krishnan violin concert photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/21.png. T. N. Krishnan playing the violin",
  "images/General_Awareness/Static_GK/Musical_Instruments/22.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Violin and bow close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/22.png. a violin and bow",
  "images/General_Awareness/Static_GK/Musical_Instruments/23.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"U Srinivas mandolin concert photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/23.png. U. Srinivas playing the mandolin",
  "images/General_Awareness/Static_GK/Musical_Instruments/24.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mandolin instrument close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/24.png. a mandolin with its pick",
  "images/General_Awareness/Static_GK/Musical_Instruments/25.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Brij Bhushan Kabra Hawaiian guitar photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/25.png. Brij Bhushan Kabra with his guitar",
  "images/General_Awareness/Static_GK/Musical_Instruments/26.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Acoustic guitar six strings close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/26.png. an acoustic guitar",
  "images/General_Awareness/Static_GK/Musical_Instruments/27.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Vishwa Mohan Bhatt Mohan Veena photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/27.png. Pandit Vishwa Mohan Bhatt with the Mohan Veena",
  "images/General_Awareness/Static_GK/Musical_Instruments/28.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mohan Veena instrument close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/28.png. a Mohan Veena",
  "images/General_Awareness/Static_GK/Musical_Instruments/29.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ektara folk instrument gourd bamboo photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/29.png. an ektara",
  "images/General_Awareness/Static_GK/Musical_Instruments/30.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Baul singer playing ektara photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/30.png. a folk singer with an ektara",
  "images/General_Awareness/Static_GK/Musical_Instruments/31.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Hariprasad Chaurasia bansuri flute concert photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/31.png. Hariprasad Chaurasia playing the bansuri",
  "images/General_Awareness/Static_GK/Musical_Instruments/32.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Bansuri bamboo flute fingerholes photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/32.png. a bamboo bansuri",
  "images/General_Awareness/Static_GK/Musical_Instruments/33.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ustad Bismillah Khan shehnai photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/33.png. Ustad Bismillah Khan playing the shehnai",
  "images/General_Awareness/Static_GK/Musical_Instruments/34.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Shehnai wind instrument photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/34.png. a shehnai",
  "images/General_Awareness/Static_GK/Musical_Instruments/35.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nadaswaram temple musicians South India photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/35.png. musicians playing nadaswaram",
  "images/General_Awareness/Static_GK/Musical_Instruments/36.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nadaswaram instrument close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/36.png. a nadaswaram",
  "images/General_Awareness/Static_GK/Musical_Instruments/37.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Harmonium keyboard instrument photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/37.png. a harmonium",
  "images/General_Awareness/Static_GK/Musical_Instruments/38.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tulsidas Borkar harmonium player photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/38.png. Tulsidas Borkar playing the harmonium",
  "images/General_Awareness/Static_GK/Musical_Instruments/39.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Zakir Hussain tabla performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/39.png. Zakir Hussain playing the tabla",
  "images/General_Awareness/Static_GK/Musical_Instruments/40.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tabla pair drums close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/40.png. a pair of tabla drums",
  "images/General_Awareness/Static_GK/Musical_Instruments/41.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pakhawaj drum Dhrupad performance photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/41.png. a musician playing the pakhawaj",
  "images/General_Awareness/Static_GK/Musical_Instruments/42.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pakhawaj instrument close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/42.png. a pakhawaj",
  "images/General_Awareness/Static_GK/Musical_Instruments/43.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Umayalpuram K Sivaraman mridangam photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/43.png. Umayalpuram K. Sivaraman playing the mridangam",
  "images/General_Awareness/Static_GK/Musical_Instruments/44.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mridangam double headed drum photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/44.png. a mridangam",
  "images/General_Awareness/Static_GK/Musical_Instruments/45.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Ghatam clay pot percussion instrument photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/45.png. a ghatam",
  "images/General_Awareness/Static_GK/Musical_Instruments/46.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Vikku Vinayakram ghatam player photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/46.png. Vikku Vinayakram playing the ghatam",
  "images/General_Awareness/Static_GK/Musical_Instruments/47.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Sivamani drummer live concert photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/47.png. Sivamani playing the drums",
  "images/General_Awareness/Static_GK/Musical_Instruments/48.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Drum kit close up photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Musical_Instruments/48.png. a drum kit"
});

/* CHANGE LOG
   - The Kamaicha is a bowed string instrument played by the Manganiar community of western Rajasthan; it is not a flute.
   - Pandit Ravi Shankar was the first Indian to win a Grammy (for West Meets East, 1968); the claim that he won the most Grammys among Indians is left out because Zakir Hussain also holds several and counts differ.
   - The Santoor is traced to the ancient hundred-stringed Shatatantri Veena; the modern instrument usually has about 72 strings.
   - The captions in the printed pages that show Jayanthi Kumaresh beside the Sarangi belong to the Veena, so she is listed under the Veena.
   - Raghunath Prasanna is listed as a Shehnai player only; the printed remark that he also plays the flute was left out as unclear.
   - Padma Vibhushan year for Ali Akbar Khan was left out because the printed year was doubtful.
*/