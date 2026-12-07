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
};

const shots = (slug: string, files: string[], alt: string): Media[] =>
  files.map((f, i) => ({ type: "image", src: `/projects/${slug}/${f}`, alt: `${alt} — screen ${i + 1}` }));

/** Shown first in the Code section, in this order (slug = repo name in lower case). The rest keep their order. */
export const pinned = ["mel-homelab"];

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
    media: [],
  },
  {
    slug: "aoun",
    name: "Aoun",
    github: "Mel-Design-rim/aoun_dev",
    year: "2025",
    kind: "Marketplace · Web + mobile",
    platform: "web+mobile",
    accent: "#3f8f7a",
    description: "A marketplace connecting people with local craftsmen, on the web and on mobile.",
    stack: ["Spring Boot", "React", "React Native", "Expo", "MySQL"],
    visibility: "private",
    media: [],
    mobileMedia: [],
  },
  {
    slug: "do-it",
    name: "do-it",
    year: "2025",
    kind: "macOS app",
    platform: "desktop",
    accent: "#6b7cff",
    description: "Tasks on a Kanban board, a Pomodoro timer and a menu bar companion — a native macOS app.",
    stack: ["SwiftUI", "SwiftData"],
    visibility: "private",
    media: [],
  },
];
