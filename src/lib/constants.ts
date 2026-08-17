import { BRAND } from "@/lib/theme";

export type FormatType = "pfp" | "boarding";
export type ThemeKey = "cypherpunk" | "sunset" | "matrix" | "solana";

export const THEME_OPTIONS: Record<ThemeKey, { label: string; glow: string }> = {
  cypherpunk: { label: "HH Goa Cypherpunk", glow: BRAND.yellow },
  sunset: { label: "Goa Sunset", glow: "#FFD166" },
  matrix: { label: "Matrix Terminal", glow: "#00FF41" },
  solana: { label: "Solana Multichain", glow: "#9945FF" },
};

export const FORMAT_OPTIONS: Record<FormatType, string> = {
  pfp: "PFP FRAME (1:1)",
  boarding: "BUILDER ID (16:9)",
};

// hhgoa.com brand assets
export const BRAND_ASSETS = {
  hindi: "https://hhgoa.com/assets/goa_hindi.svg",
  hackerhouse: "https://hhgoa.com/assets/Hacker%20house.png",
  logo247: "https://hhgoa.com/assets/2-47.svg",
};
