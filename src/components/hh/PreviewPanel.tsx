"use client";

import type { RefObject } from "react";
import { BRAND } from "@/lib/theme";
import { GlowButton } from "@/components/hh/GlowButton";

interface PreviewPanelProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  canvasDims: string;
  photoLoaded: boolean;
  onUploadClick: () => void;
  copyLinkDone: boolean;
  onCopyLink: () => void;
}

export function PreviewPanel({ canvasRef, canvasDims, photoLoaded, onUploadClick, copyLinkDone, onCopyLink }: PreviewPanelProps) {
  return (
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
        onClick={!photoLoaded ? onUploadClick : undefined}
        onKeyDown={!photoLoaded ? (e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onUploadClick(); }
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
        onClick={onCopyLink}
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
  );
}
