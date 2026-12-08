"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { Device } from "@/components/Devices";
import type { Project } from "@/data/projects";

/** Slide-up window with everything about one coding project, in the same style as the services window. */
export default function ProjectModal({ project, index, total, onClose }: { project: Project | null; index: number; total: number; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState<Project | null>(null);

  // Keep the last project mounted while the close animation plays.
  if (project && project !== mounted) setMounted(project);
  const shown = project ?? mounted;

  useEffect(() => {
    if (!project || !root.current) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline();
    tl.fromTo(q(".pm-backdrop"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.out" })
      .fromTo(q(".pm-panel"), { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "expo.out" }, 0)
      .fromTo(q(".pm-in"), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.35);
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      tl.kill();
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  useEffect(() => {
    if (project || !mounted || !root.current) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({
      onComplete: () => {
        setMounted(null);
        document.documentElement.style.overflow = "";
        window.__lenis?.start();
      },
    });
    tl.to(q(".pm-panel"), { yPercent: 100, duration: 0.6, ease: "expo.in" }).to(q(".pm-backdrop"), { autoAlpha: 0, duration: 0.3 }, "-=0.2");
    return () => {
      tl.kill();
    };
  }, [project, mounted]);

  if (!shown || typeof document === "undefined") return null;
  const p = shown;

  return createPortal(
    <div ref={root} className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="pm-title">
      <div className="pm-backdrop absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="pm-panel absolute inset-x-0 bottom-0 top-[4vh] bg-[#0f0f0f] text-[#f5f2f3] rounded-t-2xl overflow-y-auto overscroll-contain" data-lenis-prevent>
        <header className="sticky top-0 z-10 flex items-center justify-between gap-6 px-(--gutter) py-5 bg-[#0f0f0f]/90 backdrop-blur border-b border-white/10">
          <div className="flex items-baseline gap-6">
            <span className="text-[13px] tracking-[0.08em] text-white/50">
              [ {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")} ]
            </span>
            <h2 id="pm-title" className="m-0 font-display text-[clamp(24px,2.6vw,44px)] leading-none -skew-x-9 text-gold">{p.name.toUpperCase()}</h2>
          </div>
          <button ref={closeBtn} type="button" onClick={onClose} className="text-[13px] tracking-[0.12em] border border-white/30 px-4 py-2 cursor-pointer bg-transparent text-white hover:bg-white hover:text-ink transition-colors">
            CLOSE ✕
          </button>
        </header>

        <div className="px-(--gutter) py-[7vh] grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-12 items-center">
          <div className="pm-in">
            <Device project={p} active={!!project} />
          </div>
          <div className="pm-in flex flex-col gap-7">
            <div className="flex items-baseline justify-between text-[12px] tracking-[0.08em] text-white/50">
              <span className="uppercase text-gold">{p.kind}</span>
              <span>{p.year}</span>
            </div>
            <p className="m-0 text-[17px] leading-[1.65] text-white/85">{p.description}</p>
            <div>
              <p className="m-0 mb-3 text-[11px] tracking-[0.1em] text-white/45">STACK</p>
              <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t} className="text-[12px] px-3 py-1.5 border border-white/15 text-white/80">{t}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-[12px] tracking-[0.12em]">
              {p.demo && (
                <a href={p.demo.href} target="_blank" rel="noopener" className="bg-gold text-ink px-5 py-3 hover:bg-white transition-colors">
                  {p.demo.label} ↗
                </a>
              )}
              {p.url && (
                <a href={p.url} target="_blank" rel="noreferrer" className="bg-white text-ink px-5 py-3 hover:bg-gold transition-colors">
                  VISIT ↗
                </a>
              )}
              {p.visibility === "public" && p.repo ? (
                <a href={p.repo} target="_blank" rel="noreferrer" className="border-b border-gold/60 pb-0.5 text-gold">
                  SOURCE ON GITHUB ↗
                </a>
              ) : (
                <span className="flex items-center gap-2 text-white/45">
                  <span aria-hidden="true">●</span> PRIVATE — CODE NOT SHOWN
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
