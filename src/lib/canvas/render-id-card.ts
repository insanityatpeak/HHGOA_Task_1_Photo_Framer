import { roundRect, drawImageCover, fitText } from "@/lib/canvas-helpers";
import { pickTitle } from "@/lib/title-generator";
import type { CanvasDims, RenderContext } from "./types";
import { drawAsset, drawHologramSeal, drawPlaceholderPhoto, headingFont, matrixOverlay, monoFont, punchHole } from "./primitives";

export function renderIDCard(rc: RenderContext, dims: CanvasDims) {
  const { ctx, theme: t, assets, photo, name, stack, photoOffsetX, photoOffsetY, photoZoom } = rc;
  const w = dims.w, h = dims.h;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = t.bg;
  roundRect(ctx, 0, 0, w, h, 28);
  ctx.fill();

  ctx.save();
  roundRect(ctx, 0, 0, w, h, 28);
  ctx.clip();
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "rgba(255,255,255,0.05)");
  g.addColorStop(0.3, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(0,0,0,0.2)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  roundRect(ctx, w / 2 - 60, 0, 120, 50, { tl: 0, tr: 0, br: 20, bl: 20 });
  ctx.fill();
  ctx.restore();
  punchHole(ctx, w / 2, 54, 22, t.bg);
  ctx.save();
  ctx.strokeStyle = t.accent;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w / 2, 54, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.restore();

  const pad = 60;
  drawAsset(ctx, assets, "sunrise", pad, 110, 90, 90, "contain");
  ctx.fillStyle = t.accent;
  ctx.textAlign = "left";
  ctx.font = headingFont(700, 34);
  ctx.fillText("HH GOA 2026", pad + 108, 148);
  ctx.font = monoFont(400, 16);
  ctx.globalAlpha = 0.75;
  ctx.fillText("BUILDER ID CARD", pad + 108, 174);
  ctx.globalAlpha = 1;
  drawAsset(ctx, assets, "logo", w - pad - 80, 110, 80, 80, "contain");

  const photoW = w - pad * 2, photoH = 560, photoY = 250;
  ctx.save();
  roundRect(ctx, pad, photoY, photoW, photoH, 24);
  ctx.clip();
  if (photo) drawImageCover(ctx, photo, pad, photoY, photoW, photoH, photoOffsetX, photoOffsetY, photoZoom);
  else drawPlaceholderPhoto(ctx, pad, photoY, photoW, photoH, t);
  const pg = ctx.createLinearGradient(0, photoY + photoH - 160, 0, photoY + photoH);
  pg.addColorStop(0, "rgba(0,0,0,0)");
  pg.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = pg;
  ctx.fillRect(pad, photoY + photoH - 160, photoW, 160);
  ctx.restore();
  ctx.strokeStyle = t.accent;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 3;
  roundRect(ctx, pad, photoY, photoW, photoH, 24);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const displayName = name || "YOUR NAME";
  const title = pickTitle(name, stack);
  const textY = photoY + photoH + 70;
  const bodyFontFamily = t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif";

  ctx.fillStyle = t.accent;
  const nameSize = fitText(ctx, displayName.toUpperCase(), photoW, 64, bodyFontFamily, 700);
  ctx.font = headingFont(700, nameSize);
  ctx.fillText(displayName.toUpperCase(), pad, textY);

  ctx.font = monoFont(400, 22);
  ctx.globalAlpha = 0.8;
  ctx.fillText((stack || "Builder").toUpperCase(), pad, textY + 40);
  ctx.globalAlpha = 1;

  ctx.font = headingFont(600, 24);
  const tw = ctx.measureText(title).width + 48;
  const pillY = textY + 60;
  ctx.fillStyle = t.accent;
  roundRect(ctx, pad, pillY, tw, 52, 26);
  ctx.fill();
  ctx.fillStyle = t.primary;
  ctx.textBaseline = "middle";
  ctx.fillText(title, pad + 24, pillY + 27);
  ctx.textBaseline = "alphabetic";

  drawHologramSeal(ctx, w - pad - 70, pillY + 26, 85, t, "✓");

  const footY = h - 110;
  ctx.strokeStyle = t.accent;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, footY - 30);
  ctx.lineTo(w - pad, footY - 30);
  ctx.stroke();
  ctx.globalAlpha = 1;

  drawAsset(ctx, assets, "palms", pad, footY - 10, 140, 70, "contain");

  ctx.textAlign = "right";
  ctx.fillStyle = t.accent;
  ctx.font = monoFont(700, 20);
  ctx.fillText("GOA, INDIA · 28–31 OCT 2026", w - pad, footY + 10);
  ctx.font = monoFont(400, 16);
  ctx.globalAlpha = 0.7;
  ctx.fillText("#FrameInGoa", w - pad, footY + 38);
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";

  matrixOverlay(ctx, w, h, t);
}
