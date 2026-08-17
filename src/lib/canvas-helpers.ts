export function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number | { tl: number, tr: number, br: number, bl: number }) {
  if (typeof r === 'number') r = { tl: r, tr: r, br: r, bl: r };
  c.beginPath();
  c.moveTo(x + r.tl, y);
  c.lineTo(x + w - r.tr, y);
  c.arcTo(x + w, y, x + w, y + r.tr, r.tr);
  c.lineTo(x + w, y + h - r.br);
  c.arcTo(x + w, y + h, x + w - r.br, y + h, r.br);
  c.lineTo(x + r.bl, y + h);
  c.arcTo(x, y + h, x, y + h - r.bl, r.bl);
  c.lineTo(x, y + r.tl);
  c.arcTo(x, y, x + r.tl, y, r.tl);
  c.closePath();
}

export function drawImageCover(c: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number, offsetX: number = 0.5, offsetY: number = 0.5, zoom: number = 1) {
  if (!img) return;
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const ir = iw / ih;
  const dr = w / h;
  let sw, sh;
  if (ir > dr) { sh = ih; sw = ih * dr; }
  else { sw = iw; sh = iw / dr; }
  sw /= zoom; sh /= zoom;
  const sx = (iw - sw) * offsetX;
  const sy = (ih - sh) * offsetY;
  c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

export function drawImageContain(c: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  if (!img) return;
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const ir = iw / ih;
  const dr = w / h;
  let dw, dh;
  if (ir > dr) { dw = w; dh = w / ir; }
  else { dh = h; dw = h * ir; }
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  c.drawImage(img, dx, dy, dw, dh);
}

export function drawArcText(c: CanvasRenderingContext2D, text: string, cx: number, cy: number, radius: number, startAngle: number, clockwise: boolean, font: string, color: string, letterSpacingAdd: number, flip: boolean) {
  c.save();
  c.fillStyle = color;
  c.font = font;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  let chars = text.split('');
  if (flip) chars = chars.reverse();
  const dir = clockwise ? 1 : -1;
  let totalAngle = 0;
  const angles = chars.map(ch => {
    const w = c.measureText(ch).width + (letterSpacingAdd || 0);
    const a = w / radius;
    totalAngle += a;
    return a;
  });
  let angle = startAngle - (dir * totalAngle) / 2;
  for (let i = 0; i < chars.length; i++) {
    const a = angles[i];
    angle += (dir * a) / 2;
    const x = cx + radius * Math.sin(angle);
    const y = cy - radius * Math.cos(angle);
    c.save();
    c.translate(x, y);
    c.rotate(angle + (flip ? Math.PI : 0));
    c.fillText(chars[i], 0, 0);
    c.restore();
    angle += (dir * a) / 2;
  }
  c.restore();
}

export function fitText(c: CanvasRenderingContext2D, text: string, maxWidth: number, baseSize: number, fontFamily: string, weight: number | string = 700) {
  let size = baseSize;
  while (size > 10) {
    c.font = `${weight} ${size}px ${fontFamily}`;
    if (c.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}
