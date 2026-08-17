import { drawImageCover, drawArcText, fitText } from "@/lib/canvas-helpers";
import { pickTitle } from "@/lib/title-generator";
import type { CanvasDims, RenderContext } from "./types";
import { drawAsset, drawPlaceholderPhoto, headingFont, matrixOverlay, monoFont } from "./primitives";

export function renderPFP(rc: RenderContext, dims: CanvasDims) {
  const { ctx, theme: t, assets, photo, name, stack, photoOffsetX, photoOffsetY, photoZoom } = rc;
  const w = dims.w, h = dims.h;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalAlpha = 0.35;
  drawAsset(ctx, assets, "sunrise", w * 0.5 - 260, h * 0.42, 520, 380, "contain");
  ctx.restore();

  const cx = w / 2, cy = h / 2;
  const outerR = 430, ringW = 34;
  const photoR = outerR - ringW;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fillStyle = t.accent;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 10, 0, Math.PI * 2);
  ctx.strokeStyle = t.primary;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, photoR, 0, Math.PI * 2);
  ctx.clip();
  if (photo) drawImageCover(ctx, photo, cx - photoR, cy - photoR, photoR * 2, photoR * 2, photoOffsetX, photoOffsetY, photoZoom);
  else drawPlaceholderPhoto(ctx, cx - photoR, cy - photoR, photoR * 2, photoR * 2, t);
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, photoR, 0, Math.PI * 2);
  ctx.strokeStyle = t.accent;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();

  drawArcText(ctx, "HH GOA 2026 · LESS NOISE MORE SIGNAL · ", cx, cy, outerR - 16, 0, true, monoFont(700, 26), t.primary, 6, false);

  drawArcText(ctx, "#FRAMEINGOA · GOA INDIA 28–31 OCT 2026 · ", cx, cy, outerR - 16, Math.PI, true, monoFont(700, 26), t.primary, 6, true);

  const displayName = name || "YOUR NAME";
  const title = pickTitle(name, stack);
  const bodyFontFamily = t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  const plateY = h - 46;
  ctx.font = headingFont(700, 30);
  ctx.fillStyle = t.accent;
  const plateText = displayName.toUpperCase() + "  ·  " + title;
  const nameFit = fitText(ctx, plateText, w - 200, 30, bodyFontFamily, 700);
  ctx.font = headingFont(700, nameFit);
  ctx.fillText(plateText, cx, plateY);
  ctx.textAlign = "left";

  drawAsset(ctx, assets, "logo", cx + photoR * 0.62, cy + photoR * 0.62, 64, 64, "contain");

  matrixOverlay(ctx, w, h, t);
}
