"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CurvedLoop from "@/components/rb/CurvedLoop";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type Floater = {
  src: string;
  alt: string;
  /** position in % of the section, width in vw */
  x: number;
  y: number;
  w: number;
  rotate: number;
  /** parallax strength: negative moves up faster */
  speed: number;
  ratio?: string;
};

/** Curved marquee with a collage of work around it, drifting at different speeds as you scroll. */
export default function CurveSection({
  text,
  floaters,
  labelLeft,
  labelRight,
  caption,
}: {
  text: string;
  floaters: Floater[];
  labelLeft: string;
  labelRight: string;
  caption: string;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".cv-float").forEach((el) => {
          const speed = Number(el.dataset.speed);
          gsap.fromTo(el, { yPercent: -speed * 60 }, {
            yPercent: speed * 60, ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          });
          gsap.from(el.firstElementChild, {
            scale: 0.6, autoAlpha: 0, duration: 1.2, ease: "expo.out",
            scrollTrigger: { trigger: root.current, start: "top 70%" },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative bg-paper text-[#121212] h-screen min-h-[640px] overflow-hidden" aria-label={caption}>
      <div className="absolute top-[13vh] inset-x-(--gutter) flex justify-between text-[12px] tracking-[0.08em] text-[#3a3a3a]">
        <span>{labelLeft}</span>
        <span>{labelRight}</span>
      </div>

      {floaters.map((f) => (
        <div
          key={f.src}
          className="cv-float absolute z-0"
          data-speed={f.speed}
          style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}vw` }}
        >
          <div className="overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.18)]" style={{ transform: `rotate(${f.rotate}deg)`, aspectRatio: f.ratio ?? "16 / 10" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt={f.alt} loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none" aria-hidden="true">
        <CurvedLoop marqueeText={text} speed={1.2} curveAmount={220} fontSize={92} className="font-display" color="#121212" interactive={false} />
      </div>

      <p className="absolute bottom-[6vh] left-1/2 -translate-x-1/2 m-0 text-[12px] tracking-[0.08em] text-[#3a3a3a] flex items-center gap-3">
        {caption} <span className="inline-block animate-bounce" aria-hidden="true">↓</span>
      </p>
    </section>
  );
}
