"use client";

import { useEffect, useRef, useState } from "react";
import type { Media, Project } from "@/data/projects";

/** Cross-fading slideshow of screenshots or a looping video. Falls back to a generated cover. */
export function Screen({ media, project, fit = "cover", active }: { media: Media[]; project: Project; fit?: "cover" | "contain"; active: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active || media.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % media.length), 3200);
    return () => clearInterval(t);
  }, [active, media.length]);

  if (!media.length) return <Cover project={project} />;

  return (
    <div className="relative w-full h-full bg-[#0b1114]">
      {media.map((m, n) =>
        m.type === "video" ? (
          <video key={m.src} src={m.src} muted loop playsInline autoPlay aria-label={m.alt} className={`absolute inset-0 w-full h-full ${fit === "contain" ? "object-contain" : "object-cover"} object-top transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={m.src} src={m.src} alt={m.alt} loading="lazy" className={`absolute inset-0 w-full h-full ${fit === "contain" ? "object-contain" : "object-cover"} object-top transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`} />
        )
      )}
      {media.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5" role="tablist" aria-label="Screens">
          {media.map((m, n) => (
            <button
              key={m.src}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={m.alt}
              onClick={() => setI(n)}
              className={`h-1.5 rounded-full border-0 p-0 cursor-pointer transition-all duration-500 ${n === i ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Shown until real screenshots are added: the project name set on the brand grid, in its accent. */
function Cover({ project }: { project: Project }) {
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: `radial-gradient(ellipse 80% 90% at 70% 40%, ${project.accent}55 0%, #141e23 55%, #0b1114 100%)` }}>
      <div className="grid-bg absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-white/90 text-[clamp(28px,4vw,72px)] -skew-x-9 leading-none">{project.name.toUpperCase()}</span>
      </div>
      <span className="absolute left-4 bottom-3 text-[10px] tracking-[0.12em] text-white/45">SCREENS COMING SOON</span>
    </div>
  );
}

export function BrowserFrame({ project, active }: { project: Project; active: boolean }) {
  return (
    <div className="rounded-xl overflow-hidden bg-[#1b2328] shadow-[0_40px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
      <div className="flex items-center gap-3 px-4 h-9 bg-[#20292f]">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto max-w-[60%] truncate text-[11px] text-white/55 bg-white/5 rounded-md px-4 py-1">
          {project.address ?? project.name.toLowerCase()}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <div className="aspect-[16/10]">
        <Screen media={project.media} project={project} active={active} />
      </div>
    </div>
  );
}

export function MacWindow({ project, active }: { project: Project; active: boolean }) {
  return (
    <div className="rounded-[14px] overflow-hidden bg-[#1e1e1e] shadow-[0_40px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
      <div className="relative flex items-center px-4 h-8 bg-[#2a2a2a]">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="absolute left-1/2 -translate-x-1/2 text-[12px] font-medium text-white/70">{project.name}</span>
      </div>
      <div className="aspect-[16/10]">
        <Screen media={project.media} project={project} active={active} />
      </div>
    </div>
  );
}

export function PhoneFrame({ project, media, active }: { project: Project; media: Media[]; active: boolean }) {
  return (
    <div className="rounded-[34px] p-[7px] bg-[#0c0c0c] shadow-[0_40px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/15">
      <div className="relative rounded-[28px] overflow-hidden aspect-[9/19.5]">
        <Screen media={media} project={project} active={active} />
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-[34%] h-[18px] rounded-full bg-black" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Picks the right device for the project, and tilts it toward the pointer. */
export function Device({ project, active }: { project: Project; active: boolean }) {
  const box = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = box.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 8}deg`);
    el.style.setProperty("--rx", `${-y * 6}deg`);
  };
  const onLeave = () => {
    box.current?.style.setProperty("--ry", "0deg");
    box.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div ref={box} onPointerMove={onMove} onPointerLeave={onLeave} className="[perspective:1600px]">
      <div className="transition-transform duration-700 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]">
        {project.platform === "desktop" && <MacWindow project={project} active={active} />}
        {project.platform === "web" && <BrowserFrame project={project} active={active} />}
        {project.platform === "mobile" && (
          <div className="w-[min(300px,60%)] mx-auto">
            <PhoneFrame project={project} media={project.media} active={active} />
          </div>
        )}
        {project.platform === "web+mobile" && (
          <div className="relative pr-[14%] pb-[6%]">
            <BrowserFrame project={project} active={active} />
            <div className="absolute right-0 bottom-0 w-[24%] [transform:translateZ(60px)]">
              <PhoneFrame project={project} media={project.mobileMedia ?? []} active={active} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
