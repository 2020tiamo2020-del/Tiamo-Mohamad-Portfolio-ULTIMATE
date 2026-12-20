/* SYNCED 2026-12-20: source regenerated from the live .min — the .min was newer than the source (music player / dock improvements). Do not edit the .min directly; edit this file and run tools/build-min.sh. */
(() => {
    "use strict";
    const p = (e, r = document) => r.querySelector(e),
        A = (e, r = document) => [...r.querySelectorAll(e)],
        _ = "cubic-bezier(.16,1,.3,1)",
        x = matchMedia("(hover:hover) and (pointer:fine)").matches,
        H = p("#langBtn");
    if (H && document.startViewTransition && x) {
        let e = !1;
        H.addEventListener("click", r => {
            if (e) return;
            r.stopImmediatePropagation(), r.preventDefault();
            const t = H.getBoundingClientRect(),
                c = t.left + t.width / 2,
                i = t.top + t.height / 2,
                d = Math.hypot(Math.max(c, innerWidth - c), Math.max(i, innerHeight - i)),
                a = document.createElement("div");
            a.className = "tm-ring", Object.assign(a.style, {
                width: 2 * d + "px",
                height: 2 * d + "px",
                left: c - d + "px",
                top: i - d + "px"
            }), document.body.appendChild(a);
            const y = window.scrollY || document.documentElement.scrollTop || 0,
                g = document.startViewTransition(() => {
                    e = !0, H.click();
                    try {
                        window.__lenis ? window.__lenis.scrollTo(y, {
                            immediate: !0
                        }) : window.scrollTo(0, y)
                    } catch {
                        window.scrollTo(0, y)
                    }
                    e = !1
                }),
                L = () => {
                    try {
                        window.__lenis ? window.__lenis.scrollTo(y, {
                            immediate: !0
                        }) : window.scrollTo(0, y)
                    } catch {
                        window.scrollTo(0, y)
                    }
                },
                z = {
                    duration: 1e3,
                    easing: "cubic-bezier(.65,0,.2,1)"
                };
            a.animate([{
                scale: 0,
                opacity: 1
            }, {
                scale: 1,
                opacity: .9,
                offset: .8
            }, {
                scale: 1,
                opacity: 0
            }], {
                ...z,
                fill: "forwards"
            }).finished.then(() => a.remove(), () => a.remove()), g.ready.then(() => {
                L(), document.documentElement.animate({
                    clipPath: [`circle(0px at ${c}px ${i}px)`, `circle(${d}px at ${c}px ${i}px)`]
                }, {
                    ...z,
                    pseudoElement: "::view-transition-new(root)"
                }).catch(() => {})
            }).catch(() => {}), g.finished.then(L).catch(L)
        }, !0)
    }
    const f = document.createElement("div");
    f.className = "tm-progress", document.body.appendChild(f);
    const S = p("#scrollOrbit");
    let $ = null;
    S && (S.insertAdjacentHTML("beforeend", '<svg class="tm-gauge" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="tmGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b35ff"/><stop offset="1" stop-color="#16d8ff"/></linearGradient></defs><circle class="bg" cx="20" cy="20" r="18.5"/><circle class="fg" cx="20" cy="20" r="18.5" pathLength="100"/></svg>'), $ = p(".fg", S));
    const T = p("#nav");
    let m = [],
        s = null,
        o = null;
    if (T) {
        m = A("a", T), o = document.createElement("i"), o.className = "tm-pill", o.setAttribute("aria-hidden", "true"), T.prepend(o);
        const e = i => {
                if (!i || innerWidth <= 900) {
                    o.style.opacity = 0;
                    return
                }
                o.style.opacity = 1, o.style.width = i.offsetWidth + 22 + "px", o.style.height = i.offsetHeight + 12 + "px", o.style.transform = `translate(${i.offsetLeft-11}px,${i.offsetTop-6}px)`
            },
            r = m.map(i => p(i.getAttribute("href"))),
            t = () => {
                if (window.__langScrollLock) return;
                let i = 0;
                r.forEach((a, y) => {
                    a && (a.id === "home" && a.tagName === "MAIN" || a.getBoundingClientRect().top <= innerHeight * .38 && (i = y))
                }), scrollY < 80 && (i = 0);
                const d = p(".social-strip");
                if (d && d.getBoundingClientRect().top <= innerHeight * .45 && (i = m.length - 1), innerHeight + scrollY >= document.documentElement.scrollHeight - 48) {
                    const a = p("#contact");
                    a && a.getBoundingClientRect().top < innerHeight * .75 && (i = m.length - 1)
                }
                m[i] !== s && (s = m[i], m.forEach(a => a.classList.toggle("tm-on", a === s)), e(s))
            };
        m.forEach(i => i.addEventListener("pointerenter", () => e(i))), T.addEventListener("pointerleave", () => e(s));
        const c = () => e(s);
        addEventListener("resize", c), new MutationObserver(() => setTimeout(c, 60)).observe(document.documentElement, {
            attributes: !0,
            attributeFilter: ["lang"]
        }), document.fonts?.ready.then(c), addEventListener("load", () => {
            t(), c()
        }), window.__tmSpy = t
    }
    let h = !1;
    const E = () => {
        h || (h = !0, requestAnimationFrame(() => {
            h = !1;
            const e = document.documentElement.scrollHeight - innerHeight,
                r = e > 0 ? Math.min(1, Math.max(0, scrollY / e)) : 0;
            f.style.transform = `scaleX(${r})`, $ && ($.style.strokeDashoffset = 100 - r * 100), window.__tmSpy && window.__tmSpy()
        }))
    };
    addEventListener("scroll", E, {
        passive: !0
    }), E();
    const l = ".section-kicker,.cr-count,.cr-more,.gallery-card,.social-links a,.contact p,.contact-btn,.ba-copy .btn";
    if ("IntersectionObserver" in window) {
        const e = A(l).filter(t => !t.closest(".section-heading-scroll") && !t.closest(".hero") && !t.closest("#about") && !t.matches("#creation .cr-head .section-kicker"));
        e.forEach(t => t.classList.add("tm-st")), e.forEach(t => {
            t.parentElement.closest(".tm-st") && t.classList.remove("tm-st")
        });
        const r = new IntersectionObserver(t => {
            t.filter(i => i.isIntersecting).sort((i, d) => i.boundingClientRect.top - d.boundingClientRect.top || i.boundingClientRect.left - d.boundingClientRect.left).forEach((i, d) => {
                const a = i.target;
                r.unobserve(a), a.style.animationDelay = d * 90 + "ms", a.classList.add("tm-in"), a.addEventListener("animationend", () => {
                    a.classList.remove("tm-st", "tm-in"), a.style.animationDelay = ""
                }, {
                    once: !0
                })
            })
        }, {
            threshold: .18,
            rootMargin: "0px 0px -6% 0px"
        });
        A(".tm-st").forEach(t => r.observe(t)), setTimeout(() => A(".tm-st:not(.tm-in)").forEach(t => {
            t.getBoundingClientRect().top < innerHeight && t.classList.remove("tm-st")
        }), 6e3)
    }
    if (x) {
        A(".service-grid article,.gallery-card,.ba-card").forEach(t => {
            getComputedStyle(t).position === "static" && (t.style.position = "relative");
            const c = document.createElement("i");
            c.className = "tm-spot", c.setAttribute("aria-hidden", "true"), t.appendChild(c)
        });
        let r = null;
        document.addEventListener("pointermove", t => {
            const c = t.target.closest?.(".service-grid article,.gallery-card,.ba-card");
            c && (r || (r = requestAnimationFrame(() => {
                r = null;
                const i = c.getBoundingClientRect();
                c.style.setProperty("--mx", t.clientX - i.left + "px"), c.style.setProperty("--my", t.clientY - i.top + "px")
            })))
        }, {
            passive: !0
        })
    }
    if (x) {
        const e = document.createElement("div");
        e.className = "tm-tip", e.setAttribute("role", "tooltip"), document.body.appendChild(e);
        const r = ".lang,.menu,.scroll-orbit,.music-mini,.core,.arrow,.ba-thumb,.social-links a,.mini-wa,.wheel-tick,.wheel-arrow";
        let t = 0,
            c = 0,
            i = 0,
            d = 0,
            a = 0,
            y = 0,
            g = null;
        const L = () => {
                t += (i - t) * .2, c += (d - c) * .2, e.style.transform = `translate(${Math.max(8,Math.min(t+16,document.documentElement.clientWidth-e.offsetWidth-10))}px,${Math.min(c+20,innerHeight-e.offsetHeight-8)}px)`, a = Math.abs(i - t) + Math.abs(d - c) > .3 || g ? requestAnimationFrame(L) : 0
            },
            z = M => (M.dataset.tip || M.getAttribute("aria-label") || M.getAttribute("title") || M.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
        document.addEventListener("pointermove", M => {
            i = M.clientX, d = M.clientY;
            const N = M.target.closest?.(r);
            N !== g && (g = N, clearTimeout(y), e.classList.remove("on"), N && (y = setTimeout(() => {
                const G = z(N);
                G && (e.textContent = G, t = i, c = d, e.classList.add("on"))
            }, 380))), g && !a && (a = requestAnimationFrame(L))
        }, {
            passive: !0
        }), document.addEventListener("pointerdown", () => {
            clearTimeout(y), e.classList.remove("on")
        })
    }
    document.addEventListener("pointerdown", e => {
        const r = e.target.closest?.(".btn,.contact-btn,.lang,.menu,.mini-wa,.ba-thumb,.arrow,.social-links a,.scroll-orbit,.enter-gate-btn,.core,.music-mini,.wheel-arrow,.wheel-tick");
        !r || !r.animate || r.animate([{
            scale: 1
        }, {
            scale: .94,
            offset: .3
        }, {
            scale: 1.035,
            offset: .68
        }, {
            scale: 1
        }], {
            duration: 440,
            easing: _
        })
    }, {
        passive: !0
    })
})(), (() => {
    "use strict";
    const p = (l, e = document) => e.querySelector(l),
        A = (l, e = document) => [...e.querySelectorAll(l)],
        _ = "cubic-bezier(.16,1,.3,1)",
        x = matchMedia("(hover:hover) and (pointer:fine)").matches,
        H = ".section-title h2,.cr-head h2,.contact h2,.social-strip h2,.ba-copy h2",
        f = l => {
            const e = document.createTreeWalker(l, NodeFilter.SHOW_TEXT),
                r = [];
            let t = 0;
            for (; e.nextNode();) r.push(e.currentNode);
            return r.forEach(c => {
                const i = document.createDocumentFragment();
                c.nodeValue.split(/(\s+)/).forEach(d => {
                    if (!d) return;
                    if (/^\s+$/.test(d)) {
                        i.append(d);
                        return
                    }
                    const a = document.createElement("span");
                    a.className = "tm-w", a.textContent = d, a.style.setProperty("--wi", t++), i.append(a)
                }), c.replaceWith(i)
            }), t
        };
    if ("IntersectionObserver" in window) {
        const l = A(H).filter(t => !t.closest(".hero,#about,#services,#work,#beforeafter,#creation .cr-head"));
        l.forEach(t => t.classList.add("tm-hd"));
        const e = new IntersectionObserver(t => t.forEach(c => {
            if (!c.isIntersecting) return;
            const i = c.target;
            e.unobserve(i);
            const d = f(i);
            i.classList.remove("tm-hd"), setTimeout(() => A(".tm-w", i).forEach(a => a.replaceWith(a.textContent)), 1100 + d * 70)
        }), {
            threshold: .3
        });
        l.forEach(t => e.observe(t)), setTimeout(() => A(".tm-hd").forEach(t => {
            t.getBoundingClientRect().top < innerHeight && t.classList.remove("tm-hd")
        }), 7e3);
        const r = new IntersectionObserver(t => t.forEach(c => {
            if (!c.isIntersecting) return;
            const i = c.target;
            r.unobserve(i);
            const d = i.firstChild,
                a = d && d.nodeType === 3 && /^(\d\d)([\s\S]*)$/.exec(d.nodeValue);
            if (!a) return;
            const y = +a[1],
                g = performance.now(),
                L = z => {
                    const M = Math.min(1, (z - g) / 900),
                        N = Math.round(y * (1 - Math.pow(1 - M, 3)));
                    i.firstChild === d && (d.nodeValue = String(N).padStart(2, "0") + a[2]), M < 1 && requestAnimationFrame(L)
                };
            requestAnimationFrame(L)
        }), {
            threshold: .8
        });
        A(".section-kicker").filter(t => !t.closest("#about") && !t.matches("#creation .cr-head .section-kicker")).forEach(t => r.observe(t))
    }
    const S = p("#mediaLightbox"),
        $ = p(".lightbox-stage");
    if (S && $) {
        let l = innerWidth / 2,
            e = innerHeight / 2,
            r = !1;
        document.addEventListener("pointerdown", t => {
            t.target.closest?.(".media-open,.cr-wall") && (l = t.clientX, e = t.clientY)
        }, !0), new MutationObserver(() => {
            const t = S.classList.contains("open");
            if (t && !r) {
                r = !0;
                const c = Math.hypot(Math.max(l, innerWidth - l), Math.max(e, innerHeight - e));
                S.animate({
                    clipPath: [`circle(0px at ${l}px ${e}px)`, `circle(${c}px at ${l}px ${e}px)`]
                }, {
                    duration: 780,
                    easing: "cubic-bezier(.65,0,.2,1)"
                }), $.animate({
                    scale: [.86, 1],
                    opacity: [0, 1],
                    filter: ["blur(14px)", "blur(0px)"]
                }, {
                    duration: 950,
                    delay: 140,
                    easing: _,
                    fill: "backwards"
                })
            } else !t && r && (r = !1, l = innerWidth / 2, e = innerHeight / 2)
        }).observe(S, {
            attributes: !0,
            attributeFilter: ["class"]
        })
    }
    const T = (l, e, r) => {
            if (!l || !e) return;
            let t = 0,
                c = 0,
                i = 0,
                d = 0,
                a = 0;
            const y = () => {
                i += (t - i) * .12, d += (c - d) * .12;
                const g = Math.hypot(i, d);
                l.style.rotate = g > .001 ? `${-d} ${i} 0 ${g*r}deg` : "", a = g > .002 || Math.abs(t) + Math.abs(c) > .002 ? requestAnimationFrame(y) : 0
            };
            e.addEventListener("pointermove", g => {
                const L = e.getBoundingClientRect();
                t = ((g.clientX - L.left) / L.width - .5) * 2, c = ((g.clientY - L.top) / L.height - .5) * 2, a || (a = requestAnimationFrame(y))
            }, {
                passive: !0
            }), e.addEventListener("pointerleave", () => {
                t = c = 0, a || (a = requestAnimationFrame(y))
            })
        },
        m = l => {
            if (!l) return;
            let e = 0,
                r = 0,
                t = 0,
                c = 0,
                i = 0,
                d = !1;
            const a = () => {
                t += (e - t) * .1, c += (r - c) * .1, d || Math.abs(t) + Math.abs(c) > .004 ? (l.style.transform = `perspective(1000px) rotateX(${(-c*5).toFixed(2)}deg) rotateY(${(t*7).toFixed(2)}deg)`, i = requestAnimationFrame(a)) : (l.style.transform = "", l.style.transition = "", l.style.willChange = "", i = 0)
            };
            l.addEventListener("pointerenter", () => {
                d = !0, l.style.transition = "none", l.style.willChange = "transform", i || (i = requestAnimationFrame(a))
            }), l.addEventListener("pointermove", y => {
                const g = l.getBoundingClientRect();
                e = ((y.clientX - g.left) / g.width - .5) * 2, r = ((y.clientY - g.top) / g.height - .5) * 2
            }, {
                passive: !0
            }), l.addEventListener("pointerleave", () => {
                d = !1, e = r = 0
            })
        };
    if (x) {
        m(p(".cert"));
        const l = p(".about-photo img"),
            e = p("#about");
        if (l && e) {
            let r = 0,
                t = 0,
                c = 0,
                i = 0,
                d = 0;
            const a = () => {
                c += (r - c) * .08, i += (t - i) * .08, l.style.translate = `${(c*-9).toFixed(2)}px ${(i*-6).toFixed(2)}px`, d = Math.abs(r - c) + Math.abs(t - i) > .002 ? requestAnimationFrame(a) : 0
            };
            e.addEventListener("pointermove", y => {
                const g = e.getBoundingClientRect();
                r = ((y.clientX - g.left) / g.width - .5) * 2, t = ((y.clientY - g.top) / g.height - .5) * 2, d || (d = requestAnimationFrame(a))
            }, {
                passive: !0
            }), e.addEventListener("pointerleave", () => {
                r = t = 0, d || (d = requestAnimationFrame(a))
            })
        }
    }
    const s = p("#tmOrb"),
        o = p("#tmMini");
    if (s) {
        const l = (i, d) => {
                const a = document.createElement("i");
                if (a.className = "tm-rip", d) {
                    const g = i.getBoundingClientRect(),
                        L = d.getBoundingClientRect();
                    Object.assign(a.style, {
                        inset: "auto",
                        left: L.left - g.left + "px",
                        top: L.top - g.top + "px",
                        width: L.width + "px",
                        height: L.height + "px"
                    })
                }
                i.appendChild(a);
                const y = () => a.remove();
                a.animate([{
                    scale: 1,
                    opacity: .6
                }, {
                    scale: 1.85,
                    opacity: 0
                }], {
                    duration: 2400,
                    easing: "cubic-bezier(.2,.7,.3,1)"
                }).finished.then(y, y)
            },
            e = s.closest(".hero-visual") || s.parentElement;
        let r = 0;
        const t = () => l(e, s),
            c = () => {
                const i = s.getAttribute("aria-pressed") === "true";
                document.body.classList.toggle("tm-playing", i), clearInterval(r), i && (t(), r = setInterval(t, 1200))
            };
        new MutationObserver(c).observe(s, {
            attributes: !0,
            attributeFilter: ["aria-pressed"]
        })
    }
    const h = p(".hero-visual"),
        E = p(".hero");
    if (h && E && x) {
        const l = A(".floating-tag,.neon-star,.core", h).map((a, y) => ({
            el: a,
            d: a.classList.contains("core") ? 8 : 12 + y % 4 * 8
        }));
        let e = 0,
            r = 0,
            t = 0,
            c = 0,
            i = 0;
        const d = () => {
            t += (e - t) * .08, c += (r - c) * .08, l.forEach(a => {
                a.el.style.translate = `${(t*a.d).toFixed(2)}px ${(c*a.d).toFixed(2)}px`
            }), i = Math.abs(e - t) + Math.abs(r - c) > .002 ? requestAnimationFrame(d) : 0
        };
        E.addEventListener("pointermove", a => {
            e = (a.clientX / innerWidth - .5) * 2, r = (a.clientY / innerHeight - .5) * 2, i || (i = requestAnimationFrame(d))
        }, {
            passive: !0
        })
    }
})(), (() => {
    "use strict";
    const p = document.querySelector("#services .service-grid");
    if (!p) return;
    const A = [...p.querySelectorAll(":scope > article")];
    if (A.length < 3) return;
    const _ = "cubic-bezier(.16,1,.3,1)",
        x = "cubic-bezier(.34,1.56,.64,1)",
        H = matchMedia("(hover:hover) and (pointer:fine)").matches,
        f = (s, o) => s.querySelector(o),
        S = document.createElement("i");
    S.className = "tm-halo", S.setAttribute("aria-hidden", "true"), p.prepend(S), A.forEach(s => {
        const o = document.createElement("i");
        o.className = "tm-glint", o.setAttribute("aria-hidden", "true"), s.appendChild(o)
    });
    const $ = s => {
            const o = s.firstChild;
            if (!o || o.nodeType !== 3) return;
            const h = o.nodeValue,
                E = performance.now();
            s.classList.remove("tm-lit");
            const l = e => {
                const r = Math.min(1, (e - E) / 700);
                s.firstChild === o && (o.nodeValue = r < 1 ? h.replace(/\d/g, () => Math.floor(Math.random() * 10)) : h), r < 1 ? requestAnimationFrame(l) : s.closest("article")?.classList.contains("is-active") && s.classList.add("tm-lit")
            };
            requestAnimationFrame(l)
        },
        T = s => {
            const o = f(s, ":scope > span"),
                h = f(s, "small"),
                E = f(s, "h3"),
                l = f(s, "p"),
                e = f(s, ".tm-glint");
            o?.animate([{
                scale: .55,
                rotate: "-28deg",
                opacity: .4
            }, {
                scale: 1.2,
                rotate: "7deg",
                opacity: 1,
                offset: .6
            }, {
                scale: 1,
                rotate: "0deg",
                opacity: 1
            }], {
                duration: 950,
                easing: x
            }), E?.animate({
                translate: ["0 16px", "0 0"],
                opacity: [0, 1],
                filter: ["blur(9px)", "blur(0px)"]
            }, {
                duration: 780,
                delay: 140,
                easing: _,
                fill: "backwards"
            }), l?.animate({
                filter: ["blur(7px)", "blur(0px)"]
            }, {
                duration: 780,
                delay: 260,
                easing: _,
                fill: "backwards"
            }), h && $(h), e && (e.classList.remove("go"), e.offsetWidth, e.classList.add("go"));
            const r = A.indexOf(s);
            p.style.setProperty("--tmh", (272 - r / (A.length - 1) * 86).toFixed(1))
        };
    if (A.forEach(s => {
            let o = s.classList.contains("is-active");
            new MutationObserver(() => {
                const h = s.classList.contains("is-active");
                h && !o && T(s), !h && o && f(s, "small")?.classList.remove("tm-lit"), o = h
            }).observe(s, {
                attributes: !0,
                attributeFilter: ["class"]
            })
        }), "IntersectionObserver" in window) {
        const s = new IntersectionObserver(o => {
            if (o[0].isIntersecting) {
                s.disconnect();
                const h = A.find(l => l.classList.contains("is-active")),
                    E = h && f(h, "small");
                E && setTimeout(() => $(E), 700)
            }
        }, {
            threshold: .4
        });
        s.observe(p)
    }
    H && (p.addEventListener("pointermove", s => {
        const o = s.target.closest?.("article.is-active");
        if (!o) return;
        const h = o.getBoundingClientRect();
        o.style.setProperty("--px", (((s.clientX - h.left) / h.width - .5) * 2).toFixed(3)), o.style.setProperty("--py", (((s.clientY - h.top) / h.height - .5) * 2).toFixed(3))
    }, {
        passive: !0
    }), p.addEventListener("pointerleave", () => A.forEach(s => {
        s.style.setProperty("--px", 0), s.style.setProperty("--py", 0)
    })));
    const m = p.querySelector(".wheel-rail");
    if (m) {
        const s = [...m.querySelectorAll(".wheel-tick")],
            o = () => s.forEach((h, E) => {
                const l = A[E] && f(A[E], "h3");
                l && (h.dataset.tip = l.textContent.trim())
            });
        o(), new MutationObserver(() => setTimeout(o, 80)).observe(document.documentElement, {
            attributes: !0,
            attributeFilter: ["lang"]
        }), H && (m.addEventListener("pointermove", h => s.forEach(E => {
            const l = E.getBoundingClientRect(),
                e = Math.abs(h.clientY - (l.top + l.height / 2)),
                r = Math.exp(-(e * e) / 1152);
            E.style.scale = `${(1+r*.7).toFixed(3)} ${(1+r*1.3).toFixed(3)}`
        }), {
            passive: !0
        }), m.addEventListener("pointerleave", () => s.forEach(h => {
            h.style.scale = ""
        })))
    }
})(), (() => {
    "use strict";
    const p = (m, s = document) => s.querySelector(m),
        A = matchMedia("(hover:hover) and (pointer:fine)").matches,
        _ = /^https?:$/.test(location.protocol),
        x = p("#tmMini");
    if (x) {
        let m = 0,
            s = 0,
            o = 0,
            h = 0,
            E = 0,
            l = 0,
            e = 0,
            r = 0,
            t = 0,
            c = 0,
            i = 0,
            d = 0,
            a = 0,
            y = !1,
            g = !1,
            L = 0;
        const z = () => {
                x.style.setProperty("--mx", m.toFixed(1) + "px"), x.style.setProperty("--my", s.toFixed(1) + "px")
            },
            M = (v, R, V) => Math.min(V, Math.max(R, v)),
            N = () => {
                const v = x.getBoundingClientRect(),
                    R = v.left - m,
                    V = v.top - s,
                    I = 12,
                    K = document.documentElement.clientWidth;
                return {
                    x0: 20 - R,
                    x1: K - 20 - v.width - R,
                    y0: 84 - V,
                    y1: innerHeight - I - v.height - V
                }
            },
            G = () => {
                m += (o - m) * .14, s += (h - s) * .14, z(), Math.abs(o - m) + Math.abs(h - s) > .4 ? L = requestAnimationFrame(G) : (m = o, s = h, z(), L = 0)
            };
        x.addEventListener("pointerdown", v => {
            if (!(v.button > 0)) {
                y = !0, g = !1, e = i = v.clientX, r = d = v.clientY, t = m, c = s, a = performance.now(), E = l = 0, cancelAnimationFrame(L), L = 0;
                try {
                    x.setPointerCapture(v.pointerId)
                } catch {}
            }
        }), x.addEventListener("pointermove", v => {
            if (!y) return;
            const R = v.clientX - e,
                V = v.clientY - r;
            if (!g && Math.hypot(R, V) > 6 && (g = !0, x.classList.add("is-dragging")), !g) return;
            const I = N();
            m = M(t + R, I.x0, I.x1), s = M(c + V, I.y0, I.y1), z();
            const Z = performance.now(),
                nt = Math.max(1, Z - a);
            E = E * .6 + (v.clientX - i) / nt * .4, l = l * .6 + (v.clientY - d) / nt * .4, i = v.clientX, d = v.clientY, a = Z
        });
        const et = () => {
            if (!y || (y = !1, x.classList.remove("is-dragging"), !g)) return;
            const v = N();
            o = m + E * 260 > (v.x0 + v.x1) / 2 ? v.x1 : v.x0, h = M(s + l * 260, v.y0, v.y1), L = requestAnimationFrame(G)
        };
        x.addEventListener("pointerup", et), x.addEventListener("pointercancel", et), x.addEventListener("click", v => {
            g && (v.preventDefault(), v.stopImmediatePropagation(), g = !1)
        }, !0), addEventListener("resize", () => {
            const v = N();
            o = M(m, v.x0, v.x1), h = M(s, v.y0, v.y1), L || (L = requestAnimationFrame(G))
        })
    }
    const H = p("#toastHost");
    H && new MutationObserver(m => m.forEach(s => s.addedNodes.forEach(o => {
        o.nodeType === 1 && o.classList.contains("toast") && o.style.setProperty("--tm-dur", o.classList.contains("toast-success") ? "2600ms" : o.classList.contains("toast-welcome") ? "3800ms" : "3400ms")
    }))).observe(H, {
        childList: !0
    });
    const f = p("#enterGate"),
        S = p("#enterGateBtn"),
        $ = f && p(".enter-gate-logo-wrap", f),
        T = f && p(".enter-gate-logo", f);
    if (f && S && $ && T) {
        const m = document.createElement("i");
        if (m.className = "tm-gate-halo", m.setAttribute("aria-hidden", "true"), S.prepend(m), _) {
            const o = document.createElement("i");
            o.className = "tm-gate-sheen", o.setAttribute("aria-hidden", "true");
            const h = `url("${T.currentSrc||T.src}")`;
            o.style.webkitMaskImage = h, o.style.maskImage = h, $.appendChild(o)
        }
        A && f.addEventListener("pointermove", o => {
            $.style.transform = `perspective(800px) rotateY(${((o.clientX/innerWidth-.5)*18).toFixed(2)}deg) rotateX(${((o.clientY/innerHeight-.5)*-14).toFixed(2)}deg)`
        }, {
            passive: !0
        });
        const s = o => {
            if (f.classList.contains("tm-gate-go")) return;
            f.classList.add("tm-gate-go");
            const h = o.clientX ?? innerWidth / 2,
                E = o.clientY ?? innerHeight / 2,
                l = Math.hypot(Math.max(h, innerWidth - h), Math.max(E, innerHeight - E)),
                e = document.createElement("div");
            e.className = "tm-ring", Object.assign(e.style, {
                width: 2 * l + "px",
                height: 2 * l + "px",
                left: h - l + "px",
                top: E - l + "px"
            }), document.body.appendChild(e);
            const r = () => e.remove();
            e.animate([{
                scale: 0,
                opacity: .9
            }, {
                scale: 1,
                opacity: 0
            }], {
                duration: 1100,
                easing: "cubic-bezier(.2,.7,.2,1)"
            }).finished.then(r, r)
        };
        S.addEventListener("click", s, !0), f.addEventListener("keydown", o => {
            (o.key === "Enter" || o.key === " ") && s({})
        }, !0)
    }
})(), (() => {
    "use strict";
    const p = ($, T = document) => T.querySelector($),
        A = ($, T = document) => [...T.querySelectorAll($)],
        _ = () => document.documentElement.lang === "ar",
        x = p(".ba-copy"),
        H = x && p(".ba-chips", x),
        f = x && x.querySelector(":scope > a.btn"),
        S = p(".ba-stage");
    if (x && H) {
        let rt = function() {
            const n = parseFloat(S ? S.style.getPropertyValue("--p") : "50"),
                u = Math.min(1, Math.max(0, 1 - (isNaN(n) ? 50 : n) / 100));
            N.forEach((w, b) => {
                const k = b === N.length - 1,
                    F = (G - b) / (G + 1) * .95;
                w.classList.toggle("on", k || u >= F)
            })
        };
        const $ = (n, u) => `data-en="${n}" data-ar="${u}"`,
            T = (n, u) => _() ? u : n;
        f && (f.setAttribute("data-ar", "\u0647\u0644 \u0644\u062F\u064A\u0643 \u0635\u0648\u0631\u0629 \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0644\u0645\u0633\u0629\u061F \u2196"), _() && (f.innerHTML = f.getAttribute("data-ar")));
        const m = 160,
            s = 200,
            o = n => {
                const u = document.createElement("canvas");
                u.width = m, u.height = s;
                const w = u.getContext("2d", {
                    willReadFrequently: !0
                });
                return w.drawImage(n, 0, 0, m, s), w.getImageData(0, 0, m, s).data
            },
            h = n => {
                const u = m * s,
                    w = new Uint8Array(u);
                let b = 0;
                for (let k = 0; k < u; k++) {
                    const F = n[k * 4],
                        O = n[k * 4 + 1],
                        B = n[k * 4 + 2],
                        D = .299 * F + .587 * O + .114 * B,
                        P = 128 - .168736 * F - .331264 * O + .5 * B,
                        W = 128 + .5 * F - .418688 * O - .081312 * B;
                    D > 40 && P > 77 && P < 127 && W > 133 && W < 173 && (w[k] = 1, b++)
                }
                return {
                    k: w,
                    f: b / u
                }
            },
            E = (n, u) => {
                const w = m * s,
                    b = new Float32Array(w);
                let k = 0,
                    F = 0,
                    O = 0;
                for (let q = 0; q < w; q++) {
                    const Y = n[q * 4] / 255,
                        X = n[q * 4 + 1] / 255,
                        j = n[q * 4 + 2] / 255,
                        U = .299 * Y + .587 * X + .114 * j;
                    b[q] = U, k += U;
                    const J = Math.max(Y, X, j),
                        ct = Math.min(Y, X, j);
                    F += J ? (J - ct) / J : 0, U < .2 && O++
                }
                const B = k / w;
                let D = 0;
                for (let q = 0; q < w; q++) {
                    const Y = b[q] - B;
                    D += Y * Y
                }
                let P = 0,
                    W = 0,
                    Q = 0;
                for (let q = 0; q < s - 1; q++)
                    for (let Y = 0; Y < m - 1; Y++) {
                        const X = q * m + Y,
                            j = Math.abs(b[X + 1] - b[X]) + Math.abs(b[X + m] - b[X]);
                        P += j, u[X] && (W += j, Q++)
                    }
                return {
                    m: B,
                    sd: Math.sqrt(D / w),
                    sat: F / w,
                    dark: O / w,
                    sharp: P / ((m - 1) * (s - 1)),
                    skin: Q ? W / Q : 0
                }
            },
            l = (n, u) => {
                const w = o(n),
                    b = o(u),
                    k = h(b),
                    F = E(w, k.k),
                    O = E(b, k.k);
                let B = 0;
                for (let C = 0; C < m * s; C++) B += (Math.abs(w[C * 4] - b[C * 4]) + Math.abs(w[C * 4 + 1] - b[C * 4 + 1]) + Math.abs(w[C * 4 + 2] - b[C * 4 + 2])) / 765;
                B /= m * s;
                const D = (C, K) => Math.max(0, Math.min(1, C / K)),
                    P = [],
                    W = O.sat - F.sat,
                    Q = O.m - F.m,
                    q = O.sd - F.sd,
                    Y = O.sharp - F.sharp,
                    X = F.sat < .12,
                    j = F.skin > .002 && k.f > .04 ? (F.skin - O.skin) / F.skin : 0;
                X && W > .06 ? P.push([D(W, .3) + .15, "Colorization", "\u062A\u0644\u0648\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629"]) : Math.abs(W) > .04 && P.push([D(Math.abs(W), .25), W > 0 ? "Color grading and vibrance" : "Color correction", W > 0 ? "\u062A\u062F\u0631\u0651\u062C \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u064A\u0648\u064A\u0629" : "\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0623\u0644\u0648\u0627\u0646"]), Math.abs(Q) > .035 && P.push([D(Math.abs(Q), .2), Q > 0 ? "Exposure and light recovery" : "Highlight control", Q > 0 ? "\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u0627\u0644\u062A\u0639\u0631\u064A\u0636" : "\u0636\u0628\u0637 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0632\u0627\u0626\u062F\u0629"]), F.dark - O.dark > .06 && P.push([D(F.dark - O.dark, .3), "Shadow detail recovery", "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0638\u0644\u0627\u0644"]), Math.abs(q) > .025 && P.push([D(Math.abs(q), .12), q > 0 ? "Tone and contrast" : "Tone softening", q > 0 ? "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646" : "\u062A\u0644\u0637\u064A\u0641 \u0627\u0644\u062F\u0631\u062C\u0627\u062A"]), Y > .004 && P.push([D(Y, .03), "Detail sharpening", "\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u062F\u0651\u0629 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"]), Y < -.004 && j <= .15 && P.push([D(-Y, .03), "Noise reduction", "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u0634\u0648\u064A\u0634"]), j > .15 && P.push([D(j, .5) + .1, "Skin refinement", "\u0635\u0642\u0644 \u0627\u0644\u0628\u0634\u0631\u0629"]), X && O.sat < .2 && B > .04 && P.push([D(B, .25) + .1, "Damage and scratch repair", "\u0625\u0635\u0644\u0627\u062D \u0627\u0644\u062A\u0644\u0641 \u0648\u0627\u0644\u062E\u062F\u0648\u0634"]), P.sort((C, K) => K[0] - C[0]);
                const U = P.filter((C, K) => K < 3 || C[0] > .25).slice(0, 5);
                [
                    [.2, "Detail refinement", "\u0635\u0642\u0644 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"],
                    [.18, "Light balance", "\u0645\u0648\u0627\u0632\u0646\u0629 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"],
                    [.15, "Final polish", "\u0627\u0644\u0644\u0645\u0633\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629"]
                ].forEach(C => {
                    U.length < 3 && !U.some(K => K[1] === C[1]) && U.push(C)
                });
                const J = C => U.some(K => K[1] === C);
                return {
                    name: J("Colorization") || J("Damage and scratch repair") ? ["Photo restoration", "\u062A\u0631\u0645\u064A\u0645 \u0627\u0644\u0635\u0648\u0631\u0629"] : J("Skin refinement") ? ["Portrait enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0628\u0648\u0631\u062A\u0631\u064A\u0647"] : J("Exposure and light recovery") || J("Shadow detail recovery") || J("Noise reduction") ? ["Low-light enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"] : ["Photo enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629"],
                    list: U.map(C => [C[1], C[2]]),
                    w: U.map(C => Math.round(35 + 65 * Math.min(1, C[0]))),
                    pct: Math.round(Math.max(.12, Math.min(1, B / .3)) * 100)
                }
            },
            e = {
                1: {
                    name: ["Low-light enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"],
                    list: [
                        ["Exposure and light recovery", "\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u0627\u0644\u062A\u0639\u0631\u064A\u0636"],
                        ["Shadow detail recovery", "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0638\u0644\u0627\u0644"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Detail sharpening", "\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u062F\u0651\u0629 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"]
                    ],
                    w: [94, 86, 74, 62],
                    pct: 75
                },
                2: {
                    name: ["Low-light enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"],
                    list: [
                        ["Detail sharpening", "\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u062F\u0651\u0629 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"],
                        ["Color grading and vibrance", "\u062A\u062F\u0631\u0651\u062C \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u064A\u0648\u064A\u0629"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Exposure and light recovery", "\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u0627\u0644\u062A\u0639\u0631\u064A\u0636"]
                    ],
                    w: [90, 82, 70, 58],
                    pct: 45
                },
                3: {
                    name: ["Portrait enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0628\u0648\u0631\u062A\u0631\u064A\u0647"],
                    list: [
                        ["Skin refinement", "\u0635\u0642\u0644 \u0627\u0644\u0628\u0634\u0631\u0629"],
                        ["Color grading and vibrance", "\u062A\u062F\u0631\u0651\u062C \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u064A\u0648\u064A\u0629"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Detail refinement", "\u0635\u0642\u0644 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"]
                    ],
                    w: [92, 84, 72, 60],
                    pct: 58
                },
                4: {
                    name: ["Photo restoration", "\u062A\u0631\u0645\u064A\u0645 \u0627\u0644\u0635\u0648\u0631\u0629"],
                    list: [
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Face detail", "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0648\u062C\u0647"],
                        ["Damage and scratch repair", "\u0625\u0635\u0644\u0627\u062D \u0627\u0644\u062A\u0644\u0641 \u0648\u0627\u0644\u062E\u062F\u0648\u0634"],
                        ["Colorization", "\u062A\u0644\u0648\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629"]
                    ],
                    w: [93, 85, 73, 55],
                    pct: 68
                },
                5: {
                    name: ["Photo enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629"],
                    list: [
                        ["Detail sharpening", "\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u062F\u0651\u0629 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Detail refinement", "\u0635\u0642\u0644 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"],
                        ["Light balance", "\u0645\u0648\u0627\u0632\u0646\u0629 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"]
                    ],
                    w: [88, 78, 66, 54],
                    pct: 22
                },
                6: {
                    name: ["Portrait enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0628\u0648\u0631\u062A\u0631\u064A\u0647"],
                    list: [
                        ["Color grading and vibrance", "\u062A\u062F\u0631\u0651\u062C \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u064A\u0648\u064A\u0629"],
                        ["Skin refinement", "\u0635\u0642\u0644 \u0627\u0644\u0628\u0634\u0631\u0629"],
                        ["Light and glow", "\u0625\u0636\u0627\u0621\u0629 \u0648\u062A\u0648\u0647\u062C"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"]
                    ],
                    w: [91, 83, 71, 59],
                    pct: 52
                },
                7: {
                    name: ["Low-light enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"],
                    list: [
                        ["Exposure and light recovery", "\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u0627\u0644\u062A\u0639\u0631\u064A\u0636"],
                        ["Noise reduction", "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u0634\u0648\u064A\u0634"],
                        ["Shadow detail recovery", "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0638\u0644\u0627\u0644"],
                        ["Background clean-up", "\u062A\u0646\u0638\u064A\u0641 \u0627\u0644\u062E\u0644\u0641\u064A\u0629"]
                    ],
                    w: [95, 84, 72, 60],
                    pct: 70
                },
                8: {
                    name: ["Portrait enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0628\u0648\u0631\u062A\u0631\u064A\u0647"],
                    list: [
                        ["Skin refinement", "\u0635\u0642\u0644 \u0627\u0644\u0628\u0634\u0631\u0629"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Color grading and vibrance", "\u062A\u062F\u0631\u0651\u062C \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u064A\u0648\u064A\u0629"],
                        ["Final polish", "\u0627\u0644\u0644\u0645\u0633\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629"]
                    ],
                    w: [90, 80, 68, 56],
                    pct: 48
                }
            },
            r = {
                portrait: {
                    n: ["Portrait enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0628\u0648\u0631\u062A\u0631\u064A\u0647"],
                    l: [
                        ["Color grading and vibrance", "\u062A\u062F\u0631\u0651\u062C \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u062D\u064A\u0648\u064A\u0629"],
                        ["Skin refinement", "\u0635\u0642\u0644 \u0627\u0644\u0628\u0634\u0631\u0629"],
                        ["Light and glow", "\u0625\u0636\u0627\u0621\u0629 \u0648\u062A\u0648\u0647\u062C"],
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"]
                    ]
                },
                night: {
                    n: ["Low-light enhancement", "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0625\u0636\u0627\u0621\u0629"],
                    l: [
                        ["Exposure and light recovery", "\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u0627\u0644\u062A\u0639\u0631\u064A\u0636"],
                        ["Noise reduction", "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u062A\u0634\u0648\u064A\u0634"],
                        ["Shadow detail recovery", "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0638\u0644\u0627\u0644"],
                        ["Background clean-up", "\u062A\u0646\u0638\u064A\u0641 \u0627\u0644\u062E\u0644\u0641\u064A\u0629"]
                    ]
                },
                restore: {
                    n: ["Photo restoration", "\u062A\u0631\u0645\u064A\u0645 \u0627\u0644\u0635\u0648\u0631\u0629"],
                    l: [
                        ["Tone and contrast", "\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0628\u0627\u064A\u0646"],
                        ["Face detail", "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0648\u062C\u0647"],
                        ["Damage and scratch repair", "\u0625\u0635\u0644\u0627\u062D \u0627\u0644\u062A\u0644\u0641 \u0648\u0627\u0644\u062E\u062F\u0648\u0634"],
                        ["Colorization", "\u062A\u0644\u0648\u064A\u0646 \u0627\u0644\u0635\u0648\u0631\u0629"]
                    ]
                }
            },
            t = ["portrait", "night", "restore", "restore", "restore", "portrait", "night", "portrait"],
            c = n => {
                if (e[n]) return e[n];
                const u = r[t[(n - 1) % t.length]];
                return {
                    name: u.n,
                    list: u.l,
                    w: [92, 80, 68, 56],
                    pct: null
                }
            },
            i = n => {
                const u = n.dataset.layersEn.split("|"),
                    w = (n.dataset.layersAr || n.dataset.layersEn).split("|");
                return {
                    name: [n.dataset.titleEn || "Edits", n.dataset.titleAr || "\u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A"],
                    list: u.map((b, k) => [b, w[k] || b]),
                    w: u.map((b, k) => [92, 80, 68, 58, 50][k] || 50),
                    pct: n.dataset.intensity ? +n.dataset.intensity : null
                }
            },
            d = ["linear-gradient(135deg,#8b35ff,#16d8ff)", "linear-gradient(135deg,#c4b5fd,#8b35ff)", "linear-gradient(135deg,#16d8ff,#6420b8)", "linear-gradient(135deg,#f0abfc,#7c3aed)", "linear-gradient(135deg,#475569,#1e1b2e)", "linear-gradient(135deg,#334155,#0f172a)"],
            a = n => +(/ba(\d+)-before/.exec(n.dataset.before || "") || [])[1] || 1,
            y = () => A(".ba-thumb"),
            g = p(".ba-img-before"),
            L = p(".ba-img-after"),
            z = (n, u) => new Promise(w => {
                let b = 0;
                const k = () => {
                    const F = /ba(\d+)-/.exec(n && (n.currentSrc || n.src) || "");
                    if (F && +F[1] === u && n.complete && n.naturalWidth > 0) return w(n);
                    if (++b > 150) return w(null);
                    setTimeout(k, 100)
                };
                k()
            }),
            M = document.createElement("div");
        M.className = "tm-layers", M.setAttribute("role", "group"), M.setAttribute("aria-label", "Layers");
        let N = [],
            G = 3,
            et = -1,
            v = 0,
            R = null;
        const V = {},
            I = {},
            Z = n => {
                const u = p(".tm-pct", M);
                u && (u.style.display = R == null ? "none" : "", u.textContent = (_() ? "\u0634\u062F\u0651\u0629 \u0627\u0644\u062A\u0639\u062F\u064A\u0644 " : "EDIT ") + n + "%")
            },
            nt = () => {
                if (R == null) return Z(0);
                const n = performance.now(),
                    u = R,
                    w = b => {
                        const k = Math.min(1, (b - n) / 800);
                        Z(Math.round(u * (1 - Math.pow(1 - k, 3)))), k < 1 && requestAnimationFrame(w)
                    };
                requestAnimationFrame(w)
            },
            at = n => `<div class="tm-layers-h"><span ${$("LAYERS","\u0627\u0644\u0637\u0628\u0642\u0627\u062A")}>${T("LAYERS","\u0627\u0644\u0637\u0628\u0642\u0627\u062A")}</span>${n?`<b ${$(n[0],n[1])}>${T(n[0],n[1])}</b>`:"<b></b>"}<em class="tm-pct"></em></div>`,
            lt = () => {
                M.innerHTML = at(null) + [0, 1, 2, 3].map(n => `<div class="tm-layer sk" style="--i:${n}"><i class="tm-eye"></i><i class="tm-th"></i><span class="tm-ln"></span><span class="tm-op"><i></i></span></div>`).join(""), N = [], R = null, Z(0)
            },
            dt = n => {
                const u = n.list.slice(0, 4);
                G = u.length, R = n.pct, M.innerHTML = at(n.name) + u.map((w, b) => `<div class="tm-layer" style="--i:${b};--g:${d[b%d.length]};--w:${n.w&&n.w[b]||100}%"><i class="tm-eye"></i><i class="tm-th"></i><span class="tm-ln" ${$(w[0],w[1])}>${T(w[0],w[1])}</span><span class="tm-op"><i></i></span></div>`).join(""), N = A(".tm-layer", M), nt(), rt()
            },
            it = async (n, u) => {
                if (n === et && (!u || I[n])) return;
                et = n;
                const w = ++v;
                lt();
                let b = V[n];
                if (!b) {
                    const k = y().find(F => a(F) === n);
                    k && k.dataset.layersEn ? (b = i(k), I[n] = !0) : e[n] ? (b = e[n], I[n] = !0) : (b = c(n), I[n] = !0), b && I[n] && (V[n] = b)
                }
                w === v && dt(b)
            };
        H.after(M), it(1), [g, L].forEach(n => n && n.addEventListener("load", () => {
            const u = /ba(\d+)-/.exec(n.currentSrc || n.src || "");
            u && !I[+u[1]] && it(+u[1], !0)
        }));
        let st = 0;
        const mt = () => {
            st || (st = requestAnimationFrame(() => {
                st = 0, rt()
            }))
        };
        S && new MutationObserver(mt).observe(S, {
            attributes: !0,
            attributeFilter: ["style"]
        });
        const ot = p(".ba-thumbs");
        ot && new MutationObserver(() => {
            const n = p(".ba-thumb.is-active");
            n && it(a(n))
        }).observe(ot, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
        }), new MutationObserver(() => Z(R ?? 0)).observe(document.documentElement, {
            attributes: !0,
            attributeFilter: ["lang"]
        });
        const ht = [
                ["Send your photo", "\u0623\u0631\u0633\u0644 \u0635\u0648\u0631\u062A\u0643", "Share it on WhatsApp with a short note.", "\u0623\u0631\u0633\u0644\u0647\u0627 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0639 \u0645\u0644\u0627\u062D\u0638\u0629 \u0645\u0648\u062C\u0632\u0629."],
                ["Tell me what you need", "\u062D\u062F\u0651\u062F \u0645\u0627 \u062A\u062D\u062A\u0627\u062C\u0647", "Enhancement, restoration, color correction or compositing.", "\u0645\u0639\u0627\u0644\u062C\u0629 \u0623\u0648 \u062A\u0631\u0645\u064A\u0645 \u0623\u0648 \u062A\u0635\u062D\u064A\u062D \u0623\u0644\u0648\u0627\u0646 \u0623\u0648 \u062F\u0645\u062C."],
                ["Get the final result", "\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629", "A polished file, ready to use.", "\u0645\u0644\u0641 \u0645\u062A\u0642\u0646 \u062C\u0627\u0647\u0632 \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645."]
            ],
            tt = document.createElement("ol");
        if (tt.className = "tm-steps", tt.innerHTML = ht.map((n, u) => `<li class="tm-step" style="--i:${u}"><span class="tm-sn">${u+1}</span><div><div class="tm-st-t" ${$(n[0],n[1])}>${T(n[0],n[1])}</div><div class="tm-st-d" ${$(n[2],n[3])}>${T(n[2],n[3])}</div></div></li>`).join(""), M.after(tt), f && (f.classList.add("ba-cta"), tt.after(f)), "IntersectionObserver" in window) {
            const n = new IntersectionObserver(u => {
                u[0].isIntersecting && (tt.classList.add("in"), n.disconnect())
            }, {
                threshold: .4
            });
            n.observe(tt)
        } else tt.classList.add("in");
        f && x && (f.classList.add("ba-cta"), (f.parentElement !== x || x.lastElementChild !== f) && x.appendChild(f), f.style.opacity = "", f.style.visibility = "visible", f.style.pointerEvents = "auto")
    }
    new MutationObserver(() => {
        try {
            const $ = new URL(location.href);
            $.searchParams.set("lang", _() ? "ar" : "en"), history.replaceState(null, "", $)
        } catch {}
    }).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["lang"]
    })
})();
/* ===== Part 5 · mini music ball → 6-track bubble menu (video-style glass bubbles) =====
   EDIT YOUR SONGS HERE: put the files in /audio and change src / names below. T1 keeps your current theme. */
(() => {
    "use strict";
    const TRACKS = [{
            label: "T1",
            en: "Tiamo 1",
            ar: "تيامو 1",
            src: "audio/theme.mp3",
            c: "#8b35ff",
            g: "rgba(139,53,255,.6)"
        },
        {
            label: "T2",
            en: "Tiamo 2",
            ar: "تيامو 2",
            src: "audio/t2.mp3",
            c: "#16d8ff",
            g: "rgba(22,216,255,.55)"
        },
        {
            label: "T3",
            en: "Tiamo 3",
            ar: "تيامو 3",
            src: "audio/t3.mp3",
            c: "#ff5fa2",
            g: "rgba(255,95,162,.55)"
        },
        {
            label: "T4",
            en: "Tiamo 4",
            ar: "تيامو 4",
            src: "audio/t4.mp3",
            c: "#ffb84d",
            g: "rgba(255,184,77,.5)"
        },
        {
            label: "T5",
            en: "Tiamo 5",
            ar: "تيامو 5",
            src: "audio/t5.mp3",
            c: "#7CFF5B",
            g: "rgba(124,255,91,.5)"
        },
        {
            label: "T6",
            en: "Tiamo 6",
            ar: "تيامو 6",
            src: "audio/t6.mp3",
            c: "#4a8cff",
            g: "rgba(74,140,255,.55)"
        },
        /* inner row (sits between each pair of T bubbles): M1 between T1-T2, M2 between T3-T4, M3 between T5-T6 */
        {
            label: "M1",
            en: "Tiamo M1",
            ar: "تيامو M1",
            src: "audio/m1.mp3",
            c: "#d9c8ff",
            g: "rgba(217,200,255,.55)"
        },
        {
            label: "M2",
            en: "Tiamo M2",
            ar: "تيامو M2",
            src: "audio/m2.mp3",
            c: "#ffb3dd",
            g: "rgba(255,179,221,.5)"
        },
        {
            label: "M3",
            en: "Tiamo M3",
            ar: "تيامو M3",
            src: "audio/m3.mp3",
            c: "#a8f3d4",
            g: "rgba(168,243,212,.5)"
        }
    ];
    const mini = document.getElementById("tmMini");
    if (!mini) return;
    const NT = 6,
        N = TRACKS.length,
        SZ = 42,
        PITCH = 51;
    const rtl = () => document.documentElement.dir === "rtl" || document.documentElement.lang === "ar";
    const ring = document.createElement("div");
    ring.className = "tmt-ring";
    ring.id = "tmTracks";
    ring.setAttribute("role", "group");
    document.body.appendChild(ring);
    const badge = document.createElement("b");
    badge.className = "tmt-badge";
    badge.setAttribute("aria-hidden", "true");
    mini.appendChild(badge);
    mini.setAttribute("aria-haspopup", "true");
    mini.setAttribute("aria-expanded", "false");
    let cur = 0,
        isOpen = false,
        dragged = false,
        pd = null;
    const btns = TRACKS.map((t, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tmt-b";
        b.tabIndex = -1;
        b.textContent = t.label;
        b.style.setProperty("--c", t.c);
        b.style.setProperty("--cg", t.g);
        b.addEventListener("click", () => pick(i));
        ring.appendChild(b);
        return b;
    });
    const act = {
        en: {
            on: "Pause",
            pz: "Play"
        },
        ar: {
            on: "إيقاف",
            pz: "تشغيل"
        }
    };
    const names = () => {
        const M = window.__tmMusic,
            L = rtl() ? "ar" : "en";
        btns.forEach((b, i) => {
            let n = TRACKS[i][L];
            if (i === cur && M) {
                if (M.playing) n += " · " + act[L].on;
                else if (M.held) n += " · " + act[L].pz;
            }
            b.dataset.name = n;
            b.setAttribute("aria-label", n);
        });
    };
    const sync = () => {
        const M = window.__tmMusic,
            pl = !!(M && M.playing),
            pz = !!(M && !M.playing && M.held);
        badge.textContent = pz ? "" : TRACKS[cur].label;
        badge.classList.toggle("is-paused", pz);
        mini.classList.toggle("tmt-paused", pz);
        btns.forEach((b, i) => {
            b.classList.toggle("is-on", pl && i === cur);
            b.classList.toggle("is-pz", pz && i === cur);
        });
        names();
    };
    const pol = (R, a) => ({
        x: R * Math.cos(a * Math.PI / 180),
        y: R * Math.sin(a * Math.PI / 180)
    });
    const spanA = (a0, a1) => Array.from({
        length: NT
    }, (_, k) => a0 + (a1 - a0) * k / (NT - 1));
    const arcA = (cx, cy) => {
        const de = document.documentElement,
            W = de.clientWidth,
            H = de.clientHeight,
            mx = SZ / 2 + 16,
            top = 84 + SZ / 2;
        let fb = null;
        for (let R = 128; R <= 214; R += 10) {
            const step = PITCH / R * 180 / Math.PI,
                ok = new Array(360);
            for (let i = 0; i < 360; i++) {
                const a = (i - 180) * Math.PI / 180,
                    x = cx + R * Math.cos(a),
                    y = cy + R * Math.sin(a);
                ok[i] = x >= mx && x <= W - mx && y >= top && y <= H - mx;
            }
            if (ok.every(Boolean)) return {
                R: 124,
                ang: spanA(-90, -90 + 360 * (NT - 1) / NT)
            };
            const z = ok.indexOf(false);
            let len = 0,
                start = 0,
                bl = 0,
                bs = 0;
            for (let k = 1; k <= 360; k++) {
                const i = (z + k) % 360;
                if (ok[i]) {
                    if (!len) start = i;
                    len++;
                    if (len > bl) {
                        bl = len;
                        bs = start;
                    }
                } else len = 0;
            }
            const span = bl - 1 - 4;
            fb = {
                R,
                a0: bs - 180 + 2,
                span: Math.max(span, 0)
            };
            if (span >= (NT - 1) * step) {
                const sp = Math.min(span / (NT - 1), step * 1.35),
                    tot = sp * (NT - 1),
                    a0 = fb.a0 + (span - tot) / 2;
                return {
                    R,
                    ang: spanA(a0, a0 + tot)
                };
            }
        }
        const sp = fb.span / (NT - 1);
        return {
            R: fb.R,
            ang: spanA(fb.a0, fb.a0 + sp * (NT - 1))
        };
    };
    /* 6 T bubbles on the outer arc, then M1..M3 on an inner arc, each one midway between a pair of T bubbles */
    const layout = (cx, cy) => {
        const {
            R,
            ang
        } = arcA(cx, cy), out = ang.map(a => pol(R, a)), Ri = Math.max(68, R - 54);
        for (let i = 0; i < N - NT; i++) out.push(pol(Ri, (ang[2 * i] + ang[2 * i + 1]) / 2));
        return out;
    };
    const ripple = (cx, cy, w) => {
        const r = document.createElement("span");
        r.style.cssText = "position:fixed;z-index:56;pointer-events:none;border-radius:50%;border:1.5px solid rgba(220,200,255,.85);box-shadow:0 0 18px rgba(139,53,255,.55);left:" + (cx - w / 2) + "px;top:" + (cy - w / 2) + "px;width:" + w + "px;height:" + w + "px";
        document.body.appendChild(r);
        const a = r.animate([{
            transform: "scale(1)",
            opacity: .9
        }, {
            transform: "scale(2.5)",
            opacity: 0
        }], {
            duration: 650,
            easing: "ease-out"
        });
        a.onfinish = () => r.remove();
    };
    const open = byKey => {
        if (isOpen) return;
        const r = mini.getBoundingClientRect(),
            cx = r.left + r.width / 2,
            cy = r.top + r.height / 2,
            A = layout(cx, cy);
        names();
        sync();
        ring.classList.add("noanim");
        btns.forEach((b, k) => {
            b.style.setProperty("--cx", cx + "px");
            b.style.setProperty("--cy", cy + "px");
            b.style.setProperty("--dl", (k < NT ? k * 55 : (2 * (k - NT) + 1) * 55 + 25) + "ms");
            b.tabIndex = 0;
        });
        void ring.offsetWidth;
        ring.classList.remove("noanim");
        btns.forEach((b, k) => {
            b.style.setProperty("--tx", A[k].x.toFixed(1) + "px");
            b.style.setProperty("--ty", A[k].y.toFixed(1) + "px");
        });
        ring.classList.add("open");
        mini.classList.add("tmt-open");
        mini.setAttribute("aria-expanded", "true");
        isOpen = true;
        ripple(cx, cy, r.width);
        if (byKey) setTimeout(() => btns[cur].focus(), 60);
    };
    const close = (now, refocus) => {
        if (!isOpen) return;
        isOpen = false;
        btns.forEach((b, k) => {
            b.style.setProperty("--dl", now ? "0ms" : (N - 1 - k) * 40 + "ms");
            b.style.removeProperty("--tx");
            b.style.removeProperty("--ty");
            b.tabIndex = -1;
        });
        ring.classList.remove("open");
        mini.classList.remove("tmt-open");
        mini.setAttribute("aria-expanded", "false");
        if (refocus) mini.focus();
    };
    const pick = i => {
        const M = window.__tmMusic;
        if (!M || typeof M.play !== "function") {
            close();
            return;
        }
        const r = mini.getBoundingClientRect();
        if (i === cur && M.playing) {
            M.pause();
            close(true);
            return;
        }
        cur = i;
        M.play(TRACKS[i].src);
        sync();
        document.dispatchEvent(new CustomEvent("tm-track", {
            detail: {
                i
            }
        }));
        ripple(r.left + r.width / 2, r.top + r.height / 2, r.width);
        close();
    };
    mini.addEventListener("pointerdown", e => {
        pd = {
            x: e.clientX,
            y: e.clientY
        };
        dragged = false;
    });
    mini.addEventListener("pointermove", e => {
        if (pd && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) > 6) {
            dragged = true;
            close(true);
        }
    });
    mini.addEventListener("pointerup", () => {
        pd = null;
    });
    document.addEventListener("click", e => {
        if (!e.target.closest || !e.target.closest("#tmMini")) return;
        if (dragged) {
            dragged = false;
            return;
        }
        e.stopImmediatePropagation();
        e.preventDefault();
        isOpen ? close() : open(e.detail === 0);
    }, true);
    document.addEventListener("pointerdown", e => {
        if (isOpen && !e.target.closest(".tmt-b") && !e.target.closest("#tmMini")) close();
    }, true);
    document.addEventListener("keydown", e => {
        if (isOpen && e.key === "Escape") close(false, true);
    });
    document.addEventListener("tm-music", e => {
        sync();
        if (!e.detail.playing) close(true);
    });
    new MutationObserver(() => {
        if (!mini.classList.contains("show")) close(true);
    }).observe(mini, {
        attributes: true,
        attributeFilter: ["class"]
    });
    addEventListener("resize", () => close(true));
    names();
    sync();
    window.__tmTracks = {
        tracks: TRACKS,
        arc: layout,
        cur: () => cur
    };
})();

/* ===== Part 6 · side-rail mini music player (bottom row of the rail: AR · Studio · WhatsApp · ♪) =====
   Same headphone-ball look, scaled down. Click = play / pause the current track, with the time left under the row. */
(() => {
    "use strict";
    const IDX = [1, 3, 6, 10],
        fmt = s => {
            s = Math.max(0, Math.round(s));
            return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
        };
    const rtl = () => document.documentElement.dir === "rtl" || document.documentElement.lang === "ar";
    let btn = null,
        cap = null,
        foot = null,
        bars = [],
        sm = [0, 0, 0, 0],
        raf = 0,
        started = false;
    const T = () => window.__tmTracks,
        M = () => window.__tmMusic;
    const label = () => {
        const t = T();
        return t ? t.tracks[t.cur()].label : "T1";
    };
    const setProgress = () => {
        if (!cap) return;
        const m = M(),
            el = m && m.el && m.el();
        const d = el && isFinite(el.duration) ? el.duration : 0,
            c = el ? el.currentTime : 0;
        cap.querySelector(".rgm-r").textContent = d ? "−" + fmt(d - c) : "−:−−";
        cap.style.setProperty("--p", d ? Math.min(1, c / d).toFixed(4) : 0);
    };
    const texts = () => {
        if (!btn) return;
        const m = M(),
            on = !!(m && m.playing),
            a = rtl();
        const tx = on ? (a ? "إيقاف الموسيقى" : "Pause music") : (a ? "تشغيل الموسيقى" : "Play music");
        btn.setAttribute("aria-label", tx);
        btn.title = tx;
        cap.querySelector(".rgm-n").textContent = label();
    };
    const paint = () => {
        raf = 0;
        const m = M();
        if (!btn || !m) return;
        const ball = btn.querySelector(".rgm-ball");
        if (m.playing && m.data) {
            const f = m.data,
                L = m.beat || 0,
                s = (f[6] + f[8] + f[10]) / 765,
                c = (f[16] + f[20] + f[24]) / 765;
            bars.forEach((b, k) => {
                const o = f[IDX[k]] / 255;
                sm[k] += (Math.max(.3, Math.min(1, .5 + 2.2 * (o - .35))) - sm[k]) * (o > sm[k] ? .5 : .15);
                b.style.transform = "scaleY(" + sm[k].toFixed(3) + ")";
            });
            ball.style.setProperty("--beat", L.toFixed(3));
            ball.style.setProperty("--sway", Math.max(-7, Math.min(7, 10 * (s - .35) + 6 * (L - .2))).toFixed(2));
            ball.style.setProperty("--spin", Math.max(-5, Math.min(5, 8 * (c - .3) + 5 * (s - .35))).toFixed(2));
        }
        setProgress();
        if (m.playing) raf = requestAnimationFrame(paint);
    };
    const state = () => {
        if (!btn) return;
        const m = M(),
            on = !!(m && m.playing),
            ball = btn.querySelector(".rgm-ball");
        if (on) started = true;
        ball.classList.toggle("is-live", on);
        btn.classList.toggle("rgm-paused", !on && started);
        if (!on) {
            ["--beat", "--sway", "--spin"].forEach(p => ball.style.removeProperty(p));
            bars.forEach(b => {
                b.style.transform = "";
            });
        }
        foot.classList.toggle("rgm-on", started);
        texts();
        setProgress();
        if (on && !raf) raf = requestAnimationFrame(paint);
    };
    const build = () => {
        const row = document.querySelector(".rg-act-row");
        if (!row) return false;
        if (row.querySelector(".rgm")) return true;
        foot = row.parentNode;
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rg-b rgm";
        btn.innerHTML = '<span class="rgm-sc" aria-hidden="true"><span class="music-mini rgm-ball"><span class="mm-phones"><i class="mm-band"></i><i class="mm-cup mm-l"></i><i class="mm-cup mm-r"></i><i class="mm-led mm-led-l"></i><i class="mm-led mm-led-r"></i></span><span class="mm-eq"><i></i><i></i><i></i><i></i></span></span></span>';
        bars = [...btn.querySelectorAll(".mm-eq i")];
        cap = document.createElement("div");
        cap.className = "rgm-cap";
        cap.setAttribute("aria-hidden", "true");
        cap.innerHTML = '<b class="rgm-n">T1</b><span class="rgm-bar"><i></i></span><span class="rgm-r">−:−−</span>';
        row.appendChild(btn);
        foot.appendChild(cap);
        btn.addEventListener("click", e => {
            e.stopPropagation();
            const m = M(),
                t = T();
            if (!m || typeof m.play !== "function") return;
            if (m.playing)(m.stop || m.pause)();
            else m.play(t ? t.tracks[t.cur()].src : undefined);
        });
        texts();
        state();
        return true;
    };
    document.addEventListener("tm-music", state);
    document.addEventListener("tm-track", () => {
        texts();
        setProgress();
    });
    document.addEventListener("tm-lang", texts);
    new MutationObserver(texts).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang", "dir"]
    });
    let n = 0;
    const poll = setInterval(() => {
        if (build() || ++n > 120) clearInterval(poll);
    }, 250);
})();