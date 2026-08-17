import type { ThemeDef } from "@/lib/theme";

export type CanvasFormat = "pfp" | "boarding" | "idcard";

export type CanvasAssetKey = "hindi" | "logo" | "sunrise" | "palms";
export type CanvasAssets = Record<CanvasAssetKey, HTMLImageElement | null>;

export interface CanvasDims {
  w: number;
  h: number;
}

export interface RenderContext {
  ctx: CanvasRenderingContext2D;
  theme: ThemeDef;
  assets: CanvasAssets;
  photo: HTMLImageElement | null;
  name: string;
  stack: string;
  motto: string;
  photoOffsetX: number;
  photoOffsetY: number;
  photoZoom: number;
}

export interface UseCanvasRendererParams {
  photo: HTMLImageElement | null;
  name: string;
  stack: string;
  motto: string;
  format: CanvasFormat;
  theme: string;
  photoOffsetX: number;
  photoOffsetY: number;
  photoZoom: number;
}
