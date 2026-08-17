import type { CanvasDims, CanvasFormat } from "./types";

export const CANVAS_FORMATS: Record<CanvasFormat, CanvasDims> = {
  boarding: { w: 1080, h: 566 },
  idcard: { w: 1080, h: 1350 },
  pfp: { w: 1080, h: 1080 },
};

// Self-hosted locally (not hotlinked from hhgoa.com): that host sends no
// Access-Control-Allow-Origin header, so a cross-origin `crossOrigin="anonymous"`
// load — required to keep the canvas untainted for toBlob() export — always fails.
export const CANVAS_ASSET_URLS = {
  hindi: "/assets/goa-hindi.svg",
  logo: "/assets/2-47.svg",
  sunrise: "/assets/sunrise.png",
  palms: "/assets/palms.png",
} as const;
