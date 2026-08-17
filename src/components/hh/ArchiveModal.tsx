"use client";

import { useEffect } from "react";
import { BRAND } from "@/lib/theme";

export function ArchiveModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-modal-title"
        className="w-full max-w-2xl relative max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: BRAND.cream, border: `4px solid ${BRAND.pink}`, boxShadow: `8px 8px 0 0 ${BRAND.pink}` }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header stripe */}
        <div className="px-8 pt-8 pb-4" style={{ borderBottom: `3px solid ${BRAND.green}` }}>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 font-mono text-xs px-3 py-1 uppercase tracking-widest transition-opacity hover:opacity-80"
            style={{ backgroundColor: BRAND.black, color: BRAND.yellow }}
          >
            CLOSE [X]
          </button>
          <h2
            id="archive-modal-title"
            className="font-[family-name:var(--font-playfair)] text-3xl font-bold uppercase tracking-tight"
            style={{ color: BRAND.green }}
          >
            Community Archive
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-widest mt-1" style={{ color: `${BRAND.green}80` }}>
            RADAR // 72H TTL — Recent #FrameInGoa Submissions
          </p>
        </div>

        <div className="px-8 py-6 flex flex-col gap-4">
          {/* Task card */}
          <div className="font-mono text-xs px-4 py-3 leading-relaxed" style={{ backgroundColor: BRAND.green, color: BRAND.cream }}>
            <span style={{ color: "#14F195" }} className="font-bold">{"// TASK #1 — HH GOA FRAME / ID CARD GENERATOR"}</span>
            <br />
            <span className="mt-1 block" style={{ color: `${BRAND.cream}cc` }}>
              Design your own HH Goa 2026 themed photo frame generator. Post it on X with #FrameInGoa.
              Top submissions get featured in the W Celeb Radar and win the exclusive HH Goa Builder ID.
            </span>
          </div>

          {[
            "Instantly recognizable HH Goa 2026 identity",
            "1-click download + 1-click Share to X",
            "Works on any photo — no manual cropping",
            "Personalized: name, stack, a generated builder class",
            "Seconds from upload to shareable output",
            "Get to the top of the ladder and win the exclusive HH Goa ID",
            "Use #FrameInGoa to get featured in the Radar",
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-3 font-mono text-sm" style={{ color: BRAND.green }}>
              <span style={{ color: BRAND.pink }} className="mt-0.5 flex-shrink-0">✦</span>
              <span>{text}</span>
            </div>
          ))}

          <p className="font-mono text-xs uppercase tracking-widest text-center py-8 border-2 border-dashed" style={{ borderColor: `${BRAND.green}40`, color: `${BRAND.green}80` }}>
            NO ACTIVE BADGES IN THE PAST 72 HOURS. BE THE FIRST!
            <br />
            <span className="mt-2 block" style={{ color: BRAND.pink }}>Generate yours above ↑ and post with #FrameInGoa</span>
          </p>

          <a
            href="https://drive.google.com/file/d/11aAIBCdhngT0QWLPBNc2bJGLqXhghN3H/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs underline transition-colors hover:opacity-80"
            style={{ color: BRAND.green }}
          >
            Task Details ↗
          </a>
        </div>
      </div>
    </div>
  );
}
