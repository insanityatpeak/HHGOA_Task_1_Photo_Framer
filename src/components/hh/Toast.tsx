"use client";

import { useEffect } from "react";
import { BRAND } from "@/lib/theme";

export function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useEffect(() => {
    const id = setTimeout(onDone, 2800);
    return () => clearTimeout(id);
  }, [onDone]);
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] font-mono text-xs uppercase tracking-widest px-5 py-3 whitespace-nowrap"
      style={{ backgroundColor: BRAND.black, color: BRAND.yellow, border: `2px solid ${BRAND.yellow}` }}
    >
      {msg}
    </div>
  );
}
