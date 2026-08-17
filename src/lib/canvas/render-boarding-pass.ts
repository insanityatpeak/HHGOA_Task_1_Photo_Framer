import { roundRect, drawImageCover, fitText } from "@/lib/canvas-helpers";
import { pickTitle } from "@/lib/title-generator";
import type { CanvasDims, RenderContext } from "./types";
import { drawAsset, drawBarcode, drawPerforation, drawPlaceholderPhoto, headingFont, matrixOverlay, monoFont, punchHole } from "./primitives";

export function renderBoardingPass(rc: RenderContext, dims: CanvasDims) {
  const { ctx, theme: t, assets, photo, name, stack, photoOffsetX, photoOffsetY, photoZoom } = rc;
  const w = dims.w, h = dims.h;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = t.bg;
  roundRect(ctx, 0, 0, w, h, 22);
  ctx.fill();

  const stubX = w * 0.735;

  ctx.save();
  roundRect(ctx, 0, 0, w, h, 22);
  ctx.clip();
  ctx.fillStyle = "rgba(0,0,0,0.12)";
  ctx.fillRect(stubX, 0, w - stubX, h);
  ctx.restore();

  const pad = 40;
  drawAsset(ctx, assets, "sunrise", pad, pad, 76, 76, "contain");
  ctx.fillStyle = t.accent;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = headingFont(700, 30);
  ctx.fillText("HH GOA 2026", pad + 90, pad + 32);
  ctx.font = monoFont(400, 14);
  ctx.globalAlpha = 0.75;
  ctx.fillText("LESS NOISE. MORE SIGNAL.", pad + 90, pad + 54);
  ctx.globalAlpha = 1;

  drawAsset(ctx, assets, "logo", stubX + (w - stubX - 60) / 2, pad - 4, 60, 60, "contain");

  const photoX = pad, photoY = 150, photoSize = 190;
  ctx.save();
  roundRect(ctx, photoX, photoY, photoSize, photoSize, 14);
  ctx.clip();
  if (photo) drawImageCover(ctx, photo, photoX, photoY, photoSize, photoSize, photoOffsetX, photoOffsetY, photoZoom);
  else drawPlaceholderPhoto(ctx, photoX, photoY, photoSize, photoSize, t);
  ctx.restore();
  ctx.strokeStyle = t.accent;
  ctx.globalAlpha = 0.5;
  roundRect(ctx, photoX, photoY, photoSize, photoSize, 14);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const infoX = photoX + photoSize + 36;
  const displayName = name || "YOUR NAME";
  const title = pickTitle(name, stack);
  const bodyFontFamily = t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif";

  ctx.fillStyle = t.accent;
  ctx.font = monoFont(400, 13);
  ctx.globalAlpha = 0.65;
  ctx.fillText("PASSENGER", infoX, photoY + 14);
  ctx.globalAlpha = 1;
  const nameSize = fitText(ctx, displayName.toUpperCase(), stubX - infoX - 20, 46, bodyFontFamily, 700);
  ctx.font = headingFont(700, nameSize);
  ctx.fillText(displayName.toUpperCase(), infoX, photoY + 14 + nameSize + 6);

  const rowY = photoY + 100;
  const cols: [string, string][] = [
    ["SEAT", title],
    ["ROLE", (stack || "Builder").toUpperCase()],
  ];
  let cx2 = infoX;
  cols.forEach(([label, val]) => {
    ctx.font = monoFont(400, 12);
    ctx.globalAlpha = 0.65;
    ctx.fillText(label, cx2, rowY);
    ctx.globalAlpha = 1;
    const vs = fitText(ctx, val, 240, 20, bodyFontFamily, 600);
    ctx.font = headingFont(600, vs);
    ctx.fillText(val, cx2, rowY + 26);
    cx2 += 260;
  });

  ctx.font = monoFont(400, 12);
  ctx.globalAlpha = 0.65;
  ctx.fillText("DATE", infoX, rowY + 66);
  ctx.globalAlpha = 1;
  ctx.font = headingFont(600, 18);
  ctx.fillText("28–31 OCT 2026 · GOA, INDIA", infoX, rowY + 90);

  drawBarcode(ctx, pad, h - 60, stubX - pad * 2 - 20, 34, (name || "") + (stack || ""), t.accent);

  punchHole(ctx, stubX, 0, 16, t.bg);
  punchHole(ctx, stubX, h, 16, t.bg);
  drawPerforation(ctx, stubX, 16, stubX, h - 16);

  const sx = stubX + 34;
  ctx.fillStyle = t.accent;
  ctx.font = monoFont(700, 13);
  ctx.globalAlpha = 0.7;
  ctx.fillText("BOARDING", sx, 118);
  ctx.globalAlpha = 1;
  const stubName = fitText(ctx, displayName.toUpperCase(), w - sx - 30, 26, bodyFontFamily, 700);
  ctx.font = headingFont(700, stubName);
  ctx.fillText(displayName.toUpperCase(), sx, 118 + 34);

  ctx.font = monoFont(400, 12);
  ctx.globalAlpha = 0.65;
  ctx.fillText("GATE", sx, 118 + 74);
  ctx.globalAlpha = 1;
  ctx.font = headingFont(600, 18);
  ctx.fillText("#FrameInGoa", sx, 118 + 98);

  drawBarcode(ctx, sx, h - 80, w - sx - 34, 40, (stack || "goa") + "stub", t.accent);
  ctx.font = monoFont(400, 10);
  ctx.globalAlpha = 0.55;
  ctx.fillText("HHGOA2026", sx, h - 24);
  ctx.globalAlpha = 1;

  drawAsset(ctx, assets, "palms", pad, h - 140, 200, 80, "contain");
  ctx.globalAlpha = 0.9;

  matrixOverlay(ctx, w, h, t);
}
