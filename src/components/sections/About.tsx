"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LogoLoop, { type LogoItem } from "@/components/rb/LogoLoop";
import Stage from "@/components/Stage";
import { clientsRow1, clientsRow2, type Client } from "@/data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const READ = "rgb(18, 18, 18)";
const UNREAD = "rgb(198, 197, 194)";

// The paragraph exactly as written on the About artboard (including the line break before "software").
const PART_A = "Hi, I'm Cheikh Malaynine — a director, motion designer and fullstack developer from Nouakchott. For two years I've dir";
const PART_B = "ected, edited, animated, graded and mixed the programs of Al Akhbar, watched more than 12 million times. I build brands people remember, and the";
const PART_C = "software and servers behind them — when the work needs a story, a system or both, it gets made here.";

function words(text: string, keyPrefix: string) {
  return text.split(/(\s+)/).map((w, i) =>
    /^\s+$/.test(w) ? w : (
      <span key={`${keyPrefix}${i}`} className="ab-w" style={{ color: UNREAD }}>{w}</span>
    )
  );
}

function ClientMark({ c }: { c: Client }) {
  return (
    <div className="flex items-center shrink-0" style={{ height: 52, gap: 10, color: "#7f7e7b" }}>
      {c.src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.src} alt={c.alt ?? ""} style={{ height: c.h ?? 38, width: "auto", filter: c.filter ?? "none" }} draggable={false} />
      )}
      {c.name && <span style={{ fontWeight: 500, fontSize: 19, whiteSpace: "nowrap" }}>{c.name}</span>}
      {c.word && <span className="font-display" style={{ fontSize: 28, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{c.word}</span>}
    </div>
  );
}

const toItems = (cs: Client[]): LogoItem[] => cs.map((c) => ({ node: <ClientMark c={c} />, ariaLabel: c.alt || c.name || c.word }));

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const ws = q(".ab-w");
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // The first part reads as already "read" when the section enters, like the artboard,
        // then the rest fills word by word with the scroll.
        const split = PART_A.split(/\s+/).length;
        gsap.set(ws.slice(0, split), { color: READ });
        gsap.to(ws.slice(split), {
          color: READ,
          stagger: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 35%", end: "bottom 85%", scrub: 0.6 },
        });

        gsap.from(q(".ab-photo"), {
          rotate: 6, scale: 0.6, autoAlpha: 0, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
        gsap.from(q(".ab-rule"), {
          scaleX: 0, transformOrigin: "0 50%", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: q(".ab-rule")[0], start: "top 90%" },
        });
        gsap.from(q(".ab-bottom"), {
          y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: q(".ab-rule")[0], start: "top 90%" },
        });
      });
      mm.add("(min-width: 768px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(ws, { color: (i) => (i < PART_A.split(/\s+/).length ? READ : UNREAD) });
      });
    },
    { scope: root }
  );

  return (
    <div id="about" className="relative z-10">
    <Stage ref={root} className="max-md:hidden" label="About" innerStyle={{ background: "#efeeeb", fontFamily: "'Neo Sans', system-ui, sans-serif", color: "#121212" }}>
      <p className="absolute m-0" style={{ left: 345, top: 250, width: 1050, fontWeight: 500, fontSize: 40, lineHeight: "46px", letterSpacing: "-0.01em" }}>
        {words(PART_A, "a")}
        {words(PART_B, "b")}
        <br />
        &nbsp;{words(PART_C, "c")}
      </p>

      <div
        className="ab-photo absolute overflow-hidden"
        style={{ left: 1330, top: 327, width: 230, height: 230, transform: "translate(7px, 0px) rotate(-8deg)", boxShadow: "0px 18px 40px 0px #c9a06a", background: "#ddd" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/desk.jpg" alt="Cheikh Malaynine at his desk, lit by his screen" className="absolute max-w-none" style={{ width: 306, height: 287, objectFit: "cover", objectPosition: "52% 30%", left: -48, top: -20 }} />
      </div>

      <div className="ab-rule absolute" aria-hidden="true" style={{ left: 345, top: 635, width: 1230, height: 1, background: "#cfcecb" }} />

      <div className="ab-bottom absolute overflow-hidden" style={{ left: 345, top: 651, width: 370, height: 171, background: "#000" }}>
        <video
          src="/video/fakhama-reel.mp4"
          autoPlay muted loop playsInline
          aria-label="Clips from the Al-Fakhama program for Al Akhbar"
          className="block w-full h-full object-cover"
        />
      </div>

      <p className="ab-bottom absolute m-0" style={{ left: 736, top: 676, fontWeight: 500, fontSize: 12, letterSpacing: "0.08em", color: "#3a3a3a" }}>
        (CLIENTS &amp; COLLABORATIONS)
      </p>

      <div
        className="ab-bottom absolute overflow-hidden flex flex-col"
        style={{
          left: 736, top: 704, width: 840, height: 140, gap: 14,
          WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%)",
          maskImage: "linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%)",
        }}
      >
        <LogoLoop logos={toItems(clientsRow1)} renderItem={(it) => ("node" in it ? it.node : null)} speed={38} direction="left" gap={64} logoHeight={52} fadeOut={false} pauseOnHover intro={false} draggable={false} ariaLabel="Clients" />
        <LogoLoop logos={toItems(clientsRow2)} renderItem={(it) => ("node" in it ? it.node : null)} speed={34} direction="right" gap={64} logoHeight={52} fadeOut={false} pauseOnHover intro={false} draggable={false} ariaLabel="Collaborations" />
      </div>
    </Stage>
    <MobileAbout />
    </div>
  );
}

/** The phone About: the same paragraph, photo, reel and client loops, stacked at reading sizes. */
function MobileAbout() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const ws = q(".abm-w");
      const split = PART_A.split(/\s+/).length;
      const mm = gsap.matchMedia();

      mm.add("(max-width: 767.98px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(ws.slice(0, split), { color: READ });
        gsap.to(ws.slice(split), {
          color: READ, stagger: 1, ease: "none",
          scrollTrigger: { trigger: q(".abm-text")[0], start: "top 75%", end: "bottom 45%", scrub: 0.6 },
        });
        gsap.from(q(".abm-photo"), {
          rotate: 6, scale: 0.6, autoAlpha: 0, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
        gsap.from(q(".abm-rule"), {
          scaleX: 0, transformOrigin: "0 50%", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: q(".abm-rule")[0], start: "top 90%" },
        });
        gsap.from(q(".abm-bottom"), {
          y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: q(".abm-rule")[0], start: "top 90%" },
        });
      });
      mm.add("(max-width: 767.98px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(ws, { color: READ });
      });
    },
    { scope: root }
  );

  const mwords = (text: string, k: string) =>
    text.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? w : <span key={`${k}${i}`} className="abm-w" style={{ color: UNREAD }}>{w}</span>));

  return (
    <section ref={root} className="md:hidden bg-paper text-[#121212] px-6 pt-24 pb-20 rounded-t-[28px] shadow-[0_-24px_60px_rgba(0,0,0,0.35)]" aria-label="About">
      <div
        className="abm-photo float-right ml-4 mb-2 mt-1 relative overflow-hidden w-[34vw] max-w-[150px] aspect-square"
        style={{ transform: "rotate(-8deg)", boxShadow: "0px 14px 32px 0px #c9a06a", background: "#ddd" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/desk.jpg" alt="Cheikh Malaynine at his desk, lit by his screen" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "52% 30%" }} />
      </div>

      <p className="abm-text m-0 font-medium text-[23px] leading-[1.32] tracking-[-0.01em]">
        {mwords(PART_A, "a")}
        {mwords(PART_B, "b")} {mwords(PART_C, "c")}
      </p>

      <div className="abm-rule clear-both mt-12 h-px bg-[#cfcecb]" aria-hidden="true" />

      <div className="abm-bottom mt-6 overflow-hidden bg-black aspect-[370/171]">
        <video
          src="/video/fakhama-reel.mp4"
          autoPlay muted loop playsInline
          aria-label="Clips from the Al-Fakhama program for Al Akhbar"
          className="block w-full h-full object-cover"
        />
      </div>

      <p className="abm-bottom m-0 mt-8 font-medium text-[12px] tracking-[0.08em] text-[#3a3a3a]">(CLIENTS &amp; COLLABORATIONS)</p>

      <div
        className="abm-bottom -mx-6 mt-4 flex flex-col gap-3 overflow-hidden"
        style={{
          WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
          maskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <LogoLoop logos={toItems(clientsRow1)} renderItem={(it) => ("node" in it ? it.node : null)} speed={30} direction="left" gap={44} logoHeight={44} fadeOut={false} intro={false} draggable={false} ariaLabel="Clients" />
        <LogoLoop logos={toItems(clientsRow2)} renderItem={(it) => ("node" in it ? it.node : null)} speed={26} direction="right" gap={44} logoHeight={44} fadeOut={false} intro={false} draggable={false} ariaLabel="Collaborations" />
      </div>
    </section>
  );
}
