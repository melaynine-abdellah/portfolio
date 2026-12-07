import type { Project } from "@/data/projects";

const W = 900;
const H = 1125; // 4:5, the shape the decay card draws

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Splits the name into lines that fit, then picks the largest size that keeps them all inside. */
function fitName(ctx: CanvasRenderingContext2D, name: string, maxW: number) {
  const words = name.toUpperCase().split(/\s+/);
  for (let size = 170; size >= 60; size -= 4) {
    ctx.font = `800 ${size}px Rockstar, Impact, sans-serif`;
    const lines: string[] = [];
    let line = "";
    for (const w of words) {
      const t = line ? `${line} ${w}` : w;
      if (ctx.measureText(t).width > maxW && line) {
        lines.push(line);
        line = w;
      } else line = t;
    }
    lines.push(line);
    if (lines.length <= 2 && lines.every((l) => ctx.measureText(l).width <= maxW)) return { size, lines };
  }
  return { size: 60, lines: [name.toUpperCase()] };
}

/**
 * Draws a portrait cover for a project in the site's look: its accent glowing on ink, the brand grid,
 * the first screenshot framed in the middle when there is one, and the name in the display face.
 */
export async function makeCover(p: Project): Promise<string> {
  await document.fonts.load("800 100px Rockstar").catch(() => {});
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;

  const g = ctx.createRadialGradient(W * 0.72, H * 0.3, 40, W * 0.6, H * 0.4, H * 0.85);
  g.addColorStop(0, `${p.accent}cc`);
  g.addColorStop(0.45, "#141e23");
  g.addColorStop(1, "#0b1114");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 75) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 75) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }

  const shot = p.media.find((m) => m.type === "image");
  if (shot) {
    try {
      const img = await loadImage(shot.src);
      const fw = W - 140;
      const fh = Math.min(fw / (img.width / img.height), H * 0.46);
      const fx = 70;
      const fy = 170;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 50;
      ctx.shadowOffsetY = 24;
      roundRect(ctx, fx, fy, fw, fh, 14);
      ctx.fillStyle = "#0b1114";
      ctx.fill();
      ctx.restore();
      ctx.save();
      roundRect(ctx, fx, fy, fw, fh, 14);
      ctx.clip();
      const s = Math.max(fw / img.width, fh / img.height);
      ctx.drawImage(img, fx + (fw - img.width * s) / 2, fy, img.width * s, img.height * s);
      ctx.restore();
    } catch {
      /* no screenshot: the cover stands on its own */
    }
  }

  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = "500 26px 'Neo Sans', system-ui, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(p.kind.toUpperCase(), 70, 80);
  ctx.textAlign = "right";
  ctx.fillText(p.year, W - 70, 80);
  ctx.textAlign = "left";

  const { size, lines } = fitName(ctx, p.name, W - 160);
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "alphabetic";
  ctx.font = `800 ${size}px Rockstar, Impact, sans-serif`;
  ctx.transform(1, 0, -0.16, 1, 0, 0); // the site's -9° slant
  const lh = size * 0.92;
  const base = H - 110 - (lines.length - 1) * lh;
  lines.forEach((l, i) => {
    const y = base + i * lh;
    ctx.fillText(l, 70 + y * 0.16, y);
  });
  ctx.restore();

  ctx.fillStyle = p.accent;
  ctx.fillRect(70, H - 70, 90, 4);

  return c.toDataURL("image/jpeg", 0.9);
}
