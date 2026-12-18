/* 05 / YOUTUBE — centred snap rail, focus card, tilt light, arrows, parallax, language sync,
   YouTube nav veil transition, dock icon. Additive only; other sections are untouched. */
(() => {
  "use strict";
  const sec = document.getElementById("youtube");
  const rail = document.getElementById("ytRail");
  if (!sec || !rail) return;
  const cards = [...rail.querySelectorAll(".yt-card")];
  const prev = sec.querySelector(".yt-prev"), next = sec.querySelector(".yt-next");
  const root = document.documentElement;
  const rtl = () => root.lang === "ar" || root.dir === "rtl";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* 1 · entrance (blur + lift, staggered by CSS) */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      sec.classList.add("yt-in");
      setTimeout(() => sec.classList.add("yt-settled"), 1900);
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    io.observe(sec);
  } else sec.classList.add("yt-in", "yt-settled");

  /* 2 · exact centring: the active card sits dead centre (snap + side padding hold it there) */
  let active = 0;
  let dirSign = 1;                 /* how rail.scrollLeft maps to visual movement (LTR and RTL) */
  const calibrate = () => {
    const c = cards[0];
    if (!c) return;
    const snap = rail.style.scrollSnapType;
    rail.style.scrollSnapType = "none";
    const sl0 = rail.scrollLeft, x0 = c.getBoundingClientRect().left;
    for (const s of [1, -1]) {
      rail.scrollLeft = sl0 + 2 * s;
      if (Math.abs(rail.scrollLeft - sl0) > 0.5) {
        const x1 = c.getBoundingClientRect().left;
        const fsign = (x1 - x0) * s;      /* sign of dx/dscrollLeft */
        if (fsign !== 0) { dirSign = fsign < 0 ? 1 : -1; break; }
      }
    }
    rail.scrollLeft = sl0;
    rail.style.scrollSnapType = snap;
  };
  const centreCard = (i, smooth) => {
    const c = cards[clamp(i, 0, cards.length - 1)];
    if (!c) return;
    const r = rail.getBoundingClientRect(), b = c.getBoundingClientRect();
    const delta = (b.left + b.width / 2) - (r.left + r.width / 2);
    if (Math.abs(delta) < 0.5) return;
    const left = rail.scrollLeft + delta * dirSign;
    if (smooth && !reduce) rail.scrollTo({ left, behavior: "smooth" });
    else rail.scrollLeft = left;
  };

  /* 3 · centre card scale + glow, arrow states, active index */
  let raf = 0;
  const mark = () => {
    raf = 0;
    const r = rail.getBoundingClientRect();
    const cx = r.left + r.width / 2, span = Math.max(1, r.width * 0.62);
    let best = 0, bd = 1e9;
    cards.forEach((c, i) => {
      const b = c.getBoundingClientRect();
      const d = Math.abs(b.left + b.width / 2 - cx);
      c.style.setProperty("--k", clamp(1 - d / span, 0, 1).toFixed(3));
      if (d < bd) { bd = d; best = i; }
    });
    cards.forEach((c, i) => c.classList.toggle("is-center", i === best));
    active = best;
    if (prev) prev.toggleAttribute("disabled", active <= 0);
    if (next) next.toggleAttribute("disabled", active >= cards.length - 1);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(mark); };
  rail.addEventListener("scroll", kick, { passive: true });

  /* 4 · arrows + keyboard (one whole card per step, landing exactly centred) */
  const go = d => centreCard(active + d, true);
  if (prev) prev.addEventListener("click", () => go(-1));
  if (next) next.addEventListener("click", () => go(1));
  rail.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(rtl() ? -1 : 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(rtl() ? 1 : -1); }
  });

  /* 5 · mouse drag (touch keeps native scrolling) */
  let down = false, sx = 0, sl = 0, moved = false, sup = 0;
  const onMove = e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 5) { moved = true; rail.classList.add("is-drag"); }
    if (moved) rail.scrollLeft = sl - dx * dirSign;
  };
  const onUp = () => {
    if (!down) return;
    down = false; rail.classList.remove("is-drag");
    removeEventListener("pointermove", onMove);
    removeEventListener("pointerup", onUp);
    removeEventListener("pointercancel", onUp);
    if (moved) sup = performance.now() + 140;
    moved = false; kick();
  };
  rail.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft;
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
  });
  rail.addEventListener("click", e => { if (performance.now() < sup) { e.preventDefault(); e.stopPropagation(); } }, true);
  rail.addEventListener("dragstart", e => e.preventDefault());

  /* 6 · subtle 3D tilt + cursor light (fine pointers only) */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    cards.forEach(c => {
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--rx", ((0.5 - y) * 5).toFixed(2) + "deg");
        c.style.setProperty("--ry", ((x - 0.5) * 6).toFixed(2) + "deg");
        c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      c.addEventListener("pointerleave", () => {
        c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* 7 · background parallax (transform only, cheap) */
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

  /* 8 · labels + Arabic image alts follow the page language */
  const T = {
    en: { rail: "YouTube playlists", prev: "Previous playlist", next: "Next playlist" },
    ar: { rail: "قوائم تشغيل يوتيوب", prev: "القائمة السابقة", next: "القائمة التالية" }
  };
  const imgs = [...sec.querySelectorAll("img[data-alt-ar]")];
  const syncLang = () => {
    const l = rtl() ? "ar" : "en", t = T[l];
    rail.setAttribute("aria-label", t.rail);
    if (prev) prev.setAttribute("aria-label", t.prev);
    if (next) next.setAttribute("aria-label", t.next);
    imgs.forEach(im => { const v = im.getAttribute(l === "ar" ? "data-alt-ar" : "data-alt-en"); if (v) im.alt = v; });
  };
  syncLang();
  new MutationObserver(() => {
    syncLang();
    setTimeout(() => { calibrate(); centreCard(active, false); kick(); }, 60);
  }).observe(root, { attributes: true, attributeFilter: ["lang", "dir"] });

  /* 9 · first card centred on load, same card kept centred on resize */
  const settle = () => { calibrate(); centreCard(0, false); mark(); };
  requestAnimationFrame(() => { calibrate(); centreCard(0, false); mark(); });
  setTimeout(settle, 120); setTimeout(settle, 450);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { calibrate(); centreCard(active, false); kick(); });
  let rz = 0;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { centreCard(active, false); kick(); }, 90);
  });

  /* 10 · nav / dock / side-rail click on YouTube: the same tinted blur wipe the other sections get,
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
    try { window.playNavSound && window.playNavSound(); } catch (_) {}
    const nav = document.getElementById("nav"), mb = document.getElementById("menuBtn");
    if (nav && nav.classList.contains("open")) { nav.classList.remove("open"); mb && mb.setAttribute("aria-expanded", "false"); }
    history.pushState(null, "", "#youtube");
    ytJump(ytY() >= (window.scrollY || 0));
  }, true);

  /* 11 · give the new "YouTube" item its own icon in the top dock (the dock falls back to Home for unknown ids) */
  const dockFix = () => {
    const svg = document.querySelector('#tmDock .tmd-it[href="#youtube"] svg');
    if (!svg || svg.dataset.yt) return;
    svg.dataset.yt = "1";
    svg.innerHTML = '<rect x="2.5" y="5" width="19" height="14" rx="4" fill="#ff2a46" stroke="none"/><path d="M10 8.8v6.4l5.6-3.2z" fill="#fff" stroke="none"/>';
  };
  dockFix(); setTimeout(dockFix, 400); setTimeout(dockFix, 1800);
})();
