/* 05 / YOUTUBE v10 — Gallery Helix (helix5: drag never clicks through to page buttons/flight; posters load only after the intro gate and near the viewport) (fixed geometry, clipped stage; calm dwell rotation; melting bg edges; hand cursor): 25 posters on an endless vertical
   helix inside its own clipped + masked 3D stage box. Screen-parallel cards are placed at 3D (x,y,z)
   on the coil and projected by the stage perspective; every visible card is culled/faded so its
   bounding box can never leave the stage box, and the playlist column / active panel have their own
   reserved grid columns. Only 22 poster elements ever exist in the DOM; as the ribbon turns, cards
   leaving the hidden end are recycled with the next video. Playlist filter (All + 4), active panel,
   auto-rotation (calm: one card every ~3.1 s, gentle dwell easing, slows on hover, 4 s hold after a filter switch), drag + inertia, side arrows, wheel, keyboard,
   position indicator, drag hint, light theme, RTL, reduced-motion grid. Keeps: language sync, YouTube
   nav/side-rail veil transition (tick-click.wav for rail, playNavSound for nav), red dock mark. */

/* ---------- VIDEO DATA — add a new video by adding ONE line at the TOP (newest first) ----------
   id     = YouTube video id (the part after watch?v=)
   pl     = playlist key: "p1" Creative Tutorials · "p2" AI Cinematic Films · "p3" Windows Tips & Fixes · "p4" Curious World
   en/ar  = English and Arabic titles (the active panel shows the current language big + the other small)
   thumb  = local thumbnail path inside images/ (320×180, 16:9)
   dur    = optional duration text shown on the card and in the active panel (m:ss)                        */
const VIDEOS = [
  { id: "9cymJKrffgE", pl: "p2", en: "The Last Meeting | An Emotional Short Film", ar: "اللقاء الأخير — فيلم قصير", thumb: "images/yt-v2-1.jpg", dur: "5:37" },
  { id: "bLhs79u_jAI", pl: "p4", en: "AI News in One Minute: Figma, Canva & Kling 4.5", ar: "آخر أخبار الذكاء الاصطناعي في دقيقة", thumb: "images/yt-v4-1.jpg", dur: "1:13" },
  { id: "H-ukVIyi5eQ", pl: "p1", en: "AI Inside Photoshop, Figma & Canva", ar: "الذكاء الاصطناعي جوه فوتوشوب وفيجما وكانفا", thumb: "images/yt-v1-2.jpg", dur: "1:52" },
  { id: "kSU5X8_yukA", pl: "p4", en: "The Client Who Wants the Impossible", ar: "مش حاسس فيه إحساس — العميل اللي بيطلب مستحيل", thumb: "images/yt-v4-2.jpg", dur: "0:40" },
  { id: "LV2TiBB8U1I", pl: "p1", en: "Midjourney 9 Is Now the Default — 4K & Live Preview", ar: "ميدجورني 9 بقى الافتراضي — 4K ومعاينة حية", thumb: "images/yt-v1-1.jpg", dur: "0:52" },
  { id: "7Ualjvdefdo", pl: "p1", en: "Claude for Free — Settings, Files & Connectors", ar: "كلود مجاناً — أقصى استفادة", thumb: "images/yt-v1-3.jpg", dur: "7:05" },
  { id: "2iV6hFCumcQ", pl: "p4", en: "Google Is Free? So How Does It Make Money?", ar: "جوجل ببلاش؟ طب بتكسب منين!", thumb: "images/yt-v4-3.jpg", dur: "0:57" },
  { id: "AcXEK0cw53M", pl: "p1", en: "The 2027 Color Leaked? Get Your Design Ready", ar: "لون 2027 اتسرب؟ جهّز تصميمك", thumb: "images/yt-v1-4.jpg", dur: "1:43" },
  { id: "vNWr3cHPCOs", pl: "p2", en: "Is the Graphic Designer in Danger Because of AI?", ar: "مصمم الجرافيك في خطر بسبب الـ AI؟", thumb: "images/yt-v2-3.jpg", dur: "1:24" },
  { id: "L3iFAZ8PlPw", pl: "p2", en: "What If Earth Suddenly STOPPED Spinning", ar: "ماذا لو توقفت الأرض فجأة عن الدوران؟", thumb: "images/yt-v2-4.jpg", dur: "1:11" },
  { id: "uVYNDvIJ6tk", pl: "p3", en: "DNS: What It Is & How to Change It on Windows 11", ar: "الـ DNS: إيه هو وإزاي تغيّره في ويندوز 11؟", thumb: "images/yt-v3-1.jpg", dur: "2:10" },
  { id: "EBGZ-LZUu7E", pl: "p3", en: "Cut Ping on Windows 11 in One Minute", ar: "قلل البنج في ويندوز 11 في دقيقة", thumb: "images/yt-v3-2.jpg", dur: "1:42" },
  { id: "qd0R3jcTKi0", pl: "p1", en: "5 Rules for Thumbnails People Click", ar: "5 قواعد تخلّي الثمبنيل يتضغط عليه", thumb: "images/yt-v1-6.jpg", dur: "1:26" },
  { id: "YWd-UMkkYY4", pl: "p2", en: "THE POSSESSION | Psychological Horror", ar: "التلبّس — رعب نفسي", thumb: "images/yt-v2-2.jpg", dur: "0:48" },
  { id: "OS--RgAteX8", pl: "p1", en: "Glassmorphism in 3 Steps", ar: "تصميم زجاجي Glassmorphism في 3 خطوات", thumb: "images/yt-v1-5.jpg", dur: "0:24" },
  { id: "jIUwApaoeks", pl: "p1", en: "Why Your Design Looks Flat — 3 Secrets of Depth", ar: "ليه تصميمك شكله مسطّح؟", thumb: "images/yt-v1-7.jpg", dur: "0:24" },
  { id: "GnxW5OVBlYI", pl: "p4", en: "Why Do Prices End in 99?", ar: "ليه الأسعار بتنتهي بـ ٩٩؟", thumb: "images/yt-v4-4.jpg", dur: "0:26" },
  { id: "CCZ7J6NAi7g", pl: "p1", en: "Apple-Style Glass Design in 3 Steps", ar: "تصميم زجاجي زي آبل في 3 خطوات", thumb: "images/yt-v1-9.jpg", dur: "0:24" },
  { id: "UMWGbiQlM70", pl: "p1", en: "RGB vs CMYK — Why Colors Change After Printing", ar: "RGB أم CMYK — ليه ألوانك بتتغير بعد الطباعة؟", thumb: "images/yt-v1-10.jpg", dur: "0:34" },
  { id: "nEk5nToF4XQ", pl: "p1", en: "The 60-30-10 Color Rule", ar: "قاعدة 60-30-10 في الألوان", thumb: "images/yt-v1-11.jpg", dur: "0:30" },
  { id: "mJmZZPHOP_8", pl: "p1", en: "5 Touches That Make Your Design Feel Human", ar: "5 لمسات تخلّي تصميمك بلمسة بشرية", thumb: "images/yt-v1-8.jpg", dur: "2:23" },
  { id: "7DNjobM_ctw", pl: "p2", en: "My World Is Gone… But I Am Not", ar: "عالمي راح… لكنني ما زلت هنا", thumb: "images/yt-v2-5.jpg", dur: "0:38" },
  { id: "CBLJ45_Tqvk", pl: "p2", en: "Toxic Relationships — Short Film", ar: "علاقات سامة — فيلم قصير", thumb: "images/yt-v2-6.jpg", dur: "0:24" },
  { id: "wFAUHjTTHwg", pl: "p1", en: "JPG vs PNG vs SVG — Which Format?", ar: "JPG أم PNG أم SVG؟", thumb: "images/yt-v1-12.jpg", dur: "0:54" },
  { id: "22G7hGoUPAA", pl: "p1", en: "Why Your Design Looks Amateur — 3 Font Mistakes", ar: "ليه تصميمك شكله هاوي؟ 3 أخطاء في الخطوط", thumb: "images/yt-v1-13.jpg", dur: "0:30" }
];

/* ---------- title hygiene: strip emoji/pictographs, render Arabic + Latin with correct bidi ----------
   YouTube titles mix Arabic with Latin tokens (Midjourney, 4K, AI, —). A bare string inside an LTR/RTL
   parent lets the browser reorder those tokens ("4 — ي ضارتفالا ..."). Every title now goes through
   setBidiText(): emoji/pictographs are stripped, Arabic lines get dir="rtl" + lang="ar" and every
   contiguous Latin/digit run is isolated in <bdi> so numbers/words keep their order. */
const EMOJI_RE = /[\p{Extended_Pictographic}\p{Emoji_Presentation}\p{So}\u2022\uFE0F\uFE0E\u200D\u20E3\u{1F1E6}-\u{1F1FF}]/gu;
const cleanTitle = s => String(s == null ? "" : s).replace(EMOJI_RE, "").replace(/[ \t]{2,}/g, " ").replace(/\u00A0/g, " ").trim();
VIDEOS.forEach(v => { v.en = cleanTitle(v.en); v.ar = cleanTitle(v.ar); });
const AR_CHAR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escHTML = s => String(s).replace(/[&<>"']/g, c => ESC_MAP[c]);
const bdiTextHTML = s => String(s).split(/([A-Za-z0-9][A-Za-z0-9 &+.'\-\/:]*[A-Za-z0-9]|[A-Za-z0-9])/g)
  .map((part, i) => (i % 2 ? "<bdi>" + escHTML(part) + "</bdi>" : escHTML(part))).join("");
const setBidiText = (el, text, arClass) => {
  if (!el) return "";
  const t = cleanTitle(text);
  const isAr = AR_CHAR.test(t);
  el.setAttribute("dir", isAr ? "rtl" : "ltr");
  el.setAttribute("lang", isAr ? "ar" : "en");
  if (arClass) el.classList.toggle(arClass, isAr);
  if (isAr) el.innerHTML = bdiTextHTML(t);
  else el.textContent = t;
  return t;
};

(() => {
  "use strict";
  const sec = document.getElementById("youtube");
  const app = document.getElementById("ytApp");
  const stage = document.getElementById("ytHStage");
  const ring = document.getElementById("ytRing");
  if (!sec || !app || !stage || !ring || !VIDEOS.length) return;
  const stageWrap = document.getElementById("ytStageWrap") || stage.parentElement;

  const root = document.documentElement;
  const rtl = () => root.lang === "ar" || root.dir === "rtl";
  const lang = () => (rtl() ? "ar" : "en");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mod = (v, n) => ((v % n) + n) % n;
  const TAU = Math.PI * 2;
  const DPHI = 40 * Math.PI / 180;      /* 40° per card step along the ribbon */
  const DPHI_SMALL = 54 * Math.PI / 180;/* 2–3 videos: wider step so they don't stack */
  const POOL = 22;                       /* only 22 poster elements ever exist in the DOM */
  const PERSP = 1600;                    /* must match perspective in youtube.css */
  const AUTO_TURNS = 0.037;              /* auto-rotation: 0.037 turns/sec (≈0.232 rad/s) → 1 card every ~3.1 s */
  const HOVER_SLOW = 0.18;               /* hovering a card slows the drift right down (near-stop, ~17 s/card) */
  const DWELL_EASE = 0.25;               /* gentle dwell: 0.75× speed at a centred card, 1.25× between cards (mean period ≈ 3.1 s) */
  const SETTLE_HOLD = 4000;              /* ms the ribbon holds the first card after a playlist switch */
  const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
  let reduce = mqReduce.matches;

  const PL = {
    all: { en: "All videos", ar: "كل الفيديوهات", color: "#c9a8ff", rgb: "201,168,255", url: "https://www.youtube.com/@tiamostudio" },
    p1: { en: "Creative Tutorials", ar: "دروس إبداعية", color: "#ff2b3d", rgb: "255,43,61", url: "https://www.youtube.com/playlist?list=PLerUL8gcV9pU" },
    p2: { en: "AI Cinematic Films", ar: "أفلام سينمائية", color: "#8b35ff", rgb: "139,53,255", url: "https://www.youtube.com/playlist?list=PLD6K7NvxSqNw" },
    p3: { en: "Windows Tips & Fixes", ar: "نصائح ويندوز", color: "#16d8ff", rgb: "22,216,255", url: "https://www.youtube.com/playlist?list=PLfblXK3o-bwA" },
    p4: { en: "Curious World", ar: "عالم الفضول", color: "#7CFF5B", rgb: "124,255,91", url: "https://www.youtube.com/playlist?list=PLCk3DczNmgWo" }
  };

  const chips = [...app.querySelectorAll(".yt-chip")];
  chips.forEach(ch => {
    const cn = ch.querySelector(".yt-cn"), p = PL[ch.dataset.f];
    if (cn && p) {
      const en = cn.getAttribute("data-en"), ar = cn.getAttribute("data-ar");
      if (en) p.en = en;
      if (ar) p.ar = ar;
    }
  });

  const ctName = app.querySelector(".yt-ct-name");
  const ctNum = app.querySelector(".yt-ct-num");
  const actLink = document.getElementById("ytActLink");
  const actT1 = document.getElementById("ytActT1");
  const actT2 = document.getElementById("ytActT2");
  const actPl = document.getElementById("ytActPl");
  const actDur = document.getElementById("ytActDur");
  const actPlay = document.getElementById("ytActPlay");
  const actPlLink = document.getElementById("ytActPlLink");
  const pdescs = [...app.querySelectorAll(".yt-pdesc")];
  const posCur = document.getElementById("ytPosCur");
  const posTot = document.getElementById("ytPosTot");
  const btnPrev = document.getElementById("ytPrev");
  const btnNext = document.getElementById("ytNext");
  const pad2 = n => (n < 10 ? "0" : "") + n;

  /* counts are derived from VIDEOS, so adding a line updates the index numbers automatically */
  const counts = { all: VIDEOS.length, p1: 0, p2: 0, p3: 0, p4: 0 };
  VIDEOS.forEach(v => { counts[v.pl] = (counts[v.pl] || 0) + 1; });
  chips.forEach(ch => {
    const cc = ch.querySelector(".yt-cc");
    if (cc && counts[ch.dataset.f] != null) cc.textContent = String(counts[ch.dataset.f]);
  });

  /* ---------- geometry: everything is measured from the real stage box ---------- */
  let geom = { W: 0, H: 0, cw: 200, R: 226, hc: 112.5, pitch: 90 };
  const measure = () => {
    const W = stage.clientWidth || 0;
    const H = stage.clientHeight || 0;
    if (!W || !H) return false;
    const cw = clamp(W * 0.36, 118, 200);
    const R = Math.min(238, W * 0.32);
    const hc = cw * 9 / 16;
    const pitch = clamp((H * 0.5 - 18 - 0.45 * hc) / 2.25, hc * 0.75, hc * 1.25);
    geom = { W: W, H: H, cw: cw, R: R, hc: hc, pitch: pitch };
    ring.style.setProperty("--hcw", cw.toFixed(1) + "px");
    return true;
  };

  /* fixed pool of 22 poster elements (the visible ribbon recycles them through the list) */
  const pool = [];
  for (let j = 0; j < POOL; j++) {
    const el = document.createElement("a");
    el.className = "yt-hcard";
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.tabIndex = -1;
    el.draggable = false;
    el.setAttribute("draggable", "false");
    el.addEventListener("dragstart", e => e.preventDefault());
    el.style.visibility = "hidden";
    el.innerHTML = '<img alt="" width="320" height="180" loading="lazy" decoding="async" draggable="false"><span class="yt-hplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="yt-hdur" aria-hidden="true"></span><span class="yt-hcap" aria-hidden="true"></span>';
    ring.appendChild(el);
    pool.push({
      el: el, j: j,
      img: el.querySelector("img"),
      durEl: el.querySelector(".yt-hdur"),
      capEl: el.querySelector(".yt-hcap"),
      p: 0, vidI: -1, vid: null, hidden: true,
      act: 0, tact: 0, lift: 0, tlift: 0
    });
  }
  const slots = pool;

  let filter = "all";
  let layout = { list: VIDEOS, n: VIDEOS.length, m: Math.min(POOL, VIDEOS.length), dphi: DPHI };
  let activeSlot = null, hoverSlot = null;
  let running = false, rafId = 0, lastT = 0, inView = true;
  let vel = 0, tween = null, swap = null, swapFade = 1, pendingList = null;
  let lastInteract = 0, holdUntil = 0;
  let dragging = false, dragId = null, sx = 0, sy = 0, lx = 0, dragMoved = false, dragLastT = 0, supUntil = 0;
  let downX = 0, downY = 0, downT = 0, lastPX = 0, lastPY = 0, clickOk = true;
  /* helix5: a click synthesised by a pointer gesture that started on the stage is never allowed to reach
     anything outside it. Firefox (the owner's browser) dispatches the post-drag click to the element under
     the pointer at release (ignoring pointer capture) — releasing a helix drag over the fixed #scrollOrbit
     flight button started the page-flight scene. This window-capture gate (runs before page-flight's
     document-capture listener) swallows any such click. */
  let blockClickUntil = 0, ytDragClear = 0;

  /* helix6 — GLOBAL DRAG GUARD (independent of the stage handlers above).
     Any pointer gesture that starts inside #youtube and travels more than 8px is a DRAG, never a click:
     when it is released (pointerup / pointercancel / mouseup) the guard is armed for 500ms and every
     click / auxclick / dblclick that arrives ANYWHERE on the page is swallowed at window-capture level —
     before page-flight's document-capture listener, before the #scrollOrbit handler, before nav-dock
     items, the logo, chips, arrows, links, anything. Programmatic clicks (element.click(), detail 0) are
     swallowed too while the guard is armed, and the default action of the release (mouseup/pointerup) is
     cancelled where the browser allows it. State is exposed on window for other scripts:
       window.__ytDrag          true from pointerdown inside #youtube until 450ms after release
       window.__ytGuardUntil    performance.now() timestamp the click guard runs to
       window.__ytGuard()       true while the guard is armed
       window.__ytLastDownInYt  performance.now() of the last pointerdown that started inside #youtube
     Clean clicks keep working: a press that moves <= 8px and lasts <= 300ms never arms the guard. */
  const GUARD_MS = 500, GUARD_PX = 8, LONG_PRESS = 300;
  let guardUntil = 0;
  let gDown = false, gDrag = false, gId = null, gX = 0, gY = 0, gDownT = 0, gDownInYt = false, gGuardClear = 0;
  window.__ytGuardUntil = 0;
  window.__ytLastDownInYt = 0;
  window.__ytGuard = () => performance.now() <= guardUntil;
  const inYt = t => !!(t && ((t.closest && t.closest("#youtube")) || t === sec || (sec.contains && sec.contains(t))));
  const armGuard = ms => {
    const until = performance.now() + (ms == null ? GUARD_MS : ms);
    if (until > guardUntil) guardUntil = until;
    window.__ytGuardUntil = guardUntil;
    window.__ytDrag = true;
    if (document.body) document.body.classList.add("yt-dragging");
    if (gGuardClear) clearTimeout(gGuardClear);
    gGuardClear = setTimeout(() => {
      if (performance.now() >= guardUntil) { window.__ytDrag = false; if (document.body) document.body.classList.remove("yt-dragging"); }
    }, GUARD_MS + 30);
  };
  addEventListener("pointerdown", e => {
    gDown = true; gDrag = false;
    gId = e.pointerId == null ? null : e.pointerId;
    gX = e.clientX || 0; gY = e.clientY || 0; gDownT = performance.now();
    gDownInYt = inYt(e.target);
    if (gDownInYt) window.__ytLastDownInYt = gDownT;
  }, true);
  addEventListener("pointermove", e => {
    if (!gDown) return;
    if (gId != null && e.pointerId != null && e.pointerId !== gId) return;
    if (Math.hypot((e.clientX || 0) - gX, (e.clientY || 0) - gY) > GUARD_PX) {
      gDrag = true;
      armGuard(GUARD_MS);
    }
  }, { passive: true, capture: true });
  const guardRelease = e => {
    if (!gDown) return;
    gDown = false;
    const now = performance.now();
    const wasDrag = gDrag || (gDownInYt && now - gDownT > LONG_PRESS);
    gDrag = false; gId = null;
    if (wasDrag) {
      armGuard(GUARD_MS);
      if (e && e.cancelable && e.type === "pointerup") { try { e.preventDefault(); } catch (_) {} }
    }
    gDownInYt = false;
  };
  addEventListener("pointerup", guardRelease, true);
  addEventListener("pointerup", e => { if (performance.now() <= guardUntil && e.cancelable) { try { e.preventDefault(); } catch (_) {} } }, true);
  addEventListener("pointercancel", e => { if (gDown) { gDown = false; if (gDrag || gDownInYt) armGuard(GUARD_MS); gDrag = false; gId = null; gDownInYt = false; } }, true);
  addEventListener("mouseup", e => {
    if (performance.now() <= guardUntil) { if (e.cancelable) { try { e.preventDefault(); } catch (_) {} } }
  }, true);
  const swallow = e => {
    if (performance.now() > guardUntil && performance.now() > blockClickUntil) return;
    if (e.preventDefault) e.preventDefault();
    if (e.stopPropagation) e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
  };
  addEventListener("click", swallow, true);
  addEventListener("auxclick", swallow, true);
  addEventListener("dblclick", swallow, true);
  addEventListener("contextmenu", e => { if (performance.now() <= guardUntil) swallow(e); }, true);

  /* soft whoosh for playlist chips (Web Audio, no file, created on first click) */
  let actx = null, noiseBuf = null;
  const whoosh = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === "suspended") { const p = actx.resume(); if (p && p.catch) p.catch(() => {}); }
      if (!noiseBuf) {
        const len = Math.max(1, Math.floor(actx.sampleRate * 0.55));
        noiseBuf = actx.createBuffer(1, len, actx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const t0 = actx.currentTime;
      const src = actx.createBufferSource(); src.buffer = noiseBuf;
      const bp = actx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(320, t0);
      bp.frequency.exponentialRampToValueAtTime(1400, t0 + 0.28);
      const g = actx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.10, t0 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.48);
      src.connect(bp); bp.connect(g); g.connect(actx.destination);
      src.start(t0); src.stop(t0 + 0.5);
    } catch (_) {}
  };

  /* small preload cache: the next thumbs beyond the visible window */
  let mediaOn = false;                     /* false until: intro gate passed AND section near the viewport (no poster requests at boot) */
  const preloaded = new Map();
  const preloadOne = v => {
    if (!mediaOn) return;
    if (!v || !v.thumb || preloaded.has(v.thumb)) return;
    if (preloaded.size > 40) preloaded.clear();
    const im = new Image();
    im.decoding = "async";
    im.src = v.thumb;
    preloaded.set(v.thumb, im);
  };
  const preloadAround = (list, idx, forward, back) => {
    const n = list.length;
    if (!n) return;
    for (let k = 1; k <= (forward || 8); k++) preloadOne(list[mod(idx + k, n)]);
    for (let k = 1; k <= (back || 3); k++) preloadOne(list[mod(idx - k, n)]);
  };
  const listFor = f => (f === "all" ? VIDEOS : VIDEOS.filter(v => v.pl === f));

  /* fill one slot with a video (src / href / title / colour / duration) */
  const assignSlot = (s, di) => {
    const n = layout.n;
    if (!n) return;
    di = mod(di, n);
    const v = layout.list[di];
    if (!v) return;
    const same = s.vidI === di && s.vid === v;
    s.vidI = di; s.vid = v;
    if (same) return;
    const href = "https://www.youtube.com/watch?v=" + v.id;
    if (s.el.getAttribute("href") !== href) s.el.setAttribute("href", href);
    if (s.img.getAttribute("src") !== v.thumb) {
      if (mediaOn) {
        s.img.setAttribute("src", v.thumb);
        preloadOne(v);
      }
    }
    s.el.classList.remove("yt-p1", "yt-p2", "yt-p3", "yt-p4");
    s.el.classList.add("yt-" + v.pl);
    const l = lang();
    const tMain = setBidiText(s.capEl, l === "ar" ? v.ar : v.en);
    if (s.durEl) s.durEl.textContent = v.dur || "";
    s.el.setAttribute("aria-label", tMain + (v.dur ? " — " + v.dur : ""));
    s.img.alt = tMain;
  };

  const updateActivePanel = (v, vidI) => {
    if (!v) return;
    const l = lang();
    setBidiText(actT1, l === "ar" ? v.ar : v.en, "yt-act-t1-ar");
    setBidiText(actT2, l === "ar" ? v.en : v.ar, "yt-act-t2-ar");
    if (actPl) actPl.textContent = PL[v.pl][l];
    if (actDur) actDur.textContent = v.dur || "";
    const href = "https://www.youtube.com/watch?v=" + v.id;
    if (actLink) actLink.href = href;
    if (actPlay) actPlay.href = href;
    if (actPlLink) actPlLink.href = PL[v.pl].url;
    app.style.setProperty("--ac", PL[v.pl].color);
    app.style.setProperty("--ac-rgb", PL[v.pl].rgb);
    pdescs.forEach(p => { p.hidden = p.dataset.f !== v.pl; });
    if (posCur) posCur.textContent = pad2(mod(vidI, layout.n) + 1);
    if (posTot) posTot.textContent = pad2(layout.n);
    if (mediaOn) preloadAround(layout.list, mod(vidI, layout.n), 8, 3);
  };

  const setActive = (s) => {
    if (!s || s === activeSlot) return;
    if (activeSlot) activeSlot.el.classList.remove("is-active");
    activeSlot = s;
    s.el.classList.add("is-active");
    for (let i = 0; i < slots.length; i++) slots[i].tact = slots[i] === s ? 1 : 0;
    if (s.vid) updateActivePanel(s.vid, s.vidI);
  };

  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const opacityDepth = c => {
    const t = clamp((c - 0.02) / 0.40, 0, 1);
    return t * t * (3 - 2 * t);
  };

  const hideSlot = s => {
    if (hoverSlot === s) { hoverSlot = null; s.tlift = 0; s.el.classList.remove("is-hover"); }
    if (s.hidden) return;
    s.hidden = true;
    s.el.style.visibility = "hidden";
    s.el.style.opacity = "0";
    s.el.style.pointerEvents = "none";
    s.el.tabIndex = -1;
  };

  /* wrap the ribbon when a card leaves the hidden end (±m/2); invisible swap */
  const advance = (dp) => {
    const m = layout.m;
    if (!m || !dp || layout.arc) return;
    const half = m / 2;
    for (let j = 0; j < m; j++) {
      const s = slots[j];
      s.p += dp;
      if (s.p >= half) {
        s.p -= m;
        assignSlot(s, s.vidI + m);
      } else if (s.p < -half) {
        s.p += m;
        assignSlot(s, s.vidI - m);
      }
    }
  };

  /* paint the ribbon: screen-parallel billboards at 3D (x,y,z); culled/faded inside the stage box */
  const renderScene = () => {
    if (reduce) return;
    const W = geom.W, H = geom.H, cw = geom.cw, hc = geom.hc, R = geom.R, pitch = geom.pitch;
    if (!W || !H) return;
    const m = layout.m, dphi = layout.dphi;
    const halfM = m / 2;
    const halfW = W / 2, halfH = H / 2;
    let best = null, bestKey = 1e18;
    for (let j = 0; j < POOL; j++) {
      const s = slots[j];
      if (j >= m) { hideSlot(s); continue; }
      const p = s.p;
      const ang = -p * dphi;
      const c = Math.cos(ang), sn = Math.sin(ang);
      const x = R * sn, y = -p * pitch, z = R * c;
      const f = PERSP / (PERSP - z);
      const cx = x * f, cy = y * f;
      const front = (c + 1) / 2;
      const sBase = 0.62 + 0.30 * front;
      const sc = sBase * (1 + 0.035 * s.act + 0.045 * s.lift);
      const sMax = sBase * 1.08;
      const hw = cw * sMax * 0.5 * f;
      const hh = hc * sMax * 0.5 * f;
      let op = opacityDepth(c);
      if (!layout.arc) op *= clamp((halfM - Math.abs(p) - 0.04) / 0.38, 0, 1);
      const fit = Math.min(halfW - 6 - Math.abs(cx) - hw, halfH - 6 - Math.abs(cy) - hh);
      op *= clamp(fit / 36, 0, 1);
      op *= swapFade;
      if (op < 0.012) {
        hideSlot(s);
      } else {
        s.hidden = false;
        const el = s.el;
        el.style.visibility = "visible";
        el.style.opacity = op.toFixed(3);
        el.style.pointerEvents = op > 0.07 ? "auto" : "none";
        el.tabIndex = op > 0.12 ? 0 : -1;
        el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px," + z.toFixed(1) + "px) scale(" + sc.toFixed(3) + ")";
      }
      const key = Math.abs(p) * 10 + (p > 0 ? 1 : 0);
      if (key < bestKey) { bestKey = key; best = s; }
    }
    if (!layout.arc && best && best !== activeSlot) setActive(best);
  };

  /* reduced-motion static grid: list order, no transforms, no rotation */
  const applyReduceList = () => {
    if (activeSlot) activeSlot.el.classList.remove("is-active");
    activeSlot = null;
    for (let j = 0; j < POOL; j++) {
      const s = slots[j];
      s.p = 0; s.act = 0; s.tact = 0; s.lift = 0; s.tlift = 0;
      s.el.classList.remove("is-hover");
      s.el.style.cssText = "";
      s.el.tabIndex = j < layout.m ? 0 : -1;
      if (j < layout.m) {
        s.hidden = false;
        s.el.classList.remove("is-off");
        assignSlot(s, j);
      } else {
        s.hidden = true;
        s.el.classList.add("is-off");
      }
    }
    if (layout.m) setActive(slots[0]);
  };

  const applyList = (list, opts) => {
    opts = opts || {};
    const n = list.length;
    const m = Math.min(POOL, n);
    const arc = n <= 2;                         /* a 2-video playlist: show both posters as a fixed fan */
    layout = { list: list, n: n, m: m, dphi: arc ? DPHI_SMALL : DPHI, arc: arc };
    tween = null; vel = 0;
    if (!opts.keepFade) swapFade = 1;
    if (reduce) { applyReduceList(); return; }
    if (activeSlot) { activeSlot.el.classList.remove("is-active"); }
    activeSlot = null;
    const spacing = n === 2 ? 1.5 : (n === 3 ? 1.1 : 1.0);
    for (let j = 0; j < POOL; j++) {
      const s = slots[j];
      s.el.classList.remove("is-active", "is-hover");
      if (j < layout.m) {
        if (arc) {
          const center = n === 2 ? 0 : Math.floor(m / 2);
          s.p = (j - (m - 1) / 2) * spacing;
          assignSlot(s, mod(j - center, n));
        } else {
          s.p = j - Math.floor(m / 2);
          assignSlot(s, mod(-Math.round(s.p), n));
        }
        s.act = 0; s.tact = 0; s.lift = 0; s.tlift = 0;
        s.hidden = false;
        s.el.classList.remove("is-off");
      } else {
        s.el.classList.add("is-off");
        hideSlot(s);
      }
    }
    if (layout.m) {
      const center = arc ? (n === 2 ? 0 : Math.floor(m / 2)) : Math.floor(m / 2);
      setActive(slots[center]);
    }
    renderScene();
  };

  const frame = now => {
    rafId = 0;
    if (!running) return;
    const dt = clamp((now - (lastT || now)) / 1000, 0.001, 0.05);
    lastT = now;

    const kA = 1 - Math.exp(-dt * 9);
    for (let i = 0; i < POOL; i++) {
      const s = slots[i];
      s.lift += (s.tlift - s.lift) * kA;
      s.act += (s.tact - s.act) * kA;
    }

    if (swap) {
      const k = clamp((now - swap.t0) / swap.dur, 0, 1);
      if (swap.phase === "out") {
        swapFade = 1 - k;
        if (k >= 1) {
          applyList(pendingList || listFor(filter), { keepFade: true });
          swap = { phase: "in", t0: now, dur: 300 };
          swapFade = 0;
        }
      } else {
        swapFade = k;
        if (k >= 1) { swap = null; swapFade = 1; lastInteract = now; holdUntil = now + SETTLE_HOLD; }
      }
      renderScene();
      rafId = requestAnimationFrame(frame);
      return;
    }

    let dp = 0;
    if (tween) {
      const k = clamp((now - tween.t0) / tween.dur, 0, 1);
      const applied = easeInOut(k) * tween.delta;
      dp = applied - tween.applied;
      tween.applied = applied;
      if (k >= 1) tween = null;
    } else if (!dragging) {
      if (Math.abs(vel) > 0.003) {
        dp += vel * dt;
        vel *= Math.exp(-dt * 3.0);
      } else vel = 0;
      if (inView && !layout.arc && now > holdUntil && now - lastInteract > 1500) {
        const tps = AUTO_TURNS * (TAU / layout.dphi);   /* card steps per second */
        const dwell = layout.arc ? 1 : 1 - DWELL_EASE * Math.cos(TAU * mod(slots[0].p, 1)); /* slow at card centre */
        dp += tps * dwell * (hoverSlot ? HOVER_SLOW : 1) * dt;
      }
    }
    if (dp) advance(dp);
    renderScene();
    rafId = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (running && !rafId && !reduce) {
      if (!lastT) lastT = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  };
  const setRunning = () => {
    const want = inView && !reduce && !document.hidden;
    if (want === running) return;
    running = want;
    if (running) { lastT = performance.now(); kick(); }
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  };

  const stepVideo = dir => {
    if (reduce || swap) return;
    lastInteract = performance.now();
    holdUntil = 0;
    if (layout.arc) {
      const n = layout.n;
      if (!n || !activeSlot) return;
      const want = mod(activeSlot.vidI + (dir > 0 ? 1 : -1), n);
      for (let j = 0; j < layout.m; j++) {
        if (slots[j].vidI === want) { setActive(slots[j]); break; }
      }
      return;
    }
    tween = null;
    tween = { t0: performance.now(), dur: 420, delta: dir > 0 ? 1 : -1, applied: 0 };
    vel = 0;
    kick();
  };

  /* pointer drag anywhere over the stage + inertia (touch keeps vertical page scroll).
     Hardened against the "strange" drag behaviour: no native link/image drag, no text selection, no
     click after a drag (or after a cancelled vertical drag), pointer capture on the stage, page-level
     handlers shielded, and hover/cursor state cleaned up on drag end. */
  const stepPx = () => clamp(geom.cw * 0.66, 78, 150);
  const insideStage = (x, y) => {
    const r = stage.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };
  const clearHoverState = () => {
    for (let i = 0; i < POOL; i++) {
      const s = slots[i];
      if (s.el.classList.contains("is-hover")) s.el.classList.remove("is-hover");
      s.tlift = 0;
    }
    hoverSlot = null;
  };
  const dragStart = e => {
    if (reduce) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest("button")) return;
    tween = null;
    dragging = true; dragId = e.pointerId;
    downX = sx = lx = lastPX = e.clientX; downY = sy = lastPY = e.clientY;
    downT = performance.now();
    dragMoved = false; clickOk = false; vel = 0; dragLastT = downT;
    lastInteract = downT; holdUntil = 0;
    ytDragClear && clearTimeout(ytDragClear);
    window.__ytDrag = true;                       /* exposed flag: pointer is down on the helix stage */
    if (document.body) document.body.classList.add("yt-dragging");
    if (e.stopPropagation) e.stopPropagation();   /* keep page-level drag/scroll handlers out of the stage */
  };
  const dragMove = e => {
    if (!dragging || e.pointerId !== dragId) return;
    lastPX = e.clientX; lastPY = e.clientY;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!dragMoved) {
      if (Math.hypot(dx, dy) < 5) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.2) { dragEnd(true); return; }   /* vertical gesture: page scroll, not a card click */
      dragMoved = true;
      blockClickUntil = performance.now() + 420;
      clearHoverState();
      stage.classList.add("is-drag");
      stageWrap.classList.add("is-dragged");
      root.classList.add("yt-drag");
      try { stage.setPointerCapture(e.pointerId); } catch (_) { try { stageWrap.setPointerCapture(e.pointerId); } catch (_) {} }
      lastInteract = performance.now();
      advance(-dx / stepPx());
      lx = e.clientX; dragLastT = performance.now();
    } else {
      const now = performance.now();
      const dtm = Math.max(1, now - dragLastT);
      const dxs = e.clientX - lx;
      const dpMove = -dxs / stepPx();
      advance(dpMove);
      vel = clamp(dpMove / (dtm / 1000), -6, 6);
      lx = e.clientX; dragLastT = now; lastInteract = now;
    }
    if (e.cancelable) e.preventDefault();
    if (e.stopPropagation) e.stopPropagation();
  };
  const dragEnd = cancelled => {
    if (!dragging) return;
    const now = performance.now();
    dragging = false;
    dragId = null;
    stage.classList.remove("is-drag");
    root.classList.remove("yt-drag");
    clearHoverState();
    /* native hand cursor: only keep the custom cursor hidden while the pointer is still over the stage */
    if (!reduce && !cancelled && insideStage(lastPX, lastPY)) root.classList.add("yt-hand");
    else root.classList.remove("yt-hand");
    const dist = Math.hypot((lastPX || downX) - downX, (lastPY || downY) - downY);
    clickOk = !cancelled && !dragMoved && dist < 5 && (now - downT) <= 300;
    if (!clickOk) blockClickUntil = now + 420;    /* swallow the post-drag click wherever Firefox sends it */
    if (document.body) document.body.classList.remove("yt-dragging");
    if (!clickOk) armGuard(GUARD_MS);             /* helix6: global 500ms click guard + keep yt-dragging for other handlers */
    ytDragClear = setTimeout(() => { if (!window.__ytGuard || !window.__ytGuard()) window.__ytDrag = false; }, 450);
    if (dragMoved) supUntil = now + 380;
    if (cancelled || now - dragLastT > 130) vel = 0;
    if (layout.arc && dragMoved && Math.abs(lx - sx) > 34) stepVideo(lx < sx ? 1 : -1);
    lastInteract = now;
  };
  stageWrap.addEventListener("pointerdown", dragStart, true);
  addEventListener("pointermove", dragMove, { passive: false, capture: true });
  addEventListener("pointerup", e => { if (dragging && (dragId == null || e.pointerId === dragId)) dragEnd(false); }, true);
  addEventListener("pointercancel", e => { if (dragging && (dragId == null || e.pointerId === dragId)) dragEnd(true); }, true);
  addEventListener("blur", () => dragEnd(true));
  stage.addEventListener("lostpointercapture", () => { if (dragging) dragEnd(true); });
  stageWrap.addEventListener("click", e => {
    if (e.detail === 0) return;                       /* keyboard activation (Enter on a focused card) is always allowed */
    const card = e.target && e.target.closest && e.target.closest(".yt-hcard");
    if (!card) return;
    if (dragMoved || !clickOk || performance.now() < supUntil) {
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
  }, true);
  /* helix6: the old per-stage click gate is folded into the global guard above (window capture, runs before
     page-flight's document listener). Kept only to block the post-drag click on the cards themselves. */
  addEventListener("click", e => {
    if (performance.now() > blockClickUntil) return;
    if (e.preventDefault) e.preventDefault();
    if (e.stopPropagation) e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
  }, true);
  const killDrag = e => { e.preventDefault(); e.stopPropagation(); };
  stageWrap.addEventListener("dragstart", killDrag, true);
  stageWrap.addEventListener("selectstart", e => e.preventDefault());
  /* show the native grab hand over the helix: hide the site's custom dot/ring there (see youtube.css) */
  stage.addEventListener("pointerenter", e => { if (!reduce && e.pointerType !== "touch") root.classList.add("yt-hand"); });
  stage.addEventListener("pointerleave", () => { if (!dragging) root.classList.remove("yt-hand"); });

  /* horizontal wheel / trackpad nudge; vertical wheel is left to scroll the page */
  stageWrap.addEventListener("wheel", e => {
    if (e.stopPropagation) e.stopPropagation();    /* a wheel on the stage never reaches page-level flight/scroll hooks */
    if (reduce) return;
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;                               /* vertical wheel: default page scroll continues untouched */
    e.preventDefault();
    tween = null;
    const k = e.deltaMode === 1 ? 32 : 1;
    const d = clamp(dx * k, -160, 160);
    advance(-d * 0.004);
    vel = clamp(-d * 0.00005, -3, 3);
    lastInteract = performance.now(); holdUntil = 0;
    kick();
  }, { passive: false, capture: true });

  /* keyboard prev/next on the focused stage */
  stage.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (reduce || swap) return;
    e.preventDefault();
    stepVideo(e.key === "ArrowRight" ? 1 : -1);
  });

  if (btnPrev) btnPrev.addEventListener("click", () => { stepVideo(-1); });
  if (btnNext) btnNext.addEventListener("click", () => { stepVideo(1); });

  /* hover lift + hover title; in reduced mode hover/focus updates the panel */
  slots.forEach(s => {
    s.el.addEventListener("pointerenter", () => {
      if (reduce) { if (s.vid && !s.el.classList.contains("is-off")) setActive(s); return; }
      if (s.hidden || dragging) return;
      hoverSlot = s;
      s.el.classList.add("is-hover");
      s.tlift = 1;
    });
    s.el.addEventListener("pointerleave", () => {
      if (hoverSlot === s) hoverSlot = null;
      s.el.classList.remove("is-hover");
      s.tlift = 0;
    });
    s.el.addEventListener("focus", () => {
      if (reduce && s.vid) setActive(s);
    });
  });

  /* filter chips: fade the coil, reset the ribbon with the new list, fade back in */
  const setFilter = (f, opts) => {
    if (!PL[f] || (f === filter)) return;
    filter = f;
    app.dataset.filter = f;
    const list = listFor(f);
    chips.forEach(ch => {
      const on = ch.dataset.f === f;
      ch.classList.toggle("is-active", on);
      ch.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (ctName) ctName.textContent = PL[f][lang()];
    if (ctNum) ctNum.textContent = String(list.length);
    preloadAround(list, 0, 10, 2);
    if (opts && opts.sound) whoosh();
    lastInteract = performance.now(); vel = 0; tween = null; holdUntil = 0;
    if (reduce) { applyList(list); return; }
    if (swap) { swap = null; }
    pendingList = list;
    swap = { phase: "out", t0: performance.now(), dur: 150 };
    swapFade = 1;
    lastInteract = performance.now();
    kick();
  };
  chips.forEach(ch => {
    ch.addEventListener("click", () => setFilter(ch.dataset.f, { sound: true }));
    ch.addEventListener("pointerenter", () => {
      const list = listFor(ch.dataset.f);
      if (list && list.length) preloadAround(list, 0, 8, 0);
    });
  });

  /* labels + active panel follow the page language */
  const LAB = {
    en: { index: "YouTube playlists", stage: "YouTube video ribbon — drag to rotate, arrow keys to move, Enter to open", prev: "Previous video", next: "Next video" },
    ar: { index: "قوائم تشغيل يوتيوب", stage: "شريط فيديوهات يوتيوب — اسحب للدوران، الأسهم للتنقل، Enter للفتح", prev: "الفيديو السابق", next: "الفيديو التالي" }
  };
  const syncLang = () => {
    const l = lang();
    const idxEl = app.querySelector(".yt-index");
    if (idxEl) idxEl.setAttribute("aria-label", LAB[l].index);
    stage.setAttribute("aria-label", LAB[l].stage);
    if (btnPrev) btnPrev.setAttribute("aria-label", LAB[l].prev);
    if (btnNext) btnNext.setAttribute("aria-label", LAB[l].next);
    chips.forEach(ch => {
      const cn = ch.querySelector(".yt-cn");
      if (cn) { const v = cn.getAttribute(l === "ar" ? "data-ar" : "data-en"); if (v) cn.textContent = v; }
    });
    app.querySelectorAll("[data-en][data-ar]").forEach(el => {
      if (el.classList.contains("yt-cn") || el === actT1 || el === actT2) return;
      const v = el.getAttribute(l === "ar" ? "data-ar" : "data-en");
      if (v != null) el.textContent = v;
    });
    if (ctName) ctName.textContent = PL[filter][l];
    for (let i = 0; i < POOL; i++) {
      const s = slots[i];
      if (!s.vid) continue;
      const tMain = setBidiText(s.capEl, l === "ar" ? s.vid.ar : s.vid.en);
      s.el.setAttribute("aria-label", tMain + (s.vid.dur ? " — " + s.vid.dur : ""));
      s.img.alt = tMain;
    }
    if (activeSlot && activeSlot.vid) updateActivePanel(activeSlot.vid, activeSlot.vidI);
  };
  syncLang();
  new MutationObserver(() => { syncLang(); }).observe(root, { attributes: true, attributeFilter: ["lang", "dir"] });

  /* background parallax (transform only, cheap) */
  let pRaf = 0;
  const parallax = () => {
    pRaf = 0;
    if (reduce) return;
    const r = sec.getBoundingClientRect();
    if (r.bottom < -160 || r.top > innerHeight + 160) return;
    const p = (r.top + r.height / 2 - innerHeight / 2) / Math.max(1, innerHeight);
    sec.style.setProperty("--yt-py", (clamp(p, -1.2, 1.2) * -24).toFixed(1) + "px");
  };
  addEventListener("scroll", () => { if (!pRaf) pRaf = requestAnimationFrame(parallax); }, { passive: true });
  parallax();

  /* posters + background image load only after the intro gate has been passed AND the section is near the
     viewport (same 240px margin as the animation gate). Before this, zero poster requests are made. */
  const gateUp = () => !!(document.body && document.body.classList.contains("gate-locked"));
  const warmMedia = () => {
    if (mediaOn || gateUp()) return;
    mediaOn = true;
    sec.classList.add("yt-warm");
    for (let j = 0; j < POOL; j++) {
      const s = slots[j];
      if (s.vid && s.vid.thumb && s.img.getAttribute("src") !== s.vid.thumb) s.img.setAttribute("src", s.vid.thumb);
    }
    if (layout.m) preloadAround(layout.list, mod(activeSlot ? activeSlot.vidI : 0, layout.n), 8, 3);
  };
  const nearSection = () => {
    const r = sec.getBoundingClientRect();
    return r.top < innerHeight + 260 && r.bottom > -260;
  };
  const maybeWarm = () => { if (!mediaOn && !gateUp() && nearSection()) warmMedia(); };
  if (document.body) {
    if ("MutationObserver" in window) {
      new MutationObserver(() => { if (!gateUp()) maybeWarm(); })
        .observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
    maybeWarm();
  }

  /* entrance + in-view gate */
  if ("IntersectionObserver" in window) {
    const ioIn = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      ioIn.disconnect();
      sec.classList.add("yt-in");
      setTimeout(() => sec.classList.add("yt-settled"), 1900);
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    ioIn.observe(sec);
    const io = new IntersectionObserver(es => {
      inView = es.some(e => e.isIntersecting);
      if (inView) warmMedia();
      setRunning();
    }, { rootMargin: "240px 0px" });
    io.observe(sec);
  } else {
    sec.classList.add("yt-in", "yt-settled");
    inView = true;
    warmMedia();
  }
  document.addEventListener("visibilitychange", setRunning);

  const applyReduce = () => {
    reduce = mqReduce.matches;
    root.classList.remove("yt-hand", "yt-drag");
    app.classList.toggle("yt-reduce", reduce);
    swap = null; swapFade = 1;
    if (reduce) {
      applyList(listFor(filter));
      setRunning();
    } else {
      for (let i = 0; i < POOL; i++) {
        slots[i].el.classList.remove("is-off");
        slots[i].el.style.cssText = "";
        slots[i].hidden = true;
      }
      applyList(listFor(filter));
      setRunning();
      kick();
    }
  };
  if (mqReduce.addEventListener) mqReduce.addEventListener("change", applyReduce);
  else if (mqReduce.addListener) mqReduce.addListener(applyReduce);

  let rz = 0;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      if (!measure()) return;
      if (reduce) return;
      renderScene();
      kick();
    }, 70);
  });

  /* init */
  app.classList.toggle("yt-reduce", reduce);
  maybeWarm();
  measure();
  if (ctName) ctName.textContent = PL.all[lang()];
  if (ctNum) ctNum.textContent = String(VIDEOS.length);
  applyList(listFor("all"));
  syncLang();
  setRunning();
  if (!reduce) {
    /* stage size is already fixed by CSS, but re-measure once fonts/layout settle */
    addEventListener("load", () => { if (measure()) { renderScene(); kick(); } }, { once: true });
    setTimeout(() => { if (measure()) { renderScene(); kick(); } }, 350);
  }

  /* 11 · nav / dock / side-rail click on YouTube: the same tinted blur wipe the other sections get,
     with the YouTube tint (red → violet) layered in the exact same veil recipe (see script.min.js). */
  const VEIL = {
    ease: "cubic-bezier(.4,0,.2,1)",
    c0: [255, 42, 80], c1: [139, 53, 255], a: 0.58
  };
  let veil = null, busy = false;
  const mkVeil = () => {
    if (veil) return veil;
    veil = document.createElement("div");
    veil.id = "ytVeil";
    veil.setAttribute("aria-hidden", "true");
    veil.style.cssText = "position:fixed;inset:0;z-index:9990;pointer-events:none;opacity:0;visibility:hidden;will-change:opacity;";
    document.body.appendChild(veil);
    return veil;
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const rgba = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
  const ytGlow = down => {
    const light = document.body.classList.contains("light");
    const y = down ? 60 : 40;
    if (light) return "radial-gradient(70% 70% at 50% " + y + "%," + rgba(VEIL.c0, .3) + "," + rgba(VEIL.c1, .14) + " 45%,rgba(246,242,252,.62) 80%)";
    return "radial-gradient(70% 70% at 50% " + y + "%," + rgba(VEIL.c0, VEIL.a) + "," + rgba(VEIL.c1, .18) + " 45%,rgba(5,4,10,.5) 80%)";
  };
  const paintVeil = down => {
    const v = mkVeil();
    v.style.transition = "none"; v.style.opacity = "0"; v.style.visibility = "visible";
    v.style.background = ytGlow(down);
    v.style.backdropFilter = "blur(16px) saturate(1.4)"; v.style.webkitBackdropFilter = "blur(16px) saturate(1.4)";
    void v.offsetWidth;
  };
  const fadeVeil = (to, ms) => {
    const v = mkVeil();
    v.style.transition = "opacity " + ms + "ms " + VEIL.ease; v.style.opacity = String(to);
    return wait(ms);
  };
  const ytY = () => {
    const header = document.querySelector(".site-header");
    const pad = (header ? header.getBoundingClientRect().height : 78) + 28;
    const kicker = sec.querySelector(".section-kicker");
    const heading = sec.querySelector(".yt-h2");
    const target = kicker || heading || sec;
    return Math.max(0, target.getBoundingClientRect().top + (window.scrollY || 0) - pad);
  };
  const jumpToYt = () => {
    const y = ytY();
    if (window.__lenis && typeof window.__lenis.scrollTo === "function") {
      window.__lenis.scrollTo(y, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: y, behavior: "instant" });
    }
    try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {}
    setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 400);
  };
  const ytJump = down => {
    if (busy) return;
    busy = true;
    paintVeil(down);
    window.__tmJumpUntil = performance.now() + 240 + 70 + 460 + 400;
    fadeVeil(1, 240).then(() => {
      jumpToYt();
      return wait(70);
    }).then(() => fadeVeil(0, 460)).finally(() => {
      const v = mkVeil();
      v.style.transition = "none"; v.style.opacity = "0"; v.style.visibility = "hidden";
      busy = false;
    });
  };
  addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const t = e.target;
    const a = t && t.closest ? t.closest('a[href="#youtube"]') : null;
    if (!a || !(a.closest("#nav") || a.closest(".st-rail"))) return;
    if (reduce) return;                                     /* reduced motion: the site's normal smooth jump, no veil */
    e.preventDefault();
    e.stopImmediatePropagation();
    if (a.closest("#nav")) { try { window.playNavSound && window.playNavSound(); } catch (_) {} }
    else { try { const snd = new Audio("audio/tick-click.wav"); snd.volume = 0.9; snd.play().catch(() => {}); } catch (_) {} }   /* rail: same click sound as every other rail item */
    const nav = document.getElementById("nav"), mb = document.getElementById("menuBtn");
    if (nav && nav.classList.contains("open")) { nav.classList.remove("open"); mb && mb.setAttribute("aria-expanded", "false"); }
    history.pushState(null, "", "#youtube");
    ytJump(ytY() >= (window.scrollY || 0));
  }, true);

  /* 12 · red YouTube play mark in the top dock: the pill's current-section icon and the list item */
  const YT_ICON = '<rect x="2.5" y="5" width="19" height="14" rx="4" fill="#ff2a46" stroke="none"/><path d="M10 8.8v6.4l5.6-3.2z" fill="#fff" stroke="none"/>';
  const isYtIcon = svg => !!(svg && svg.querySelector('path[d="M10 8.8v6.4l5.6-3.2z"]'));
  const dockFix = () => {
    const svg = document.querySelector('#tmDock .tmd-it[href="#youtube"] svg');
    if (svg && !isYtIcon(svg)) { svg.innerHTML = YT_ICON; }
    const active = document.querySelector('#tmDock .tmd-it.is-active');
    const pill = document.querySelector("#tmDock .tmd-ico svg");
    if (pill && active && active.getAttribute("href") === "#youtube" && !isYtIcon(pill)) {
      pill.innerHTML = YT_ICON;
    }
  };
  dockFix();
  setTimeout(dockFix, 400); setTimeout(dockFix, 1800); setTimeout(dockFix, 3500);
  const dock = document.getElementById("tmDock");
  if (dock) new MutationObserver(dockFix).observe(dock, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
})();
