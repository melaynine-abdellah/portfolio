"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LogoLoop from "@/components/rb/LogoLoop";
import { ticker } from "@/data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHONE_Q = "(max-width: 767.98px), (pointer: coarse)";
const PHONE = () => window.matchMedia(PHONE_Q).matches;

export default function Showreel() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Skips the rest of the film: straight to the section after the showreel.
  const skip = () => {
    const next = root.current?.nextElementSibling as HTMLElement | null;
    if (!next) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(next, { duration: 1.4 });
    else next.scrollIntoView({ behavior: "smooth" });
  };

  // 1440p on large or high-density screens, 1080p otherwise. These cuts carry a keyframe every
  // 5 frames so the scroll can seek through them smoothly in both directions.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const px = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    // Phones play a light 720p cut (5.7 MB) instead of seeking through the scrub cut with the scroll.
    v.preload = PHONE() ? "metadata" : "auto";
    v.src = PHONE() ? "/video/showreel-720.mp4" : px > 2000 ? "/video/showreel-scrub-1440.mp4" : "/video/showreel-scrub-1080.mp4";
    v.load();
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      // Phones: no pin and no scrub. The film simply plays, muted and looping, while it is on screen.
      mm.add(PHONE_Q, () => {
        const v = video.current!;
        v.loop = true;
        gsap.set(q(".sr-clip"), { clipPath: "inset(0%)" });
        ScrollTrigger.create({
          trigger: q(".sr-pin")[0],
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? v.play().catch(() => {}) : v.pause()),
        });
        gsap.from(q(".sr-l, .sr-r"), {
          y: 30, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: q(".sr-pin")[0], start: "top 60%" },
        });
      });
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const v = video.current!;
        // The film only moves with the scroll: the whole pinned stretch maps onto its running time.
        const film = { t: 0 };
        const seek = () => {
          const d = v.duration || 65;
          const t = Math.min(film.t, 1) * (d - 0.05);
          if (Math.abs(v.currentTime - t) > 0.02) v.currentTime = t;
        };
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q(".sr-pin")[0], start: "top top", end: "+=500%", scrub: 0.6, pin: true },
        });
        tl.to(film, { t: 1, duration: 6, ease: "none", onUpdate: seek }, 0);

        tl.fromTo(q(".sr-clip"), { clipPath: "inset(30% 32% 30% 32% round 4px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 }, 0)
          .fromTo(q(".sr-video"), { scale: 1.25 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
          .fromTo(q(".sr-l"), { xPercent: -40, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, ease: "power3.out", duration: 0.4 }, 0.75)
          .fromTo(q(".sr-r"), { xPercent: 40, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, ease: "power3.out", duration: 0.4 }, 0.8)
          .fromTo(q(".sr-b"), { autoAlpha: 0 }, { autoAlpha: 1, ease: "power2.out", duration: 0.3 }, 0.85)
          // The outline lines under the frame drift apart, then the opening film covers them.
          .fromTo(q(".sr-s1"), { xPercent: 8 }, { xPercent: -8, ease: "none", duration: 1 }, 0)
          .fromTo(q(".sr-s2"), { xPercent: -8 }, { xPercent: 8, ease: "none", duration: 1 }, 0);
      });
      // Without motion, the film simply plays on a loop.
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: reduce)", () => {
        const v = video.current!;
        v.loop = true;
        v.play().catch(() => {});
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="bg-paper">
      <div className="border-y border-[#cfcecb] py-6">
        <LogoLoop
          logos={ticker.map((t) => ({ node: <span className="text-[13px] uppercase tracking-[0.08em] text-[#3a3a3a] whitespace-nowrap">{t}</span> }))}
          renderItem={(it) => (
            <span className="flex items-center gap-10">
              {"node" in it ? it.node : null}
              <span className="text-gold" aria-hidden="true">✦</span>
            </span>
          )}
          speed={50}
          gap={40}
          logoHeight={20}
          fadeOut
          fadeOutColor="#efeeeb"
          intro={false}
          draggable={false}
          ariaLabel="Figures"
        />
      </div>

      <section id="films" className="sr-pin relative h-screen overflow-hidden" aria-label="Showreel">
        {/* Two outline lines on the paper beneath the frame, covered as the film opens */}
        <div className="absolute inset-x-0 top-[73%] flex flex-col items-center font-display text-[clamp(34px,5vw,96px)] leading-[1.02] pointer-events-none select-none" aria-hidden="true">
          <span className="sr-s1 sr-stroke">ONE PAIR OF HANDS,</span>
          <span className="sr-s2 sr-stroke">FIRST IDEA TO FINAL EXPORT.</span>
        </div>
        <div className="sr-clip absolute inset-0 bg-ink" style={{ clipPath: "inset(0)" }}>
          <video ref={video} className="sr-video absolute inset-0 w-full h-full object-cover max-md:object-contain" preload="none" muted playsInline aria-label="Showreel: clips from Al Akhbar programs" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" aria-hidden="true" />
          <p className="sr-l absolute left-(--gutter) bottom-[10vh] m-0 font-display text-white text-[clamp(28px,3.4vw,64px)] leading-[0.95] -skew-x-9">
            EVERY FRAME
          </p>
          <p className="sr-r absolute right-(--gutter) bottom-[10vh] m-0 font-display text-white text-[clamp(28px,3.4vw,64px)] leading-[0.95] -skew-x-9 text-right">
            IS A <span className="gold-text">DECISION.</span>
          </p>
          <button
            type="button"
            onClick={skip}
            className="sr-b absolute left-1/2 -translate-x-1/2 bottom-[22vh] md:bottom-[10vh] flex items-center gap-2.5 border border-white/40 bg-black/25 backdrop-blur-sm px-4 py-2.5 text-[11px] tracking-[0.12em] text-white cursor-pointer hover:border-gold hover:text-gold transition-colors"
          >
            SKIP <span aria-hidden="true">↓</span>
          </button>
          <div className="absolute top-[13vh] inset-x-(--gutter) flex justify-between text-[12px] tracking-[0.08em] text-white/80 pointer-events-none">
            <span>(SHOWREEL)</span>
            <span>AL FAKHAMA · AL RAWI · AL AKHBAR</span>
          </div>
        </div>
      </section>
    </div>
  );
}
