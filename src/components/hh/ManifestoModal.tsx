"use client";

import { useEffect } from "react";
import { BRAND } from "@/lib/theme";

export function ManifestoModal({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="manifesto-modal-title"
        className="w-full max-w-xl relative max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: BRAND.white, border: `3px solid ${BRAND.green}`, boxShadow: `12px 12px 0 0 ${BRAND.yellow}` }}
        onClick={e => e.stopPropagation()}
      >
        {/* Yellow banner top */}
        <div className="px-8 pt-8 pb-4" style={{ borderBottom: `3px solid ${BRAND.green}` }}>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 font-mono text-xs px-3 py-1 uppercase tracking-widest hover:opacity-80 transition-opacity"
            style={{ backgroundColor: BRAND.pink, color: BRAND.white }}
          >
            CLOSE [X]
          </button>
          <h2
            id="manifesto-modal-title"
            className="font-[family-name:var(--font-playfair)] text-4xl font-black uppercase tracking-tight"
            style={{ color: BRAND.green }}
          >
            The HH Goa Manifesto
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-widest mt-1" style={{ color: `${BRAND.green}80` }}>
            GOA, INDIA · 28–31 OCT 2026
          </p>
        </div>

        <div className="px-8 py-6 flex flex-col gap-5">
          <div className="font-mono text-sm px-4 py-3 tracking-wider leading-relaxed" style={{ backgroundColor: BRAND.green, color: BRAND.cream }}>
            {"// 4 DAYS. AI × CRYPTO. MULTICHAIN. ONE RHYTHM. EVERYTHING INTENTIONAL."}
          </div>

          <div className="font-mono text-sm space-y-5 leading-relaxed" style={{ color: BRAND.green }}>
            <p>
              <span className="font-bold uppercase">Less Noise. More Signal.</span><br />
              Most hackathons are just hype and no substance. We&apos;re changing that. From October 28–31,
              we&apos;re taking over Goa for the country&apos;s biggest build-station. This is for the developers
              who live in their terminals and ship things that matter. No fluff, no useless networking—just
              500 elite builders, high-speed fiber, and the ocean at your doorstep.
            </p>
            <div className="space-y-3" style={{ borderLeft: `4px solid ${BRAND.pink}`, paddingLeft: "1rem" }}>
              <p><span className="font-bold">1. WE DON&apos;T BUILD VAPORWARE.</span>{" "}Working software only. Code runs, demos live, products ship.</p>
              <p><span className="font-bold">2. FEARLESS WRITING &amp; BUILDING.</span>{" "}True innovation happens where brutal honesty meets relentless execution.</p>
              <p><span className="font-bold">3. GOA IS THE GROUND ZERO.</span>{" "}Under the palms and by the ocean, top builders converge to hack the future.</p>
            </div>
            <div className="p-4 text-xs space-y-1" style={{ backgroundColor: BRAND.cream, border: `1px solid ${BRAND.green}30` }}>
              <p className="font-bold uppercase" style={{ color: BRAND.green }}>{"// 4 Days. One Rhythm."}</p>
              {[["Day 01", "Genesis Day: Where it all begins"],["Day 02","Day of Triangle: Problem. Solution. Market."],["Day 03","Build Day: Heads down. Ship or ship."],["Day 04","Launch Day: The world watches."]].map(([d, t]) => (
                <p key={d} style={{ color: `${BRAND.green}99` }}>{d} — {t}</p>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center pt-4" style={{ borderTop: `2px solid ${BRAND.green}` }}>
            <span className="font-mono text-xs uppercase" style={{ color: BRAND.green }}>Hacker House Goa 2026</span>
            <div className="flex gap-2">
              <a
                href="https://hacker-house-goa-2026.devfolio.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs px-3 py-1 hover:opacity-80 transition-opacity"
                style={{ backgroundColor: BRAND.green, color: BRAND.cream }}
              >
                APPLY ↗
              </a>
              <span className="font-mono text-xs px-3 py-1" style={{ backgroundColor: BRAND.yellow, color: BRAND.green, border: `1px solid ${BRAND.green}` }}>EST. 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
