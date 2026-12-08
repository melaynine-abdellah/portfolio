"use client";

import { useCallback, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/rb/SplitText";
import SectionBar from "@/components/SectionBar";
import ProjectModal from "@/components/ProjectModal";
import { links } from "@/data/content";
import { projects as manual, pinned, demos, type Project } from "@/data/projects";
import github from "@/data/github.json";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SyncedRepo = { name: string; fullName?: string; description?: string; tech?: string[]; visibility: "public" | "private"; url?: string; image?: string; year?: string };

/**
 * Manual entries carry the visuals; the daily GitHub sync adds links, visibility and any repo
 * that is not listed here yet.
 */
function mergeProjects(): Project[] {
  const synced = (github.repos as SyncedRepo[]) ?? [];
  const own = synced.filter((r) => !r.fullName || r.fullName.toLowerCase().startsWith(`${github.account.toLowerCase()}/`));
  const byFull = new Map(synced.filter((r) => r.fullName).map((r) => [r.fullName!.toLowerCase(), r]));
  const byName = new Map(own.map((r) => [r.name.toLowerCase(), r]));
  const merged = manual.map((p) => {
    const r = (p.github && byFull.get(p.github.toLowerCase())) || byName.get(p.slug) || byName.get(p.name.toLowerCase());
    if (!r) return p;
    byName.delete(r.name.toLowerCase());
    const media = p.media.length || !r.image ? p.media : [{ type: "image" as const, src: r.image, alt: p.name }];
    return { ...p, media, visibility: r.visibility, repo: r.visibility === "public" ? r.url : undefined };
  });
  const extra: Project[] = [...byName.values()].map((r) => ({
    slug: r.name.toLowerCase(),
    name: r.name,
    year: r.year ?? "",
    kind: r.visibility === "public" ? "Open source" : "Private project",
    platform: "web",
    accent: "#c9a06a",
    description: r.description ?? "",
    stack: r.tech ?? [],
    visibility: r.visibility,
    repo: r.visibility === "public" ? r.url : undefined,
    media: r.image ? [{ type: "image", src: r.image, alt: r.name }] : [],
  }));
  const all = [...merged, ...extra].map((p) => (demos[p.slug] ? { ...p, demo: demos[p.slug] } : p));
  const rank = (p: Project) => {
    const i = pinned.indexOf(p.slug);
    return i < 0 ? pinned.length : i;
  };
  return all.sort((a, b) => rank(a) - rank(b)); // stable: unpinned projects keep their order
}

const projects = mergeProjects();

/** One project: its real screenshot fills the card; on hover it zooms and the details slide up over it. */
function Card({ p, i, total, onOpen }: { p: Project; i: number; total: number; onOpen: () => void }) {
  const shot = p.media[0];
  const shown = p.stack.slice(0, 4);
  return (
    <li className={`cd-card ${i % 2 ? "lg:mt-[10vh]" : ""}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${p.name}`}
        className="group relative block w-full aspect-[4/5] overflow-hidden bg-ink-2 text-left border-0 p-0 cursor-pointer text-inherit"
      >
        {shot ? (
          shot.type === "video" ? (
            <video src={shot.src} muted loop autoPlay playsInline className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shot.src} alt={shot.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
          )
        ) : (
          // No screenshot yet: a quiet panel lit by the project's accent, with its number.
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            style={{
              background: `radial-gradient(120% 80% at 30% 20%, ${p.accent}55, transparent 60%), linear-gradient(to right, #ffffff08 1px, transparent 1px) 0 0 / 40px 40px, linear-gradient(to bottom, #ffffff08 1px, transparent 1px) 0 0 / 40px 40px`,
            }}
          >
            <span className="absolute left-6 top-[22%] font-display text-[clamp(80px,9vw,160px)] leading-none -skew-x-9 text-white/[0.06]">{String(i + 1).padStart(2, "0")}</span>
          </div>
        )}

        {/* Shade so the text stays readable on any screenshot; it deepens on hover. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute left-5 top-5 text-[11px] tracking-[0.12em] text-white/70 bg-ink/50 backdrop-blur-sm px-2.5 py-1">
          {String(i + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
        <span className="absolute right-5 top-5 text-[11px] tracking-[0.12em] uppercase text-white/70 bg-ink/50 backdrop-blur-sm px-2.5 py-1">
          {p.visibility === "private" ? "Private" : "Open source"}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="m-0 font-display text-[clamp(26px,2.2vw,40px)] leading-[0.95] -skew-x-9">{p.name.toUpperCase()}</h3>
            <span className="shrink-0 text-[12px] tracking-[0.08em] text-white/60">{p.year}</span>
          </div>
          {/* Hidden until hover on pointer devices; always shown on touch screens. */}
          <div className="grid grid-rows-[1fr] [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
            <div className="overflow-hidden">
              <p className="m-0 mt-3 text-[14px] leading-[1.55] text-white/75 line-clamp-2">{p.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <ul className="m-0 p-0 list-none flex flex-wrap gap-1.5">
                  {shown.map((t) => (
                    <li key={t} className="text-[11px] tracking-[0.06em] text-white/80 border border-white/20 px-2 py-0.5">{t}</li>
                  ))}
                </ul>
                <span aria-hidden="true" className="shrink-0 text-gold text-[18px] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </div>
            </div>
          </div>
        </div>
      </button>
    </li>
  );
}

export default function Code() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(-1);
  const close = useCallback(() => setOpen(-1), []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(q(".cd-card"), {
          y: 90, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: q(".cd-grid")[0], start: "top 80%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="code" className="bg-ink text-[#f5f2f3]" aria-label="Code">
      <SectionBar label="CODE" dark />
      <div className="px-(--gutter) mt-[10vh] flex flex-col md:flex-row md:items-end justify-between gap-8">
        <SplitText
          text="THE SOFTWARE SIDE OF THE STORY."
          tag="h2"
          className="m-0 font-display text-[clamp(36px,4.4vw,80px)] leading-[0.92] -skew-x-9 max-w-[14ch] text-left"
          splitType="words"
          delay={60}
          duration={1}
          from={{ opacity: 0, y: 60 }}
          to={{ opacity: 1, y: 0 }}
          textAlign="left"
        />
        <p className="m-0 max-w-[380px] text-[15px] leading-[1.6] text-white/70">
          Platforms, apps and tools I designed and built end to end. Private projects show what they do and how they look — never their code.
        </p>
      </div>

      <ul className="cd-grid m-0 list-none px-(--gutter) mt-[12vh] grid sm:grid-cols-2 lg:grid-cols-4 gap-x-[3vw] gap-y-20">
        {projects.map((p, i) => (
          <Card key={p.slug} p={p} i={i} total={projects.length} onOpen={() => setOpen(i)} />
        ))}
      </ul>

      <div className="px-(--gutter) mt-[14vh] pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="m-0 font-display text-[clamp(26px,2.6vw,44px)] leading-[1] -skew-x-9">MORE ON GITHUB.</p>
        <p className="m-0 text-[14px] leading-[1.6] text-white/60 max-w-[340px]">New projects appear here automatically as they are published.</p>
        <a href={links.github} target="_blank" rel="noreferrer" className="w-fit text-[12px] tracking-[0.12em] bg-white text-ink px-5 py-3 hover:bg-gold transition-colors">
          GITHUB ↗
        </a>
      </div>
      <div className="h-(--section-y)" aria-hidden="true" />

      <ProjectModal project={open >= 0 ? projects[open] : null} index={Math.max(open, 0)} total={projects.length} onClose={close} />
    </section>
  );
}
