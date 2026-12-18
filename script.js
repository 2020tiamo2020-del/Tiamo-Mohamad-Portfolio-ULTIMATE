/* ---------- Always start at the top: typed URL, shared link, #hash link (e.g. ...#work), reload, back (no stray restored position) ---------- */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
{
  const goTop = () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };
  const hadHash = !!location.hash;
  const gate = document.getElementById("enterGate");
  const gateUp = () => !!(gate && gate.isConnected);
  goTop();
  // the browser can jump to a #hash target after this script ran (on DOMContentLoaded / load) - undo it
  document.addEventListener("DOMContentLoaded", () => { if (hadHash || gateUp()) goTop(); });
  addEventListener("load", () => {
    if (hadHash || gateUp()) goTop();
    [150, 500, 1200].forEach(ms => setTimeout(() => { if (gateUp()) goTop(); }, ms));
  });
  // and once more right as the visitor enters, so the page always opens from its first screen
  if (gate) ["click", "keydown"].forEach(t => gate.addEventListener(t, goTop, true));
  addEventListener("pageshow", e => { if (e.persisted) goTop(); });
}

(() => {
"use strict";

/* Remove any leftover theme toggle from older builds */
document.getElementById("themeBtn")?.remove();
document.querySelectorAll(".theme-btn").forEach(el => el.remove());

/* ---------- Helpers ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } }
};
const reduceMotion = false; // animations always run, regardless of the OS "reduce motion" setting
const isArabic = () => document.documentElement.lang === "ar";

/* ---------- Toast notifications ---------- */
const toastHost = document.getElementById("toastHost");
const showToast = (title, msg = "", type = "info", ms = 3400) => {
  if (!toastHost) return;
  const el = document.createElement("div");
  el.className = "toast toast-" + type;
  el.setAttribute("role", "status");
  const icons = { info: "✦", success: "✓", theme: "◐", welcome: "✦" };
  el.innerHTML = `<span class="toast-icon" aria-hidden="true">${icons[type] || "✦"}</span>
    <div class="toast-body"><div class="toast-title">${title}</div>${msg ? `<div class="toast-msg">${msg}</div>` : ""}</div>`;
  toastHost.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("show")));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 400);
  }, ms);
};
// Expose for outer IIFEs (visitor counter, etc.)
window.showToast = showToast;
window.__tiamoStore = store;
window.__isArabic = isArabic;


/* ---------- UI click sound (language toggle) — audio/lang.mp3
   Expect a short soft tech chime (0.2–0.4s). Same file, two rates:
   EN = slightly brighter, AR = slightly deeper. ---------- */
let _langAudio = null;
let _langLast = 0;
const playUiSound = (kind = "toggle", opts = {}) => {
  try {
    const now = performance.now();
    if (now - _langLast < 160) return;
    _langLast = now;
    if (!_langAudio) {
      _langAudio = new Audio("audio/lang.mp3");
      _langAudio.preload = "auto";
    }
    const a = _langAudio;
    a.pause();
    a.currentTime = 0;
    const to = (opts && opts.to) || kind;
    if (to === "ar") {
      a.playbackRate = 0.88;
      a.volume = 0.42;
    } else if (to === "en") {
      a.playbackRate = 1.12;
      a.volume = 0.4;
    } else {
      a.playbackRate = 1;
      a.volume = 0.4;
    }
    const p = a.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  } catch (_) {}
};
window.playUiSound = playUiSound;


/* ---------- Language ---------- */
const WA_TEXT = {
  en: "Hello Tiamo 👋 I found your portfolio and I'd like to discuss a creative project.",
  ar: "مرحبًا تيامو 👋 وجدت ملف أعمالك وأريد مناقشة مشروع إبداعي."
};
const UI = {
  en: { lang: "Switch to Arabic", menu: "Menu", down: "Scroll to bottom", up: "Scroll to top", slide: n => `Go to slide ${n}`, prev: "Previous", next: "Next" },
  ar: { lang: "التبديل إلى الإنجليزية", menu: "القائمة", down: "انتقل لأسفل الصفحة", up: "انتقل لأعلى الصفحة", slide: n => `اذهب إلى الشريحة ${n}`, prev: "السابق", next: "التالي" }
};
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

const setLanguage = lang => {
  lang = lang === "ar" ? "ar" : "en";
  const t = UI[lang];

  /* ---- lock viewport position across AR/EN height changes ---- */
  const y0 = window.scrollY || document.documentElement.scrollTop || 0;
  const probeY = (document.querySelector(".site-header")?.offsetHeight || 68) + Math.min(90, innerHeight * 0.1);
  const sectionIds = ["about","services","work","creation","beforeafter","contact"];
  let pinId = "home", pinOffset = 0;
  if (y0 >= 40) {
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top;
      if (top <= probeY) pinId = id;
    }
    const pinEl = pinId === "home" ? null : document.getElementById(pinId);
    if (pinEl) pinOffset = y0 - (pinEl.getBoundingClientRect().top + y0);
  }
  window.__langScrollLock = true;

  const restoreScroll = (immediate) => {
    let target = y0;
    if (pinId === "home" && y0 < 40) target = 0;
    else {
      const el = pinId === "home" ? null : document.getElementById(pinId);
      if (el) {
        const abs = el.getBoundingClientRect().top + (window.scrollY || 0);
        target = Math.max(0, abs + pinOffset);
      }
    }
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    target = Math.max(0, Math.min(Math.round(target), max));
    try {
      if (window.__lenis && typeof window.__lenis.scrollTo === "function") {
        window.__lenis.scrollTo(target, { immediate: !!immediate, duration: immediate ? 0 : 0.01 });
      } else {
        window.scrollTo({ top: target, left: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
      }
    } catch (_) {
      window.scrollTo(0, target);
    }
  };

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en]").forEach(el => {
    const v = el.getAttribute(lang === "ar" ? "data-ar" : "data-en");
    if (v !== null) el.innerHTML = v;
  });
  if (langBtn) { langBtn.textContent = lang === "ar" ? "EN" : "AR"; langBtn.setAttribute("aria-label", t.lang); }
  menuBtn?.setAttribute("aria-label", t.menu);
  document.querySelectorAll(".arrow.prev").forEach(b => b.setAttribute("aria-label", t.prev));
  document.querySelectorAll(".arrow.next").forEach(b => b.setAttribute("aria-label", t.next));
  document.querySelectorAll(".dots button").forEach((b, i) => b.setAttribute("aria-label", t.slide(+b.dataset.n || i + 1)));
  document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
    const base = a.href.split("?")[0];
    a.href = `${base}?text=${encodeURIComponent(WA_TEXT[lang])}`;
  });
  store.set("tiamo-lang", lang);

  /* restore immediately + after layout/fonts/lenis settle */
  restoreScroll(true);
  requestAnimationFrame(() => {
    restoreScroll(true);
    try { window.__lenis && window.__lenis.resize && window.__lenis.resize(); } catch (_) {}
    restoreScroll(true);
  });
  [50, 120, 280, 500].forEach(ms => setTimeout(() => {
    try { window.__lenis && window.__lenis.resize && window.__lenis.resize(); } catch (_) {}
    restoreScroll(true);
    try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {}
    if (ms >= 500) window.__langScrollLock = false;
  }, ms));

  updateScrollOrbit(true);
  if (window.__langToastReady) {
    playUiSound("lang", { to: lang });
    showToast(
      lang === "ar" ? "العربية" : "English",
      lang === "ar" ? "تم التبديل إلى اللغة العربية" : "Switched to English",
      "success", 2600
    );
  }
  if (typeof window.__restaggerHero === "function") window.__restaggerHero();
};

/* ---------- Smart scroll orb ---------- */
const scrollOrbit = document.getElementById("scrollOrbit");
let orbitUp = null, ticking = false;
const pageProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? scrollY / max : 0;
};
function updateScrollOrbit(force = false) {
  if (!scrollOrbit) return;
  const up = pageProgress() > 0.5;               // second half of the page -> "go to top"
  if (!force && up === orbitUp) return;          // touch the DOM only when the state changes
  orbitUp = up;
  scrollOrbit.classList.toggle("is-up", up);
  const core = scrollOrbit.querySelector(".scroll-orbit-core");
  const label = scrollOrbit.querySelector(".scroll-orbit-label");
  if (core) core.textContent = up ? "⌃" : "⌄";
  scrollOrbit.setAttribute("aria-label", UI[isArabic() ? "ar" : "en"][up ? "up" : "down"]);
  if (label) {
    label.setAttribute("data-en", up ? "TOP" : "DOWN");
    label.setAttribute("data-ar", up ? "للأعلى" : "لأسفل");
    label.textContent = label.getAttribute(isArabic() ? "data-ar" : "data-en");
  }
}
scrollOrbit?.addEventListener("click", () => {
  window.__scrollOrbitDir = orbitUp ? "up" : "down";
  try { window.playScrollOrbitSound && window.playScrollOrbitSound(); } catch (_) {}
  window.__tmJumpUntil = performance.now() + 2200;
  window.scrollTo({ top: orbitUp ? 0 : document.documentElement.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
});
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateScrollOrbit(); ticking = false; });
}, { passive: true });
addEventListener("resize", () => updateScrollOrbit());

/* ---------- Mobile menu ---------- */
const closeMenu = () => {
  if (!nav?.classList.contains("open")) return;
  nav.classList.remove("open");
  menuBtn?.setAttribute("aria-expanded", "false");
};
menuBtn?.setAttribute("aria-expanded", "false");
menuBtn?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(!!open));
});
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

/* UI sounds: toolbar click = audio/nav.mp3 | scroll orbit = audio/scroll.mp3 (trimmed whoosh)
   Play immediately on gesture — no scheduled delay. Clone for reliable up/down overlap. ---------- */
(() => {
  let navSrc = null, scrollSrc = null;
  let lastNav = 0, lastScroll = 0;

  /* Scroll-orbit (up / down) sound LEVEL.
     A normal <audio> element can never go above volume 1.0 (the old 0.4 / 0.48 were already close to the usable
     range, so raising the number alone did nothing audible). The whoosh is therefore played through the Web Audio API,
     which can amplify. SCROLL_SOUND_LEVEL = how many times louder than the previous version (3 = about +9.5 dB).
     Change this single number to taste: 1 = exactly as before, 4 = very loud. A limiter prevents distortion. */
  const SCROLL_SOUND_LEVEL = 3;
  const SCROLL_BASE_VOL = { up: 0.48, down: 0.4 };   // the previous volumes
  let wa = null;   // { ctx, buf, out }

  const initWebAudio = () => {
    if (wa || location.protocol === "file:") return;   // opened from disk: browsers block decoding, plain <audio> fallback is used
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -4; limiter.knee.value = 0; limiter.ratio.value = 20;
      limiter.attack.value = 0.002; limiter.release.value = 0.12;
      limiter.connect(ctx.destination);
      wa = { ctx, buf: null, out: limiter };
      fetch("audio/scroll.mp3")
        .then(r => (r.ok ? r.arrayBuffer() : Promise.reject()))
        .then(ab => new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.catch) p.catch(rej); }))
        .then(buf => { if (wa) wa.buf = buf; })
        .catch(() => { /* fall back to <audio> */ });
    } catch (_) { wa = null; }
  };

  const playScrollBoosted = (dir) => {
    if (!wa || !wa.buf) return false;
    try {
      if (wa.ctx.state === "suspended") wa.ctx.resume();
      const src = wa.ctx.createBufferSource();
      src.buffer = wa.buf;
      src.playbackRate.value = dir === "up" ? 1.12 : 0.88;
      const g = wa.ctx.createGain();
      g.gain.value = SCROLL_BASE_VOL[dir] * SCROLL_SOUND_LEVEL;
      src.connect(g); g.connect(wa.out);
      src.start(0);
      return true;
    } catch (_) { return false; }
  };

  const play = (kind) => {
    try {
      const now = performance.now();
      if (kind === "nav") {
        if (now - lastNav < 90) return;
        lastNav = now;
        if (!navSrc) {
          navSrc = new Audio("audio/nav.mp3");
          navSrc.preload = "auto";
        }
        const a = navSrc.cloneNode();
        a.volume = 0.5;
        a.playbackRate = 1;
        const p = a.play();
        if (p && p.catch) p.catch(() => {});
        return;
      }
      // scroll whoosh (up = slightly brighter/faster, down = deeper)
      if (now - lastScroll < 100) return;
      lastScroll = now;
      if (!scrollSrc) {
        scrollSrc = new Audio("audio/scroll.mp3");
        scrollSrc.preload = "auto";
      }
      const dir = window.__scrollOrbitDir === "up" ? "up" : "down";
      if (!wa) initWebAudio();              // safety net if the first-touch preload never ran
      if (playScrollBoosted(dir)) return;   // amplified path (Web Audio)
      const a = scrollSrc.cloneNode();      // fallback: plain <audio> at the loudest value it allows
      a.playbackRate = dir === "up" ? 1.12 : 0.88;
      a.volume = Math.min(1, SCROLL_BASE_VOL[dir] * SCROLL_SOUND_LEVEL);
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
    } catch (_) {}
  };

  window.playNavSound = () => play("nav");
  window.playScrollOrbitSound = () => play("scroll");

  // Preload after first user gesture so first click is instant
  const warm = () => {
    try { initWebAudio(); if (wa && wa.ctx.state === "suspended") wa.ctx.resume(); } catch (_) {}
    try {
      if (!navSrc) { navSrc = new Audio("audio/nav.mp3"); navSrc.preload = "auto"; navSrc.load(); }
      if (!scrollSrc) { scrollSrc = new Audio("audio/scroll.mp3"); scrollSrc.preload = "auto"; scrollSrc.load(); }
    } catch (_) {}
    document.removeEventListener("pointerdown", warm, true);
  };
  document.addEventListener("pointerdown", warm, true);
})();

/* Fill About + Before/After so the next section never peeks in the first frame */
(() => {
  const headerH = () => {
    const h = document.querySelector(".site-header");
    return (h ? h.getBoundingClientRect().height : 68) + 28;
  };
  const fillSection = (id) => {
    const sec = document.getElementById(id);
    if (!sec || matchMedia("(max-width:900px)").matches) {
      if (sec) sec.style.paddingBottom = "";
      return;
    }
    // temporarily clear forced pad to measure content
    const prev = sec.style.paddingBottom;
    sec.style.paddingBottom = "0px";
    const top = sec.getBoundingClientRect().top + scrollY;
    const contentBottom = top + sec.offsetHeight; // without extra pad
    const needBottom = scrollY + innerHeight; // absolute Y of viewport bottom when section top is pinned
    // When pinned: scrollY ≈ top - headerH → viewport bottom ≈ top - headerH + innerHeight
    const targetEnd = top - headerH() + innerHeight;
    let pad = Math.ceil(targetEnd - contentBottom + 8);
    pad = Math.max(80, Math.min(pad, Math.floor(innerHeight * 0.55)));
    sec.style.paddingBottom = pad + "px";
  };
  const run = () => {
    fillSection("about");
    // Before & After keeps its own compact bottom spacing (CSS) - no forced fill any more
  };
  window.__fillAboutBA = run;
  if (document.readyState === "complete") setTimeout(run, 50);
  else addEventListener("load", () => setTimeout(run, 50));
  addEventListener("resize", () => {
    clearTimeout(window.__fillAboutBA_t);
    window.__fillAboutBA_t = setTimeout(run, 120);
  });
})();

/* Smart section scroll — equal title gap under nav; full-frame About / BA / Services */
(() => {
  const headerPad = () => {
    const h = document.querySelector(".site-header");
    // header + consistent gap so all section titles align under the bar
    return (h ? h.getBoundingClientRect().height : 68) + 28;
  };
  const scrollYTo = (y) => {
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const top = Math.max(0, Math.min(Math.round(y), max));
    if (Math.abs(top - (window.scrollY || 0)) > innerHeight * 0.9) window.__tmJumpUntil = performance.now() + 1500;   /* a menu jump flies past sections: they must not play their scroll sounds */
    if (window.__lenis && typeof window.__lenis.scrollTo === "function") {
      window.__lenis.scrollTo(top, { duration: 1.15, immediate: false });
    } else {
      scrollTo({ top, behavior: "smooth" });
    }
  };
  const absTop = (el) => el.getBoundingClientRect().top + scrollY;

  // Prefer kicker so "01 / ABOUT" lines up the same on every section
  const frameUnderHeader = (sec) => {
    if (!sec) return;
    const kicker = sec.querySelector(".section-kicker");
    const heading = sec.querySelector(".section-heading-scroll") || sec.querySelector(".section-title") || sec.querySelector("h2");
    const target = kicker || heading || sec;
    scrollYTo(absTop(target) - headerPad());
  };

  const frameServices = () => {
    const sec = document.getElementById("services");
    if (!sec) return;
    if (typeof window.__frameServices === "function" && document.getElementById("sv")) return window.__frameServices();   /* new Services scene: land with it pinned under the header */
    try { window.__servicesReset && window.__servicesReset(); } catch (_) {}
    /* Pin section so "02 / SERVICES" + title sit just under the nav — never under it */
    const kicker = sec.querySelector(".section-kicker") || sec.querySelector(".section-heading-scroll") || sec;
    scrollYTo(absTop(kicker) - headerPad());
    setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 400);
  };

  const frameBeforeAfter = () => {
    const sec = document.getElementById("beforeafter");
    if (!sec) return;
    try { window.__fillAboutBA && window.__fillAboutBA(); } catch (_) {}
    // Pin to the highest content (kicker or viewer) so the gallery is never clipped by the header
    const kicker = sec.querySelector(".section-kicker");
    const viewer = sec.querySelector(".ba-viewer") || sec.querySelector(".ba-layout");
    let topY = absTop(kicker || sec);
    if (viewer) topY = Math.min(topY, absTop(viewer));
    scrollYTo(topY - headerPad() - 8);
  };

  const frameAbout = () => {
    const sec = document.getElementById("about");
    if (!sec) return;
    try { window.__fillAboutBA && window.__fillAboutBA(); } catch (_) {}
    if (typeof window.__frameAbout === "function" && window.__frameAbout()) return;   /* pinned About: land where the two cards have met */
    const kicker = sec.querySelector(".section-kicker");
    // Sit a bit lower under the bar (user request)
    scrollYTo(absTop(kicker || sec) - headerPad() - 40);
  };

  const frameContact = () => {
    /* Contact is the last section: land with the Contact card where the framing script in index.html put it
       (scroll-margin-top = --contact-snap), no longer on Find Me (which is now pinned and has Brief after it) */
    const sec = document.getElementById("contact");
    if (!sec) return;
    const smt = parseFloat(getComputedStyle(sec).scrollMarginTop) || 0;
    const sp = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    scrollYTo(Math.max(0, absTop(sec) - smt - sp));
    setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 400);
  };

  const frameSection = (id) => {
    if (id === "findme" && typeof window.__frameFindMe === "function" && window.__frameFindMe()) return;   /* pinned Find Me: land with the cards fully open */
    if (id === "about") return frameAbout();
    if (id === "services") return frameServices();
    if (id === "beforeafter") return frameBeforeAfter();
    if (id === "contact") return frameContact();
    if (id === "brief" || id === "process") { const b = document.getElementById(id); if (b) { scrollYTo(absTop(b) + 2); setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 400); } return; }   /* pinned Start a Project scene: land on its first frame */
    if (id === "cinema") { const c = document.getElementById("cinema"); if (c) { scrollYTo(absTop(c) + 2); setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 400); } return; }
    if (id === "home") { scrollYTo(0); setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 350); return; }
    if (id === "work" && typeof window.__frameWork === "function" && document.getElementById("ws")) return window.__frameWork();   /* new Work stage: land with the stage pinned under the header */
    const el = document.getElementById(id);
    if (!el) return;
    frameUnderHeader(el);
    setTimeout(() => { try { window.__updateActiveNav && window.__updateActiveNav(); } catch (_) {} }, 400);
  };

  window.__frameSection = frameSection;   /* the side rail (story.js) calls the very same function */
  document.querySelectorAll("#nav a[href^='#']").forEach(a => {
    a.addEventListener("click", e => {
      const id = (a.getAttribute("href") || "").replace(/^#/, "");
      if (!id || (!document.getElementById(id) && id !== "home")) return;
      e.preventDefault();
      try { window.playNavSound && window.playNavSound(); } catch (_) {}
      history.pushState(null, "", "#" + id);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => frameSection(id), 30);
        });
      });
    }, true);
  });
})();


addEventListener("scroll", closeMenu, { passive: true });
document.addEventListener("click", e => {
  if (!nav?.contains(e.target) && !menuBtn?.contains(e.target)) closeMenu();
});

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const ro = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); ro.unobserve(e.target); }
  }), { threshold: 0.12 });
  revealEls.forEach(e => ro.observe(e));
} else {
  revealEls.forEach(e => e.classList.add("visible"));
}

const aboutPhoto = document.querySelector(".about-photo"), aboutSec = document.getElementById("about");
/* About photo + text are now driven by about-fx.js */

/* ---------- Missing assets: logo fallback + friendly placeholders ---------- */
document.querySelectorAll(".logo-img").forEach(img => {
  img.addEventListener("error", () => {
    const mark = document.createElement("span");
    mark.className = "logo-mark";
    mark.textContent = "TM";
    img.replaceWith(mark);
  }, { once: true });
});
document.querySelectorAll(".slides img").forEach(img => {
  img.addEventListener("error", () => img.closest("figure")?.classList.add("is-missing"), { once: true });
});

/* ---------- Sliders ---------- */
document.querySelectorAll(".slider").forEach(slider => {
  const track = slider.querySelector(".slides");
  let slides = [...slider.querySelectorAll(".slides>figure")];
  const prev = slider.querySelector(".prev"), next = slider.querySelector(".next"), dots = slider.querySelector(".dots");
  if (!track || !slides.length) return;

  let index = 0, hoverPaused = false, touchPaused = false, inView = true, timer = null, nearScreen = false;
  // Reel sliders (real <video> clips) do NOT use the fixed timer: each clip plays for its own length, then the "Reel previews" block below moves on
  const delay = slider.classList.contains("video-slider") && slider.querySelector("video") ? 2147000000 : (+slider.dataset.delay || 4000);
  const canPlay = () => !reduceMotion && slides.length > 1 && inView && !hoverPaused && !touchPaused && !document.hidden;

  slider.setAttribute("role", "region");
  slider.setAttribute("aria-roledescription", "carousel");
  slider.tabIndex = 0;

  const setBg = (slide, on) => {
    if (!on) { slide.style.removeProperty("--media-bg"); return; }
    const media = slide.querySelector("img");
    const src = media ? (media.currentSrc || media.src || "") : "";
    if (src) slide.style.setProperty("--media-bg", `url("${src.replace(/"/g, "%22")}")`);
  };

  const render = () => {
    const near = i => i === index || i === (index + 1) % slides.length || i === (index - 1 + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle("is-active", active);
      slide.toggleAttribute("inert", !active);          // hidden slides can't take focus
      slide.setAttribute("aria-hidden", String(!active));
      setBg(slide, nearScreen && near(i));              // blurred backdrop only for visible + neighbours, once the slider is near the screen
      // 3D carousel placement: signed shortest distance from the active slide (read by style.css)
      const n = slides.length;
      let off = i - index;
      if (off > n / 2) off -= n; else if (off < -n / 2) off += n;
      const c = Math.max(-2, Math.min(2, off));
      slide.style.setProperty("--o", c);
      slide.style.setProperty("--a", Math.abs(c));
      slide.style.setProperty("--v", Math.abs(c) <= 1 ? 1 : 0);
    });
    dots?.querySelectorAll("button").forEach((d, i) => {
      d.classList.toggle("active", i === index);
      i === index ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current");
    });
  };

  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => { stop(); if (canPlay()) timer = setInterval(() => { if (canPlay()) go(index + 1); }, delay); };

  function go(n, manual = false) {
    index = (n + slides.length) % slides.length;
    track.style.transform = `translate3d(${-index * 100}%,0,0)`;
    render();
    if (manual) play();
  }

  const buildDots = () => {
    if (!dots) return;
    dots.textContent = "";
    slides.forEach((_, i) => {
      const d = document.createElement("button");
      d.type = "button";
      d.dataset.n = i + 1;
      d.setAttribute("aria-label", UI[isArabic() ? "ar" : "en"].slide(i + 1));
      d.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); go(i, true); });
      dots.appendChild(d);
    });
  };
  buildDots();

  // New files discovered at run time (see "Gallery auto-slots") are added to the track, then this refreshes the slider
  slider.addEventListener("tm:refresh", () => {
    const current = slides[index];
    slides = [...slider.querySelectorAll(".slides>figure")];
    index = Math.max(0, slides.indexOf(current));
    buildDots();
    go(index);
  });

  prev?.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); go(index - 1, true); });
  next?.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); go(index + 1, true); });

  // Click on the tilted side cards (outer edges of the stage) to move to them
  slider.addEventListener("click", e => {
    if (slides.length < 2 || e.target.closest("a,button,.dots")) return;
    const r = slider.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x < 0.15) go(index - 1, true); else if (x > 0.85) go(index + 1, true);
  });

  // Hover pause only for real mouse pointers (touch devices emit fake mouseenter events)
  slider.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hoverPaused = true; play(); } });
  slider.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hoverPaused = false; play(); } });
  slider.addEventListener("focusin", () => { hoverPaused = true; play(); });
  slider.addEventListener("focusout", () => { hoverPaused = false; play(); });

  // Keyboard: ← → move between slides (direction-aware is unnecessary: slider is always LTR)
  slider.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1, true); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); go(index - 1, true); }
  });

  // Touch swipe: horizontal gestures only, so vertical page scroll never changes slides
  let tx = null, ty = null;
  slider.addEventListener("touchstart", e => {
    tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; touchPaused = true;
  }, { passive: true });
  slider.addEventListener("touchend", e => {
    if (tx !== null) {
      const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) go(index + (dx < 0 ? 1 : -1), true);
    }
    tx = ty = null; touchPaused = false; play();
  }, { passive: true });
  slider.addEventListener("touchcancel", () => { tx = ty = null; touchPaused = false; play(); }, { passive: true });

  // Don't animate offscreen sliders or hidden tabs; also wait until the slider is one viewport away before fetching its pictures
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => { inView = es[0].isIntersecting; play(); }, { threshold: 0.2 }).observe(slider);
    const nio = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { nio.disconnect(); nearScreen = true; render(); } }, { rootMargin: "100% 0px" });
    nio.observe(slider);
  } else { nearScreen = true; }
  document.addEventListener("visibilitychange", play);

  go(0);
  play();
});

/* ---------- Lightbox (gallery nav like AI Creation) ---------- */
const lightbox = document.getElementById("mediaLightbox");
const image = document.getElementById("lightboxImage");
const closeBtn = document.querySelector(".lightbox-close");
const lbPrev = document.querySelector(".lightbox-prev");
const lbNext = document.querySelector(".lightbox-next");
const lbCount = document.getElementById("lightboxCount");
let lastTrigger = null;
let lbItems = [];
let lbIndex = 0;

let _openSoundAt = 0;
const playOpenSound = () => {
  try {
    const now = performance.now();
    if (now - _openSoundAt < 280) return; // prevent rapid double-fire
    _openSoundAt = now;
    if (!window.__openAudio) {
      window.__openAudio = new Audio("audio/open.mp3");
      window.__openAudio.preload = "auto";
      window.__openAudio.volume = 0.55;
    }
    const a = window.__openAudio;
    a.pause();
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  } catch (_) {}
};
window.playOpenSound = playOpenSound;

const closeLightbox = () => {
  if (!lightbox?.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  image?.removeAttribute("src");
  if (lbCount) lbCount.textContent = "";
  lastTrigger?.focus?.();
  lastTrigger = null;
  lbItems = [];
  lbIndex = 0;
};

const showLb = (i, withSound = false) => {
  if (!lbItems.length || !image) return;
  lbIndex = (i + lbItems.length) % lbItems.length;
  const it = lbItems[lbIndex];
  image.classList.add("lb-swap");
  setTimeout(() => {
    image.src = it.src;
    image.alt = it.alt;
    image.classList.remove("lb-swap");
  }, 140);
  if (lbCount) {
    lbCount.textContent = String(lbIndex + 1).padStart(2, "0") + " / " + String(lbItems.length).padStart(2, "0");
  }
  if (withSound) playOpenSound();
};

const collectGallery = btn => {
  const card = btn.closest(".gallery-card");
  const scope = card || document.getElementById("work") || document;
  const nodes = [...scope.querySelectorAll(".media-open")].filter(b => {
    const s = b.dataset.full || b.querySelector("img")?.src;
    return !!s;
  });
  return nodes.map(b => ({
    src: b.dataset.full || b.querySelector("img")?.src,
    alt: b.querySelector("img")?.alt || "Tiamo Mohamad artwork",
    el: b
  }));
};

const openImage = btn => {
  const src = btn.dataset.full || btn.querySelector("img")?.src;
  if (!src || !lightbox || !image) return;
  // already open on this image → ignore (stops double handler)
  if (lightbox.classList.contains("open") && lastTrigger === btn) return;
  lastTrigger = btn;
  lbItems = collectGallery(btn);
  lbIndex = Math.max(0, lbItems.findIndex(it => it.el === btn || it.src === src));
  if (lbIndex < 0) lbIndex = 0;
  if (!lbItems.length) {
    lbItems = [{ src, alt: btn.querySelector("img")?.alt || "Tiamo Mohamad artwork", el: btn }];
    lbIndex = 0;
  }
  image.src = lbItems[lbIndex].src;
  image.alt = lbItems[lbIndex].alt;
  image.classList.remove("lb-swap");
  if (lbCount) {
    lbCount.textContent = String(lbIndex + 1).padStart(2, "0") + " / " + String(lbItems.length).padStart(2, "0");
  }
  const multi = lbItems.length > 1;
  if (lbPrev) lbPrev.style.display = multi ? "" : "none";
  if (lbNext) lbNext.style.display = multi ? "" : "none";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  playOpenSound();
  setTimeout(() => closeBtn?.focus(), 60);
};

// Event delegation so auto-slot images also open
document.addEventListener("click", e => {
  const btn = e.target.closest?.(".media-open");
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  openImage(btn);
});

lbPrev?.addEventListener("click", e => { e.stopPropagation(); showLb(lbIndex - 1, true); });
lbNext?.addEventListener("click", e => { e.stopPropagation(); showLb(lbIndex + 1, true); });

lightbox?.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
closeBtn?.addEventListener("click", closeLightbox);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeLightbox(); closeMenu(); }
  if (!lightbox?.classList.contains("open")) return;
  if (e.key === "ArrowRight") { e.preventDefault(); showLb(lbIndex + 1, true); }
  if (e.key === "ArrowLeft") { e.preventDefault(); showLb(lbIndex - 1, true); }
  if (e.key === "Tab") { e.preventDefault(); closeBtn?.focus(); }
});

// Swipe on lightbox (mobile)
let lbTouchX = 0;
lightbox?.addEventListener("touchstart", e => { lbTouchX = e.touches[0].clientX; }, { passive: true });
lightbox?.addEventListener("touchend", e => {
  if (!lightbox.classList.contains("open")) return;
  const d = e.changedTouches[0].clientX - lbTouchX;
  if (Math.abs(d) > 50) showLb(lbIndex + (d < 0 ? 1 : -1), true);
}, { passive: true });

/* ---------- Gallery auto-slots: up to 30 files per gallery, invisible until the file exists ----------
   Just upload the picture into /images/ using the gallery's NAME + NUMBER and it appears by itself
   (counter, dots and 3D carousel update automatically). Nothing is shown for numbers that do not exist.

     Photo Manipulation       images/pm1.jpg ... images/pm30.jpg
     Advertising & Design     images/project1.jpg ... images/project30.jpg

   Accepted formats are listed in "exts" (jpg / png / webp). Cinematic Reels and VFX are video slides in index.html, not auto-slots.
   The page looks a few numbers ahead (GAP) of the last file it finds, so keep numbers roughly consecutive.
   REEL_LINKS below only applies to picture slides of the auto-slot galleries (none needs it right now); a slide without an entry opens the Facebook profile. ---------- */
const GALLERY_AUTO = [
  { card: 0, prefix: "images/pm",        exts: ["jpg", "png", "webp"],        alt: "Photo manipulation" },
  // Cinematic Reels + VFX are explicit <video> slides in index.html now (folders Cinematic/ and VFX/) - no image probing for them.
  { card: 2, prefix: "images/project",   exts: ["jpg", "png", "webp"],        alt: "Advertising project" }
];
const MAX_SLIDES = 30;          // per gallery
const GAP = 4;                  // how many missing numbers in a row are tolerated
const REEL_FALLBACK = "https://www.facebook.com/tiamo.mohamad/";
const REEL_LINKS = {
  // Optional: map an auto-slot picture to its reel, e.g.  "project3": "https://www.facebook.com/reel/XXXXXXXXXXXXXXX",
};
(() => {
  const cards = [...document.querySelectorAll(".gallery-card")];
  const numOf = src => { const m = /(\d*)\.[a-z0-9]+(?:\?.*)?$/i.exec(src || ""); return m && m[1] ? +m[1] : 0; };
  const probe = url => new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth > 0); im.onerror = () => res(false); im.src = url; });

  const makeSlide = (cfg, hit) => {
    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.src = hit.url; img.alt = cfg.alt + " " + hit.n; img.decoding = "async";
    if (cfg.reel) {
      const link = REEL_LINKS[cfg.prefix.split("/").pop() + hit.n] || REEL_FALLBACK;
      fig.className = "video-frame";
      const a = document.createElement("a");
      a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", "Watch reel " + hit.n);
      const play = document.createElement("i"); play.textContent = "▶";
      const strong = document.createElement("strong");
      strong.dataset.en = "WATCH REEL"; strong.dataset.ar = "شاهد الريل"; strong.textContent = isArabic() ? "شاهد الريل" : "WATCH REEL";
      a.append(img, play, strong); fig.appendChild(a);
    } else {
      const btn = document.createElement("button");
      btn.className = "media-open"; btn.type = "button"; btn.dataset.full = hit.url; btn.setAttribute("aria-label", "Open photo");
      btn.appendChild(img);
      /* click handled by document delegation on .media-open */
      fig.appendChild(btn);
    }
    return fig;
  };

  const discover = async cfg => {
    const card = cards[cfg.card], slider = card && card.querySelector(".slider"), track = slider && slider.querySelector(".slides");
    if (!track) return;
    const figs = [...track.querySelectorAll(":scope > figure")];
    const tried = new Set(figs.map(f => numOf(f.querySelector("img")?.getAttribute("src"))));
    let total = figs.length, limit = Math.max(0, ...tried) + GAP;
    const hits = [];
    while (total < MAX_SLIDES) {
      const batch = [];
      for (let n = 1; n <= Math.min(limit, MAX_SLIDES); n++) if (!tried.has(n)) batch.push(n);
      if (!batch.length) break;
      batch.forEach(n => tried.add(n));
      const res = await Promise.all(batch.map(async n => {
        const ok = await Promise.all(cfg.exts.map(ext => probe(cfg.prefix + n + "." + ext)));
        const k = ok.indexOf(true);
        return k < 0 ? null : { n, url: cfg.prefix + n + "." + cfg.exts[k] };
      }));
      const found = res.filter(Boolean);
      if (!found.length) break;
      found.forEach(h => { if (total < MAX_SLIDES) { hits.push(h); total++; } });
      limit = Math.max(limit, ...found.map(h => h.n)) + GAP;
    }
    if (!hits.length) return;
    hits.sort((a, b) => a.n - b.n).forEach(hit => {                 // keep numeric order
      const fig = makeSlide(cfg, hit);
      const after = [...track.querySelectorAll(":scope > figure")].find(f => numOf(f.querySelector("img")?.getAttribute("src")) > hit.n);
      after ? track.insertBefore(fig, after) : track.appendChild(fig);
    });
    slider.dispatchEvent(new Event("tm:refresh"));
  };

  const runAll = () => GALLERY_AUTO.forEach(cfg => { discover(cfg).catch(() => {}); });
  const grid = document.querySelector(".gallery-grid");
  if (grid && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); runAll(); } }, { rootMargin: "100% 0px" });
    io.observe(grid);
  } else runAll();
})();

/* ---------- Cursor glow ---------- */
const glow = document.querySelector(".cursor-glow");
if (glow && matchMedia("(pointer:fine)").matches) {
  let gx = 0, gy = 0, gf = false;
  addEventListener("pointermove", e => {
    gx = e.clientX; gy = e.clientY;
    if (gf) return;
    gf = true;
    requestAnimationFrame(() => {
      glow.style.transform = `translate(${gx}px,${gy}px) translate(-50%,-50%)`;
      glow.style.opacity = "1";
      gf = false;
    });
  }, { passive: true });
}

/* ---------- Particles ---------- */
const canvas = document.getElementById("particles"), ctx = canvas?.getContext("2d");
if (canvas && ctx && !reduceMotion) {
  let p = [], lastW = 0, raf = 0, resizeT = 0, started = false;
  const build = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    p = Array.from({ length: Math.min(28, Math.floor(innerWidth / 40)) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 1.3 + .3, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18
    }));
    lastW = innerWidth;
  };
  const draw = () => {
    if (!started) return;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(181,140,255,.45)";
    p.forEach(a => {
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > innerWidth) a.vx *= -1;
      if (a.y < 0 || a.y > innerHeight) a.vy *= -1;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  };
  const startParticles = () => {
    if (started) return;
    started = true;
    build();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };
  window.__startMainParticles = startParticles;
  // If no enter gate (or already entered), start soon
  if (!document.getElementById("enterGate") || !document.body.classList.contains("gate-locked")) {
    // slight delay so first paint wins
    setTimeout(startParticles, 120);
  }
  addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { if (started && innerWidth !== lastW) build(); }, 150);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (started) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  });
}

/* ---------- About text entrance + title-first reveal (Services / Work) ---------- */
{
  const aboutSection = document.getElementById("about");
  if (aboutSection) {
    // same trigger as the photo, so text (from the left) and photo (from the right) meet together
    aboutSection.classList.add("about-in");   /* About animation is handled by about-fx.js */
  }
  ["services", "work", "beforeafter"].forEach(id => {
    const sec = document.getElementById(id);
    const head = sec && sec.querySelector(".section-title, .ba-copy");
    if (!sec || !head) return;
    if (!("IntersectionObserver" in window)) { sec.classList.add("title-in"); return; }
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { sec.classList.add("title-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
    io.observe(head);
  });
}

/* ---------- Music orb: click the TM sphere to play / pause (loaded only on first click) ---------- */
{
  const orb = document.getElementById("tmOrb");
  if (orb) {
    const hint = document.querySelector(".core-hint");
    const mini = document.getElementById("tmMini");
    const eqBars = [...orb.querySelectorAll(".ico-eq i")];
    const miniBars = mini ? [...mini.querySelectorAll(".mm-eq i")] : [];
    const SRC = "audio/theme.mp3", VOL = 0.4;
    const canFFT = /^https?:$/.test(location.protocol);   // analyser needs a same-origin (http/https) source
    const BINS = [0, 2, 4, 7, 12], MINI_BINS = [1, 3, 6, 10];
    const MSG = { en: { play: "Play music", pause: "Pause music" }, ar: { play: "تشغيل الموسيقى", pause: "إيقاف الموسيقى" } };
    let audio = null, ctx = null, analyser = null, gain = null, data = null;
    const M = window.__tmMusic = { playing: false, data: null, beat: 0 };   // read by the hero medallion (tm-intro.js)
    let playing = false, token = 0, raf = 0, fadeT = 0, beatS = 0, avgB = 0, orbVisible = true, hinted = false;
    const mean = new Float32Array(BINS.length + MINI_BINS.length).fill(0.5);   // per-bar running average (keeps bars lively on loud or quiet tracks)

    const labels = () => {
      const m = MSG[isArabic() ? "ar" : "en"];
      orb.setAttribute("aria-label", playing ? m.pause : m.play);
      if (mini) mini.setAttribute("aria-label", m.pause);
    };
    const syncMini = () => {
      if (!mini) return;
      const show = playing && !orbVisible;
      mini.classList.toggle("show", show);
      mini.tabIndex = show ? 0 : -1;
    };
    const hideHint = () => { hinted = true; hint && hint.classList.remove("show"); };
    const setUI = on => {
      playing = on; M.playing = on; if (!on) { M.beat = 0; M.data = null; }
      orb.classList.toggle("is-playing", on);
      orb.setAttribute("aria-pressed", on ? "true" : "false");
      if (!on) {
        orb.classList.remove("is-buffering");
        orb.style.removeProperty("--beat"); orb.style.removeProperty("--sway"); orb.style.removeProperty("--spin");
        if (mini) {
          mini.classList.remove("is-live");
          mini.style.removeProperty("--beat"); mini.style.removeProperty("--sway"); mini.style.removeProperty("--spin");
        }
        eqBars.concat(miniBars).forEach(b => (b.style.transform = ""));
      }
      const noFFT = on && !analyser;
      orb.classList.toggle("no-fft", noFFT);
      mini && mini.classList.toggle("no-fft", noFFT);
      labels(); syncMini();
      if (on) hideHint();
    };

    const ensureAudio = () => {
      if (audio) return;
      audio = new Audio();
      audio.preload = "auto"; audio.loop = true; audio.src = SRC;
      audio.setAttribute("playsinline", "");
      audio.addEventListener("waiting", () => playing && orb.classList.add("is-buffering"));
      audio.addEventListener("playing", () => orb.classList.remove("is-buffering"));
      audio.addEventListener("error", () => { console.warn("Music file not found:", SRC); setUI(false); });
    };
    const ensureGraph = () => {
      if (ctx || !canFFT) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
        const src = ctx.createMediaElementSource(audio);
        analyser = ctx.createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.6; analyser.minDecibels = -90; analyser.maxDecibels = -6;
        gain = ctx.createGain(); gain.gain.value = 0;
        src.connect(analyser); analyser.connect(gain); gain.connect(ctx.destination);
        data = new Uint8Array(analyser.frequencyBinCount);
      } catch (e) { ctx = analyser = gain = data = null; }
    };
    const setLevel = (to, ms) => {
      if (gain) {
        const t = ctx.currentTime;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(gain.gain.value, t);
        gain.gain.linearRampToValueAtTime(to, t + ms / 1000);
      } else {
        clearInterval(fadeT);
        const from = audio.volume, steps = Math.max(1, Math.round(ms / 40));
        let i = 0;
        fadeT = setInterval(() => {
          i++; audio.volume = Math.min(1, Math.max(0, from + (to - from) * i / steps));
          if (i >= steps) clearInterval(fadeT);
        }, 40);
      }
    };

    const cur = new Float32Array(BINS.length + MINI_BINS.length).fill(0.3);   // smoothed bar heights (no flicker)
    const tick = () => {
      if (!playing || !analyser) return;
      analyser.getByteFrequencyData(data);
      const level = (bin, i, floor) => {               // relative to the bar's own recent average, then eased
        const v = data[bin] / 255;
        mean[i] += (v - mean[i]) * 0.04;
        const target = Math.max(floor, Math.min(1, 0.5 + (v - mean[i]) * 2.4 + (v - 0.5) * 0.3));
        cur[i] += (target - cur[i]) * (target > cur[i] ? 0.5 : 0.13);
        return cur[i];
      };
      for (let k = 0; k < eqBars.length; k++) eqBars[k].style.transform = "scaleY(" + level(BINS[k], k, 0.24).toFixed(3) + ")";
      const miniOn = mini && mini.classList.contains("show");
      for (let k = 0; k < miniBars.length; k++) {
        const s = level(MINI_BINS[k], BINS.length + k, 0.3);
        if (miniOn) miniBars[k].style.transform = "scaleY(" + s.toFixed(3) + ")";
      }
      const bass = (data[0] + data[1] + data[2]) / (3 * 255);
      const mid = (data[6] + data[8] + data[10]) / (3 * 255);
      const high = (data[16] + data[20] + data[24]) / (3 * 255);
      avgB = avgB < 0 ? bass : avgB + (bass - avgB) * 0.05;
      const hit = Math.max(0, Math.min(1, (bass - avgB) * 4.5));
      beatS = Math.max(hit, beatS * 0.88);                               // instant attack, quick release (v1 feel)
      // elegant ↔ cheerful dance: sway + micro spin from mid/high, scaled by beat
      const sway = (mid - 0.35) * 10 + (beatS - 0.2) * 6;
      const spin = (high - 0.3) * 8 + (mid - 0.35) * 5;
      const swayV = (Math.max(-7, Math.min(7, sway))).toFixed(2);
      const spinV = (Math.max(-5, Math.min(5, spin))).toFixed(2);
      const beatV = beatS.toFixed(3);
      M.data = data; M.beat = beatS;
      orb.style.setProperty("--beat", beatV);
      orb.style.setProperty("--sway", swayV);
      orb.style.setProperty("--spin", spinV);
      if (mini && miniOn) {
        mini.style.setProperty("--beat", beatV);
        mini.style.setProperty("--sway", swayV);
        mini.style.setProperty("--spin", spinV);
        mini.classList.add("is-live");
      }
      raf = requestAnimationFrame(tick);
    };
    const startViz = () => { avgB = -1; cancelAnimationFrame(raf); if (analyser) raf = requestAnimationFrame(tick); };

    const start = async () => {
      const my = ++token;
      ensureAudio(); ensureGraph();
      audio.volume = gain ? 1 : 0;
      setUI(true);
      try {
        if (ctx && ctx.state === "suspended") await ctx.resume();
        await audio.play();
      } catch (e) { if (my === token) setUI(false); return; }
      if (my !== token) return;
      setLevel(VOL, 1400);
      startViz();
    };
    const stop = (ms = 800) => {
      const my = ++token;
      setUI(false); cancelAnimationFrame(raf);
      if (!audio) return;
      setLevel(0, ms);
      setTimeout(() => { if (token === my && audio) audio.pause(); }, ms + 60);
    };
    const toggle = () => (playing ? stop() : start());

    orb.addEventListener("click", toggle);
    orb.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    mini && mini.addEventListener("click", () => stop());
    document.addEventListener("visibilitychange", () => { if (document.hidden && playing) stop(600); });
    new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => es.forEach(e => { orbVisible = e.isIntersecting; syncMini(); }), { threshold: 0.2 }).observe(orb);
    }
    // one-time "tap" hint: appears shortly after load, fades by itself, disappears on first click
    if (hint) {
      setTimeout(() => { if (!hinted && !playing) hint.classList.add("show"); }, 1600);
      setTimeout(() => { if (!playing) hint.classList.remove("show"); }, 14000);
    }
    labels();
  }
}

/* ---------- Init ---------- */
const saved = store.get("tiamo-lang");
const initial = saved === "ar" || saved === "en" ? saved : ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
langBtn?.addEventListener("click", () => setLanguage(isArabic() ? "en" : "ar"));
setLanguage(initial);
updateScrollOrbit(true);
})();


/* ---------- Scroll-reactive section headings (Services / Selected Work) ----------
   Velocity-driven: every frame we measure how far the page actually moved.
   - scrolling down  -> heading is pushed UP and leads the cards
   - scrolling up    -> the motion reverses
   - scrolling stops -> velocity decays and the heading glides back to its place
   Only the heading wrapper is transformed, so card hover effects stay independent. ---------- */
(() => {
  const items = ["services", "work", "beforeafter"]
    .map(id => document.getElementById(id))
    .filter(Boolean)
    .map(section => ({ section, heading: section.querySelector(".section-heading-scroll"), current: 0, max: section.id === "beforeafter" ? 76 : 56 }))
    .filter(item => item.heading);
  if (!items.length) return;

  const GAIN      = 2.0;     // px of shift per px of scroll speed (per frame)
  const FOLLOW    = 0.22;    // how quickly the heading follows its target (0-1)
  const DECAY     = 0.86;    // how quickly speed fades once scrolling stops
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  let lastY = window.scrollY || 0;
  let vel = 0;               // smoothed signed scroll speed (+ down, - up)
  let raf = 0;

  // 0..1 : how much of the section is on screen (fades the effect in/out at the edges)
  const presence = rect => {
    const vh = window.innerHeight || 800;
    const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
    if (visible <= 0) return 0;
    return clamp(visible / Math.min(rect.height || vh, vh * 0.6), 0, 1);
  };

  let lastT = 0;
  const frame = now => {
    const dt = clamp(lastT ? now - lastT : 16.7, 8, 50) / 16.7;   // frame-rate independent (60/90/120 Hz alike)
    lastT = now;
    const y = window.scrollY || 0;
    const dy = (y - lastY) / dt;
    lastY = y;

    // blend the new movement in, otherwise let the old speed fade out
    vel = Math.abs(dy) > 0.01 ? vel * 0.55 + dy * 0.45 : vel * Math.pow(DECAY, dt);
    if (Math.abs(vel) < 0.02) vel = 0;

    const follow = 1 - Math.pow(1 - FOLLOW, dt);
    let moving = vel !== 0;
    items.forEach(item => {
      const p = presence(item.section.getBoundingClientRect());
      const target = clamp(-vel * GAIN, -item.max, item.max) * p;   // down => negative => up
      item.current += (target - item.current) * follow;
      if (Math.abs(item.current) < 0.03 && target === 0) item.current = 0;
      if (item.current !== 0) moving = true;
      item.heading.style.setProperty("--tm-scroll-shift", item.current.toFixed(2) + "px");
    });

    if (moving) raf = requestAnimationFrame(frame); else { raf = 0; lastT = 0; }
  };

  const kick = () => { if (!raf) { lastT = 0; raf = requestAnimationFrame(frame); } };   // lastY is kept from the previous frame so the very first movement is measured

  addEventListener("scroll", kick, { passive: true });
  addEventListener("wheel", kick, { passive: true });
  addEventListener("touchmove", kick, { passive: true });
  addEventListener("resize", kick, { passive: true });
  document.addEventListener("visibilitychange", () => { vel = 0; kick(); });
})();

/* ---------- Before / After (portrait) ----------
   Works with placeholders until real images exist: images/ba1-before.jpg + ba1-after.jpg (also ba2, ba3).
   Pairs whose files are missing are skipped; one valid pair = no thumbnails; 2+ = thumbnail switcher. ---------- */
(() => {
  const root = document.getElementById("beforeafter");
  const stage = root && root.querySelector(".ba-stage");
  if (!stage) return;
  const card = root.querySelector(".ba-card");
  const range = stage.querySelector(".ba-range");
  const tagB = stage.querySelector(".ba-tag-before");
  const tagA = stage.querySelector(".ba-tag-after");
  const imgB = stage.querySelector(".ba-img-before");
  const imgA = stage.querySelector(".ba-img-after");
  const thumbsWrap = root.querySelector(".ba-thumbs");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let p = 50, sweepRaf = 0, touched = false, dragging = false;

  const setP = v => {
    p = clamp(v, 0, 100);
    stage.style.setProperty("--p", p.toFixed(2));
    range.value = Math.round(p);
    tagB.classList.toggle("is-off", p < 16);
    tagA.classList.toggle("is-off", p > 84);
  };

  /* auto-sweep: glides through the given positions, then stops where the last one is */
  const stopSweep = () => { if (sweepRaf) { cancelAnimationFrame(sweepRaf); sweepRaf = 0; } };
  const sweep = (path, seg = 850) => {
    stopSweep();
    let i = 0, from = p, start = performance.now();
    const step = now => {
      const t = clamp((now - start) / seg, 0, 1);
      setP(from + (path[i] - from) * ease(t));
      if (t >= 1) {
        i++;
        if (i >= path.length) { sweepRaf = 0; return; }
        from = path[i - 1];
        start = now;
      }
      sweepRaf = requestAnimationFrame(step);
    };
    sweepRaf = requestAnimationFrame(step);
  };

  const markTouched = () => {
    if (!touched) { touched = true; stage.classList.add("touched"); }
    if (typeof scrubRaf !== "undefined" && scrubRaf) { cancelAnimationFrame(scrubRaf); scrubRaf = 0; }
    stopSweep();
  };

  /* pointer: drag anywhere on the frame; vertical swipes still scroll the page (touch-action: pan-y) */
  const fromEvent = e => {
    const r = stage.getBoundingClientRect();
    setP(((e.clientX - r.left) / r.width) * 100);
  };
  stage.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    markTouched();
    dragging = true;
    stage.classList.add("is-dragging");
    if (stage.setPointerCapture) { try { stage.setPointerCapture(e.pointerId); } catch (_) {} }
    if (e.pointerType === "mouse") fromEvent(e);
  });
  stage.addEventListener("pointermove", e => { if (dragging) fromEvent(e); });
  const endDrag = () => { dragging = false; stage.classList.remove("is-dragging"); };
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(n => stage.addEventListener(n, endDrag));

  /* keyboard / assistive tech via the hidden range input */
  range.addEventListener("input", () => { markTouched(); setP(+range.value); });
  range.addEventListener("keydown", e => {
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    if (step) { e.preventDefault(); markTouched(); setP(p + step); }
    else if (e.key === "Home") { e.preventDefault(); markTouched(); setP(0); }
    else if (e.key === "End") { e.preventDefault(); markTouched(); setP(100); }
  });

  /* soft 3D tilt (mouse only) */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    card.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || dragging) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.classList.add("is-tilting");
      card.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
      card.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }

  /* scroll-linked reveal: while the frame travels up the screen the line glides from BEFORE (right edge)
     to AFTER, settling at 50%. Fully reversible with scrolling; ends for good at the first touch/drag/key. */
  let scrubTarget = 100, scrubRaf = 0;
  const scrubProgress = () => {
    const r = stage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const start = vh * 0.96;                      // frame top at the bottom edge  -> 0
    const end = (vh - r.height) / 2;              // frame centred                 -> 1
    return clamp((start - r.top) / Math.max(1, start - end), 0, 1);
  };
  const scrubTo = t => (t < 0.55 ? 100 - 84 * ease(t / 0.55) : 16 + 34 * ease((t - 0.55) / 0.45));
  const scrubStep = () => {
    scrubRaf = 0;
    if (touched) return;
    const d = scrubTarget - p;
    if (Math.abs(d) < 0.08) { setP(scrubTarget); return; }
    setP(p + d * 0.16);
    scrubRaf = requestAnimationFrame(scrubStep);
  };
  const onScrub = () => {
    if (touched) return;
    scrubTarget = scrubTo(scrubProgress());
    if (!scrubRaf) scrubRaf = requestAnimationFrame(scrubStep);
  };
  addEventListener("scroll", onScrub, { passive: true });
  addEventListener("resize", onScrub, { passive: true });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); stage.classList.add("is-in"); }
    }, { threshold: .35 });
    io.observe(stage);
  } else { stage.classList.add("is-in"); }

  /* images: use only pairs whose two files really exist; otherwise keep the elegant placeholders */
  const probe = src => {
    if (!src) return Promise.resolve(false);
    const viaImage = () => new Promise(res => { const im = new Image(); im.onload = () => res(true); im.onerror = () => res(false); im.src = src; });
    if (!("fetch" in window) || location.protocol === "file:") return viaImage();
    return fetch(src, { method: "HEAD" }).then(r => r.ok, viaImage);   // HEAD: checks the file without downloading it
  };
  const thumbs = thumbsWrap ? Array.from(thumbsWrap.querySelectorAll(".ba-thumb")) : [];
  let current = null, busy = false;

  const apply = pair => {
    imgB.src = pair.before;
    imgA.src = pair.after;
    stage.classList.add("has-img");
    thumbs.forEach(t => t.classList.toggle("is-active", t === pair.el));
    current = pair;
    if (typeof updatePager === "function") updatePager();
    if (typeof centerActive === "function") centerActive(!!thumbsWrap && thumbsWrap.classList.contains("is-settled"));
  };
  const switchTo = pair => {
    if (busy || pair === current) return;
    busy = true;
    stage.classList.add("is-switching");
    stage.classList.remove("has-img");
    setTimeout(() => {
      apply(pair);
      requestAnimationFrame(() => {
        stage.classList.remove("is-switching");
        markTouched();
        sweep([55, 28, 50], 720);
        busy = false;
      });
    }, 260);
  };

  const BA_MAX = 30, BA_GAP = 4, BA_EXTS = ["jpg", "png", "webp"];
  const ok = [];
  const baNum = el => +((/ba(\d+)-before/.exec(el.dataset.before || "") || [])[1]) || 0;
  const pad2 = n => String(n).padStart(2, "0");
  const arUI = () => document.documentElement.lang === "ar";

  /* pager: ‹ 05 / 20 › */
  let pager = null, pgPrev = null, pgNext = null, pgNum = null;
  if (thumbsWrap) {
    pager = document.createElement("div");
    pager.className = "ba-pager";
    pager.setAttribute("role", "group");
    pgPrev = document.createElement("button"); pgPrev.type = "button"; pgPrev.className = "ba-pg-btn"; pgPrev.textContent = "‹";
    pgNext = document.createElement("button"); pgNext.type = "button"; pgNext.className = "ba-pg-btn"; pgNext.textContent = "›";
    pgNum = document.createElement("span"); pgNum.className = "ba-pg-num";
    pager.append(pgPrev, pgNum, pgNext);
    thumbsWrap.after(pager);
  }
  const ordered = () => (thumbsWrap ? [...thumbsWrap.querySelectorAll(".ba-thumb")].map(el => el._pair).filter(Boolean) : []);
  const pagerLabels = () => {
    if (!pager) return;
    pager.setAttribute("aria-label", arUI() ? "التنقل بين الصور" : "Browse pairs");
    pgPrev.setAttribute("aria-label", arUI() ? "السابق" : "Previous pair");
    pgNext.setAttribute("aria-label", arUI() ? "التالي" : "Next pair");
  };
  const updatePager = () => {
    if (!pager) return;
    const list = ordered(), i = Math.max(0, list.indexOf(current));
    pager.classList.toggle("show", list.length > 1);
    pgNum.innerHTML = "<b>" + pad2(i + 1) + "</b> / " + pad2(list.length);
  };
  const stepPair = d => {
    const list = ordered();
    if (list.length < 2) return;
    const i = Math.max(0, list.indexOf(current));
    switchTo(list[(i + d + list.length) % list.length]);
  };
  if (pager) {
    pgPrev.addEventListener("click", () => stepPair(-1));
    pgNext.addEventListener("click", () => stepPair(1));
    pagerLabels();
    new MutationObserver(pagerLabels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  /* film strip: one row of thumbnails; with many pairs it scrolls (drag, swipe, pager) and keeps the active pair centred */
  const centerActive = smooth => {
    if (!thumbsWrap || !current) return;
    const el = current.el, w = thumbsWrap;
    const left = el.offsetLeft - (w.clientWidth - el.offsetWidth) / 2;
    if (w.scrollWidth > w.clientWidth + 2) w.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };
  const layoutStrip = () => {
    if (!thumbsWrap) return;
    thumbsWrap.classList.toggle("is-scroll", thumbsWrap.scrollWidth > thumbsWrap.clientWidth + 2);
  };

  /* thumbnails load lazily (when the strip is near the screen): optional images/ba5-thumb.jpg, otherwise the "after" photo */
  let thumbsNear = false;
  const paint = async el => {
    const pair = el._pair;
    if (!pair || el.style.backgroundImage) return;
    const base = pair.after.replace(/-after\.[a-z0-9]+$/i, "-thumb");
    const t = await firstOf(base, ["jpg"]);                 // optional tiny thumbnail: images/ba5-thumb.jpg
    if (!el.style.backgroundImage) el.style.backgroundImage = `url("${t || pair.after}")`;
  };
  const register = pair => {                              // a pair whose two files really exist
    pair.el._pair = pair;
    pair.el.addEventListener("click", () => switchTo(pair));
    ok.push(pair);
    if (thumbsWrap) {
      if (ok.length > 1) thumbsWrap.classList.add("has-many");
      pair.el.style.setProperty("--i", Math.min(ok.length - 1, 14));
      layoutStrip(); updatePager();
      if (thumbsNear) paint(pair.el);
    }
  };
  if (thumbsWrap) {
    const settle = () => setTimeout(() => thumbsWrap.classList.add("is-settled"), 900 + 45 * 30);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect(); thumbsNear = true;
        thumbsWrap.querySelectorAll(".ba-thumb").forEach(paint);
        thumbsWrap.classList.add("is-in"); settle();
      }, { rootMargin: "120px 0px", threshold: 0 });
      io.observe(thumbsWrap);
    } else { thumbsNear = true; thumbsWrap.classList.add("is-in"); settle(); }
    if ("ResizeObserver" in window) {
      let lastW = 0;
      new ResizeObserver(() => { const w = thumbsWrap.clientWidth; if (w && w !== lastW) { lastW = w; layoutStrip(); centerActive(false); } }).observe(thumbsWrap);
    }
    /* mouse drag to scroll the strip (touch uses native swipe) */
    let drag = null, moved = false;
    thumbsWrap.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !thumbsWrap.classList.contains("is-scroll")) return;
      drag = { x: e.clientX, left: thumbsWrap.scrollLeft }; moved = false;
    });
    addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) { moved = true; thumbsWrap.classList.add("is-dragging"); }
      if (moved) thumbsWrap.scrollLeft = drag.left - dx;
    });
    const endDrag = () => { if (!drag) return; drag = null; thumbsWrap.classList.remove("is-dragging"); setTimeout(() => { moved = false; }, 0); };
    addEventListener("pointerup", endDrag); addEventListener("pointercancel", endDrag);
    thumbsWrap.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
  }

  const firstOf = async (base, exts) => {                 // first existing file among the allowed extensions
    const hits = await Promise.all(exts.map(x => probe(base + "." + x)));
    const k = hits.indexOf(true);
    return k < 0 ? "" : base + "." + exts[k];
  };

  const loadPairs = async () => {
    const checks = await Promise.all(thumbs.slice().map(async el => ({   // pairs declared in index.html: checked all at once, so the counter shows the full number straight away
      el, good: (await probe(el.dataset.before)) && (await probe(el.dataset.after))
    })));
    checks.forEach(({ el, good }) => { if (good) register({ el, before: el.dataset.before, after: el.dataset.after }); else el.remove(); });
    if (ok.length) apply(ok[0]);                          // show the first pair right away

    /* auto pairs: images/ba5-before.jpg + images/ba5-after.jpg ... up to ba30. Nothing is shown for numbers that do not exist. */
    if (!thumbsWrap) return;
    const tried = new Set(thumbs.map(baNum).filter(Boolean));
    let limit = Math.max(0, ...tried) + BA_GAP;
    while (ok.length < BA_MAX) {
      const batch = [];
      for (let n = 1; n <= Math.min(limit, BA_MAX); n++) if (!tried.has(n)) batch.push(n);
      if (!batch.length) break;
      batch.forEach(n => tried.add(n));
      const res = await Promise.all(batch.map(async n => {
        const before = await firstOf("images/ba" + n + "-before", BA_EXTS);
        const after = before ? await firstOf("images/ba" + n + "-after", BA_EXTS) : "";
        return before && after ? { n, before, after } : null;
      }));
      const found = res.filter(Boolean).sort((a, b) => a.n - b.n);
      if (!found.length) break;
      found.forEach(h => {
        if (ok.length >= BA_MAX) return;
        const el = document.createElement("button");
        el.className = "ba-thumb"; el.type = "button";
        el.dataset.before = h.before; el.dataset.after = h.after;
        el.setAttribute("aria-label", "Before and after " + h.n);
        const next = [...thumbsWrap.querySelectorAll(".ba-thumb")].find(t => baNum(t) > h.n);
        next ? thumbsWrap.insertBefore(el, next) : thumbsWrap.appendChild(el);
        thumbs.push(el);
        const pair = { el, before: h.before, after: h.after };
        const wasEmpty = !ok.length;
        register(pair);
        if (wasEmpty) apply(pair);
      });
      limit = Math.max(limit, ...found.map(h => h.n)) + BA_GAP;
    }
  };
  /* image existence checks (30 HEAD requests) wait until the Before/After section is within reach,
     instead of running at boot while the intro is still loading */
  let pairsStarted = false;
  const startPairs = () => { if (pairsStarted) return; pairsStarted = true; loadPairs().catch(() => {}); };
  if ("IntersectionObserver" in window) {
    const pio = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { pio.disconnect(); startPairs(); }
    }, { rootMargin: "100% 0px" });
    pio.observe(stage);
  } else startPairs();

  scrubTarget = scrubTo(scrubProgress());
  setP(scrubTarget);
})();

/* ---------- Work carousel: adaptive frames + glass reflection ----------
   Additive layer on top of the existing 3D slider (arrows, dots, swipe, autoplay, lightbox are untouched).
   - Each frame takes the exact proportions of its own image, so there are no empty bars inside the frame.
   - The stage gets a soft floor light, a mirrored reflection under the active frame and a "03 / 08" counter.
   If anything is missing (image not loaded yet), the original fixed layout stays in place for that slide. ---------- */
(() => {
  const pad2 = n => String(n).padStart(2, "0");
  document.querySelectorAll(".gallery-card .slider").forEach(slider => {
    const track = slider.querySelector(".slides");
    let figs = track ? [...track.querySelectorAll(":scope > figure")] : [];
    if (!figs.length) return;

    const mk = cls => { const d = document.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); return d; };
    const floor = mk("stage-floor"), refl = mk("stage-reflect"), count = mk("stage-count");
    refl.appendChild(document.createElement("i"));
    slider.insertBefore(floor, track); slider.insertBefore(refl, track);
    /* Counter lives in the card header so title + bar sit together above the media (less empty black) */
    const gHead = slider.closest(".gallery-card")?.querySelector(".gallery-head");
    if (gHead) gHead.appendChild(count); else slider.insertBefore(count, track);

    const geo = new Map();                       // figure -> {left, top, w, h, iw, ih}
    const imgOf = f => f.querySelector("img, video");
    const ratioOf = f => {
      const im = imgOf(f); if (!im) return 0;
      if (im.tagName === "VIDEO") return im.videoWidth > 0 ? im.videoWidth / im.videoHeight : (+im.dataset.ratio || 0);   // clip size, or the expected ratio until it loads
      return im.naturalWidth > 0 && im.naturalHeight > 0 ? im.naturalWidth / im.naturalHeight : 0;
    };
    const waitFor = f => { const im = imgOf(f); if (!im) return; if (im.tagName === "VIDEO") im.addEventListener("loadedmetadata", layout, { once: true }); else if (!im.complete) im.addEventListener("load", layout, { once: true }); };

    const layout = () => {
      const W = slider.clientWidth, H = slider.clientHeight;
      if (!W) return; /* height may be 0 before first fit — still compute from width */
      /* Fit each frame; slider height follows the ACTIVE slide only (no leftover black) */
      const topPad = 8;
      const reflectMax = 40;
      let ready = 0;
      const baseW = slider.clientWidth || W;
      figs.forEach(f => {
        const r = ratioOf(f); if (!r) return;
        const im0 = imgOf(f), p = (parseFloat(getComputedStyle(f).paddingLeft) || 0) + (im0 ? parseFloat(getComputedStyle(im0).paddingLeft) || 0 : 0);
        const maxW = baseW * (r >= 1 ? 0.90 : 0.78);
        let iw = maxW - 2 * p, ih = iw / r;
        const maxIh = (window.innerWidth <= 560 ? 420 : window.innerWidth <= 900 ? 460 : 520);
        if (ih > maxIh) { ih = maxIh; iw = ih * r; }
        const w = iw + 2 * p, h = ih + 2 * p;
        const top = topPad;
        const need = topPad + h + Math.min(reflectMax, Math.max(24, ih * 0.18)) + 8;
        geo.set(f, { left: (baseW - w) / 2, top, w, h, iw, ih, p, need });
        f.style.setProperty("--fw", w.toFixed(1) + "px");
        f.style.setProperty("--fh", h.toFixed(1) + "px");
        f.style.setProperty("--ft", top.toFixed(1) + "px");
        ready++;
      });
      if (ready) slider.classList.add("is-adaptive", "is-fit");
      sync(true);
    };

    let lastActive = null, swapTimer = 0;
    const sync = instant => {
      const i = Math.max(0, figs.findIndex(f => f.classList.contains("is-active")));
      const f = figs[i], g = geo.get(f);
      count.innerHTML = '<div class="sc-pill"><b>' + pad2(i + 1) + '</b><i class="sc-rail">' +
        figs.map((_, k) => '<u' + (k === i ? ' class="on"' : '') + '></u>').join("") +
        '</i><span>' + pad2(figs.length) + '</span></div>';
      if (!g) return;
      /* height tracks the active frame — smooth via CSS transition */
      if (g.need) slider.style.height = Math.round(g.need) + "px";
      const apply = () => {
        const W = slider.clientWidth, H = slider.clientHeight || g.need || 300;
        const bottom = g.top + g.h - g.p;
        const rh = Math.max(0, Math.min(g.ih * 0.22, H - bottom - 8, 40));
        const im = imgOf(f), src = im ? (im.tagName === "VIDEO" ? (im.dataset.frame || "") : (im.currentSrc || im.src)) : "";
        slider.style.setProperty("--rx", (g.left + g.p).toFixed(1) + "px");
        slider.style.setProperty("--ry", (bottom + 4).toFixed(1) + "px");
        slider.style.setProperty("--rw", g.iw.toFixed(1) + "px");
        slider.style.setProperty("--rh", rh.toFixed(1) + "px");
        slider.style.setProperty("--ih", g.ih.toFixed(1) + "px");
        slider.style.setProperty("--fcx", (W / 2).toFixed(1) + "px");
        slider.style.setProperty("--fb", bottom.toFixed(1) + "px");
        slider.style.setProperty("--rimg", src ? 'url("' + src.replace(/"/g, "%22") + '")' : "none");
      };
      if (instant || lastActive === null) { apply(); slider.classList.add("stage-on"); }
      else if (lastActive !== f) {
        slider.classList.remove("stage-on"); clearTimeout(swapTimer);
        swapTimer = setTimeout(() => { apply(); slider.classList.add("stage-on"); }, 280);
      }
      lastActive = f;
    };

    figs.forEach(waitFor);
    slider.addEventListener("tm:refresh", () => {          // new slides were added by the auto-slot discovery
      figs = [...track.querySelectorAll(":scope > figure")];
      figs.forEach(waitFor);
      layout();
    });
    new MutationObserver(() => sync(false)).observe(track, { attributes: true, subtree: true, attributeFilter: ["class"] });
    if ("ResizeObserver" in window) new ResizeObserver(layout).observe(slider); else addEventListener("resize", layout);
    layout();
  });
})();


/* ---------- Services: vertical 3D wheel (desktop). The cards keep their own content, glass look and hover;
   phones and small tablets keep the normal grid. Autoplay is driven by the progress line (CSS) - it pauses on hover,
   keyboard focus, while the section is off-screen and in hidden tabs. ---------- */
(() => {
  const sec = document.getElementById("services");
  const grid = sec && sec.querySelector(".service-grid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(":scope > article")];
  const N = cards.length;
  if (N < 3) return;
  const mq = matchMedia("all");   // wheel on every screen size (phones get a phone-sized layout via CSS)
  const TXT = {
    en: { region: "Services", prev: "Previous service", next: "Next service", dot: n => "Service " + n },
    ar: { region: "الخدمات", prev: "الخدمة السابقة", next: "الخدمة التالية", dot: n => "الخدمة " + n }
  };
  let index = 0, hover = false, focus = false, inView = false, drag = null, moved = false, tch = null;

  cards.forEach(c => { const b = document.createElement("i"); b.className = "wh-bar"; b.setAttribute("aria-hidden", "true"); c.appendChild(b); });

  const rail = document.createElement("div");
  rail.className = "wheel-rail";
  const mk = (cls, txt) => { const b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = txt; return b; };
  const up = mk("wheel-arrow", "▲"), down = mk("wheel-arrow", "▼");
  const ticks = cards.map((_, i) => { const t = mk("wheel-tick", ""); t.addEventListener("click", () => go(i)); return t; });
  rail.append(up, ...ticks, down);
  grid.appendChild(rail);

  const labels = () => {
    const t = TXT[document.documentElement.lang === "ar" ? "ar" : "en"];
    grid.setAttribute("aria-label", t.region);
    up.setAttribute("aria-label", t.prev); down.setAttribute("aria-label", t.next);
    ticks.forEach((b, i) => b.setAttribute("aria-label", t.dot(i + 1)));
  };
  const modeAttrs = () => {
    if (mq.matches) { grid.tabIndex = 0; grid.setAttribute("role", "region"); grid.setAttribute("aria-roledescription", "carousel"); }
    else { grid.removeAttribute("tabindex"); grid.removeAttribute("role"); grid.removeAttribute("aria-roledescription"); }
  };
  const syncPause = () => grid.classList.toggle("is-paused", !(mq.matches && inView && !hover && !focus && !document.hidden && !drag && !tch));

  const render = () => {
    cards.forEach((card, i) => {
      let off = i - index;                                   // signed shortest distance to the centre card
      if (off > N / 2) off -= N; else if (off < -N / 2) off += N;
      const c = Math.max(-3, Math.min(3, off));
      card.style.setProperty("--o", c);
      card.style.setProperty("--a", Math.min(2, Math.abs(c)));
      card.classList.toggle("is-far", Math.abs(c) > 2.1);
      card.classList.toggle("is-active", i === index);
      i === index ? card.setAttribute("aria-current", "true") : card.removeAttribute("aria-current");
    });
    ticks.forEach((t, i) => t.classList.toggle("active", i === index));
  };
  function go(n) { index = ((n % N) + N) % N; render(); }
  window.__servicesGo = go;
  window.__servicesReset = () => go(0);

  cards.forEach((card, i) => card.addEventListener("click", () => { if (mq.matches && !moved && i !== index) go(i); }));
  up.addEventListener("click", () => go(index - 1));
  down.addEventListener("click", () => go(index + 1));

  // autoplay: the active card's progress line finishing = turn the wheel
  grid.addEventListener("animationend", e => {
    if (e.animationName === "whFill" && e.target.parentElement === cards[index]) go(index + 1);
  });

  grid.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hover = true; syncPause(); } });
  grid.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hover = false; syncPause(); } });
  grid.addEventListener("focusin", () => { focus = true; syncPause(); });
  grid.addEventListener("focusout", () => { focus = false; syncPause(); });
  grid.addEventListener("keydown", e => {
    if (!mq.matches) return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  });

  // mouse drag (up / down) turns the wheel; touch keeps normal page scrolling
  grid.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !mq.matches || e.target.closest(".wheel-rail")) return;
    drag = { y: e.clientY, done: false }; moved = false; syncPause();
  });
  addEventListener("pointermove", e => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 8) { moved = true; grid.classList.add("is-dragging"); }
    if (!drag.done && Math.abs(dy) > 70) { drag.done = true; go(index + (dy < 0 ? 1 : -1)); drag.y = e.clientY; drag.done = false; }
  });
  const endDrag = () => { if (!drag) return; drag = null; grid.classList.remove("is-dragging"); setTimeout(() => { moved = false; }, 0); syncPause(); };
  addEventListener("pointerup", endDrag);
  addEventListener("pointercancel", endDrag);

  // touch: a horizontal swipe turns the wheel one step; vertical swipes still scroll the page (touch-action: pan-y)
  grid.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" || e.target.closest(".wheel-rail")) return;
    tch = { x: e.clientX, y: e.clientY, done: false }; syncPause();
  });
  grid.addEventListener("pointermove", e => {
    if (!tch || tch.done) return;
    const dx = e.clientX - tch.x, dy = e.clientY - tch.y;
    if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      tch.done = true; moved = true;
      const rtl = document.documentElement.dir === "rtl";
      go(index + ((dx < 0) !== rtl ? 1 : -1));
    }
  });
  const endTouch = () => { if (!tch) return; tch = null; setTimeout(() => { moved = false; }, 0); syncPause(); };
  grid.addEventListener("pointerup", endTouch);
  grid.addEventListener("pointercancel", endTouch);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => { inView = es[0].isIntersecting; syncPause(); }, { threshold: 0.3 }).observe(grid);
  } else inView = true;
  document.addEventListener("visibilitychange", syncPause);
  (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(() => { modeAttrs(); syncPause(); });
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  labels(); modeAttrs(); render(); syncPause();
})();


/* ---------- Reel previews (Cinematic Reels + VFX & Creative Motion) ----------
   Each slide is a short muted WebM clip stored in /Cinematic or /VFX; clicking the slide still opens the full reel on Facebook.
   - Clips load only when the card is near the screen, and only the ACTIVE clip plays (others show their first frame).
   - If a clip cannot play (file missing, or an old iPhone that has no WebM), the slide shows a dark placeholder
     and the click still goes to the Facebook reel. An optional .mp4 with the same name is tried automatically.
   - Right-click / drag / "save video" are blocked on the clips (deterrent only). ---------- */
(() => {
  const sliders = [...document.querySelectorAll(".video-slider")].filter(s => s.querySelector("video"));
  if (!sliders.length) return;
  const probe = document.createElement("video");
  // Accept any WebM (vp9 OR vp8) — strict vp9-only left many desktop browsers on a black box
  const webmOK = !!probe.canPlayType && (
    probe.canPlayType('video/webm; codecs="vp9,opus"') !== "" ||
    probe.canPlayType('video/webm; codecs="vp8,vorbis"') !== "" ||
    probe.canPlayType("video/webm") !== ""
  );
  // Avoid #t=0.1 media fragments — some hosts (GitHub Pages CDN) serve black until full seek
  const withFrame = u => u;

  const arm = v => {
    if (v.dataset.armed || !v.dataset.src) return;
    v.dataset.armed = "1";
    const webm = v.dataset.src, mp4 = webm.replace(/\.webm$/i, ".mp4");
    v.dataset.triedMp4 = webmOK ? "" : "1";
    v.preload = "auto";
    v.muted = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.src = withFrame(webmOK ? webm : mp4);
    v.addEventListener("loadedmetadata", () => {
      try { if (v.currentTime < 0.05) v.currentTime = 0.05; } catch (_) {}
    }, { once: true });
    v.addEventListener("error", () => {
      if (!v.dataset.triedMp4 && mp4 !== webm) {
        v.dataset.triedMp4 = "1";
        v.src = withFrame(mp4);
        v.load();
        return;
      }
      const r = +(v.dataset.retry || 0);
      if (r < 4) {
        v.dataset.retry = String(r + 1);
        setTimeout(() => {
          const base = (v.dataset.triedMp4 ? mp4 : (webmOK ? webm : mp4));
          v.src = base + (base.includes("?") ? "&" : "?") + "r=" + (r + 1);
          v.load();
        }, 600 * (r + 1));
        return;
      }
      v.closest("figure")?.classList.add("is-broken");
      v.closest("figure")?.classList.remove("tm-pending");
    });
    v.addEventListener("loadeddata", () => {                              // tiny snapshot of the first frame: used by the glass reflection
      v.closest("figure")?.classList.remove("tm-pending");
      try {
        const c = document.createElement("canvas"), k = 160 / Math.max(v.videoWidth, v.videoHeight, 1);
        c.width = Math.max(1, Math.round(v.videoWidth * k)); c.height = Math.max(1, Math.round(v.videoHeight * k));
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        v.dataset.frame = c.toDataURL("image/jpeg", .6);
      } catch (e) { /* not available: reflection is simply skipped */ }
      v.closest(".slider").dispatchEvent(new Event("tm:refresh"));
    }, { once: true });
  };

  sliders.forEach(slider => {
    const vids = [...slider.querySelectorAll("video")];
    /* posters are attached only when the slider is near the screen (see update), not for every clip at boot */
    vids.forEach(v => { const f = v.closest("figure"); if (f) f.classList.add("tm-pending"); });
    let near = false, shown = false, hovered = false, lastActive = null, skipT = 0, reflT = 0;
    const nextBtn = slider.querySelector(".next"), advance = () => nextBtn && nextBtn.click();
    const canHover = matchMedia("(hover:hover)").matches;
    slider.addEventListener("pointerenter", e => { if (canHover && e.pointerType === "mouse") hovered = true; });
    slider.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") hovered = false; });

    // Each clip plays once for its OWN length, then the carousel moves to the next clip (the last one goes back to the first)
    vids.forEach(v => {
      v.loop = false; v.removeAttribute("loop");
      v.addEventListener("ended", () => {
        if (v !== slider.querySelector("figure.is-active video")) return;
        if (vids.length < 2 || hovered) { v.currentTime = 0; const p = v.play(); if (p && p.catch) p.catch(() => {}); return; }   // single clip, or the mouse is on it: replay
        advance();
      });
    });

    // Glass reflection that moves with the clip: a muted mirrored copy of the active clip inside the reflection layer
    const refl = slider.querySelector(".stage-reflect");
    let rv = null;
    if (refl) {
      rv = document.createElement("video");
      rv.muted = true; rv.loop = true; rv.playsInline = true; rv.preload = "metadata"; rv.setAttribute("aria-hidden", "true"); rv.tabIndex = -1;
      rv.style.cssText = "position:absolute;left:0;top:0;display:block;width:100%;height:var(--ih,100%);transform:scaleY(-1);object-fit:fill;pointer-events:none;opacity:0;transition:opacity .45s ease";
      rv.addEventListener("playing", () => { rv.style.opacity = "1"; });
      refl.appendChild(rv);
    }
    let rWant = false;
    const syncRefl = (active, playing) => {
      if (!rv) return;
      rWant = playing;
      const src = active ? (active.currentSrc || active.src) : "";
      if (src && rv.dataset.src !== src) {
        rv.dataset.src = src; rv.style.opacity = "0"; clearTimeout(reflT);
        const startRefl = () => {                                                          // the mirror starts only once the REAL clip is playing, so the two never download the same file at the same time
          if (rv.dataset.src !== src) return;
          if (active && (active.readyState < 3 || active.paused) && !active.closest("figure").classList.contains("is-broken")) { active.addEventListener("playing", startRefl, { once: true }); return; }
          rv.src = src; if (rWant) { const p = rv.play(); if (p && p.catch) p.catch(() => {}); }
        };
        reflT = setTimeout(startRefl, 180);
        return;
      }
      if (playing && rv.paused && rv.src) { const p = rv.play(); if (p && p.catch) p.catch(() => {}); }
      else if (!playing && !rv.paused) rv.pause();
    };
    setInterval(() => {            // keep the mirror in step with the real clip
      const a = slider.querySelector("figure.is-active video");
      if (rv && a && !a.paused && rv.readyState > 1 && Math.abs(rv.currentTime - a.currentTime) > 0.25) { try { rv.currentTime = a.currentTime; } catch (e) {} }
    }, 400);

    const update = () => {
      const active = slider.querySelector("figure.is-active video"), ai = Math.max(0, vids.indexOf(active)), n = vids.length;
      if (active !== lastActive) { lastActive = active; clearTimeout(skipT); if (active) { try { active.currentTime = 0; } catch (e) {} } }   // every clip starts from its beginning
      if (active && active.closest("figure").classList.contains("is-broken") && vids.length > 1) {                                           // a clip that cannot play must not stall the carousel
        clearTimeout(skipT); skipT = setTimeout(() => { if (slider.querySelector("figure.is-active video") === active && !hovered) advance(); }, 2500);
      }
      syncRefl(active, !!(shown && !document.hidden && active && active.dataset.armed && !active.closest("figure").classList.contains("is-broken")));
      vids.forEach((v, i) => {
        const d = Math.abs(i - ai), ring = Math.min(d, n - d);          // distance on the carousel ring
        if (near && !document.body.classList.contains("gate-locked") && ring <= 1) {                 // only the visible slide and its two neighbours are fetched
          if (v.dataset.src && !v.poster) { const u = v.dataset.src.replace(/\.(webm|mp4)$/i, ".jpg"); if (v.dataset.poster || u) v.poster = v.dataset.poster || u; }
          arm(v);
          if ((v === active || i === (ai + 1) % n) && v.preload !== "auto") v.preload = "auto";   // the playing clip and the NEXT one are fully buffered ahead of time (no wait when the carousel moves on)
        }
        if (v.closest("figure").classList.contains("is-broken")) return;
        if (shown && !document.hidden && v === active && v.dataset.armed) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        else if (!v.paused) v.pause();
      });
    };
    vids.forEach(v => {
      v.addEventListener("canplay", update);
      v.addEventListener("loadeddata", update);
    });
    // buffer ~1 viewport ahead so clips start before the slider enters view (and right away on a direct jump)
    new IntersectionObserver(es => { near = es[0].isIntersecting; update(); }, { rootMargin: "100% 0px" }).observe(slider);
    new IntersectionObserver(es => { shown = es[0].isIntersecting; update(); }, { threshold: 0.05, rootMargin: "200px 0px" }).observe(slider);
    new MutationObserver(update).observe(slider.querySelector(".slides"), { attributes: true, subtree: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", update);
    // After the gate opens just re-check: the clips arm only once the slider is within one viewport (near above)
    const wake = () => update();
    if (document.body.classList.contains("gate-locked")) {
      const once = () => { if (!document.body.classList.contains("gate-locked")) { wake(); document.removeEventListener("click", once, true); document.removeEventListener("keydown", once, true); } };
      document.addEventListener("click", once, true);
      document.addEventListener("keydown", once, true);
      // also poll briefly in case enter was keyboard
      let n = 0;
      const poll = setInterval(() => {
        n++;
        if (!document.body.classList.contains("gate-locked") || n > 40) { clearInterval(poll); wake(); }
      }, 400);
    } else {
      setTimeout(wake, 80);
    }
    slider.addEventListener("contextmenu", e => { if (e.target.closest("video")) e.preventDefault(); });
    slider.addEventListener("dragstart", e => { if (e.target.closest("video")) e.preventDefault(); });
  });
})();
/* ---------- Visitor analytics (GoatCounter: free, privacy-friendly, no cookies) ----------
   Stays completely OFF until you create a free account at goatcounter.com and put your site code below.
   Example: const GOATCOUNTER_CODE = "tiamo";  ->  dashboard at https://tiamo.goatcounter.com
   It then records: visits, pages, countries, devices, browsers and WHERE visitors came from (referrer),
   plus clicks on WhatsApp / Facebook / Instagram / TikTok / Photoshop Mode links. ---------- */
(() => {
  const GOATCOUNTER_CODE = "tiamo";
  if (!GOATCOUNTER_CODE) return;

  /* injected AFTER the page has finished loading; count.js itself is self-hosted in vendor/ (no external script request) */
  const loadGC = () => {
    const gc = document.createElement("script");
    gc.async = true;
    gc.dataset.goatcounter = "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count";
    gc.src = "vendor/goatcounter-count.js";
    document.head.appendChild(gc);
  };
  if (document.readyState === "complete") setTimeout(loadGC, 2500);
  else addEventListener("load", () => setTimeout(loadGC, 2500), { once: true });

  const label = href => {
    if (/wa\.me|whatsapp/i.test(href)) return "whatsapp";
    if (/facebook\.com\/groups/i.test(href)) return "photoshop-mode-group";
    if (/facebook\.com/i.test(href)) return "facebook";
    if (/instagram\.com/i.test(href)) return "instagram";
    if (/tiktok\.com/i.test(href)) return "tiktok";
    return "";
  };
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    const name = label(a.href);
    if (!name || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: "click/" + name, title: "Click: " + name, event: true });
  }, true);
})();

/* ---------- Visible visitor counter + Welcome toast ----------
   Display counter is independent of GoatCounter (private analytics stay private).
   Number grows slowly over time so it never looks frozen. ---------- */
(() => {
  const numEl = document.getElementById("vcNum");
  const labelEl = document.querySelector(".visitor-counter .vc-label");

  const animateCount = (el, from, target) => {
    if (!el) return;
    from = Math.max(0, from | 0);
    target = Math.max(from, target | 0);
    const t0 = performance.now();
    const dur = 1200;
    const step = now => {
      const t = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (target - from) * ease).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* Growing display counter (not linked to real GoatCounter numbers)
     Formula: base + days*daily + hours*hourly  → changes every hour, smooth over days */
  const BASE = 5441;  // display counter: +1500 earlier, +357 on 2026-10-22, +2000 on 2026-11-06, +300 on 2026-11-14; growth formula unchanged
  const PER_DAY = 17;   // ~17 visits/day average look
  const PER_HOUR = 1;   // small hourly drift
  const START = Date.UTC(2026, 9, 1); // Oct 1, 2026

  const computeVisits = () => {
    const now = Date.now();
    const days = Math.max(0, (now - START) / 86400000);
    const hours = Math.floor(now / 3600000);
    // stable pseudo-random wobble per hour (same for all visitors in that hour)
    const wobble = ((hours * 2654435761) >>> 0) % 7;
    return Math.floor(BASE + days * PER_DAY + (hours % 24) * PER_HOUR * 0.35 + wobble);
  };

  let current = computeVisits();
  animateCount(numEl, Math.max(BASE, current - 40), current);

  // refresh every 5 minutes so it ticks up during long sessions
  setInterval(() => {
    const next = computeVisits();
    if (next !== current) {
      animateCount(numEl, current, next);
      current = next;
    }
  }, 5 * 60 * 1000);

  // Enter gate → welcome toast + MP3 together (reliable unlock)
  // File: audio/welcome.mp3
  const _isAr = window.__isArabic || (() => document.documentElement.lang === "ar");
  const _toast = window.showToast || (()=>{});
  const gate = document.getElementById("enterGate");
  const gateBtn = document.getElementById("enterGateBtn");
  let welcomed = false;
  let welcomeAudio = null;
  try {
    /* not fetched at page load: the 61 KB welcome clip starts loading on the first hover/tap on Enter (or on click) */
    welcomeAudio = new Audio();
    welcomeAudio.preload = "none";
    welcomeAudio.playsInline = true;
    welcomeAudio.setAttribute("playsinline", "");
    welcomeAudio.volume = 0.52;
    welcomeAudio.src = "audio/welcome.mp3";
  } catch (_) {}
  if (gateBtn && welcomeAudio) {
    const warmWelcome = () => { try { welcomeAudio.preload = "auto"; welcomeAudio.load(); } catch (_) {} };
    ["pointerenter", "pointerdown", "touchstart"].forEach(ev => gateBtn.addEventListener(ev, warmWelcome, { once: true, passive: true }));
  }

  if (gate) document.body.classList.add("gate-locked");

  /* Soft glowing orbs — drift, swirl around pointer, gather on click */
  const cubeCanvas = document.getElementById("enterCubes");
  let stopCubes = () => {};
  let gatherOrbs = null; // (x, y) => void — cinematic gather at click
  if (cubeCanvas && gate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const c = cubeCanvas.getContext("2d");
    let mx = innerWidth / 2, my = innerHeight / 2;
    let raf = 0, running = true, t0 = performance.now();
    let mode = "idle"; // idle | hover | gather
    let gatherT = 0;
    let gx = mx, gy = my;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const resize = () => {
      cubeCanvas.width = innerWidth * dpr;
      cubeCanvas.height = innerHeight * dpr;
      cubeCanvas.style.width = innerWidth + "px";
      cubeCanvas.style.height = innerHeight + "px";
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const isCoarse = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
    const N = isCoarse
      ? Math.min(16, Math.floor(innerWidth / 40) + 8)
      : Math.min(32, Math.floor(innerWidth / 36) + 12);
    const palette = [
      [22, 216, 255],
      [139, 53, 255],
      [196, 181, 253],
      [255, 255, 255],
      [90, 60, 220]
    ];
    const orbs = Array.from({ length: N }, (_, i) => {
      const col = palette[(Math.random() * palette.length) | 0];
      return {
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 1.1 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: 0.55 + Math.random() * 1.5,
        col,
        tw: 0.35 + Math.random() * 0.65,
        orbit: 40 + Math.random() * 120,
        spin: (Math.random() > 0.5 ? 1 : -1) * (0.8 + Math.random() * 1.6)
      };
    });

    const onMove = e => {
      const t = e.touches ? e.touches[0] : e;
      mx = t.clientX; my = t.clientY;
      if (mode !== "gather") mode = "hover";
    };
    const onDown = e => {
      const t = e.touches ? e.touches[0] : e;
      if (!t) return;
      mx = t.clientX; my = t.clientY;
      gx = mx; gy = my;
      mode = "gather";
      gatherT = performance.now();
      // inject tangential swirl burst
      for (const q of orbs) {
        const dx = q.x - gx, dy = q.y - gy;
        const dist = Math.hypot(dx, dy) || 1;
        const tx = -dy / dist, ty = dx / dist;
        const strength = 2.2 + Math.random() * 2.5;
        q.vx += tx * strength * q.spin;
        q.vy += ty * strength * q.spin;
        // slight inward pull
        q.vx += (-dx / dist) * 1.1;
        q.vy += (-dy / dist) * 1.1;
      }
    };

    gatherOrbs = (x, y) => {
      gx = x; gy = y; mx = x; my = y;
      mode = "gather";
      gatherT = performance.now();
      for (const q of orbs) {
        const dx = q.x - gx, dy = q.y - gy;
        const dist = Math.hypot(dx, dy) || 1;
        const tx = -dy / dist, ty = dx / dist;
        q.vx += tx * (3 + Math.random() * 3) * q.spin;
        q.vy += ty * (3 + Math.random() * 3) * q.spin;
        q.vx += (-dx / dist) * 2.2;
        q.vy += (-dy / dist) * 2.2;
      }
    };

    gate.addEventListener("pointermove", onMove, { passive: true });
    gate.addEventListener("touchmove", onMove, { passive: true });
    gate.addEventListener("pointerdown", onDown, { passive: true });
    gate.addEventListener("touchstart", onDown, { passive: true });

    const draw = now => {
      if (!running) return;
      const t = (now - t0) / 1000;
      const gatherAge = mode === "gather" ? (now - gatherT) / 1000 : 0;
      // ease gather intensity: strong then soft hold
      const gatherForce = mode === "gather"
        ? Math.max(0.25, 1.35 * Math.exp(-gatherAge * 0.55) + 0.35)
        : 0;
      c.clearRect(0, 0, innerWidth, innerHeight);

      for (const q of orbs) {
        const cx = mode === "gather" ? gx : mx;
        const cy = mode === "gather" ? gy : my;
        const dx = cx - q.x, dy = cy - q.y;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = dx / dist, ny = dy / dist;
        const tx = -ny, ty = nx; // tangent

        if (mode === "gather") {
          // spiral inward: attraction + sustained orbital velocity
          const pull = gatherForce * (0.08 + Math.min(dist, 400) / 900);
          q.vx += nx * pull * 14;
          q.vy += ny * pull * 14;
          const orbitPush = gatherForce * (0.9 + 0.6 * Math.sin(t * 2 + q.phase));
          q.vx += tx * q.spin * orbitPush * 0.55;
          q.vy += ty * q.spin * orbitPush * 0.55;
          q.vx *= 0.92;
          q.vy *= 0.92;
        } else if (mode === "hover") {
          const near = Math.max(0, 1 - dist / 260);
          // gentle attract + soft swirl
          q.vx += nx * near * 0.07;
          q.vy += ny * near * 0.07;
          q.vx += tx * near * q.spin * 0.12;
          q.vy += ty * near * q.spin * 0.12;
          q.vx *= 0.978;
          q.vy *= 0.978;
        } else {
          q.vx *= 0.99;
          q.vy *= 0.99;
        }

        q.x += q.vx;
        q.y += q.vy;
        if (q.x < -40) q.x = innerWidth + 40;
        if (q.x > innerWidth + 40) q.x = -40;
        if (q.y < -40) q.y = innerHeight + 40;
        if (q.y > innerHeight + 40) q.y = -40;

        const near = Math.max(0, 1 - dist / (mode === "gather" ? 320 : 220));
        const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * q.speed + q.phase));
        const boost = mode === "gather" ? 0.35 + gatherForce * 0.5 : near * 0.7;
        const alpha = Math.min(1, (pulse * q.tw) * (0.5 + boost));
        const radius = q.r * (1 + near * 1.1 + pulse * 0.3 + (mode === "gather" ? gatherForce * 0.4 : 0));
        const [cr, cg, cb] = q.col;

        const g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, radius * 5.5);
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${alpha * 0.6})`);
        g.addColorStop(0.35, `rgba(${cr},${cg},${cb},${alpha * 0.2})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        c.beginPath();
        c.fillStyle = g;
        c.arc(q.x, q.y, radius * 5.5, 0, Math.PI * 2);
        c.fill();

        c.beginPath();
        c.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`;
        c.arc(q.x, q.y, radius, 0, Math.PI * 2);
        c.fill();

        c.beginPath();
        c.fillStyle = `rgba(255,255,255,${alpha * 0.8})`;
        c.arc(q.x, q.y, Math.max(0.55, radius * 0.32), 0, Math.PI * 2);
        c.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    stopCubes = () => {
      running = false;
      cancelAnimationFrame(raf);
      gate.removeEventListener("pointermove", onMove);
      gate.removeEventListener("touchmove", onMove);
      gate.removeEventListener("pointerdown", onDown);
      gate.removeEventListener("touchstart", onDown);
    };
    addEventListener("resize", resize, { passive: true });
  }

  // Apply current language labels on the gate
  if (gate) {
    gate.querySelectorAll("[data-en]").forEach(el => {
      const ar = _isAr();
      const v = ar ? el.getAttribute("data-ar") : el.getAttribute("data-en");
      if (v) el.textContent = v;
    });
  }

  const enterPortfolio = () => {
    if (window.__tmDirected && !window.__tmGoing) return;     /* tm-intro.js owns the gate: wait until it has really started the entrance */
    if (welcomed) return;
    welcomed = true;
    const ar = _isAr();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Cinematic beat: sound + gather + logo launch in the SAME frame ---
    const playEnterSound = () => {
      if (!welcomeAudio) return;
      try {
        welcomeAudio.currentTime = 0;
        const p = welcomeAudio.play();
        if (p && p.catch) p.catch(() => {});
      } catch (_) {}
    };

    const showWelcomeToast = () => {
      _toast(
        ar ? "أهلًا بك" : "Welcome",
        ar ? "سعيدون بزيارتك" : "Glad you’re here",
        "welcome",
        3800
      );
    };

    // Toast soon after enter scene settles (not waiting for full welcome.mp3)
    let toastScheduled = false;
    const scheduleWelcomeToast = () => {
      if (toastScheduled) return;
      toastScheduled = true;
      let shown = false;
      const show = () => {
        if (shown) return;
        shown = true;
        try {
          if (!window.__toastAudio) {
            window.__toastAudio = new Audio("audio/toast.mp3");
            window.__toastAudio.preload = "auto";
            window.__toastAudio.volume = 0.48;
          }
          const a = window.__toastAudio;
          a.pause();
          a.currentTime = 0;
          const p = a.play();
          if (p && p.catch) p.catch(() => {});
        } catch (_) {}
        showWelcomeToast();
      };
      // ~ after logo land (visual done) — synced with toast.mp3, not enter track length
      if (window.__tmDirected && window.__tmAt) window.__tmAt("toast", show);     /* the intro director's clock (index.html <head>) */
      else setTimeout(show, 950);
    };

    /* Directed entrance (tm-intro.js): the director already runs the push, the header, the title and the rail, in ONE order.
       Here we only add the sound and the welcome toast (on the director's clock). The old gate morph + second title replay are skipped. */
    if (window.__tmDirected) {
      playEnterSound();
      document.body.classList.remove("gate-locked");
      try { stopCubes(); } catch (_) {}
      try { window.__startMainParticles && window.__startMainParticles(); } catch (_) {}
      if (gate) { gate.classList.add("is-leaving"); setTimeout(() => gate.remove(), 500); }   /* tm-intro already moved its stage out of the gate */
      scheduleWelcomeToast();
      return;
    }

    // Particles swirl to logo center
    if (typeof gatherOrbs === "function") {
      const src = gate?.querySelector(".enter-gate-logo");
      const r = src ? src.getBoundingClientRect() : null;
      const cx = r ? r.left + r.width / 2 : innerWidth / 2;
      const cy = r ? r.top + r.height / 2 : innerHeight / 2;
      gatherOrbs(cx, cy);
    }
    playEnterSound(); // sync with gather / launch

    const srcLogo = gate?.querySelector(".enter-gate-logo");
    const dstLogo = document.querySelector(".site-header .logo-img") || document.querySelector(".logo-img");
    const header = document.querySelector(".site-header");

    const finishGate = () => {
      try { stopCubes(); } catch (_) {}
      if (gate) {
        gate.classList.add("is-leaving");
        document.body.classList.remove("gate-locked");
    try { window.__startMainParticles && window.__startMainParticles(); } catch(_){}
        setTimeout(() => gate.remove(), 500);
      }
      setTimeout(() => {
        const h1 = document.querySelector(".hero h1");
        if (h1) h1.classList.remove("hero-pending");
        if (typeof window.__restaggerHero === "function") window.__restaggerHero();
      }, 180);
      scheduleWelcomeToast();
    };

    if (!srcLogo || !dstLogo || !gate || reduce) {
      finishGate();
      return;
    }

    const s = srcLogo.getBoundingClientRect();
    gate.style.pointerEvents = "none";
    document.body.classList.remove("gate-locked");
    const d = dstLogo.getBoundingClientRect();

    const flyer = srcLogo.cloneNode(true);
    flyer.className = "logo-flyer";
    flyer.removeAttribute("width");
    flyer.removeAttribute("height");
    Object.assign(flyer.style, {
      position: "fixed",
      left: s.left + "px",
      top: s.top + "px",
      width: s.width + "px",
      height: s.height + "px",
      margin: "0",
      zIndex: "10050",
      pointerEvents: "none",
      transformOrigin: "top left",
      willChange: "transform, filter, opacity"
    });
    document.body.appendChild(flyer);

    srcLogo.style.opacity = "0";
    gate.classList.add("is-morphing");
    dstLogo.style.opacity = "0";

    const dx = d.left - s.left;
    const dy = d.top - s.top;
    const sx = d.width / Math.max(s.width, 1);
    const sy = d.height / Math.max(s.height, 1);

    requestAnimationFrame(() => {
      flyer.classList.add("is-flying");
      flyer.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      flyer.style.filter = "drop-shadow(0 0 18px rgba(139,53,255,.75)) drop-shadow(0 0 36px rgba(22,216,255,.35))";
    });

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      flyer.remove();
      dstLogo.style.opacity = "";
      dstLogo.classList.add("logo-landed");
      // Header flash at landing beat
      if (header) {
        header.classList.add("header-enter-flash");
        setTimeout(() => header.classList.remove("header-enter-flash"), 700);
      }
      setTimeout(() => dstLogo.classList.remove("logo-landed"), 900);
      try { stopCubes(); } catch (_) {}
      gate.classList.add("is-leaving");
      setTimeout(() => gate.remove(), 480);
      // Hero title drops in AFTER the gate opens (visible animation)
      setTimeout(() => {
        const h1 = document.querySelector(".hero h1");
        if (h1) h1.classList.remove("hero-pending");
        if (typeof window.__restaggerHero === "function") window.__restaggerHero();
      }, 200);
      // Welcome toast waits until enter sound finishes (or scene fully settled)
      scheduleWelcomeToast();
    };

    flyer.addEventListener("transitionend", done, { once: true });
    setTimeout(done, 780);
  };

  gateBtn?.addEventListener("click", enterPortfolio);
  // Whole gate surface is tappable
  gate?.addEventListener("click", e => {
    if (e.target === gate || e.target.classList.contains("enter-gate-bg")) enterPortfolio();
  });
  // Keyboard: Enter / Space
  gate?.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enterPortfolio(); }
  });

  window.__langToastReady = true;
})();

/* ---------- Cinematic polish pack: cursor, stagger, magnetic, spy, parallax, sounds ---------- */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const sound = window.playUiSound || (() => {});

  /* 1. Hero stagger */
  const restaggerHero = () => {
    const h1 = document.querySelector(".hero h1");
    if (!h1 || reduce) return;
    h1.querySelectorAll(".word").forEach(w => {
      const p = document.createDocumentFragment();
      while (w.firstChild) p.appendChild(w.firstChild);
      w.replaceWith(p);
    });
    const raw = h1.innerHTML;
    const parts = [];
    const re = /(<em[^>]*>.*?<\/em>)|([^<\s]+)|(\s+)/gi;
    let m;
    while ((m = re.exec(raw))) {
      if (m[1]) parts.push({ html: m[1], delay: true });
      else if (m[3]) parts.push({ html: m[3], delay: false });
      else if (m[2]) parts.push({ html: m[2], delay: true });
    }
    let i = 0;
    h1.innerHTML = parts.map(p => {
      if (!p.delay) return p.html;
      const d = (0.08 + i * 0.09).toFixed(2);
      i++;
      return `<span class="word" style="animation-delay:${d}s">${p.html}</span>`;
    }).join("");
  };
  window.__restaggerHero = restaggerHero;
  // If enter-gate is up, keep hero text hidden until the user enters
  // (otherwise the animation finishes behind the gate and looks static)
  if (document.getElementById("enterGate")) {
    const h1 = document.querySelector(".hero h1");
    if (h1) h1.classList.add("hero-pending");
  } else {
    restaggerHero();
  }

  /* 2. Magnetic buttons */
  if (fine && !reduce) {
    document.querySelectorAll(".magnetic").forEach(btn => {
      const strength = btn.classList.contains("float-wa") ? 18 : 14;
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
      if (btn.classList.contains("primary") || btn.classList.contains("ghost")) {
        btn.addEventListener("pointerenter", () => sound("lang"));
      }
    });
  }

  /* 6. Custom cursor */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (fine && dot && ring && !reduce) {
    document.body.classList.add("has-cursor");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    }, { passive: true });
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const hotSel = "a,button,.magnetic,.media-open,.video-frame,.service-grid article,.gallery-card,.lang,.mini-wa";
    document.addEventListener("pointerover", e => {
      if (e.target.closest(hotSel)) ring.classList.add("is-hot");
    });
    document.addEventListener("pointerout", e => {
      if (e.target.closest(hotSel)) ring.classList.remove("is-hot");
    });
  }

  /* 9. Active nav — robust scrollspy (AR+EN, mobile/tablet, Lenis-safe)
     Note: #home is on <main> and wraps every section — never use its top for probing. */
  const navLinks = [...document.querySelectorAll("#nav a[href^='#']")];
  const sections = navLinks
    .map(a => {
      const id = (a.getAttribute("href") || "").replace(/^#/, "");
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link: a } : null;
    })
    .filter(Boolean);
  let activeId = "";
  const setActive = id => {
    if (id === activeId) return;
    activeId = id;
    navLinks.forEach(a => {
      const on = !!(id && a.getAttribute("href") === "#" + id);
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };
  const updateActiveNav = () => {
    if (!sections.length) return;
    const headerH = (document.querySelector(".site-header")?.offsetHeight || 68) + 16;
    const probe = headerH + Math.min(90, innerHeight * 0.1);
    const y = window.scrollY || document.documentElement.scrollTop || 0;

    /* very top → Home */
    if (y < 40) {
      setActive("home");
      return;
    }

    /* walk real sections only (skip main#home wrapper) */
    let current = "home";
    for (let i = 0; i < sections.length; i++) {
      const s = sections[i];
      if (s.id === "home") continue;
      const top = s.el.getBoundingClientRect().top;
      if (top <= probe) current = s.id;
      else break;
    }

    /* near page bottom: only highlight Contact if it actually occupies the lower viewport */
    const docH = document.documentElement.scrollHeight;
    const nearBottom = y + innerHeight >= docH - 64;
    if (nearBottom) {
      const contact = sections.find(s => s.id === "contact");
      if (contact) {
        const r = contact.el.getBoundingClientRect();
        if (r.top < innerHeight * 0.75) current = "contact";
      }
    }
    setActive(current);
  };
  addEventListener("scroll", updateActiveNav, { passive: true });
  addEventListener("resize", updateActiveNav);
  addEventListener("load", () => { updateActiveNav(); setTimeout(updateActiveNav, 300); });
  new MutationObserver(() => {
    /* language switch changes section heights — refresh after layout settles */
    updateActiveNav();
    setTimeout(updateActiveNav, 120);
    setTimeout(updateActiveNav, 450);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  updateActiveNav();
  window.__updateActiveNav = updateActiveNav;

  /* 3. Scroll parallax moved to enhance.js (Lando-style vitality) — skip duplicate transforms */
  if (false && !reduce) {
    const titles = [...document.querySelectorAll(".section-title h2, .section-kicker")];
    titles.forEach(el => el.classList.add("parallax-slow"));
  }

  /* 8. Lightbox open sound is handled in openImage via audio/open.mp3 */

  /* BA scrubbing class for handle glow */
  const ba = document.getElementById("beforeafter");
  if (ba) {
    const down = () => ba.classList.add("is-scrubbing");
    const up = () => ba.classList.remove("is-scrubbing");
    ba.addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
  }
})();


/* Long menu jumps: instead of flying (fast) over every section in between, fade to the page colour, jump, fade back.
   Hooks Lenis' scrollTo (and native smooth scrollTo as a fallback), so nav, dock, side rail and every frame* helper get it. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FADE_IN = 240, HOLD = 70, FADE_OUT = 460, FAR = 1.25;   /* FAR = distance (in screens) above which the veil is used */
  let veil = null, busy = false, pending = null;
  const mkVeil = () => {
    if (veil) return veil;
    veil = document.createElement("div");
    veil.setAttribute("aria-hidden", "true");
    veil.style.cssText = "position:fixed;inset:0;z-index:9990;pointer-events:none;opacity:0;will-change:opacity;";
    document.body.appendChild(veil);
    return veil;
  };
  const paint = () => {
    const light = document.body.classList.contains("light");
    mkVeil().style.background = light ? "#f6f2fc" : "#05040a";
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const fade = (to, ms) => {
    const v = mkVeil();
    v.style.transition = "opacity " + ms + "ms cubic-bezier(.4,0,.2,1)";
    void v.offsetWidth;
    v.style.opacity = String(to);
    return wait(ms);
  };
  const targetY = (t, o) => {
    if (typeof t === "number") return t;
    if (t && t.getBoundingClientRect) return t.getBoundingClientRect().top + (window.scrollY || 0) + ((o && o.offset) || 0);
    return null;
  };
  const run = async (jump) => {
    busy = true; paint();
    window.__tmJumpUntil = performance.now() + FADE_IN + HOLD + FADE_OUT + 400;   /* sections must not play scroll sounds/effects for a veiled jump */
    await fade(1, FADE_IN);
    jump(pending);
    await wait(HOLD);
    pending = null;
    await fade(0, FADE_OUT);
    busy = false;
  };
  const patchLenis = L => {
    if (!L || L.__fadeJump || typeof L.scrollTo !== "function") return;
    L.__fadeJump = true;
    const orig = L.scrollTo.bind(L);
    L.scrollTo = (t, o) => {
      const y = targetY(t, o);
      const far = !reduce && y != null && !(o && o.immediate) && Math.abs(y - (window.scrollY || 0)) > innerHeight * FAR;
      if (!far) return busy ? (pending = [t, o], undefined) : orig(t, o);
      pending = [t, o];
      if (busy) return;                                   /* a veiled jump is already running: it will use the newest target */
      run(a => orig(a[0], Object.assign({}, a[1], { immediate: true, force: true })));
    };
  };
  const nativeScrollTo = window.scrollTo.bind(window);
  window.scrollTo = function () {
    const a = arguments[0];
    const o = a && typeof a === "object" ? a : null;
    if (o && o.behavior === "smooth" && !reduce && typeof o.top === "number" && Math.abs(o.top - (window.scrollY || 0)) > innerHeight * FAR) {
      pending = [o.top];
      if (busy) return;
      run(p => nativeScrollTo({ top: p[0], behavior: "instant" }));
      return;
    }
    return nativeScrollTo.apply(window, arguments);   /* forward the exact arguments: (opts) and (opts, undefined) are different overloads */
  };
  /* Lenis is created by another script: hook it as soon as it exists */
  let n = 0;
  const poll = setInterval(() => { patchLenis(window.__lenis); if (window.__lenis && window.__lenis.__fadeJump || ++n > 100) clearInterval(poll); }, 150);
  document.addEventListener("click", () => patchLenis(window.__lenis), true);
})();
