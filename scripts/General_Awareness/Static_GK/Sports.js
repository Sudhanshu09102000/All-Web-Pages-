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

/* Field: General_Awareness · Subject: Static_GK · Chapter: Sports · 30 concept pages (+ overview) · 108 questions */

window.TEST_DATA = {
  1: {
    type: "concept", icon: "🏅", accent: "#6366f1", pauseTimer: true,
    title: "Class Overview — Sports: Olympics, Games, Cricket and Other Sports",
    thumb: {
      image: "images/General_Awareness/Static_GK/Sports/thumbnail.png",
      banner: "COMPETITIVE EXAMS 2026",
      line1: "STATIC GK",
      line2: "SPORTS",
      line3: "OLYMPICS • CRICKET",
      badge: "FULL CLASS",
      ribbon: "FACTS • MEDALS • QUESTIONS",
      burst: "",
      mode: "creator"
    },
    yt: {
      title: "Sports Static GK | Olympics, Commonwealth, Asian Games and Cricket | SSC CGL",
      altTitles: ["Olympics Static GK in One Class for SSC CGL", "India at the Olympics and Cricket Facts for Competitive Exams"],
      description: "Sports is a sure scoring part of Static GK. In this class we learn the Olympic Games, India's medals from 2008 to 2024, the Paralympics, the Commonwealth Games, the Asian Games and Cricket in clear, simple steps.\n\n📌 IN THIS CLASS\n✅ Olympic history, timeline and host cities\n✅ India's hockey golds and every medallist\n✅ Paris 2024 and the Paralympics\n✅ Cricket World Cups, T20 World Cup and Asia Cup\n✅ Practice questions after every topic\n\n⏱️ CHAPTERS\n00:00 Class overview\n\n👍 Like, share, subscribe.\n\n#SSCCGL #StaticGK #Sports",
      tags: ["sports static gk", "olympics static gk", "olympics for ssc cgl", "india at olympics", "paris 2024 olympics india", "paralympics 2024 india", "commonwealth games gk", "asian games gk", "cricket gk", "cricket world cup gk", "t20 world cup 2026", "asia cup winners", "sports gk tricks", "general awareness", "ssc cgl gk", "static gk for all exams", "football gk", "hockey gk", "tennis grand slam gk", "badminton gk", "kabaddi gk", "chess gk india", "SSC CGL", "UPSC", "Banking", "Railways", "Defence", "competitive exams", "full class", "previous year questions"],
      hashtags: ["SSCCGL", "StaticGK", "Sports"],
      thumbText: "SPORTS STATIC GK",
      pinnedComment: "📌 Solve the questions and write your answers below 👇",
      communityPost: "🏅 New class is live: Sports Static GK — Olympics, Commonwealth, Asian Games and Cricket. Try the questions and tell me your score! 🎯",
      chapters: "00:00 Class overview",
      playlist: "Static GK — Fast Track Classes"
    },
    html: `
      <p class="cp-lead">A <u>simple, step-by-step class on Sports</u> for Static General Knowledge. We cover the Olympic Games, India at the Olympics, the Commonwealth and Asian Games, Cricket, Football, Hockey, Tennis, Table Tennis, Badminton, Basketball, Kabaddi, Kho Kho, Chess and many one-line facts.</p>
      <div class="cp-stats">
        <div class="cp-stat"><b>30</b><span>Concept pages</span></div>
        <div class="cp-stat"><b>108</b><span>Questions</span></div>
        <div class="cp-stat"><b>~168 min</b><span>Time needed</span></div>
      </div>
      <div class="cp-divider">Your roadmap</div>
      <ul class="cp-timeline">
        <li><b>Olympics — History and the International Olympic Committee</b><br>Who runs the Olympics, where the headquarters is, the motto, the five rings and who the Presidents were.</li>
        <li><b>Olympic Games Timeline</b><br>The first Summer, Winter, Paralympic and Youth Games, with the year and the host city of each.</li>
        <li><b>Hosting Cities of the Olympics</b><br>Which countries and cities have hosted most often, and who hosts the coming Games.</li>
        <li><b>India at the Olympics</b><br>Hockey golds, the two individual golds, and every Indian medallist from Beijing 2008 to Paris 2024.</li>
        <li><b>Paralympic Games and the Indian Olympic Association</b><br>India's record Paralympic medals in Paris and the main facts about the Indian Olympic Association.</li>
        <li><b>Olympic Records and Interesting Facts</b><br>Famous record holders and firsts that exams like to ask.</li>
        <li><b>Commonwealth Games and Asian Games</b><br>The first Games, the hosts, India's results and the bodies that run them.</li>
        <li><b>Cricket</b><br>Governing bodies, first matches, the World Cups, the T20 World Cup, the Champions Trophy, the Asia Cup, famous facts, measurements and terms.</li>
        <li><b>Football and Hockey</b><br>FIFA, the World Cup, field measurements, cards and trophies; hockey rules, trophies and facts.</li>
        <li><b>Tennis, Table Tennis and Badminton</b><br>Grand Slams and court types, table and ball measurements, and badminton rules, cards and trophies.</li>
        <li><b>Basketball, Kabaddi, Kho Kho and Chess</b><br>Players per team, rules, cards, leagues, and the chess pieces and Indian champions.</li>
        <li><b>Number of Players and Miscellaneous Sports</b><br>A list of team sizes and one-line facts on many sports, terms and Indian athletes.</li>
      </ul>
      <div class="cp-note exam"><b>Why it matters:</b> Sports facts such as the host city of a Games, the name of a medallist or the number of overs in a match are asked in almost every General Awareness paper, so a clear and careful revision here gives sure marks.</div>
    `
  },
  2: {
    type: "concept", icon: "🏅", accent: "#22c55e", pauseTimer: true,
    title: "Olympics — History and the International Olympic Committee",
    html: `
      <p class="cp-lead">The Olympic Games are run by the <b>International Olympic Committee</b> (IOC), a body <u>founded in 1894</u> whose headquarters is in Lausanne, Switzerland.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/1.png" alt="Olympic House Lausanne International Olympic Committee headquarters photo" data-caption="Olympic House in Lausanne, the headquarters of the International Olympic Committee." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/2.png" alt="Five interlocking rings in one row, in this order from left to right: Blue, Yellow, Black," data-caption="The five Olympic rings, one for each continent." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Governing body</td><td>International Olympic Committee, which conducts the Olympic Games</td></tr><tr><td>Headquarters</td><td>Lausanne, Switzerland (it was first in Paris, France)</td></tr><tr><td>Founded</td><td>1894, by Pierre de Coubertin and Demetrius Vikelas</td></tr><tr><td>First President</td><td>Demetrius Vikelas</td></tr><tr><td>Second President</td><td>Pierre de Coubertin</td></tr><tr><td>Current President</td><td>Kirsty Coventry</td></tr><tr><td>Motto</td><td>Citius, Altius, Fortius — Communiter (Faster, Higher, Stronger — Together)</td></tr><tr><td>Rings</td><td>Blue, Yellow, Black, Green, Red</td></tr><tr><td>Member countries</td><td>206</td></tr></tbody></table>
      <p class="cp-lead">The five rings are joined to show the unity of the five continents. The host city of each Games is chosen by a <u>secret ballot</u> of the members, so nobody can see how another member voted.</p>
      <div class="cp-note trap">Pierre de Coubertin is called the founder, but the <b>first</b> President was Demetrius Vikelas. Coubertin was the second President.</div>
      <div class="cp-note exam">Kirsty Coventry took over from Thomas Bach in 2025. She is the first woman and the first African to lead the committee.</div>
    `
  },
  3: {
    questext: "Where is the headquarters of the International Olympic Committee located today?",
    options: ["Paris, France", "Athens, Greece", "Geneva, Switzerland", "Lausanne, Switzerland"],
    correct: "4",
    exptext: "✅ The headquarters is in Lausanne, Switzerland. 📌 Think \"Lausanne for Olympics\". ❌ Paris is tempting because the committee was first based there, but it later moved to Lausanne."
  },
  4: {
    questext: "Who was the first President of the International Olympic Committee?",
    options: ["Pierre de Coubertin", "Avery Brundage", "Thomas Bach", "Demetrius Vikelas"],
    correct: "4",
    exptext: "✅ Demetrius Vikelas of Greece was the first President. 📌 Vikelas comes first, Coubertin second. ❌ Coubertin is wrong because he was the second President, even though he is called the founder."
  },
  5: {
    questext: "Which of the following is NOT a colour of the Olympic rings?",
    options: ["Blue", "Black", "Green", "Orange"],
    correct: "4",
    exptext: "✅ Orange is not used. The rings are blue, yellow, black, green and red. 📌 The five colours stand for the five continents. ❌ Black is a common wrong guess, but it is one of the five colours."
  },
  6: {
    questext: "Consider the following statements about the Olympic Games:\n1. The Olympic motto is \"Citius, Altius, Fortius — Communiter\".\n2. Pierre de Coubertin was the first President of the International Olympic Committee.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct, because the motto means Faster, Higher, Stronger — Together. 📌 Vikelas was first, Coubertin second. ❌ Statement 2 is wrong because Demetrius Vikelas was the first President."
  },
  7: {
    type: "concept", icon: "📜", accent: "#f59e0b", pauseTimer: true,
    title: "Olympic Games Timeline — The First Games",
    html: `
      <p class="cp-lead">Every kind of Olympic Games has a "first" that exams love to ask. Learn the year and the host city together.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/3.png" alt="Panathenaic Stadium Athens 1896 Olympics photo" data-caption="The Panathenaic Stadium in Athens, where the first modern Olympic Games were held in 1896." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/4.png" alt="A horizontal timeline with five markers in order: 1896 Athens, 1900 Paris, 1924 Chamonix, " data-caption="The main first Games of the Olympic movement, in order of year." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Games</th><th>Year</th><th>Host city</th></tr></thead><tbody><tr><td>First Summer Olympics</td><td>1896</td><td>Athens, Greece</td></tr><tr><td>Second Olympic Games</td><td>1900</td><td>Paris, France</td></tr><tr><td>First Winter Olympics</td><td>1924</td><td>Chamonix, France</td></tr><tr><td>First Paralympics</td><td>1960</td><td>Rome, Italy</td></tr><tr><td>First Youth Summer Olympics</td><td>2010</td><td>Singapore</td></tr><tr><td>First Youth Winter Olympics</td><td>2012</td><td>Innsbruck, Austria</td></tr></tbody></table>
      <p class="cp-lead">At the 1900 Games in Paris, <b>women took part for the first time</b>. Since 1994 the Summer and Winter Games have been held two years apart, so an Olympic event comes every second year.</p>
      <div class="cp-note trap">The first Winter Games were in <b>Chamonix</b> (1924), while the first Paralympic Games were in <b>Rome</b> (1960). Do not swap the two cities.</div>
      <div class="cp-mnemonic">Years rise as the Games get newer: 1896 Summer, 1924 Winter, 1960 Paralympics, 2010 Youth.</div>
    `
  },
  8: {
    questext: "The first Winter Olympic Games were held in 1924 at which place?",
    options: ["Innsbruck, Austria", "Rome, Italy", "Athens, Greece", "Chamonix, France"],
    correct: "4",
    exptext: "✅ Chamonix in France hosted the first Winter Games in 1924. 📌 Winter 1924 equals Chamonix. ❌ Innsbruck is tempting, but it hosted the first Youth Winter Games in 2012."
  },
  9: {
    questext: "The first Paralympic Games were held in which city?",
    options: ["Athens", "Chamonix", "Singapore", "Rome"],
    correct: "4",
    exptext: "✅ The first Paralympic Games were held in Rome, Italy, in 1960. 📌 Paralympics started in Rome. ❌ Athens is wrong because it hosted the first Summer Olympics in 1896."
  },
  10: {
    questext: "Which of the following pairs is correctly matched?",
    options: ["First Youth Summer Olympics — Singapore", "First Summer Olympics — Paris", "First Winter Olympics — Rome", "First Paralympics — Chamonix"],
    correct: "1",
    exptext: "✅ The first Youth Summer Games were held in Singapore in 2010. 📌 Singapore means Youth Summer. ❌ Paris is wrong for the first Summer Games, which were in Athens in 1896."
  },
  11: {
    questext: "In which Olympic Games did women take part for the first time?",
    options: ["1896 Athens", "1936 Berlin", "1924 Chamonix", "1900 Paris"],
    correct: "4",
    exptext: "✅ Women first took part in the 1900 Games in Paris, the second Olympic Games. 📌 Second Games, first women. ❌ 1896 is wrong because the first modern Games had only male athletes."
  },
  12: {
    type: "concept", icon: "🌍", accent: "#ef4444", pauseTimer: true,
    title: "Hosting Cities of the Olympics",
    html: `
      <p class="cp-lead">Some countries and cities have hosted the Olympics again and again. The <u>United States</u> has hosted the most times.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/5.png" alt="Beijing National Stadium Bird's Nest photo" data-caption="The Beijing National Stadium, known as the Bird's Nest, which held the opening ceremony of both Summer and Winter Games." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Host</th><th>Number of times</th><th>Detail</th></tr></thead><tbody><tr><td>United States</td><td>8 times</td><td>4 Summer and 4 Winter Games</td></tr><tr><td>London</td><td>3 times</td><td>Summer Games</td></tr><tr><td>Paris</td><td>3 times</td><td>Summer Games</td></tr><tr><td>Los Angeles</td><td>3 times</td><td>Summer Games, including 2028</td></tr></tbody></table>
      <p class="cp-lead">Beijing is the <b>first city to host both</b> the Summer Olympics (2008) and the Winter Olympics (2022).</p>
      <table><thead><tr><th>Year</th><th>Games</th><th>Host</th></tr></thead><tbody><tr><td>2026</td><td>Winter</td><td>Milan and Cortina d'Ampezzo, Italy</td></tr><tr><td>2028</td><td>Summer</td><td>Los Angeles, United States</td></tr><tr><td>2030</td><td>Winter</td><td>French Alps, France</td></tr><tr><td>2032</td><td>Summer</td><td>Brisbane, Australia</td></tr><tr><td>2034</td><td>Winter</td><td>Salt Lake City, United States</td></tr></tbody></table>
      <div class="cp-note exam">Hosts are chosen many years ahead, so exams often ask which city hosts a given year. Brisbane in Australia hosts the 2032 Summer Games.</div>
    `
  },
  13: {
    questext: "Which country has hosted the Olympic Games the most times, counting both Summer and Winter Games?",
    options: ["United Kingdom", "France", "Japan", "United States"],
    correct: "4",
    exptext: "✅ The United States has hosted 8 times, 4 Summer and 4 Winter. 📌 Think \"4 plus 4 equals 8\". ❌ The United Kingdom and France are wrong because each city there has hosted only 3 times."
  },
  14: {
    questext: "Which city was the first to host both the Summer and the Winter Olympic Games?",
    options: ["Beijing", "Tokyo", "Los Angeles", "Paris"],
    correct: "1",
    exptext: "✅ Beijing hosted the Summer Games in 2008 and the Winter Games in 2022. 📌 Beijing means both. ❌ Tokyo is wrong because it has hosted only Summer Games."
  },
  15: {
    questext: "Which city is the host of the 2032 Summer Olympic Games?",
    options: ["Los Angeles", "Paris", "Milan", "Brisbane"],
    correct: "4",
    exptext: "✅ Brisbane in Australia hosts the 2032 Summer Games. 📌 Los Angeles 2028, then Brisbane 2032. ❌ Los Angeles is wrong because it hosts in 2028."
  },
  16: {
    type: "concept", icon: "🏑", accent: "#8b5cf6", pauseTimer: true,
    title: "Indian Men's Hockey Team at the Olympics",
    html: `
      <p class="cp-lead">The Indian men's hockey team is the <u>most successful team in India's Olympic history</u>, with <b>8 gold, 1 silver and 4 bronze</b> medals.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/6.png" alt="Major Dhyan Chand hockey legend portrait photo" data-caption="Major Dhyan Chand, known as the Wizard of Hockey, who won Olympic gold in 1928, 1932 and 1936." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Year</th><th>Host city</th><th>India's result and key fact</th></tr></thead><tbody><tr><td>1928</td><td>Amsterdam</td><td>First gold; Jaipal Singh Munda was captain and Dhyan Chand scored 14 goals</td></tr><tr><td>1932</td><td>Los Angeles</td><td>Gold; India beat the United States 24-1</td></tr><tr><td>1936</td><td>Berlin</td><td>Gold; Dhyan Chand was captain</td></tr><tr><td>1948</td><td>London</td><td>Gold; Kishan Lal was captain</td></tr><tr><td>1952</td><td>Helsinki</td><td>Gold; Balbir Singh Senior scored 5 goals in the final</td></tr><tr><td>1956</td><td>Melbourne</td><td>Sixth gold</td></tr><tr><td>1960</td><td>Rome</td><td>Silver; Pakistan won the gold</td></tr><tr><td>1964</td><td>Tokyo</td><td>Seventh gold, won by beating Pakistan</td></tr><tr><td>1968 and 1972</td><td>Mexico City and Munich</td><td>Bronze each time</td></tr><tr><td>1976</td><td>Montreal</td><td>No medal</td></tr><tr><td>1980</td><td>Moscow</td><td>Eighth gold</td></tr><tr><td>2020 and 2024</td><td>Tokyo and Paris</td><td>Bronze each time</td></tr></tbody></table>
      <p class="cp-lead">No Olympic Games were held in 1916 because of the First World War, and none in 1940 and 1944 because of the Second World War.</p>
      <div class="cp-note trick">India won six golds in a row from 1928 to 1956. The full list of eight golds is 1928, 1932, 1936, 1948, 1952, 1956, 1964 and 1980.</div>
      <div class="cp-note trap">Dhyan Chand scored 14 goals in 1928, but he was not the captain that year. Jaipal Singh Munda was the captain.</div>
    `
  },
  17: {
    questext: "How many gold medals has the Indian men's hockey team won at the Olympic Games?",
    options: ["6", "7", "9", "8"],
    correct: "4",
    exptext: "✅ India has won 8 Olympic gold medals in men's hockey. 📌 Six in a row from 1928 to 1956, then 1964 and 1980. ❌ 7 is wrong because it leaves out the 1980 Moscow gold."
  },
  18: {
    questext: "Who was the captain of the Indian hockey team at the 1928 Amsterdam Olympics?",
    options: ["Dhyan Chand", "Kishan Lal", "Balbir Singh Senior", "Jaipal Singh Munda"],
    correct: "4",
    exptext: "✅ Jaipal Singh Munda captained India to its first Olympic hockey gold. 📌 Munda led, Dhyan Chand scored. ❌ Dhyan Chand is tempting because he scored 14 goals, but he was not the captain."
  },
  19: {
    questext: "In which Olympic Games did India win a silver medal in men's hockey?",
    options: ["1956 Melbourne", "1960 Rome", "1964 Tokyo", "1976 Montreal"],
    correct: "2",
    exptext: "✅ India won silver in 1960 at Rome, losing the final to Pakistan. 📌 Rome 1960 is the only silver. ❌ 1964 is wrong because India won gold that year by beating Pakistan."
  },
  20: {
    questext: "India beat the United States in hockey at the 1932 Los Angeles Olympics by which score?",
    options: ["24-1", "20-1", "14-0", "11-1"],
    correct: "1",
    exptext: "✅ India won 24-1, a very large winning margin. 📌 Remember \"24 goals in 1932\". ❌ 14-0 is wrong; the number 14 is linked to the goals Dhyan Chand scored in 1928."
  },
  21: {
    type: "concept", icon: "🥇", accent: "#14b8a6", pauseTimer: true,
    title: "Individual Gold Medals and Firsts of India at the Olympics",
    html: `
      <p class="cp-lead">India has won only <b>two individual gold medals</b> at the Olympics, both in this century. Along with eight hockey golds, India has 10 golds in all.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/7.png" alt="Abhinav Bindra 2008 Beijing Olympic gold air rifle photo" data-caption="Abhinav Bindra with his gold medal at the Beijing Olympics in 2008." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/8.png" alt="Neeraj Chopra Tokyo Olympics javelin gold photo" data-caption="Neeraj Chopra throwing the javelin at the Tokyo Olympics." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Year</th><th>Athlete</th><th>Event</th></tr></thead><tbody><tr><td>2008, Beijing</td><td>Abhinav Bindra</td><td>Shooting — 10 metre air rifle</td></tr><tr><td>2020, Tokyo</td><td>Neeraj Chopra</td><td>Track and field — javelin throw (87.58 metres)</td></tr></tbody></table>
      <div class="cp-note exam">Neeraj Chopra won his gold on 7 August 2021. This day is now celebrated as National Javelin Day. Abhinav Bindra is the first Indian to receive the International Shooting Sport Federation Blue Cross.</div>
      <table><thead><tr><th>Year</th><th>Games</th><th>Fact</th></tr></thead><tbody><tr><td>1900</td><td>Paris</td><td>India's first participation; Norman Pritchard won 2 silver medals, the first Indian medallist</td></tr><tr><td>1920</td><td>Antwerp</td><td>First Indian Olympic team of six members; first flag bearer was Purma Banerjee</td></tr><tr><td>1952</td><td>Helsinki</td><td>Khashaba Dadasaheb Jadhav won the first individual bronze, in wrestling</td></tr><tr><td>1996</td><td>Atlanta</td><td>Leander Paes won a bronze medal in tennis</td></tr><tr><td>2000</td><td>Sydney</td><td>Karnam Malleswari became the first Indian woman to win an Olympic medal, a bronze in weightlifting</td></tr><tr><td>2004</td><td>Athens</td><td>Rajyavardhan Singh Rathore won silver, the first Indian Olympic medal in shooting</td></tr></tbody></table>
      <p class="cp-lead">In total India has won <b>41 Olympic medals</b>: 10 gold, 10 silver and 21 bronze.</p>
    `
  },
  22: {
    questext: "Who won India's first individual Olympic gold medal?",
    options: ["Neeraj Chopra", "Abhinav Bindra", "Rajyavardhan Singh Rathore", "Leander Paes"],
    correct: "2",
    exptext: "✅ Abhinav Bindra won gold in the 10 metre air rifle at Beijing in 2008. 📌 Bindra 2008, Chopra 2021. ❌ Neeraj Chopra is wrong because his gold came later, at Tokyo."
  },
  23: {
    questext: "Who won India's first individual Olympic medal, a bronze in wrestling, at Helsinki in 1952?",
    options: ["Norman Pritchard", "Leander Paes", "Karnam Malleswari", "Khashaba Dadasaheb Jadhav"],
    correct: "4",
    exptext: "✅ Khashaba Dadasaheb Jadhav won a wrestling bronze in 1952. 📌 Helsinki 1952 means Jadhav. ❌ Norman Pritchard is tempting, but his two silver medals in 1900 were in athletics."
  },
  24: {
    questext: "Who was the first Indian woman to win an Olympic medal?",
    options: ["Karnam Malleswari", "Mary Kom", "Saina Nehwal", "Pusarla Venkata Sindhu"],
    correct: "1",
    exptext: "✅ Karnam Malleswari won a weightlifting bronze at Sydney in 2000. 📌 Sydney 2000, weightlifting. ❌ Mary Kom and Saina Nehwal are wrong because they won medals in 2012."
  },
  25: {
    questext: "Consider the following statements about India at the Olympic Games:\n1. India took part in the Olympics for the first time in 1900 in Paris.\n2. India's first Olympic team of six members went to the 1920 Games, and Purma Banerjee was the first flag bearer.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both are correct. India first took part in 1900, and the six-member team of 1920 was led by flag bearer Purma Banerjee. 📌 1900 start, 1920 team. ❌ Neither is wrong, so no statement fails."
  },
  26: {
    type: "concept", icon: "🏆", accent: "#ec4899", pauseTimer: true,
    title: "Indian Medallists at Beijing 2008, London 2012 and Rio 2016",
    html: `
      <p class="cp-lead">Between 2008 and 2016 India's medal list grew, and London 2012 was the best of these Games with <b>six medals</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/9.png" alt="Mary Kom boxing London 2012 Olympics bronze photo" data-caption="Mary Kom in the ring at the London 2012 Olympics, where she won a bronze medal." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Games</th><th>Athlete</th><th>Sport</th><th>Medal</th></tr></thead><tbody><tr><td>2008 Beijing</td><td>Vijender Singh</td><td>Boxing</td><td>Bronze</td></tr><tr><td>2008 Beijing</td><td>Sushil Kumar</td><td>Wrestling</td><td>Bronze</td></tr><tr><td>2012 London</td><td>Sushil Kumar</td><td>Wrestling</td><td>Silver</td></tr><tr><td>2012 London</td><td>Vijay Kumar</td><td>Shooting</td><td>Silver</td></tr><tr><td>2012 London</td><td>Saina Nehwal</td><td>Badminton</td><td>Bronze</td></tr><tr><td>2012 London</td><td>Mary Kom</td><td>Boxing</td><td>Bronze</td></tr><tr><td>2012 London</td><td>Yogeshwar Dutt</td><td>Wrestling</td><td>Bronze</td></tr><tr><td>2012 London</td><td>Gagan Narang</td><td>Shooting</td><td>Bronze</td></tr><tr><td>2016 Rio de Janeiro</td><td>Pusarla Venkata Sindhu</td><td>Badminton</td><td>Silver</td></tr><tr><td>2016 Rio de Janeiro</td><td>Sakshi Malik</td><td>Wrestling</td><td>Bronze</td></tr></tbody></table>
      <p class="cp-lead">Vijender Singh was the first Indian boxer to win an Olympic medal. Saina Nehwal was the first Indian badminton medallist. Mary Kom was the first Indian woman boxer to win a medal, and Sakshi Malik was the first Indian woman wrestler to win one.</p>
      <div class="cp-note remember">London 2012 gave India 2 silver and 4 bronze medals, which makes six.</div>
      <div class="cp-note trap">Saina Nehwal (bronze, 2012) was the first Indian badminton medallist. Sindhu's silver in 2016 came four years later, so do not swap them.</div>
    `
  },
  27: {
    questext: "Who was the first Indian to win an Olympic medal in badminton?",
    options: ["Pusarla Venkata Sindhu", "Saina Nehwal", "Jwala Gutta", "Ashwini Ponnappa"],
    correct: "2",
    exptext: "✅ Saina Nehwal won a bronze at London in 2012. 📌 Saina 2012, Sindhu 2016. ❌ Sindhu is tempting, but her first medal, a silver, came four years later at Rio."
  },
  28: {
    questext: "Which Indian boxer won a bronze medal at the 2008 Beijing Olympics?",
    options: ["Sarita Devi", "Mary Kom", "Vijender Singh", "Akhil Kumar"],
    correct: "3",
    exptext: "✅ Vijender Singh won a bronze, India's first Olympic boxing medal. 📌 Vijender 2008, Mary Kom 2012. ❌ Mary Kom is wrong because her bronze came in 2012 at London."
  },
  29: {
    questext: "Which two Indians won medals for India at the 2016 Rio Olympics?",
    options: ["Pusarla Venkata Sindhu and Sakshi Malik", "Mary Kom and Saina Nehwal", "Sushil Kumar and Yogeshwar Dutt", "Gagan Narang and Vijay Kumar"],
    correct: "1",
    exptext: "✅ Sindhu won silver in badminton and Sakshi Malik won bronze in wrestling. 📌 Rio 2016 had two women medallists. ❌ Option 2 is wrong because Mary Kom and Saina won their medals in 2012."
  },
  30: {
    questext: "How many medals did India win at the 2012 London Olympics?",
    options: ["6", "5", "7", "4"],
    correct: "1",
    exptext: "✅ India won six medals: two silver and four bronze. 📌 2 plus 4 equals 6. ❌ 7 is wrong because it is the number of medals at Tokyo in 2021."
  },
  31: {
    type: "concept", icon: "🇯🇵", accent: "#3b82f6", pauseTimer: true,
    title: "Tokyo 2020 Olympics — India's Best Games",
    html: `
      <p class="cp-lead">At Tokyo, India won <b>seven medals</b>, its highest total at any Olympics. The Games were held in 2021 but still carry the name Tokyo 2020. India finished 48th.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/10.png" alt="Three coloured blocks side by side: Gold 1 (gold colour), Silver 2 (silver colour), Bronze" data-caption="India's seven medals at Tokyo: one gold, two silver and four bronze." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Athlete</th><th>Sport</th><th>Medal</th></tr></thead><tbody><tr><td>Neeraj Chopra</td><td>Javelin throw</td><td>Gold</td></tr><tr><td>Mirabai Chanu</td><td>Weightlifting</td><td>Silver</td></tr><tr><td>Ravi Kumar Dahiya</td><td>Wrestling</td><td>Silver</td></tr><tr><td>Lovlina Borgohain</td><td>Boxing</td><td>Bronze</td></tr><tr><td>Pusarla Venkata Sindhu</td><td>Badminton</td><td>Bronze</td></tr><tr><td>Bajrang Punia</td><td>Wrestling</td><td>Bronze</td></tr><tr><td>Indian men's hockey team</td><td>Hockey</td><td>Bronze</td></tr></tbody></table>
      <p class="cp-lead">With her bronze, Sindhu became the first Indian woman to win two Olympic medals, after her silver at Rio in 2016. The phrase "we have wings" was linked to the opening ceremony of the Tokyo 2020 Paralympic Games.</p>
      <div class="cp-note exam">The mascot of the Tokyo 2020 Paralympic Games was Someity. India's rank at Tokyo 2020 was 48th.</div>
    `
  },
  32: {
    questext: "How many medals did India win at the Tokyo Olympics?",
    options: ["6", "7", "5", "8"],
    correct: "2",
    exptext: "✅ India won seven medals, one gold, two silver and four bronze. 📌 1 plus 2 plus 4 equals 7. ❌ 6 is wrong because that is the count at London 2012 and Paris 2024."
  },
  33: {
    questext: "Who won the silver medal in weightlifting for India at Tokyo?",
    options: ["Karnam Malleswari", "Lovlina Borgohain", "Mirabai Chanu", "Pusarla Venkata Sindhu"],
    correct: "3",
    exptext: "✅ Mirabai Chanu won silver in weightlifting. 📌 Mirabai means weightlifting silver. ❌ Karnam Malleswari is tempting, but she won her weightlifting bronze at Sydney in 2000."
  },
  34: {
    questext: "Consider the following statements about Tokyo Olympics:\n1. Lovlina Borgohain won a bronze medal in boxing.\n2. Bajrang Punia won a silver medal in wrestling.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 Bajrang bronze, Ravi Dahiya silver. ❌ Statement 2 is wrong because Bajrang Punia won a bronze medal, while Ravi Kumar Dahiya won the wrestling silver."
  },
  35: {
    questext: "Someity was the official mascot of which event?",
    options: ["Tokyo 2020 Paralympic Games", "Paris 2024 Olympic Games", "Rio 2016 Olympic Games", "London 2012 Olympic Games"],
    correct: "1",
    exptext: "✅ Someity was the mascot of the Tokyo 2020 Paralympic Games. 📌 Someity means Tokyo Paralympics. ❌ Paris 2024 is wrong because it came later and had a different mascot."
  },
  36: {
    type: "concept", icon: "🗼", accent: "#f97316", pauseTimer: true,
    title: "Paris 2024 Olympics — India's Performance",
    html: `
      <p class="cp-lead">India sent <b>117 athletes</b> to Paris and won <b>six medals</b>: one silver and five bronze. India ranked 71st among 206 nations.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/11.png" alt="Manu Bhaker Paris 2024 Olympics bronze medal pistol photo" data-caption="Manu Bhaker with her bronze medal in the 10 metre air pistol at the Paris Olympics." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/12.png" alt="Indian men's hockey team bronze medal Paris 2024 celebration photo" data-caption="The Indian men's hockey team celebrating its bronze medal at Paris 2024." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Athlete</th><th>Event</th><th>Sport</th><th>Medal</th></tr></thead><tbody><tr><td>Manu Bhaker</td><td>Women's 10 metre air pistol</td><td>Shooting</td><td>Bronze</td></tr><tr><td>Manu Bhaker and Sarabjot Singh</td><td>Mixed team 10 metre air pistol</td><td>Shooting</td><td>Bronze</td></tr><tr><td>Swapnil Kusale</td><td>Men's 50 metre rifle, 3 positions</td><td>Shooting</td><td>Bronze</td></tr><tr><td>Indian men's hockey team</td><td>Men's event</td><td>Hockey</td><td>Bronze</td></tr><tr><td>Neeraj Chopra</td><td>Men's javelin throw</td><td>Athletics</td><td>Silver</td></tr><tr><td>Aman Sehrawat</td><td>Men's freestyle 57 kilograms</td><td>Wrestling</td><td>Bronze</td></tr></tbody></table>
      <p class="cp-lead">Manu Bhaker is the first Indian woman to win an Olympic shooting medal. She is also the first Indian woman to win two medals at a single Olympics.</p>
      <table><thead><tr><th>Role</th><th>Person</th></tr></thead><tbody><tr><td>Torch bearer</td><td>Abhinav Bindra</td></tr><tr><td>Flag bearers, opening ceremony</td><td>Achanta Sharath Kamal (table tennis) and Pusarla Venkata Sindhu</td></tr><tr><td>Flag bearers, closing ceremony</td><td>P. R. Sreejesh and Manu Bhaker</td></tr><tr><td>Chef de Mission</td><td>Gagan Narang</td></tr><tr><td>Jury member</td><td>Bilquis Mir, the first Indian woman jury member at the Olympics</td></tr></tbody></table>
      <div class="cp-note trap">Abhinav Bindra was the torch bearer, not a flag bearer. The Chef de Mission, the head of the Indian team, was Gagan Narang.</div>
    `
  },
  37: {
    questext: "Which medal did Neeraj Chopra win in the javelin throw at the Paris 2024 Olympics?",
    options: ["Gold", "Silver", "Bronze", "No medal"],
    correct: "2",
    exptext: "✅ Neeraj Chopra won the silver medal at Paris. 📌 Tokyo gold, Paris silver. ❌ Gold is wrong because that was his result at Tokyo."
  },
  38: {
    questext: "Who was the Chef de Mission of the Indian contingent at the Paris 2024 Olympics?",
    options: ["Abhinav Bindra", "P. R. Sreejesh", "Achanta Sharath Kamal", "Gagan Narang"],
    correct: "4",
    exptext: "✅ Gagan Narang was the Chef de Mission. 📌 Narang leads the team. ❌ Abhinav Bindra is tempting, but he was the torch bearer."
  },
  39: {
    questext: "Who became the first Indian woman to win two medals at a single Olympic Games?",
    options: ["Manu Bhaker", "Pusarla Venkata Sindhu", "Mary Kom", "Mirabai Chanu"],
    correct: "1",
    exptext: "✅ Manu Bhaker won the 10 metre air pistol bronze and the mixed team bronze with Sarabjot Singh. 📌 Two medals, one Games, Manu. ❌ Sindhu is wrong because her two medals came at two different Games."
  },
  40: {
    questext: "Consider the following statements about Paris 2024 Olympics:\n1. Abhinav Bindra carried the flag at the opening ceremony.\n2. P. R. Sreejesh and Manu Bhaker carried the flag at the closing ceremony.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "2",
    exptext: "✅ Only statement 2 is correct. 📌 Sreejesh and Manu closed the Games. ❌ Statement 1 is wrong because Abhinav Bindra was the torch bearer, and the opening flag bearers were Sharath Kamal and Sindhu."
  },
  41: {
    type: "concept", icon: "♿", accent: "#84cc16", pauseTimer: true,
    title: "Paralympic Games and India at Paris 2024",
    html: `
      <p class="cp-lead">The Paralympic Games are held for athletes with disabilities. The first Paralympics were held in <b>1960 in Rome, Italy</b>, and the first Winter Paralympics were held in <b>1976 in Sweden</b>.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/13.png" alt="Avani Lekhara Paris 2024 Paralympics gold shooting photo" data-caption="Avani Lekhara with her gold medal in shooting at the Paris Paralympics." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>First Paralympics</td><td>1960, Rome, Italy</td></tr><tr><td>First Winter Paralympics</td><td>1976, Sweden</td></tr><tr><td>India's total at Paris 2024</td><td>29 medals</td></tr><tr><td>Breakdown</td><td>7 gold, 9 silver and 13 bronze</td></tr></tbody></table>
      <table><thead><tr><th>Athlete</th><th>Event</th><th>Sport</th></tr></thead><tbody><tr><td>Avani Lekhara</td><td>Women's 10 metre air rifle standing SH1</td><td>Shooting</td></tr><tr><td>Nitesh Kumar</td><td>Men's singles SL3</td><td>Badminton</td></tr><tr><td>Sumit Antil</td><td>Javelin throw F64</td><td>Athletics</td></tr><tr><td>Harvinder Singh</td><td>Men's individual recurve open</td><td>Archery</td></tr><tr><td>Dharambir</td><td>Men's club throw F51</td><td>Athletics</td></tr><tr><td>Praveen Kumar</td><td>Men's high jump T64</td><td>Athletics</td></tr><tr><td>Navdeep Singh</td><td>Men's javelin throw F41</td><td>Athletics</td></tr></tbody></table>
      <div class="cp-note remember">The seven gold medallists are Avani, Nitesh, Sumit, Harvinder, Dharambir, Praveen and Navdeep. The total is 7 gold, 9 silver and 13 bronze, which makes 29.</div>
    `
  },
  42: {
    questext: "How many medals did India win at the 2024 Paris Paralympics?",
    options: ["19", "29", "25", "35"],
    correct: "2",
    exptext: "✅ India won 29 medals: 7 gold, 9 silver and 13 bronze. 📌 7 plus 9 plus 13 equals 29. ❌ 19 is wrong because it is far below India's real total at Paris."
  },
  43: {
    questext: "Who won the gold medal in archery for India at the Paris 2024 Paralympics?",
    options: ["Sumit Antil", "Dharambir", "Navdeep Singh", "Harvinder Singh"],
    correct: "4",
    exptext: "✅ Harvinder Singh won gold in the men's individual recurve open. 📌 Harvinder means archery. ❌ Sumit Antil is tempting, but he won gold in the javelin throw."
  },
  44: {
    questext: "Consider the following statements about the Paralympic Games:\n1. India won 7 gold medals at the 2024 Paris Paralympics.\n2. The first Winter Paralympics were held in Sweden in 1976.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Seven golds in 2024, Sweden in 1976. ❌ Choosing only one is wrong because each statement matches the facts."
  },
  45: {
    type: "concept", icon: "🏛️", accent: "#06b6d4", pauseTimer: true,
    title: "Indian Olympic Association and Sports Bodies",
    html: `
      <p class="cp-lead">The <b>Indian Olympic Association</b> (IOA) is the top body for Olympic sport in India and sends the Indian team to the Games.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/14.png" alt="P. T. Usha Indian Olympic Association president photo" data-caption="P. T. Usha, President of the Indian Olympic Association, known as the Payyoli Express." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>Established</td><td>1927</td></tr><tr><td>First President</td><td>Dorabji Tata (1927)</td></tr><tr><td>Second President</td><td>Maharaja Bhupinder Singh of Patiala (1928)</td></tr><tr><td>President elected in 2022</td><td>P. T. Usha, known as the "Payyoli Express"</td></tr><tr><td>Sports Authority of India set up</td><td>1984</td></tr></tbody></table>
      <p class="cp-lead">P. T. Usha is remembered for the 1984 Los Angeles Olympics, where she just missed a medal and lost the bronze by 0.01 seconds in the 400 metres hurdles.</p>
      <div class="cp-note trap">Dorabji Tata was the <b>first</b> President and the Maharaja of Patiala was the second. The Payyoli Express is P. T. Usha, not Milkha Singh, who was called the Flying Sikh.</div>
    `
  },
  46: {
    questext: "Who was the first President of the Indian Olympic Association?",
    options: ["Maharaja Bhupinder Singh of Patiala", "Dorabji Tata", "P. T. Usha", "Pierre de Coubertin"],
    correct: "2",
    exptext: "✅ Dorabji Tata was the first President, in 1927. 📌 Tata first, Patiala second. ❌ The Maharaja of Patiala is wrong because he became President in 1928."
  },
  47: {
    questext: "Which athlete is known as the \"Payyoli Express\"?",
    options: ["Milkha Singh", "Anju Bobby George", "P. T. Usha", "Karnam Malleswari"],
    correct: "3",
    exptext: "✅ P. T. Usha is known as the Payyoli Express. 📌 Payyoli is her village in Kerala. ❌ Milkha Singh is wrong because he is called the Flying Sikh."
  },
  48: {
    questext: "In which year was the Indian Olympic Association established?",
    options: ["1920", "1936", "1947", "1927"],
    correct: "4",
    exptext: "✅ The association was established in 1927. 📌 Think \"1927, Tata\". ❌ 1920 is tempting because India first sent a team that year, but the association came later."
  },
  49: {
    type: "concept", icon: "📚", accent: "#a855f7", pauseTimer: true,
    title: "Olympic Records and Interesting Facts",
    html: `
      <p class="cp-lead">A few record holders and "firsts" from the Olympics come back again and again in competitive exams.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/15.png" alt="Michael Phelps Olympic swimmer gold medal photo" data-caption="Michael Phelps, the most decorated Olympian in history, with 28 medals." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>Most decorated Olympian</td><td>Michael Phelps of the United States, 28 medals including 23 gold</td></tr><tr><td>Cricket at Los Angeles 2028</td><td>Included along with flag football, squash, baseball, softball and lacrosse</td></tr><tr><td>First Indian in super heavyweight boxing</td><td>Satish Kumar, Tokyo 2020</td></tr><tr><td>Archery at London 2012</td><td>Held at Lord's Cricket Ground</td></tr><tr><td>First American man to win marathon gold</td><td>Thomas Hicks</td></tr><tr><td>Marathon distance</td><td>42.195 kilometres</td></tr><tr><td>Country that has never hosted the Olympics</td><td>South Africa</td></tr><tr><td>First woman to carry India's flag at a Summer Games opening ceremony</td><td>Shiny Wilson, 1992</td></tr><tr><td>First female athlete from Pakistan at the Olympics</td><td>Shabana Akhtar, Atlanta 1996</td></tr></tbody></table>
      <p class="cp-lead">A modern Olympic gold medal is made mostly of silver, with at least 92.5 percent silver, and is then plated with at least 6 grams of pure gold.</p>
      <div class="cp-note trap">The gold medal is not made of pure gold. It is mainly silver with a thin layer of gold on top.</div>
    `
  },
  50: {
    questext: "Who is the most decorated Olympian of all time?",
    options: ["Usain Bolt", "Michael Phelps", "Mark Spitz", "Carl Lewis"],
    correct: "2",
    exptext: "✅ Michael Phelps has 28 medals, including 23 gold. 📌 Phelps equals 23 golds. ❌ Usain Bolt is tempting, but he won far fewer medals."
  },
  51: {
    questext: "Which famous cricket ground hosted the archery event at the 2012 London Olympics?",
    options: ["Lord's Cricket Ground", "The Oval", "Old Trafford", "Headingley"],
    correct: "1",
    exptext: "✅ Archery was held at Lord's Cricket Ground. 📌 Lord's equals archery 2012. ❌ The Oval is wrong because it did not host archery."
  },
  52: {
    questext: "Who was the first woman to carry India's flag at the opening ceremony of a Summer Olympics?",
    options: ["P. T. Usha", "Karnam Malleswari", "Anju Bobby George", "Shiny Wilson"],
    correct: "4",
    exptext: "✅ Shiny Wilson carried the flag in 1992 at Barcelona. 📌 Wilson 1992. ❌ P. T. Usha is tempting as India's most famous woman athlete, but the first woman flag bearer was Shiny Wilson."
  },
  53: {
    type: "concept", icon: "🏴", accent: "#e11d48", pauseTimer: true,
    title: "Commonwealth Games",
    html: `
      <p class="cp-lead">The Commonwealth Games are held every four years among the countries of the Commonwealth, a group of 56 countries that were mostly once ruled by Britain.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/16.png" alt="Jawaharlal Nehru Stadium Delhi 2010 Commonwealth Games opening ceremony photo" data-caption="The Jawaharlal Nehru Stadium in New Delhi during the 2010 Commonwealth Games." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>First held</td><td>1930, Hamilton, Canada</td></tr><tr><td>Not held</td><td>1942 and 1946, because of the Second World War</td></tr><tr><td>Earlier name</td><td>British Empire Games (1930-1950)</td></tr><tr><td>Current head of the Commonwealth</td><td>King Charles III</td></tr><tr><td>Most hosted by</td><td>Australia (5 times)</td></tr><tr><td>Commonwealth nations</td><td>56 countries, including India, Australia, Canada, South Africa and Britain</td></tr></tbody></table>
      <table><thead><tr><th>Games</th><th>India's result</th></tr></thead><tbody><tr><td>2010, New Delhi</td><td>India finished 2nd</td></tr><tr><td>2022, Birmingham</td><td>India finished 4th</td></tr><tr><td>2026, Glasgow</td><td>Scotland hosted for the 4th time</td></tr></tbody></table>
      <div class="cp-note exam">The Games were called the British Empire Games until 1950. India hosted them in 2010 at New Delhi and finished second behind Australia.</div>
    `
  },
  54: {
    questext: "Where were the first Commonwealth Games held in 1930?",
    options: ["London, England", "Hamilton, Canada", "Sydney, Australia", "New Delhi, India"],
    correct: "2",
    exptext: "✅ The first Games were held in Hamilton, Canada. 📌 1930 equals Hamilton. ❌ London is tempting, but the first Games were not held in Britain."
  },
  55: {
    questext: "By what name were the Commonwealth Games previously known?",
    options: ["Asian Empire Games", "British Empire Games", "Colonial Games", "Imperial Games"],
    correct: "2",
    exptext: "✅ They were called the British Empire Games from 1930 to 1950. 📌 Empire first, Commonwealth later. ❌ Imperial Games is wrong because that name was never used for the Games."
  },
  56: {
    questext: "Which country has hosted the Commonwealth Games the most times?",
    options: ["Canada", "England", "Australia", "India"],
    correct: "3",
    exptext: "✅ Australia has hosted the Games 5 times. 📌 Australia hosted 5 times. ❌ Canada is tempting because it hosted the first Games, but it has hosted fewer times."
  },
  57: {
    questext: "In which year did India host the Commonwealth Games, and what was its rank?",
    options: ["2006, rank 4", "2014, rank 5", "2010, rank 2", "2010, rank 1"],
    correct: "3",
    exptext: "✅ India hosted the Games in New Delhi in 2010 and finished second. 📌 2010, second. ❌ Rank 1 is wrong because Australia finished first."
  },
  58: {
    type: "concept", icon: "🌏", accent: "#10b981", pauseTimer: true,
    title: "Asian Games",
    html: `
      <p class="cp-lead">The Asian Games, also called the <b>Asiad</b>, are held every four years for athletes from Asia, and India hosted the very first edition.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/17.png" alt="New Delhi 1951 first Asian Games stadium photo" data-caption="Athletes at the first Asian Games, held in New Delhi in 1951." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>Also known as</td><td>Asiad</td></tr><tr><td>Type</td><td>Multi-sport event held every four years for athletes from Asia</td></tr><tr><td>Organised by</td><td>Olympic Council of Asia</td></tr><tr><td>First Games</td><td>1951, New Delhi, India</td></tr><tr><td>India also hosted</td><td>1982, New Delhi</td></tr><tr><td>Most hosted by</td><td>Thailand (4 times) and South Korea (3 times)</td></tr></tbody></table>
      <table><thead><tr><th>Edition</th><th>Host</th></tr></thead><tbody><tr><td>2022</td><td>Hangzhou, China (held in 2023)</td></tr><tr><td>2026</td><td>Nagoya, Japan</td></tr><tr><td>2030</td><td>Doha, Qatar</td></tr></tbody></table>
      <p class="cp-lead">Neeraj Chopra first set the senior national record in the javelin at the 2016 South Asian Games in Guwahati. India won 5 gold medals at the 1986 Asian Games in Seoul, South Korea.</p>
      <div class="cp-note trap">India hosted the Asian Games twice, in <b>1951</b> and <b>1982</b>, both at New Delhi. Thailand, not India, has hosted the most times.</div>
    `
  },
  59: {
    questext: "The Asian Games are also known by which name?",
    options: ["Asiad", "Asiana", "Orient Games", "Eastern Games"],
    correct: "1",
    exptext: "✅ The Asian Games are also known as the Asiad. 📌 Asia plus \"ad\" gives Asiad. ❌ Asiana is tempting, but it is not the name of the Games."
  },
  60: {
    questext: "Where and when were the first Asian Games held?",
    options: ["Tokyo, 1948", "Manila, 1954", "Jakarta, 1962", "New Delhi, 1951"],
    correct: "4",
    exptext: "✅ The first Asian Games were held in New Delhi, India, in 1951. 📌 India started the Asiad in 1951. ❌ Manila is wrong because it hosted in 1954, the second edition."
  },
  61: {
    questext: "The Asian Games are organised by which body?",
    options: ["International Olympic Committee", "Asian Cricket Council", "Olympic Council of Asia", "Asian Football Confederation"],
    correct: "3",
    exptext: "✅ The Olympic Council of Asia organises the Asian Games. 📌 Continent Games, continent council. ❌ The International Olympic Committee is wrong because it runs the Olympics, not the Asian Games."
  },
  62: {
    questext: "Which country has hosted the Asian Games the most times?",
    options: ["India", "South Korea", "China", "Thailand"],
    correct: "4",
    exptext: "✅ Thailand has hosted four times, the most of any country. 📌 Thailand 4, South Korea 3. ❌ South Korea is tempting, but it has hosted three times."
  },
  63: {
    type: "concept", icon: "🏏", accent: "#eab308", pauseTimer: true,
    title: "Cricket — Governing Bodies and First Matches",
    html: `
      <p class="cp-lead">Cricket has one world body, the <b>International Cricket Council</b> (ICC), and each country has its own board. India's board is the <b>Board of Control for Cricket in India</b> (BCCI).</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/18.png" alt="Melbourne Cricket Ground aerial photo" data-caption="The Melbourne Cricket Ground in Australia, venue of the first Test match and the first one day international." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>ICC set up</td><td>1909, as the Imperial Cricket Conference</td></tr><tr><td>ICC renamed</td><td>International Cricket Council in 1989</td></tr><tr><td>ICC headquarters</td><td>Dubai, United Arab Emirates</td></tr><tr><td>BCCI headquarters</td><td>Mumbai</td></tr><tr><td>First Test match</td><td>1877, Australia against England, in Melbourne</td></tr><tr><td>First one day international</td><td>1971, Australia against England, at the Melbourne Cricket Ground</td></tr><tr><td>India's one day international debut</td><td>1974, against England</td></tr></tbody></table>
      <div class="cp-note trap">The first one day international was played in <b>1971</b>, but India played its first one day international only in <b>1974</b>.</div>
      <div class="cp-note exam">The Sports Authority of India was set up in 1984. The ICC headquarters is in Dubai, but the BCCI headquarters is in Mumbai.</div>
    `
  },
  64: {
    questext: "Where is the headquarters of the International Cricket Council located?",
    options: ["London, England", "Mumbai, India", "Dubai, United Arab Emirates", "Melbourne, Australia"],
    correct: "3",
    exptext: "✅ The ICC is headquartered in Dubai. 📌 ICC means Dubai, BCCI means Mumbai. ❌ London is tempting because the Imperial Cricket Conference started in Britain, but the headquarters is now Dubai."
  },
  65: {
    questext: "The International Cricket Council was established in 1909 under which name?",
    options: ["Imperial Cricket Conference", "Board of Control for Cricket", "World Cricket Union", "Cricket Federation of Nations"],
    correct: "1",
    exptext: "✅ It began as the Imperial Cricket Conference and became the ICC in 1989. 📌 Imperial 1909, International 1989. ❌ World Cricket Union is wrong because it was never the name."
  },
  66: {
    questext: "In which year was the first Test match played, and between which teams?",
    options: ["1877, Australia and England", "1871, England and India", "1909, England and South Africa", "1932, India and England"],
    correct: "1",
    exptext: "✅ The first Test was played in 1877 between Australia and England. 📌 Test 1877, one day 1971. ❌ 1932 is wrong because it is the year of India's first Test, not the first ever."
  },
  67: {
    questext: "Consider the following statements about cricket:\n1. The first one day international was played in 1971.\n2. India played its first one day international in 1971 against England.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. The first one day match was in 1971. 📌 World first 1971, India first 1974. ❌ Statement 2 is wrong because India debuted in one day cricket in 1974."
  },
  68: {
    type: "concept", icon: "🏆", accent: "#0ea5e9", pauseTimer: true,
    title: "Cricket World Cup",
    html: `
      <p class="cp-lead">The first Cricket World Cups were played in England: the <b>Women's</b> World Cup in 1973 and the <b>Men's</b> World Cup in 1975.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/19.png" alt="Kapil Dev 1983 Cricket World Cup trophy Lord's photo" data-caption="Kapil Dev lifting the Cricket World Cup trophy at Lord's after India's win in 1983." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>First Women's World Cup</td><td>1973, England; winner England</td></tr><tr><td>First Men's World Cup</td><td>1975, England; winner West Indies</td></tr><tr><td>India's wins</td><td>1983 (captain Kapil Dev, beat West Indies) and 2011 (captain Mahendra Singh Dhoni, beat Sri Lanka)</td></tr><tr><td>2023 World Cup</td><td>Held in India; Australia won its 6th title by beating India</td></tr><tr><td>Record winner</td><td>Australia, with the most men's titles</td></tr><tr><td>2027 World Cup</td><td>South Africa, Zimbabwe and Namibia</td></tr></tbody></table>
      <table><thead><tr><th>Hosted by India</th><th>Co-hosts</th></tr></thead><tbody><tr><td>1987</td><td>India and Pakistan</td></tr><tr><td>1996</td><td>India, Sri Lanka and Pakistan</td></tr><tr><td>2011</td><td>India, Sri Lanka and Bangladesh (mascot: Stumpy the elephant)</td></tr><tr><td>2023</td><td>India alone</td></tr></tbody></table>
      <div class="cp-note exam">Dhoni is nicknamed "Captain Cool", "Thala" and "Mahi". India won the 2011 final at Mumbai.</div>
    `
  },
  69: {
    questext: "Who won the first Men's Cricket World Cup held in 1975?",
    options: ["England", "Australia", "West Indies", "India"],
    correct: "3",
    exptext: "✅ The West Indies won the first Men's World Cup in England in 1975. 📌 Men 1975 West Indies, Women 1973 England. ❌ England is tempting because it hosted, but it won the first Women's Cup in 1973."
  },
  70: {
    questext: "Under whose captaincy did India win the Cricket World Cup in 1983?",
    options: ["Sunil Gavaskar", "Mahendra Singh Dhoni", "Kapil Dev", "Sourav Ganguly"],
    correct: "3",
    exptext: "✅ Kapil Dev led India to the 1983 title, beating the West Indies in the final. 📌 Kapil 1983, Dhoni 2011. ❌ Dhoni is wrong because he captained India's 2011 win."
  },
  71: {
    questext: "Which team defeated India in the final of the 2023 Cricket World Cup?",
    options: ["New Zealand", "Australia", "England", "South Africa"],
    correct: "2",
    exptext: "✅ Australia won its sixth title by defeating India in the 2023 final. 📌 Australia has the most titles. ❌ New Zealand is wrong because it lost the 2019 final, not the 2023 one."
  },
  72: {
    questext: "Which of the following World Cups was co-hosted by India, Sri Lanka and Bangladesh?",
    options: ["1987", "1996", "2011", "2023"],
    correct: "3",
    exptext: "✅ The 2011 World Cup was co-hosted by India, Sri Lanka and Bangladesh. 📌 2011 had Stumpy the elephant. ❌ 1996 is tempting, but its hosts were India, Sri Lanka and Pakistan."
  },
  73: {
    type: "concept", icon: "🏏", accent: "#d946ef", pauseTimer: true,
    title: "T20 World Cup, Champions Trophy and Asia Cup",
    html: `
      <p class="cp-lead">India is the most successful team in the T20 World Cup and the Asia Cup, and it is the current champion of the Champions Trophy.</p>
      <div class="cp-figrow n2"><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/20.png" alt="Indian team lifting T20 World Cup trophy Ahmedabad 2026 photo" data-caption="The Indian team lifting the trophy after winning the 2026 T20 World Cup at Ahmedabad." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div><div class="cp-figcell"><div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/21.png" alt="Asia Cup trophy India team celebration Dubai 2025 photo" data-caption="The Indian team celebrating its ninth Asia Cup title in Dubai in 2025." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div></div></div>
      <table><thead><tr><th>Tournament</th><th>Key facts</th></tr></thead><tbody><tr><td>T20 World Cup first edition</td><td>2007, South Africa; India won</td></tr><tr><td>Most T20 World Cup titles</td><td>India, 3 (2007, 2024, 2026); England and West Indies have 2 each</td></tr><tr><td>T20 World Cup 2022</td><td>Held in Australia; England won</td></tr><tr><td>T20 World Cup 2024</td><td>Hosted by the United States and West Indies; India beat South Africa</td></tr><tr><td>T20 World Cup 2026</td><td>Hosted by India and Sri Lanka; India beat New Zealand by 96 runs at Ahmedabad</td></tr><tr><td>Next T20 World Cup</td><td>2028, Australia and New Zealand</td></tr><tr><td>Champions Trophy</td><td>Started 1998 in Bangladesh; South Africa won; India won in 2025</td></tr><tr><td>Champions Trophy record</td><td>India, 3 titles; Australia, 2 titles</td></tr><tr><td>Asia Cup</td><td>First held 1984 at Sharjah, UAE; India has won it 9 times, most recently in 2025</td></tr></tbody></table>
      <div class="cp-note trap">India has won the T20 World Cup <b>three</b> times, not two. The 2026 win made India the first team to defend the title and the first to win it at home.</div>
      <div class="cp-note exam">Asia Cup, first held in 1984 at Sharjah, has India as its record winner with nine titles. The 2025 final was played at Dubai against Pakistan.</div>
    `
  },
  74: {
    questext: "Which team won the first Men's T20 World Cup held in 2007?",
    options: ["Pakistan", "Australia", "England", "India"],
    correct: "4",
    exptext: "✅ India won the first T20 World Cup in South Africa in 2007. 📌 First T20 title, India, 2007. ❌ Pakistan is tempting because it lost that final, but India won it."
  },
  75: {
    questext: "Which team has won the most Men's T20 World Cup titles?",
    options: ["England", "West Indies", "India", "Australia"],
    correct: "3",
    exptext: "✅ India has three titles, won in 2007, 2024 and 2026. 📌 Three for India, two each for England and the West Indies. ❌ England and the West Indies are wrong because each has two titles."
  },
  76: {
    questext: "The Champions Trophy was first held in 1998 in which country?",
    options: ["India", "Bangladesh", "Pakistan", "Sri Lanka"],
    correct: "2",
    exptext: "✅ The first Champions Trophy was hosted by Bangladesh in 1998, and South Africa won. 📌 1998 Bangladesh. ❌ Pakistan is tempting because it hosted later editions, but not the first."
  },
  77: {
    questext: "Consider the following statements about the Asia Cup:\n1. It was first held in 1984 at Sharjah.\n2. India has won the Asia Cup nine times.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. India won its ninth title in 2025. 📌 1984 start, nine for India. ❌ Choosing only statement 1 is wrong because the older figure of eight titles is out of date."
  },
  78: {
    type: "concept", icon: "🏟️", accent: "#64748b", pauseTimer: true,
    title: "Famous Facts of Indian Cricket",
    html: `
      <p class="cp-lead">These facts about Indian cricket and its stars are asked often in exams. Learn each person with the fact linked to them.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/22.png" alt="Narendra Modi Stadium Ahmedabad aerial photo" data-caption="The Narendra Modi Stadium in Ahmedabad, the largest cricket stadium in the world." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Person or place</th><th>Fact</th></tr></thead><tbody><tr><td>Maharajkumar of Vizianagaram</td><td>First Indian cricketer to serve as President of the Board of Control for Cricket in India</td></tr><tr><td>Sachin Tendulkar</td><td>Scored his first one day century in his 79th match</td></tr><tr><td>Lala Amarnath</td><td>First Test captain of independent India</td></tr><tr><td>Narendra Modi Cricket Stadium</td><td>Largest cricket stadium in the world, in Ahmedabad, India</td></tr><tr><td>Mahendra Singh Dhoni</td><td>Nicknamed Captain Cool, Thala and Mahi</td></tr></tbody></table>
      <div class="cp-note trap">Sachin Tendulkar scored his first one day century in his <b>79th</b> match, not his first few matches, although he had scored Test centuries earlier.</div>
    `
  },
  79: {
    questext: "Who was the first Test captain of independent India?",
    options: ["Vijay Hazare", "Lala Amarnath", "Pankaj Roy", "Mansur Ali Khan Pataudi"],
    correct: "2",
    exptext: "✅ Lala Amarnath was the first Test captain of independent India. 📌 Amarnath, first after 1947. ❌ Vijay Hazare is tempting, but he captained later."
  },
  80: {
    questext: "Which is the largest cricket stadium in the world?",
    options: ["Melbourne Cricket Ground", "Eden Gardens", "Narendra Modi Cricket Stadium", "Lord's Cricket Ground"],
    correct: "3",
    exptext: "✅ The Narendra Modi Cricket Stadium in Ahmedabad is the largest in the world. 📌 Ahmedabad equals largest. ❌ Eden Gardens is tempting because it is famous, but it is smaller."
  },
  81: {
    questext: "In which match number did Sachin Tendulkar score his first one day century?",
    options: ["29th", "59th", "79th", "99th"],
    correct: "3",
    exptext: "✅ Sachin Tendulkar scored his first one day century in his 79th match. 📌 Seven-nine, 79. ❌ 99th is wrong because it is far too late in his career."
  },
  82: {
    type: "concept", icon: "📏", accent: "#fb7185", pauseTimer: true,
    title: "Cricket Dimensions, Rules and Terms",
    html: `
      <p class="cp-lead">A cricket match has fixed measurements and rules. Exams ask for the exact numbers, so learn them as a short list.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/23.png" alt="A top view of a cricket pitch as a long rectangle with stumps at both ends, the pitch leng" data-caption="The cricket pitch is 22 yards long, with a popping crease at each end." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Measurement</th></tr></thead><tbody><tr><td>Cricket field shape</td><td>Oval or circular</td></tr><tr><td>Cricket ball weight</td><td>156 to 163 grams</td></tr><tr><td>Cricket ball circumference</td><td>8.81 to 9 inches</td></tr><tr><td>Pitch length</td><td>22 yards</td></tr><tr><td>Distance between the stumps and the popping crease</td><td>1.22 metres</td></tr><tr><td>Wicket (stump) height</td><td>28 inches</td></tr><tr><td>Test match day</td><td>Minimum 90 overs</td></tr><tr><td>Bowler's limit in one day internationals</td><td>10 overs</td></tr><tr><td>Bowler's limit in T20 matches</td><td>4 overs</td></tr><tr><td>Ball change in Test matches</td><td>Allowed only after 80 overs</td></tr></tbody></table>
      <div class="cp-formula" translate="no"><small>Strike rate</small>Strike rate = Total runs scored ÷ Total balls faced × 100</div>
      <p class="cp-lead">A "strike rate" tells how many runs a batter makes per 100 balls. The term "Chinaman" refers to a left-arm bowler's leg-spin delivery. If the umpire raises the index finger above the head, the batter is out. If the umpire stretches both hands out sideways, it is a wide ball.</p>
      <div class="cp-note remember">Bowler limits: one day match 10 overs, T20 match 4 overs. Ball change: only after 80 overs.</div>
    `
  },
  83: {
    questext: "What is the standard length of a cricket pitch?",
    options: ["20 yards", "22 yards", "24 yards", "25 yards"],
    correct: "2",
    exptext: "✅ A cricket pitch is 22 yards long, about 20.12 metres. 📌 Twenty-two yards between the stumps. ❌ 20 yards is tempting because it is a round number, but it is not correct."
  },
  84: {
    questext: "What is the maximum number of overs a bowler can bowl in a T20 match?",
    options: ["2 overs", "3 overs", "5 overs", "4 overs"],
    correct: "4",
    exptext: "✅ In a T20 match of 20 overs, a bowler can bowl at most 4 overs. 📌 20 divided by 5 equals 4. ❌ In a one day international the limit is 10 overs, which is not the T20 limit."
  },
  85: {
    questext: "How is the strike rate of a batter calculated?",
    options: ["Total runs divided by total matches multiplied by 100", "Total runs scored divided by total balls faced multiplied by 100", "Total balls faced divided by total runs multiplied by 100", "Total runs divided by total overs multiplied by 100"],
    correct: "2",
    exptext: "✅ Strike rate equals total runs scored divided by total balls faced, multiplied by 100. 📌 Runs per 100 balls. ❌ Option 4 is wrong because it divides by overs, which gives the run rate."
  },
  86: {
    questext: "In cricket, what does the umpire's signal of stretching both hands out sideways mean?",
    options: ["No ball", "Four runs", "Wide ball", "Out"],
    correct: "3",
    exptext: "✅ Both hands stretched horizontally signal a wide ball. 📌 Wide arms mean wide ball. ❌ Out is wrong because that signal is a raised index finger."
  },
  87: {
    type: "concept", icon: "⚽", accent: "#2dd4bf", pauseTimer: true,
    title: "Football — FIFA and the World Cup",
    html: `
      <p class="cp-lead">Football, also called soccer, is governed worldwide by <b>FIFA</b>, the Fédération Internationale de Football Association, whose headquarters is in Zurich, Switzerland.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/24.png" alt="FIFA World Cup trophy gold photo" data-caption="The FIFA World Cup trophy, awarded to the winner of the men's World Cup." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Point</th><th>Fact</th></tr></thead><tbody><tr><td>Governing body</td><td>Fédération Internationale de Football Association (FIFA)</td></tr><tr><td>Headquarters</td><td>Zurich, Switzerland</td></tr><tr><td>First international match</td><td>1872, England against Scotland</td></tr><tr><td>First World Cup</td><td>1930, held at Uruguay; Uruguay won</td></tr><tr><td>Most World Cup wins</td><td>Brazil, 5 times</td></tr><tr><td>2022 World Cup</td><td>Held in Qatar; Argentina won</td></tr><tr><td>2026 World Cup</td><td>Held in Canada, Mexico and the United States; Spain won by beating Argentina 1-0</td></tr><tr><td>2030 World Cup hosts</td><td>Morocco, Portugal and Spain</td></tr><tr><td>Indian Football Association</td><td>Established 1893</td></tr><tr><td>Indian Super League first edition</td><td>Won by Atletico de Kolkata</td></tr></tbody></table>
      <div class="cp-note trap">Brazil has won the World Cup the most times (5), but the first winner was Uruguay in 1930. Spain's 2026 title is its second, after 2010.</div>
      <div class="cp-note exam">The 2026 World Cup was the first to have 48 teams. The 2022 World Cup was held in Qatar and won by Argentina.</div>
    `
  },
  88: {
    questext: "Where is the headquarters of FIFA located?",
    options: ["Paris, France", "Zurich, Switzerland", "Lausanne, Switzerland", "London, England"],
    correct: "2",
    exptext: "✅ FIFA is headquartered in Zurich. 📌 FIFA in Zurich, Olympics in Lausanne. ❌ Lausanne is tempting because it is the Olympic headquarters, but FIFA is in Zurich."
  },
  89: {
    questext: "Which team has won the FIFA World Cup the most times?",
    options: ["Germany", "Argentina", "Italy", "Brazil"],
    correct: "4",
    exptext: "✅ Brazil has won the World Cup 5 times. 📌 Five stars for Brazil. ❌ Germany is tempting, but it has fewer titles than Brazil."
  },
  90: {
    questext: "Which team won the FIFA World Cup 2026 final?",
    options: ["Spain", "Argentina", "France", "England"],
    correct: "1",
    exptext: "✅ Spain beat Argentina 1-0 after extra time to win the 2026 World Cup. 📌 Spain 2010 and 2026. ❌ Argentina is wrong because it lost the final, though it won in 2022."
  },
  91: {
    questext: "Consider the following statements about the FIFA World Cup:\n1. The first World Cup was held in 1930 and won by Uruguay.\n2. The 2022 World Cup was held in Qatar and won by Brazil.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "1",
    exptext: "✅ Only statement 1 is correct. 📌 1930 Uruguay, 2022 Argentina. ❌ Statement 2 is wrong because Argentina, not Brazil, won the 2022 World Cup in Qatar."
  },
  92: {
    type: "concept", icon: "📐", accent: "#c026d3", pauseTimer: true,
    title: "Football — Rules, Dimensions, Cards and Trophies",
    html: `
      <p class="cp-lead">Football has fixed rules for the size of the field, the number of players, the match time and the cards a referee can show.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/25.png" alt="A top view of a football field in green with the halfway line, centre circle, two penalty " data-caption="A football field with the halfway line, centre circle and penalty areas." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Measurement or rule</th></tr></thead><tbody><tr><td>Field length</td><td>91 to 120 metres (standard 105 metres)</td></tr><tr><td>Field width</td><td>45 to 91 metres (standard 68 metres)</td></tr><tr><td>Goalpost width and height</td><td>7.32 metres wide and 2.44 metres high (24 feet by 8 feet)</td></tr><tr><td>Penalty mark</td><td>11 metres from the goal</td></tr><tr><td>Ball circumference</td><td>68 to 70 centimetres</td></tr><tr><td>Ball weight</td><td>410 to 450 grams</td></tr><tr><td>Players</td><td>Minimum 7 to start a game; 11 in each team</td></tr><tr><td>Match time</td><td>90 minutes, in two halves of 45 minutes</td></tr><tr><td>Tie breaker</td><td>30 minutes of extra time, then a penalty shootout if needed</td></tr><tr><td>Substitutes allowed</td><td>5</td></tr></tbody></table>
      <table><thead><tr><th>Card</th><th>Meaning</th></tr></thead><tbody><tr><td>Yellow card</td><td>Foul and misconduct, a caution to the player</td></tr><tr><td>Red card</td><td>Serious misconduct, the player is sent off the field</td></tr></tbody></table>
      <table><thead><tr><th>Level</th><th>Trophies</th></tr></thead><tbody><tr><td>India</td><td>Durand Cup (founded 1888 at Shimla, the oldest football tournament in India), Santosh Trophy, Rovers Cup (started 1891)</td></tr><tr><td>World</td><td>Merdeka Cup, Scissors Cup, La Liga</td></tr></tbody></table>
      <p class="cp-lead">Famous Indian players are Sunil Chhetri, Bhaichung Bhutia and P. K. Banerjee. Sunil Chhetri is the second Indian footballer to play 100 international games, after Bhaichung Bhutia. Mohammed Salim was the first Indian to play for a European club, Celtic. Manisha Kalyan was the first Indian woman to play in the UEFA Women's Champions League.</p>
      <div class="cp-note trap">The Super Bowl is not football as played with the feet. It is the championship game of American football in the United States.</div>
    `
  },
  93: {
    questext: "What is the standard length of a football field?",
    options: ["91 metres", "100 metres", "105 metres", "120 metres"],
    correct: "3",
    exptext: "✅ The standard field is 105 metres long and 68 metres wide. 📌 One-oh-five by sixty-eight. ❌ 91 and 120 metres are tempting but they are the limits of the allowed range, not the standard."
  },
  94: {
    questext: "What is the distance of the penalty mark from the goal line in football?",
    options: ["9 metres", "11 metres", "12 metres", "14 metres"],
    correct: "2",
    exptext: "✅ The penalty mark is 11 metres from the goal. 📌 Eleven players, eleven metres. ❌ 9 metres is wrong because it is close to the radius of the centre circle, 9.15 metres."
  },
  95: {
    questext: "Which is the oldest football tournament in India, founded in 1888 at Shimla?",
    options: ["Santosh Trophy", "Rovers Cup", "Durand Cup", "Merdeka Cup"],
    correct: "3",
    exptext: "✅ The Durand Cup, founded in 1888 at Shimla, is the oldest in India. 📌 Durand means oldest. ❌ Rovers Cup is tempting, but it started later, in 1891."
  },
  96: {
    questext: "Who was the first Indian footballer to play for a European club, Celtic?",
    options: ["Bhaichung Bhutia", "Sunil Chhetri", "Mohammed Salim", "P. K. Banerjee"],
    correct: "3",
    exptext: "✅ Mohammed Salim played for Celtic, a Scottish club. 📌 Salim equals Celtic. ❌ Bhaichung Bhutia is tempting, but he played for clubs in England later."
  },
  97: {
    type: "concept", icon: "🏑", accent: "#7c3aed", pauseTimer: true,
    title: "Hockey — Rules, Trophies and Facts",
    html: `
      <p class="cp-lead">Hockey is India's traditional strength. It is played by 11 players in each team on an artificial surface called astroturf.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/26.png" alt="Birsa Munda International Hockey Stadium Rourkela photo" data-caption="The Birsa Munda International Hockey Stadium in Rourkela, Odisha, the largest hockey stadium in India." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Field</td><td>91.44 metres long and 55 metres wide, on astroturf</td></tr><tr><td>Goalpost</td><td>3.66 metres wide and 2.14 metres high</td></tr><tr><td>Ball weight</td><td>156 to 163 grams</td></tr><tr><td>Players</td><td>11 in each team; substitutes have no limit</td></tr><tr><td>Match time</td><td>60 minutes in four quarters of 15 minutes (earlier two halves of 35 minutes)</td></tr><tr><td>Cards</td><td>Green card 5 minutes out; yellow card 10 minutes out; red card permanent expulsion</td></tr><tr><td>First World Cup</td><td>1971, won by Pakistan</td></tr><tr><td>Most World Cup titles</td><td>Pakistan, 4 times</td></tr><tr><td>India's World Cup</td><td>Won once, in 1975; India has hosted the World Cup four times</td></tr><tr><td>Hockey5s World Cup first edition</td><td>2024, Muscat, Oman; Netherlands won both the men's and women's events</td></tr></tbody></table>
      <table><thead><tr><th>Trophy</th><th>Detail</th></tr></thead><tbody><tr><td>Beighton Cup</td><td>The oldest hockey tournament in India, started in 1895</td></tr><tr><td>Other trophies</td><td>Nehru Trophy, Wellington Trophy, Aga Khan Cup, Ranjit Singh Cup, Sultan Azlan Shah Cup, Begum Rasul Trophy, Murugappa Gold Cup</td></tr></tbody></table>
      <p class="cp-lead">In hockey, a long corner is awarded if the ball goes over the back line after last touching a defender. Major Dhyan Chand is known as the "Wizard of Hockey". Rani Rampal was the first woman hockey player to receive the Rajiv Gandhi Khel Ratna Award, and P. R. Sreejesh received the Major Dhyan Chand Khel Ratna Award in 2021. Terms are dribble, scoop and backstick.</p>
      <div class="cp-note trap">In ice hockey, 6 players of a team are on the ice at one time, while field hockey has 11 players.</div>
    `
  },
  98: {
    questext: "Which team has won the most Hockey World Cup titles?",
    options: ["India", "Netherlands", "Germany", "Pakistan"],
    correct: "4",
    exptext: "✅ Pakistan has won the World Cup four times. 📌 Pakistan won the first and has the most. ❌ India is tempting, but it won the World Cup only once, in 1975."
  },
  99: {
    questext: "Which is the oldest hockey tournament in India?",
    options: ["Beighton Cup", "Aga Khan Cup", "Nehru Trophy", "Begum Rasul Trophy"],
    correct: "1",
    exptext: "✅ The Beighton Cup, started in 1895, is the oldest. 📌 Beighton equals oldest, 1895. ❌ The Aga Khan Cup is wrong because it is a different tournament."
  },
  100: {
    questext: "What penalty does a yellow card carry in hockey?",
    options: ["5 minutes out", "10 minutes out", "Permanent expulsion", "A warning only"],
    correct: "2",
    exptext: "✅ A yellow card means the player is out for 10 minutes. 📌 Green 5, yellow 10, red out. ❌ 5 minutes is wrong because that is a green card."
  },
  101: {
    questext: "Where is the Birsa Munda International Hockey Stadium, the largest hockey stadium in India?",
    options: ["Bhubaneswar", "Rourkela, Odisha", "New Delhi", "Jalandhar"],
    correct: "2",
    exptext: "✅ The stadium is in Rourkela, Odisha. 📌 Birsa Munda, Rourkela. ❌ Bhubaneswar is tempting because it is the Odisha capital, but the stadium is in Rourkela."
  },
  102: {
    type: "concept", icon: "🎾", accent: "#0d9488", pauseTimer: true,
    title: "Tennis — Court, Grand Slams and Players",
    html: `
      <p class="cp-lead">Tennis has four major tournaments called the <b>Grand Slams</b>, each played on a different kind of court.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/27.png" alt="Wimbledon Centre Court grass court photo" data-caption="The grass Centre Court at Wimbledon in London, home of the oldest Grand Slam." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Tournament</th><th>Played in</th><th>First played on</th><th>Court</th></tr></thead><tbody><tr><td>Wimbledon</td><td>July</td><td>1877</td><td>Grass</td></tr><tr><td>US Open</td><td>August to September</td><td>1881</td><td>Hard court</td></tr><tr><td>French Open</td><td>May to June</td><td>1891</td><td>Clay court</td></tr><tr><td>Australian Open</td><td>January</td><td>1905</td><td>Hard court</td></tr></tbody></table>
      <table><thead><tr><th>Court item</th><th>Measurement</th></tr></thead><tbody><tr><td>Length</td><td>78 feet (23.77 metres)</td></tr><tr><td>Width</td><td>27 feet (8.23 metres) for singles and 36 feet (10.97 metres) for doubles</td></tr><tr><td>Net height</td><td>3 feet (0.914 metres) in the centre and 3 feet 6 inches (1.07 metres) at the posts</td></tr></tbody></table>
      <p class="cp-lead">The French Open is also known as <b>Roland-Garros</b>. Tennis was first introduced in the Olympics in 1896. In tennis, a score of 6-4 in a set is a complete set. Terms: <b>Deuce</b> means equality in points at 40-40, <b>Advantage</b> means the next point won after deuce, <b>Out</b> means the ball lands outside the court, and <b>Love</b> means a score of zero. The Davis Cup is the main team trophy.</p>
      <p class="cp-lead">Famous Indian players are Leander Paes, Sania Mirza, Mahesh Bhupathi, Rohan Bopanna, Vijay Amritraj and Anand Amritraj. Leander Paes and Mahesh Bhupathi were the first Indians as a pair to reach the finals of all four Grand Slams in a year in the Open era, winning the French Open and Wimbledon as top seeds.</p>
      <div class="cp-note trap">Wimbledon is played on <b>grass</b>, the French Open on <b>clay</b>, and the US Open and the Australian Open on hard courts.</div>
    `
  },
  103: {
    questext: "Which Grand Slam tournament is played on a clay court?",
    options: ["Wimbledon", "US Open", "French Open", "Australian Open"],
    correct: "3",
    exptext: "✅ The French Open, also called Roland-Garros, is played on clay. 📌 French clay, Wimbledon grass. ❌ Wimbledon is wrong because it is the grass-court tournament."
  },
  104: {
    questext: "What does the term \"Love\" mean in tennis?",
    options: ["A score of zero", "A score of 15", "Equal points", "The next point after deuce"],
    correct: "1",
    exptext: "✅ Love means a score of zero. 📌 Love equals nothing. ❌ Deuce is the term for equal points at 40-40."
  },
  105: {
    questext: "Which of the following Grand Slam tournaments was first played the earliest?",
    options: ["Wimbledon", "US Open", "French Open", "Australian Open"],
    correct: "1",
    exptext: "✅ Wimbledon was first played in 1877, the oldest Grand Slam. 📌 1877, 1881, 1891, 1905 in the order Wimbledon, US, French, Australian. ❌ The US Open is wrong because it started in 1881."
  },
  106: {
    type: "concept", icon: "🏓", accent: "#dc2626", pauseTimer: true,
    title: "Table Tennis",
    html: `
      <p class="cp-lead">Table tennis is also known as <b>"Ping Pong"</b>. It is played on a small table with a very light ball.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/28.png" alt="A blue table tennis table seen from a side angle with the net in the centre and labels: Le" data-caption="The table tennis table and its measurements." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Measurement</th></tr></thead><tbody><tr><td>Table</td><td>9 feet (2.74 metres) long, 5 feet (1.525 metres) wide and 76 centimetres high</td></tr><tr><td>Net height</td><td>15.25 centimetres</td></tr><tr><td>Ball diameter</td><td>40 millimetres</td></tr><tr><td>Ball weight</td><td>2.7 grams</td></tr><tr><td>Ball colour</td><td>White or orange, with a matte finish</td></tr></tbody></table>
      <p class="cp-lead">Unlimited lets are allowed on a serve in table tennis, and the shake hand grip is used. The period during which the ball is in play is called a <b>rally</b>. The main trophy for women's team events is the Corbillon Cup. Tournaments include the World Table Tennis Championships, the International Table Tennis Federation World Cup, the Olympic Games and the Asian Games.</p>
      <p class="cp-lead">Famous Indian players are Achanta Sharath Kamal (Arjuna Awardee), Manika Batra (India's top-ranked woman player, who also won a bronze medal in the Asian Cup), Sathiyan Gnanasekaran and Sreeja Akula.</p>
      <div class="cp-note exam">The first edition of the World Para Table Tennis Championships was held in Assen, Netherlands, in 1990.</div>
    `
  },
  107: {
    questext: "What is the weight of a table tennis ball?",
    options: ["2.7 grams", "5 grams", "10 grams", "27 grams"],
    correct: "1",
    exptext: "✅ A table tennis ball weighs 2.7 grams and has a diameter of 40 millimetres. 📌 Two point seven, forty. ❌ 5 grams is too heavy for the light ball."
  },
  108: {
    questext: "What is the period during which the ball is in play in table tennis called?",
    options: ["Deuce", "Rally", "Let", "Love"],
    correct: "2",
    exptext: "✅ The period during which the ball is in play is a rally. 📌 Rally means play continues. ❌ A let is a rally that is replayed, not the name of the play itself."
  },
  109: {
    questext: "Which trophy is associated with women's team events in table tennis?",
    options: ["Davis Cup", "Thomas Cup", "Corbillon Cup", "Uber Cup"],
    correct: "3",
    exptext: "✅ The Corbillon Cup is the women's team trophy in table tennis. 📌 Corbillon equals table tennis. ❌ The Uber Cup is wrong because it is the women's team trophy in badminton."
  },
  110: {
    type: "concept", icon: "🏸", accent: "#2563eb", pauseTimer: true,
    title: "Badminton and Ball Badminton",
    html: `
      <p class="cp-lead">Badminton is governed by the <b>Badminton World Federation</b> (BWF). It was initially known as <u>"Poona"</u>, and it was introduced in the Olympics in 1992.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/29.png" alt="A top view of a badminton court with the length 13.40 metres and width 6.10 metres written" data-caption="A badminton court is 13.40 metres long and 6.10 metres wide." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Court</td><td>44 feet (13.40 metres) long and 20 feet (6.10 metres) wide</td></tr><tr><td>Net height</td><td>5 feet in the middle and 5 feet 1 inch at the edges</td></tr><tr><td>Shuttlecock weight</td><td>4.74 to 5.50 grams</td></tr><tr><td>Game format</td><td>Best of 3 games, each to 21 points; at deuce a player must win by 2 points, and at 29-29 the next point decides</td></tr><tr><td>Yellow card</td><td>Official warning</td></tr><tr><td>Red card</td><td>Fault, so the opponent is awarded a point</td></tr><tr><td>Black card</td><td>Disqualification</td></tr></tbody></table>
      <table><thead><tr><th>Tournament</th><th>Detail</th></tr></thead><tbody><tr><td>Thomas Cup</td><td>Men's international team championship (first edition 1949); India has won it once, in 2022</td></tr><tr><td>Uber Cup</td><td>Women's international team championship</td></tr><tr><td>Indian events</td><td>Syed Modi International Championships, Narang Cup, Maharaja Ranjit Singh Gold Cup, Lady Ratan Tata Trophy, Yonex Cup</td></tr></tbody></table>
      <p class="cp-lead">Saina Nehwal won the first badminton medal for India at the Olympics, in London 2012. The Pullela Gopichand Badminton Academy was founded in Hyderabad in 2008, and Kidambi Srikanth is associated with badminton. <b>Ball badminton</b> is a different racket sport played with a yellow ball, and it originated in Tamil Nadu, India.</p>
      <div class="cp-note trap">The Thomas Cup is for men and the Uber Cup is for women. Both are team events in badminton, not in tennis.</div>
    `
  },
  111: {
    questext: "The Thomas Cup is associated with which sport?",
    options: ["Tennis", "Badminton", "Table Tennis", "Squash"],
    correct: "2",
    exptext: "✅ The Thomas Cup is the men's team championship of badminton. 📌 Thomas men, Uber women. ❌ Tennis is wrong because its team trophy is the Davis Cup."
  },
  112: {
    questext: "What was badminton initially known as?",
    options: ["Shuttle", "Poona", "Ping Pong", "Racket"],
    correct: "2",
    exptext: "✅ Badminton was initially known as Poona. 📌 Poona is the old name of Pune. ❌ Ping Pong is wrong because it is table tennis."
  },
  113: {
    questext: "In badminton, what does a black card mean?",
    options: ["Warning", "Fault", "Disqualification", "A free point"],
    correct: "3",
    exptext: "✅ A black card means disqualification. 📌 Yellow warns, red faults, black ends. ❌ A red card is for a fault, with the opponent awarded a point."
  },
  114: {
    questext: "Consider the following statements about badminton:\n1. Badminton was introduced in the Olympics in 1992.\n2. India has won the Thomas Cup only once, in 2022.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 1992 Olympics, 2022 Thomas Cup. ❌ Choosing only one is wrong because both match the facts."
  },
  115: {
    type: "concept", icon: "🏀", accent: "#ca8a04", pauseTimer: true,
    title: "Basketball",
    html: `
      <p class="cp-lead">Basketball in India is governed by the <b>Basketball Federation of India</b> (BFI). Each team has <u>5 players</u> on the court, so 10 players play at one time.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/30.png" alt="A top view of a rectangular basketball court, 28.65 metres long and 15.24 metres wide, wit" data-caption="A basketball court is a rectangle, 28.65 metres long and 15.24 metres wide." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>Court shape</td><td>Rectangle</td></tr><tr><td>Court size</td><td>94 feet (28.65 metres) long and 50 feet (15.24 metres) wide</td></tr><tr><td>Ball weight</td><td>Between 20 and 22 ounces (567 and 624 grams)</td></tr><tr><td>Players</td><td>5 in each team</td></tr><tr><td>Game time</td><td>4 quarters of 10 minutes in an international game</td></tr><tr><td>Free throw</td><td>Worth 1 point</td></tr><tr><td>Terms</td><td>Dribble, Pivot, Double dribble</td></tr></tbody></table>
      <div class="cp-note trap">The centre line of a basketball court is part of the back court. A free throw gives only 1 point, not 2.</div>
    `
  },
  116: {
    questext: "How many players of each team play on the court at one time in basketball?",
    options: ["4", "5", "6", "7"],
    correct: "2",
    exptext: "✅ Each team has 5 players on the court, 10 in all. 📌 Basketball five. ❌ 6 is wrong because that is the number for volleyball."
  },
  117: {
    questext: "How many points is a free throw worth in basketball?",
    options: ["1 point", "2 points", "3 points", "4 points"],
    correct: "1",
    exptext: "✅ A free throw is worth 1 point. 📌 Free throw equals one. ❌ 2 points is tempting because it is a common basket, but a free throw is worth only 1."
  },
  118: {
    type: "concept", icon: "🤼", accent: "#16a34a", pauseTimer: true,
    title: "Kabaddi and Kho Kho",
    html: `
      <p class="cp-lead">Kabaddi and Kho Kho are traditional Indian sports. A kabaddi team has <b>7 players</b> on the court, and a kho kho team has <b>9 players</b> on the field out of a squad of 12.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/31.png" alt="Pro Kabaddi League match raid photo" data-caption="A raider in action during a Pro Kabaddi League match." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Kabaddi item</th><th>Fact</th></tr></thead><tbody><tr><td>Players</td><td>7 on court, with up to 5 substitutes</td></tr><tr><td>Men's match</td><td>2 halves of 20 minutes, with a 5 minute break</td></tr><tr><td>Women and juniors</td><td>Same duration</td></tr><tr><td>Men's court</td><td>13 metres by 10 metres</td></tr><tr><td>Women's court</td><td>12 metres by 8 metres</td></tr><tr><td>Green card</td><td>Warning</td></tr><tr><td>Yellow card</td><td>2 minute suspension</td></tr><tr><td>Red card</td><td>Player is out of the match</td></tr><tr><td>Terms</td><td>Raider, defender, raid, tackle, all-out, bonus, lona, bauk line, attack line</td></tr><tr><td>Pro Kabaddi League</td><td>Founded in 2014; Jaipur Pink Panthers won the first season</td></tr><tr><td>Asian Games</td><td>Kabaddi introduced there in 1990</td></tr></tbody></table>
      <table><thead><tr><th>Kho Kho item</th><th>Fact</th></tr></thead><tbody><tr><td>Origin</td><td>India</td></tr><tr><td>Governing body</td><td>Kho Kho Federation of India</td></tr><tr><td>Players</td><td>Two teams of 12; 9 take the field at a time</td></tr><tr><td>Kho Kho World Cup</td><td>2025 edition, mascot Tejas and Tara; India won both the men's and women's titles</td></tr><tr><td>Term</td><td>Inning</td></tr></tbody></table>
      <div class="cp-note exam">The Kabaddi World Cup is organised by the International Kabaddi Federation. The Pro Kabaddi League is a franchise league in India.</div>
    `
  },
  119: {
    questext: "How many players take the court at one time in kabaddi?",
    options: ["5", "6", "7", "9"],
    correct: "3",
    exptext: "✅ A kabaddi team has 7 players on court. 📌 Seven for Kabaddi. ❌ 9 is wrong because that is the number of kho kho players on the field."
  },
  120: {
    questext: "What does a yellow card mean in kabaddi?",
    options: ["Warning", "2 minute suspension", "Player out of the match", "Free raid point"],
    correct: "2",
    exptext: "✅ A yellow card means a 2 minute suspension. 📌 Green warns, yellow suspends, red removes. ❌ A green card is only a warning."
  },
  121: {
    questext: "Which team won the first season of the Pro Kabaddi League in 2014?",
    options: ["Patna Pirates", "Bengaluru Bulls", "U Mumba", "Jaipur Pink Panthers"],
    correct: "4",
    exptext: "✅ Jaipur Pink Panthers won the first season. 📌 Jaipur 2014. ❌ U Mumba is tempting because it reached the first final, but it lost."
  },
  122: {
    questext: "Who won both the men's and women's titles at the Kho Kho World Cup 2025?",
    options: ["Nepal", "India", "Iran", "Bangladesh"],
    correct: "2",
    exptext: "✅ India won both the men's and women's titles. 📌 Kho Kho is an Indian game. ❌ Nepal is wrong because it was the runner-up in both finals."
  },
  123: {
    type: "concept", icon: "♟️", accent: "#ea580c", pauseTimer: true,
    title: "Chess and Billiards",
    html: `
      <p class="cp-lead">Chess is governed worldwide by <b>FIDE</b>, the Fédération Internationale des Échecs (World Chess Federation). In India the body is the <b>All India Chess Federation</b> (AICF), headquartered in New Delhi.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/32.png" alt="A chessboard of eight by eight alternating black and white squares with the starting piece" data-caption="A chess board has 64 squares in an eight by eight grid." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Item</th><th>Fact</th></tr></thead><tbody><tr><td>FIDE established</td><td>1924</td></tr><tr><td>FIDE headquarters</td><td>Lausanne, Switzerland</td></tr><tr><td>Board</td><td>8 by 8 grid, 64 squares in black and white</td></tr><tr><td>Pieces for each player</td><td>16: 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns</td></tr><tr><td>King</td><td>Moves one square in any direction</td></tr><tr><td>Queen</td><td>Moves any distance diagonally, horizontally or vertically</td></tr><tr><td>Rook</td><td>Moves horizontally or vertically</td></tr><tr><td>Bishop</td><td>Moves diagonally</td></tr><tr><td>Knight</td><td>Moves in an L-shape</td></tr><tr><td>Pawn</td><td>Moves one square forward; two squares on its first move</td></tr><tr><td>Terms</td><td>Stalemate, Checkmate, Gambit, Grandmaster, Castling</td></tr></tbody></table>
      <table><thead><tr><th>Player</th><th>Fact</th></tr></thead><tbody><tr><td>Viswanathan Anand</td><td>5-time World Champion; India's first Grandmaster (1988); first recipient of the Rajiv Gandhi Khel Ratna</td></tr><tr><td>Dibyendu Barua</td><td>India's second Grandmaster</td></tr><tr><td>Koneru Humpy</td><td>First Indian woman Grandmaster to become World Rapid Champion in women's chess</td></tr><tr><td>S. Vijayalakshmi</td><td>First Indian woman Grandmaster</td></tr><tr><td>Gukesh Dommaraju</td><td>Won the 2024 World Chess Championship against Ding Liren in Singapore, becoming the youngest World Champion at 18</td></tr><tr><td>P. Harikrishna</td><td>First Indian to win the Under-10 World Chess Championship, in 1996 at Menorca, Spain</td></tr><tr><td>Magnus Carlsen</td><td>Norwegian Grandmaster</td></tr></tbody></table>
      <div class="cp-note exam">Billiards: the ball weight is 160 to 170 grams, and famous Indian players are Pankaj Advani and Sourav Kothari.</div>
    `
  },
  124: {
    questext: "Who was India's first Grandmaster in chess?",
    options: ["Dibyendu Barua", "Viswanathan Anand", "P. Harikrishna", "Gukesh Dommaraju"],
    correct: "2",
    exptext: "✅ Viswanathan Anand became India's first Grandmaster in 1988. 📌 Anand first, Barua second. ❌ Dibyendu Barua is tempting, but he was the second."
  },
  125: {
    questext: "How many squares are there on a chess board?",
    options: ["32", "49", "64", "81"],
    correct: "3",
    exptext: "✅ A chess board is an 8 by 8 grid with 64 squares. 📌 Eight times eight. ❌ 32 is wrong because it is the number of pieces at the start of a game."
  },
  126: {
    questext: "Who became the youngest World Chess Champion by defeating Ding Liren in Singapore in 2024?",
    options: ["R. Praggnanandhaa", "Viswanathan Anand", "Magnus Carlsen", "Gukesh Dommaraju"],
    correct: "4",
    exptext: "✅ Gukesh Dommaraju won the title at age 18. 📌 Gukesh equals youngest. ❌ Praggnanandhaa is tempting, but he reached the 2023 World Cup final, not this title."
  },
  127: {
    type: "concept", icon: "👥", accent: "#0891b2", pauseTimer: true,
    title: "Number of Players in Different Sports",
    html: `
      <p class="cp-lead">Exams often ask how many players a team has in a sport. Learn the numbers as a list.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/33.png" alt="A table-like picture with rows of sports and the number of players: Polo 4, Basketball 5, " data-caption="The number of players in a team for six common sports." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Number of players</th><th>Sports</th></tr></thead><tbody><tr><td>4</td><td>Polo</td></tr><tr><td>5</td><td>Basketball, Futsal</td></tr><tr><td>6</td><td>Volleyball, Ice Hockey</td></tr><tr><td>7</td><td>Netball, Handball, Water Polo, Kabaddi</td></tr><tr><td>8</td><td>Korfball (male and female)</td></tr><tr><td>9</td><td>Baseball, Kho Kho</td></tr><tr><td>11</td><td>Football, Cricket, Hockey</td></tr></tbody></table>
      <div class="cp-note trap">In kho kho, 12 players are in the squad but only 9 take the field. In kabaddi, 7 are on court.</div>
    `
  },
  128: {
    questext: "In which sport does a team have 4 players?",
    options: ["Polo", "Futsal", "Volleyball", "Handball"],
    correct: "1",
    exptext: "✅ A polo team has 4 players. 📌 Polo four. ❌ Futsal is wrong because it has 5 players."
  },
  129: {
    questext: "Which pair of sports has the same number of players, 7, in a team?",
    options: ["Basketball and Volleyball", "Handball and Kabaddi", "Baseball and Kho Kho", "Football and Hockey"],
    correct: "2",
    exptext: "✅ Handball and kabaddi both have 7 players. 📌 Seven for netball, handball, water polo and kabaddi. ❌ Baseball and Kho Kho share 9 players."
  },
  130: {
    type: "concept", icon: "🎯", accent: "#9333ea", pauseTimer: true,
    title: "Miscellaneous Sports — Terms, Players and Places",
    html: `
      <p class="cp-lead">This page collects one-line facts about many sports. Each fact is short, so learn the sport together with its term or person.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/34.png" alt="Mallakhamb pole gymnastics Madhya Pradesh photo" data-caption="A performer on the pole in Mallakhamb, a traditional Indian sport from Madhya Pradesh." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Sport or topic</th><th>Fact</th></tr></thead><tbody><tr><td>Archery</td><td>The target has 10 circles</td></tr><tr><td>Squash</td><td>Terms: Let Ball, Stroke Ball and No Let; players: Deepika Pallikal, Anahat Singh and Jahangir Khan of Pakistan</td></tr><tr><td>Dressage</td><td>An equestrian sport described as dance on horseback; Indian rider Divyakriti Singh</td></tr><tr><td>Gymnastics</td><td>Events: Pommel Horse, Roman Rings, Vaulting Table; players: Simone Biles and Dipa Karmakar (Produnova vault)</td></tr><tr><td>Golf</td><td>Terms: Birdie, Eagle and Albatross</td></tr><tr><td>Judo</td><td>Originated in ancient Japan; Linthoi Chanambam is an Indian judoka</td></tr><tr><td>Fencing</td><td>Indian player Bhavani Devi</td></tr><tr><td>Lawn bowls</td><td>Indian player Lovely Choubey</td></tr><tr><td>Bowling</td><td>The game of 'Tenpins'</td></tr><tr><td>Bridge</td><td>The term "Trump" is used in the card game bridge</td></tr><tr><td>Polo</td><td>Sagol Kangjei of Manipur is similar to the modern game</td></tr><tr><td>Mallakhamb</td><td>A traditional Indian sport from Madhya Pradesh</td></tr><tr><td>Mardani Khel</td><td>A martial art form of Maharashtra</td></tr></tbody></table>
      <p class="cp-lead">The first South Asian Federation Games were held in Kathmandu in 1984. The Athletics Federation of India was formed in 1946. The National Sports University is located in Manipur. The Khelo India Winter Games started in 2020. The Netaji Subhas National Institute of Sports is in Patiala. The National Institute of Water Sports is in Goa.</p>
      <div class="cp-note trap">The Sagol Kangjei of Manipur is similar to polo, not to hockey. Mardani Khel belongs to Maharashtra, while Mallakhamb is the traditional sport of Madhya Pradesh.</div>
    `
  },
  131: {
    questext: "How many circles does an archery target have?",
    options: ["8", "15", "12", "10"],
    correct: "4",
    exptext: "✅ An archery target has 10 circles. 📌 Ten rings, ten points. ❌ 12 is wrong because it is more than the real number."
  },
  132: {
    questext: "The terms Birdie, Eagle and Albatross are used in which sport?",
    options: ["Golf", "Squash", "Bridge", "Polo"],
    correct: "1",
    exptext: "✅ These are golf scoring terms. 📌 Birds in golf. ❌ Squash uses terms like Let Ball and Stroke Ball."
  },
  133: {
    questext: "Sagol Kangjei, an indigenous game of Manipur, is similar to which modern sport?",
    options: ["Hockey", "Golf", "Kabaddi", "Polo"],
    correct: "4",
    exptext: "✅ Sagol Kangjei is similar to polo. 📌 Manipur means polo. ❌ Hockey is tempting because it also uses sticks, but Sagol Kangjei is played on horseback."
  },
  134: {
    questext: "Mallakhamb is a traditional Indian sport from which state?",
    options: ["Maharashtra", "Manipur", "Karnataka", "Madhya Pradesh"],
    correct: "4",
    exptext: "✅ Mallakhamb is a traditional sport of Madhya Pradesh. 📌 Pole in MP. ❌ Maharashtra is tempting, but its famous martial art is Mardani Khel."
  },
  135: {
    type: "concept", icon: "🥾", accent: "#65a30d", pauseTimer: true,
    title: "Miscellaneous Sports — Athletes, Records and Institutions",
    html: `
      <p class="cp-lead">Many questions ask about the first Indian to do something. Learn the person with the achievement.</p>
      <div class="cp-fig"><img src="images/General_Awareness/Static_GK/Sports/35.png" alt="Milkha Singh Flying Sikh sprinter photo" data-caption="Milkha Singh, the Flying Sikh, a famous Indian track and field sprinter." style="display:block;width:100%;max-width:420px;max-height:240px;height:auto;object-fit:contain;margin:10px auto;border-radius:12px"></div>
      <table><thead><tr><th>Person</th><th>Achievement or fact</th></tr></thead><tbody><tr><td>Anju Bobby George</td><td>First Indian to win a bronze medal in the World Athletics Championships</td></tr><tr><td>Hima Das</td><td>Indian sprinter nicknamed the "Dhing Express"</td></tr><tr><td>Milkha Singh</td><td>Famous sprinter known as the "Flying Sikh"</td></tr><tr><td>Annu Rani</td><td>First Indian woman to cross 60 metres in the javelin throw</td></tr><tr><td>Devendra Jhajharia</td><td>First para-athlete to receive the Rajiv Gandhi Khel Ratna</td></tr><tr><td>Wilson Jones</td><td>India's first world champion in any sport after independence (billiards)</td></tr><tr><td>Mihir Sen</td><td>First Indian to swim the English Channel, in 1958</td></tr><tr><td>Pele</td><td>The only player to win three FIFA World Cups</td></tr><tr><td>Ajmer Singh</td><td>Arjuna Awardee associated with athletics</td></tr></tbody></table>
      <table><thead><tr><th>Fact</th><th>Detail</th></tr></thead><tbody><tr><td>Distance between hurdles in the women's 100 metre hurdles</td><td>8.50 metres</td></tr><tr><td>Flights in the 110 metre hurdle race</td><td>10</td></tr><tr><td>Thickness of a wrestling mat</td><td>Between 5 and 7 centimetres</td></tr><tr><td>Men's shot put weight</td><td>7.26 kilograms (women's: 4 kilograms)</td></tr><tr><td>Beach volleyball court</td><td>16 metres long and 8 metres wide</td></tr><tr><td>First 4 sets of volleyball</td><td>Played to 25 points</td></tr><tr><td>Handball weight (men)</td><td>425 to 475 grams</td></tr><tr><td>Youth boxer age</td><td>17 to 18 years</td></tr><tr><td>Triple jump</td><td>A white flag indicates a valid trail</td></tr><tr><td>Nehru Trophy boat race</td><td>Organised by Kerala</td></tr><tr><td>Kambala</td><td>An annual buffalo race held in Karnataka</td></tr></tbody></table>
      <div class="cp-note trap">Pele won three World Cups as a player, while Brazil as a team has won five.</div>
    `
  },
  136: {
    questext: "Who was the first Indian to win a bronze medal in the World Athletics Championships?",
    options: ["Anju Bobby George", "P. T. Usha", "Hima Das", "Annu Rani"],
    correct: "1",
    exptext: "✅ Anju Bobby George won a bronze in the long jump at the World Athletics Championships. 📌 Anju Bobby, bronze. ❌ Hima Das is tempting, but she is known as the Dhing Express, a sprinter."
  },
  137: {
    questext: "Who is known as the \"Dhing Express\"?",
    options: ["Milkha Singh", "P. T. Usha", "Dutee Chand", "Hima Das"],
    correct: "4",
    exptext: "✅ Hima Das is nicknamed the Dhing Express. 📌 Dhing means Hima. ❌ P. T. Usha is the Payyoli Express."
  },
  138: {
    questext: "Who was the first Indian to swim across the English Channel in 1958?",
    options: ["Mihir Sen", "Wilson Jones", "Pankaj Advani", "Devendra Jhajharia"],
    correct: "1",
    exptext: "✅ Mihir Sen swam across the English Channel in 1958. 📌 Sen swims the Channel. ❌ Wilson Jones is wrong because he was India's first world champion, in billiards."
  },
  139: {
    questext: "Consider the following statements about sports:\n1. Devendra Jhajharia was the first para-athlete to receive the Rajiv Gandhi Khel Ratna.\n2. Annu Rani is the first Indian woman to cross 60 metres in the javelin throw.\nWhich of the statements given above is correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    correct: "3",
    exptext: "✅ Both statements are correct. 📌 Jhajharia is para-athlete, Annu Rani crossed 60 metres. ❌ Choosing only one is wrong because both match the facts."
  }
};

window.IMG_PROMPTS = Object.assign(window.IMG_PROMPTS || {}, {
  "images/General_Awareness/Static_GK/Sports/thumbnail.png": { t: "thumb", accent: "#6366f1", objects: "a gold Olympic-style medal on a ribbon, a classic red cricket ball and a small golden trophy cup" },
  "images/General_Awareness/Static_GK/Sports/1.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Olympic House Lausanne International Olympic Committee headquarters photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/1.png. the headquarters building in Lausanne",
  "images/General_Awareness/Static_GK/Sports/2.png": { t: "fig", about: "Five interlocking rings in one row, in this order from left to right: Blue, Yellow, Black, Green, Red, each with its colour name written below." },
  "images/General_Awareness/Static_GK/Sports/3.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Panathenaic Stadium Athens 1896 Olympics photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/3.png. the marble stadium used in 1896",
  "images/General_Awareness/Static_GK/Sports/4.png": { t: "fig", about: "A horizontal timeline with five markers in order: 1896 Athens, 1900 Paris, 1924 Chamonix, 1960 Rome, 2010 Singapore." },
  "images/General_Awareness/Static_GK/Sports/5.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Beijing National Stadium Bird's Nest photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/5.png. stadium used for both the 2008 and 2022 opening ceremonies",
  "images/General_Awareness/Static_GK/Sports/6.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Major Dhyan Chand hockey legend portrait photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/6.png. the hockey legend",
  "images/General_Awareness/Static_GK/Sports/7.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Abhinav Bindra 2008 Beijing Olympic gold air rifle photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/7.png. the shooter on the podium",
  "images/General_Awareness/Static_GK/Sports/8.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Neeraj Chopra Tokyo Olympics javelin gold photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/8.png. the javelin thrower",
  "images/General_Awareness/Static_GK/Sports/9.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mary Kom boxing London 2012 Olympics bronze photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/9.png. the boxer in the ring",
  "images/General_Awareness/Static_GK/Sports/10.png": { t: "fig", about: "Three coloured blocks side by side: Gold 1 (gold colour), Silver 2 (silver colour), Bronze 4 (bronze colour), with the total 7 written above." },
  "images/General_Awareness/Static_GK/Sports/11.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Manu Bhaker Paris 2024 Olympics bronze medal pistol photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/11.png. the shooter with her medal",
  "images/General_Awareness/Static_GK/Sports/12.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian men's hockey team bronze medal Paris 2024 celebration photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/12.png. the team celebrating",
  "images/General_Awareness/Static_GK/Sports/13.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Avani Lekhara Paris 2024 Paralympics gold shooting photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/13.png. gold medallist",
  "images/General_Awareness/Static_GK/Sports/14.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"P. T. Usha Indian Olympic Association president photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/14.png. the head of the association",
  "images/General_Awareness/Static_GK/Sports/15.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Michael Phelps Olympic swimmer gold medal photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/15.png. the swimmer",
  "images/General_Awareness/Static_GK/Sports/16.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Jawaharlal Nehru Stadium Delhi 2010 Commonwealth Games opening ceremony photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/16.png. the stadium in Delhi",
  "images/General_Awareness/Static_GK/Sports/17.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"New Delhi 1951 first Asian Games stadium photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/17.png. the first Asian Games",
  "images/General_Awareness/Static_GK/Sports/18.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Melbourne Cricket Ground aerial photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/18.png. the ground where the first Test and first one day match were played",
  "images/General_Awareness/Static_GK/Sports/19.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Kapil Dev 1983 Cricket World Cup trophy Lord's photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/19.png. India's first world cup win",
  "images/General_Awareness/Static_GK/Sports/20.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Indian team lifting T20 World Cup trophy Ahmedabad 2026 photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/20.png. India's third T20 title",
  "images/General_Awareness/Static_GK/Sports/21.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Asia Cup trophy India team celebration Dubai 2025 photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/21.png. India's ninth Asia Cup title",
  "images/General_Awareness/Static_GK/Sports/22.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Narendra Modi Stadium Ahmedabad aerial photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/22.png. the world's largest cricket stadium",
  "images/General_Awareness/Static_GK/Sports/23.png": { t: "fig", about: "A top view of a cricket pitch as a long rectangle with stumps at both ends, the pitch length of 22 yards written along it, and the popping crease labelled at each end." },
  "images/General_Awareness/Static_GK/Sports/24.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"FIFA World Cup trophy gold photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/24.png. the trophy",
  "images/General_Awareness/Static_GK/Sports/25.png": { t: "fig", about: "A top view of a football field in green with the halfway line, centre circle, two penalty areas, and the penalty mark labelled 11 metres from the goal line." },
  "images/General_Awareness/Static_GK/Sports/26.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Birsa Munda International Hockey Stadium Rourkela photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/26.png. the largest hockey stadium in India",
  "images/General_Awareness/Static_GK/Sports/27.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Wimbledon Centre Court grass court photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/27.png. the grass court at Wimbledon",
  "images/General_Awareness/Static_GK/Sports/28.png": { t: "fig", about: "A blue table tennis table seen from a side angle with the net in the centre and labels: Length 274 centimetres, Width 152.5 centimetres, Height 76 centimetres, Net height 15.25 centimetres." },
  "images/General_Awareness/Static_GK/Sports/29.png": { t: "fig", about: "A top view of a badminton court with the length 13.40 metres and width 6.10 metres written, the net in the middle, and the service courts marked." },
  "images/General_Awareness/Static_GK/Sports/30.png": { t: "fig", about: "A top view of a rectangular basketball court, 28.65 metres long and 15.24 metres wide, with the centre line, the free throw lanes and the three-point lines marked." },
  "images/General_Awareness/Static_GK/Sports/31.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Pro Kabaddi League match raid photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/31.png. a raider in action",
  "images/General_Awareness/Static_GK/Sports/32.png": { t: "fig", about: "A chessboard of eight by eight alternating black and white squares with the starting pieces, and a label \"64 squares\" beside it." },
  "images/General_Awareness/Static_GK/Sports/33.png": { t: "fig", about: "A table-like picture with rows of sports and the number of players: Polo 4, Basketball 5, Volleyball 6, Kabaddi 7, Kho Kho 9, Cricket 11." },
  "images/General_Awareness/Static_GK/Sports/34.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Mallakhamb pole gymnastics Madhya Pradesh photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/34.png. a performer on the wooden pole",
  "images/General_Awareness/Static_GK/Sports/35.png": "REAL PHOTO NEEDED (do not generate with AI). Search this text on Google Images: \"Milkha Singh Flying Sikh sprinter photo\". Download a clear, suitable photo and save it as images/General_Awareness/Static_GK/Sports/35.png. the sprinter"
});

/* CHANGE LOG
   - The current President of the International Olympic Committee is Kirsty Coventry (since 2025), not Thomas Bach.
   - The Winter Olympics 2026 at Milan and Cortina d'Ampezzo and the Asian Games 2026 at Nagoya are listed as hosts, not as upcoming events.
   - The 2028 Olympic list of new sports shows flag football, not football.
   - The Padma Shri remark about Balbir Singh Senior is dropped; only his five goals in the 1952 final are kept.
   - Ravi Kumar Dahiya's silver medal in wrestling is added to the Tokyo 2020 list, which makes seven medals.
   - Indian men's hockey bronze medals of 2020 and 2024 are added, so the count is 8 gold, 1 silver and 4 bronze.
   - The first Test match (1877) was played in Melbourne, Australia, not in England.
   - India's one day international debut was in 1974, not 1971.
   - India has won the T20 World Cup three times (2007, 2024, 2026), not two, and the Asia Cup nine times, not eight.
   - The Asian Games 2022 were held in Hangzhou in 2023.
   - The 2032 line under cricket World Cups hosted by India is dropped because it could not be confirmed.
   - The FIFA World Cup 2026 (Canada, Mexico and United States) is stated as a past event, won by Spain, and Spain, Morocco and Portugal are listed as 2030 hosts.
   - The football match ball weight is written as 410 to 450 grams and five substitutes are allowed, as in the current rules.
   - Kho Kho World Cup 2025 result (India won both titles) is added.
   - The doubtful claim of 4 points in a single basketball shot is dropped.
*/