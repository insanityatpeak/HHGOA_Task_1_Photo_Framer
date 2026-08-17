import type { ThemeDef } from "@/lib/theme";
import { drawArcText, drawImageContain, drawImageCover } from "@/lib/canvas-helpers";
import { mulberry32, hashString } from "./rng";
import type { CanvasAssetKey, CanvasAssets } from "./types";

export function headingFont(weight: number, size: number) {
  return `${weight} ${size}px 'Space Mono', monospace`;
}

export function monoFont(weight: number, size: number) {
  return `${weight} ${size}px 'Space Mono', monospace`;
}

export function drawAsset(
  c: CanvasRenderingContext2D,
  assets: CanvasAssets,
  key: CanvasAssetKey,
  x: number,
  y: number,
  w: number,
  h: number,
  fitMode: "contain" | "cover"
) {
  const img = assets[key];
  if (!img) return;
  c.save();
  if (fitMode === "contain") drawImageContain(c, img, x, y, w, h);
  else drawImageCover(c, img, x, y, w, h);
  c.restore();
}

export function drawPlaceholderPhoto(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, t: ThemeDef) {
  c.save();
  c.fillStyle = "rgba(0,0,0,0.25)";
  c.fillRect(x, y, w, h);
  c.strokeStyle = t.accent;
  c.globalAlpha = 0.5;
  c.lineWidth = 2;
  c.strokeRect(x + 1, y + 1, w - 2, h - 2);
  c.globalAlpha = 1;
  c.fillStyle = t.accent;
  c.font = monoFont(700, Math.min(w, h) * 0.09);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("YOUR PHOTO", x + w / 2, y + h / 2);
  c.restore();
}

export function drawBarcode(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seedStr: string, color: string) {
  const rand = mulberry32(hashString(seedStr));
  c.save();
  c.fillStyle = color;
  let cx = x;
  while (cx < x + w) {
    const bw = 1 + Math.floor(rand() * 4);
    if (rand() > 0.4) c.fillRect(cx, y, bw, h);
    cx += bw + 1;
  }
  c.restore();
}

export function matrixOverlay(c: CanvasRenderingContext2D, w: number, h: number, t: ThemeDef) {
  if (!t.mono) return;
  c.save();
  c.globalAlpha = 0.06;
  c.strokeStyle = "#00FF41";
  for (let yy = 0; yy < h; yy += 4) {
    c.beginPath();
    c.moveTo(0, yy);
    c.lineTo(w, yy);
    c.stroke();
  }
  c.restore();
}

export function punchHole(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, bgColor: string) {
  c.save();
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fillStyle = bgColor;
  c.fill();
  c.strokeStyle = "rgba(0,0,0,0.4)";
  c.lineWidth = 2;
  c.stroke();
  c.restore();
}

export function drawPerforation(c: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
  c.save();
  c.strokeStyle = "rgba(0,0,0,0.35)";
  c.lineWidth = 3;
  c.setLineDash([10, 8]);
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
  c.setLineDash([]);
  c.restore();
}

export function drawHologramSeal(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, t: ThemeDef, label: string) {
  c.save();
  const grad = c.createConicGradient ? c.createConicGradient(0, cx, cy) : null;
  if (grad) {
    grad.addColorStop(0, t.accent);
    grad.addColorStop(0.25, t.accent2);
    grad.addColorStop(0.5, t.accent);
    grad.addColorStop(0.75, t.accent2);
    grad.addColorStop(1, t.accent);
    c.fillStyle = grad;
  } else {
    c.fillStyle = t.accent;
  }
  c.globalAlpha = 0.9;
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;

  c.strokeStyle = "rgba(255,255,255,0.6)";
  c.lineWidth = 1.5;
  for (let i = 0; i < 10; i++) {
    c.beginPath();
    c.arc(cx, cy, r * (0.2 + i * 0.08), 0, Math.PI * 2);
    c.globalAlpha = 0.15;
    c.stroke();
  }
  c.globalAlpha = 1;

  c.fillStyle = t.primary;
  c.font = `700 ${r * 0.16}px 'Space Mono', monospace`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  drawArcText(c, "VERIFIED BUILDER", cx, cy, r * 0.72, 0, true, `700 ${r * 0.13}px 'Space Mono', monospace`, t.primary, 2, false);
  c.fillText(label || "★", cx, cy + r * 0.05);
  c.restore();
}
