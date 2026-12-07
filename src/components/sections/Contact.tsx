"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnet from "@/components/rb/Magnet";
import SectionBar from "@/components/SectionBar";
import { links } from "@/data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useGSAP(
    () => {
      gsap.from(".ct-up", {
        yPercent: 110, duration: 1.2, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
      gsap.from(".ct-photo", {
        scale: 0, rotate: -20, duration: 1.2, ease: "back.out(1.6)",
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
    },
    { scope: root }
  );

  // No backend yet: the form opens the visitor's mail app with the message ready.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New project — ${name}`);
    const body = encodeURIComponent(`Hi Cheikh,\n\nMy name is ${name} (${email}).\n\n`);
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full h-14 bg-white/[0.06] border-0 px-4 text-[15px] text-white placeholder:text-white/40 outline-none focus:bg-white/[0.1] transition-colors";

  return (
    <section ref={root} id="contact" className="bg-[#0f0f0f] text-[#f5f2f3] min-h-screen flex flex-col overflow-x-clip" aria-label="Contact">
      <SectionBar label="LET'S TALK" dark />

      <h2 className="m-0 px-(--gutter) mt-[14vh] font-display text-[clamp(44px,6.2vw,118px)] leading-[0.92] -skew-x-9">
        <span className="line-mask">
          {/* On phones "READY FOR" takes its own line and the photo leads the second one. */}
          <span className="ct-up flex flex-wrap items-center gap-x-[max(2vw,12px)]">
            <span className="whitespace-nowrap">READY FOR</span>
            <span className="flex items-center gap-[max(2vw,12px)] whitespace-nowrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ct-photo inline-block w-[1.4em] h-[0.9em] object-cover rounded-md skew-x-9" src="/img/profile.jpg" alt="" />
              YOUR
            </span>
          </span>
        </span>
        <span className="line-mask">
          <span className="ct-up block">
            NEXT <span className="gold-text">BIG STORY?</span>
          </span>
        </span>
      </h2>

      <form onSubmit={onSubmit} className="mx-(--gutter) mt-[8vh] grid md:grid-cols-[1fr_1fr_1fr] gap-2">
        <label className="sr-only" htmlFor="ct-name">Name</label>
        <input id="ct-name" className={field} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        <label className="sr-only" htmlFor="ct-email">Email</label>
        <input id="ct-email" className={field} placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <button type="submit" className="h-14 bg-white text-ink text-[14px] tracking-[0.08em] flex items-center justify-between px-4 cursor-pointer hover:bg-gold transition-colors border-0">
          Submit <span aria-hidden="true">↵</span>
        </button>
      </form>

      <footer className="mt-auto px-(--gutter) pt-[12vh] pb-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-[12px] tracking-[0.08em] text-white/60">
        <div className="flex flex-col gap-2">
          <span className="text-white/35">Follow</span>
          <a href={links.facebook} target="_blank" rel="noreferrer" className="hover:text-gold">FACEBOOK</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="hover:text-gold">LINKEDIN</a>
          <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-gold">GITHUB</a>
        </div>
        <div className="flex flex-col gap-2 max-md:col-span-2 max-md:row-start-1">
          <span className="text-white/35">Write</span>
          <Magnet padding={40} magnetStrength={5}>
            <a href={`mailto:${links.email}`} className="hover:text-gold">{links.email.toUpperCase()}</a>
          </Magnet>
        </div>
        <div className="flex flex-col gap-2 md:items-end md:col-start-4">
          <span>© CHEIKH MALAYNINE, 2026</span>
          <span>ALL RIGHTS RESERVED</span>
        </div>
      </footer>
    </section>
  );
}
