/* SYNCED 2026-12-20: source regenerated from the live script.min.js — the .min was newer than the source (cursor follower + music/veil). Do not edit the .min directly; edit this file and run tools/build-min.sh. */
"scrollRestoration" in history && (history.scrollRestoration = "manual");
{
    const e = () => {
            location.hash && history.replaceState(null, "", location.pathname + location.search), window.scrollTo({
                top: 0,
                left: 0,
                behavior: "instant"
            })
        },
        t = !!location.hash,
        n = document.getElementById("enterGate"),
        o = () => !(!n || !n.isConnected);
    e(), document.addEventListener("DOMContentLoaded", () => {
        (t || o()) && e()
    }), addEventListener("load", () => {
        (t || o()) && e(), [150, 500, 1200].forEach(t => setTimeout(() => {
            o() && e()
        }, t))
    }), n && ["click", "keydown"].forEach(t => n.addEventListener(t, e, !0)), addEventListener("pageshow", t => {
        t.persisted && e()
    })
}(() => {
    "use strict";
    document.getElementById("themeBtn")?.remove(), document.querySelectorAll(".theme-btn").forEach(e => e.remove());
    const e = {
            get(e) {
                try {
                    return localStorage.getItem(e)
                } catch {
                    return null
                }
            },
            set(e, t) {
                try {
                    localStorage.setItem(e, t)
                } catch {}
            }
        },
        t = () => "ar" === document.documentElement.lang,
        n = document.getElementById("toastHost"),
        o = (e, t = "", o = "info", r = 3400) => {
            if (!n) return;
            const a = document.createElement("div");
            a.className = "toast toast-" + o, a.setAttribute("role", "status");
            a.innerHTML = `<span class="toast-icon" aria-hidden="true">${{info:"✦",success:"✓",theme:"◐",welcome:"✦"}[o]||"✦"}</span>\n    <div class="toast-body"><div class="toast-title">${e}</div>${t?`<div class="toast-msg">${t}</div>`:""}</div>`, n.appendChild(a), requestAnimationFrame(() => requestAnimationFrame(() => a.classList.add("show"))), setTimeout(() => {
                a.classList.remove("show"), setTimeout(() => a.remove(), 400)
            }, r)
        };
    window.showToast = o, window.__tiamoStore = e, window.__isArabic = t;
    let r = null,
        a = 0;
    const i = (e = "toggle", t = {}) => {
        try {
            const n = performance.now();
            if (n - a < 160) return;
            a = n, r || (r = new Audio("audio/lang.mp3"), r.preload = "auto");
            const o = r;
            o.pause(), o.currentTime = 0;
            const i = t && t.to || e;
            "ar" === i ? (o.playbackRate = .88, o.volume = .42) : "en" === i ? (o.playbackRate = 1.12, o.volume = .4) : (o.playbackRate = 1, o.volume = .4);
            const s = o.play();
            s && "function" == typeof s.catch && s.catch(() => {})
        } catch (e) {}
    };
    window.playUiSound = i;
    const s = {
            en: "Hello Tiamo 👋 I found your portfolio and I'd like to discuss a creative project.",
            ar: "مرحبًا تيامو 👋 وجدت ملف أعمالك وأريد مناقشة مشروع إبداعي."
        },
        c = {
            en: {
                lang: "Switch to Arabic",
                menu: "Menu",
                down: "Scroll to bottom",
                up: "Scroll to top",
                slide: e => `Go to slide ${e}`,
                prev: "Previous",
                next: "Next"
            },
            ar: {
                lang: "التبديل إلى الإنجليزية",
                menu: "القائمة",
                down: "انتقل لأسفل الصفحة",
                up: "انتقل لأعلى الصفحة",
                slide: e => `اذهب إلى الشريحة ${e}`,
                prev: "السابق",
                next: "التالي"
            }
        },
        l = document.getElementById("langBtn"),
        d = document.getElementById("menuBtn"),
        u = document.getElementById("nav"),
        m = t => {
            const n = c[t = "ar" === t ? "ar" : "en"],
                r = window.scrollY || document.documentElement.scrollTop || 0,
                a = (document.querySelector(".site-header")?.offsetHeight || 68) + Math.min(90, .1 * innerHeight),
                u = ["about", "services", "work", "creation", "beforeafter", "contact"];
            let m = "home",
                h = 0;
            if (r >= 40) {
                for (const e of u) {
                    const t = document.getElementById(e);
                    if (!t) continue;
                    t.getBoundingClientRect().top <= a && (m = e)
                }
                const e = "home" === m ? null : document.getElementById(m);
                e && (h = r - (e.getBoundingClientRect().top + r))
            }
            window.__langScrollLock = !0;
            const p = e => {
                let t = r;
                if ("home" === m && r < 40) t = 0;
                else {
                    const e = "home" === m ? null : document.getElementById(m);
                    if (e) {
                        const n = e.getBoundingClientRect().top + (window.scrollY || 0);
                        t = Math.max(0, n + h)
                    }
                }
                const n = Math.max(0, document.documentElement.scrollHeight - innerHeight);
                t = Math.max(0, Math.min(Math.round(t), n));
                try {
                    window.__lenis && "function" == typeof window.__lenis.scrollTo ? window.__lenis.scrollTo(t, {
                        immediate: !!e,
                        duration: e ? 0 : .01
                    }) : window.scrollTo({
                        top: t,
                        left: 0,
                        behavior: "instant" in document.documentElement.style ? "instant" : "auto"
                    })
                } catch (e) {
                    window.scrollTo(0, t)
                }
            };
            document.documentElement.lang = t, document.documentElement.dir = "ar" === t ? "rtl" : "ltr", document.querySelectorAll("[data-en]").forEach(e => {
                const n = e.getAttribute("ar" === t ? "data-ar" : "data-en");
                null !== n && (e.innerHTML = n)
            }), l && (l.textContent = "ar" === t ? "EN" : "AR", l.setAttribute("aria-label", n.lang)), d?.setAttribute("aria-label", n.menu), document.querySelectorAll(".arrow.prev").forEach(e => e.setAttribute("aria-label", n.prev)), document.querySelectorAll(".arrow.next").forEach(e => e.setAttribute("aria-label", n.next)), document.querySelectorAll(".dots button").forEach((e, t) => e.setAttribute("aria-label", n.slide(+e.dataset.n || t + 1))), document.querySelectorAll('a[href*="wa.me/"]').forEach(e => {
                const n = e.href.split("?")[0];
                e.href = `${n}?text=${encodeURIComponent(s[t])}`
            }), e.set("tiamo-lang", t), p(!0), requestAnimationFrame(() => {
                p(!0);
                try {
                    window.__lenis && window.__lenis.resize && window.__lenis.resize()
                } catch (e) {}
                p(!0)
            }), [50, 120, 280, 500].forEach(e => setTimeout(() => {
                try {
                    window.__lenis && window.__lenis.resize && window.__lenis.resize()
                } catch (e) {}
                p(!0);
                try {
                    window.__updateActiveNav && window.__updateActiveNav()
                } catch (e) {}
                e >= 500 && (window.__langScrollLock = !1)
            }, e)), v(!0), window.__langToastReady && (i("lang", {
                to: t
            }), o("ar" === t ? "العربية" : "English", "ar" === t ? "تم التبديل إلى اللغة العربية" : "Switched to English", "success", 2600)), "function" == typeof window.__restaggerHero && window.__restaggerHero()
        },
        h = document.getElementById("scrollOrbit");
    let p = null,
        g = !1;
    const f = () => {
        const e = document.documentElement.scrollHeight - innerHeight;
        return e > 0 ? scrollY / e : 0
    };

    function v(e = !1) {
        if (!h) return;
        const n = f() > .5;
        if (!e && n === p) return;
        p = n, h.classList.toggle("is-up", n);
        const o = h.querySelector(".scroll-orbit-core"),
            r = h.querySelector(".scroll-orbit-label");
        o && (o.textContent = n ? "⌃" : "⌄"), h.setAttribute("aria-label", c[t() ? "ar" : "en"][n ? "up" : "down"]), r && (r.setAttribute("data-en", n ? "TOP" : "DOWN"), r.setAttribute("data-ar", n ? "للأعلى" : "لأسفل"), r.textContent = r.getAttribute(t() ? "data-ar" : "data-en"))
    }
    h?.addEventListener("click", () => {
        window.__scrollOrbitDir = p ? "up" : "down";
        try {
            window.playScrollOrbitSound && window.playScrollOrbitSound()
        } catch (e) {}
        window.__tmJumpUntil = performance.now() + 2200, window.scrollTo({
            top: p ? 0 : document.documentElement.scrollHeight,
            behavior: "smooth"
        })
    }), addEventListener("scroll", () => {
        g || (g = !0, requestAnimationFrame(() => {
            v(), g = !1
        }))
    }, {
        passive: !0
    }), addEventListener("resize", () => v());
    const y = () => {
        u?.classList.contains("open") && (u.classList.remove("open"), d?.setAttribute("aria-expanded", "false"))
    };
    d?.setAttribute("aria-expanded", "false"), d?.addEventListener("click", () => {
        const e = u?.classList.toggle("open");
        d.setAttribute("aria-expanded", String(!!e))
    }), u?.querySelectorAll("a").forEach(e => e.addEventListener("click", y)), (() => {
        let e = null,
            t = null,
            n = 0,
            o = 0;
        const r = {
            up: .48,
            down: .4
        };
        let a = null;
        const i = () => {
                if (!a && "file:" !== location.protocol) try {
                    const e = window.AudioContext || window.webkitAudioContext;
                    if (!e) return;
                    const t = new e,
                        n = t.createDynamicsCompressor();
                    n.threshold.value = -4, n.knee.value = 0, n.ratio.value = 20, n.attack.value = .002, n.release.value = .12, n.connect(t.destination), a = {
                        ctx: t,
                        buf: null,
                        out: n
                    }, fetch("audio/scroll.mp3").then(e => e.ok ? e.arrayBuffer() : Promise.reject()).then(e => new Promise((n, o) => {
                        const r = t.decodeAudioData(e, n, o);
                        r && r.catch && r.catch(o)
                    })).then(e => {
                        a && (a.buf = e)
                    }).catch(() => {})
                } catch (e) {
                    a = null
                }
            },
            s = s => {
                try {
                    const c = performance.now();
                    if ("nav" === s) {
                        if (c - n < 90) return;
                        n = c, e || (e = new Audio("audio/nav.mp3"), e.preload = "auto");
                        const t = e.cloneNode();
                        t.volume = .5, t.playbackRate = 1;
                        const o = t.play();
                        return void(o && o.catch && o.catch(() => {}))
                    }
                    if (c - o < 100) return;
                    o = c, t || (t = new Audio("audio/scroll.mp3"), t.preload = "auto");
                    const l = "up" === window.__scrollOrbitDir ? "up" : "down";
                    if (a || i(), (e => {
                            if (!a || !a.buf) return !1;
                            try {
                                "suspended" === a.ctx.state && a.ctx.resume();
                                const t = a.ctx.createBufferSource();
                                t.buffer = a.buf, t.playbackRate.value = "up" === e ? 1.12 : .88;
                                const n = a.ctx.createGain();
                                return n.gain.value = 3 * r[e], t.connect(n), n.connect(a.out), t.start(0), !0
                            } catch (e) {
                                return !1
                            }
                        })(l)) return;
                    const d = t.cloneNode();
                    d.playbackRate = "up" === l ? 1.12 : .88, d.volume = Math.min(1, 3 * r[l]);
                    const u = d.play();
                    u && u.catch && u.catch(() => {})
                } catch (e) {}
            };
        window.playNavSound = () => s("nav"), window.playScrollOrbitSound = () => s("scroll");
        const c = () => {
            try {
                i(), a && "suspended" === a.ctx.state && a.ctx.resume()
            } catch (e) {}
            try {
                e || (e = new Audio("audio/nav.mp3"), e.preload = "auto", e.load()), t || (t = new Audio("audio/scroll.mp3"), t.preload = "auto", t.load())
            } catch (e) {}
            document.removeEventListener("pointerdown", c, !0)
        };
        document.addEventListener("pointerdown", c, !0)
    })(), (() => {
        const e = e => {
                const t = document.getElementById(e);
                if (!t || matchMedia("(max-width:900px)").matches) return void(t && (t.style.paddingBottom = ""));
                t.style.paddingBottom;
                t.style.paddingBottom = "0px";
                const n = t.getBoundingClientRect().top + scrollY,
                    o = n + t.offsetHeight,
                    r = (scrollY, innerHeight, n - (() => {
                        const e = document.querySelector(".site-header");
                        return (e ? e.getBoundingClientRect().height : 68) + 28
                    })() + innerHeight);
                let a = Math.ceil(r - o + 8);
                a = Math.max(80, Math.min(a, Math.floor(.55 * innerHeight))), t.style.paddingBottom = a + "px"
            },
            t = () => {
                e("about")
            };
        window.__fillAboutBA = t, "complete" === document.readyState ? setTimeout(t, 50) : addEventListener("load", () => setTimeout(t, 50)), addEventListener("resize", () => {
            clearTimeout(window.__fillAboutBA_t), window.__fillAboutBA_t = setTimeout(t, 120)
        })
    })(), (() => {
        const e = () => {
                const e = document.querySelector(".site-header");
                return (e ? e.getBoundingClientRect().height : 68) + 28
            },
            t = e => {
                const t = Math.max(0, document.documentElement.scrollHeight - innerHeight),
                    n = Math.max(0, Math.min(Math.round(e), t));
                Math.abs(n - (window.scrollY || 0)) > .9 * innerHeight && (window.__tmJumpUntil = performance.now() + 1500), window.__lenis && "function" == typeof window.__lenis.scrollTo ? window.__lenis.scrollTo(n, {
                    duration: 1.15,
                    immediate: !1
                }) : scrollTo({
                    top: n,
                    behavior: "smooth"
                })
            },
            n = e => e.getBoundingClientRect().top + scrollY,
            o = o => {
                if ("findme" === o && "function" == typeof window.__frameFindMe && window.__frameFindMe()) return;
                if ("about" === o) return (() => {
                    const o = document.getElementById("about");
                    if (!o) return;
                    try {
                        window.__fillAboutBA && window.__fillAboutBA()
                    } catch (e) {}
                    if ("function" == typeof window.__frameAbout && window.__frameAbout()) return;
                    const r = o.querySelector(".section-kicker");
                    t(n(r || o) - e() - 40)
                })();
                if ("services" === o) return (() => {
                    const o = document.getElementById("services");
                    if (!o) return;
                    if ("function" == typeof window.__frameServices && document.getElementById("sv")) return window.__frameServices();
                    try {
                        window.__servicesReset && window.__servicesReset()
                    } catch (e) {}
                    const r = o.querySelector(".section-kicker") || o.querySelector(".section-heading-scroll") || o;
                    t(n(r) - e()), setTimeout(() => {
                        try {
                            window.__updateActiveNav && window.__updateActiveNav()
                        } catch (e) {}
                    }, 400)
                })();
                if ("beforeafter" === o) return (() => {
                    const o = document.getElementById("beforeafter");
                    if (!o) return;
                    try {
                        window.__fillAboutBA && window.__fillAboutBA()
                    } catch (e) {}
                    const r = o.querySelector(".section-kicker"),
                        a = o.querySelector(".ba-viewer") || o.querySelector(".ba-layout");
                    let i = n(r || o);
                    a && (i = Math.min(i, n(a))), t(i - e() - 8)
                })();
                if ("contact" === o) return (() => {
                    const e = document.getElementById("contact");
                    if (!e) return;
                    const o = parseFloat(getComputedStyle(e).scrollMarginTop) || 0,
                        r = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
                    t(Math.max(0, n(e) - o - r)), setTimeout(() => {
                        try {
                            window.__updateActiveNav && window.__updateActiveNav()
                        } catch (e) {}
                    }, 400)
                })();
                if ("brief" === o || "process" === o) {
                    const e = document.getElementById(o);
                    return void(e && (t(n(e) + 2), setTimeout(() => {
                        try {
                            window.__updateActiveNav && window.__updateActiveNav()
                        } catch (e) {}
                    }, 400)))
                }
                if ("cinema" === o) {
                    const e = document.getElementById("cinema");
                    return void(e && (t(n(e) + 2), setTimeout(() => {
                        try {
                            window.__updateActiveNav && window.__updateActiveNav()
                        } catch (e) {}
                    }, 400)))
                }
                if ("home" === o) return t(0), void setTimeout(() => {
                    try {
                        window.__updateActiveNav && window.__updateActiveNav()
                    } catch (e) {}
                }, 350);
                if ("work" === o && "function" == typeof window.__frameWork && document.getElementById("ws")) return window.__frameWork();
                const r = document.getElementById(o);
                r && ((o => {
                    if (!o) return;
                    const r = o.querySelector(".section-kicker"),
                        a = o.querySelector(".section-heading-scroll") || o.querySelector(".section-title") || o.querySelector("h2");
                    t(n(r || a || o) - e())
                })(r), setTimeout(() => {
                    try {
                        window.__updateActiveNav && window.__updateActiveNav()
                    } catch (e) {}
                }, 400))
            };
        window.__frameSection = o, document.querySelectorAll("#nav a[href^='#']").forEach(e => {
            e.addEventListener("click", t => {
                const n = (e.getAttribute("href") || "").replace(/^#/, "");
                if (n && (document.getElementById(n) || "home" === n)) {
                    t.preventDefault();
                    try {
                        window.playNavSound && window.playNavSound()
                    } catch (e) {}
                    history.pushState(null, "", "#" + n), requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            setTimeout(() => o(n), 30)
                        })
                    })
                }
            }, !0)
        })
    })(), addEventListener("scroll", y, {
        passive: !0
    }), document.addEventListener("click", e => {
        u?.contains(e.target) || d?.contains(e.target) || y()
    });
    const w = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const e = new IntersectionObserver(t => t.forEach(t => {
            t.isIntersecting && (t.target.classList.add("visible"), e.unobserve(t.target))
        }), {
            threshold: .12
        });
        w.forEach(t => e.observe(t))
    } else w.forEach(e => e.classList.add("visible"));
    document.querySelector(".about-photo"), document.getElementById("about");
    document.querySelectorAll(".logo-img").forEach(e => {
        e.addEventListener("error", () => {
            const t = document.createElement("span");
            t.className = "logo-mark", t.textContent = "TM", e.replaceWith(t)
        }, {
            once: !0
        })
    }), document.querySelectorAll(".slides img").forEach(e => {
        e.addEventListener("error", () => e.closest("figure")?.classList.add("is-missing"), {
            once: !0
        })
    }), document.querySelectorAll(".slider").forEach(e => {
        const n = e.querySelector(".slides");
        let o = [...e.querySelectorAll(".slides>figure")];
        const r = e.querySelector(".prev"),
            a = e.querySelector(".next"),
            i = e.querySelector(".dots");
        if (!n || !o.length) return;
        let s = 0,
            l = !1,
            d = !1,
            u = !0,
            m = null,
            cn = !("IntersectionObserver" in window);
        const h = e.classList.contains("video-slider") && e.querySelector("video") ? 2147e6 : +e.dataset.delay || 4e3,
            p = () => o.length > 1 && u && !l && !d && !document.hidden;
        e.setAttribute("role", "region"), e.setAttribute("aria-roledescription", "carousel"), e.tabIndex = 0;
        const g = () => {
                o.forEach((e, t) => {
                    const n = t === s;
                    e.classList.toggle("is-active", n), e.toggleAttribute("inert", !n), e.setAttribute("aria-hidden", String(!n)), ((e, t) => {
                        if (!t || !cn) return void e.style.removeProperty("--media-bg");
                        const n = e.querySelector("img"),
                            o = n && (n.currentSrc || n.src) || "";
                        o && e.style.setProperty("--media-bg", `url("${o.replace(/"/g,"%22")}")`)
                    })(e, (e => e === s || e === (s + 1) % o.length || e === (s - 1 + o.length) % o.length)(t));
                    const r = o.length;
                    let a = t - s;
                    a > r / 2 ? a -= r : a < -r / 2 && (a += r);
                    const i = Math.max(-2, Math.min(2, a));
                    e.style.setProperty("--o", i), e.style.setProperty("--a", Math.abs(i)), e.style.setProperty("--v", Math.abs(i) <= 1 ? 1 : 0)
                }), i?.querySelectorAll("button").forEach((e, t) => {
                    e.classList.toggle("active", t === s), t === s ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current")
                })
            },
            f = () => {
                clearInterval(m), m = null, p() && (m = setInterval(() => {
                    p() && v(s + 1)
                }, h))
            };

        function v(e, t = !1) {
            s = (e + o.length) % o.length, n.style.transform = `translate3d(${100*-s}%,0,0)`, g(), t && f()
        }
        const y = () => {
            i && (i.textContent = "", o.forEach((e, n) => {
                const o = document.createElement("button");
                o.type = "button", o.dataset.n = n + 1, o.setAttribute("aria-label", c[t() ? "ar" : "en"].slide(n + 1)), o.addEventListener("click", e => {
                    e.preventDefault(), e.stopPropagation(), v(n, !0)
                }), i.appendChild(o)
            }))
        };
        y(), e.addEventListener("tm:refresh", () => {
            const t = o[s];
            o = [...e.querySelectorAll(".slides>figure")], s = Math.max(0, o.indexOf(t)), y(), v(s)
        }), r?.addEventListener("click", e => {
            e.preventDefault(), e.stopPropagation(), v(s - 1, !0)
        }), a?.addEventListener("click", e => {
            e.preventDefault(), e.stopPropagation(), v(s + 1, !0)
        }), e.addEventListener("click", t => {
            if (o.length < 2 || t.target.closest("a,button,.dots")) return;
            const n = e.getBoundingClientRect(),
                r = (t.clientX - n.left) / n.width;
            r < .15 ? v(s - 1, !0) : r > .85 && v(s + 1, !0)
        }), e.addEventListener("pointerenter", e => {
            "mouse" === e.pointerType && (l = !0, f())
        }), e.addEventListener("pointerleave", e => {
            "mouse" === e.pointerType && (l = !1, f())
        }), e.addEventListener("focusin", () => {
            l = !0, f()
        }), e.addEventListener("focusout", () => {
            l = !1, f()
        }), e.addEventListener("keydown", e => {
            "ArrowRight" === e.key && (e.preventDefault(), v(s + 1, !0)), "ArrowLeft" === e.key && (e.preventDefault(), v(s - 1, !0))
        });
        let w = null,
            b = null;
        e.addEventListener("touchstart", e => {
            w = e.changedTouches[0].clientX, b = e.changedTouches[0].clientY, d = !0
        }, {
            passive: !0
        }), e.addEventListener("touchend", e => {
            if (null !== w) {
                const t = e.changedTouches[0].clientX - w,
                    n = e.changedTouches[0].clientY - b;
                Math.abs(t) > 45 && Math.abs(t) > 1.2 * Math.abs(n) && v(s + (t < 0 ? 1 : -1), !0)
            }
            w = b = null, d = !1, f()
        }, {
            passive: !0
        }), e.addEventListener("touchcancel", () => {
            w = b = null, d = !1, f()
        }, {
            passive: !0
        }), "IntersectionObserver" in window ? (new IntersectionObserver(e => {
            u = e[0].isIntersecting, f()
        }, {
            threshold: .2
        }).observe(e), new IntersectionObserver(e => {
            const t = e.some(e => e.isIntersecting);
            t !== cn && (cn = t, g())
        }, {
            rootMargin: "100% 0px"
        }).observe(e)) : cn = !0, document.addEventListener("visibilitychange", f), v(0), f()
    });
    const b = document.getElementById("mediaLightbox"),
        E = document.getElementById("lightboxImage"),
        L = document.querySelector(".lightbox-close"),
        x = document.querySelector(".lightbox-prev"),
        A = document.querySelector(".lightbox-next"),
        M = document.getElementById("lightboxCount");
    let _ = null,
        S = [],
        q = 0,
        T = 0;
    const k = () => {
        try {
            const e = performance.now();
            if (e - T < 280) return;
            T = e, window.__openAudio || (window.__openAudio = new Audio("audio/open.mp3"), window.__openAudio.preload = "auto", window.__openAudio.volume = .55);
            const t = window.__openAudio;
            t.pause(), t.currentTime = 0;
            const n = t.play();
            n && n.catch && n.catch(() => {})
        } catch (e) {}
    };
    window.playOpenSound = k;
    const I = () => {
            b?.classList.contains("open") && (b.classList.remove("open"), b.setAttribute("aria-hidden", "true"), document.body.classList.remove("lightbox-open"), E?.removeAttribute("src"), M && (M.textContent = ""), _?.focus?.(), _ = null, S = [], q = 0)
        },
        B = (e, t = !1) => {
            if (!S.length || !E) return;
            q = (e + S.length) % S.length;
            const n = S[q];
            E.classList.add("lb-swap"), setTimeout(() => {
                E.src = n.src, E.alt = n.alt, E.classList.remove("lb-swap")
            }, 140), M && (M.textContent = String(q + 1).padStart(2, "0") + " / " + String(S.length).padStart(2, "0")), t && k()
        },
        P = e => {
            const t = e.dataset.full || e.querySelector("img")?.src;
            if (!t || !b || !E) return;
            if (b.classList.contains("open") && _ === e) return;
            _ = e, S = (e => [...(e.closest(".gallery-card") || document.getElementById("work") || document).querySelectorAll(".media-open")].filter(e => !(!e.dataset.full && !e.querySelector("img")?.src)).map(e => ({
                src: e.dataset.full || e.querySelector("img")?.src,
                alt: e.querySelector("img")?.alt || "Tiamo Mohamad artwork",
                el: e
            })))(e), q = Math.max(0, S.findIndex(n => n.el === e || n.src === t)), q < 0 && (q = 0), S.length || (S = [{
                src: t,
                alt: e.querySelector("img")?.alt || "Tiamo Mohamad artwork",
                el: e
            }], q = 0), E.src = S[q].src, E.alt = S[q].alt, E.classList.remove("lb-swap"), M && (M.textContent = String(q + 1).padStart(2, "0") + " / " + String(S.length).padStart(2, "0"));
            const n = S.length > 1;
            x && (x.style.display = n ? "" : "none"), A && (A.style.display = n ? "" : "none"), b.classList.add("open"), b.setAttribute("aria-hidden", "false"), document.body.classList.add("lightbox-open"), k(), setTimeout(() => L?.focus(), 60)
        };
    document.addEventListener("click", e => {
        const t = e.target.closest?.(".media-open");
        t && (e.preventDefault(), e.stopPropagation(), P(t))
    }), x?.addEventListener("click", e => {
        e.stopPropagation(), B(q - 1, !0)
    }), A?.addEventListener("click", e => {
        e.stopPropagation(), B(q + 1, !0)
    }), b?.addEventListener("click", e => {
        e.target === b && I()
    }), L?.addEventListener("click", I), document.addEventListener("keydown", e => {
        "Escape" === e.key && (I(), y()), b?.classList.contains("open") && ("ArrowRight" === e.key && (e.preventDefault(), B(q + 1, !0)), "ArrowLeft" === e.key && (e.preventDefault(), B(q - 1, !0)), "Tab" === e.key && (e.preventDefault(), L?.focus()))
    });
    let C = 0;
    b?.addEventListener("touchstart", e => {
        C = e.touches[0].clientX
    }, {
        passive: !0
    }), b?.addEventListener("touchend", e => {
        if (!b.classList.contains("open")) return;
        const t = e.changedTouches[0].clientX - C;
        Math.abs(t) > 50 && B(q + (t < 0 ? 1 : -1), !0)
    }, {
        passive: !0
    });
    /* GROUP 4 (2026-12-20): real alt texts, written from the actual images.
       {en, ar} per picture; the page language picks one (t() = isArabic).
       Unknown numbers fall back to the old generic "Photo manipulation N". */
    const ALT_PM = {
        1: { en: "Man in a pinstripe suit holding a laughing toddler in a pink dress, three-panel photo collage", ar: "رجل ببدلة مخططة يحمل طفلة تضحك بفستان وردي، كولاج من ثلاث صور" },
        2: { en: "Older man in a red sweater and a young woman in a black hijab at a cafe, three-panel photo collage", ar: "رجل كبير بكنزة حمراء وشابة بحجاب أسود في مقهى، كولاج من ثلاث صور" },
        3: { en: "Elderly woman with white curly hair in a pink floral top, polished portrait beside the original photo", ar: "سيدة مسنة بشعر أبيض مجعد وبلوزة وردية، صورة محسّنة بجانب الأصلية" },
        4: { en: "Moustached man in a grey three-piece suit beside a black-and-gold trophy, Safety Eng Bassem Wageh", ar: "رجل بشارب ببدلة رمادية بجانب كأس ذهبي وأسود، Safety Eng Bassem Wageh" },
        5: { en: "Mirror selfie of a young man with glasses, muscled physique beside his natural build", ar: "سيلفي مرآة لشاب بنظارة، جسم عضلي بجانب جسمه الطبيعي" },
        6: { en: "Man in a black suit hugging a woman with long dark-red hair, with a Facebook request message", ar: "رجل ببدلة سوداء يحتضن امرأة بشعر أحمر داكن طويل، مع رسالة طلب من فيسبوك" },
        7: { en: "Three boys standing on grass, sharp colour restoration beside the faded scratched original", ar: "ثلاثة أولاد واقفين على العشب، ترميم حاد ملون بجانب الأصلية الباهتة المخدوشة" },
        8: { en: "Young girl in a pink-and-blue dress in a sunny park, beside the original photo of her in a wheelchair indoors", ar: "فتاة صغيرة بفستان وردي وأزرق في حديقة مشمسة، بجانب صورتها الأصلية على كرسي متحرك داخل البيت" }
    };
    const ALT_PROJECT = {
        1: { en: "Three men in black suits on a red carpet holding framed Photoshop Mode posters", ar: "ثلاثة رجال ببدل سوداء على سجادة حمراء يحملون ملصقات Photoshop Mode" },
        2: { en: "Silvara skincare brand identity: logo, colour palette, cleansing balm and spray bottle", ar: "هوية علامة العناية بالبشرة Silvara: الشعار ولوحة الألوان وبلسم وسبري" },
        3: { en: "Victoria's Secret Candy Baby fragrance mist and lotion with pink candy clouds and crystals", ar: "عطر ولوشن Candy Baby من Victoria's Secret مع غيوم حلوى وردية وبلورات" },
        4: { en: "QoyodPay Saudi National Day ad: phone payment of 3,900 SAR and Visa cards, green-lit heritage architecture", ar: "إعلان QoyodPay لليوم الوطني السعودي: دفع 3900 ريال بالهاتف وبطاقات فيزا وعمارة تراثية خضراء" },
        5: { en: "QoyodPay Visa cards ad: green and black Visa cards in front of heritage mud-brick architecture at night", ar: "إعلان بطاقات QoyodPay فيزا: بطاقات خضراء وسوداء أمام عمارة تراثية ليلاً" },
        6: { en: "Photoshop Mode Holographic Creative Hub neon poster listing image editing and video services", ar: "ملصق نيون Photoshop Mode Holographic Creative Hub يعرض خدمات التعديل والفيديو" },
        7: { en: "Futuristic smartphone floating over a glowing blue hexagonal grid", ar: "هاتف ذكي مستقبلي يطفو فوق شبكة سداسية زرقاء متوهجة" },
        8: { en: "Power in Your Hands Redmi Turbo 5 max phone ad with specifications in English and Arabic", ar: "إعلان هاتف Redmi Turbo 5 max: القوة بين يديك، مع المواصفات" },
        9: { en: "Moustached man in a red shirt holding a laptop, surrounded by floating e-commerce and dollar icons", ar: "رجل بشارب بقميص أحمر يحمل لابتوب وحوله أيقونات تجارة إلكترونية ودولار" },
        10: { en: "Photoshop Mode Tiamo Mohamad neon graffiti logo on a dark wall", ar: "شعار Photoshop Mode Tiamo Mohamad بنيون جرافيتي على حائط داكن" },
        11: { en: "Black panther in a white Saudi thobe and red-check shemagh, luxury is a lifestyle", ar: "نمر أسود بثوب سعودي أبيض وشماغ أحمر، الفخامة أسلوب حياة" },
        12: { en: "Velmora luxury green perfume bottle with black roses, Arabic advertisement", ar: "زجاجة عطر Velmora خضراء فاخرة مع ورود سوداء، إعلان عربي" },
        13: { en: "Mercedes-Benz S 500 ad: black sedan in a neon-blue futuristic city at night", ar: "إعلان Mercedes-Benz S 500: سيارة سوداء في مدينة مستقبلية زرقاء ليلاً" },
        14: { en: "Second Beyond Every Step black luxury sneaker on marble, city skyline at dusk", ar: "حذاء Second أسود فاخر على رخام، أفق مدينة عند الغروب" },
        15: { en: "Shadow Vision sunglasses ad: white cat in green sunglasses and a hoodie, green neon light", ar: "إعلان نظارات Shadow Vision: قط أبيض بنظارة خضراء وهودي، إضاءة خضراء" }
    };
    const altFor = (cfg, n) => {
        const tbl = cfg.prefix.indexOf("/pm") >= 0 ? ALT_PM : ALT_PROJECT;
        const d = tbl[n];
        if (!d) return cfg.alt + " " + n;
        return t() ? d.ar : d.en;
    };
    const F = [{
            card: 0,
            prefix: "images/pm",
            exts: ["webp", "jpg", "png"],
            alt: "Photo manipulation"
        }, {
            card: 2,
            prefix: "images/project",
            exts: ["webp", "jpg", "png"],
            alt: "Advertising project"
        }],
        H = {};
    (() => {
        const e = [...document.querySelectorAll(".gallery-card")],
            n = e => {
                const t = /(\d*)\.[a-z0-9]+(?:\?.*)?$/i.exec(e || "");
                return t && t[1] ? +t[1] : 0
            },
            o = async o => {
                const r = e[o.card],
                    a = r && r.querySelector(".slider"),
                    i = a && a.querySelector(".slides");
                if (!i) return;
                const s = [...i.querySelectorAll(":scope > figure")],
                    c = new Set(s.map(e => n(e.querySelector("img")?.getAttribute("src"))));
                let l = s.length,
                    d = Math.max(0, ...c) + 4;
                const u = [];
                for (; l < 30;) {
                    const e = [];
                    for (let t = 1; t <= Math.min(d, 30); t++) c.has(t) || e.push(t);
                    if (!e.length) break;
                    e.forEach(e => c.add(e));
                    const t = (await Promise.all(e.map(async e => {
                        /* FIX (2026-12-20): probe extensions in PARALLEL again, as before Group 3.
                           Group 3 made it sequential (webp, await, jpg, await, png): a missing
                           number cost 3 sequential round-trips, and from Egypt to GitHub Pages
                           the probes piled up, the tab kept spinning and gallery images opened
                           late. Parallel costs one round-trip per missing number — this is the
                           original behaviour. Auto-add is unchanged: pmN / projectN still appear
                           by themselves, GAP=4 look-ahead and MAX 30 stay exactly as before. */
                        const ok = await Promise.all(o.exts.map(ext => {
                            const url = o.prefix + e + "." + ext;
                            return new Promise(res => {
                                const img = new Image;
                                img.onload = () => res(img.naturalWidth > 0), img.onerror = () => res(!1), img.src = url
                            })
                        })),
                            k = ok.indexOf(!0);
                        return k < 0 ? null : {
                            n: e,
                            url: o.prefix + e + "." + o.exts[k]
                        }
                    }))).filter(Boolean);
                    if (!t.length) break;
                    t.forEach(e => {
                        l < 30 && (u.push(e), l++)
                    }), d = Math.max(d, ...t.map(e => e.n)) + 4
                }
                u.length && (u.sort((e, t) => e.n - t.n).forEach(e => {
                    const r = ((e, n) => {
                            const o = document.createElement("figure"),
                                r = document.createElement("img");
                            if (r.src = n.url, r.alt = altFor(e, n.n), r.decoding = "async", e.reel) {
                                const a = H[e.prefix.split("/").pop() + n.n] || "https://www.facebook.com/tiamo.mohamad/";
                                o.className = "video-frame";
                                const i = document.createElement("a");
                                i.href = a, i.target = "_blank", i.rel = "noopener noreferrer", i.setAttribute("aria-label", "Watch reel " + n.n);
                                const s = document.createElement("i");
                                s.textContent = "▶";
                                const c = document.createElement("strong");
                                c.dataset.en = "WATCH REEL", c.dataset.ar = "شاهد الريل", c.textContent = t() ? "شاهد الريل" : "WATCH REEL", i.append(r, s, c), o.appendChild(i)
                            } else {
                                const e = document.createElement("button");
                                e.className = "media-open", e.type = "button", e.dataset.full = n.url, e.setAttribute("aria-label", "Open photo"), e.appendChild(r), o.appendChild(e)
                            }
                            return o
                        })(o, e),
                        a = [...i.querySelectorAll(":scope > figure")].find(t => n(t.querySelector("img")?.getAttribute("src")) > e.n);
                    a ? i.insertBefore(r, a) : i.appendChild(r)
                }), a.dispatchEvent(new Event("tm:refresh")))
            }, r = () => F.forEach(e => {
                o(e).catch(() => {})
            }), a = document.querySelector(".gallery-grid");
        if (a && "IntersectionObserver" in window) {
            const e = new IntersectionObserver(t => {
                t.some(e => e.isIntersecting) && (e.disconnect(), r())
            }, {
                rootMargin: "200px 0px"
            });
            e.observe(a)
        } else r()
    })();
    const O = document.querySelector(".cursor-glow");
    if (O && matchMedia("(pointer:fine)").matches) {
        let e = 0,
            t = 0,
            n = !1;
        addEventListener("pointermove", o => {
            e = o.clientX, t = o.clientY, n || (n = !0, requestAnimationFrame(() => {
                O.style.transform = `translate(${e}px,${t}px) translate(-50%,-50%)`, O.style.opacity = "1", n = !1
            }))
        }, {
            passive: !0
        })
    }
    const R = document.getElementById("particles"),
        W = R?.getContext("2d");
    if (R && W) {
        let e = [],
            t = 0,
            n = 0,
            o = 0,
            r = !1;
        const a = () => {
                const n = Math.min(devicePixelRatio || 1, 1.5);
                R.width = innerWidth * n, R.height = innerHeight * n, R.style.width = innerWidth + "px", R.style.height = innerHeight + "px", W.setTransform(n, 0, 0, n, 0, 0), e = Array.from({
                    length: Math.min(28, Math.floor(innerWidth / 40))
                }, () => ({
                    x: Math.random() * innerWidth,
                    y: Math.random() * innerHeight,
                    r: 1.3 * Math.random() + .3,
                    vx: .18 * (Math.random() - .5),
                    vy: .18 * (Math.random() - .5)
                })), t = innerWidth
            },
            i = () => {
                r && (W.clearRect(0, 0, innerWidth, innerHeight), W.fillStyle = "rgba(181,140,255,.45)", e.forEach(e => {
                    e.x += e.vx, e.y += e.vy, (e.x < 0 || e.x > innerWidth) && (e.vx *= -1), (e.y < 0 || e.y > innerHeight) && (e.vy *= -1), W.beginPath(), W.arc(e.x, e.y, e.r, 0, 2 * Math.PI), W.fill()
                }), n = requestAnimationFrame(i))
            },
            s = () => {
                r || (r = !0, a(), cancelAnimationFrame(n), n = requestAnimationFrame(i))
            };
        window.__startMainParticles = s, document.getElementById("enterGate") && document.body.classList.contains("gate-locked") || setTimeout(s, 120), addEventListener("resize", () => {
            clearTimeout(o), o = setTimeout(() => {
                r && innerWidth !== t && a()
            }, 150)
        }), document.addEventListener("visibilitychange", () => {
            document.hidden ? cancelAnimationFrame(n) : r && (cancelAnimationFrame(n), n = requestAnimationFrame(i))
        })
    } {
        const e = document.getElementById("about");
        e && e.classList.add("about-in"), ["services", "work", "beforeafter"].forEach(e => {
            const t = document.getElementById(e),
                n = t && t.querySelector(".section-title, .ba-copy");
            if (!t || !n) return;
            if (!("IntersectionObserver" in window)) return void t.classList.add("title-in");
            const o = new IntersectionObserver(e => {
                e.some(e => e.isIntersecting) && (t.classList.add("title-in"), o.disconnect())
            }, {
                rootMargin: "0px 0px -12% 0px",
                threshold: 0
            });
            o.observe(n)
        })
    } {
        const e = document.getElementById("tmOrb");
        if (e) {
            const n = document.querySelector(".core-hint"),
                o = document.getElementById("tmMini"),
                r = [...e.querySelectorAll(".ico-eq i")],
                a = o ? [...o.querySelectorAll(".mm-eq i")] : [],
                i = "audio/theme.mp3",
                s = .4,
                c = /^https?:$/.test(location.protocol),
                l = [0, 2, 4, 7, 12],
                d = [1, 3, 6, 10],
                u = {
                    en: {
                        play: "Play music",
                        pause: "Pause music",
                        tracks: "Music tracks"
                    },
                    ar: {
                        play: "تشغيل الموسيقى",
                        pause: "إيقاف الموسيقى",
                        tracks: "تراكات الموسيقى"
                    }
                };
            let m = null,
                h = null,
                p = null,
                g = null,
                f = null;
            const v = window.__tmMusic = {
                playing: !1,
                data: null,
                beat: 0
            };
            let X = i;
            let y = !1,
                w = 0,
                b = 0,
                E = 0,
                L = 0,
                x = 0,
                A = !0,
                M = !1;
            const _ = new Float32Array(l.length + d.length).fill(.5),
                S = () => {
                    const n = u[t() ? "ar" : "en"];
                    e.setAttribute("aria-label", y ? n.pause : n.play), o && o.setAttribute("aria-label", n.tracks)
                },
                q = () => {
                    if (!o) return;
                    const e = !!((y || v.held) && !A);
                    o.classList.toggle("show", e), o.tabIndex = e ? 0 : -1
                },
                T = () => {
                    M = !0, n && n.classList.remove("show")
                },
                k = t => {
                    y = t, v.playing = t, t && (v.held = !1), t || (v.beat = 0, v.data = null), e.classList.toggle("is-playing", t), e.setAttribute("aria-pressed", t ? "true" : "false"), t || (e.classList.remove("is-buffering"), e.style.removeProperty("--beat"), e.style.removeProperty("--sway"), e.style.removeProperty("--spin"), o && (o.classList.remove("is-live"), o.style.removeProperty("--beat"), o.style.removeProperty("--sway"), o.style.removeProperty("--spin")), r.concat(a).forEach(e => e.style.transform = ""));
                    const n = t && !p;
                    e.classList.toggle("no-fft", n), o && o.classList.toggle("no-fft", n), S(), q(), t && T(), document.dispatchEvent(new CustomEvent("tm-music", {
                        detail: {
                            playing: t
                        }
                    }))
                },
                I = () => {
                    m || (m = new Audio, m.preload = "auto", m.loop = !0, m.src = X, m.setAttribute("playsinline", ""), m.addEventListener("waiting", () => y && e.classList.add("is-buffering")), m.addEventListener("playing", () => e.classList.remove("is-buffering")), m.addEventListener("error", () => {
                        console.warn("Music file not found:", X), k(!1)
                    }))
                },
                B = () => {
                    if (!h && c) try {
                        const e = window.AudioContext || window.webkitAudioContext;
                        h = new e;
                        const t = h.createMediaElementSource(m);
                        p = h.createAnalyser(), p.fftSize = 128, p.smoothingTimeConstant = .6, p.minDecibels = -90, p.maxDecibels = -6, g = h.createGain(), g.gain.value = 0, t.connect(p), p.connect(g), g.connect(h.destination), f = new Uint8Array(p.frequencyBinCount)
                    } catch (e) {
                        h = p = g = f = null
                    }
                },
                P = (e, t) => {
                    if (g) {
                        const n = h.currentTime;
                        g.gain.cancelScheduledValues(n), g.gain.setValueAtTime(g.gain.value, n), g.gain.linearRampToValueAtTime(e, n + t / 1e3)
                    } else {
                        clearInterval(E);
                        const n = m.volume,
                            o = Math.max(1, Math.round(t / 40));
                        let r = 0;
                        E = setInterval(() => {
                            r++, m.volume = Math.min(1, Math.max(0, n + (e - n) * r / o)), r >= o && clearInterval(E)
                        }, 40)
                    }
                },
                C = new Float32Array(l.length + d.length).fill(.3),
                F = () => {
                    if (!y || !p) return;
                    p.getByteFrequencyData(f);
                    const t = (e, t, n) => {
                        const o = f[e] / 255;
                        _[t] += .04 * (o - _[t]);
                        const r = Math.max(n, Math.min(1, .5 + 2.4 * (o - _[t]) + .3 * (o - .5)));
                        return C[t] += (r - C[t]) * (r > C[t] ? .5 : .13), C[t]
                    };
                    for (let e = 0; e < r.length; e++) r[e].style.transform = "scaleY(" + t(l[e], e, .24).toFixed(3) + ")";
                    const n = o && o.classList.contains("show");
                    for (let e = 0; e < a.length; e++) {
                        const o = t(d[e], l.length + e, .3);
                        n && (a[e].style.transform = "scaleY(" + o.toFixed(3) + ")")
                    }
                    const i = (f[0] + f[1] + f[2]) / 765,
                        s = (f[6] + f[8] + f[10]) / 765,
                        c = (f[16] + f[20] + f[24]) / 765;
                    x = x < 0 ? i : x + .05 * (i - x);
                    const u = Math.max(0, Math.min(1, 4.5 * (i - x)));
                    L = Math.max(u, .88 * L);
                    const m = 10 * (s - .35) + 6 * (L - .2),
                        h = 8 * (c - .3) + 5 * (s - .35),
                        g = Math.max(-7, Math.min(7, m)).toFixed(2),
                        w = Math.max(-5, Math.min(5, h)).toFixed(2),
                        E = L.toFixed(3);
                    v.data = f, v.beat = L, e.style.setProperty("--beat", E), e.style.setProperty("--sway", g), e.style.setProperty("--spin", w), o && n && (o.style.setProperty("--beat", E), o.style.setProperty("--sway", g), o.style.setProperty("--spin", w), o.classList.add("is-live")), b = requestAnimationFrame(F)
                },
                H = () => {
                    x = -1, cancelAnimationFrame(b), p && (b = requestAnimationFrame(F))
                },
                O = async () => {
                    const e = ++w;
                    I(), B(), m.volume = g ? 1 : 0, k(!0);
                    try {
                        h && "suspended" === h.state && await h.resume(), await m.play()
                    } catch (t) {
                        return void(e === w && k(!1))
                    }
                    e === w && (P(s, 1400), H())
                }, R = (e = 800) => {
                    const t = ++w;
                    k(!1), cancelAnimationFrame(b), m && (P(0, e), setTimeout(() => {
                        w === t && m && m.pause()
                    }, e + 60))
                }, W = () => y ? R() : O();
            v.play = async n => {
                if (!n) return O();
                if (n === X && m) return void(y && !m.paused || await O());
                if (y && m) {
                    const e = ++w;
                    if (P(0, 200), await new Promise(e => setTimeout(e, 220)), w !== e) return
                }
                X = n, m && (m.src = X);
                return O()
            }, v.pause = () => {
                y && (v.held = !0, R())
            };
            v.stop = () => {
                y && R()
            }, v.el = () => m;
            e.addEventListener("click", W), e.addEventListener("keydown", e => {
                "Enter" !== e.key && " " !== e.key || (e.preventDefault(), W())
            }), o && o.addEventListener("click", () => R()), document.addEventListener("visibilitychange", () => {
                document.hidden && y && R(600)
            }), new MutationObserver(S).observe(document.documentElement, {
                attributes: !0,
                attributeFilter: ["lang"]
            }), "IntersectionObserver" in window && new IntersectionObserver(e => e.forEach(e => {
                A = e.isIntersecting, q()
            }), {
                threshold: .2
            }).observe(e), n && (setTimeout(() => {
                M || y || n.classList.add("show")
            }, 1600), setTimeout(() => {
                y || n.classList.remove("show")
            }, 14e3)), S()
        }
    }
    const N = e.get("tiamo-lang"),
        D = "ar" === N || "en" === N ? N : (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
    l?.addEventListener("click", () => m(t() ? "en" : "ar")), m(D), v(!0)
})(), (() => {
    const e = ["services", "work", "beforeafter"].map(e => document.getElementById(e)).filter(Boolean).map(e => ({
        section: e,
        heading: e.querySelector(".section-heading-scroll"),
        current: 0,
        max: "beforeafter" === e.id ? 76 : 56
    })).filter(e => e.heading);
    if (!e.length) return;
    const t = (e, t, n) => Math.max(t, Math.min(n, e));
    let n = window.scrollY || 0,
        o = 0,
        r = 0;
    let a = 0;
    const i = s => {
            const c = t(a ? s - a : 16.7, 8, 50) / 16.7;
            a = s;
            const l = window.scrollY || 0,
                d = (l - n) / c;
            n = l, o = Math.abs(d) > .01 ? .55 * o + .45 * d : o * Math.pow(.86, c), Math.abs(o) < .02 && (o = 0);
            const u = 1 - Math.pow(.78, c);
            let m = 0 !== o;
            e.forEach(e => {
                const n = (e => {
                        const n = window.innerHeight || 800,
                            o = Math.min(e.bottom, n) - Math.max(e.top, 0);
                        return o <= 0 ? 0 : t(o / Math.min(e.height || n, .6 * n), 0, 1)
                    })(e.section.getBoundingClientRect()),
                    r = t(2 * -o, -e.max, e.max) * n;
                e.current += (r - e.current) * u, Math.abs(e.current) < .03 && 0 === r && (e.current = 0), 0 !== e.current && (m = !0), e.heading.style.setProperty("--tm-scroll-shift", e.current.toFixed(2) + "px")
            }), m ? r = requestAnimationFrame(i) : (r = 0, a = 0)
        },
        s = () => {
            r || (a = 0, r = requestAnimationFrame(i))
        };
    addEventListener("scroll", s, {
        passive: !0
    }), addEventListener("wheel", s, {
        passive: !0
    }), addEventListener("touchmove", s, {
        passive: !0
    }), addEventListener("resize", s, {
        passive: !0
    }), document.addEventListener("visibilitychange", () => {
        o = 0, s()
    })
})(), (() => {
    const e = document.getElementById("beforeafter"),
        t = e && e.querySelector(".ba-stage");
    if (!t) return;
    const n = e.querySelector(".ba-card"),
        o = t.querySelector(".ba-range"),
        r = t.querySelector(".ba-tag-before"),
        a = t.querySelector(".ba-tag-after"),
        i = t.querySelector(".ba-img-before"),
        s = t.querySelector(".ba-img-after"),
        c = e.querySelector(".ba-thumbs"),
        l = (e, t, n) => Math.max(t, Math.min(n, e)),
        d = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
    let u = 50,
        m = 0,
        h = !1,
        p = !1;
    const g = e => {
            u = l(e, 0, 100), t.style.setProperty("--p", u.toFixed(2)), o.value = Math.round(u), r.classList.toggle("is-off", u < 16), a.classList.toggle("is-off", u > 84)
        },
        f = () => {
            m && (cancelAnimationFrame(m), m = 0)
        },
        v = () => {
            h || (h = !0, t.classList.add("touched")), void 0 !== E && E && (cancelAnimationFrame(E), E = 0), f()
        },
        y = e => {
            const n = t.getBoundingClientRect();
            g((e.clientX - n.left) / n.width * 100)
        };
    t.addEventListener("pointerdown", e => {
        if ("mouse" !== e.pointerType || 0 === e.button) {
            if (v(), p = !0, t.classList.add("is-dragging"), t.setPointerCapture) try {
                t.setPointerCapture(e.pointerId)
            } catch (e) {}
            "mouse" === e.pointerType && y(e)
        }
    }), t.addEventListener("pointermove", e => {
        p && y(e)
    });
    const w = () => {
        p = !1, t.classList.remove("is-dragging")
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(e => t.addEventListener(e, w)), o.addEventListener("input", () => {
        v(), g(+o.value)
    }), o.addEventListener("keydown", e => {
        const t = {
            ArrowLeft: -5,
            ArrowDown: -5,
            ArrowRight: 5,
            ArrowUp: 5
        } [e.key];
        t ? (e.preventDefault(), v(), g(u + t)) : "Home" === e.key ? (e.preventDefault(), v(), g(0)) : "End" === e.key && (e.preventDefault(), v(), g(100))
    }), matchMedia("(hover:hover) and (pointer:fine)").matches && (n.addEventListener("pointermove", e => {
        if ("mouse" !== e.pointerType || p) return;
        const t = n.getBoundingClientRect(),
            o = (e.clientX - t.left) / t.width - .5,
            r = (e.clientY - t.top) / t.height - .5;
        n.classList.add("is-tilting"), n.style.setProperty("--ry", (7 * o).toFixed(2) + "deg"), n.style.setProperty("--rx", (6 * -r).toFixed(2) + "deg")
    }), n.addEventListener("pointerleave", () => {
        n.classList.remove("is-tilting"), n.style.setProperty("--rx", "0deg"), n.style.setProperty("--ry", "0deg")
    }));
    let b = 100,
        E = 0;
    const L = () => {
            const e = t.getBoundingClientRect(),
                n = window.innerHeight || 800,
                o = .96 * n,
                r = (n - e.height) / 2;
            return l((o - e.top) / Math.max(1, o - r), 0, 1)
        },
        x = e => e < .55 ? 100 - 84 * d(e / .55) : 16 + 34 * d((e - .55) / .45),
        A = () => {
            if (E = 0, h) return;
            const e = b - u;
            Math.abs(e) < .08 ? g(b) : (g(u + .16 * e), E = requestAnimationFrame(A))
        },
        M = () => {
            h || (b = x(L()), E || (E = requestAnimationFrame(A)))
        };
    if (addEventListener("scroll", M, {
            passive: !0
        }), addEventListener("resize", M, {
            passive: !0
        }), "IntersectionObserver" in window) {
        const e = new IntersectionObserver(n => {
            n.some(e => e.isIntersecting) && (e.disconnect(), t.classList.add("is-in"))
        }, {
            threshold: .35
        });
        e.observe(t)
    } else t.classList.add("is-in");
    const _ = e => {
            if (!e) return Promise.resolve(!1);
            const t = () => new Promise(t => {
                const n = new Image;
                n.onload = () => t(!0), n.onerror = () => t(!1), n.src = e
            });
            return "fetch" in window && "file:" !== location.protocol ? fetch(e, {
                method: "HEAD"
            }).then(e => e.ok, t) : t()
        },
        S = c ? Array.from(c.querySelectorAll(".ba-thumb")) : [];
    let q = null,
        T = !1;
    /* GROUP 4 (2026-12-20): real alt texts for the Before/After pairs, written
       from the actual photos. H() = isArabic, defined below; k() only runs
       after the whole block has initialised, so calling it here is safe. */
    const BA_ALT = {
        1: { en: "woman in a black niqab with gold coins at night", ar: "امرأة بنقاب أسود بعملات ذهبية ليلاً" },
        2: { en: "man in a black suit and woman in a grey gown at a night party", ar: "رجل ببدلة سوداء وامرأة بفستان رمادي في حفلة ليلية" },
        3: { en: "old faded portrait of a young man", ar: "بورتريه قديم باهت لشاب" },
        4: { en: "old faded portrait of an older woman in a white hijab", ar: "بورتريه قديم باهت لسيدة كبيرة بحجاب أبيض" },
        5: { en: "old faded photo of a woman with two girls outside a house", ar: "صورة قديمة باهتة لامرأة مع بنتين أمام بيت" },
        6: { en: "torn, cracked old photo of a young woman", ar: "صورة قديمة ممزقة ومشققة لشابة" },
        7: { en: "torn faded old family photo, woman with a baby and a man", ar: "صورة عائلية قديمة ممزقة، امرأة مع طفل ورجل" },
        8: { en: "torn yellowed old photo of an older man in a cap", ar: "صورة قديمة ممزقة مصفرّة لرجل كبير بقبعة" },
        9: { en: "cracked torn old black-and-white photo of a young woman", ar: "صورة قديمة مشققة بالأبيض والأسود لشابة" }
    };
    const baAlt = (n, after) => {
        const d = BA_ALT[n];
        const subj = d ? (H() ? d.ar : d.en) : "Before and after " + n;
        return H() ? (after ? "بعد — " + subj + " (بعد التعديل)" : "قبل — " + subj + " (الصورة الأصلية)") : (after ? "After — " + subj + " (retouched photo)" : "Before — " + subj + " (original photo)");
    };
    const baLabel = n => "Before and after " + n + ": " + (BA_ALT[n] ? BA_ALT[n].en : "");
    const k = e => {
            const n = +(/ba(\d+)-before/.exec(e.before || "") || [])[1] || 0;
            i.src = e.before, s.src = e.after, i.alt = baAlt(n, !1), s.alt = baAlt(n, !0), t.classList.add("has-img"), S.forEach(t => t.classList.toggle("is-active", t === e.el)), q = e, "function" == typeof Y && Y(), "function" == typeof j && j(!!c && c.classList.contains("is-settled"))
        },
        I = e => {
            T || e === q || (T = !0, t.classList.add("is-switching"), t.classList.remove("has-img"), setTimeout(() => {
                k(e), requestAnimationFrame(() => {
                    t.classList.remove("is-switching"), v(), ((e, t = 850) => {
                        f();
                        let n = 0,
                            o = u,
                            r = performance.now();
                        const a = i => {
                            const s = l((i - r) / t, 0, 1);
                            if (g(o + (e[n] - o) * d(s)), s >= 1) {
                                if (n++, n >= e.length) return void(m = 0);
                                o = e[n - 1], r = i
                            }
                            m = requestAnimationFrame(a)
                        };
                        m = requestAnimationFrame(a)
                    })([55, 28, 50], 720), T = !1
                })
            }, 260))
        },
        B = ["webp", "jpg", "png"],
        P = [],
        C = e => +(/ba(\d+)-before/.exec(e.dataset.before || "") || [])[1] || 0,
        F = e => String(e).padStart(2, "0"),
        H = () => "ar" === document.documentElement.lang;
    let O = null,
        R = null,
        W = null,
        N = null;
    c && (O = document.createElement("div"), O.className = "ba-pager", O.setAttribute("role", "group"), R = document.createElement("button"), R.type = "button", R.className = "ba-pg-btn", R.textContent = "‹", W = document.createElement("button"), W.type = "button", W.className = "ba-pg-btn", W.textContent = "›", N = document.createElement("span"), N.className = "ba-pg-num", O.append(R, N, W), c.after(O));
    const D = () => c ? [...c.querySelectorAll(".ba-thumb")].map(e => e._pair).filter(Boolean) : [],
        $ = () => {
            O && (O.setAttribute("aria-label", H() ? "التنقل بين الصور" : "Browse pairs"), R.setAttribute("aria-label", H() ? "السابق" : "Previous pair"), W.setAttribute("aria-label", H() ? "التالي" : "Next pair"))
        },
        Y = () => {
            if (!O) return;
            const e = D(),
                t = Math.max(0, e.indexOf(q));
            O.classList.toggle("show", e.length > 1), N.innerHTML = "<b>" + F(t + 1) + "</b> / " + F(e.length)
        },
        z = e => {
            const t = D();
            if (t.length < 2) return;
            const n = Math.max(0, t.indexOf(q));
            I(t[(n + e + t.length) % t.length])
        };
    O && (R.addEventListener("click", () => z(-1)), W.addEventListener("click", () => z(1)), $(), new MutationObserver($).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["lang"]
    }));
    const j = e => {
            if (!c || !q) return;
            const t = q.el,
                n = c,
                o = t.offsetLeft - (n.clientWidth - t.offsetWidth) / 2;
            n.scrollWidth > n.clientWidth + 2 && n.scrollTo({
                left: Math.max(0, o),
                behavior: e ? "smooth" : "auto"
            })
        },
        X = () => {
            c && c.classList.toggle("is-scroll", c.scrollWidth > c.clientWidth + 2)
        };
    let G = !1;
    const U = async e => {
        const t = e._pair;
        if (!t || e.style.backgroundImage) return;
        const n = t.after.replace(/-after\.[a-z0-9]+$/i, "-thumb"),
            o = await V(n, ["webp", "jpg"]);
        e.style.backgroundImage || (e.style.backgroundImage = `url("${o||t.after}")`)
    }, J = e => {
        e.el._pair = e, e.el.addEventListener("click", () => I(e)), P.push(e), c && (P.length > 1 && c.classList.add("has-many"), e.el.style.setProperty("--i", Math.min(P.length - 1, 14)), X(), Y(), G && U(e.el))
    };
    if (c) {
        const e = () => setTimeout(() => c.classList.add("is-settled"), 2250);
        if ("IntersectionObserver" in window) {
            const t = new IntersectionObserver(n => {
                n.some(e => e.isIntersecting) && (t.disconnect(), G = !0, c.querySelectorAll(".ba-thumb").forEach(U), c.classList.add("is-in"), e())
            }, {
                rootMargin: "120px 0px",
                threshold: 0
            });
            t.observe(c)
        } else G = !0, c.classList.add("is-in"), e();
        if ("ResizeObserver" in window) {
            let e = 0;
            new ResizeObserver(() => {
                const t = c.clientWidth;
                t && t !== e && (e = t, X(), j(!1))
            }).observe(c)
        }
        let t = null,
            n = !1;
        c.addEventListener("pointerdown", e => {
            "mouse" === e.pointerType && 0 === e.button && c.classList.contains("is-scroll") && (t = {
                x: e.clientX,
                left: c.scrollLeft
            }, n = !1)
        }), addEventListener("pointermove", e => {
            if (!t) return;
            const o = e.clientX - t.x;
            Math.abs(o) > 5 && (n = !0, c.classList.add("is-dragging")), n && (c.scrollLeft = t.left - o)
        });
        const o = () => {
            t && (t = null, c.classList.remove("is-dragging"), setTimeout(() => {
                n = !1
            }, 0))
        };
        addEventListener("pointerup", o), addEventListener("pointercancel", o), c.addEventListener("click", e => {
            n && (e.stopPropagation(), e.preventDefault())
        }, !0)
    }
    const V = async (e, t) => {
        const n = (await Promise.all(t.map(t => _(e + "." + t)))).indexOf(!0);
        return n < 0 ? "" : e + "." + t[n]
    };
    (async () => {
        const qr = async e => {
            const b = e.dataset.before.replace(/\.[a-z0-9]+$/i, ""),
                a = e.dataset.after.replace(/\.[a-z0-9]+$/i, "");
            let x = await V(b, ["webp"]),
                y = x ? await V(a, ["webp"]) : "";
            if (!x || !y) {
                x = await V(b, ["jpg", "png"]), y = x ? await V(a, ["jpg", "png"]) : ""
            }
            return {
                x: x,
                y: y
            }
        };
        if ((await Promise.all(S.slice().map(async e => {
                const r = await qr(e);
                return {
                    el: e,
                    before: r.x,
                    after: r.y
                }
            }))).forEach(({
                el: e,
                before: t,
                after: n
            }) => {
                t && n ? J({
                    el: e,
                    before: t,
                    after: n
                }) : e.remove()
            }), P.length && k(P[0]), !c) return;
        const e = new Set(S.map(C).filter(Boolean));
        let t = Math.max(0, ...e) + 4;
        for (; P.length < 30;) {
            const n = [];
            for (let o = 1; o <= Math.min(t, 30); o++) e.has(o) || n.push(o);
            if (!n.length) break;
            n.forEach(t => e.add(t));
            const o = (await Promise.all(n.map(async e => {
                const t = await V("images/ba" + e + "-before", B),
                    n = t ? await V("images/ba" + e + "-after", B) : "";
                return t && n ? {
                    n: e,
                    before: t,
                    after: n
                } : null
            }))).filter(Boolean).sort((e, t) => e.n - t.n);
            if (!o.length) break;
            o.forEach(e => {
                if (P.length >= 30) return;
                const t = document.createElement("button");
                t.className = "ba-thumb", t.type = "button", t.dataset.before = e.before, t.dataset.after = e.after, t.setAttribute("aria-label", baLabel(e.n));
                const n = [...c.querySelectorAll(".ba-thumb")].find(t => C(t) > e.n);
                n ? c.insertBefore(t, n) : c.appendChild(t), S.push(t);
                const o = {
                        el: t,
                        before: e.before,
                        after: e.after
                    },
                    r = !P.length;
                J(o), r && k(o)
            }), t = Math.max(t, ...o.map(e => e.n)) + 4
        }
    })(), b = x(L()), g(b)
})(), (() => {
    const e = e => String(e).padStart(2, "0");
    document.querySelectorAll(".gallery-card .slider").forEach(t => {
        const n = t.querySelector(".slides");
        let o = n ? [...n.querySelectorAll(":scope > figure")] : [];
        if (!o.length) return;
        const r = e => {
                const t = document.createElement("div");
                return t.className = e, t.setAttribute("aria-hidden", "true"), t
            },
            a = r("stage-floor"),
            i = r("stage-reflect"),
            s = r("stage-count");
        i.appendChild(document.createElement("i")), t.insertBefore(a, n), t.insertBefore(i, n);
        const c = t.closest(".gallery-card")?.querySelector(".gallery-head");
        c ? c.appendChild(s) : t.insertBefore(s, n);
        const l = new Map,
            d = e => e.querySelector("img, video"),
            u = e => {
                const t = d(e);
                t && ("VIDEO" === t.tagName ? t.addEventListener("loadedmetadata", m, {
                    once: !0
                }) : t.complete || t.addEventListener("load", m, {
                    once: !0
                }))
            },
            m = () => {
                const e = t.clientWidth;
                t.clientHeight;
                if (!e) return;
                let n = 0;
                const r = t.clientWidth || e;
                o.forEach(e => {
                    const t = (e => {
                        const t = d(e);
                        return t ? "VIDEO" === t.tagName ? t.videoWidth > 0 ? t.videoWidth / t.videoHeight : +t.dataset.ratio || 0 : t.naturalWidth > 0 && t.naturalHeight > 0 ? t.naturalWidth / t.naturalHeight : 0 : 0
                    })(e);
                    if (!t) return;
                    const o = d(e),
                        a = (parseFloat(getComputedStyle(e).paddingLeft) || 0) + (o && parseFloat(getComputedStyle(o).paddingLeft) || 0);
                    let i = r * (t >= 1 ? .9 : .78) - 2 * a,
                        s = i / t;
                    const c = window.innerWidth <= 560 ? 420 : window.innerWidth <= 900 ? 460 : 520;
                    s > c && (s = c, i = s * t);
                    const u = i + 2 * a,
                        m = s + 2 * a,
                        h = 8,
                        p = 8 + m + Math.min(40, Math.max(24, .18 * s)) + 8;
                    l.set(e, {
                        left: (r - u) / 2,
                        top: h,
                        w: u,
                        h: m,
                        iw: i,
                        ih: s,
                        p: a,
                        need: p
                    }), e.style.setProperty("--fw", u.toFixed(1) + "px"), e.style.setProperty("--fh", m.toFixed(1) + "px"), e.style.setProperty("--ft", h.toFixed(1) + "px"), n++
                }), n && t.classList.add("is-adaptive", "is-fit"), g(!0)
            };
        let h = null,
            p = 0;
        const g = n => {
            const r = Math.max(0, o.findIndex(e => e.classList.contains("is-active"))),
                a = o[r],
                i = l.get(a);
            if (s.innerHTML = '<div class="sc-pill"><b>' + e(r + 1) + '</b><i class="sc-rail">' + o.map((e, t) => "<u" + (t === r ? ' class="on"' : "") + "></u>").join("") + "</i><span>" + e(o.length) + "</span></div>", !i) return;
            i.need && (t.style.height = Math.round(i.need) + "px");
            const c = () => {
                const e = t.clientWidth,
                    n = t.clientHeight || i.need || 300,
                    o = i.top + i.h - i.p,
                    r = Math.max(0, Math.min(.22 * i.ih, n - o - 8, 40)),
                    s = d(a),
                    c = s ? "VIDEO" === s.tagName ? s.dataset.frame || "" : s.currentSrc || s.src : "";
                t.style.setProperty("--rx", (i.left + i.p).toFixed(1) + "px"), t.style.setProperty("--ry", (o + 4).toFixed(1) + "px"), t.style.setProperty("--rw", i.iw.toFixed(1) + "px"), t.style.setProperty("--rh", r.toFixed(1) + "px"), t.style.setProperty("--ih", i.ih.toFixed(1) + "px"), t.style.setProperty("--fcx", (e / 2).toFixed(1) + "px"), t.style.setProperty("--fb", o.toFixed(1) + "px"), t.style.setProperty("--rimg", c ? 'url("' + c.replace(/"/g, "%22") + '")' : "none")
            };
            n || null === h ? (c(), t.classList.add("stage-on")) : h !== a && (t.classList.remove("stage-on"), clearTimeout(p), p = setTimeout(() => {
                c(), t.classList.add("stage-on")
            }, 280)), h = a
        };
        o.forEach(u), t.addEventListener("tm:refresh", () => {
            o = [...n.querySelectorAll(":scope > figure")], o.forEach(u), m()
        }), new MutationObserver(() => g(!1)).observe(n, {
            attributes: !0,
            subtree: !0,
            attributeFilter: ["class"]
        }), "ResizeObserver" in window ? new ResizeObserver(m).observe(t) : addEventListener("resize", m), m()
    })
})(), (() => {
    const e = document.getElementById("services"),
        t = e && e.querySelector(".service-grid");
    if (!t) return;
    const n = [...t.querySelectorAll(":scope > article")],
        o = n.length;
    if (o < 3) return;
    const r = matchMedia("all"),
        a = {
            en: {
                region: "Services",
                prev: "Previous service",
                next: "Next service",
                dot: e => "Service " + e
            },
            ar: {
                region: "الخدمات",
                prev: "الخدمة السابقة",
                next: "الخدمة التالية",
                dot: e => "الخدمة " + e
            }
        };
    let i = 0,
        s = !1,
        c = !1,
        l = !1,
        d = null,
        u = !1,
        m = null;
    n.forEach(e => {
        const t = document.createElement("i");
        t.className = "wh-bar", t.setAttribute("aria-hidden", "true"), e.appendChild(t)
    });
    const h = document.createElement("div");
    h.className = "wheel-rail";
    const p = (e, t) => {
            const n = document.createElement("button");
            return n.type = "button", n.className = e, n.textContent = t, n
        },
        g = p("wheel-arrow", "▲"),
        f = p("wheel-arrow", "▼"),
        v = n.map((e, t) => {
            const n = p("wheel-tick", "");
            return n.addEventListener("click", () => L(t)), n
        });
    h.append(g, ...v, f), t.appendChild(h);
    const y = () => {
            const e = a["ar" === document.documentElement.lang ? "ar" : "en"];
            t.setAttribute("aria-label", e.region), g.setAttribute("aria-label", e.prev), f.setAttribute("aria-label", e.next), v.forEach((t, n) => t.setAttribute("aria-label", e.dot(n + 1)))
        },
        w = () => {
            r.matches ? (t.tabIndex = 0, t.setAttribute("role", "region"), t.setAttribute("aria-roledescription", "carousel")) : (t.removeAttribute("tabindex"), t.removeAttribute("role"), t.removeAttribute("aria-roledescription"))
        },
        b = () => t.classList.toggle("is-paused", !(r.matches && l && !s && !c && !document.hidden && !d && !m)),
        E = () => {
            n.forEach((e, t) => {
                let n = t - i;
                n > o / 2 ? n -= o : n < -o / 2 && (n += o);
                const r = Math.max(-3, Math.min(3, n));
                e.style.setProperty("--o", r), e.style.setProperty("--a", Math.min(2, Math.abs(r))), e.classList.toggle("is-far", Math.abs(r) > 2.1), e.classList.toggle("is-active", t === i), t === i ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current")
            }), v.forEach((e, t) => e.classList.toggle("active", t === i))
        };

    function L(e) {
        i = (e % o + o) % o, E()
    }
    window.__servicesGo = L, window.__servicesReset = () => L(0), n.forEach((e, t) => e.addEventListener("click", () => {
        r.matches && !u && t !== i && L(t)
    })), g.addEventListener("click", () => L(i - 1)), f.addEventListener("click", () => L(i + 1)), t.addEventListener("animationend", e => {
        "whFill" === e.animationName && e.target.parentElement === n[i] && L(i + 1)
    }), t.addEventListener("pointerenter", e => {
        "mouse" === e.pointerType && (s = !0, b())
    }), t.addEventListener("pointerleave", e => {
        "mouse" === e.pointerType && (s = !1, b())
    }), t.addEventListener("focusin", () => {
        c = !0, b()
    }), t.addEventListener("focusout", () => {
        c = !1, b()
    }), t.addEventListener("keydown", e => {
        r.matches && ("ArrowDown" !== e.key && "ArrowRight" !== e.key || (e.preventDefault(), L(i + 1)), "ArrowUp" !== e.key && "ArrowLeft" !== e.key || (e.preventDefault(), L(i - 1)))
    }), t.addEventListener("pointerdown", e => {
        "mouse" === e.pointerType && 0 === e.button && r.matches && !e.target.closest(".wheel-rail") && (d = {
            y: e.clientY,
            done: !1
        }, u = !1, b())
    }), addEventListener("pointermove", e => {
        if (!d) return;
        const n = e.clientY - d.y;
        Math.abs(n) > 8 && (u = !0, t.classList.add("is-dragging")), !d.done && Math.abs(n) > 70 && (d.done = !0, L(i + (n < 0 ? 1 : -1)), d.y = e.clientY, d.done = !1)
    });
    const x = () => {
        d && (d = null, t.classList.remove("is-dragging"), setTimeout(() => {
            u = !1
        }, 0), b())
    };
    addEventListener("pointerup", x), addEventListener("pointercancel", x), t.addEventListener("pointerdown", e => {
        "mouse" === e.pointerType || e.target.closest(".wheel-rail") || (m = {
            x: e.clientX,
            y: e.clientY,
            done: !1
        }, b())
    }), t.addEventListener("pointermove", e => {
        if (!m || m.done) return;
        const t = e.clientX - m.x,
            n = e.clientY - m.y;
        if (Math.abs(t) > 34 && Math.abs(t) > 1.2 * Math.abs(n)) {
            m.done = !0, u = !0;
            const e = "rtl" === document.documentElement.dir;
            L(i + (t < 0 !== e ? 1 : -1))
        }
    });
    const A = () => {
        m && (m = null, setTimeout(() => {
            u = !1
        }, 0), b())
    };
    t.addEventListener("pointerup", A), t.addEventListener("pointercancel", A), "IntersectionObserver" in window ? new IntersectionObserver(e => {
        l = e[0].isIntersecting, b()
    }, {
        threshold: .3
    }).observe(t) : l = !0, document.addEventListener("visibilitychange", b), (r.addEventListener ? r.addEventListener.bind(r, "change") : r.addListener.bind(r))(() => {
        w(), b()
    }), new MutationObserver(y).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["lang"]
    }), y(), w(), E(), b()
})(), (() => {
    const e = [...document.querySelectorAll(".video-slider")].filter(e => e.querySelector("video"));
    if (!e.length) return;
    const t = document.createElement("video"),
        n = !!t.canPlayType && ("" !== t.canPlayType('video/webm; codecs="vp9,opus"') || "" !== t.canPlayType('video/webm; codecs="vp8,vorbis"') || "" !== t.canPlayType("video/webm")),
        o = e => {
            if (e.dataset.armed || !e.dataset.src) return;
            e.dataset.armed = "1";
            const t = e.dataset.src,
                o = t.replace(/\.webm$/i, ".mp4");
            e.dataset.triedMp4 = n ? "" : "1", e.preload = "auto", e.muted = !0, e.playsInline = !0, e.setAttribute("playsinline", ""), e.src = n ? t : o, e.addEventListener("loadedmetadata", () => {
                try {
                    e.currentTime < .05 && (e.currentTime = .05)
                } catch (e) {}
            }, {
                once: !0
            }), e.addEventListener("error", () => {
                if (!e.dataset.triedMp4 && o !== t) return e.dataset.triedMp4 = "1", e.src = o, void e.load();
                const r = +(e.dataset.retry || 0);
                if (r < 4) return e.dataset.retry = String(r + 1), void setTimeout(() => {
                    const a = e.dataset.triedMp4 ? o : n ? t : o;
                    e.src = a + (a.includes("?") ? "&" : "?") + "r=" + (r + 1), e.load()
                }, 600 * (r + 1));
                e.closest("figure")?.classList.add("is-broken")
            }), e.addEventListener("loadeddata", () => {
                try {
                    const t = document.createElement("canvas"),
                        n = 160 / Math.max(e.videoWidth, e.videoHeight, 1);
                    t.width = Math.max(1, Math.round(e.videoWidth * n)), t.height = Math.max(1, Math.round(e.videoHeight * n)), t.getContext("2d").drawImage(e, 0, 0, t.width, t.height), e.dataset.frame = t.toDataURL("image/jpeg", .6)
                } catch (e) {}
                e.closest(".slider").dispatchEvent(new Event("tm:refresh"))
            }, {
                once: !0
            })
        };
    e.forEach(e => {
        const t = [...e.querySelectorAll("video")];
        t.forEach(e => {
            e.dataset.src && !e.poster && (e.poster = e.dataset.src.replace(/\.(webm|mp4)$/i, ".jpg"))
        });
        let n = !1,
            r = !1,
            a = !1,
            i = null,
            s = 0,
            c = 0;
        const l = e.querySelector(".next"),
            d = () => l && l.click(),
            u = matchMedia("(hover:hover)").matches;
        e.addEventListener("pointerenter", e => {
            u && "mouse" === e.pointerType && (a = !0)
        }), e.addEventListener("pointerleave", e => {
            "mouse" === e.pointerType && (a = !1)
        }), t.forEach(n => {
            n.loop = !1, n.removeAttribute("loop"), n.addEventListener("ended", () => {
                if (n === e.querySelector("figure.is-active video")) {
                    if (t.length < 2 || a) {
                        n.currentTime = 0;
                        const e = n.play();
                        return void(e && e.catch && e.catch(() => {}))
                    }
                    d()
                }
            })
        });
        const m = e.querySelector(".stage-reflect");
        let h = null;
        m && (h = document.createElement("video"), h.muted = !0, h.loop = !0, h.playsInline = !0, h.preload = "metadata", h.setAttribute("aria-hidden", "true"), h.tabIndex = -1, h.style.cssText = "position:absolute;left:0;top:0;display:block;width:100%;height:var(--ih,100%);transform:scaleY(-1);object-fit:fill;pointer-events:none;opacity:0;transition:opacity .45s ease", h.addEventListener("playing", () => {
            h.style.opacity = "1"
        }), m.appendChild(h));
        let p = !1;
        setInterval(() => {
            const t = e.querySelector("figure.is-active video");
            if (h && t && !t.paused && h.readyState > 1 && Math.abs(h.currentTime - t.currentTime) > .25) try {
                h.currentTime = t.currentTime
            } catch (e) {}
        }, 400);
        const g = () => {
            const l = e.querySelector("figure.is-active video"),
                u = Math.max(0, t.indexOf(l)),
                m = t.length;
            if (l !== i && (i = l, clearTimeout(s), l)) try {
                l.currentTime = 0
            } catch (e) {}
            l && l.closest("figure").classList.contains("is-broken") && t.length > 1 && (clearTimeout(s), s = setTimeout(() => {
                e.querySelector("figure.is-active video") !== l || a || d()
            }, 2500)), ((e, t) => {
                if (!h) return;
                p = t;
                const n = e ? e.currentSrc || e.src : "";
                if (n && h.dataset.src !== n) {
                    h.dataset.src = n, h.style.opacity = "0", clearTimeout(c);
                    const t = () => {
                        if (h.dataset.src === n)
                            if (e && (e.readyState < 3 || e.paused) && !e.closest("figure").classList.contains("is-broken")) e.addEventListener("playing", t, {
                                once: !0
                            });
                            else if (h.src = n, p) {
                            const e = h.play();
                            e && e.catch && e.catch(() => {})
                        }
                    };
                    return void(c = setTimeout(t, 180))
                }
                if (t && h.paused && h.src) {
                    const e = h.play();
                    e && e.catch && e.catch(() => {})
                } else t || h.paused || h.pause()
            })(l, !(!r || document.hidden || !l || !l.dataset.armed || l.closest("figure").classList.contains("is-broken"))), t.forEach((e, t) => {
                const a = Math.abs(t - u),
                    i = Math.min(a, m - a);
                if (n && i <= 1 && (o(e), e !== l && t !== (u + 1) % m || "auto" === e.preload || (e.preload = "auto")), !e.closest("figure").classList.contains("is-broken"))
                    if (r && !document.hidden && e === l && e.dataset.armed) {
                        const t = e.play();
                        t && t.catch && t.catch(() => {})
                    } else e.paused || e.pause()
            })
        };
        t.forEach(e => {
            e.addEventListener("canplay", g), e.addEventListener("loadeddata", g)
        }), new IntersectionObserver(e => {
            n = e[0].isIntersecting, g()
        }, {
            rootMargin: "2200px 0px 800px 0px"
        }).observe(e), new IntersectionObserver(e => {
            r = e[0].isIntersecting, g()
        }, {
            threshold: .05,
            rootMargin: "200px 0px"
        }).observe(e), new MutationObserver(g).observe(e.querySelector(".slides"), {
            attributes: !0,
            subtree: !0,
            attributeFilter: ["class"]
        }), document.addEventListener("visibilitychange", g);
        const f = () => {
            const r = e.querySelector("figure.is-active video") || t[0];
            r && o(r);
            const a = Math.max(0, t.indexOf(r)),
                i = t[(a + 1) % t.length];
            i && i !== r && o(i), n = !0, g()
        };
        if (document.body.classList.contains("gate-locked")) {
            const e = () => {
                document.body.classList.contains("gate-locked") || (f(), document.removeEventListener("click", e, !0))
            };
            document.addEventListener("click", e, !0);
            let t = 0;
            const n = setInterval(() => {
                t++, (!document.body.classList.contains("gate-locked") || t > 40) && (clearInterval(n), f())
            }, 400)
        } else setTimeout(f, 80);
        e.addEventListener("contextmenu", e => {
            e.target.closest("video") && e.preventDefault()
        }), e.addEventListener("dragstart", e => {
            e.target.closest("video") && e.preventDefault()
        })
    })
})(), (() => {
    const e = () => {
        const e = document.createElement("script");
        e.async = !0, e.dataset.goatcounter = "https://tiamo.goatcounter.com/count", e.src = "vendor/goatcounter-count.js", document.head.appendChild(e)
    };
    "complete" === document.readyState ? setTimeout(e, 2500) : addEventListener("load", () => setTimeout(e, 2500), {
        once: !0
    });
    document.addEventListener("click", e => {
        const t = e.target.closest && e.target.closest("a[href]");
        if (!t) return;
        const n = (o = t.href, /wa\.me|whatsapp/i.test(o) ? "whatsapp" : /facebook\.com\/groups/i.test(o) ? "photoshop-mode-group" : /facebook\.com/i.test(o) ? "facebook" : /instagram\.com/i.test(o) ? "instagram" : /tiktok\.com/i.test(o) ? "tiktok" : "");
        var o;
        n && window.goatcounter && window.goatcounter.count && window.goatcounter.count({
            path: "click/" + n,
            title: "Click: " + n,
            event: !0
        })
    }, !0)
})(), (() => {
    const e = document.getElementById("vcNum"),
        t = (document.querySelector(".visitor-counter .vc-label"), (e, t, n) => {
            if (!e) return;
            t = Math.max(0, 0 | t), n = Math.max(t, 0 | n);
            const o = performance.now(),
                r = a => {
                    const i = Math.min(1, (a - o) / 1200),
                        s = 1 - Math.pow(1 - i, 3);
                    e.textContent = Math.round(t + (n - t) * s).toLocaleString("en-US"), i < 1 && requestAnimationFrame(r)
                };
            requestAnimationFrame(r)
        }),
        n = Date.UTC(2026, 9, 1),
        o = () => {
            const e = Date.now(),
                t = Math.max(0, (e - n) / 864e5),
                o = Math.floor(e / 36e5),
                r = (2654435761 * o >>> 0) % 7;
            return Math.floor(8941 + 17 * t + o % 24 * 1 * .35 + r)
        };
    let r = o();
    ((num, getTarget) => {
        const box = document.getElementById("visitorCounter");
        if (!num || !box) {
            num && (num.textContent = getTarget().toLocaleString("en-US"));
            return
        }
        const lab = box.querySelector(".vc-label"),
            dot = box.querySelector(".vc-icon");
        box.style.cssText += ";position:relative;direction:ltr;gap:10px;padding:12px 22px;font-size:15px;letter-spacing:0;color:#cfc6ea;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);transition:box-shadow .5s ease,border-color .5s ease";
        if (dot) dot.style.cssText += ";display:inline-block;font-size:0;width:7px;height:7px;border-radius:50%;background:#8b5cff;box-shadow:0 0 10px #8b5cff;opacity:1";
        num.style.cssText += ";font-size:21px;font-weight:500;color:#fff;min-width:62px;text-align:end";
        const glow = document.createElement("span");
        glow.setAttribute("aria-hidden", "true");
        glow.style.cssText = "position:absolute;left:50%;top:50%;width:260px;height:90px;margin:-45px 0 0 -130px;border-radius:50%;background:radial-gradient(closest-side,rgba(139,53,255,.45),transparent);opacity:.25;transition:opacity .5s ease;pointer-events:none;z-index:-1";
        box.insertBefore(glow, box.firstChild);
        const fmt = v => Math.round(v).toLocaleString("en-US"),
            ease = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            num.textContent = fmt(getTarget());
            return
        }
        num.textContent = "0";
        let busy = false;
        const run = () => {
            if (busy) return;
            busy = true;
            const target = getTarget();
            let t0 = null;
            const step = ts => {
                if (t0 === null) t0 = ts;
                const p = Math.min(1, (ts - t0) / 1900);
                num.textContent = fmt(target * ease(p));
                if (p < 1) {
                    requestAnimationFrame(step)
                } else {
                    num.textContent = fmt(target);
                    box.style.boxShadow = "0 0 24px rgba(139,53,255,.5)";
                    box.style.borderColor = "rgba(196,181,253,.5)";
                    glow.style.opacity = ".8";
                    setTimeout(() => {
                        box.style.boxShadow = "none";
                        box.style.borderColor = "rgba(255,255,255,.16)";
                        glow.style.opacity = ".25";
                        busy = false
                    }, 700)
                }
            };
            requestAnimationFrame(step)
        };
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver(es => {
                if (es.some(e => e.isIntersecting)) {
                    io.disconnect();
                    run()
                }
            }, {
                threshold: .4
            });
            io.observe(box)
        } else run()
    })(e, () => r), setInterval(() => {
        const n = o();
        n !== r && (t(e, r, n), r = n)
    }, 3e5);
    const a = window.__isArabic || (() => "ar" === document.documentElement.lang),
        i = window.showToast || (() => {}),
        s = document.getElementById("enterGate"),
        c = document.getElementById("enterGateBtn");
    let l = !1,
        d = null;
    try {
        d = new Audio("audio/welcome.mp3"), d.preload = "metadata", d.playsInline = !0, d.setAttribute("playsinline", ""), d.volume = .52
    } catch (e) {}
    s && document.body.classList.add("gate-locked");
    const u = document.getElementById("enterCubes");
    let m = () => {},
        h = null;
    if (u && s && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const e = u.getContext("2d");
        let t = innerWidth / 2,
            n = innerHeight / 2,
            o = 0,
            r = !0,
            a = performance.now(),
            i = "idle",
            c = 0,
            l = t,
            d = n;
        const p = Math.min(devicePixelRatio || 1, 1.5),
            g = () => {
                u.width = innerWidth * p, u.height = innerHeight * p, u.style.width = innerWidth + "px", u.style.height = innerHeight + "px", e.setTransform(p, 0, 0, p, 0, 0)
            };
        g();
        const f = matchMedia("(pointer: coarse)").matches || innerWidth < 700 ? Math.min(16, Math.floor(innerWidth / 40) + 8) : Math.min(32, Math.floor(innerWidth / 36) + 12),
            v = [
                [22, 216, 255],
                [139, 53, 255],
                [196, 181, 253],
                [255, 255, 255],
                [90, 60, 220]
            ],
            y = Array.from({
                length: f
            }, (e, t) => {
                const n = v[Math.random() * v.length | 0];
                return {
                    x: Math.random() * innerWidth,
                    y: Math.random() * innerHeight,
                    r: 1.1 + 2.6 * Math.random(),
                    vx: .25 * (Math.random() - .5),
                    vy: .25 * (Math.random() - .5),
                    phase: Math.random() * Math.PI * 2,
                    speed: .55 + 1.5 * Math.random(),
                    col: n,
                    tw: .35 + .65 * Math.random(),
                    orbit: 40 + 120 * Math.random(),
                    spin: (Math.random() > .5 ? 1 : -1) * (.8 + 1.6 * Math.random())
                }
            }),
            w = e => {
                const o = e.touches ? e.touches[0] : e;
                t = o.clientX, n = o.clientY, "gather" !== i && (i = "hover")
            },
            b = e => {
                const o = e.touches ? e.touches[0] : e;
                if (o) {
                    t = o.clientX, n = o.clientY, l = t, d = n, i = "gather", c = performance.now();
                    for (const e of y) {
                        const t = e.x - l,
                            n = e.y - d,
                            o = Math.hypot(t, n) || 1,
                            r = -n / o,
                            a = t / o,
                            i = 2.2 + 2.5 * Math.random();
                        e.vx += r * i * e.spin, e.vy += a * i * e.spin, e.vx += -t / o * 1.1, e.vy += -n / o * 1.1
                    }
                }
            };
        h = (e, o) => {
            l = e, d = o, t = e, n = o, i = "gather", c = performance.now();
            for (const e of y) {
                const t = e.x - l,
                    n = e.y - d,
                    o = Math.hypot(t, n) || 1,
                    r = -n / o,
                    a = t / o;
                e.vx += r * (3 + 3 * Math.random()) * e.spin, e.vy += a * (3 + 3 * Math.random()) * e.spin, e.vx += -t / o * 2.2, e.vy += -n / o * 2.2
            }
        }, s.addEventListener("pointermove", w, {
            passive: !0
        }), s.addEventListener("touchmove", w, {
            passive: !0
        }), s.addEventListener("pointerdown", b, {
            passive: !0
        }), s.addEventListener("touchstart", b, {
            passive: !0
        });
        const E = s => {
            if (!r) return;
            const u = (s - a) / 1e3,
                m = "gather" === i ? (s - c) / 1e3 : 0,
                h = "gather" === i ? Math.max(.25, 1.35 * Math.exp(.55 * -m) + .35) : 0;
            e.clearRect(0, 0, innerWidth, innerHeight);
            for (const o of y) {
                const r = "gather" === i ? d : n,
                    a = ("gather" === i ? l : t) - o.x,
                    s = r - o.y,
                    c = Math.hypot(a, s) || 1,
                    m = a / c,
                    p = s / c,
                    g = -p,
                    f = m;
                if ("gather" === i) {
                    const e = h * (.08 + Math.min(c, 400) / 900);
                    o.vx += m * e * 14, o.vy += p * e * 14;
                    const t = h * (.9 + .6 * Math.sin(2 * u + o.phase));
                    o.vx += g * o.spin * t * .55, o.vy += f * o.spin * t * .55, o.vx *= .92, o.vy *= .92
                } else if ("hover" === i) {
                    const e = Math.max(0, 1 - c / 260);
                    o.vx += m * e * .07, o.vy += p * e * .07, o.vx += g * e * o.spin * .12, o.vy += f * e * o.spin * .12, o.vx *= .978, o.vy *= .978
                } else o.vx *= .99, o.vy *= .99;
                o.x += o.vx, o.y += o.vy, o.x < -40 && (o.x = innerWidth + 40), o.x > innerWidth + 40 && (o.x = -40), o.y < -40 && (o.y = innerHeight + 40), o.y > innerHeight + 40 && (o.y = -40);
                const v = Math.max(0, 1 - c / ("gather" === i ? 320 : 220)),
                    y = .35 + .65 * (.5 + .5 * Math.sin(u * o.speed + o.phase)),
                    w = "gather" === i ? .35 + .5 * h : .7 * v,
                    b = Math.min(1, y * o.tw * (.5 + w)),
                    E = o.r * (1 + 1.1 * v + .3 * y + ("gather" === i ? .4 * h : 0)),
                    [L, x, A] = o.col,
                    M = e.createRadialGradient(o.x, o.y, 0, o.x, o.y, 5.5 * E);
                M.addColorStop(0, `rgba(${L},${x},${A},${.6*b})`), M.addColorStop(.35, `rgba(${L},${x},${A},${.2*b})`), M.addColorStop(1, `rgba(${L},${x},${A},0)`), e.beginPath(), e.fillStyle = M, e.arc(o.x, o.y, 5.5 * E, 0, 2 * Math.PI), e.fill(), e.beginPath(), e.fillStyle = `rgba(${L},${x},${A},${b})`, e.arc(o.x, o.y, E, 0, 2 * Math.PI), e.fill(), e.beginPath(), e.fillStyle = `rgba(255,255,255,${.8*b})`, e.arc(o.x, o.y, Math.max(.55, .32 * E), 0, 2 * Math.PI), e.fill()
            }
            o = requestAnimationFrame(E)
        };
        o = requestAnimationFrame(E), m = () => {
            r = !1, cancelAnimationFrame(o), s.removeEventListener("pointermove", w), s.removeEventListener("touchmove", w), s.removeEventListener("pointerdown", b), s.removeEventListener("touchstart", b)
        }, addEventListener("resize", g, {
            passive: !0
        })
    }
    s && s.querySelectorAll("[data-en]").forEach(e => {
        const t = a() ? e.getAttribute("data-ar") : e.getAttribute("data-en");
        t && (e.textContent = t)
    });
    const p = () => {
        if (window.__tmDirected && !window.__tmGoing) return;
        if (l) return;
        l = !0;
        const e = a(),
            t = matchMedia("(prefers-reduced-motion: reduce)").matches,
            n = () => {
                if (d) try {
                    d.currentTime = 0;
                    const e = d.play();
                    e && e.catch && e.catch(() => {})
                } catch (e) {}
            };
        let o = !1;
        const r = () => {
            if (o) return;
            o = !0;
            let t = !1;
            const n = () => {
                if (!t) {
                    t = !0;
                    try {
                        window.__toastAudio || (window.__toastAudio = new Audio("audio/toast.mp3"), window.__toastAudio.preload = "auto", window.__toastAudio.volume = .48);
                        const e = window.__toastAudio;
                        e.pause(), e.currentTime = 0;
                        const t = e.play();
                        t && t.catch && t.catch(() => {})
                    } catch (e) {}
                    i(e ? "أهلًا بك" : "Welcome", e ? "سعيدون بزيارتك" : "Glad you’re here", "welcome", 3800)
                }
            };
            window.__tmDirected && window.__tmAt ? window.__tmAt("toast", n) : setTimeout(n, 950)
        };
        if (window.__tmDirected) {
            n(), document.body.classList.remove("gate-locked");
            try {
                m()
            } catch (e) {}
            try {
                window.__startMainParticles && window.__startMainParticles()
            } catch (e) {}
            return s && (s.classList.add("is-leaving"), setTimeout(() => s.remove(), 500)), void r()
        }
        if ("function" == typeof h) {
            const e = s?.querySelector(".enter-gate-logo"),
                t = e ? e.getBoundingClientRect() : null,
                n = t ? t.left + t.width / 2 : innerWidth / 2,
                o = t ? t.top + t.height / 2 : innerHeight / 2;
            h(n, o)
        }
        n();
        const c = s?.querySelector(".enter-gate-logo"),
            u = document.querySelector(".site-header .logo-img") || document.querySelector(".logo-img"),
            p = document.querySelector(".site-header");
        if (!c || !u || !s || t) return void(() => {
            try {
                m()
            } catch (e) {}
            if (s) {
                s.classList.add("is-leaving"), document.body.classList.remove("gate-locked");
                try {
                    window.__startMainParticles && window.__startMainParticles()
                } catch (e) {}
                setTimeout(() => s.remove(), 500)
            }
            setTimeout(() => {
                const e = document.querySelector(".hero h1");
                e && e.classList.remove("hero-pending"), "function" == typeof window.__restaggerHero && window.__restaggerHero()
            }, 180), r()
        })();
        const g = c.getBoundingClientRect();
        s.style.pointerEvents = "none", document.body.classList.remove("gate-locked");
        const f = u.getBoundingClientRect(),
            v = c.cloneNode(!0);
        v.className = "logo-flyer", v.removeAttribute("width"), v.removeAttribute("height"), Object.assign(v.style, {
            position: "fixed",
            left: g.left + "px",
            top: g.top + "px",
            width: g.width + "px",
            height: g.height + "px",
            margin: "0",
            zIndex: "10050",
            pointerEvents: "none",
            transformOrigin: "top left",
            willChange: "transform, filter, opacity"
        }), document.body.appendChild(v), c.style.opacity = "0", s.classList.add("is-morphing"), u.style.opacity = "0";
        const y = f.left - g.left,
            w = f.top - g.top,
            b = f.width / Math.max(g.width, 1),
            E = f.height / Math.max(g.height, 1);
        requestAnimationFrame(() => {
            v.classList.add("is-flying"), v.style.transform = `translate(${y}px, ${w}px) scale(${b}, ${E})`, v.style.filter = "drop-shadow(0 0 18px rgba(139,53,255,.75)) drop-shadow(0 0 36px rgba(22,216,255,.35))"
        });
        let L = !1;
        const x = () => {
            if (!L) {
                L = !0, v.remove(), u.style.opacity = "", u.classList.add("logo-landed"), p && (p.classList.add("header-enter-flash"), setTimeout(() => p.classList.remove("header-enter-flash"), 700)), setTimeout(() => u.classList.remove("logo-landed"), 900);
                try {
                    m()
                } catch (e) {}
                s.classList.add("is-leaving"), setTimeout(() => s.remove(), 480), setTimeout(() => {
                    const e = document.querySelector(".hero h1");
                    e && e.classList.remove("hero-pending"), "function" == typeof window.__restaggerHero && window.__restaggerHero()
                }, 200), r()
            }
        };
        v.addEventListener("transitionend", x, {
            once: !0
        }), setTimeout(x, 780)
    };
    c?.addEventListener("click", p), s?.addEventListener("click", e => {
        (e.target === s || e.target.classList.contains("enter-gate-bg")) && p()
    }), s?.addEventListener("keydown", e => {
        "Enter" !== e.key && " " !== e.key || (e.preventDefault(), p())
    }), window.__langToastReady = !0
})(), (() => {
    "use strict";
    const e = matchMedia("(prefers-reduced-motion: reduce)").matches,
        t = matchMedia("(hover: hover) and (pointer: fine)").matches,
        n = window.playUiSound || (() => {}),
        o = () => {
            const t = document.querySelector(".hero h1");
            if (!t || e) return;
            t.querySelectorAll(".word").forEach(e => {
                const t = document.createDocumentFragment();
                for (; e.firstChild;) t.appendChild(e.firstChild);
                e.replaceWith(t)
            });
            const n = t.innerHTML,
                o = [],
                r = /(<em[^>]*>.*?<\/em>)|([^<\s]+)|(\s+)/gi;
            let a;
            for (; a = r.exec(n);) a[1] ? o.push({
                html: a[1],
                delay: !0
            }) : a[3] ? o.push({
                html: a[3],
                delay: !1
            }) : a[2] && o.push({
                html: a[2],
                delay: !0
            });
            let i = 0;
            t.innerHTML = o.map(e => {
                if (!e.delay) return e.html;
                const t = (.08 + .09 * i).toFixed(2);
                return i++, `<span class="word" style="animation-delay:${t}s">${e.html}</span>`
            }).join("")
        };
    if (window.__restaggerHero = o, document.getElementById("enterGate")) {
        const e = document.querySelector(".hero h1");
        e && e.classList.add("hero-pending")
    } else o();
    t && !e && document.querySelectorAll(".magnetic").forEach(e => {
        const t = e.classList.contains("float-wa") ? 18 : 14;
        e.addEventListener("pointermove", n => {
            const o = e.getBoundingClientRect(),
                r = n.clientX - o.left - o.width / 2,
                a = n.clientY - o.top - o.height / 2;
            e.style.transform = `translate(${r/t}px, ${a/t}px)`
        }), e.addEventListener("pointerleave", () => {
            e.style.transform = ""
        }), (e.classList.contains("primary") || e.classList.contains("ghost")) && e.addEventListener("pointerenter", () => n("lang"))
    });
    const r = document.getElementById("cursorDot"),
        a = document.getElementById("cursorRing");
    if (t && !e) {
        document.body.classList.add("has-cursor");
        const fa = document.createElement("div");
        fa.className = "tmc-a";
        fa.setAttribute("aria-hidden", "true");
        fa.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l16 8-7 2-3 7z" fill="#8b35ff" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
        document.body.append(fa);
        let cx = -99,
            cy = -99,
            seen = !1,
            sp = 0;
        const SEL = "a,button,[role=button],[role=checkbox],[role=radio],summary,label,.magnetic,.lang,.mini-wa,.sc-chip,.media-open,.video-frame,.service-grid article,.gallery-card",
            FORM = "input,textarea,select,[contenteditable='true']";
        const setT = el => {
            const off = !!(el && el.closest(FORM));
            document.body.classList.toggle("tmc-off", off);
            fa.classList.toggle("tmc-hot", !off && !!el && !!el.closest(SEL))
        };
        addEventListener("pointermove", ev => {
            cx = ev.clientX;
            cy = ev.clientY;
            fa.style.transform = "translate3d(" + (cx - 3) + "px," + (cy - 2) + "px,0)";
            seen || (seen = !0, fa.classList.add("tmc-on"))
        }, {
            passive: !0
        });
        document.addEventListener("pointerover", ev => setT(ev.target));
        document.addEventListener("mouseout", ev => {
            ev.relatedTarget || (seen = !1, fa.classList.remove("tmc-on"))
        });
        document.addEventListener("pointerdown", () => fa.classList.add("tmc-down"), !0);
        document.addEventListener("pointerup", () => fa.classList.remove("tmc-down"), !0);
        addEventListener("scroll", () => {
            sp || (sp = requestAnimationFrame(() => {
                sp = 0;
                seen && setT(document.elementFromPoint(cx, cy))
            }))
        }, {
            passive: !0
        })
    }
    const i = [...document.querySelectorAll("#nav a[href^='#']")],
        s = i.map(e => {
            const t = (e.getAttribute("href") || "").replace(/^#/, ""),
                n = t ? document.getElementById(t) : null;
            return n ? {
                id: t,
                el: n,
                link: e
            } : null
        }).filter(Boolean);
    let c = "";
    const l = e => {
            e !== c && (c = e, i.forEach(t => {
                const n = !(!e || t.getAttribute("href") !== "#" + e);
                t.classList.toggle("is-active", n), n ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current")
            }))
        },
        d = () => {
            if (!s.length) return;
            const e = (document.querySelector(".site-header")?.offsetHeight || 68) + 16 + Math.min(90, .1 * innerHeight),
                t = window.scrollY || document.documentElement.scrollTop || 0;
            if (t < 40) return void l("home");
            let n = "home";
            for (let t = 0; t < s.length; t++) {
                const o = s[t];
                if ("home" === o.id) continue;
                if (!(o.el.getBoundingClientRect().top <= e)) break;
                n = o.id
            }
            const o = document.documentElement.scrollHeight;
            if (t + innerHeight >= o - 64) {
                const e = s.find(e => "contact" === e.id);
                if (e) {
                    e.el.getBoundingClientRect().top < .75 * innerHeight && (n = "contact")
                }
            }
            l(n)
        };
    addEventListener("scroll", d, {
        passive: !0
    }), addEventListener("resize", d), addEventListener("load", () => {
        d(), setTimeout(d, 300)
    }), new MutationObserver(() => {
        d(), setTimeout(d, 120), setTimeout(d, 450)
    }).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["lang", "dir"]
    }), d(), window.__updateActiveNav = d;
    const u = document.getElementById("beforeafter");
    if (u) {
        const e = () => u.classList.add("is-scrubbing"),
            t = () => u.classList.remove("is-scrubbing");
        u.addEventListener("pointerdown", e), addEventListener("pointerup", t), addEventListener("pointercancel", t)
    }
})(), (() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let veil = null,
        busy = false,
        pending = null;
    const SECT = [".hero", "#about", "#services", "#work", "#cinema", "#creation", "#beforeafter", "#process", "#findme", "#brief", "#contact"];
    const TINT = {
        ".hero": [
            [139, 53, 255],
            [22, 216, 255]
        ],
        "#about": [
            [157, 102, 255],
            [255, 255, 255]
        ],
        "#services": [
            [139, 53, 255],
            [255, 95, 162]
        ],
        "#work": [
            [22, 216, 255],
            [49, 168, 255]
        ],
        "#cinema": [
            [124, 255, 91],
            [40, 215, 125], .42
        ],
        "#creation": [
            [157, 102, 255],
            [22, 216, 255]
        ],
        "#beforeafter": [
            [139, 53, 255],
            [22, 216, 255]
        ],
        "#process": [
            [22, 216, 255],
            [139, 53, 255]
        ],
        "#findme": [
            [139, 53, 255],
            [49, 168, 255]
        ],
        "#brief": [
            [139, 53, 255],
            [22, 216, 255]
        ],
        "#contact": [
            [139, 53, 255],
            [37, 211, 102]
        ]
    };
    const EASE = "cubic-bezier(.4,0,.2,1)";
    const mkVeil = () => veil || (veil = document.createElement("div"), veil.setAttribute("aria-hidden", "true"), veil.style.cssText = "position:fixed;inset:0;z-index:9990;pointer-events:none;opacity:0;visibility:hidden;will-change:opacity;", document.body.appendChild(veil), veil);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const targetY = (t, o) => typeof t === "number" ? t : t && t.getBoundingClientRect ? t.getBoundingClientRect().top + (window.scrollY || 0) + (o && o.offset || 0) : null;
    const destOf = y => {
        let id = SECT[0];
        for (const s of SECT) {
            const el = document.querySelector(s);
            if (!el) continue;
            if (el.getBoundingClientRect().top + (window.scrollY || 0) <= y + 120) id = s;
            else break
        }
        return id
    };
    const isDown = y => y >= (window.scrollY || 0);
    const rgb = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
    const glow = (id, light, down) => {
        const t = TINT[id] || TINT[".hero"],
            a = t[2] || .55,
            y = down ? 60 : 40;
        if (light) return "radial-gradient(70% 70% at 50% " + y + "%," + rgb(t[0], .3) + "," + rgb(t[1], .12) + " 45%,rgba(246,242,252,.62) 80%)";
        if (id === "#beforeafter") return "radial-gradient(55% 70% at 28% " + y + "%," + rgb(t[1], .5) + ",transparent 70%),radial-gradient(55% 70% at 72% " + y + "%," + rgb(t[0], .55) + ",transparent 70%),rgba(5,4,10,.5)";
        return "radial-gradient(70% 70% at 50% " + y + "%," + rgb(t[0], a) + "," + rgb(t[1], .15) + " 45%,rgba(5,4,10,.5) 80%)"
    };
    const paint = (id, down) => {
        const v = mkVeil();
        v.style.transition = "none";
        v.style.opacity = "0";
        v.style.visibility = "visible";
        v.style.background = glow(id, document.body.classList.contains("light"), down);
        v.style.backdropFilter = "blur(16px) saturate(1.4)";
        v.style.webkitBackdropFilter = "blur(16px) saturate(1.4)";
        void v.offsetWidth
    };
    const fade = (to, ms) => {
        const v = mkVeil();
        v.style.transition = "opacity " + ms + "ms " + EASE;
        v.style.opacity = String(to);
        return wait(ms)
    };
    const run = async (jump, id, down) => {
        busy = true;
        try {
            paint(id, down);
            window.__tmJumpUntil = performance.now() + 240 + 70 + 460 + 400;
            await fade(1, 240);
            jump(pending);
            await wait(70);
            pending = null;
            await fade(0, 460);
        } finally {
            const v = mkVeil();
            v.style.transition = "none";
            v.style.opacity = "0";
            v.style.visibility = "hidden";
            busy = false
        }
    };
    const patchLenis = L => {
        if (!L || L.__fadeJump || typeof L.scrollTo !== "function") return;
        L.__fadeJump = true;
        const orig = L.scrollTo.bind(L);
        L.scrollTo = (t, o) => {
            const y = targetY(t, o);
            const far = !reduce && y != null && !(o && o.immediate) && Math.abs(y - (window.scrollY || 0)) > innerHeight * 1.25;
            if (!far) return busy ? (pending = [t, o], void 0) : orig(t, o);
            pending = [t, o];
            if (busy) return;
            run(a => orig(a[0], Object.assign({}, a[1], {
                immediate: true,
                force: true
            })), destOf(y), isDown(y))
        }
    };
    const nativeScrollTo = window.scrollTo.bind(window);
    window.scrollTo = function() {
        const a = arguments[0],
            o = a && typeof a === "object" ? a : null;
        if (o && o.behavior === "smooth" && !reduce && typeof o.top === "number" && Math.abs(o.top - (window.scrollY || 0)) > innerHeight * 1.25) {
            pending = [o.top];
            if (busy) return;
            run(p => nativeScrollTo({
                top: p[0],
                behavior: "instant"
            }), destOf(o.top), isDown(o.top));
            return
        }
        return nativeScrollTo.apply(window, arguments)
    };
    let n = 0;
    const poll = setInterval(() => {
        patchLenis(window.__lenis);
        if (window.__lenis && window.__lenis.__fadeJump || ++n > 100) clearInterval(poll)
    }, 150);
    document.addEventListener("click", () => patchLenis(window.__lenis), true);
})();