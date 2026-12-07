"use client";

import { useEffect, useState } from "react";

const items = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Code", "#code"],
  ["Process", "#process"],
] as const;

/** Appears once the hero is behind us, so the hero stays exactly as designed. */
export default function Nav() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.15 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-(--gutter) py-5 mix-blend-difference text-white transition-[transform,opacity] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${show ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}
    >
      <a href="#top" className="font-light italic text-[20px]">Mel Design</a>
      <ul className="hidden md:flex m-0 p-0 list-none gap-8 text-[13px] tracking-[0.06em]">
        {items.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="hover:opacity-60 transition-opacity">{label}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="text-[13px] tracking-[0.06em] border border-white px-4 py-2">Let&apos;s talk</a>
    </nav>
  );
}
