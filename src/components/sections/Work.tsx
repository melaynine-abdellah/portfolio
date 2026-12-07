"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThreeImage from "@/components/ThreeImage";
import { cases } from "@/data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".wk-card");
        cards.forEach((card, i) => {
          const inner = card.querySelector(".wk-inner");
          if (i < cards.length - 1) {
            gsap.fromTo(inner, { scale: 1, yPercent: 0 }, {
              scale: 0.9, yPercent: -4, ease: "none",
              scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true },
            });
          }
          gsap.from(card.querySelectorAll(".wk-up"), {
            yPercent: 100, duration: 1.1, stagger: 0.06, ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 60%" },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="work" aria-label="Selected work">
      {cases.map((c, i) => (
        <article key={c.title} className="wk-card sticky top-0 h-screen overflow-hidden">
          <div className="wk-inner h-full flex flex-col px-(--gutter) pt-[16vh] pb-[10vh] origin-top" style={{ background: c.bg, color: c.fg }}>
            <header className="flex items-start justify-between gap-6">
              <h3 className="m-0 overflow-hidden font-display text-[clamp(40px,5.2vw,96px)] leading-[0.9] -skew-x-9">
                <span className="wk-up block">{c.title}</span>
              </h3>
              <span className="overflow-hidden text-[clamp(18px,1.8vw,30px)] font-medium">
                <span className="wk-up block">({String(i + 1).padStart(2, "0")})</span>
              </span>
            </header>

            <div className="mt-auto grid md:grid-cols-[minmax(0,420px)_1fr] gap-8 items-end">
              <div className="flex flex-col gap-5">
                <p className="m-0 text-[12px] tracking-[0.08em] uppercase opacity-70">{c.kind}</p>
                <p className="m-0 text-[15px] leading-[1.6] max-w-[420px]">{c.text}</p>
                <p className="m-0 text-[13px] italic font-light opacity-80">{c.role}</p>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/l relative inline-flex w-fit overflow-hidden text-[13px] tracking-[0.12em] font-medium border-b pb-1"
                  style={{ borderColor: "currentColor" }}
                >
                  <span className="block transition-transform duration-500 group-hover/l:-translate-y-full">{c.linkLabel} ↗</span>
                  <span className="absolute left-0 top-full block transition-transform duration-500 group-hover/l:-translate-y-full" aria-hidden="true">{c.linkLabel} ↗</span>
                </a>
              </div>
              <ThreeImage src={c.img} alt={`${c.title} — ${c.kind}`} className="w-full md:w-[46vw] md:justify-self-end aspect-video max-h-[50vh]" />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
