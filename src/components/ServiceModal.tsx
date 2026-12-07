"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import type { Preview, Service } from "@/data/services";

function PreviewBox({ preview }: { preview: Preview }) {
  const [playing, setPlaying] = useState(false);

  if (preview.type === "video") {
    return <video key={preview.src} src={preview.src} autoPlay muted loop playsInline controls className="w-full h-full object-cover bg-black" aria-label={preview.title} />;
  }
  if (preview.type === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img key={preview.src} src={preview.src} alt={preview.title} className="w-full h-full object-cover" />;
  }
  if (playing) {
    return (
      <iframe
        key={preview.id}
        className="w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${preview.id}?autoplay=1&rel=0&modestbranding=1`}
        title={preview.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className="group relative w-full h-full cursor-pointer border-0 p-0 bg-black" aria-label={`Play ${preview.title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/work/${preview.id}.jpg`} alt="" className="w-full h-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid place-items-center w-20 h-20 rounded-full bg-white text-ink text-2xl transition-transform duration-500 group-hover:scale-110" aria-hidden="true">▶</span>
      </span>
      <span className="absolute left-4 bottom-4 text-[12px] tracking-[0.08em] text-white/85">{preview.title}</span>
    </button>
  );
}

export default function ServiceModal({ service, index, onClose }: { service: Service | null; index: number; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [mounted, setMounted] = useState<Service | null>(null);

  // Keep the last service mounted while the close animation plays.
  if (service && service !== mounted) {
    setMounted(service);
    setPreview(service.preview);
  }

  const shown = service ?? mounted;

  useEffect(() => {
    if (!service || !root.current) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline();
    tl.fromTo(q(".sm-backdrop"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.out" })
      .fromTo(q(".sm-panel"), { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "expo.out" }, 0)
      .fromTo(q(".sm-in"), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: "power3.out" }, 0.35);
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
  }, [service, onClose]);

  // Close animation, then unmount
  useEffect(() => {
    if (service || !mounted || !root.current) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({
      onComplete: () => {
        setMounted(null);
        document.documentElement.style.overflow = "";
        window.__lenis?.start();
      },
    });
    tl.to(q(".sm-panel"), { yPercent: 100, duration: 0.6, ease: "expo.in" }).to(q(".sm-backdrop"), { autoAlpha: 0, duration: 0.3 }, "-=0.2");
    return () => {
      tl.kill();
    };
  }, [service, mounted]);

  if (!shown || typeof document === "undefined") return null;
  const s = shown;

  return createPortal(
    <div ref={root} className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="sm-title">
      <div className="sm-backdrop absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="sm-panel absolute inset-x-0 bottom-0 top-[4vh] bg-[#0f0f0f] text-[#f5f2f3] rounded-t-2xl overflow-y-auto overscroll-contain" data-lenis-prevent>
        <header className="sticky top-0 z-10 flex items-center justify-between gap-6 px-(--gutter) py-5 bg-[#0f0f0f]/90 backdrop-blur border-b border-white/10">
          <div className="flex items-baseline gap-6">
            <span className="text-[13px] tracking-[0.08em] text-white/50">[ {String(index + 1).padStart(2, "0")} ]</span>
            <h2 id="sm-title" className="m-0 text-[clamp(22px,2.4vw,40px)] font-medium text-gold">{s.title}</h2>
          </div>
          <button ref={closeBtn} type="button" onClick={onClose} className="text-[13px] tracking-[0.12em] border border-white/30 px-4 py-2 cursor-pointer bg-transparent text-white hover:bg-white hover:text-ink transition-colors">
            CLOSE ✕
          </button>
        </header>

        <div className="px-(--gutter) py-[6vh] flex flex-col gap-[8vh]">
          {/* Preview + summary */}
          <div className="grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-10">
            <div className="sm-in aspect-video overflow-hidden bg-black">
              {preview && <PreviewBox key={preview.type === "youtube" ? preview.id : preview.title} preview={preview} />}
            </div>
            <div className="sm-in flex flex-col gap-8">
              <p className="m-0 text-[17px] leading-[1.65] text-white/85">{s.intro}</p>
              <dl className="m-0 grid grid-cols-2 gap-6">
                {s.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="font-display gold-text text-[44px] leading-none -skew-x-9 w-fit">{f.value}</dt>
                    <dd className="m-0 mt-2 text-[13px] italic font-light text-white/65">{f.label}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="m-0 mb-3 text-[11px] tracking-[0.1em] text-white/45">TOOLS</p>
                <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
                  {s.tools.map((t) => (
                    <li key={t} className="text-[12px] px-3 py-1.5 border border-white/15 text-white/80">{t}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 mt-auto">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-[13px] tracking-[0.12em] bg-white text-ink px-5 py-3 hover:bg-gold transition-colors">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Entries */}
          <section aria-label="Projects">
            <p className="sm-in m-0 mb-6 text-[12px] tracking-[0.08em] text-white/50">(PROJECTS · {s.entries.length})</p>
            <ul className="m-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
              {s.entries.map((e) => {
                const isLogo = e.img?.startsWith("/logos/");
                const active = preview?.type === "youtube" && e.yt === preview.id;
                return (
                  <li key={e.title} className="sm-in bg-[#0f0f0f] flex flex-col">
                    {e.img && (
                      <button
                        type="button"
                        disabled={!e.yt}
                        onClick={() => {
                          if (!e.yt) return;
                          setPreview({ type: "youtube", id: e.yt, title: e.title });
                          root.current?.querySelector(".sm-panel")?.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`group relative aspect-video overflow-hidden border-0 p-0 ${isLogo ? "bg-[#efeeeb]" : "bg-black"} ${e.yt ? "cursor-pointer" : "cursor-default"}`}
                        aria-label={e.yt ? `Play ${e.title} in the preview` : undefined}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={e.img} alt={isLogo ? e.title : ""} loading="lazy" className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${isLogo ? "object-contain p-10" : "object-cover"}`} />
                        {e.yt && (
                          <span className={`absolute left-3 top-3 text-[11px] tracking-[0.1em] px-2 py-1 ${active ? "bg-gold text-ink" : "bg-black/60 text-white"}`}>
                            {active ? "NOW IN PREVIEW" : "▶ PLAY HERE"}
                          </span>
                        )}
                      </button>
                    )}
                    <div className="p-6 flex flex-col gap-3 grow">
                      <p className="m-0 text-[12px] tracking-[0.06em] text-white/50">{e.meta}</p>
                      <h3 className="m-0 text-[22px] font-medium">{e.title}</h3>
                      {e.text && <p className="m-0 text-[14px] leading-[1.6] text-white/70">{e.text}</p>}
                      {e.tags && (
                        <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
                          {e.tags.map((t) => (
                            <li key={t} className="text-[11px] tracking-[0.06em] px-2 py-1 bg-white/5 text-white/70">{t}</li>
                          ))}
                        </ul>
                      )}
                      {e.href && (
                        <a href={e.href} target="_blank" rel="noreferrer" className="mt-auto pt-2 w-fit text-[12px] tracking-[0.12em] text-gold border-b border-gold/50 pb-0.5">
                          OPEN ↗
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Gallery */}
          {s.gallery && (
            <section aria-label="Gallery">
              <p className="sm-in m-0 mb-6 text-[12px] tracking-[0.08em] text-white/50">(GALLERY)</p>
              <div className="columns-2 md:columns-4 gap-3">
                {s.gallery.map((g) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className="sm-in w-full mb-3 break-inside-avoid" />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
