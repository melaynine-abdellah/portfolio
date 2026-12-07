"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionBar from "@/components/SectionBar";
import { clientsRow1, clientsRow2, type Client } from "@/data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const clients = [...clientsRow1, ...clientsRow2];
const label = (c: Client) => c.alt || c.name || c.word || "";
const ROWS = 5;
const HOP_MS = 2200;

type Cell = { k: number; r: number };

/** The logo shown inside the gold cell: every mark is drawn in ink so they read alike. */
function Mark({ c }: { c: Client }) {
  if (c.word) return <span className="font-display text-ink text-[clamp(14px,1.5vw,26px)] tracking-[0.04em] -skew-x-9 whitespace-nowrap">{c.word}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={c.src} alt={label(c)} draggable={false} className="max-w-[62%] max-h-[52%] w-auto h-auto object-contain [filter:brightness(0)]" />
  );
}

/**
 * Clients on a square grid: one gold cell hops from square to square, each time carrying the
 * next client's mark, with guide lines running out from it along the grid.
 */
export default function Clients() {
  const root = useRef<HTMLElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const cellEl = useRef<HTMLDivElement>(null);
  const markEl = useRef<HTMLDivElement>(null);
  const guideEl = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [size, setSize] = useState(0);
  const free = useRef<Cell[]>([]);
  const at = useRef<Cell | null>(null);

  // Measure the grid and work out which squares are fully visible and clear of the headline.
  useEffect(() => {
    const f = field.current;
    if (!f) return;
    const measure = () => {
      const cell = cellEl.current?.offsetWidth || 120;
      const W = f.clientWidth;
      const b = block.current?.getBoundingClientRect();
      const fr = f.getBoundingClientRect();
      const out: Cell[] = [];
      // background-position "center" centers a tile, so grid lines sit at W/2 - cell/2 + k*cell.
      const x0 = W / 2 - cell / 2;
      const kMin = Math.ceil(-x0 / cell);
      const kMax = Math.floor((W - cell - x0) / cell);
      for (let k = kMin; k <= kMax; k++) {
        for (let r = 0; r < ROWS; r++) {
          const x = x0 + k * cell;
          const y = r * cell;
          if (b) {
            const bx = b.left - fr.left, by = b.top - fr.top;
            const hit = x < bx + b.width && x + cell > bx && y < by + b.height && y + cell > by;
            if (hit) continue;
          }
          out.push({ k, r });
        }
      }
      free.current = out;
      setSize(cell);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(f);
    return () => ro.disconnect();
  }, []);

  const hovering = useRef(false);

  const place = (c: Cell, animate: boolean, duration = 0.9) => {
    const f = field.current, el = cellEl.current, g = guideEl.current;
    if (!f || !el || !g || !size) return;
    const x = f.clientWidth / 2 - size / 2 + c.k * size;
    const y = c.r * size;
    at.current = c;
    if (animate) gsap.to([el, g], { x, y, duration, ease: "power3.inOut", overwrite: "auto" });
    else gsap.set([el, g], { x, y });
  };

  // Settle the cell on a free square whenever the grid is (re)measured.
  useEffect(() => {
    const list = free.current;
    if (!size || !list.length) return;
    const still = at.current && list.find((c) => c.k === at.current!.k && c.r === at.current!.r);
    place(still ?? list[Math.floor(list.length / 2)], false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  // Hop while the section is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el || !size) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setInterval> | undefined;
    const hop = () => {
      if (hovering.current) return;
      const list = free.current;
      const cur = at.current;
      // Prefer a nearby square so the move reads as a hop, not a teleport.
      const near = list.filter((c) => cur && !(c.k === cur.k && c.r === cur.r) && Math.abs(c.k - cur.k) <= 3 && Math.abs(c.r - cur.r) <= 2);
      const pool = near.length ? near : list;
      const next = pool[Math.floor(Math.random() * pool.length)];
      const m = markEl.current;
      if (reduce) {
        place(next, false);
        setN((i) => (i + 1) % clients.length);
        return;
      }
      gsap.to(m, {
        autoAlpha: 0, y: -12, duration: 0.3, ease: "power2.in",
        onComplete: () => {
          setN((i) => (i + 1) % clients.length);
          place(next, true);
          gsap.fromTo(m, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.75, ease: "power3.out" });
        },
      });
    };
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(hop, HOP_MS);
    }, { threshold: 0.25 });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  // Over the grid, the gold cell follows the pointer square by square, with the next mark on each square.
  const onPointerMove = (e: React.PointerEvent) => {
    const f = field.current;
    if (!f || !size || e.pointerType === "touch") return;
    hovering.current = true;
    const r = f.getBoundingClientRect();
    const k = Math.floor((e.clientX - r.left - f.clientWidth / 2 + size / 2) / size);
    const row = Math.floor((e.clientY - r.top) / size);
    const cur = at.current;
    if (cur && cur.k === k && cur.r === row) return;
    const target = free.current.find((c) => c.k === k && c.r === row);
    if (!target) return;
    place(target, true, 0.4);
    setN((i) => (i + 1) % clients.length);
    gsap.fromTo(markEl.current, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power3.out", overwrite: true });
  };
  const onPointerLeave = () => {
    hovering.current = false;
  };

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: field.current, start: "top 70%" } });
        tl.from(q(".cl-line"), { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "expo.out" })
          .from(q(".cl-cell"), { scale: 0, duration: 0.7, ease: "back.out(1.6)" }, 0.3)
          .from(q(".cl-guide"), { scaleX: 0, scaleY: 0, duration: 1.2, ease: "expo.inOut" }, 0.4)
          .from(q(".cl-band > *"), { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out" }, 0.5);
      });
    },
    { scope: root }
  );

  const c = clients[n];

  return (
    <section ref={root} id="clients" className="bg-paper text-ink overflow-hidden" aria-label="Clients">
      <SectionBar label="CLIENTS" />

      <div
        ref={field}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative overflow-hidden mt-16 w-full [--cell:clamp(64px,7vw,140px)] h-[calc(var(--cell)*5)] border-y border-black/10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)",
          backgroundSize: "var(--cell) var(--cell)",
          backgroundPosition: "center top",
        }}
      >
        {/* Headline: sits on the grid, two squares high */}
        <div
          ref={block}
          className="absolute left-1/2 -translate-x-1/2 top-(--cell) h-[calc(var(--cell)*2)] w-[min(calc(var(--cell)*7),calc(100%-var(--cell)*2))] bg-paper z-10 flex flex-col items-center justify-center text-center px-4"
        >
          <h2 className="m-0 font-display leading-[1.02] text-[clamp(26px,3.6vw,68px)] -skew-x-9">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="cl-line block">INSTITUTIONS I&apos;VE</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="cl-line block gold-text">WORKED WITH.</span>
            </span>
          </h2>
        </div>

        {/* Guide lines run out from the gold cell along the grid, behind the headline */}
        <div ref={guideEl} className="absolute left-0 top-0 w-(--cell) h-(--cell) z-[5] pointer-events-none" aria-hidden="true" style={{ visibility: size ? "visible" : "hidden" }}>
          <span className="cl-guide absolute top-0 -left-[200vw] w-[400vw] h-px bg-gold/60" />
          <span className="cl-guide absolute bottom-0 -left-[200vw] w-[400vw] h-px bg-gold/60" />
          <span className="cl-guide absolute left-0 -top-[100vh] h-[200vh] w-px bg-gold/60" />
          <span className="cl-guide absolute right-0 -top-[100vh] h-[200vh] w-px bg-gold/60" />
        </div>

        {/* The hopping gold cell, carrying one client's mark at a time */}
        <div ref={cellEl} className="absolute left-0 top-0 w-(--cell) h-(--cell) z-20 pointer-events-none" style={{ visibility: size ? "visible" : "hidden" }}>
          <div className="cl-cell absolute inset-0 bg-gold grid place-items-center">
            <div ref={markEl} className="w-full h-full grid place-items-center">
              <Mark c={c} />
            </div>
            <span className="absolute left-2 bottom-1.5 right-2 truncate text-[9px] tracking-[0.1em] uppercase text-ink/70" aria-live="polite">
              {label(c)}
            </span>
          </div>
        </div>
      </div>

      {/* Band beneath: what the work was, and every name in one place */}
      <div className="cl-band px-(--gutter) py-(--section-y) grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-10 md:gap-16">
        <p className="m-0 text-[12px] tracking-[0.08em] text-[#3a3a3a]">( {String(clients.length).padStart(2, "0")} CLIENTS )</p>
        <div className="flex flex-col gap-10">
          <p className="m-0 text-[clamp(22px,2.4vw,44px)] leading-[1.2] font-medium max-w-[26ch]">
            Films, identities and platforms for newsrooms, sports brands, schools and events.
          </p>
          <ul className="m-0 p-0 list-none grid grid-cols-2 md:grid-cols-3 border-t border-black/10">
            {clients.map((x, i) => (
              <li
                key={label(x)}
                className={`flex items-baseline gap-3 py-4 border-b border-black/10 text-[14px] transition-colors ${i === n ? "text-ink" : "text-[#7f7e7b]"}`}
              >
                <span className={`text-[10px] tracking-[0.08em] ${i === n ? "text-gold" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                {label(x)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
