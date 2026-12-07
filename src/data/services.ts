/** Everything shown in the window that opens when a service name is clicked. */

export type Preview =
  | { type: "youtube"; id: string; title: string }
  | { type: "video"; src: string; title: string }
  | { type: "image"; src: string; title: string };

export type Entry = {
  title: string;
  meta: string;
  text?: string;
  img?: string;
  href?: string;
  /** When set, clicking the entry plays this YouTube video in the preview. */
  yt?: string;
  tags?: string[];
};

export type Service = {
  title: string;
  short: string;
  img: string;
  intro: string;
  facts: { value: string; label: string }[];
  preview: Preview;
  entries: Entry[];
  gallery?: { src: string; alt: string }[];
  tools: string[];
  links: { label: string; href: string }[];
};

const YT = (id: string) => `/img/work/${id}.jpg`;
const ROLE = "Direction · Editing · Motion · Color · Sound";

export const services: Service[] = [
  {
    title: "Film Direction & Editing",
    short: "Documentaries, long interviews, podcasts and reels for Al Akhbar. I direct, cut, animate, grade and mix every frame myself — one pair of hands from the first idea to the final export.",
    img: "/img/work/rawi-set-hd.jpg",
    intro: "For about two years I have been making the programs of Al Akhbar (the independent Mauritanian news agency): documentary series, long interviews, a tech podcast and social reels. On every one of them I am the director, the editor, the motion designer, the colorist and the sound engineer.",
    facts: [
      { value: "+12M", label: "total views" },
      { value: "+500K", label: "top episodes" },
      { value: "4", label: "programs" },
      { value: "2 yrs", label: "at Al Akhbar" },
    ],
    preview: { type: "youtube", id: "zZCP6rvzc9w", title: "Al Rawi — The independence of Mauritania" },
    entries: [
      { title: "Al Fakhama", meta: "Documentary series · 9 episodes · 4–12 min", text: "Stories behind science, the sea and the people who shaped them.", img: YT("RYE__g4Gbbs"), yt: "RYE__g4Gbbs", href: "https://youtube.com/playlist?list=PLECERmdBqJj-AuvTalOx353b6NeZaWRJV", tags: [ROLE] },
      { title: "Al Rawi", meta: "Historical documentaries · 6 episodes · 6–11 min", text: "Mauritania's turning points: independence, coups and the men behind them.", img: YT("zZCP6rvzc9w"), yt: "zZCP6rvzc9w", href: "https://youtube.com/playlist?list=PLECERmdBqJj9cpDpoxOkCKGXs8bfhe_sz", tags: [ROLE] },
      { title: "CodeCast", meta: "Tech podcast · 4 episodes · up to 1 h", text: "Long conversations with Mauritanian engineers and builders.", img: YT("pP8V4lduXCk"), yt: "pP8V4lduXCk", href: "https://youtube.com/playlist?list=PLECERmdBqJj9k5_hkLotG_GOmjRi8A5NX", tags: [ROLE] },
      { title: "The Long Interview — Episode 8", meta: "Interview · 59 min", text: "A conversation with Abderrahmane Ould Mini, head of the Party for the Preservation of Democratic Gains.", img: YT("wDy-lsfUe5k"), yt: "wDy-lsfUe5k", href: "https://youtu.be/wDy-lsfUe5k", tags: [ROLE] },
      { title: "Harvest 2025", meta: "Year-in-review film · 1 min · Facebook", text: "Al Akhbar's year in one minute.", href: "https://web.facebook.com/share/p/1CPwhVRPvX/" },
      { title: "Poetry contest — semi-final", meta: "Reel · 25.6K reactions · 978 shares", href: "https://web.facebook.com/share/v/1EGhzTozuH/" },
      { title: "A human story from Wambo", meta: "Reel · 6.7K reactions · 596 comments", href: "https://web.facebook.com/share/v/19smjZnZFS/" },
      { title: "Investigation: the journey of a seized phone", meta: "Reel · April 2026", href: "https://web.facebook.com/share/v/1DJMo79Ww7/" },
      { title: "When passion speaks — World Cup 2026", meta: "Reel", href: "https://web.facebook.com/share/v/19tbRE4K59/" },
    ],
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Audition", "Photoshop"],
    links: [
      { label: "AL AKHBAR REELS", href: "https://web.facebook.com/alakhbar.info/reels/" },
      { label: "AL FAKHAMA ON YOUTUBE", href: "https://youtube.com/playlist?list=PLECERmdBqJj-AuvTalOx353b6NeZaWRJV" },
    ],
  },
  {
    title: "Motion Design & Color",
    short: "Titles, explainers and on-screen data that move with intent, and a grade that gives every program its own mood.",
    img: "/img/work/JhLKFGja9hc.jpg",
    intro: "Motion and color are where a program gets its voice. Every title, map, number and archive photo in these episodes is animated by hand, and each series has its own grade — warm and rich for Al Fakhama, archival and tense for Al Rawi.",
    facts: [
      { value: "9", label: "Al Fakhama episodes" },
      { value: "6", label: "Al Rawi episodes" },
      { value: "1st", label: "of its style locally (Telebac)" },
    ],
    preview: { type: "video", src: "/video/showreel-1080.mp4", title: "Al Fakhama — openings reel" },
    entries: [
      { title: "Al Fakhama — openings", meta: "Motion · Color · Sound design", text: "The first seconds of each episode: titles, rhythm and grade.", img: YT("JhLKFGja9hc"), yt: "JhLKFGja9hc", href: "https://youtube.com/playlist?list=PLECERmdBqJj-AuvTalOx353b6NeZaWRJV" },
      { title: "AI breaks an 80-year-old conjecture", meta: "Explainer · Al Fakhama", text: "Mathematics explained with animated diagrams.", img: YT("oJ45nepI4S0"), yt: "oJ45nepI4S0" },
      { title: "Al Rawi — archive in motion", meta: "Archive animation · Color", text: "Photos and documents brought back to life.", img: YT("MCWAvAdFtL0"), yt: "MCWAvAdFtL0", href: "https://youtube.com/playlist?list=PLECERmdBqJj9cpDpoxOkCKGXs8bfhe_sz" },
      { title: "Telebac reel", meta: "Reel · Facebook", text: "A global editing style tried in Mauritania for the first time.", href: "https://web.facebook.com/share/r/19fQXjf8w6/" },
      { title: "Service promo", meta: "Ad · 33 s · Facebook", text: "A short ad for shops, restaurants and consultancies.", href: "https://web.facebook.com/share/p/1EGvYUuqkj/" },
    ],
    tools: ["After Effects", "DaVinci Resolve", "Premiere Pro", "Photoshop"],
    links: [{ label: "WATCH AL FAKHAMA", href: "https://youtube.com/playlist?list=PLECERmdBqJj-AuvTalOx353b6NeZaWRJV" }],
  },
  {
    title: "Brand Identity",
    short: "Complete visual identities for clubs, agencies and startups — Slash Sport, FC Sava, TechForge, Matchi, Serviprod — from the logo to every touchpoint.",
    img: "/img/work/sava-3.jpg",
    intro: "From a single logo to a full system: marks, typography, color, and the posters, kits and merch that carry them. Clubs, agencies and young startups in Mauritania.",
    facts: [
      { value: "+10", label: "brands" },
      { value: "8", label: "identities & logos" },
    ],
    preview: { type: "image", src: "/img/work/slash-cover.jpg", title: "Slash Sport" },
    entries: [
      { title: "Slash Sport", meta: "Full visual identity", img: "/img/work/slash-cover.jpg", href: "https://web.facebook.com/slashsportmr" },
      { title: "FC Sava", meta: "Club identity · crest, type, kit, merch", img: "/img/work/sava-3.jpg", href: "https://web.facebook.com/share/p/1CKoqLtSAD/" },
      { title: "TechForge Club", meta: "Visual identity", img: "/img/work/techforge-rollup.jpg", href: "https://web.facebook.com/profile.php?id=61582807919606" },
      { title: "Matchi", meta: "Identity and first designs", img: "/logos/logo-matchi2.png", href: "https://web.facebook.com/profile.php?id=61565686018556" },
      { title: "Serviprod", meta: "Identity design", img: "/logos/logo-serviprod.png", href: "https://web.facebook.com/serviprod21" },
      { title: "i3M", meta: "Logo", img: "/logos/logo-i3m.png", href: "https://web.facebook.com/profile.php?id=61592673665186" },
      { title: "Nouakchott Youth Summit", meta: "Event designs", img: "/logos/logo-nysummit.png", href: "https://web.facebook.com/nysummit" },
      { title: "Imtiyaz Academy", meta: "Editing and design", img: "/logos/imtiyaz.svg", href: "https://www.imtiyazacademy.com" },
    ],
    gallery: [
      { src: "/img/work/sava-logo.jpg", alt: "FC Sava crest" },
      { src: "/img/work/sava-2.jpg", alt: "FC Sava typography" },
      { src: "/img/work/sava-8.jpg", alt: "FC Sava identity" },
      { src: "/img/work/sava-12.jpg", alt: "FC Sava identity" },
      { src: "/img/work/kalimat-1.jpg", alt: "Kalimat — Arabic typography series" },
      { src: "/img/work/kalimat-3.jpg", alt: "Kalimat — Arabic typography series" },
      { src: "/img/work/poster-alakhbar-countdown.jpg", alt: "Al Akhbar countdown poster" },
      { src: "/img/work/poster-chabiba-camp.jpg", alt: "Chabiba camp poster" },
    ],
    tools: ["Illustrator", "Photoshop", "Figma"],
    links: [{ label: "FC SAVA ON FACEBOOK", href: "https://web.facebook.com/share/p/1CKoqLtSAD/" }],
  },
  {
    title: "Fullstack Development",
    short: "Web and mobile products with Next.js, React, Django and Spring Boot: content platforms, marketplaces and the dashboards behind them.",
    img: "/img/desk.jpg",
    intro: "I build the product end to end: interface, API, database and deployment. Student of Web Development and Internet Administration (DA2I) at the University of Nouakchott since 2023.",
    facts: [
      { value: "3", label: "products shipped" },
      { value: "EN/FR/AR", label: "RTL-ready interfaces" },
    ],
    preview: { type: "image", src: "/img/desk.jpg", title: "At the desk" },
    entries: [
      { title: "Absat", meta: "2026 · Graduation project for Al Akhbar", text: "A role-based media production platform with a canvas editor, templates, a media library and an AI assistant for writing, transcription and translation.", tags: ["Next.js", "Django REST", "MySQL", "JWT"] },
      { title: "Aoun", meta: "2025 · Web + mobile", text: "A marketplace connecting people with local craftsmen.", tags: ["Spring Boot", "React", "React Native", "MySQL"] },
      { title: "do-it", meta: "2025 · macOS app", text: "Tasks with a Kanban board, a Pomodoro timer and a menu bar companion.", tags: ["SwiftUI", "SwiftData"] },
    ],
    tools: ["TypeScript", "React", "Next.js", "Tailwind", "Python", "Django / DRF", "Java", "Spring Boot", "MySQL", "REST", "JWT / RBAC", "Figma"],
    links: [{ label: "GITHUB", href: "https://github.com/melaynine-abdellah" }],
  },
  {
    title: "Servers & AI",
    short: "Self-hosted infrastructure, deployment and AI tooling — the system that keeps the story running.",
    img: "/img/work/techforge-rollup.jpg",
    intro: "I run my own infrastructure and put AI to work on real tasks: self-hosted servers, private networking, deployment pipelines, local models and speech-to-text. The full projects will appear here as they are published on GitHub.",
    facts: [
      { value: "24/7", label: "self-hosted" },
      { value: "Winner", label: "qualifying stage, Financial Security Olympiad 2026" },
    ],
    preview: { type: "image", src: "/img/desk.jpg", title: "At the desk" },
    entries: [
      { title: "International Financial Security Olympiad", meta: "2026 · Russia", text: "Winner of the qualifying stage — financial security, AI risks and cybersecurity." },
      { title: "Nuit de l'Info", meta: "2026", text: "Team development competition." },
    ],
    tools: ["Proxmox", "Coolify", "Docker", "Tailscale", "Linux", "FastAPI", "Ollama", "Whisper", "Prompt engineering"],
    links: [{ label: "GITHUB", href: "https://github.com/melaynine-abdellah" }],
  },
];
