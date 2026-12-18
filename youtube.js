/* 05 / YOUTUBE v6 — Gallery Helix (virtualised): 25 video posters on a 3D vertical helix built with
   CSS 3D transforms and a single requestAnimationFrame loop (no WebGL, no library). Only 22 poster
   elements exist in the DOM at any moment; as the coil rotates, cards leaving the back are recycled
   in place (new src / href / title) while a small preload cache fetches the next thumbs. The index
   filters by playlist (All + 4): the helix swings, non-matching cards fade/scale out and the matching
   cards spread over the full coil. Keeps: language sync, YouTube nav/side-rail veil transition
   (tick-click.wav for rail, playNavSound for nav), red YouTube mark in the top dock. */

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
  { id: "kSU5X8_yukA", pl: "p4", en: "The Client Who Wants the Impossible 😂", ar: "مش حاسس فيه إحساس 😂 العميل اللي بيطلب مستحيل", thumb: "images/yt-v4-2.jpg", dur: "0:40" },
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

(() => {
  "use strict";
  const sec = document.getElementById("youtube");
  const app = document.getElementById("ytApp");
  const stage = document.getElementById("ytHStage");
  const ring = document.getElementById("ytRing");
  if (!sec || !app || !stage || !ring || !VIDEOS.length) return;

  const root = document.documentElement;
  const rtl = () => root.lang === "ar" || root.dir === "rtl";
  const lang = () => (rtl() ? "ar" : "en");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mod = (v, n) => ((v % n) + n) % n;
  const wrapPi = a => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
  const TAU = Math.PI * 2;
  const TURNS = 1.75;                  /* the visible window spreads over 1.75 turns of the coil */
  const POOL = 22;                     /* only 22 poster elements ever exist in the DOM */
  const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
  let reduce = mqReduce.matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;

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

  /* counts are derived from VIDEOS, so adding a line updates the index numbers automatically */
  const counts = { all: VIDEOS.length, p1: 0, p2: 0, p3: 0, p4: 0 };
  VIDEOS.forEach(v => { counts[v.pl] = (counts[v.pl] || 0) + 1; });
  chips.forEach(ch => {
    const cc = ch.querySelector(".yt-cc");
    if (cc && counts[ch.dataset.f] != null) cc.textContent = String(counts[ch.dataset.f]);
  });

  /* coil sizes: desktop radius 520, tablet 300, mobile 220 */
  const coilParam = () => {
    const w = innerWidth || 1280;
    if (w < 700) return { r: 220, cw: 186, h: 280, p: 900 };
    if (w < 1100) return { r: 300, cw: 212, h: 320, p: 1150 };
    return { r: 520, cw: 270, h: 360, p: 1400 };
  };
  let coilT = coilParam();
  const coil = { r: coilT.r, cw: coilT.cw, h: coilT.h, p: coilT.p };
  let cssCw = 0, cssP = 0;

  /* fixed pool of 22 poster elements (recycled as the helix turns) */
  const pool = [];
  for (let j = 0; j < POOL; j++) {
    const el = document.createElement("a");
    el.className = "yt-hcard";
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.tabIndex = 0;
    el.style.visibility = "hidden";
    el.innerHTML = '<img class="tm-pending" alt="" width="320" height="180" loading="lazy" decoding="async" draggable="false"><span class="yt-hplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="yt-hdur" aria-hidden="true"></span><span class="yt-hcap" aria-hidden="true"></span>';
    ring.appendChild(el);
    pool.push({
      el, j,
      img: el.querySelector("img"),
      durEl: el.querySelector(".yt-hdur"),
      capEl: el.querySelector(".yt-hcap"),
      dataI: -1, vid: null, bc: null, ang: 0,
      st: { a: 0, y: 0, v: 0, lift: 0, tlift: 0, act: 0, tact: 0 }
    });
  }

  let filter = "all";
  let layout = { list: VIDEOS, n: VIDEOS.length, m: Math.min(POOL, VIDEOS.length), dphi: 0.5, phi: [], y: [], fs: 0 };
  let rot = 0, rotVel = 0, rotTween = null;
  let trans = null;                     /* filter transition: {t0, dur, oldA, oldY, oldVis} */
  let activeCard = null, activeHoldUntil = 0, hoverItem = null;
  let headI = 0, prevFront = -1;
  let lastInteract = 0, supUntil = 0;
  let running = false, rafId = 0, lastT = 0, inView = true;
  let dragging = false, dragId = null, sx = 0, sy = 0, startRot = 0, lastX = 0, lastMoveT = 0, moved = 0;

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

  /* posters + preloads stay off until the YouTube section is one viewport away (or the visitor jumps to it) */
  let mediaNear = false;
  /* small preload cache: the next thumbs beyond the visible window */
  const preloaded = new Map();
  const preloadOne = v => {
    if (!mediaNear || !v || !v.thumb || preloaded.has(v.thumb)) return;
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

  /* fill one pool element with a video (src / href / title / colour / duration) */
  const applyCard = (it, di) => {
    const list = layout.list, n = layout.n;
    if (!n) return;
    di = mod(di, n);
    const v = list[di];
    if (!v) return;
    it.dataI = di; it.vid = v;
    const href = "https://www.youtube.com/watch?v=" + v.id;
    if (it.el.getAttribute("href") !== href) it.el.setAttribute("href", href);
    if (mediaNear) {
      if (it.img.getAttribute("src") !== v.thumb) {
        it.img.classList.add("tm-pending");
        it.img.onload = it.img.onerror = () => it.img.classList.remove("tm-pending");
        it.img.setAttribute("src", v.thumb);
      }
      if (it.img.complete && it.img.naturalWidth) it.img.classList.remove("tm-pending");
    } else {
      it.img.classList.add("tm-pending");
      if (it.img.hasAttribute("src")) it.img.removeAttribute("src");
    }
    it.el.dataset.p = v.pl;
    it.el.classList.remove("yt-p1", "yt-p2", "yt-p3", "yt-p4");
    it.el.classList.add("yt-" + v.pl);
    const l = lang();
    const tMain = l === "ar" ? v.ar : v.en;
    const tSub = l === "ar" ? v.en : v.ar;
    if (it.capEl) it.capEl.textContent = tMain;
    if (it.durEl) it.durEl.textContent = v.dur || "";
    it.el.setAttribute("aria-label", tMain + (v.dur ? " — " + v.dur : ""));
    it.img.alt = tMain;
    if (activeCard === it) updateActivePanel(v);
  };

  const updateActivePanel = v => {
    if (!v) return;
    const l = lang();
    if (actT1) actT1.textContent = l === "ar" ? v.ar : v.en;
    if (actT2) actT2.textContent = l === "ar" ? v.en : v.ar;
    if (actPl) actPl.textContent = PL[v.pl][l];
    if (actDur) actDur.textContent = v.dur || "";
    const href = "https://www.youtube.com/watch?v=" + v.id;
    if (actLink) actLink.href = href;
    if (actPlay) actPlay.href = href;
    if (actPlLink) actPlLink.href = PL[v.pl].url;
    app.style.setProperty("--ac", PL[v.pl].color);
    app.style.setProperty("--ac-rgb", PL[v.pl].rgb);
    pdescs.forEach(p => { p.hidden = p.dataset.f !== v.pl; });
    preloadAround(layout.list, mod(layout.list.indexOf(v), layout.n), 8, 3);
  };

  let mediaArmed = false, mediaWaiting = false;
  const armMedia = () => {
    if (mediaArmed || mediaWaiting) return;
    if (document.body.classList.contains("gate-locked")) {
      mediaWaiting = true; let n = 0;
      const t = setInterval(() => {
        if (!document.body.classList.contains("gate-locked") || ++n > 60) {
          clearInterval(t); mediaWaiting = false;
          if (!document.body.classList.contains("gate-locked")) armMedia();
        }
      }, 250);
      return;
    }
    mediaArmed = true; mediaNear = true;
    pool.forEach(it => { if (it.vid && it.dataI >= 0) applyCard(it, it.dataI); });
    if (activeCard && activeCard.vid) updateActivePanel(activeCard.vid);
  };

  const setActiveCard = (it, force) => {
    if (!it || (!force && it === activeCard)) return;
    if (activeCard) activeCard.el.classList.remove("is-active");
    activeCard = it;
    activeCard.el.classList.add("is-active");
    pool.forEach(o => { o.st.tact = o === it ? 1 : 0; });
    if (it.vid) updateActivePanel(it.vid);
  };

  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* build the layout for a list: m = how many pool cards are used, phi/y = coil geometry */
  const buildLayout = list => {
    const n = list.length;
    const m = Math.min(POOL, n);
    const dphi = m ? (TURNS * TAU / m) : 0.5;
    const phi = [], y = [];
    for (let j = 0; j < m; j++) {
      phi.push(j * dphi);
      y.push(m > 1 ? (j / (m - 1) * 2 - 1) : 0);
    }
    const fs = Math.floor(m / 2);
    return { list, n, m, dphi, phi, y, fs, ranks: [] };
  };

  /* assign videos to pool slots in the order the slots will pass the front (list[0] at front) */
  const assignByArrival = (baseRot) => {
    const m = layout.m, n = layout.n;
    if (!m || !n) return;
    const order = [];
    for (let j = 0; j < m; j++) {
      order.push({ j, t: mod(-(layout.phi[j] + baseRot), TAU) });
    }
    order.sort((a, b) => a.t - b.t);
    const half = Math.floor(m / 2);
    const ranks = new Array(m);
    order.forEach((o, k) => {
      ranks[o.j] = k;
      const rel = k <= half ? k : k - m;
      applyCard(pool[o.j], rel);
    });
    layout.ranks = ranks;
  };

  const applyList = (list, opts = {}) => {
    pool.forEach(o => o.el.classList.remove("is-active"));
    const oldA = [], oldY = [], oldVis = [];
    pool.forEach(it => { oldA.push(it.st.a); oldY.push(it.st.y); oldVis.push(it.st.v); });
    layout = buildLayout(list);
    const base = layout.m ? -layout.phi[layout.fs] : 0;
    const now = performance.now();

    if (reduce) {
      /* static grid mode: fill in reading order, no rotation */
      for (let j = 0; j < POOL; j++) {
        const it = pool[j];
        if (j < layout.m) {
          it.el.classList.remove("is-off");
          it.el.style.visibility = "";
          it.el.style.transform = "";
          it.el.style.opacity = "";
          it.el.style.zIndex = "";
          applyCard(it, j);
          it.st.a = 0; it.st.y = layout.y[j]; it.st.v = 1; it.st.lift = 0; it.st.act = 0;
        } else {
          it.el.classList.add("is-off");
          it.st.v = 0;
          it.el.classList.remove("is-active", "is-hover");
        }
      }
      activeCard = null;
      setActiveCard(pool[0], true);
      trans = null; rotTween = null; rotVel = 0;
      return;
    }

    assignByArrival(base);
    let target;
    if (opts.initial) {
      rot = base;
      target = base;
      for (let j = 0; j < POOL; j++) {
        const it = pool[j];
        const on = j < layout.m;
        it.st.a = on ? layout.phi[j] + rot : oldA[j];
        it.st.y = on ? layout.y[j] : oldY[j];
        it.st.v = on ? 1 : 0;
        it.st.lift = 0; it.st.act = 0;
        it.ang = it.st.a;
        it.el.style.visibility = on ? "visible" : "hidden";
      }
      trans = null; rotTween = null; rotVel = 0;
      headI = 0; prevFront = layout.fs;
    } else {
      target = rot + wrapPi(base - rot);
      rotTween = { from: rot, to: target, t0: now, dur: 900 };
      trans = { t0: now, dur: 900, oldA, oldY, oldVis };
      rotVel = 0;
    }
    activeCard = null;
    const first = pool[layout.fs];
    if (first) {
      if (first.vid) updateActivePanel(first.vid);
      activeCard = first;
      first.el.classList.add("is-active");
      pool.forEach(o => { o.st.tact = o === first ? 1 : 0; });
    }
    activeHoldUntil = now + 980;
  };

  const frame = now => {
    rafId = 0;
    if (!running) return;
    const dt = clamp((now - (lastT || now)) / 1000, 0.001, 0.05);
    lastT = now;

    const kr = 1 - Math.exp(-dt * 7);
    coil.r += (coilT.r - coil.r) * kr;
    coil.cw += (coilT.cw - coil.cw) * kr;
    coil.h += (coilT.h - coil.h) * kr;
    coil.p += (coilT.p - coil.p) * kr;
    if (Math.abs(coil.cw - cssCw) > 0.35) { cssCw = coil.cw; ring.style.setProperty("--hcw", coil.cw.toFixed(1) + "px"); }
    if (Math.abs(coil.p - cssP) > 0.8) { cssP = coil.p; stage.style.perspective = coil.p.toFixed(0) + "px"; }

    if (rotTween) {
      const k = clamp((now - rotTween.t0) / Math.max(1, rotTween.dur), 0, 1);
      rot = rotTween.from + (rotTween.to - rotTween.from) * easeInOut(k);
      if (k >= 1) { rot = rotTween.to; rotTween = null; }
    } else if (!dragging) {
      if (Math.abs(rotVel) > 0.00002) {
        rot += rotVel * dt;
        rotVel *= Math.exp(-dt * 2.6);
      } else rotVel = 0;
      if (inView && now - lastInteract > 1800) {
        rot += (hoverItem ? 0.012 : 0.05) * dt;      /* gentle drift; hovering a card slows it right down */
      }
    }

    const kL = 1 - Math.exp(-dt * 8);
    const kAct = 1 - Math.exp(-dt * 7);
    const R = coil.r.toFixed(1), coilH = coil.h * 0.40;
    const m = layout.m, n = layout.n;

    const paint = (it, ang, yn, vv) => {
      const s = it.st;
      const front = (Math.cos(ang) + 1) / 2;
      const sc = (0.62 + 0.24 * front) * (1 + 0.12 * s.act) * (1 + 0.07 * s.lift) * (0.45 + 0.55 * vv);
      const op = vv * (0.08 + 0.92 * Math.pow(front, 1.2));
      s.a = ang; s.y = yn; s.v = vv; it.ang = ang;
      it.el.style.transform = "translate3d(0," + (yn * coilH).toFixed(1) + "px,0) rotateY(" + ang.toFixed(4) + "rad) translateZ(" + R + "px) rotateY(" + (-ang).toFixed(4) + "rad) scale(" + sc.toFixed(3) + ")";
      it.el.style.opacity = op.toFixed(3);
    };

    for (let j = 0; j < POOL; j++) {
      const it = pool[j], s = it.st;
      s.lift += (s.tlift - s.lift) * kL;
      s.act += (s.tact - s.act) * kAct;
    }

    if (trans) {
      const k = clamp((now - trans.t0) / Math.max(1, trans.dur), 0, 1);
      const e = easeInOut(k);
      for (let j = 0; j < POOL; j++) {
        const it = pool[j];
        if (j < m) {
          const target = layout.phi[j] + rot;
          const a = trans.oldA[j] + wrapPi(target - trans.oldA[j]) * e;
          const y = trans.oldY[j] + (layout.y[j] - trans.oldY[j]) * e;
          const v = trans.oldVis[j] + (1 - trans.oldVis[j]) * e;
          it.el.style.visibility = "visible";
          paint(it, a, y, v);
        } else if (trans.oldVis[j] > 0.002) {
          it.el.style.visibility = "visible";
          paint(it, trans.oldA[j], trans.oldY[j], trans.oldVis[j] * (1 - e));
        }
      }
      if (k >= 1) {
        trans = null;
        for (let j = 0; j < POOL; j++) {
          const it = pool[j];
          if (j < m) {
            it.st.a = layout.phi[j] + rot; it.st.y = layout.y[j]; it.st.v = 1;
            it.el.style.visibility = "visible";
          } else if (it.el.style.visibility !== "hidden") {
            it.el.style.visibility = "hidden";
            it.el.style.opacity = "0";
          }
        }
        headI = 0; prevFront = layout.fs;
      }
    } else {
      let best = null, bd = 1e9;
      for (let j = 0; j < POOL; j++) {
        const it = pool[j];
        if (j >= m) {
          if (it.el.style.visibility !== "hidden") { it.el.style.visibility = "hidden"; it.el.style.opacity = "0"; }
          it.ang = Math.PI;
          continue;
        }
        if (it.el.style.visibility === "hidden") it.el.style.visibility = "visible";
        const ang = layout.phi[j] + rot;
        paint(it, ang, layout.y[j], 1);
        const d = Math.abs(wrapPi(ang));
        if (d < bd) { bd = d; best = it; }
      }
      /* virtual window: keep the pool mapped to M consecutive videos centred on the front;
         the seam sits at the back of the coil, so DOM swaps happen out of sight */
      if (best && m > 1) {
        if (best.j !== prevFront) {
          if (prevFront >= 0 && layout.ranks.length === m) {
            let dd = mod(layout.ranks[best.j] - layout.ranks[prevFront], m);
            if (dd > m / 2) dd -= m;
            headI = mod(headI + dd, n);
          }
          prevFront = best.j;
        }
        if (layout.ranks.length === m) {
          const rF = layout.ranks[prevFront];
          for (let j = 0; j < m; j++) {
            let off = mod(layout.ranks[j] - rF, m);
            const rel = off <= m / 2 ? off : off - m;
            const di = mod(headI + rel, n);
            if (di !== pool[j].dataI) applyCard(pool[j], di);
          }
        }
      }
      if (best && now >= activeHoldUntil) {
        const dAct = activeCard ? Math.abs(wrapPi(activeCard.ang)) : 99;
        if (best !== activeCard && (bd < dAct - 0.07 || dAct > 2.6)) setActiveCard(best, false);
      }
    }

    if (running) rafId = requestAnimationFrame(frame);
  };
  const kick = () => { if (running && !rafId) { if (!lastT) lastT = performance.now(); rafId = requestAnimationFrame(frame); } };
  const setRunning = () => {
    const want = inView && !reduce && !document.hidden;
    if (want === running) return;
    running = want;
    if (running) { lastT = performance.now(); kick(); }
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  };

  /* pointer drag + inertia (touch keeps vertical page scroll thanks to touch-action: pan-y) */
  const cancelTween = () => { rotTween = null; };
  const dragStart = e => {
    if (reduce) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    cancelTween();
    dragging = true; dragId = e.pointerId;
    startRot = rot; lastX = e.clientX; sx = e.clientX; sy = e.clientY;
    lastMoveT = performance.now(); moved = 0; rotVel = 0;
    stage.classList.add("is-drag");
    lastInteract = performance.now();
  };
  const dragEnd = cancelled => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-drag");
    if (moved) supUntil = performance.now() + 320;
    if (cancelled || performance.now() - lastMoveT > 90) rotVel = 0;
    dragId = null;
    lastInteract = performance.now();
  };
  const dragMove = e => {
    if (!dragging || e.pointerId !== dragId) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved) {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.25) { dragEnd(true); return; }
      moved = 1;
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    }
    const now = performance.now();
    const dtm = Math.max(1, now - lastMoveT);
    const dxs = e.clientX - lastX;
    rotVel = clamp((dxs * 0.0055) / dtm, -0.02, 0.02);
    rot = startRot + dx * 0.0055;
    lastX = e.clientX; lastMoveT = now; lastInteract = now;
    if (e.cancelable) e.preventDefault();
  };
  stage.addEventListener("pointerdown", dragStart);
  addEventListener("pointermove", dragMove, { passive: false });
  addEventListener("pointerup", () => dragEnd(false));
  addEventListener("pointercancel", () => dragEnd(true));
  addEventListener("blur", () => dragEnd(true));
  stage.addEventListener("click", e => {
    if (performance.now() < supUntil) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  stage.addEventListener("dragstart", e => e.preventDefault());

  /* horizontal wheel / trackpad nudge; vertical wheel is left to scroll the page */
  stage.addEventListener("wheel", e => {
    if (reduce) return;
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;
    e.preventDefault();
    cancelTween();
    const k = e.deltaMode === 1 ? 32 : 1;
    const d = clamp(dx * k, -140, 140);
    rot += d * 0.004;
    rotVel = clamp(d * 0.00006, -0.012, 0.012);
    lastInteract = performance.now();
  }, { passive: false });

  /* keyboard prev/next: one video at a time through the list */
  stage.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (reduce || !layout.m || trans) return;
    e.preventDefault();
    const dir = (e.key === "ArrowRight" ? 1 : -1) * (rtl() ? -1 : 1);
    const m = layout.m, n = layout.n;
    if (!n) return;
    const cur = activeCard && activeCard.dataI >= 0 ? activeCard.dataI : 0;
    const wantI = mod(cur + dir, n);
    let target = null;
    for (let j = 0; j < m; j++) {
      if (pool[j].dataI === wantI) { target = pool[j]; break; }
    }
    if (!target) { for (let j = 0; j < m; j++) { const it = pool[j]; if (it.dataI === wantI) { target = it; break; } } }
    if (!target) return;
    cancelTween();
    const delta = wrapPi(-(layout.phi[target.j] + rot));
    const to = rot + (Math.abs(delta) < 1e-6 ? dir * layout.dphi : delta);
    rotTween = { from: rot, to, t0: performance.now(), dur: 460 };
    rotVel = 0;
    activeHoldUntil = performance.now() + 480;
    setActiveCard(target, true);
    lastInteract = performance.now();
  });

  /* hover lift + hover title; focus in reduced-motion grid updates the panel */
  pool.forEach(it => {
    if (fine) {
      it.el.addEventListener("pointerenter", () => {
        if (reduce || it.el.classList.contains("is-off")) return;
        hoverItem = it;
        it.el.classList.add("is-hover");
        it.st.tlift = 1;
      });
      it.el.addEventListener("pointerleave", () => {
        if (hoverItem === it) hoverItem = null;
        it.el.classList.remove("is-hover");
        it.st.tlift = 0;
      });
    }
    it.el.addEventListener("focus", () => {
      if (reduce && it.vid) { activeCard = null; setActiveCard(it, true); }
    });
    if (reduce) it.el.addEventListener("pointerenter", () => { if (it.vid && !it.el.classList.contains("is-off")) { activeCard = null; setActiveCard(it, true); } });
  });

  /* filter chips */
  const setFilter = (f, opts = {}) => {
    if (!PL[f]) return;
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
    applyList(list, { initial: false });
    preloadAround(list, 0, 10, 2);
    if (opts.sound) whoosh();
    lastInteract = performance.now();
    if (!reduce) kick();
    lastInteract = performance.now();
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
    en: { index: "YouTube playlists", stage: "YouTube video helix — drag to rotate, arrow keys to move, Enter to open" },
    ar: { index: "قوائم تشغيل يوتيوب", stage: "هيليكس فيديوهات يوتيوب — اسحب للدوران، الأسهم للتنقل، Enter للفتح" }
  };
  const syncLang = () => {
    const l = lang();
    const idxEl = app.querySelector(".yt-index");
    if (idxEl) idxEl.setAttribute("aria-label", LAB[l].index);
    stage.setAttribute("aria-label", LAB[l].stage);
    chips.forEach(ch => {
      const cn = ch.querySelector(".yt-cn");
      if (cn) { const v = cn.getAttribute(l === "ar" ? "data-ar" : "data-en"); if (v) cn.textContent = v; }
    });
    if (ctName) ctName.textContent = PL[filter][l];
    pool.forEach(it => {
      if (!it.vid) return;
      const tMain = l === "ar" ? it.vid.ar : it.vid.en;
      if (it.capEl) it.capEl.textContent = tMain;
      it.el.setAttribute("aria-label", tMain + (it.vid.dur ? " — " + it.vid.dur : ""));
      it.img.alt = tMain;
    });
    if (activeCard && activeCard.vid) updateActivePanel(activeCard.vid);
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

  /* start poster loading one viewport ahead (or immediately when the section is the target) */
  if ("IntersectionObserver" in window) {
    const mio = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { mio.disconnect(); armMedia(); } }, { rootMargin: "100% 0px" });
    mio.observe(sec);
  } else armMedia();
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest('a[href="#youtube"]'); if (a) armMedia(); }, true);
  addEventListener("hashchange", () => { if (location.hash === "#youtube") armMedia(); });
  if (location.hash === "#youtube") armMedia();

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
      setRunning();
    }, { rootMargin: "240px 0px" });
    io.observe(sec);
  } else {
    sec.classList.add("yt-in", "yt-settled");
    inView = true;
  }
  document.addEventListener("visibilitychange", setRunning);

  const applyReduce = () => {
    reduce = mqReduce.matches;
    app.classList.toggle("yt-reduce", reduce);
    if (reduce) {
      applyList(listFor(filter), { initial: true });
      pool.forEach(it => {
        it.el.style.transform = ""; it.el.style.opacity = ""; it.el.style.visibility = "";
        it.el.style.zIndex = "";
      });
      setRunning();
    } else {
      pool.forEach(it => it.el.classList.remove("is-off"));
      applyList(listFor(filter), { initial: true });
      setRunning();
      kick();
    }
  };
  if (mqReduce.addEventListener) mqReduce.addEventListener("change", applyReduce);
  else if (mqReduce.addListener) mqReduce.addListener(applyReduce);

  let rz = 0;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { coilT = coilParam(); }, 60);
  });

  /* init: All videos (newest first), first video on the front slot */
  app.classList.toggle("yt-reduce", reduce);
  ring.style.setProperty("--hcw", coil.cw.toFixed(1) + "px");
  stage.style.perspective = coil.p.toFixed(0) + "px";
  cssCw = coil.cw; cssP = coil.p;
  if (ctName) ctName.textContent = PL.all[lang()];
  if (ctNum) ctNum.textContent = String(VIDEOS.length);
  applyList(listFor("all"), { initial: true });
  if (reduce) {
    pool.forEach(it => { it.el.style.transform = ""; it.el.style.opacity = ""; it.el.style.visibility = ""; });
  }
  syncLang();
  setRunning();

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
