/**
 * Coding projects shown in the showcase.
 *
 * Visuals live in public/projects/<slug>/ (screenshots as .jpg/.png, a short loop as .mp4).
 * When the daily GitHub sync runs, it will merge src/data/github.json into this list by repo name:
 * public repos get their GitHub link, private repos stay "code not shown". A repo can ship its own
 * visuals in a `.portfolio/` folder (cover.png, screens/*.png, preview.mp4) that the sync copies here.
 */

export type Platform = "web" | "mobile" | "desktop" | "web+mobile";
export type Media = { type: "image" | "video"; src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  platform: Platform;
  /** Accent used for the generated cover when there are no screenshots yet */
  accent: string;
  description: string;
  stack: string[];
  visibility: "public" | "private";
  url?: string;
  repo?: string;
  /** "owner/name" of the GitHub repo, when its name differs from the slug or it lives on another account */
  github?: string;
  /** Browser-frame address bar text */
  address?: string;
  media: Media[];
  /** Phone-frame media, for web+mobile projects */
  mobileMedia?: Media[];
  /** A landing page a visitor can try, served from public/demos/ */
  demo?: { href: string; label: string };
};

const shots = (slug: string, files: string[], alt: string): Media[] =>
  files.map((f, i) => ({ type: "image", src: `/projects/${slug}/${f}`, alt: `${alt} — screen ${i + 1}` }));
/** Screenshots first (the first one is the card's cover), then the recorded walkthrough. */
const withVideo = (slug: string, files: string[], alt: string): Media[] => [
  ...shots(slug, files, alt),
  { type: "video", src: `/projects/${slug}/preview.mp4`, alt: `${alt} — walkthrough` },
];

/** Shown first in the Code section, in this order (slug = repo name in lower case). The rest keep their order. */
export const pinned = ["mel-homelab"];

/** Try-it landing pages, by slug: static copies in public/demos/<name>/, built from each project's repo. */
export const demos: Record<string, Project["demo"]> = {
  "mel-homelab": { href: "/demos/lezrag/index.html", label: "TRY THE LEZRAG PAGE" },
  absat: { href: "/demos/absat/index.html", label: "TRY ABSAT" },
};

export const projects: Project[] = [
  {
    slug: "absat",
    name: "Absat",
    year: "2026",
    kind: "Graduation project · Al Akhbar",
    platform: "web",
    accent: "#c9a06a",
    description:
      "A role-based platform for producing media content: admins, designers and editors share a canvas editor, templates, a media library and an AI assistant for writing, transcription and translation.",
    stack: ["Next.js", "Django REST", "MySQL", "JWT", "Konva"],
    visibility: "private",
    github: "melaynine-abdellah/absat",
    address: "absat.app/workspace",
    media: withVideo("absat", ["01-landing.jpg", "02-workspace.jpg", "03-editor.jpg", "04-video-editor.jpg", "05-transcription.jpg", "06-shorts.jpg", "07-admin-dashboard.jpg"], "Absat"),
  },
  {
    slug: "aoun",
    name: "Aoun",
    github: "melaynine-abdellah/aoun",
    year: "2025",
    kind: "Mobile app · Charity",
    platform: "mobile",
    accent: "#17cf96",
    description: "A charity app in Arabic: browse community initiatives, follow how much each one has raised and support the ones that matter to you.",
    stack: ["Flutter", "Dart"],
    visibility: "private",
    media: withVideo("aoun", ["01-home.jpg", "02-project.jpg"], "Aoun"),
  },
  {
    slug: "bankdash",
    name: "BankDash",
    github: "melaynine-abdellah/bankdash",
    year: "2025",
    kind: "Banking dashboard · Study project",
    platform: "web",
    accent: "#3b2f93",
    description: "Manage bank accounts end to end: open accounts, deposit, withdraw and transfer, with live statistics, charts and a PDF report.",
    stack: ["Spring Boot", "Thymeleaf", "Spring Data JPA", "H2", "Chart.js", "Tailwind CSS"],
    visibility: "private",
    address: "localhost:8088",
    media: withVideo("bankdash", ["01-dashboard.jpg", "02-accounts.jpg", "03-operations.jpg", "04-transfer.jpg", "05-new-account.jpg"], "BankDash"),
  },
];
