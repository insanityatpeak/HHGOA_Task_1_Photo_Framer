import { BRAND } from "@/lib/theme";
import { BRAND_ASSETS } from "@/lib/constants";

export function HeroBanner() {
  return (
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
            maskImage: "radial-gradient(ellipse at center bottom, black 40%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative z-10 px-4 md:px-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
        {/* Hacker House logo (the big image-based text) */}
        <div className="flex flex-row items-center md:items-end gap-3 md:gap-4 flex-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND_ASSETS.hackerhouse}
            alt="Hacker House"
            className="h-12 md:h-20 w-auto object-left object-contain"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          {/* Goa Hindi script */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND_ASSETS.hindi}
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
  );
}
