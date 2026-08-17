"use client";

import { useState, useRef, useCallback } from "react";
import { useCanvasRenderer } from "@/hooks/useCanvasRenderer";
import { pickTitle } from "@/lib/title-generator";
import { BRAND } from "@/lib/theme";
import { Toast } from "@/components/hh/Toast";
import { ArchiveModal } from "@/components/hh/ArchiveModal";
import { ManifestoModal } from "@/components/hh/ManifestoModal";
import { GlowButton } from "@/components/hh/GlowButton";
import { DownloadIcon, XIcon } from "@/components/hh/Icons";

type FormatType = "pfp" | "boarding";
type ThemeKey = "cypherpunk" | "sunset" | "matrix" | "solana";

const THEMES: Record<ThemeKey, { label: string; glow: string }> = {
  cypherpunk: { label: "HH Goa Cypherpunk", glow: BRAND.yellow  },
  sunset:     { label: "Goa Sunset",        glow: "#FFD166"      },
  matrix:     { label: "Matrix Terminal",   glow: "#00FF41"      },
  solana:     { label: "Solana Multichain", glow: "#9945FF"      },
};

const FORMATS: Record<FormatType, string> = {
  pfp:      "PFP FRAME (1:1)",
  boarding: "BUILDER ID (16:9)",
};

// ── hhgoa.com brand assets ──────────────────────────────────────────────────
const ASSETS = {
  hindi: "https://hhgoa.com/assets/goa_hindi.svg",
  hackerhouse: "https://hhgoa.com/assets/Hacker%20house.png",
  logo247: "https://hhgoa.com/assets/2-47.svg",
};

// ── SFX ──────────────────────────────────────────────────────────────────────
let _audioCtx: AudioContext | null = null;
function getAC(): AudioContext {
  if (!_audioCtx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    _audioCtx = new AC();
  }
  if (_audioCtx.state === "suspended") _audioCtx.resume();
  return _audioCtx;
}
function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number, ac: AudioContext) {
  const osc = ac.createOscillator();
  const g   = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(start); osc.stop(start + dur + 0.05);
}
function playShutter(sfx: boolean) {
  if (!sfx) return;
  const ac = getAC(), t = ac.currentTime;
  tone(1200, t, 0.03, "square", 0.18, ac);
  tone(300, t + 0.04, 0.05, "square", 0.12, ac);
}
function playChime(sfx: boolean) {
  if (!sfx) return;
  const ac = getAC(), t = ac.currentTime;
  tone(523.25, t, 0.18, "sine", 0.14, ac);
  tone(659.25, t + 0.09, 0.18, "sine", 0.14, ac);
  tone(783.99, t + 0.18, 0.30, "sine", 0.15, ac);
}
function playClick(sfx: boolean) {
  if (!sfx) return;
  const ac = getAC(), t = ac.currentTime;
  tone(800, t, 0.04, "triangle", 0.10, ac);
}
function playError(sfx: boolean) {
  if (!sfx) return;
  const ac = getAC(), t = ac.currentTime;
  tone(200, t, 0.06, "sawtooth", 0.15, ac);
  tone(150, t + 0.07, 0.08, "sawtooth", 0.10, ac);
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [format, setFormat]         = useState<FormatType>("pfp");
  const [themeKey, setThemeKey]     = useState<ThemeKey>("cypherpunk");
  const [name, setName]             = useState("ANON_BUILDER");
  const [stack, setStack]           = useState("FULLSTACK");
  const [motto, setMotto]           = useState("Less Noise. More Signal.");
  const [photo, setPhoto]           = useState<HTMLImageElement | null>(null);
  const [photoOffsetX, setPhotoOffsetX] = useState(0.5);
  const [photoOffsetY, setPhotoOffsetY] = useState(0.5);
  const [photoZoom, setPhotoZoom]   = useState(1);
  const [sfx, setSfx]               = useState(true);
  const [archiveOpen, setArchiveOpen]     = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [photoLoaded, setPhotoLoaded]     = useState(false);
  const [dragActive, setDragActive]       = useState(false);
  const [toast, setToast]           = useState<string | null>(null);
  const [copyLinkDone, setCopyLinkDone]   = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const generatedTitle = pickTitle(name, stack);

  const { canvasRef } = useCanvasRenderer({
    photo, name, stack, motto,
    format: format === "pfp" ? "pfp" : "boarding",
    theme: themeKey,
    photoOffsetX, photoOffsetY, photoZoom,
  });

  const showToast = useCallback((msg: string) => setToast(msg), []);

  // ── File handler ──
  const handleFile = useCallback((file: File) => {
    const isHeic = /heic|heif/i.test(file.name) || /heic|heif/i.test(file.type);
    const loadFromBlob = (blob: Blob) => {
      const url = URL.createObjectURL(blob);
      const img = new window.Image();
      img.onload = () => {
        setPhoto(img);
        setPhotoLoaded(true);
        setPhotoOffsetX(0.5);
        setPhotoOffsetY(0.5);
        setPhotoZoom(1);
        playShutter(sfx);
        setToast("Photo loaded ✓");
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        playError(sfx);
        setToast("Could not load image — try another file.");
        URL.revokeObjectURL(url);
      };
      img.src = url;
    };
    if (isHeic && typeof (window as any).heic2any !== "undefined") {
      setToast("Converting HEIC…");
      (window as any).heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 })
        .then((c: Blob | Blob[]) => loadFromBlob(Array.isArray(c) ? c[0] : c))
        .catch(() => { playError(sfx); setToast("HEIC conversion failed — try a JPEG instead."); });
    } else {
      loadFromBlob(file);
    }
  }, [sfx]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragActive(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const triggerUpload = useCallback(() => fileInputRef.current?.click(), []);

  // ── Download ──
  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) { showToast("Generate your card first!"); return; }
    canvas.toBlob((blob) => {
      if (!blob) { showToast("Export failed — try again."); return; }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hhgoa2026-${format}-${(name || "builder").replace(/\s+/g, "_").toLowerCase()}.png`;
      a.rel = "noopener noreferrer"; // Security addition
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      playChime(sfx); setToast("Image downloaded ✓");
    }, "image/png", 1.0);
  }, [canvasRef, format, name, sfx, showToast]);

  // ── Share to X ──
  const handleShareX = useCallback(() => {
    const tweetText =
      `Just generated my Builder ID for Hacker House Goa 2026! 🌴\n` +
      `500 elite builders. Goa. 28–31 Oct 2026.\n` +
      `\n#FrameInGoa #HackerHouseGoa`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.location.href = url;
    playClick(sfx);
  }, [sfx]);

  // ── Copy link ──
  const handleCopyLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => { setCopyLinkDone(true); setTimeout(() => setCopyLinkDone(false), 2000); playClick(sfx); showToast("Link copied ✓"); })
      .catch(() => { showToast("Could not copy — try manually."); playError(sfx); });
  }, [sfx, showToast]);

  const canvasDims = format === "pfp" ? "1080×1080" : "1080×566";

  return (
    <div className="min-h-screen flex flex-col relative" style={{ backgroundColor: BRAND.greenDeep }}>

      {/* ── HEADER ── */}
      <header
        className="flex justify-between items-center w-full px-4 md:px-12 py-3 sticky top-0 z-40 backdrop-blur-sm"
        style={{
          backgroundColor: `${BRAND.greenDark}e8`,
          borderBottom: `2px solid ${BRAND.yellow}33`,
        }}
      >
        <div className="flex items-center gap-3">
          {/* 2:47 PM Studio logo from hhgoa.com */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.logo247}
            alt="2:47 PM Studio"
            className="h-7 w-auto opacity-90"
          />
          <div className="hidden md:block w-px h-5 opacity-30" style={{ backgroundColor: BRAND.yellow }} />
          <span
            className="hidden md:block font-mono text-xs font-bold uppercase tracking-widest"
            style={{ color: `${BRAND.yellow}cc` }}
          >
            Identity Generator
          </span>
        </div>

        <nav className="flex items-center gap-4 md:gap-5 font-mono text-xs uppercase font-bold tracking-widest">
          <a
            href="#live-preview"
            className="transition-colors duration-200 hidden md:block"
            style={{ color: `${BRAND.cream}80` }}
            onMouseEnter={e => (e.currentTarget.style.color = BRAND.yellow)}
            onMouseLeave={e => (e.currentTarget.style.color = `${BRAND.cream}80`)}
          >
            PREVIEW
          </a>
          <GlowButton
            onClick={() => { setArchiveOpen(true); playClick(sfx); }}
            glowColor={BRAND.pink}
            aria-haspopup="dialog"
            className="font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ color: `${BRAND.cream}80` }}
          >
            ARCHIVE
          </GlowButton>
          <GlowButton
            onClick={() => { setManifestoOpen(true); playClick(sfx); }}
            glowColor={BRAND.yellow}
            aria-haspopup="dialog"
            className="font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ color: `${BRAND.cream}80` }}
          >
            MANIFESTO
          </GlowButton>
          <GlowButton
            onClick={() => { const next = !sfx; setSfx(next); if (next) playClick(true); }}
            glowColor={BRAND.cream}
            aria-pressed={sfx}
            className="font-mono text-[10px] px-2 py-1 border font-bold uppercase tracking-widest transition-colors"
            style={{ borderColor: `${BRAND.cream}30`, backgroundColor: `${BRAND.cream}10`, color: `${BRAND.cream}cc` }}
          >
            SFX: {sfx ? "ON" : "OFF"}
          </GlowButton>
        </nav>
      </header>

      {/* ── HERO BANNER (Transparent) ── */}
      <div className="relative z-10 w-full pt-6 pb-6 md:pt-8 md:pb-8">
        {/* Sun Graphic anchored next to the text */}
        <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[350px] md:w-[500px] pointer-events-none z-0" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sun-cropped.png"
            alt=""
            className="w-full h-auto opacity-95 mix-blend-screen"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse at center bottom, black 40%, transparent 75%)",
              maskImage: "radial-gradient(ellipse at center bottom, black 40%, transparent 75%)"
            }}
          />
        </div>

        <div className="relative z-10 px-4 md:px-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          {/* Hacker House logo (the big image-based text) */}
          <div className="flex flex-row items-center md:items-end gap-3 md:gap-4 flex-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.hackerhouse}
              alt="Hacker House"
              className="h-12 md:h-20 w-auto object-left object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            {/* Goa Hindi script */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.hindi}
              alt="गोवा"
              className="h-6 md:h-10 w-auto object-left object-contain mb-1 md:mb-2"
            />
          </div>

          <div className="flex flex-col items-start md:items-end gap-1">
            <span
              className="font-mono text-xs font-bold uppercase tracking-widest px-2 py-1"
              style={{ backgroundColor: BRAND.yellow, color: BRAND.green }}
            >
              GOA, INDIA · 28–31 OCT 2026
            </span>
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: `${BRAND.cream}99` }}
            >
              Identity Generator — Build Your Badge
            </span>
          </div>
        </div>
      </div>

      {/* ── MAIN CARD ── */}
      <main className="flex-grow flex items-start justify-center py-6 px-3 md:px-6 relative z-10">
        <div
          id="live-preview"
          className="w-full max-w-5xl relative p-5 md:p-10"
          style={{
            backgroundColor: BRAND.cream,
            border: `4px solid ${BRAND.green}`,
            boxShadow: `12px 12px 0px 0px ${BRAND.black}60`,
          }}
        >
          {/* Pink corner registration marks */}
          {[["top-3 left-3","top-3 right-3","bottom-3 left-3","bottom-3 right-3"]].flat().map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-3 h-3 rounded-full`}
              style={{ backgroundColor: BRAND.pink, boxShadow: `1px 1px 0 0 ${BRAND.black}` }}
            />
          ))}

          {/* Edition sticker */}
          <div
            className="absolute top-5 right-[-8px] font-mono text-[10px] font-bold uppercase tracking-widest px-4 py-1 rotate-2 z-20"
            style={{ backgroundColor: BRAND.yellow, color: BRAND.green, border: `2px solid ${BRAND.green}`, boxShadow: `3px 3px 0 0 ${BRAND.green}` }}
          >
            HH GOA 2026
          </div>

          {/* Title row */}
          <div className="mb-6 pb-4" style={{ borderBottom: `3px solid ${BRAND.green}` }}>
            <h1
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl uppercase tracking-tighter font-black"
              style={{ color: BRAND.green }}
            >
              Identity Generator
            </h1>
            <p
              className="font-mono text-sm md:text-base font-bold mt-3 max-w-xl leading-relaxed"
              style={{ color: BRAND.green }}
            >
              Upload your photo. Personalize your card.{" "}
              Ship your HH Goa 2026 builder identity in under 30 seconds.{" "}
              <span className="font-black uppercase tracking-widest" style={{ color: BRAND.pink }}>NO LOGIN. NO SIGNUP.</span>
            </p>
          </div>

          {/* ── TWO-COLUMN ── */}
          <div className="flex flex-col md:flex-row gap-8">

            {/* LEFT: Controls */}
            <div className="w-full md:w-[440px] flex-shrink-0 flex flex-col gap-5">

              {/* Format tabs */}
              <div className="flex" style={{ border: `2px solid ${BRAND.green}` }}>
                {(Object.entries(FORMATS) as [FormatType, string][]).map(([f, label]) => (
                  <GlowButton
                    key={f}
                    onClick={() => { setFormat(f); playClick(sfx); }}
                    glowColor={BRAND.green}
                    aria-pressed={format === f}
                    className={`flex-1 py-3 font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200`}
                    style={
                      format === f
                        ? { backgroundColor: BRAND.green, color: BRAND.yellow }
                        : { backgroundColor: "transparent", color: BRAND.green }
                    }
                  >
                    {label}
                  </GlowButton>
                ))}
              </div>

              {/* Theme grid */}
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest" style={{ color: BRAND.green }}>
                  SELECT THEME PALETTE //&gt;
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.entries(THEMES) as [ThemeKey, typeof THEMES[ThemeKey]][]).map(([key, t]) => (
                    <GlowButton
                      key={key}
                      onClick={() => { setThemeKey(key); playClick(sfx); }}
                      glowColor={t.glow}
                      aria-pressed={themeKey === key}
                      className="py-3 px-4 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 text-left border-2"
                      style={
                        themeKey === key
                          ? { backgroundColor: BRAND.green, color: BRAND.yellow, borderColor: BRAND.green }
                          : { backgroundColor: "transparent", color: BRAND.green, borderColor: BRAND.green }
                      }
                    >
                      {t.label}
                    </GlowButton>
                  ))}
                </div>
              </div>

              {/* Upload zone */}
              <div
                role="button"
                tabIndex={0}
                aria-label="Upload photo"
                className="relative p-6 flex flex-col items-center justify-center gap-3 text-center cursor-pointer select-none outline-none transition-all duration-200"
                style={{
                  border: `2px dashed ${dragActive ? BRAND.pink : `${BRAND.green}80`}`,
                  backgroundColor: dragActive ? `${BRAND.pink}08` : photoLoaded ? `${BRAND.green}06` : "transparent",
                  boxShadow: dragActive ? `0 0 0 3px ${BRAND.pink}, 0 0 20px 2px ${BRAND.pink}33` : undefined,
                }}
                onDragEnter={e => { e.preventDefault(); setDragActive(true); }}
                onDragOver={e => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={e => { e.preventDefault(); setDragActive(false); }}
                onDrop={handleDrop}
                onClick={triggerUpload}
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerUpload(); }
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/jpeg,image/png,image/heic,image/heif,image/webp"
                  capture="user"
                  onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }}
                />
                <div
                  className="absolute -top-3 left-4 font-mono text-[10px] font-bold px-3 py-1 uppercase tracking-widest"
                  style={{ backgroundColor: BRAND.yellow, color: BRAND.green, border: `1px solid ${BRAND.green}40` }}
                >
                  FILE_INGEST
                </div>
                <svg
                  className="w-9 h-9 transition-colors duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: photoLoaded ? BRAND.green : `${BRAND.green}40` }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                  <circle cx="12" cy="13" r="4" strokeWidth={1.5} />
                </svg>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.green }}>
                    {photoLoaded ? "PHOTO LOADED ✓ — CLICK TO CHANGE" : "UPLOAD PHOTO (JPG, PNG, HEIC)"}
                  </p>
                  <p className="font-mono text-[10px] mt-1" style={{ color: `${BRAND.green}60` }}>
                    Drag & drop or click · Supports HEIC from iPhone
                  </p>
                </div>
              </div>

              {/* Photo sliders */}
              {photoLoaded && (
                <div
                  className="flex flex-col gap-3 p-4"
                  style={{ border: `1px solid ${BRAND.green}20`, backgroundColor: `${BRAND.green}06` }}
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: `${BRAND.green}70` }}>
                    PHOTO POSITION //&gt;
                  </p>
                  {[
                    { label: "ZOOM",  min: 50,  max: 300, val: photoZoom * 100,    set: (v: number) => setPhotoZoom(v / 100),    fmt: (v: number) => v.toFixed(0) + "%" },
                    { label: "PAN X", min: 0,   max: 100, val: photoOffsetX * 100, set: (v: number) => setPhotoOffsetX(v / 100), fmt: (v: number) => Math.round(v) + "%" },
                    { label: "PAN Y", min: 0,   max: 100, val: photoOffsetY * 100, set: (v: number) => setPhotoOffsetY(v / 100), fmt: (v: number) => Math.round(v) + "%" },
                  ].map(({ label, min, max, val, set, fmt }) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest w-12 flex-shrink-0" style={{ color: `${BRAND.green}70` }}>{label}</span>
                      <input type="range" min={min} max={max} value={val} onChange={e => set(Number(e.target.value))} className="flex-1 accent-[#0B6839]" />
                      <span className="font-mono text-[10px] w-10 text-right" style={{ color: BRAND.green }}>{fmt(val)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Builder Name */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[11px] font-bold uppercase tracking-widest" style={{ color: BRAND.green }}>
                  BUILDER_NAME //&gt;
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="ANON_BUILDER"
                  className="w-full px-4 py-3 font-mono font-bold text-base uppercase tracking-widest focus:outline-none transition-shadow duration-200"
                  style={{
                    backgroundColor: BRAND.cream,
                    color: BRAND.green,
                    border: `3px solid ${BRAND.pink}`,
                  }}
                  onFocus={e => (e.currentTarget.style.boxShadow = `0 0 0 4px ${BRAND.pink}25`)}
                  onBlur={e => (e.currentTarget.style.boxShadow = "none")}
                />
              </div>

              {/* Stack */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[11px] font-bold uppercase tracking-widest" style={{ color: BRAND.green }}>
                  STACK_ROLE //&gt;
                </label>
                <input
                  type="text"
                  value={stack}
                  onChange={e => setStack(e.target.value)}
                  placeholder="FULLSTACK"
                  className="w-full px-4 py-3 font-mono font-bold text-base uppercase tracking-widest focus:outline-none transition-shadow duration-200"
                  style={{
                    backgroundColor: BRAND.cream,
                    color: BRAND.green,
                    border: `3px solid ${BRAND.yellow}`,
                  }}
                  onFocus={e => (e.currentTarget.style.boxShadow = `0 0 0 4px ${BRAND.yellow}30`)}
                  onBlur={e => (e.currentTarget.style.boxShadow = "none")}
                />
              </div>

              {/* Algorithmic Builder Class */}
              <div
                className="px-4 py-4 flex flex-col gap-1"
                style={{ backgroundColor: BRAND.green, border: `3px solid ${BRAND.pink}` }}
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: "#14F195" }}>
                  ALGORITHMIC BUILDER CLASS:
                </span>
                <span className="font-mono font-bold text-base tracking-wide" style={{ color: BRAND.cream }}>
                  {generatedTitle}
                </span>
              </div>

              {/* Motto */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[11px] font-bold uppercase tracking-widest" style={{ color: BRAND.green }}>
                  MOTTO / QUOTE //&gt;
                </label>
                <textarea
                  value={motto}
                  onChange={e => setMotto(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 font-mono font-bold text-sm resize-none focus:outline-none transition-shadow duration-200"
                  style={{
                    backgroundColor: BRAND.cream,
                    color: BRAND.green,
                    border: `2px solid ${BRAND.green}`,
                  }}
                  onFocus={e => (e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND.green}25`)}
                  onBlur={e => (e.currentTarget.style.boxShadow = "none")}
                />
              </div>

              <div style={{ borderTop: `2px solid ${BRAND.green}20` }} />

              {/* CTA row */}
              <div className="flex flex-col sm:flex-row gap-3">
                <GlowButton
                  onClick={handleDownload}
                  glowColor={BRAND.green}
                  className="flex-1 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200 flex items-center justify-center gap-2 border-2"
                  style={{ borderColor: BRAND.green, color: BRAND.green, backgroundColor: "transparent" }}
                >
                  <DownloadIcon />
                  DOWNLOAD
                </GlowButton>
                <GlowButton
                  onClick={handleShareX}
                  glowColor={BRAND.pink}
                  className="flex-1 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-opacity duration-200 flex items-center justify-center gap-2"
                  style={{ backgroundColor: BRAND.pink, color: BRAND.white }}
                >
                  <XIcon />
                  SHARE TO X
                </GlowButton>
              </div>
            </div>

            {/* RIGHT: Canvas */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse flex-shrink-0" style={{ backgroundColor: "#00FF41" }} />
                <span className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.green }}>
                  LIVE_CANVAS_MIRROR ({canvasDims}) //
                </span>
              </div>

              {/* Canvas clickable when empty */}
              <div
                role={!photoLoaded ? "button" : undefined}
                tabIndex={!photoLoaded ? 0 : undefined}
                aria-label={!photoLoaded ? "Click to upload photo" : undefined}
                onClick={!photoLoaded ? triggerUpload : undefined}
                onKeyDown={!photoLoaded ? (e => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerUpload(); }
                }) : undefined}
                className={`relative flex items-center justify-center p-2 min-h-[240px] transition-all duration-200 ${!photoLoaded ? "cursor-pointer group" : ""}`}
                style={{
                  border: `3px dashed ${BRAND.pink}`,
                  boxShadow: `0 0 0 3px ${BRAND.pink}, 6px 6px 0 6px ${BRAND.pink}22`,
                  backgroundColor: BRAND.cream,
                }}
              >
                {!photoLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <svg
                      className="w-12 h-12 transition-colors duration-200 group-hover:scale-110"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      style={{ color: `${BRAND.green}30`, transition: "color 0.2s, transform 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = `${BRAND.pink}80`)}
                      onMouseLeave={e => (e.currentTarget.style.color = `${BRAND.green}30`)}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                      <circle cx="12" cy="13" r="4" strokeWidth={1.5} />
                    </svg>
                    <p
                      className="font-mono text-xs font-bold uppercase tracking-widest text-center px-4 transition-colors duration-200"
                      style={{ color: `${BRAND.green}50` }}
                    >
                      CLICK TO UPLOAD AND GENERATE REAL-TIME PREVIEW
                    </p>
                  </div>
                )}
                <canvas
                  ref={canvasRef}
                  className={`max-w-full max-h-[500px] object-contain transition-opacity duration-300 ${photoLoaded ? "opacity-100" : "opacity-0"}`}
                />
              </div>

              {/* Copy link */}
              <GlowButton
                onClick={handleCopyLink}
                glowColor={BRAND.green}
                className="w-full py-3 font-mono text-xs font-bold uppercase tracking-widest border-2 transition-colors duration-200 flex items-center justify-center gap-2"
                style={{ borderColor: BRAND.green, color: BRAND.green, backgroundColor: "transparent" }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                {copyLinkDone ? "LINK COPIED ✓" : "COPY PAGE LINK"}
              </GlowButton>

              {/* Credit strip */}
              <div
                className="flex items-center justify-between px-3 py-2 font-mono text-[10px] uppercase tracking-widest"
                style={{ backgroundColor: `${BRAND.green}15`, border: `1px solid ${BRAND.green}20` }}
              >
                <span style={{ color: `${BRAND.green}70` }}>A 2:47 PM Studio Production</span>
                <a
                  href="https://hhgoa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:underline"
                  style={{ color: BRAND.green }}
                >
                  hhgoa.com ↗
                </a>
              </div>
            </div>
          </div>

          {/* ── FOOTER CREDIT ── */}
          <div className="mt-16 pb-8 text-center relative z-20">
            <p className="font-mono text-sm font-bold opacity-80" style={{ color: BRAND.green }}>
              Made with ❤️ by Priyanshu Rawat 
              <span className="mx-2 opacity-50">|</span>
              <a href="https://github.com/insanityatpeak" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity" style={{ color: BRAND.green }}>GitHub</a>
              <span className="mx-2 opacity-50">|</span>
              <a href="https://www.linkedin.com/in/priyanshu-rawat-235518242/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity" style={{ color: BRAND.green }}>LinkedIn</a>
            </p>
          </div>
        </div>
      </main>

      {/* ── MODALS ── */}
      {archiveOpen   && <ArchiveModal   onClose={() => { setArchiveOpen(false);   playClick(sfx); }} />}
      {manifestoOpen && <ManifestoModal onClose={() => { setManifestoOpen(false); playClick(sfx); }} />}

      {/* ── TOAST ── */}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
