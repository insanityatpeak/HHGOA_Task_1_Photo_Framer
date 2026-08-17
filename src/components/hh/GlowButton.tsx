"use client";

import { useState } from "react";
import { BRAND } from "@/lib/theme";

type GlowButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowColor?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "className" | "style">;

export function GlowButton({
  onClick, children, className = "", style = {}, glowColor = BRAND.pink, type = "button", ...rest
}: GlowButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => { setHovered(false); setPressed(false); }}
      className={`relative transition-all duration-150 ${className}`}
      style={{
        ...style,
        boxShadow: hovered ? `0 0 18px 3px ${glowColor}44, 0 0 6px 1px ${glowColor}66` : "none",
        transform: pressed ? "translateY(1px) scale(0.98)" : hovered ? "translateY(-1px)" : "none",
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
