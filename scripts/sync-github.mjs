#!/usr/bin/env node
/**
 * Daily GitHub sync: reads the account's repositories and writes src/data/github.json,
 * which the Code section merges with src/data/projects.ts.
 *
 *  - Public repos: name, description, tech (languages + topics), link, year, and a cover image
 *    downloaded into public/projects/<slug>/ (from the repo's .portfolio/cover.* or the first
 *    image in its README).
 *  - Private repos (only with a token): name, description and tech. Never a link, never code.
 *
 * Token: GITHUB_TOKEN in the environment or in .env.local — a fine-grained, read-only token
 * (Metadata + Contents read). It stays on the machine that runs this script; nothing reaches
 * the browser. Without a token only public repos are read.
 *
 * Usage: npm run sync:github         (keeps the old file and exits 0 if GitHub is unreachable)
 *        npm run sync:github -- --strict   (exits 1 on any error)
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ACCOUNT = "melaynine-abdellah";
/** Repos never shown, by name (case-insensitive). */
const EXCLUDE = new Set([ACCOUNT, "sentiment", "sentiment-analyzer", "my-projects", "absat-landing"].map((s) => s.toLowerCase()));
/** Forks are skipped unless listed here. */
const INCLUDE_FORKS = new Set([].map((s) => s.toLowerCase()));
/**
 * Repos on other accounts (the old Mel-Design-rim one) to read as well, as "owner/name".
 * They are only linked to a project of src/data/projects.ts that names them in its `github` field.
 */
const EXTRA_REPOS = [];
/** How many languages to keep per repo, largest first. */
const MAX_LANGS = 4;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/data/github.json");
const PUBLIC = join(ROOT, "public");
const strict = process.argv.includes("--strict");

async function loadToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  const env = join(ROOT, ".env.local");
  if (!existsSync(env)) return undefined;
  const m = (await readFile(env, "utf8")).match(/^\s*GITHUB_TOKEN\s*=\s*["']?([^"'\s]+)/m);
  return m?.[1];
}

const token = await loadToken();
const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "portfolio-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub ${res.status} on ${path}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function listRepos() {
  const all = [];
  for (let page = 1; ; page++) {
    // With a token the owner's private repos are included; without one, public only.
    const path = token
      ? `/user/repos?affiliation=owner&visibility=all&per_page=100&page=${page}`
      : `/users/${ACCOUNT}/repos?type=owner&per_page=100&page=${page}`;
    const batch = await gh(path);
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all.filter((r) => r.owner?.login?.toLowerCase() === ACCOUNT.toLowerCase());
}

async function tech(repo) {
  const langs = await gh(`/repos/${repo.full_name}/languages`).catch(() => ({}));
  const top = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, MAX_LANGS).map(([l]) => l);
  const seen = new Set(top.map((t) => t.toLowerCase()));
  const topics = (repo.topics ?? []).filter((t) => !seen.has(t.toLowerCase()) && !t.startsWith("portfolio"));
  return [...top, ...topics];
}

const IMG_EXT = [".png", ".jpg", ".jpeg", ".webp", ".gif"];
const BADGE = /shields\.io|badge|badgen|github\.com\/.*\/workflows|vercel\.com\/button|codecov|travis-ci/i;

/** The repo's chosen cover: .portfolio/cover.*, else the first real image in the README. */
async function findImage(repo) {
  const raw = (p) => `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${p}`;
  const folder = await gh(`/repos/${repo.full_name}/contents/.portfolio`).catch(() => null);
  const cover = Array.isArray(folder) && folder.find((f) => /^cover\.(png|jpe?g|webp|gif)$/i.test(f.name));
  if (cover) return raw(cover.path);

  const readme = await gh(`/repos/${repo.full_name}/readme`).catch(() => null);
  if (!readme?.content) return undefined;
  const md = Buffer.from(readme.content, "base64").toString("utf8");
  const srcs = [...md.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)>?[^)]*\)|<img[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1] ?? m[2]);
  const base = readme.path.includes("/") ? readme.path.slice(0, readme.path.lastIndexOf("/") + 1) : "";
  for (const src of srcs) {
    if (BADGE.test(src) || src.endsWith(".svg")) continue;
    if (/^https?:\/\//.test(src)) {
      // github.com/<repo>/blob/<branch>/<file> → raw file
      return src.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\//, "https://raw.githubusercontent.com/$1/");
    }
    return raw(join(base, src.replace(/^\.?\//, "")));
  }
  return undefined;
}

/** Downloads the image into public/projects/<slug>/ so the site never depends on GitHub at runtime. */
async function saveImage(url, slug) {
  const res = await fetch(url, { headers: { "User-Agent": "portfolio-sync" } });
  if (!res.ok) return undefined;
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/") || type.includes("svg")) return undefined;
  let ext = extname(new URL(url).pathname).toLowerCase();
  if (!IMG_EXT.includes(ext)) ext = "." + (type.split("/")[1] === "jpeg" ? "jpg" : type.split("/")[1]);
  const dir = join(PUBLIC, "projects", slug);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, `github-cover${ext}`), Buffer.from(await res.arrayBuffer()));
  return `/projects/${slug}/github-cover${ext}`;
}

async function main() {
  const repos = (await listRepos())
    .filter((r) => !EXCLUDE.has(r.name.toLowerCase()))
    .filter((r) => !r.archived)
    .filter((r) => !r.fork || INCLUDE_FORKS.has(r.name.toLowerCase()))
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));

  for (const full of EXTRA_REPOS) {
    const r = await gh(`/repos/${full}`).catch((e) => console.warn(`  skipped ${full}: ${e.message}`));
    if (r) repos.push(r);
  }

  const out = [];
  for (const r of repos) {
    const isPublic = !r.private;
    const entry = {
      name: r.name,
      fullName: r.full_name,
      description: r.description ?? undefined,
      tech: await tech(r),
      visibility: isPublic ? "public" : "private",
      year: r.created_at?.slice(0, 4),
    };
    if (isPublic) {
      entry.url = r.html_url;
      const img = await findImage(r).catch(() => undefined);
      const saved = img && (await saveImage(img, r.name.toLowerCase().replace(/_/g, "-")).catch(() => undefined));
      if (saved) entry.image = saved;
    }
    out.push(entry);
    console.log(`  ${isPublic ? "public " : "private"}  ${r.name}${entry.image ? "  (+cover)" : ""}`);
  }

  // Without a token private repos are invisible: keep the ones a run with a token found before.
  if (!token && existsSync(OUT)) {
    const prev = JSON.parse(await readFile(OUT, "utf8"));
    for (const r of prev.repos ?? []) if (r.visibility === "private" && !out.some((o) => o.name === r.name)) out.push(r);
  }
  const data = { account: ACCOUNT, updatedAt: new Date().toISOString(), repos: out };
  await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  console.log(`GitHub sync: ${out.length} repo(s) written to src/data/github.json${token ? "" : " (no token: public repos only)"}.`);
}

main().catch((err) => {
  console.warn(`GitHub sync failed — keeping the previous github.json.\n  ${err.message}`);
  process.exit(strict ? 1 : 0);
});
