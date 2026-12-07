"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "@/data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tilt = [-7, 0, 7];
const lift = [6, -4, 6];

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // Cards start stacked in the middle and fan out, like a hand of cards being dealt.
        gsap.fromTo(
          ".pr-card",
          { xPercent: (i) => (1 - i) * 105, rotate: 0, y: 120 },
          {
            xPercent: 0, y: (i) => lift[i] * 6, rotate: (i) => tilt[i], ease: "power2.out",
            scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 55%", scrub: 0.8 },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="process" className="bg-paper py-(--section-y) px-(--gutter) overflow-hidden" aria-label="Process">
      <ol className="m-0 p-0 list-none flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8">
        {steps.map((s) => (
          <li key={s.n} className="pr-card bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-8 w-full max-w-[380px] min-h-[460px] flex flex-col">
            <span className="text-[12px] tracking-[0.08em] text-gold">STEP {s.n}</span>
            <h3 className="m-0 mt-3 text-[40px] font-medium leading-tight">{s.title}</h3>
            <p className="m-0 mt-5 text-[15px] leading-[1.6] text-[#3a3a3a]">{s.text}</p>
            <ul className="m-0 p-0 list-none mt-auto pt-8 flex flex-col gap-1 text-[11px] tracking-[0.08em] text-[#3a3a3a]">
              {s.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
