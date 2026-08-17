"use client";

import type { RefObject } from "react";
import { BRAND } from "@/lib/theme";
import { FORMAT_OPTIONS, THEME_OPTIONS, type FormatType, type ThemeKey } from "@/lib/constants";
import { GlowButton } from "@/components/hh/GlowButton";
import { DownloadIcon, XIcon } from "@/components/hh/Icons";

interface ControlsPanelProps {
  format: FormatType;
  onFormatChange: (format: FormatType) => void;
  themeKey: ThemeKey;
  onThemeChange: (theme: ThemeKey) => void;

  photoLoaded: boolean;
  dragActive: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDragEnter: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onUploadClick: () => void;

  photoOffsetX: number;
  setPhotoOffsetX: (v: number) => void;
  photoOffsetY: number;
  setPhotoOffsetY: (v: number) => void;
  photoZoom: number;
  setPhotoZoom: (v: number) => void;

  name: string;
  setName: (v: string) => void;
  stack: string;
  setStack: (v: string) => void;
  motto: string;
  setMotto: (v: string) => void;
  generatedTitle: string;

  onDownload: () => void;
  onShareX: () => void;
}

export function ControlsPanel({
  format, onFormatChange, themeKey, onThemeChange,
  photoLoaded, dragActive, fileInputRef, onFileInputChange, onDragEnter, onDragOver, onDragLeave, onDrop, onUploadClick,
  photoOffsetX, setPhotoOffsetX, photoOffsetY, setPhotoOffsetY, photoZoom, setPhotoZoom,
  name, setName, stack, setStack, motto, setMotto, generatedTitle,
  onDownload, onShareX,
}: ControlsPanelProps) {
  const positionSliders = [
    { label: "ZOOM", min: 50, max: 300, val: photoZoom * 100, set: (v: number) => setPhotoZoom(v / 100), fmt: (v: number) => v.toFixed(0) + "%" },
    { label: "PAN X", min: 0, max: 100, val: photoOffsetX * 100, set: (v: number) => setPhotoOffsetX(v / 100), fmt: (v: number) => Math.round(v) + "%" },
    { label: "PAN Y", min: 0, max: 100, val: photoOffsetY * 100, set: (v: number) => setPhotoOffsetY(v / 100), fmt: (v: number) => Math.round(v) + "%" },
  ];

  return (
    <div className="w-full md:w-[440px] flex-shrink-0 flex flex-col gap-5">

      {/* Format tabs */}
      <div className="flex" style={{ border: `2px solid ${BRAND.green}` }}>
        {(Object.entries(FORMAT_OPTIONS) as [FormatType, string][]).map(([f, label]) => (
          <GlowButton
            key={f}
            onClick={() => onFormatChange(f)}
            glowColor={BRAND.green}
            aria-pressed={format === f}
            className="flex-1 py-3 font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200"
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
          {(Object.entries(THEME_OPTIONS) as [ThemeKey, typeof THEME_OPTIONS[ThemeKey]][]).map(([key, t]) => (
            <GlowButton
              key={key}
              onClick={() => onThemeChange(key)}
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
        onDragEnter={onDragEnter}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={onUploadClick}
        onKeyDown={e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onUploadClick(); }
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/jpeg,image/png,image/heic,image/heif,image/webp"
          capture="user"
          onChange={onFileInputChange}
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
          {positionSliders.map(({ label, min, max, val, set, fmt }) => (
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
          onClick={onDownload}
          glowColor={BRAND.green}
          className="flex-1 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200 flex items-center justify-center gap-2 border-2"
          style={{ borderColor: BRAND.green, color: BRAND.green, backgroundColor: "transparent" }}
        >
          <DownloadIcon />
          DOWNLOAD
        </GlowButton>
        <GlowButton
          onClick={onShareX}
          glowColor={BRAND.pink}
          className="flex-1 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-opacity duration-200 flex items-center justify-center gap-2"
          style={{ backgroundColor: BRAND.pink, color: BRAND.white }}
        >
          <XIcon />
          SHARE TO X
        </GlowButton>
      </div>
    </div>
  );
}
