import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Showreel from "@/components/sections/Showreel";
import Clients from "@/components/sections/Clients";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import CurveSection from "@/components/sections/CurveSection";
import { workFloaters, processFloaters } from "@/data/content";
import Code from "@/components/sections/Code";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Showreel />
      <Clients />
      <Services />
      <CurveSection text="STORIES, SYSTEMS & BRANDS ✦ HERE IS WHAT REMAINS ✦ " floaters={workFloaters} labelLeft="(SELECTED WORK)" labelRight="2024 — 2026" caption="FILMS · BRANDS · CODE" />
      <Work />
      <Code />
      <CurveSection text="BEHIND EVERY FILM THERE ARE THREE ACTS ✦ " floaters={processFloaters} labelLeft="(PROCESS)" labelRight="SCRIPT · CUT · PREMIERE" caption="HOW A PROJECT IS MADE" />
      <Process />
      <Contact />
    </main>
  );
}
