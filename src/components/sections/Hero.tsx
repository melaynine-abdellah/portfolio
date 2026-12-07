"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnet from "@/components/rb/Magnet";
import Stage from "@/components/Stage";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HERO_BG =
  "radial-gradient(ellipse 900px 800px at 1250px 430px, #1e2a30 0%, #141e23 45%, #0b1114 100%)";
const INTRO_BG =
  "radial-gradient(ellipse 950px 850px at 960px 420px, #1e2a30 0%, #141e23 45%, #0b1114 100%)";

const introLines: [string, number, number, number][] = [
  // text, font-size, margin-left, margin-top
  ["THE BE CREATIVE", 76, 180, 0],
  ["YOU NEED TO BE DIFFRENT", 76, 155, 10],
  ["THE BE CREATIVE", 112, 110, 6],
  ["YOU NEED TO BE DIFFRENT", 76, 80, 10],
  ["THE BE CREATIVE", 112, 30, 6],
  ["YOU NEED TO BE DIFFRENT", 76, 10, 10],
  ["THE BE CREATIVE", 112, -20, 6],
  ["YOU NEED TO BE DIFFRENT", 76, -40, 10],
];

const rightLines: [string, number, number, number][] = [
  ["THE BE CREATIVE", 92, 160, 0],
  ["YOU NEED TO BE DIFFRENT", 76, 140, 8],
  ["THE BE CREATIVE", 112, 100, 4],
  ["YOU NEED TO BE DIFFRENT", 76, 70, 8],
  ["THE BE CREATIVE", 112, 40, 4],
  ["YOU NEED TO BE DIFFRENT", 76, 20, 8],
  ["THE BE CREATIVE", 112, 10, 4],
  ["YOU NEED TO BE DIFFRENT", 76, 10, 8],
];

const stats = [
  { left: 193, w: 160, num: "+12M", to: 12, suffix: "M", numLeft: 0, label: "views", labelLeft: 61, labelW: 69 },
  { left: 405, w: 110, num: "+10", to: 10, suffix: "", numLeft: 0, label: "brands", labelLeft: 31, labelW: 69 },
  { left: 556, w: 160, num: "+8", to: 8, suffix: "", numLeft: 11, label: "expierience", labelLeft: 24, labelW: 114, years: true },
];

const btn =
  "inline-flex items-center gap-3 h-[52px] px-7 no-underline font-sans font-normal italic text-[15px] tracking-[0.14em]";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The artboard and its intro play from 768px up; phones get their own hero (MobileHero).
      mm.add("(min-width: 768px)", () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const html = document.documentElement;

      const finish = () => {
        html.removeAttribute("data-loading");
        window.__lenis?.start();
        ScrollTrigger.refresh();
      };

      // Parallax while leaving the hero
      const parallax = () => {
        gsap.to(q(".h-me"), { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(q(".h-copy"), { y: -120, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      };

      if (reduce) {
        gsap.set(q(".h-intro-bg, .h-intro-text"), { autoAlpha: 0 });
        finish();
        return;
      }

      history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      html.setAttribute("data-loading", "1");
      window.__lenis?.stop();

      // Intro state: the figure in the centre, as on the Intro artboard (left 405, top 140, width 1110)
      const k = 1110 / 968;
      gsap.set(q(".h-me"), { x: 405 - 846, y: 140 - 112, scale: k, transformOrigin: "0 0" });
      gsap.set(q(".h-out"), { autoAlpha: 0 });
      gsap.set(q(".h-word"), { yPercent: 110 });
      gsap.set(q(".h-fade"), { autoAlpha: 0, y: 24 });
      gsap.set(q(".h-rule"), { scaleX: 0, transformOrigin: "0 50%" });
      gsap.set(q(".h-stat"), { autoAlpha: 0, y: 30 });
      gsap.set(q(".h-intro-line"), { autoAlpha: 0, x: 80 });
      gsap.set(q(".h-me-in"), { yPercent: 18, autoAlpha: 0 });

      const tl = gsap.timeline({ delay: 0.15, onComplete: finish });
      tl.to(q(".h-intro-line"), { autoAlpha: 1, x: 0, duration: 1.1, stagger: 0.07, ease: "power3.out" })
        .to(q(".h-me-in"), { yPercent: 0, autoAlpha: 1, duration: 1.3, ease: "power3.out" }, 0.2)
        .addLabel("move", "+=0.35")
        .to(q(".h-intro-text"), { autoAlpha: 0, y: -60, duration: 0.9, ease: "power2.in" }, "move")
        .to(q(".h-intro-bg"), { autoAlpha: 0, duration: 1.4, ease: "power2.inOut" }, "move")
        .to(q(".h-me"), { x: 0, y: 0, scale: 1, duration: 1.5, ease: "expo.inOut" }, "move")
        .to(q(".h-out"), { autoAlpha: 1, duration: 1.4, ease: "power2.out" }, "move+=0.6")
        .to(q(".h-word"), { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "expo.out" }, "move+=0.9")
        .to(q(".h-fade"), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, "move+=1.2")
        .to(q(".h-rule"), { scaleX: 1, duration: 1, ease: "expo.inOut" }, "move+=1.3")
        .to(q(".h-stat"), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" }, "move+=1.45");

      // Count-up on the stats
      q(".h-num").forEach((el) => {
        const to = Number(el.dataset.to);
        const suffix = el.dataset.suffix ?? "";
        const o = { v: 0 };
        tl.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = `+${Math.round(o.v)}${suffix}`) }, "move+=1.45");
      });

      tl.call(parallax);
      return () => {
        html.removeAttribute("data-loading");
        window.__lenis?.start();
      };
      });
    },
    { scope: root }
  );

  return (
    <div id="top">
    <Stage ref={root} className="max-md:hidden" label="Introduction" innerStyle={{ background: HERO_BG, color: "#fff", fontFamily: "'Neo Sans', system-ui, sans-serif" }}>
      <div className="grid-bg absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Intro artboard background + outlined stack */}
      <div className="h-intro-bg absolute inset-0" style={{ background: INTRO_BG }} aria-hidden="true" />
      <div className="h-intro-text grid-bg absolute inset-0 opacity-40" aria-hidden="true">
        <div
          className="absolute font-display leading-none"
          style={{
            left: 562, top: -85, width: 1358, height: 1036,
            WebkitMaskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.55) 35%, transparent 68%)",
            maskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.55) 35%, transparent 68%)",
          }}
        >
          {introLines.map(([t, fs, ml, mt], i) => (
            <span key={i} className="h-intro-line ol ol-intro" style={{ fontSize: fs, marginLeft: ml, marginTop: mt }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Hero outlined text */}
      <div className="h-out absolute font-display leading-none" style={{ left: -30, top: -22, opacity: 0.35 }} aria-hidden="true">
        <span className="ol" style={{ fontSize: 66 }}>YOU NEED TO BE DIFFRENT</span>
        <span className="ol" style={{ fontSize: 124, marginTop: 6, opacity: 0.7 }}>THE BE CREATIVE</span>
        <span className="ol" style={{ fontSize: 66, marginLeft: 150, opacity: 0.45 }}>YOU NEED TO BE DIFFRENT</span>
      </div>
      <div
        className="h-out absolute font-display leading-none"
        style={{
          left: 1400, top: -48,
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.7) 45%, transparent 80%)",
          maskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.7) 45%, transparent 80%)",
        }}
        aria-hidden="true"
      >
        {rightLines.map(([t, fs, ml, mt], i) => (
          <span key={i} className="ol" style={{ fontSize: fs, marginLeft: ml, marginTop: mt }}>{t}</span>
        ))}
      </div>

      <div className="h-out" aria-hidden="true">
        <div className="absolute" style={{ left: 0, top: 56, width: 470, height: 1, background: "rgba(255,255,255,0.22)" }} />
        <div className="absolute" style={{ left: 0, top: 110, width: 450, height: 1, background: "rgba(255,255,255,0.12)" }} />
        <div className="absolute" style={{ left: 1757, top: 915, width: 163, height: 1, background: "rgba(255,255,255,0.3)" }} />
        <div className="absolute" style={{ left: 1757, top: 970, width: 163, height: 1, background: "rgba(255,255,255,0.3)" }} />
      </div>

      {/* The figure: starts centred (intro), settles on the right (hero) */}
      <div className="h-me absolute" style={{ left: 846, top: 112, width: 968 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="h-me-in block w-full h-auto" src="/img/me.png" alt="Cheikh Malaynine, seen from behind" fetchPriority="high" />
      </div>

      <div className="h-copy">
        <p className="h-fade absolute m-0 font-light italic" style={{ left: 205, top: 66, fontSize: 25, color: "rgba(255,255,255,0.9)" }}>Mel Design</p>

        <h1 className="absolute m-0 font-display font-extrabold" style={{ left: 188, top: 278, fontSize: 122, lineHeight: "106px", transform: "skewX(-9deg)", transformOrigin: "left bottom" }}>
          <span className="line-mask"><span className="h-word block">CHEIKH</span></span>
          <span className="line-mask"><span className="h-word block">MALAYNINE</span></span>
        </h1>

        <p className="h-fade absolute m-0 font-light italic" style={{ left: 206, top: 497, fontSize: 27, color: "#c9a06a" }}>
          Director <span style={{ fontSize: 16, verticalAlign: "middle", margin: "0 8px" }}>·</span> Motion Designer{" "}
          <span style={{ fontSize: 16, verticalAlign: "middle", margin: "0 8px" }}>·</span> Fullstack Developer
        </p>
        <p className="h-fade absolute m-0 font-light italic" style={{ left: 206, top: 535, fontSize: 26, color: "rgba(255,255,255,0.88)" }}>
          Brands, software &amp; the art in between. I take the fun seriously.
        </p>

        <div className="h-rule absolute" style={{ left: 204, top: 638, width: 507, height: 1, background: "rgba(255,255,255,0.75)" }} aria-hidden="true" />

        {stats.map((s) => (
          <div key={s.label} className="h-stat absolute" style={{ left: s.left, top: 698, width: s.w, height: 90 }}>
            <span className="h-num gold-text absolute font-display leading-none" data-to={s.to} data-suffix={s.suffix} style={{ left: s.numLeft, top: 0, fontSize: 80, transform: "skewX(-9deg)" }}>
              {s.num}
            </span>
            {s.years && (
              <span className="absolute italic" style={{ left: 80, top: 44, fontWeight: 400, fontSize: 17, color: "rgb(201,156,95)" }}>&nbsp;Years</span>
            )}
            <p className="absolute m-0 font-light italic text-center" style={{ left: s.labelLeft, top: 64, width: s.labelW, height: 18, fontSize: 20 }}>{s.label}</p>
          </div>
        ))}

        <div className="h-fade absolute flex items-center gap-4" style={{ left: 204, top: 846 }}>
          <Magnet padding={60} magnetStrength={4}>
            <a href="#films" className={`${btn} bg-white text-ink`}>WATCH MY FILMS <span aria-hidden="true">→</span></a>
          </Magnet>
          <Magnet padding={60} magnetStrength={4}>
            <a href="#code" className={`${btn} text-white border border-white/45`}>SEE MY CODE <span aria-hidden="true">→</span></a>
          </Magnet>
        </div>
      </div>
    </Stage>
    <MobileHero />
    </div>
  );
}

const M_BG = "radial-gradient(ellipse 120% 70% at 75% 30%, #1e2a30 0%, #141e23 45%, #0b1114 100%)";
const mBtn =
  "flex-1 inline-flex items-center justify-center gap-2 h-12 px-3 no-underline font-sans font-normal italic text-[12px] tracking-[0.12em] whitespace-nowrap";

/**
 * The phone hero: fills the screen, the figure large on the right edge, the text over it.
 * It stays pinned while About slides up over it.
 */
function MobileHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767.98px)", () => {
        // About and the sections after it slide over the pinned hero.
        ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom top", pin: true, pinSpacing: false });

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.to(q(".mh-inner"), {
          scale: 0.9, autoAlpha: 0.35, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        const tl = gsap.timeline({ delay: 0.15 });
        tl.from(q(".mh-out"), { autoAlpha: 0, x: 40, duration: 1.1, stagger: 0.08, ease: "power3.out" })
          .from(q(".mh-me"), { xPercent: 12, autoAlpha: 0, duration: 1.4, ease: "expo.out" }, 0.1)
          .from(q(".mh-word"), { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "expo.out" }, 0.5)
          .from(q(".mh-fade"), { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.8)
          .from(q(".mh-rule"), { scaleX: 0, transformOrigin: "0 50%", duration: 1, ease: "expo.inOut" }, 0.9)
          .from(q(".mh-stat"), { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.1, ease: "power3.out" }, 1);

        q(".mh-num").forEach((el) => {
          const to = Number(el.dataset.to);
          const suffix = el.dataset.suffix ?? "";
          const o = { v: 0 };
          tl.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = `+${Math.round(o.v)}${suffix}`) }, 1);
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="md:hidden relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-white" aria-label="Introduction">
      <div className="mh-inner absolute inset-0 origin-top" style={{ background: M_BG }}>
        <div className="grid-bg absolute inset-0 opacity-40" aria-hidden="true" />

        {/* Outlined lines behind the figure, as on the artboard */}
        <div className="absolute -left-3 top-[9svh] font-display leading-none opacity-35" aria-hidden="true">
          <span className="mh-out ol" style={{ fontSize: 30 }}>YOU NEED TO BE DIFFRENT</span>
          <span className="mh-out ol" style={{ fontSize: 56, marginTop: 4, opacity: 0.7 }}>THE BE CREATIVE</span>
          <span className="mh-out ol" style={{ fontSize: 30, marginLeft: 60, opacity: 0.45 }}>YOU NEED TO BE DIFFRENT</span>
          <span className="mh-out ol" style={{ fontSize: 56, marginLeft: 20, marginTop: 4, opacity: 0.3 }}>THE BE CREATIVE</span>
        </div>

        {/* The figure, large and cut by the right edge */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="mh-me absolute max-w-none h-auto"
          style={{ width: "min(150vw, 92svh)", right: "max(-46vw, -28svh)", top: "max(6svh, 40px)" }}
          src="/img/me.png"
          alt="Cheikh Malaynine, seen from behind"
          fetchPriority="high"
        />

        {/* Shade so the text reads over the figure */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink via-ink/85 to-transparent" aria-hidden="true" />

        <p className="mh-fade absolute left-6 top-6 m-0 font-light italic text-[18px] text-white/90">Mel Design</p>

        <div className="absolute inset-x-0 bottom-0 px-6 pb-[max(28px,env(safe-area-inset-bottom))]">
          <h1 className="m-0 font-display font-extrabold text-[clamp(52px,15vw,72px)] leading-[0.88] -skew-x-9 origin-bottom-left">
            <span className="line-mask"><span className="mh-word block">CHEIKH</span></span>
            <span className="line-mask"><span className="mh-word block">MALAYNINE</span></span>
          </h1>

          <p className="mh-fade m-0 mt-4 font-light italic text-[15px] text-gold">
            Director <span className="mx-1">·</span> Motion Designer <span className="mx-1">·</span> Fullstack Developer
          </p>
          <p className="mh-fade m-0 mt-1.5 font-light italic text-[15px] leading-[1.4] text-white/85">
            Brands, software &amp; the art in between. I take the fun seriously.
          </p>

          <div className="mh-rule mt-5 h-px bg-white/60" aria-hidden="true" />

          <div className="mt-4 grid grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="mh-stat">
                <span className="flex items-baseline gap-1">
                  <span className="mh-num gold-text font-display text-[40px] leading-none -skew-x-9 inline-block" data-to={s.to} data-suffix={s.suffix}>
                    {s.num}
                  </span>
                  {s.years && <span className="italic text-[13px] text-gold-2">Years</span>}
                </span>
                <p className="m-0 mt-1 font-light italic text-[14px]">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mh-fade mt-6 flex gap-2">
            <a href="#films" className={`${mBtn} bg-white text-ink`}>WATCH MY FILMS <span aria-hidden="true">→</span></a>
            <a href="#code" className={`${mBtn} text-white border border-white/45`}>SEE MY CODE <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
