export type Client = { src?: string; alt?: string; h?: number; name?: string; word?: string; filter?: string };

export const clientsRow1: Client[] = [
  { src: "/logos/logo-alakhbar.png", alt: "Al Akhbar", h: 40 },
  { src: "/logos/logo-slash.png", alt: "Slash Sport", h: 34 },
  { src: "/logos/logo-i3m.png", alt: "i3M Productions", h: 38 },
  { src: "/logos/logo-serviprod.png", alt: "Serviprod", h: 46 },
  { src: "/logos/logo-telebac.png", alt: "", h: 38, name: "Telebac" },
];

export const clientsRow2: Client[] = [
  { src: "/logos/logo-matchi2.png", alt: "", h: 32, name: "Matchi" },
  { src: "/logos/logo-techforge.png", alt: "TechForge Club", h: 38 },
  { src: "/logos/imtiyaz.svg", alt: "", h: 36, name: "Imtiyaz Academy", filter: "grayscale(1) brightness(1.15) opacity(0.7)" },
  { src: "/logos/logo-nysummit.png", alt: "Nouakchott Youth Summit", h: 38 },
  { word: "FC SAVA" },
];

export const ticker = [
  "+12M views",
  "Top episodes past 500K",
  "2 years at Al Akhbar",
  "+10 brands",
  "Director · Editor · Motion · Color · Sound",
  "Nouakchott, Mauritania",
];

import type { Floater } from "@/components/sections/CurveSection";

// Collage around the curved text — kept to the edges so the text stays readable.
export const workFloaters: Floater[] = [
  { src: "/img/work/fakhama-hd.jpg", alt: "Al Fakhama", x: 6, y: 18, w: 17, rotate: -6, speed: 0.6 },
  { src: "/img/work/slash-cover.jpg", alt: "Slash Sport identity", x: 40, y: 12, w: 13, rotate: 4, speed: -0.4 },
  { src: "/img/work/rawi-hd.jpg", alt: "Al Rawi", x: 76, y: 20, w: 16, rotate: 7, speed: 0.9 },
  { src: "/img/work/sava-3.jpg", alt: "FC Sava identity", x: 12, y: 66, w: 12, rotate: 5, speed: -0.7, ratio: "1 / 1" },
  { src: "/img/work/codecast-hd.jpg", alt: "CodeCast", x: 47, y: 70, w: 15, rotate: -4, speed: 0.5 },
  { src: "/img/work/kalimat-1.jpg", alt: "Kalimat typography series", x: 80, y: 64, w: 11, rotate: -8, speed: -0.5, ratio: "1 / 1" },
];

export const processFloaters: Floater[] = [
  { src: "/img/desk.jpg", alt: "At the desk", x: 8, y: 16, w: 14, rotate: 6, speed: -0.5, ratio: "4 / 5" },
  { src: "/img/work/interview-hd.jpg", alt: "The Long Interview", x: 72, y: 15, w: 18, rotate: -5, speed: 0.7 },
  { src: "/img/work/poster-alakhbar-countdown.jpg", alt: "Al Akhbar countdown poster", x: 44, y: 66, w: 10, rotate: -6, speed: 0.4, ratio: "4 / 5" },
  { src: "/img/work/rawi-set-hd.jpg", alt: "Al Rawi set", x: 14, y: 68, w: 15, rotate: 4, speed: 0.8 },
  { src: "/img/work/techforge-rollup.jpg", alt: "TechForge identity", x: 80, y: 66, w: 10, rotate: 8, speed: -0.6, ratio: "4 / 5" },
];

export type Case = {
  title: string;
  kind: string;
  text: string;
  role: string;
  img: string;
  href: string;
  linkLabel: string;
  bg: string;
  fg: string;
};

const ROLE = "Direction · Editing · Motion · Color · Sound";

export const cases: Case[] = [
  {
    title: "AL FAKHAMA",
    kind: "Documentary program — Al Akhbar",
    text: "Stories behind science, the sea and the people who shaped them. Nine episodes of four to twelve minutes, built frame by frame for Al Akhbar.",
    role: ROLE,
    img: "/img/work/fakhama-hd.jpg",
    href: "https://youtube.com/playlist?list=PLECERmdBqJj-AuvTalOx353b6NeZaWRJV",
    linkLabel: "WATCH THE SERIES",
    bg: "#c9a06a",
    fg: "#121212",
  },
  {
    title: "AL RAWI",
    kind: "Historical documentaries — Al Akhbar",
    text: "Mauritania's turning points retold: independence, coups and the men behind them. Six episodes of archive, voice and motion.",
    role: ROLE,
    img: "/img/work/rawi-hd.jpg",
    href: "https://youtube.com/playlist?list=PLECERmdBqJj9cpDpoxOkCKGXs8bfhe_sz",
    linkLabel: "WATCH THE SERIES",
    bg: "#141e23",
    fg: "#f5f2f3",
  },
  {
    title: "CODECAST",
    kind: "Tech podcast — Al Akhbar",
    text: "Long conversations with Mauritanian engineers and builders. Four episodes, up to an hour each, shot, cut and mixed for screen.",
    role: ROLE,
    img: "/img/work/codecast-hd.jpg",
    href: "https://youtube.com/playlist?list=PLECERmdBqJj9k5_hkLotG_GOmjRi8A5NX",
    linkLabel: "WATCH THE SERIES",
    bg: "#efeeeb",
    fg: "#121212",
  },
  {
    title: "THE LONG INTERVIEW",
    kind: "Episode 8 — Al Akhbar",
    text: "A 59-minute conversation with Abderrahmane Ould Mini, head of the Party for the Preservation of Democratic Gains.",
    role: ROLE,
    img: "/img/work/interview-hd.jpg",
    href: "https://youtu.be/wDy-lsfUe5k",
    linkLabel: "WATCH THE EPISODE",
    bg: "#1e2a30",
    fg: "#f5f2f3",
  },
  {
    title: "SLASH SPORT",
    kind: "Brand identity",
    text: "A complete visual identity for a Mauritanian sports brand — logo, type, color and the system that carries it everywhere.",
    role: "Brand identity · Art direction",
    img: "/img/work/slash-cover.jpg",
    href: "https://web.facebook.com/slashsportmr",
    linkLabel: "SEE THE BRAND",
    bg: "#d9d6cf",
    fg: "#121212",
  },
  {
    title: "FC SAVA",
    kind: "Club identity",
    text: "A full identity for the club: crest, typography, kit and merchandise, designed to live on the pitch and online.",
    role: "Brand identity · Merchandise",
    img: "/img/work/sava-3.jpg",
    href: "https://web.facebook.com/share/p/1CKoqLtSAD/",
    linkLabel: "SEE THE IDENTITY",
    bg: "#0b1114",
    fg: "#f5f2f3",
  },
];

export const steps = [
  {
    n: "01",
    title: "The Script",
    text: "We start with the story. I learn your audience, your goals and what the piece needs to say — and we write it down before anything is shot or built.",
    tags: ["DISCOVERY CALL", "BRIEF", "SCRIPT", "MOODBOARD", "TIMELINE"],
  },
  {
    n: "02",
    title: "The Cut",
    text: "Editing, motion, design and code come together piece by piece. You see progress as it happens, not after weeks of silence.",
    tags: ["EDITING", "MOTION GRAPHICS", "COLOR", "SOUND", "UI DESIGN", "DEVELOPMENT"],
  },
  {
    n: "03",
    title: "The Premiere",
    text: "Release day. The film airs, the brand launches, the site goes live — and I stay around to make sure it performs.",
    tags: ["DELIVERY", "PUBLISHING", "LAUNCH", "SUPPORT"],
  },
];

export const links = {
  email: "mel.design.rim@gmail.com",
  facebook: "https://web.facebook.com/profile.php?id=61550362242669",
  linkedin: "https://www.linkedin.com/in/cheikhmalaynineaboubacrin/",
  github: "https://github.com/melaynine-abdellah",
};
