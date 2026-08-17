import { useEffect, useRef, useState } from 'react';
import { THEMES } from '@/lib/theme';
import { roundRect, drawImageCover, drawImageContain, drawArcText, fitText } from '@/lib/canvas-helpers';
import { pickTitle } from '@/lib/title-generator';

const FORMATS = {
  boarding: { w: 1080, h: 566 },
  idcard: { w: 1080, h: 1350 },
  pfp: { w: 1080, h: 1080 }
};

// Self-hosted locally (not hotlinked from hhgoa.com): that host sends no
// Access-Control-Allow-Origin header, so a cross-origin `crossOrigin="anonymous"`
// load — required to keep the canvas untainted for toBlob() export — always fails.
const ASSET_URLS = {
  hindi: '/assets/goa-hindi.svg',
  logo: '/assets/2-47.svg',
  sunrise: '/assets/sunrise.png',
  palms: '/assets/palms.png'
};

function hashString(str: string) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) + str.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h);
}

function mulberry32(seed: number) {
  let a = seed;
  return function() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function useCanvasRenderer({
  photo, name, stack, motto, format, theme: themeKey,
  photoOffsetX, photoOffsetY, photoZoom
}: any) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [assets, setAssets] = useState<Record<string, HTMLImageElement | null>>({ hindi: null, logo: null, sunrise: null, palms: null });
  const [assetsLoaded, setAssetsLoaded] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const loadImageSafe = (url: string) => {
      return new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = url;
      });
    };

    Promise.all(Object.entries(ASSET_URLS).map(async ([key, url]) => {
      const img = await loadImageSafe(url);
      return [key, img] as [string, HTMLImageElement | null];
    })).then(results => {
      if (isCancelled) return;
      const newAssets: any = {};
      results.forEach(([k, v]) => newAssets[k] = v);
      setAssets(newAssets);
      setAssetsLoaded(true);
    });

    return () => { isCancelled = true; };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const theme = THEMES[themeKey] || THEMES.cypherpunk;
    const dims = FORMATS[format as keyof typeof FORMATS] || FORMATS.pfp;
    
    if (canvas.width !== dims.w || canvas.height !== dims.h) {
      canvas.width = dims.w;
      canvas.height = dims.h;
    }

    function headingFont(t: any, weight: number, size: number) {
      return `${weight} ${size}px ${t.mono ? "'Space Mono', monospace" : "'Space Mono', monospace"}`;
    }
    function monoFont(weight: number, size: number) {
      return `${weight} ${size}px 'Space Mono', monospace`;
    }

    function drawAsset(c: CanvasRenderingContext2D, key: string, x: number, y: number, w: number, h: number, t: any, fitMode: string) {
      const img = assets[key];
      if (img) {
        c.save();
        if (fitMode === 'contain') drawImageContain(c, img, x, y, w, h);
        else drawImageCover(c, img, x, y, w, h);
        c.restore();
      }
    }

    function drawPlaceholderPhoto(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, t: any) {
      c.save();
      c.fillStyle = 'rgba(0,0,0,0.25)';
      c.fillRect(x, y, w, h);
      c.strokeStyle = t.accent;
      c.globalAlpha = 0.5;
      c.lineWidth = 2;
      c.strokeRect(x + 1, y + 1, w - 2, h - 2);
      c.globalAlpha = 1;
      c.fillStyle = t.accent;
      c.font = monoFont(700, Math.min(w, h) * 0.09);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('YOUR PHOTO', x + w / 2, y + h / 2);
      c.restore();
    }

    function drawBarcode(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seedStr: string, color: string) {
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

    function matrixOverlay(c: CanvasRenderingContext2D, w: number, h: number, t: any) {
      if (!t.mono) return;
      c.save();
      c.globalAlpha = 0.06;
      c.strokeStyle = '#00FF41';
      for (let yy = 0; yy < h; yy += 4) {
        c.beginPath(); c.moveTo(0, yy); c.lineTo(w, yy); c.stroke();
      }
      c.restore();
    }

    function punchHole(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, bgColor: string) {
      c.save();
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.fillStyle = bgColor;
      c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.4)';
      c.lineWidth = 2;
      c.stroke();
      c.restore();
    }

    function drawPerforation(c: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, t: any) {
      c.save();
      c.strokeStyle = 'rgba(0,0,0,0.35)';
      c.lineWidth = 3;
      c.setLineDash([10, 8]);
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.setLineDash([]);
      c.fillStyle = t.bg === '#000000' ? '#000000' : '#0000';
      c.restore();
    }

    function drawHologramSeal(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, t: any, label: string) {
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
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
      c.globalAlpha = 1;

      c.strokeStyle = 'rgba(255,255,255,0.6)';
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
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      drawArcText(c, 'VERIFIED BUILDER', cx, cy, r * 0.72, 0, true, `700 ${r*0.13}px 'Space Mono', monospace`, t.primary, 2, false);
      c.fillText(label || '★', cx, cy + r*0.05);
      c.restore();
    }

    function renderBoardingPass(t: any) {
      const w = dims.w, h = dims.h;
      ctx!.clearRect(0, 0, w, h);

      ctx!.fillStyle = t.bg;
      roundRect(ctx!, 0, 0, w, h, 22);
      ctx!.fill();

      const stubX = w * 0.735;

      ctx!.save();
      roundRect(ctx!, 0, 0, w, h, 22);
      ctx!.clip();
      ctx!.fillStyle = 'rgba(0,0,0,0.12)';
      ctx!.fillRect(stubX, 0, w - stubX, h);
      ctx!.restore();

      const pad = 40;
      drawAsset(ctx!, 'sunrise', pad, pad, 76, 76, t, 'contain');
      ctx!.fillStyle = t.accent;
      ctx!.textAlign = 'left';
      ctx!.textBaseline = 'alphabetic';
      ctx!.font = headingFont(t, 700, 30);
      ctx!.fillText('HH GOA 2026', pad + 90, pad + 32);
      ctx!.font = monoFont(400, 14);
      ctx!.globalAlpha = 0.75;
      ctx!.fillText('LESS NOISE. MORE SIGNAL.', pad + 90, pad + 54);
      ctx!.globalAlpha = 1;

      drawAsset(ctx!, 'logo', stubX + (w - stubX - 60)/2, pad - 4, 60, 60, t, 'contain');

      const photoX = pad, photoY = 150, photoSize = 190;
      ctx!.save();
      roundRect(ctx!, photoX, photoY, photoSize, photoSize, 14);
      ctx!.clip();
      if (photo) drawImageCover(ctx!, photo, photoX, photoY, photoSize, photoSize, photoOffsetX, photoOffsetY, photoZoom);
      else drawPlaceholderPhoto(ctx!, photoX, photoY, photoSize, photoSize, t);
      ctx!.restore();
      ctx!.strokeStyle = t.accent;
      ctx!.globalAlpha = 0.5;
      roundRect(ctx!, photoX, photoY, photoSize, photoSize, 14);
      ctx!.stroke();
      ctx!.globalAlpha = 1;

      const infoX = photoX + photoSize + 36;
      const displayName = name || 'YOUR NAME';
      const title = pickTitle(name, stack);

      ctx!.fillStyle = t.accent;
      ctx!.font = monoFont(400, 13);
      ctx!.globalAlpha = 0.65;
      ctx!.fillText('PASSENGER', infoX, photoY + 14);
      ctx!.globalAlpha = 1;
      const nameSize = fitText(ctx!, displayName.toUpperCase(), stubX - infoX - 20, 46, t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif", 700);
      ctx!.font = headingFont(t, 700, nameSize);
      ctx!.fillText(displayName.toUpperCase(), infoX, photoY + 14 + nameSize + 6);

      const rowY = photoY + 100;
      const cols = [
        ['SEAT', title],
        ['ROLE', (stack || 'Builder').toUpperCase()],
      ];
      let cx2 = infoX;
      cols.forEach(([label, val]) => {
        ctx!.font = monoFont(400, 12);
        ctx!.globalAlpha = 0.65;
        ctx!.fillText(label, cx2, rowY);
        ctx!.globalAlpha = 1;
        const vs = fitText(ctx!, val, 240, 20, t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif", 600);
        ctx!.font = headingFont(t, 600, vs);
        ctx!.fillText(val, cx2, rowY + 26);
        cx2 += 260;
      });

      ctx!.font = monoFont(400, 12);
      ctx!.globalAlpha = 0.65;
      ctx!.fillText('DATE', infoX, rowY + 66);
      ctx!.globalAlpha = 1;
      ctx!.font = headingFont(t, 600, 18);
      ctx!.fillText('28–31 OCT 2026 · GOA, INDIA', infoX, rowY + 90);

      drawBarcode(ctx!, pad, h - 60, stubX - pad*2 - 20, 34, (name||'') + (stack||''), t.accent);

      punchHole(ctx!, stubX, 0, 16, t.bg);
      punchHole(ctx!, stubX, h, 16, t.bg);
      drawPerforation(ctx!, stubX, 16, stubX, h - 16, t);

      const sx = stubX + 34;
      ctx!.fillStyle = t.accent;
      ctx!.font = monoFont(700, 13);
      ctx!.globalAlpha = 0.7;
      ctx!.fillText('BOARDING', sx, 118);
      ctx!.globalAlpha = 1;
      ctx!.font = headingFont(t, 700, 26);
      const stubName = fitText(ctx!, displayName.toUpperCase(), w - sx - 30, 26, t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif", 700);
      ctx!.font = headingFont(t, 700, stubName);
      ctx!.fillText(displayName.toUpperCase(), sx, 118 + 34);

      ctx!.font = monoFont(400, 12);
      ctx!.globalAlpha = 0.65;
      ctx!.fillText('GATE', sx, 118 + 74);
      ctx!.globalAlpha = 1;
      ctx!.font = headingFont(t, 600, 18);
      ctx!.fillText('#FrameInGoa', sx, 118 + 98);

      drawBarcode(ctx!, sx, h - 80, w - sx - 34, 40, (stack || 'goa') + 'stub', t.accent);
      ctx!.font = monoFont(400, 10);
      ctx!.globalAlpha = 0.55;
      ctx!.fillText('HHGOA2026', sx, h - 24);
      ctx!.globalAlpha = 1;

      drawAsset(ctx!, 'palms', pad, h - 140, 200, 80, t, 'contain');
      ctx!.globalAlpha = 0.9;

      matrixOverlay(ctx!, w, h, t);
    }

    function renderIDCard(t: any) {
      const w = dims.w, h = dims.h;
      ctx!.clearRect(0, 0, w, h);

      ctx!.fillStyle = t.bg;
      roundRect(ctx!, 0, 0, w, h, 28);
      ctx!.fill();

      ctx!.save();
      roundRect(ctx!, 0, 0, w, h, 28);
      ctx!.clip();
      const g = ctx!.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,0.05)');
      g.addColorStop(0.3, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx!.fillStyle = g;
      ctx!.fillRect(0, 0, w, h);
      ctx!.restore();

      ctx!.save();
      ctx!.fillStyle = 'rgba(0,0,0,0.25)';
      roundRect(ctx!, w/2 - 60, 0, 120, 50, {tl:0,tr:0,br:20,bl:20});
      ctx!.fill();
      ctx!.restore();
      punchHole(ctx!, w/2, 54, 22, t.bg);
      ctx!.save();
      ctx!.strokeStyle = t.accent;
      ctx!.globalAlpha = 0.4;
      ctx!.lineWidth = 2;
      ctx!.beginPath(); ctx!.arc(w/2, 54, 22, 0, Math.PI*2); ctx!.stroke();
      ctx!.globalAlpha = 1;
      ctx!.restore();

      const pad = 60;
      drawAsset(ctx!, 'sunrise', pad, 110, 90, 90, t, 'contain');
      ctx!.fillStyle = t.accent;
      ctx!.textAlign = 'left';
      ctx!.font = headingFont(t, 700, 34);
      ctx!.fillText('HH GOA 2026', pad + 108, 148);
      ctx!.font = monoFont(400, 16);
      ctx!.globalAlpha = 0.75;
      ctx!.fillText('BUILDER ID CARD', pad + 108, 174);
      ctx!.globalAlpha = 1;
      drawAsset(ctx!, 'logo', w - pad - 80, 110, 80, 80, t, 'contain');

      const photoW = w - pad*2, photoH = 560, photoY = 250;
      ctx!.save();
      roundRect(ctx!, pad, photoY, photoW, photoH, 24);
      ctx!.clip();
      if (photo) drawImageCover(ctx!, photo, pad, photoY, photoW, photoH, photoOffsetX, photoOffsetY, photoZoom);
      else drawPlaceholderPhoto(ctx!, pad, photoY, photoW, photoH, t);
      const pg = ctx!.createLinearGradient(0, photoY + photoH - 160, 0, photoY + photoH);
      pg.addColorStop(0, 'rgba(0,0,0,0)');
      pg.addColorStop(1, 'rgba(0,0,0,0.55)');
      ctx!.fillStyle = pg;
      ctx!.fillRect(pad, photoY + photoH - 160, photoW, 160);
      ctx!.restore();
      ctx!.strokeStyle = t.accent;
      ctx!.globalAlpha = 0.5;
      ctx!.lineWidth = 3;
      roundRect(ctx!, pad, photoY, photoW, photoH, 24);
      ctx!.stroke();
      ctx!.globalAlpha = 1;

      const displayName = name || 'YOUR NAME';
      const title = pickTitle(name, stack);
      const textY = photoY + photoH + 70;

      ctx!.fillStyle = t.accent;
      const nameSize = fitText(ctx!, displayName.toUpperCase(), photoW, 64, t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif", 700);
      ctx!.font = headingFont(t, 700, nameSize);
      ctx!.fillText(displayName.toUpperCase(), pad, textY);

      ctx!.font = monoFont(400, 22);
      ctx!.globalAlpha = 0.8;
      ctx!.fillText((stack || 'Builder').toUpperCase(), pad, textY + 40);
      ctx!.globalAlpha = 1;

      ctx!.font = headingFont(t, 600, 24);
      const tw = ctx!.measureText(title).width + 48;
      const pillY = textY + 60;
      ctx!.fillStyle = t.accent;
      roundRect(ctx!, pad, pillY, tw, 52, 26);
      ctx!.fill();
      ctx!.fillStyle = t.primary;
      ctx!.textBaseline = 'middle';
      ctx!.fillText(title, pad + 24, pillY + 27);
      ctx!.textBaseline = 'alphabetic';

      drawHologramSeal(ctx!, w - pad - 70, pillY + 26, 85, t, '✓');

      const footY = h - 110;
      ctx!.strokeStyle = t.accent;
      ctx!.globalAlpha = 0.25;
      ctx!.lineWidth = 2;
      ctx!.beginPath(); ctx!.moveTo(pad, footY - 30); ctx!.lineTo(w - pad, footY - 30); ctx!.stroke();
      ctx!.globalAlpha = 1;

      drawAsset(ctx!, 'palms', pad, footY - 10, 140, 70, t, 'contain');

      ctx!.textAlign = 'right';
      ctx!.fillStyle = t.accent;
      ctx!.font = monoFont(700, 20);
      ctx!.fillText('GOA, INDIA · 28–31 OCT 2026', w - pad, footY + 10);
      ctx!.font = monoFont(400, 16);
      ctx!.globalAlpha = 0.7;
      ctx!.fillText('#FrameInGoa', w - pad, footY + 38);
      ctx!.globalAlpha = 1;
      ctx!.textAlign = 'left';

      matrixOverlay(ctx!, w, h, t);
    }

    function renderPFP(t: any) {
      const w = dims.w, h = dims.h;
      ctx!.clearRect(0, 0, w, h);

      ctx!.fillStyle = t.bg;
      ctx!.fillRect(0, 0, w, h);

      ctx!.save();
      ctx!.globalAlpha = 0.35;
      drawAsset(ctx!, 'sunrise', w*0.5 - 260, h*0.42, 520, 380, t, 'contain');
      ctx!.restore();

      const cx = w / 2, cy = h / 2;
      const outerR = 430, ringW = 34;
      const photoR = outerR - ringW;

      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(cx, cy, outerR, 0, Math.PI*2);
      ctx!.fillStyle = t.accent;
      ctx!.fill();
      ctx!.restore();

      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(cx, cy, outerR - 10, 0, Math.PI*2);
      ctx!.strokeStyle = t.primary;
      ctx!.globalAlpha = 0.4;
      ctx!.lineWidth = 3;
      ctx!.stroke();
      ctx!.restore();

      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(cx, cy, photoR, 0, Math.PI*2);
      ctx!.clip();
      if (photo) drawImageCover(ctx!, photo, cx - photoR, cy - photoR, photoR*2, photoR*2, photoOffsetX, photoOffsetY, photoZoom);
      else drawPlaceholderPhoto(ctx!, cx - photoR, cy - photoR, photoR*2, photoR*2, t);
      ctx!.restore();

      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(cx, cy, photoR, 0, Math.PI*2);
      ctx!.strokeStyle = t.accent;
      ctx!.lineWidth = 6;
      ctx!.stroke();
      ctx!.restore();

      drawArcText(ctx!, 'HH GOA 2026 · LESS NOISE MORE SIGNAL · ', cx, cy, outerR - 16, 0, true,
        monoFont(700, 26), t.primary, 6, false);

      drawArcText(ctx!, '#FRAMEINGOA · GOA INDIA 28–31 OCT 2026 · ', cx, cy, outerR - 16, Math.PI, true,
        monoFont(700, 26), t.primary, 6, true);

      const displayName = name || 'YOUR NAME';
      const title = pickTitle(name, stack);
      ctx!.textAlign = 'center';
      const plateY = h - 46;
      ctx!.font = headingFont(t, 700, 30);
      ctx!.fillStyle = t.accent;
      const nameFit = fitText(ctx!, displayName.toUpperCase() + '  ·  ' + title, w - 200, 30, t.mono ? "'Space Mono', monospace" : "'Space Grotesk', sans-serif", 700);
      ctx!.font = headingFont(t, 700, nameFit);
      ctx!.fillText(displayName.toUpperCase() + '  ·  ' + title, cx, plateY);
      ctx!.textAlign = 'left';

      drawAsset(ctx!, 'logo', cx + photoR*0.62, cy + photoR*0.62, 64, 64, t, 'contain');

      matrixOverlay(ctx!, w, h, t);
    }

    if (format === 'boarding') renderBoardingPass(theme);
    else if (format === 'idcard') renderIDCard(theme);
    else renderPFP(theme);

  }, [photo, name, stack, motto, format, themeKey, photoOffsetX, photoOffsetY, photoZoom, assets, assetsLoaded]);

  return { canvasRef };
}
