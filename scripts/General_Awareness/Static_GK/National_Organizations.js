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

/* Field: General_Awareness · Subject: Static_GK · Chapter: National_Organisations · 12 concept pages (+ overview) · 36 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🇮🇳", accent: "#4f46e5", pauseTimer: true,
    title: "Class Overview — National Organisations of India",
    thumb: {
      image: "images/General_Awareness/Static_GK/National_Organisations/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "STATIC GK",
      line2: "NATIONAL INSTITUTES",
      line3: "WHICH CITY?",
      badge: "FULL CLASS",
      ribbon: "LOCATIONS • TRICKS • QUESTIONS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Important Institutes of India and Their Locations | Static GK for SSC CGL",
      altTitles: ["ISRO DRDO AIIMS NIMHANS Locations Trick", "Indian Research Institutes Location Trick in One Class"],
      description: "Questions on institutes and their locations come in almost every General Awareness paper. In this class you learn them city by city, in simple words, with small memory tricks.\n\n📌 IN THIS CLASS\n✅ Science and research institutes\n✅ Agriculture related institutes\n✅ Medical and health institutes\n✅ Defence and development related institutes\n✅ Arts, trade, sports and other institutions\n✅ Exam-style practice questions\n\n⏱️ CHAPTERS\n00:00 Class overview\n00:00 Science and research institutes\n\n👍 Like, share, subscribe.\n\n#SSCCGL #StaticGK #Institutes",
      tags: ["important institutes of india", "institutes and locations", "static gk for ssc cgl", "ssc cgl general awareness", "national organisations", "research institutes india", "icar institutes", "aiims nimhans jipmer", "isro drdo hal bel", "headquarters tricks", "gk tricks", "important gk questions", "sports institutes india", "mountaineering institutes", "akademi headquarters", "banking railways defence gk", "one shot static gk", "location based questions", "full class", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "National Organisations S"],
      hashtags: ["SSCCGL", "StaticGK", "Institutes"],
      thumbText: "INDIAN INSTITUTES: WHICH CITY?",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🇮🇳 New class is live: Important institutes of India and their locations. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview\n00:00 Science and research institutes",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on India's important institutes and where each one is located</u>. These questions are asked again and again in General Awareness, so we learn them in small groups with easy memory tricks.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>12</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>36</b><span>Questions</span></div>
        <div class="cp-stat"><b>~60 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Science and Research Institutes</b><br>Twenty-two research bodies that study space, the sea, metals, the brain and more, and the city where each one stands.</li>
        <li><b>Agriculture Related Institutes</b><br>Research centres for crops, sugar, spices, animals, soil and dry land, grouped so that each city has a clear link.</li>
        <li><b>Medical and Health Institutes</b><br>The great medical colleges and research centres, and which city is linked with the mind, with viruses and with nutrition.</li>
        <li><b>Defence and Development Related Institutes</b><br>Defence, space, road and electronics bodies, with their headquarters.</li>
        <li><b>Other Important Institutions</b><br>Arts academies, museums, design and trade bodies, sports and mountaineering institutes, and a few special science centres.</li>
        <li><b>Practice</b><br>Questions after every topic, each with a short, plain explanation.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> A direct question such as "Where is this institute located?" appears in almost every General Awareness paper. Grouping institutes by city turns a long list into a few easy pictures.</div>
    `
  },
  2: {
    type: "concept", icon: "🔬", accent: "#3b82f6", pauseTimer: true,
    title: "Science and Research Institutes (Part 1)",
    html: `
      <p class="cp-lead">India has many research institutes where scientists study metals, machines, the sky and nature. <u>Knowing the city of each institute is one of the most common questions in General Awareness.</u> This first part covers eleven institutes.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/1.png" alt="Council of Scientific and Industrial Research headquarters Anusandhan Bhawan New Delhi pho" data-caption="The headquarters of the Council of Scientific and Industrial Research in New Delhi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Council of Scientific and Industrial Research (CSIR) is the large parent body of many national laboratories, and its own office is in New Delhi. Many of the other laboratories are named after their work, so the name gives a clue about the field.</p>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>Council of Scientific and Industrial Research (CSIR)</td><td>New Delhi</td></tr><tr><td>Indian Academy of Sciences</td><td>Bangalore, Karnataka</td></tr><tr><td>Indian National Science Academy</td><td>New Delhi</td></tr><tr><td>Raman Research Institute</td><td>Bangalore, Karnataka</td></tr><tr><td>National Metallurgical Laboratory</td><td>Jamshedpur, Jharkhand</td></tr><tr><td>Central Mechanical Engineering Research Institute</td><td>Durgapur, West Bengal</td></tr><tr><td>Central Salt and Marine Chemicals Research Institute</td><td>Bhavnagar, Gujarat</td></tr><tr><td>Centre for Ecological Sciences</td><td>Bangalore, Karnataka</td></tr><tr><td>National Dope Testing Laboratory</td><td>New Delhi</td></tr><tr><td>Indian Institute of Astrophysics</td><td>Bangalore, Karnataka</td></tr><tr><td>Indian Statistical Institute</td><td>Kolkata, West Bengal</td></tr></tbody></table>
      <p class="cp-lead">Notice that four of these are in Bangalore: the Indian Academy of Sciences, the Raman Research Institute, the Centre for Ecological Sciences and the Indian Institute of Astrophysics. Bangalore is a city well known for science.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/2.png" alt="Schematic, not a map. Left: a big box headed Bangalore with four small boxes inside: India" data-caption="Four science institutes stand in Bangalore, while three others match their city's industry." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> The name Central Salt and Marine Chemicals Research Institute tells you the work is about salt and sea chemicals, and Bhavnagar in Gujarat lies near the sea, so the location is easy to remember.</div>
      <div class="cp-note trap">Do not mix up the Indian National Science Academy and the Indian Academy of Sciences. The first is in New Delhi and the second is in Bangalore. Also, the Indian Statistical Institute is in Kolkata, not in Delhi.</div>
      <div class="cp-note exam">Remember three pairs: metals in Jamshedpur, machines in Durgapur and salt in Bhavnagar.</div>
      <div class="cp-mnemonic">Metals in Jamshedpur, machines in Durgapur, salt in Bhavnagar.</div>
    `
  },
  3: {
    questext: "The National Metallurgical Laboratory is located in which city?",
    options: ["Durgapur", "Jamshedpur", "Bhavnagar", "Kolkata"],
    correct: "2",
    exptext: "✅ The National Metallurgical Laboratory is in Jamshedpur, Jharkhand. 📌 Metals go with the steel city of Jamshedpur. ❌ Durgapur is wrong because that city has the mechanical engineering institute."
  },
  4: {
    questext: "Which of the following institutes is NOT located in Bangalore?",
    options: ["Raman Research Institute", "Indian Academy of Sciences", "Indian Institute of Astrophysics", "Indian Statistical Institute"],
    correct: "4",
    exptext: "✅ The Indian Statistical Institute is in Kolkata. 📌 Statistics and Kolkata go together. ❌ The Indian Academy of Sciences is wrong because it is in Bangalore."
  },
  5: {
    questext: "Consider the following statements:\n1. The Central Mechanical Engineering Research Institute is in Durgapur, West Bengal.\n2. The Indian National Science Academy is in Bangalore.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The Indian National Science Academy is in New Delhi. 📌 National goes with the national capital. ❌ Statement 2 fails because the Bangalore body is the Indian Academy of Sciences."
  },
  6: {
    type: "concept", icon: "🛰️", accent: "#22c55e", pauseTimer: true,
    title: "Science and Research Institutes (Part 2)",
    html: `
      <p class="cp-lead">This second part has eleven more research institutes. <u>Many of them have a work area that is easy to link with the city.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/3.png" alt="Tata Institute of Fundamental Research Colaba Mumbai building photo" data-caption="The Tata Institute of Fundamental Research in Mumbai, a leading centre for basic science." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>Tata Institute of Fundamental Research</td><td>Mumbai, Maharashtra</td></tr><tr><td>National Institute of Ocean Technology</td><td>Chennai, Tamil Nadu</td></tr><tr><td>National Environmental Engineering Research Institute</td><td>Nagpur, Maharashtra</td></tr><tr><td>Indian Institute of Tropical Meteorology</td><td>Pune, Maharashtra</td></tr><tr><td>National Physical Laboratory</td><td>New Delhi</td></tr><tr><td>National Institute of Science Education and Research (NISER)</td><td>Bhubaneswar, Odisha</td></tr><tr><td>Indian Institute of Geomagnetism</td><td>Navi Mumbai, Maharashtra</td></tr><tr><td>Aryabhatta Research Institute of Observational Sciences (ARIES)</td><td>Nainital, Uttarakhand</td></tr><tr><td>Bose Institute</td><td>Kolkata, West Bengal</td></tr><tr><td>Institute of Genomics and Integrative Biology</td><td>New Delhi</td></tr><tr><td>National Brain Research Centre</td><td>Manesar, Haryana</td></tr></tbody></table>
      <p class="cp-lead">Meteorology means the study of weather. Geomagnetism means the study of the magnetic field of the Earth. Genomics means the study of the full set of genes of a living thing.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/4.png" alt="Schematic, not a map. A memory chart with five rows, each row a field then a city: Ocean t" data-caption="A memory chart linking each field of science with its city." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A question asks where weather in the tropics is studied. The Indian Institute of Tropical Meteorology is the answer, and it stands in Pune.</div>
      <div class="cp-note trap">Do not place the Bose Institute in Mumbai or the Tata Institute of Fundamental Research in Kolkata. Bose is in Kolkata, and Tata is in Mumbai. Also remember that the National Physical Laboratory and the Institute of Genomics and Integrative Biology are both in New Delhi.</div>
      <div class="cp-note exam">The three common questions are the National Institute of Ocean Technology in Chennai, the Aryabhatta Research Institute of Observational Sciences in Nainital and the National Brain Research Centre in Manesar.</div>
    `
  },
  7: {
    questext: "The National Institute of Ocean Technology is located in which city?",
    options: ["Kochi", "Visakhapatnam", "Chennai", "Mumbai"],
    correct: "3",
    exptext: "✅ The National Institute of Ocean Technology is in Chennai, Tamil Nadu. 📌 Ocean work goes with a long coast, and Chennai lies on the coast. ❌ Kochi is wrong because no such institute is there."
  },
  8: {
    questext: "The Aryabhatta Research Institute of Observational Sciences is located in which place?",
    options: ["Nainital", "Dehradun", "Shimla", "Bhubaneswar"],
    correct: "1",
    exptext: "✅ The institute is in Nainital, Uttarakhand, where the sky is clear for watching stars. 📌 Aryabhatta looks at the sky, and Nainital is a hill town with clear nights. ❌ Dehradun is wrong because the Forest Research Institute is there."
  },
  9: {
    questext: "Which of the following pairs is correctly matched?",
    options: ["Bose Institute and Mumbai", "National Brain Research Centre and Manesar", "National Institute of Science Education and Research and Pune", "Indian Institute of Tropical Meteorology and Chennai"],
    correct: "2",
    exptext: "✅ The National Brain Research Centre is at Manesar, Haryana. 📌 Brain is in Manesar, and weather is in Pune. ❌ The Bose Institute pair is wrong because Bose is in Kolkata."
  },
  10: {
    type: "concept", icon: "🌾", accent: "#f59e0b", pauseTimer: true,
    title: "Agriculture Related Institutes (Part 1): Crops and Sugar",
    html: `
      <p class="cp-lead">Agriculture research institutes work to grow better crops and to help farmers earn more. <u>This part covers the institutes for field crops and sugar.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/5.png" alt="Indian Agricultural Research Institute Pusa campus New Delhi photo" data-caption="The Indian Agricultural Research Institute campus in New Delhi, known as Pusa." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <p class="cp-lead">The Indian Council of Agricultural Research (ICAR) is the main body that guides farm research in India, and its office is in New Delhi. Most crop institutes are named after their crop, so it is easy to remember what each one studies.</p>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>Indian Agricultural Research Institute</td><td>New Delhi</td></tr><tr><td>Indian Council of Agricultural Research (ICAR)</td><td>New Delhi</td></tr><tr><td>Central Sugarcane Research Institute (Sugarcane Breeding Institute)</td><td>Coimbatore, Tamil Nadu</td></tr><tr><td>Indian Institute of Sugarcane Research</td><td>Lucknow, Uttar Pradesh</td></tr><tr><td>National Sugar Institute</td><td>Kanpur, Uttar Pradesh</td></tr><tr><td>National Rice Research Institute</td><td>Cuttack, Odisha</td></tr><tr><td>Indian Institute of Maize Research</td><td>Ludhiana, Punjab</td></tr><tr><td>Indian Institute of Millets Research</td><td>Hyderabad, Telangana</td></tr><tr><td>Indian Institute of Oilseeds Research</td><td>Hyderabad, Telangana</td></tr><tr><td>Indian Institute of Pulses Research</td><td>Kanpur, Uttar Pradesh</td></tr><tr><td>Central Institute for Cotton Research</td><td>Nagpur, Maharashtra</td></tr><tr><td>Directorate of Rapeseed-Mustard Research</td><td>Bharatpur, Rajasthan</td></tr></tbody></table>
      <p class="cp-lead">Millets are small grains such as bajra and jowar. Oilseeds are seeds from which oil is pressed, and pulses are dal crops. Notice that Hyderabad holds two institutes (millets and oilseeds) and Kanpur holds two (sugar and pulses).</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/6.png" alt="Schematic, not a map. A table-like picture with city headings and crop icons: Cuttack - ri" data-caption="Each city is linked to a crop: rice, maize, millets, oilseeds, sugar, pulses, cotton or mustard." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A question asks where rice research is done. The National Rice Research Institute is at Cuttack in Odisha, a state where rice is the main food.</div>
      <div class="cp-note trap">There are two sugar bodies and two cities. The Indian Institute of Sugarcane Research is in Lucknow, but the National Sugar Institute is in Kanpur.</div>
      <div class="cp-note exam">The easy pairs to learn are rice in Cuttack, maize in Ludhiana and cotton in Nagpur.</div>
      <div class="cp-mnemonic">Cuttack rice, Ludhiana maize, Nagpur cotton, Hyderabad millets and oilseeds.</div>
    `
  },
  11: {
    questext: "The Indian Institute of Maize Research is located in which city?",
    options: ["Kanpur", "Nagpur", "Cuttack", "Ludhiana"],
    correct: "4",
    exptext: "✅ The Indian Institute of Maize Research is in Ludhiana, Punjab. 📌 Maize goes with Ludhiana. ❌ Kanpur is wrong because it has the pulses and sugar institutes."
  },
  12: {
    questext: "The National Rice Research Institute is located in which city?",
    options: ["Hyderabad", "Coimbatore", "Cuttack", "Ludhiana"],
    correct: "3",
    exptext: "✅ The National Rice Research Institute is in Cuttack, Odisha. 📌 Cuttack means rice. ❌ Coimbatore is wrong because it has the Sugarcane Breeding Institute."
  },
  13: {
    questext: "Consider the following statements:\n1. The Indian Institute of Millets Research and the Indian Institute of Oilseeds Research are both in Hyderabad.\n2. The Central Institute for Cotton Research is in Kanpur.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The Central Institute for Cotton Research is in Nagpur. 📌 Cotton and Nagpur go together. ❌ Statement 2 is wrong because Kanpur holds the sugar and pulses institutes."
  },
  14: {
    type: "concept", icon: "🌶️", accent: "#ef4444", pauseTimer: true,
    title: "Agriculture Related Institutes (Part 2): Gardens and Spices",
    html: `
      <p class="cp-lead">Horticulture means growing fruits, vegetables, flowers and spices in gardens. <u>This part covers the institutes for these crops, mostly in southern India.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/7.png" alt="Kochi spices Kerala cardamom pepper market photo" data-caption="Spices from Kerala, the region linked with the Spices Board of India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>Indian Institute of Horticulture Research</td><td>Bengaluru, Karnataka</td></tr><tr><td>Central Institute for Subtropical Horticulture</td><td>Lucknow, Uttar Pradesh</td></tr><tr><td>Indian Institute of Spices Research</td><td>Kozhikode (Calicut), Kerala</td></tr><tr><td>Central Tuber Crops Research Institute</td><td>Thiruvananthapuram, Kerala</td></tr><tr><td>National Research Centre for Banana</td><td>Tiruchirappalli, Tamil Nadu</td></tr><tr><td>Spices Board of India</td><td>Kochi, Kerala</td></tr><tr><td>National Bureau of Plant Genetic Resources</td><td>New Delhi</td></tr></tbody></table>
      <p class="cp-lead">Tuber crops are crops that grow as thick roots under the ground, such as cassava and sweet potato. A plant genetic resource means a seed or plant kept safe so that its useful qualities are never lost.</p>
      <p class="cp-lead">Kerala holds three of these institutes, and each has a different city, which is where mistakes happen.</p>
      <div class="cp-example"><b>Example:</b> If a question says the research centre for spices, answer Kozhikode. If it says the Spices Board, which helps with spice trade, answer Kochi.</div>
      <div class="cp-note trap">The Indian Institute of Spices Research is in Kozhikode, but the Spices Board of India is in Kochi. Do not swap them.</div>
      <div class="cp-note exam">Remember Kerala has three cities: Kozhikode for spice research, Thiruvananthapuram for tuber crops and Kochi for the Spices Board.</div>
    `
  },
  15: {
    questext: "The Indian Institute of Spices Research is located in which city?",
    options: ["Kochi", "Kozhikode", "Thiruvananthapuram", "Kollam"],
    correct: "2",
    exptext: "✅ The institute is in Kozhikode, also called Calicut, in Kerala. 📌 Research is in Kozhikode and the Board is in Kochi. ❌ Kochi is wrong because that is the home of the Spices Board of India."
  },
  16: {
    questext: "The Central Tuber Crops Research Institute is located in which city?",
    options: ["Kochi", "Kozhikode", "Tiruchirappalli", "Thiruvananthapuram"],
    correct: "4",
    exptext: "✅ The Central Tuber Crops Research Institute is in Thiruvananthapuram, Kerala. 📌 Tubers and the capital of Kerala go together. ❌ Tiruchirappalli is wrong because the banana research centre is there."
  },
  17: {
    questext: "Which of the following pairs is correctly matched?",
    options: ["Spices Board of India and Kozhikode", "National Research Centre for Banana and Coimbatore", "National Bureau of Plant Genetic Resources and New Delhi", "Indian Institute of Horticulture Research and Lucknow"],
    correct: "3",
    exptext: "✅ The National Bureau of Plant Genetic Resources is in New Delhi. 📌 The gene bank of plants is kept in the capital. ❌ The last pair is wrong because horticulture research is in Bengaluru, while subtropical horticulture is in Lucknow."
  },
  18: {
    type: "concept", icon: "🐄", accent: "#8b5cf6", pauseTimer: true,
    title: "Agriculture Related Institutes (Part 3): Animals, Soil and Dry Land",
    html: `
      <p class="cp-lead">These institutes look after animals, milk, soil, fish, leather and dry land. <u>They sit in many different states, so each city must be learned with its work.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/8.png" alt="National Dairy Research Institute Karnal campus photo" data-caption="The National Dairy Research Institute campus in Karnal, Haryana." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>National Dairy Research Institute</td><td>Karnal, Haryana</td></tr><tr><td>Indian Veterinary Research Institute</td><td>Izatnagar, Bareilly, Uttar Pradesh</td></tr><tr><td>Central Institute of Fisheries Education</td><td>Mumbai, Maharashtra</td></tr><tr><td>Indian Institute of Soil Sciences</td><td>Bhopal, Madhya Pradesh</td></tr><tr><td>Central Arid Zone Research Institute (CAZRI)</td><td>Jodhpur, Rajasthan</td></tr><tr><td>Indian Grassland and Fodder Research Institute (IGFRI)</td><td>Jhansi, Uttar Pradesh</td></tr><tr><td>Central Agroforestry Research Institute</td><td>Jhansi, Uttar Pradesh</td></tr><tr><td>National Institute of Animal Biotechnology (NIAB)</td><td>Hyderabad, Telangana</td></tr><tr><td>Indian Institute of Agricultural Biotechnology</td><td>Ranchi, Jharkhand</td></tr><tr><td>Central Leather Research Institute</td><td>Chennai, Tamil Nadu</td></tr><tr><td>National Institute for Research on Commercial Agriculture</td><td>Rajahmundry, Andhra Pradesh</td></tr></tbody></table>
      <p class="cp-lead">Arid means very dry, so the Central Arid Zone Research Institute studies the desert, and that is why it sits in Jodhpur in Rajasthan. Fodder means food for animals, and agroforestry means growing trees together with crops.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/9.png" alt="Schematic, not a map. A memory chart with rows: Milk - Karnal; Animal diseases - Izatnagar" data-caption="A memory chart linking each field, such as milk or desert, with its city." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A farmer in a desert area wants advice about dry land. The Central Arid Zone Research Institute in Jodhpur studies exactly that kind of land.</div>
      <div class="cp-note trap">Both the Indian Grassland and Fodder Research Institute and the Central Agroforestry Research Institute are in Jhansi. Do not put one of them in Bhopal.</div>
      <div class="cp-note exam">Remember milk in Karnal, desert in Jodhpur and grass in Jhansi.</div>
    `
  },
  19: {
    questext: "The National Dairy Research Institute is located in which city?",
    options: ["Karnal", "Ludhiana", "Bhopal", "Jhansi"],
    correct: "1",
    exptext: "✅ The National Dairy Research Institute is in Karnal, Haryana. 📌 Milk goes with Karnal. ❌ Ludhiana is wrong because it has the maize institute."
  },
  20: {
    questext: "The Central Arid Zone Research Institute is located in which city?",
    options: ["Bikaner", "Jodhpur", "Jaisalmer", "Jhansi"],
    correct: "2",
    exptext: "✅ The Central Arid Zone Research Institute is in Jodhpur, Rajasthan. 📌 Arid land and a desert city go together. ❌ Jhansi is wrong because it has the grass and tree institutes."
  },
  21: {
    questext: "Which city has both the Indian Grassland and Fodder Research Institute and the Central Agroforestry Research Institute?",
    options: ["Karnal", "Bareilly", "Bhopal", "Jhansi"],
    correct: "4",
    exptext: "✅ Both institutes are in Jhansi, Uttar Pradesh. 📌 Grass, fodder and trees all grow on one city's land. ❌ Bareilly is wrong because the veterinary institute is at Izatnagar near Bareilly."
  },
  22: {
    type: "concept", icon: "🏥", accent: "#14b8a6", pauseTimer: true,
    title: "Medical and Health Institutes (Part 1): Hospitals and Councils",
    html: `
      <p class="cp-lead">These institutes train doctors, treat patients and guide medical research. <u>Each one has a short name that is used in the exam, so the full name and the city must be learned together.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/10.png" alt="All India Institute of Medical Sciences New Delhi main building photo" data-caption="The main building of the All India Institute of Medical Sciences in New Delhi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>All India Institute of Medical Sciences (AIIMS)</td><td>New Delhi</td></tr><tr><td>Post Graduate Institute of Medical Education and Research (PGIMER)</td><td>Chandigarh</td></tr><tr><td>Jawaharlal Institute of Postgraduate Medical Education and Research (JIPMER)</td><td>Puducherry</td></tr><tr><td>National Institute of Mental Health and Neurosciences (NIMHANS)</td><td>Bengaluru, Karnataka</td></tr><tr><td>Central Institute of Psychiatry</td><td>Ranchi, Jharkhand</td></tr><tr><td>National Centre for Disease Control</td><td>New Delhi</td></tr><tr><td>Indian Council of Medical Research (ICMR)</td><td>New Delhi</td></tr><tr><td>National Institute of Epidemiology</td><td>Chennai, Tamil Nadu</td></tr></tbody></table>
      <p class="cp-lead">Neurosciences means the study of the brain and nerves, and psychiatry means the treatment of mental illness. Epidemiology means the study of how diseases spread among people.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/11.png" alt="Schematic, not a map. A memory chart with rows: Mind and brain - Bengaluru and Ranchi; Big" data-caption="A memory chart: mind work in Bengaluru and Ranchi, large colleges in Delhi, Chandigarh and Puducherry." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> If a question asks about the leading institute for mental health, the answer is NIMHANS in Bengaluru. For a second one on mental illness, remember the Central Institute of Psychiatry in Ranchi.</div>
      <div class="cp-note trap">The Post Graduate Institute of Medical Education and Research is in Chandigarh, not in Delhi, and the Jawaharlal Institute is in Puducherry, not in Chennai.</div>
      <div class="cp-note exam">The mind institutes are asked often: Bengaluru for brain and mental health, Ranchi for psychiatry.</div>
      <div class="cp-mnemonic">Delhi, Chandigarh, Puducherry: AIIMS, PGIMER, JIPMER in order.</div>
    `
  },
  23: {
    questext: "The National Institute of Mental Health and Neurosciences is located in which city?",
    options: ["Chennai", "Ranchi", "Bengaluru", "Pune"],
    correct: "3",
    exptext: "✅ The National Institute of Mental Health and Neurosciences is in Bengaluru, Karnataka. 📌 Brain and mind work sits in Bengaluru. ❌ Ranchi is wrong because that city has the Central Institute of Psychiatry."
  },
  24: {
    questext: "The Jawaharlal Institute of Postgraduate Medical Education and Research is located in:",
    options: ["Puducherry", "Chandigarh", "Ranchi", "Chennai"],
    correct: "1",
    exptext: "✅ The institute is in Puducherry. 📌 The letters J and P go together: Jawaharlal and Puducherry. ❌ Chandigarh is wrong because that is where the Post Graduate Institute is."
  },
  25: {
    questext: "The Central Institute of Psychiatry is located in which city?",
    options: ["Bengaluru", "Ranchi", "Pune", "Chennai"],
    correct: "2",
    exptext: "✅ The Central Institute of Psychiatry is in Ranchi, Jharkhand. 📌 Psychiatry in Ranchi and brain science in Bengaluru. ❌ Bengaluru is wrong because that city has the National Institute of Mental Health and Neurosciences."
  },
  26: {
    type: "concept", icon: "🧬", accent: "#ec4899", pauseTimer: true,
    title: "Medical and Health Institutes (Part 2): Viruses, Nutrition and Medicine",
    html: `
      <p class="cp-lead">These institutes study viruses, medicines, food for health and the body's defences. <u>Pune holds two of these institutes, so it is the city to watch.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/12.png" alt="National Institute of Virology Pune campus photo" data-caption="The National Institute of Virology campus in Pune, Maharashtra." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>Central Drug Research Institute</td><td>Lucknow, Uttar Pradesh</td></tr><tr><td>National Institute of Virology</td><td>Pune, Maharashtra</td></tr><tr><td>National AIDS Research Institute</td><td>Pune, Maharashtra</td></tr><tr><td>National Institute of Nutrition</td><td>Hyderabad, Telangana</td></tr><tr><td>Rajiv Gandhi Centre for Biotechnology</td><td>Thiruvananthapuram, Kerala</td></tr><tr><td>National Institute of Occupational Health</td><td>Ahmedabad, Gujarat</td></tr><tr><td>National Institute of Immunology</td><td>New Delhi</td></tr><tr><td>National Institute of Ayurveda</td><td>Jaipur, Rajasthan</td></tr></tbody></table>
      <p class="cp-lead">Virology means the study of viruses. Immunology means the study of how the body fights disease. Occupational health means health of workers at their place of work.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/13.png" alt="Schematic, not a map. Rows with city, then field: Pune - viruses and AIDS; Hyderabad - nut" data-caption="Each city is linked to one field: Pune viruses, Hyderabad nutrition, Jaipur Ayurveda." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> When a new virus appears, the National Institute of Virology in Pune is one of the places where it is studied.</div>
      <div class="cp-note trap">The Central Drug Research Institute is in Lucknow, not in Pune. Pune has the two institutes for viruses and AIDS.</div>
      <div class="cp-note exam">Keep three pairs: viruses in Pune, nutrition in Hyderabad, Ayurveda in Jaipur.</div>
    `
  },
  27: {
    questext: "The National Institute of Ayurveda is located in which city?",
    options: ["Lucknow", "Pune", "Hyderabad", "Jaipur"],
    correct: "4",
    exptext: "✅ The National Institute of Ayurveda is in Jaipur, Rajasthan. 📌 Ayurveda, an ancient Indian medicine, lives in the Pink City. ❌ Lucknow is wrong because that is the home of the Central Drug Research Institute."
  },
  28: {
    questext: "Which city has both the National Institute of Virology and the National AIDS Research Institute?",
    options: ["Hyderabad", "Lucknow", "Pune", "Ahmedabad"],
    correct: "3",
    exptext: "✅ Both institutes are in Pune, Maharashtra. 📌 Pune is the home of viruses and AIDS research. ❌ Hyderabad is wrong because it has the National Institute of Nutrition."
  },
  29: {
    questext: "The National Institute of Nutrition is located in which city?",
    options: ["Hyderabad", "Lucknow", "Pune", "Jaipur"],
    correct: "1",
    exptext: "✅ The National Institute of Nutrition is in Hyderabad, Telangana. 📌 Food and health meet in Hyderabad. ❌ Lucknow is wrong because the drug research institute is there."
  },
  30: {
    type: "concept", icon: "🚀", accent: "#06b6d4", pauseTimer: true,
    title: "Defence and Development Related Institutes",
    html: `
      <p class="cp-lead">These bodies build rockets, aircraft, electronics and roads, and they study defence. <u>Most are in New Delhi or in the Karnataka and Telangana technology cities.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/14.png" alt="Indian Space Research Organisation headquarters Antariksh Bhavan Bengaluru photo" data-caption="The headquarters of the Indian Space Research Organisation in Bengaluru." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/15.png" alt="Defence Research and Development Organisation DRDO Bhawan New Delhi photo" data-caption="The Defence Research and Development Organisation headquarters in New Delhi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Body</th><th>Headquarters</th></tr></thead><tbody><tr><td>Defence Research and Development Organisation (DRDO)</td><td>New Delhi</td></tr><tr><td>Indian Space Research Organisation (ISRO)</td><td>Bengaluru, Karnataka</td></tr><tr><td>Border Roads Organisation (BRO)</td><td>New Delhi</td></tr><tr><td>Hindustan Aeronautics Limited (HAL)</td><td>Bengaluru, Karnataka</td></tr><tr><td>Bharat Electronics Limited (BEL)</td><td>Bengaluru, Karnataka</td></tr><tr><td>Manohar Parrikar Institute for Defence Studies and Analyses</td><td>New Delhi</td></tr><tr><td>Electronics Corporation of India Limited (ECIL)</td><td>Hyderabad, Telangana</td></tr><tr><td>National Highways Authority of India (NHAI)</td><td>New Delhi</td></tr></tbody></table>
      <p class="cp-lead">Aeronautics means the science of flying aircraft. Hindustan Aeronautics Limited builds aircraft and helicopters, and Bharat Electronics Limited makes electronic equipment, mainly for defence. Both are in Bengaluru, together with the space organisation.</p>
      <div class="cp-example"><b>Example:</b> Aircraft, space rockets and defence electronics are three different fields, but one city, Bengaluru, holds the headquarters of all three bodies.</div>
      <div class="cp-note trap">The Defence Research and Development Organisation is in New Delhi, not in Hyderabad. Hyderabad holds only the Electronics Corporation of India Limited in this list.</div>
      <div class="cp-note exam">Bengaluru has three: Indian Space Research Organisation, Hindustan Aeronautics Limited and Bharat Electronics Limited. All the rest, except one, are in New Delhi.</div>
      <div class="cp-mnemonic">Space, wings and electronics in Bengaluru; roads, defence research and highways in New Delhi.</div>
    `
  },
  31: {
    questext: "The headquarters of Hindustan Aeronautics Limited is located in which city?",
    options: ["Hyderabad", "Bengaluru", "Pune", "Nagpur"],
    correct: "2",
    exptext: "✅ Hindustan Aeronautics Limited has its headquarters in Bengaluru, Karnataka. 📌 Aircraft, space and electronics are all in Bengaluru. ❌ Hyderabad is wrong because only the Electronics Corporation of India Limited is there."
  },
  32: {
    questext: "The Electronics Corporation of India Limited is located in which city?",
    options: ["Bengaluru", "New Delhi", "Pune", "Hyderabad"],
    correct: "4",
    exptext: "✅ The Electronics Corporation of India Limited is in Hyderabad, Telangana. 📌 Do not confuse it with Bharat Electronics Limited, which is in Bengaluru. ❌ Bengaluru is wrong because that city has the other electronics company."
  },
  33: {
    questext: "Which of the following has its headquarters in New Delhi?",
    options: ["Indian Space Research Organisation", "Hindustan Aeronautics Limited", "Border Roads Organisation", "Bharat Electronics Limited"],
    correct: "3",
    exptext: "✅ The Border Roads Organisation has its headquarters in New Delhi. 📌 Roads and the capital go together. ❌ Hindustan Aeronautics Limited is wrong because it is in Bengaluru."
  },
  34: {
    questext: "Consider the following statements:\n1. The Indian Space Research Organisation has its headquarters in Bengaluru.\n2. The Defence Research and Development Organisation has its headquarters in Hyderabad.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The Defence Research and Development Organisation is headquartered in New Delhi. 📌 Space in Bengaluru, defence research in the capital. ❌ Statement 2 is wrong because Hyderabad hosts only its large laboratories, not the headquarters."
  },
  35: {
    type: "concept", icon: "🎭", accent: "#84cc16", pauseTimer: true,
    title: "Other Important Institutions (Part 1): Arts, Culture and Museums",
    html: `
      <p class="cp-lead">India has national academies that support art, music, dance, drama and writing. <u>Nearly all of them have their offices in New Delhi, which makes them easy to learn.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/16.png" alt="Indian Museum Kolkata building photo" data-caption="The Indian Museum in Kolkata, one of the oldest museums in the country." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/17.png" alt="National Gallery of Modern Art Jaipur House New Delhi photo" data-caption="The National Gallery of Modern Art in New Delhi." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Institution</th><th>Location</th></tr></thead><tbody><tr><td>Lalit Kala Akademi</td><td>New Delhi</td></tr><tr><td>Sangeet Natak Akademi</td><td>New Delhi</td></tr><tr><td>Sahitya Akademi</td><td>New Delhi</td></tr><tr><td>Indira Gandhi National Centre for the Arts (IGNCA)</td><td>New Delhi</td></tr><tr><td>National Archives of India</td><td>New Delhi</td></tr><tr><td>National Gallery of Modern Art</td><td>New Delhi</td></tr><tr><td>Archaeological Survey of India (ASI)</td><td>New Delhi</td></tr><tr><td>Indian Museum</td><td>Kolkata, West Bengal</td></tr><tr><td>Tagore Centre for the Study of Culture and Civilisation</td><td>Shimla, Himachal Pradesh</td></tr></tbody></table>
      <p class="cp-lead">An akademi is a national body that supports one art. Lalit Kala Akademi is for fine arts such as painting, Sangeet Natak Akademi is for music, dance and drama, and Sahitya Akademi is for literature.</p>
      <div class="cp-example"><b>Example:</b> A writer wins a national award for a novel. The award comes from Sahitya Akademi, which is in New Delhi, not in the writer's home city.</div>
      <div class="cp-note trap">Only two items in this list are outside New Delhi: the Indian Museum is in Kolkata and the Tagore Centre is in Shimla.</div>
      <div class="cp-note exam">A common question asks which one is outside the capital. The answer is the Indian Museum in Kolkata.</div>
      <div class="cp-mnemonic">Everything for the arts is in the capital, except the museum in Kolkata and the Tagore centre in Shimla.</div>
    `
  },
  36: {
    questext: "Which of the following is located in Kolkata?",
    options: ["National Gallery of Modern Art", "Archaeological Survey of India", "Indian Museum", "National Archives of India"],
    correct: "3",
    exptext: "✅ The Indian Museum is in Kolkata, West Bengal. 📌 It is the only major museum here that is outside the capital. ❌ The National Archives of India is wrong because it is in New Delhi."
  },
  37: {
    questext: "Sangeet Natak Akademi, the national body for music, dance and drama, is located in which city?",
    options: ["New Delhi", "Kolkata", "Shimla", "Pune"],
    correct: "1",
    exptext: "✅ Sangeet Natak Akademi is in New Delhi. 📌 All three akademis are in the capital. ❌ Kolkata is wrong because only the Indian Museum is there."
  },
  38: {
    questext: "The Tagore Centre for the Study of Culture and Civilisation is located in which city?",
    options: ["Kolkata", "Santiniketan", "New Delhi", "Shimla"],
    correct: "4",
    exptext: "✅ The Tagore Centre is in Shimla, Himachal Pradesh. 📌 Tagore in the hills of Shimla. ❌ Kolkata is tempting because Tagore was from Bengal, but the centre is not there."
  },
  39: {
    type: "concept", icon: "🏷️", accent: "#f97316", pauseTimer: true,
    title: "Other Important Institutions (Part 2): Design, Trade and Standards",
    html: `
      <p class="cp-lead">This group covers bodies for fashion, design, foreign trade, tourism, quality marks and the press. <u>Most are in New Delhi, with a few important exceptions.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/18.png" alt="Indian Standards Institution ISI mark on product photo" data-caption="The ISI quality mark, which is given by the Bureau of Indian Standards." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institution</th><th>Location</th></tr></thead><tbody><tr><td>National Institute of Fashion Technology (NIFT)</td><td>New Delhi</td></tr><tr><td>National Institute of Design (NID)</td><td>Ahmedabad, Gujarat</td></tr><tr><td>Indian Institute of Foreign Trade (IIFT)</td><td>New Delhi</td></tr><tr><td>Federation of Indian Chambers of Commerce and Industry (FICCI)</td><td>New Delhi</td></tr><tr><td>Indian Institute of Tourism and Travel Management</td><td>Gwalior, Madhya Pradesh</td></tr><tr><td>Bureau of Indian Standards (BIS)</td><td>New Delhi</td></tr><tr><td>Food Safety and Standards Authority of India (FSSAI)</td><td>New Delhi</td></tr><tr><td>Indian Patent Office</td><td>Kolkata, West Bengal</td></tr><tr><td>Press Council of India</td><td>New Delhi</td></tr><tr><td>National Statistical Office (formerly the National Sample Survey Organisation)</td><td>New Delhi</td></tr></tbody></table>
      <p class="cp-lead">A patent is a legal right given to an inventor so that nobody else can copy the invention. The Bureau of Indian Standards gives quality marks, and the Food Safety and Standards Authority of India sets rules for safe food.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/19.png" alt="Schematic, not a map. Three icon cards: a pair of scissors and cloth labelled Fashion - Ne" data-caption="Fashion is in New Delhi, design is in Ahmedabad and patents are in Kolkata." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> An inventor wants a legal right over a new machine. The application goes to the Indian Patent Office, which has its headquarters in Kolkata.</div>
      <div class="cp-note trap">Fashion and design are different bodies in different cities. The National Institute of Fashion Technology is in New Delhi, and the National Institute of Design is in Ahmedabad.</div>
      <div class="cp-note exam">Three exceptions: design in Ahmedabad, patent in Kolkata and tourism management in Gwalior.</div>
    `
  },
  40: {
    questext: "The National Institute of Design is located in which city?",
    options: ["Bengaluru", "Ahmedabad", "New Delhi", "Pune"],
    correct: "2",
    exptext: "✅ The National Institute of Design is in Ahmedabad, Gujarat. 📌 Design and Ahmedabad go together. ❌ New Delhi is wrong because that city has the fashion institute."
  },
  41: {
    questext: "The Indian Institute of Tourism and Travel Management is located in which city?",
    options: ["Kolkata", "Jaipur", "Agra", "Gwalior"],
    correct: "4",
    exptext: "✅ The Indian Institute of Tourism and Travel Management is in Gwalior, Madhya Pradesh. 📌 Gwalior, a historic fort city, trains tourism managers. ❌ Agra is tempting because of the Taj Mahal, but the institute is not there."
  },
  42: {
    questext: "The headquarters of the Indian Patent Office is located in which city?",
    options: ["Kolkata", "New Delhi", "Mumbai", "Chennai"],
    correct: "1",
    exptext: "✅ The Indian Patent Office is in Kolkata, West Bengal. 📌 Patent and Kolkata both start with a hard sound; remember this pair. ❌ New Delhi is wrong because only the headquarters of other bodies are there."
  },
  43: {
    type: "concept", icon: "🏔️", accent: "#a855f7", pauseTimer: true,
    title: "Other Important Institutions (Part 3): Sports and Mountaineering",
    html: `
      <p class="cp-lead">These institutes train athletes, teachers of physical education and mountain climbers. <u>The mountaineering institutes are in the hills, and the sports institutes are in the plains and in the south.</u></p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/20.png" alt="Netaji Subhas National Institute of Sports Patiala campus photo" data-caption="The Netaji Subhas National Institute of Sports in Patiala, Punjab." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/21.png" alt="Nehru Institute of Mountaineering Uttarkashi photo" data-caption="The Nehru Institute of Mountaineering in Uttarkashi, Uttarakhand." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>National Institute of Mountaineering and Adventure Sports (NIMAS)</td><td>Dirang, West Kameng, Arunachal Pradesh</td></tr><tr><td>Atal Bihari Vajpayee Institute of Mountaineering and Allied Sports</td><td>Manali, Himachal Pradesh</td></tr><tr><td>Nehru Institute of Mountaineering</td><td>Uttarkashi, Uttarakhand</td></tr><tr><td>Netaji Subhas National Institute of Sports</td><td>Patiala, Punjab</td></tr><tr><td>Sports Authority of India (SAI)</td><td>New Delhi</td></tr><tr><td>Lakshmibai National Institute of Physical Education</td><td>Gwalior, Madhya Pradesh</td></tr><tr><td>Lakshmibai National College of Physical Education</td><td>Thiruvananthapuram, Kerala</td></tr></tbody></table>
      <p class="cp-lead">Mountaineering means climbing mountains as a sport. Allied sports are related sports, such as skiing and trekking. The Netaji Subhas National Institute of Sports is called the Mecca of Indian Sports because it is the main training place for the sport.</p>
      <div class="cp-example"><b>Example:</b> A student who wants to learn to climb in the Garhwal Himalaya would join the Nehru Institute of Mountaineering at Uttarkashi.</div>
      <div class="cp-note trap">The two Lakshmibai bodies have almost the same name. The Institute is in Gwalior, and the College is in Thiruvananthapuram.</div>
      <div class="cp-note exam">Remember three hill places: Dirang for the National Institute of Mountaineering and Adventure Sports, Manali for the Atal Bihari Vajpayee institute and Uttarkashi for the Nehru institute.</div>
    `
  },
  44: {
    questext: "The Nehru Institute of Mountaineering is located in which place?",
    options: ["Manali", "Darjeeling", "Uttarkashi", "Dirang"],
    correct: "3",
    exptext: "✅ The Nehru Institute of Mountaineering is in Uttarkashi, Uttarakhand. 📌 Nehru and Uttarkashi both begin with sounds from the north. ❌ Manali is wrong because that is where the Atal Bihari Vajpayee institute is."
  },
  45: {
    questext: "The Netaji Subhas National Institute of Sports, called the Mecca of Indian Sports, is located in which state?",
    options: ["Haryana", "Punjab", "Delhi", "Himachal Pradesh"],
    correct: "2",
    exptext: "✅ It is at Patiala, in Punjab. 📌 Sports and the sporting state of Punjab go together. ❌ Haryana is wrong because no national sports institute of this name is there."
  },
  46: {
    questext: "Which of the following pairs is correctly matched?",
    options: ["Lakshmibai National Institute of Physical Education and Thiruvananthapuram", "Atal Bihari Vajpayee Institute of Mountaineering and Allied Sports and Uttarkashi", "National Institute of Mountaineering and Adventure Sports and Manali", "Sports Authority of India and New Delhi"],
    correct: "4",
    exptext: "✅ The Sports Authority of India is in New Delhi. 📌 The national sports body is in the capital. ❌ The first pair is wrong because the Institute is in Gwalior, and the College is in Thiruvananthapuram."
  },
  47: {
    type: "concept", icon: "🔭", accent: "#e11d48", pauseTimer: true,
    title: "Other Important Institutions (Part 4): Computing, Cells and Forests",
    html: `
      <p class="cp-lead">Three special science institutes remain in this list. <u>Each one is in a different city and each does a very different kind of work.</u></p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/22.png" alt="Forest Research Institute Dehradun main building photo" data-caption="The Forest Research Institute building in Dehradun, Uttarakhand." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Institute</th><th>Location</th></tr></thead><tbody><tr><td>Centre for Development of Advanced Computing (C-DAC)</td><td>Pune, Maharashtra</td></tr><tr><td>Centre for Cellular and Molecular Biology (CCMB)</td><td>Hyderabad, Telangana</td></tr><tr><td>Central Forest Research Institute</td><td>Dehradun, Uttarakhand</td></tr></tbody></table>
      <p class="cp-lead">The Centre for Development of Advanced Computing builds supercomputers and software. The Centre for Cellular and Molecular Biology studies the tiny cells that make up all living things. The Central Forest Research Institute studies forests and wood.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/National_Organisations/23.png" alt="Schematic, not a map. Three round cards: a computer chip labelled Computers - Pune; a cell" data-caption="Three special institutes: computers in Pune, cells in Hyderabad and forests in Dehradun." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <div class="cp-example"><b>Example:</b> A question asks where forest and timber research is done. The answer is Dehradun, which lies at the foot of the Himalaya, near large forests.</div>
      <div class="cp-note trap">Do not place the forest institute in Shimla or Nainital. It belongs to Dehradun.</div>
      <div class="cp-note exam">The three pairs are computers in Pune, cells in Hyderabad and forests in Dehradun.</div>
      <div class="cp-mnemonic">P for Pune and Processor, H for Hyderabad and Heredity, D for Dehradun and Deodar trees.</div>
    `
  },
  48: {
    questext: "The Centre for Cellular and Molecular Biology is located in which city?",
    options: ["Hyderabad", "Pune", "Dehradun", "Bengaluru"],
    correct: "1",
    exptext: "✅ The Centre for Cellular and Molecular Biology is in Hyderabad, Telangana. 📌 Cells and Hyderabad go together. ❌ Pune is wrong because that city has the computing centre."
  },
  49: {
    questext: "The Central Forest Research Institute is located in which city?",
    options: ["Shimla", "Haridwar", "Dehradun", "Nainital"],
    correct: "3",
    exptext: "✅ The Central Forest Research Institute is in Dehradun, Uttarakhand. 📌 Forests and Dehradun go together. ❌ Nainital is wrong because the sky observation institute is there."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/National_Organisations/thumbnail.png": { t: "thumb", accent: "#4f46e5", objects: "a thin gold outline of the Indian map, a small telescope, a microscope and a few gold stars" },
  "images/General_Awareness/Static_GK/National_Organisations/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Council of Scientific and Industrial Research headquarters Anusandhan Bhawan New Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/1.png. the headquarters building in New Delhi",
  "images/General_Awareness/Static_GK/National_Organisations/2.png": { t: "fig", about: "Schematic, not a map. Left: a big box headed Bangalore with four small boxes inside: Indian Academy of Sciences, Raman Research Institute, Centre for Ecological Sciences, Indian Institute of Astrophysics. Right: three single boxes: Jamshedpur - metals, Durgapur - machines, Bhavnagar - salt." },
  "images/General_Awareness/Static_GK/National_Organisations/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Tata Institute of Fundamental Research Colaba Mumbai building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/3.png. the institute building in Mumbai",
  "images/General_Awareness/Static_GK/National_Organisations/4.png": { t: "fig", about: "Schematic, not a map. A memory chart with five rows, each row a field then a city: Ocean technology - Chennai; Weather - Pune; Stars and sky observation - Nainital; Brain - Manesar; Basic science - Mumbai." },
  "images/General_Awareness/Static_GK/National_Organisations/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian Agricultural Research Institute Pusa campus New Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/5.png. the campus of the research institute",
  "images/General_Awareness/Static_GK/National_Organisations/6.png": { t: "fig", about: "Schematic, not a map. A table-like picture with city headings and crop icons: Cuttack - rice; Ludhiana - maize; Hyderabad - millets and oilseeds; Kanpur - sugar and pulses; Nagpur - cotton; Bharatpur - mustard." },
  "images/General_Awareness/Static_GK/National_Organisations/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kochi spices Kerala cardamom pepper market photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/7.png. heaps of spices in Kerala",
  "images/General_Awareness/Static_GK/National_Organisations/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"National Dairy Research Institute Karnal campus photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/8.png. the dairy research institute campus",
  "images/General_Awareness/Static_GK/National_Organisations/9.png": { t: "fig", about: "Schematic, not a map. A memory chart with rows: Milk - Karnal; Animal diseases - Izatnagar; Desert land - Jodhpur; Grass and trees - Jhansi; Soil - Bhopal; Leather - Chennai." },
  "images/General_Awareness/Static_GK/National_Organisations/10.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"All India Institute of Medical Sciences New Delhi main building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/10.png. the front of the hospital building",
  "images/General_Awareness/Static_GK/National_Organisations/11.png": { t: "fig", about: "Schematic, not a map. A memory chart with rows: Mind and brain - Bengaluru and Ranchi; Big medical colleges - New Delhi, Chandigarh, Puducherry; Disease spread - Chennai; Disease control and research council - New Delhi." },
  "images/General_Awareness/Static_GK/National_Organisations/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"National Institute of Virology Pune campus photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/12.png. the virology institute building in Pune",
  "images/General_Awareness/Static_GK/National_Organisations/13.png": { t: "fig", about: "Schematic, not a map. Rows with city, then field: Pune - viruses and AIDS; Hyderabad - nutrition; Lucknow - new medicines; Jaipur - Ayurveda; Ahmedabad - workers' health; New Delhi - immunology." },
  "images/General_Awareness/Static_GK/National_Organisations/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian Space Research Organisation headquarters Antariksh Bhavan Bengaluru photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/14.png. the headquarters building in Bengaluru",
  "images/General_Awareness/Static_GK/National_Organisations/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Defence Research and Development Organisation DRDO Bhawan New Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/15.png. the headquarters building in New Delhi",
  "images/General_Awareness/Static_GK/National_Organisations/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian Museum Kolkata building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/16.png. the white museum building in Kolkata",
  "images/General_Awareness/Static_GK/National_Organisations/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"National Gallery of Modern Art Jaipur House New Delhi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/17.png. the gallery building in New Delhi",
  "images/General_Awareness/Static_GK/National_Organisations/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian Standards Institution ISI mark on product photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/18.png. an ISI quality mark printed on a product",
  "images/General_Awareness/Static_GK/National_Organisations/19.png": { t: "fig", about: "Schematic, not a map. Three icon cards: a pair of scissors and cloth labelled Fashion - New Delhi; a pencil and ruler labelled Design - Ahmedabad; a certificate labelled Patent - Kolkata." },
  "images/General_Awareness/Static_GK/National_Organisations/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Netaji Subhas National Institute of Sports Patiala campus photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/20.png. the sports institute campus in Patiala",
  "images/General_Awareness/Static_GK/National_Organisations/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Nehru Institute of Mountaineering Uttarkashi photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/21.png. the climbing institute with the Himalayan peaks behind",
  "images/General_Awareness/Static_GK/National_Organisations/22.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Forest Research Institute Dehradun main building photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/National_Organisations/22.png. the large colonial-style institute building",
  "images/General_Awareness/Static_GK/National_Organisations/23.png": { t: "fig", about: "Schematic, not a map. Three round cards: a computer chip labelled Computers - Pune; a cell with a nucleus labelled Cells - Hyderabad; a tree labelled Forests - Dehradun." }
});

/* CHANGE LOG
   - Medical and Health Institutes: the Food Corporation of India was left out because it is a food grain agency, not a health institute; the National Institute of Virology appeared twice and is written once.
   - Defence and Development Related Institutes: the Institute for Defence Studies and Analyses is now named the Manohar Parrikar Institute for Defence Studies and Analyses.
   - Other Important Institutions: the National Sample Survey Organisation is now part of the National Statistical Office; the Food Safety and Standards Authority of India and the Netaji Subhas National Institute of Sports are written with their correct names; the Punjab location of the sports institute is Patiala.
   - Agriculture Related Institutes: the Central Sugarcane Research Institute is written together with its present name, the Sugarcane Breeding Institute.
*/
