/* 05 / YOUTUBE v3 — fit-or-snap card row (centred group when all 4 fit, centre-snap rail when they overflow),
   per-card video strip (arrows, drag, edge fade), focus card, tilt light, parallax, language sync,
   YouTube nav veil transition, dock icon (item + pill). Additive only; other sections are untouched. */
(() => {
  "use strict";
  const sec = document.getElementById("youtube");
  const rail = document.getElementById("ytRail");
  if (!sec || !rail) return;
  const wrap = rail.parentElement;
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

  /* 2 · card row mode: centre the 4-card group when they all fit, otherwise use the centre-snap rail */
  let mode = "";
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
  const gapOf = el => {
    const cs = getComputedStyle(el);
    return parseFloat(cs.columnGap || cs.gap) || 16;
  };
  const layoutRail = () => {
    if (!cards.length) return;
    const total = cards.length * cards[0].offsetWidth + (cards.length - 1) * gapOf(rail);
    const avail = wrap.clientWidth;
    const fitNow = total <= avail + 1.5;
    const want = fitNow ? "fit" : "scroll";
    if (mode !== want || !rail.classList.contains("is-" + want)) {
      mode = want;
      rail.classList.toggle("is-fit", fitNow);
      rail.classList.toggle("is-scroll", !fitNow);
      if (fitNow) {
        rail.scrollLeft = 0;
        mark();
      } else {
        calibrate();
        centreCard(active, false);
        mark();
      }
    }
    return fitNow;
  };

  /* 3 · centre card scale + glow, arrow states, active index */
  let raf = 0;
  const mark = () => {
    raf = 0;
    if (mode === "fit") {
      cards.forEach(c => { c.style.setProperty("--k", "1"); c.classList.remove("is-center"); });
      active = 0;
      if (prev) prev.toggleAttribute("disabled", true);
      if (next) next.toggleAttribute("disabled", true);
      return;
    }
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
  rail.addEventListener("scroll", () => { if (mode === "scroll") kick(); }, { passive: true });

  /* 4 · rail arrows + keyboard (one whole card per step, landing exactly centred) */
  const go = d => { if (mode === "scroll") centreCard(active + d, true); };
  if (prev) prev.addEventListener("click", () => go(-1));
  if (next) next.addEventListener("click", () => go(1));
  rail.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(rtl() ? -1 : 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(rtl() ? 1 : -1); }
  });

  /* 5 · rail mouse drag (touch keeps native scrolling) */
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
    if (mode !== "scroll") return;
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
        c.style.setProperty("--rx", ((0.5 - y) * 4).toFixed(2) + "deg");
        c.style.setProperty("--ry", ((x - 0.5) * 5).toFixed(2) + "deg");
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

  /* 8 · per-card video strip: RTL-aware arrows, drag, edge state */
  const strips = [...sec.querySelectorAll(".yt-strip")];
  const stripState = [];
  let sRaf = 0;
  const updateStrips = () => {
    sRaf = 0;
    stripState.forEach(o => o.upd());
  };
  const kickStrips = () => { if (!sRaf) sRaf = requestAnimationFrame(updateStrips); };
  const scrollStrip = (st, dir) => {
    const m = st.querySelector(".yt-mini");
    const cs = getComputedStyle(st);
    const gap = parseFloat(cs.columnGap || cs.gap) || 6;
    const step = (m ? m.offsetWidth : 76) + gap;
    const delta = (rtl() ? -1 : 1) * dir * step;
    st.scrollBy({ left: delta, behavior: reduce ? "auto" : "smooth" });
  };
  strips.forEach(st => {
    const card = st.closest(".yt-card");
    const bp = card ? card.querySelector(".yt-sprev") : null;
    const bn = card ? card.querySelector(".yt-snext") : null;
    const upd = () => {
      const items = st.children;
      const first = items[0], last = items[items.length - 1];
      if (!first || !last) return;
      const max = Math.max(0, st.scrollWidth - st.clientWidth);
      const scrollable = max > 3;
      if (card) card.classList.toggle("has-scroll", scrollable);
      if (!scrollable) {
        if (card) card.classList.remove("is-end");
        if (bp) bp.disabled = true;
        if (bn) bn.disabled = true;
        return;
      }
      const sr = st.getBoundingClientRect(), fr = first.getBoundingClientRect(), lr = last.getBoundingClientRect();
      const pad = 10;
      let atStart, atEnd;
      if (rtl()) {
        atStart = fr.right <= sr.right - pad + 5;
        atEnd = lr.left >= sr.left + pad - 5;
      } else {
        atStart = fr.left >= sr.left + pad - 5;
        atEnd = lr.right <= sr.right - pad + 5;
      }
      if (bp) bp.disabled = atStart;
      if (bn) bn.disabled = atEnd;
      if (card) card.classList.toggle("is-end", atEnd);
    };
    stripState.push({ st, upd });
    st.addEventListener("scroll", kickStrips, { passive: true });
    if (bp) bp.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); scrollStrip(st, -1); });
    if (bn) bn.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); scrollStrip(st, 1); });
    /* mouse drag inside the strip (touch keeps native scroll); stop it reaching the rail drag */
    let sd = null;
    st.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      e.stopPropagation();
      sd = { x: e.clientX, sl: st.scrollLeft, moved: false };
      const move = ev => {
        if (!sd) return;
        const dx = ev.clientX - sd.x;
        if (!sd.moved && Math.abs(dx) > 5) { sd.moved = true; st.classList.add("is-drag"); }
        if (sd.moved) st.scrollLeft = sd.sl - dx * (rtl() ? -1 : 1);
      };
      const up = () => {
        if (!sd) return;
        st.classList.remove("is-drag");
        if (sd.moved) sup = performance.now() + 140;
        sd = null;
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        removeEventListener("pointercancel", up);
        kickStrips();
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
      addEventListener("pointercancel", up);
    });
    st.addEventListener("dragstart", e => e.preventDefault());
  });
  sec.addEventListener("click", e => {
    if (performance.now() >= sup) return;
    const a = e.target.closest && e.target.closest(".yt-mini");
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
  }, true);

  /* 9 · labels + Arabic image alts follow the page language */
  const T = {
    en: { rail: "YouTube playlists", prev: "Previous playlist", next: "Next playlist", sprev: "Previous video", snext: "Next video" },
    ar: { rail: "قوائم تشغيل يوتيوب", prev: "القائمة السابقة", next: "القائمة التالية", sprev: "الفيديو السابق", snext: "الفيديو التالي" }
  };
  const imgs = [...sec.querySelectorAll("img[data-alt-ar]")];
  const syncLang = () => {
    const l = rtl() ? "ar" : "en", t = T[l];
    rail.setAttribute("aria-label", t.rail);
    if (prev) prev.setAttribute("aria-label", t.prev);
    if (next) next.setAttribute("aria-label", t.next);
    sec.querySelectorAll(".yt-sprev").forEach(b => b.setAttribute("aria-label", t.sprev));
    sec.querySelectorAll(".yt-snext").forEach(b => b.setAttribute("aria-label", t.snext));
    imgs.forEach(im => { const v = im.getAttribute(l === "ar" ? "data-alt-ar" : "data-alt-en"); if (v) im.alt = v; });
  };
  syncLang();
  new MutationObserver(() => {
    syncLang();
    setTimeout(() => {
      layoutRail();
      if (mode === "scroll") centreCard(active, false);
      kick(); kickStrips();
    }, 60);
  }).observe(root, { attributes: true, attributeFilter: ["lang", "dir"] });

  /* 10 · first card centred on load, layout/mode kept on resize, fonts and language switch */
  const settle = () => { layoutRail(); if (mode === "scroll") centreCard(active, false); mark(); kickStrips(); };
  requestAnimationFrame(settle);
  setTimeout(settle, 120); setTimeout(settle, 450); setTimeout(settle, 1200);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
  let rz = 0;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(settle, 90);
  });
  if (window.ResizeObserver) {
    let ro = 0;
    new ResizeObserver(() => { clearTimeout(ro); ro = setTimeout(settle, 80); }).observe(wrap);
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
