"use client";

import { BRAND } from "@/lib/theme";
import { BRAND_ASSETS } from "@/lib/constants";
import { GlowButton } from "@/components/hh/GlowButton";

interface SiteHeaderProps {
  sfxOn: boolean;
  onToggleSfx: () => void;
  onOpenArchive: () => void;
  onOpenManifesto: () => void;
}

export function SiteHeader({ sfxOn, onToggleSfx, onOpenArchive, onOpenManifesto }: SiteHeaderProps) {
  return (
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
          src={BRAND_ASSETS.logo247}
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
          onClick={onOpenArchive}
          glowColor={BRAND.pink}
          aria-haspopup="dialog"
          className="font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200"
          style={{ color: `${BRAND.cream}80` }}
        >
          ARCHIVE
        </GlowButton>
        <GlowButton
          onClick={onOpenManifesto}
          glowColor={BRAND.yellow}
          aria-haspopup="dialog"
          className="font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-200"
          style={{ color: `${BRAND.cream}80` }}
        >
          MANIFESTO
        </GlowButton>
        <GlowButton
          onClick={onToggleSfx}
          glowColor={BRAND.cream}
          aria-pressed={sfxOn}
          className="font-mono text-[10px] px-2 py-1 border font-bold uppercase tracking-widest transition-colors"
          style={{ borderColor: `${BRAND.cream}30`, backgroundColor: `${BRAND.cream}10`, color: `${BRAND.cream}cc` }}
        >
          SFX: {sfxOn ? "ON" : "OFF"}
        </GlowButton>
      </nav>
    </header>
  );
}
