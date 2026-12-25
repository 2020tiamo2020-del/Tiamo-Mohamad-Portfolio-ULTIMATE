/* 05 / YOUTUBE v14 — Clean Gallery
   Layout: playlist filter row → featured player + info panel → responsive grid of video cards.
   • Click a card (or its Enter key) to feature it; click the big play button to watch inside the page
     (youtube-nocookie iframe, created only on click, so nothing third-party loads before that).
   • "Show all N videos" expands the grid; changing the playlist resets it.
   • Thumbnails / backdrop load only after the intro gate is passed and the section is near the viewport.
   • Keeps: language sync (EN/AR, RTL), bidi-safe titles, YouTube nav/side-rail veil transition,
     red dock mark, backdrop parallax, reduced-motion support. */
/* ---------- VIDEO DATA — add a new video by adding ONE line at the TOP (newest first) ----------
   id     = YouTube video id (the part after watch?v=)
   pl     = playlist key: "p1" Creative Tutorials · "p2" AI Cinematic Films · "p3" Windows Tips & Fixes · "p4" Curious World
   en/ar  = English and Arabic titles (the active panel shows the current language big + the other small)
   thumb  = local thumbnail path inside images/ (320×180, 16:9)
   dur    = optional duration text shown on the card and in the active panel (m:ss)                        */
const VIDEOS = [
  { id: "0OfN_7unf2I", pl: "p3", en: "تحديث البيوس خطوة بخطوة : مع أهم النصائح .", ar: "تحديث البيوس خطوة بخطوة : مع أهم النصائح .", thumb: "images/yt-0OfN_7unf2I.jpg", dur: "" },
  { id: "weWLeVmgz-o", pl: "p4", en: "الضمان في مصر: القانون بيقول حاجة… والواقع بيقول حاجة تانية 🔴⚖️ (سنين ضمان مش سنة!)", ar: "الضمان في مصر: القانون بيقول حاجة… والواقع بيقول حاجة تانية 🔴⚖️ (سنين ضمان مش سنة!)", thumb: "images/yt-weWLeVmgz-o.jpg", dur: "" },
  { id: "u6PkbCk38VU", pl: "p1", en: "VPN مجاني؟ إنت بتبيع نفسك مجانًا - 281 تطبيق بيراقبوك 🔒", ar: "VPN مجاني؟ إنت بتبيع نفسك مجانًا - 281 تطبيق بيراقبوك 🔒", thumb: "images/yt-u6PkbCk38VU.jpg", dur: "" },
  { id: "3w9hVWdvCiA", pl: "p2", en: "اللقاء الأخير  _  فيلم مؤثر قصير :  المشهد كامل بالقناة", ar: "اللقاء الأخير  _  فيلم مؤثر قصير :  المشهد كامل بالقناة", thumb: "images/yt-3w9hVWdvCiA.jpg", dur: "" },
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
  const grid = document.getElementById("ytGrid");
  const feature = document.getElementById("ytFeature");
  const player = document.getElementById("ytPlayer");
  if (!sec || !app || !grid || !feature || !player || !VIDEOS.length) return;

  const root = document.documentElement;
  const rtl = () => root.lang === "ar" || root.dir === "rtl";
  const lang = () => (rtl() ? "ar" : "en");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
  let reduce = mqReduce.matches;

  const CHANNEL = "https://www.youtube.com/@tiamostudio";
  /* playlist data: a real playlist id is 34 chars (PL + 32). A shorter id would open a dead page, so the
     "Full playlist" button falls back to the channel's playlists tab until the id is fixed here. */
  const PL = {
    all: { en: "All videos", ar: "كل الفيديوهات", color: "#c9a8ff", rgb: "201,168,255", url: CHANNEL + "/videos" },
    p1: { en: "Creative Tutorials", ar: "دروس إبداعية", color: "#ff2b3d", rgb: "255,43,61", url: "https://www.youtube.com/playlist?list=PLerUL8gcV9pU",
      desc: { en: "Practical tutorials on design, color, typography and the creative process.", ar: "شروحات عملية في التصميم والألوان والخطوط وطريقة الإبداع." } },
    p2: { en: "AI Cinematic Films", ar: "أفلام سينمائية", color: "#8b35ff", rgb: "139,53,255", url: "https://www.youtube.com/playlist?list=PLD6K7NvxSqNw",
      desc: { en: "Cinematic AI short films and visual stories with atmosphere.", ar: "أفلام قصيرة وحكايات بصرية بالذكاء الاصطناعي بإحساس سينمائي." } },
    p3: { en: "Windows Tips & Fixes", ar: "نصائح ويندوز", color: "#16d8ff", rgb: "22,216,255", url: "https://www.youtube.com/playlist?list=PLfblXK3o-bwA",
      desc: { en: "Windows fixes, PC optimization and gaming tips — one step at a time.", ar: "حلول لمشاكل ويندوز وتحسين أداء الجهاز ونصائح للألعاب خطوة بخطوة." } },
    p4: { en: "Curious World", ar: "عالم الفضول", color: "#7CFF5B", rgb: "124,255,91", url: "https://www.youtube.com/playlist?list=PLCk3DczNmgWo",
      desc: { en: "Fascinating facts and quirky stories from around the world.", ar: "حقائق مدهشة وحكايات غريبة من جميع أنحاء العالم." } }
  };
  const plUrl = k => {
    const m = /[?&]list=([^&]+)/.exec(PL[k].url || "");
    return m && m[1].length >= 13 ? PL[k].url : CHANNEL + "/playlists";
  };

  const LAB = {
    en: { play: "Play video", watch: "Watch", more: n => "Show all " + n + " videos", less: "Show fewer", now: "NOW SHOWING", filters: "YouTube playlists", list: "Videos" },
    ar: { play: "تشغيل الفيديو", watch: "مشاهدة", more: n => "عرض كل الفيديوهات (" + n + ")", less: "عرض أقل", now: "معروض الآن", filters: "قوائم التشغيل", list: "الفيديوهات" }
  };

  const chips = [...app.querySelectorAll(".yt-chip")];
  const filtersEl = app.querySelector(".yt-filters");
  const posterEl = document.getElementById("ytPoster");
  const plTagEl = document.getElementById("ytPlTag");
  const durEl = document.getElementById("ytDur");
  const playBtn = document.getElementById("ytPlay");
  const titleEl = document.getElementById("ytTitle");
  const subEl = document.getElementById("ytSub");
  const actPl = document.getElementById("ytActPl");
  const actDur = document.getElementById("ytActDur");
  const descEl = document.getElementById("ytDesc");
  const watchEl = document.getElementById("ytWatch");
  const plLinkEl = document.getElementById("ytPlLink");
  const ctName = app.querySelector(".yt-ct-name");
  const ctNum = app.querySelector(".yt-ct-num");
  const moreWrap = document.getElementById("ytMoreWrap");
  const moreBtn = document.getElementById("ytMore");

  /* counts are derived from VIDEOS, so adding a line updates the chip numbers automatically */
  const counts = { all: VIDEOS.length, p1: 0, p2: 0, p3: 0, p4: 0 };
  VIDEOS.forEach(v => { counts[v.pl] = (counts[v.pl] || 0) + 1; });
  chips.forEach(ch => {
    const cc = ch.querySelector(".yt-cc");
    if (cc && counts[ch.dataset.f] != null) cc.textContent = String(counts[ch.dataset.f]);
    const cn = ch.querySelector(".yt-cn"), p = PL[ch.dataset.f];
    if (cn && p) {
      const en = cn.getAttribute("data-en"), ar = cn.getAttribute("data-ar");
      if (en) p.en = en;
      if (ar) p.ar = ar;
    }
  });

  /* ---------- state ---------- */
  let filter = "all";
  let expanded = false;
  let cur = VIDEOS[0];
  let mediaOn = false;
  let cards = [];                       /* [{ v, btn, img, plName, title, now }] for the rendered cards */
  const listFor = f => (f === "all" ? VIDEOS.slice() : VIDEOS.filter(v => v.pl === f));

  /* how many cards fit neatly in whole rows for the current width (4 / 3 / 2 columns, 6 on phones) */
  const mq4 = matchMedia("(min-width:1181px)"), mq3 = matchMedia("(min-width:821px)"), mq2 = matchMedia("(min-width:701px)");
  const limit = () => (mq4.matches ? 8 : mq3.matches ? 9 : mq2.matches ? 8 : 6);

  const gateUp = () => !!(document.body && document.body.classList.contains("gate-locked"));
  const ytThumb = v => "https://i.ytimg.com/vi/" + v.id + "/maxresdefault.jpg";
  const watchUrl = v => "https://www.youtube.com/watch?v=" + v.id;

  /* ---------- featured ---------- */
  const setPoster = v => {
    if (!mediaOn) return;
    const token = v.id;
    posterEl.classList.add("is-swap");
    const apply = src => {
      if (cur.id !== token) return;
      posterEl.src = src;
      posterEl.classList.remove("is-swap");
    };
    /* local thumb first (instant, no request to YouTube), then upgrade to the sharp 1280×720 if it exists */
    const local = new Image();
    local.onload = local.onerror = () => {
      apply(v.thumb);
      const hi = new Image();
      hi.referrerPolicy = "no-referrer";
      hi.onload = () => { if (hi.naturalWidth >= 640 && cur.id === token) posterEl.src = hi.src; };
      hi.src = ytThumb(v);
    };
    local.src = v.thumb;
  };

  const stopPlayer = () => {
    const f = player.querySelector("iframe");
    if (f) f.remove();
    player.classList.remove("is-playing");
  };

  const renderFeature = () => {
    const l = lang(), v = cur, p = PL[v.pl];
    feature.style.setProperty("--pc", p.color);
    feature.style.setProperty("--pr", p.rgb);
    const main = setBidiText(titleEl, l === "ar" ? v.ar : v.en);
    const other = l === "ar" ? v.en : v.ar;
    setBidiText(subEl, other && other !== main ? other : "");
    plTagEl.textContent = p[l];
    actPl.textContent = p[l];
    durEl.textContent = actDur.textContent = v.dur || "";
    durEl.hidden = actDur.hidden = !v.dur;
    descEl.textContent = p.desc[l];
    watchEl.href = watchUrl(v);
    plLinkEl.href = plUrl(v.pl);
    posterEl.alt = main;
    playBtn.setAttribute("aria-label", LAB[l].play + ": " + main);
  };

  const markCurrent = () => {
    cards.forEach(c => {
      const on = c.v.id === cur.id;
      c.btn.classList.toggle("is-current", on);
      if (on) c.btn.setAttribute("aria-current", "true"); else c.btn.removeAttribute("aria-current");
    });
  };

  const select = (v, opts) => {
    if (!v) return;
    const changed = v.id !== cur.id;
    cur = v;
    if (changed) stopPlayer();
    renderFeature();
    setPoster(v);
    markCurrent();
    if (opts && opts.reveal) revealPlayer();
  };

  /* bring the featured player into view if it is scrolled out (cards sit below it) */
  const revealPlayer = () => {
    const hdr = ((document.querySelector(".site-header") || {}).offsetHeight || 68) + 22;
    const r = player.getBoundingClientRect();
    if (r.top >= hdr && r.bottom <= innerHeight - 8) return;
    const y = Math.max(0, r.top + (window.scrollY || 0) - hdr - 6);
    if (Math.abs(y - (window.scrollY || 0)) > innerHeight * 0.9) window.__tmJumpUntil = performance.now() + 1500;
    if (window.__lenis && typeof window.__lenis.scrollTo === "function") window.__lenis.scrollTo(y, { duration: reduce ? 0 : 0.9 });
    else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  const play = () => {
    if (player.classList.contains("is-playing")) return;
    try { if (window.__tmMusic && window.__tmMusic.playing && window.__tmMusic.pause) window.__tmMusic.pause(); } catch (_) {}
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(cur.id) + "?autoplay=1&rel=0&playsinline=1";
    f.title = (lang() === "ar" ? cur.ar : cur.en);
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    player.appendChild(f);
    player.classList.add("is-playing");
  };
  playBtn.addEventListener("click", play);

  /* ---------- grid ---------- */
  const svgPlay = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const makeCard = (v, i) => {
    const p = PL[v.pl];
    const li = document.createElement("li");
    li.className = "is-in";
    li.style.setProperty("--d", String(Math.min(i, 11)));
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt-card";
    btn.style.setProperty("--pc", p.color);
    btn.style.setProperty("--pr", p.rgb);
    btn.innerHTML =
      '<span class="yt-thumb"><img alt="" width="320" height="180" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
      (v.dur ? '<span class="yt-cdur"></span>' : "") +
      '<span class="yt-cplay">' + svgPlay + '</span><span class="yt-cnow"></span></span>' +
      '<span class="yt-cbody"><span class="yt-cpl"><i aria-hidden="true"></i><span class="yt-cpn"></span></span><span class="yt-ctitle"></span></span>';
    const c = {
      v, btn, li,
      img: btn.querySelector("img"),
      plName: btn.querySelector(".yt-cpn"),
      title: btn.querySelector(".yt-ctitle"),
      now: btn.querySelector(".yt-cnow")
    };
    const d = btn.querySelector(".yt-cdur");
    if (d) d.textContent = v.dur;
    btn.addEventListener("click", () => select(v, { reveal: true }));
    li.appendChild(btn);
    return c;
  };

  const labelCards = () => {
    const l = lang();
    cards.forEach(c => {
      const t = setBidiText(c.title, l === "ar" ? c.v.ar : c.v.en);
      c.plName.textContent = PL[c.v.pl][l];
      c.now.textContent = LAB[l].now;
      c.img.alt = "";
      c.btn.setAttribute("aria-label", t + (c.v.dur ? " — " + c.v.dur : ""));
    });
  };

  const hydrate = () => {
    cards.forEach(c => { if (mediaOn && c.img.getAttribute("src") !== c.v.thumb) c.img.setAttribute("src", c.v.thumb); });
  };

  const renderCounter = () => {
    const l = lang(), list = listFor(filter);
    if (ctName) ctName.textContent = PL[filter][l];
    if (ctNum) ctNum.textContent = String(list.length);
  };

  const renderMore = list => {
    const l = lang(), lim = limit();
    moreWrap.hidden = list.length <= lim;
    moreBtn.textContent = expanded ? LAB[l].less : LAB[l].more(list.length);
    moreBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
  };

  const renderGrid = () => {
    const list = listFor(filter), lim = limit();
    const shown = expanded ? list : list.slice(0, lim);
    grid.textContent = "";
    cards = shown.map((v, i) => makeCard(v, i));
    const frag = document.createDocumentFragment();
    cards.forEach(c => frag.appendChild(c.li));
    grid.appendChild(frag);
    grid.setAttribute("aria-label", LAB[lang()].list);
    labelCards();
    hydrate();
    markCurrent();
    renderCounter();
    renderMore(list);
  };

  moreBtn.addEventListener("click", () => {
    expanded = !expanded;
    const keepY = window.scrollY || 0;
    renderGrid();
    if (!expanded) {                                   /* collapsing: keep the grid's top in view */
      const r = grid.getBoundingClientRect(), hdr = ((document.querySelector(".site-header") || {}).offsetHeight || 68) + 20;
      if (r.top < hdr) window.scrollTo({ top: keepY + r.top - hdr - 80, behavior: reduce ? "auto" : "smooth" });
    }
  });

  /* ---------- playlist filter ---------- */
  const setFilter = f => {
    if (!PL[f] || f === filter) return;
    filter = f;
    expanded = false;
    app.dataset.filter = f;
    chips.forEach(ch => {
      const on = ch.dataset.f === f;
      ch.classList.toggle("is-active", on);
      ch.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderGrid();
    if (f !== "all" && cur.pl !== f) select(listFor(f)[0]);
  };
  chips.forEach(ch => ch.addEventListener("click", () => setFilter(ch.dataset.f)));

  /* ---------- language ---------- */
  const syncLang = () => {
    const l = lang();
    if (filtersEl) filtersEl.setAttribute("aria-label", LAB[l].filters);
    renderFeature();
    labelCards();
    renderCounter();
    renderMore(listFor(filter));
  };
  if ("MutationObserver" in window) {
    new MutationObserver(() => requestAnimationFrame(syncLang)).observe(root, { attributes: true, attributeFilter: ["lang", "dir"] });
  }

  /* re-flow the "whole rows" limit when the breakpoint changes */
  let lastLim = limit(), rz = 0;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      const n = limit();
      if (n !== lastLim) { lastLim = n; renderGrid(); }
    }, 120);
  });

  /* ---------- background parallax (transform only, cheap) ---------- */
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

  /* ---------- media loads only after the intro gate AND when the section is near the viewport ---------- */
  const warmMedia = () => {
    if (mediaOn || gateUp()) return;
    mediaOn = true;
    sec.classList.add("yt-warm");
    hydrate();
    setPoster(cur);
  };
  const nearSection = () => {
    const r = sec.getBoundingClientRect();
    return r.top < innerHeight + 260 && r.bottom > -260;
  };
  const maybeWarm = () => { if (!mediaOn && !gateUp() && nearSection()) warmMedia(); };
  if (document.body) {
    if ("MutationObserver" in window) {
      new MutationObserver(() => { if (!gateUp()) maybeWarm(); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
    maybeWarm();
  }

  /* ---------- entrance + in-view gate ---------- */
  if ("IntersectionObserver" in window) {
    const ioIn = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      ioIn.disconnect();
      sec.classList.add("yt-in");
      setTimeout(() => sec.classList.add("yt-settled"), 1900);
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    ioIn.observe(sec);
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) warmMedia(); }, { rootMargin: "240px 0px" });
    io.observe(sec);
  } else {
    sec.classList.add("yt-in", "yt-settled");
    warmMedia();
  }

  const applyReduce = () => { reduce = mqReduce.matches; app.classList.toggle("yt-reduce", reduce); };
  if (mqReduce.addEventListener) mqReduce.addEventListener("change", applyReduce);
  else if (mqReduce.addListener) mqReduce.addListener(applyReduce);

  /* ---------- init ---------- */
  app.classList.toggle("yt-reduce", reduce);
  renderGrid();
  renderFeature();
  markCurrent();
  syncLang();
  maybeWarm();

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
