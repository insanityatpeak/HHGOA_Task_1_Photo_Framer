import { useEffect, useRef, useState } from "react";
import { THEMES } from "@/lib/theme";
import { CANVAS_ASSET_URLS, CANVAS_FORMATS } from "@/lib/canvas/constants";
import { renderBoardingPass } from "@/lib/canvas/render-boarding-pass";
import { renderIDCard } from "@/lib/canvas/render-id-card";
import { renderPFP } from "@/lib/canvas/render-pfp";
import type { CanvasAssetKey, CanvasAssets, UseCanvasRendererParams } from "@/lib/canvas/types";

function loadImageSafe(url: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export function useCanvasRenderer({
  photo, name, stack, motto, format, theme: themeKey,
  photoOffsetX, photoOffsetY, photoZoom,
}: UseCanvasRendererParams) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [assets, setAssets] = useState<CanvasAssets>({ hindi: null, logo: null, sunrise: null, palms: null });

  useEffect(() => {
    let isCancelled = false;

    Promise.all(
      (Object.entries(CANVAS_ASSET_URLS) as [CanvasAssetKey, string][]).map(async ([key, url]) => {
        const img = await loadImageSafe(url);
        return [key, img] as const;
      })
    ).then((results) => {
      if (isCancelled) return;
      setAssets(Object.fromEntries(results) as CanvasAssets);
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const theme = THEMES[themeKey] || THEMES.cypherpunk;
    const dims = CANVAS_FORMATS[format] || CANVAS_FORMATS.pfp;

    if (canvas.width !== dims.w || canvas.height !== dims.h) {
      canvas.width = dims.w;
      canvas.height = dims.h;
    }

    const renderContext = { ctx, theme, assets, photo, name, stack, motto, photoOffsetX, photoOffsetY, photoZoom };

    if (format === "boarding") renderBoardingPass(renderContext, dims);
    else if (format === "idcard") renderIDCard(renderContext, dims);
    else renderPFP(renderContext, dims);
  }, [photo, name, stack, motto, format, themeKey, photoOffsetX, photoOffsetY, photoZoom, assets]);

  return { canvasRef };
}
