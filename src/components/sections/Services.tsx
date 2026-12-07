"use client";

import { useCallback, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import ServiceModal from "@/components/ServiceModal";
import SectionBar from "@/components/SectionBar";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useGSAP(
    () => {
      gsap.from(".sv-row", {
        y: 60, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="services" className="bg-[#0f0f0f] text-[#f5f2f3] pb-(--section-y)" aria-label="Services">
      <SectionBar label="WHAT I DO" dark />
      <ul className="m-0 p-0 list-none px-(--gutter) mt-[10vh]">
        {services.map((s, i) => {
          const isActive = active === i;
          return (
            <li key={s.title} className="sv-row border-t border-white/15 last:border-b">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => {
                  setActive(i);
                  setOpen(i);
                }}
                aria-haspopup="dialog"
                className="w-full grid grid-cols-[80px_1fr] md:grid-cols-[160px_1fr] items-baseline text-left py-6 md:py-8 cursor-pointer bg-transparent text-inherit border-0"
              >
                <span className="text-[13px] tracking-[0.08em] text-white/60">[ {String(i + 1).padStart(2, "0")} ]</span>
                <span className="flex items-baseline justify-between gap-6">
                  <span className={`text-[clamp(24px,2.4vw,38px)] font-medium leading-none transition-colors duration-500 ${isActive ? "text-gold" : ""}`}>{s.title}</span>
                  <span className={`text-[12px] tracking-[0.12em] transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`} aria-hidden="true">OPEN +</span>
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="grid md:grid-cols-[160px_1fr_auto] gap-6 pb-10">
                    <span className="hidden md:block" />
                    <div className="flex flex-col gap-5 items-start">
                      <p className="m-0 max-w-[560px] text-[15px] leading-[1.6] text-white/75">{s.short}</p>
                      <button type="button" onClick={() => setOpen(i)} className="text-[12px] tracking-[0.12em] text-gold border-0 border-b border-gold/50 bg-transparent p-0 pb-0.5 cursor-pointer" tabIndex={isActive ? 0 : -1}>
                        SEE EVERYTHING — PROJECTS, LINKS &amp; PREVIEWS ↗
                      </button>
                    </div>
                    <button type="button" onClick={() => setOpen(i)} className="p-0 border-0 bg-transparent cursor-pointer overflow-hidden" tabIndex={-1} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.img} alt="" className="block w-full md:w-[320px] aspect-[16/10] object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <ServiceModal service={open === null ? null : services[open]} index={open ?? 0} onClose={close} />
    </section>
  );
}
