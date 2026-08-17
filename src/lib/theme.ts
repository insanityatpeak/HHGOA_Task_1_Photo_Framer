export type ThemeDef = {
  key: string;
  primary: string;
  primaryDark: string;
  accent: string;
  accent2: string;
  bg: string;
  textOnPrimary: string;
  mono: boolean;
  uiPrimary: string;
  uiAccent: string;
};

// ── exact brand palette from hhgoa.com ──
export const BRAND = {
  green:  "#0B6839",
  greenDark: "#063D21",
  greenDeep: "#052d19",
  yellow: "#FEE101",
  pink:   "#FF0080",
  cream:  "#FFFBE8",
  black:  "#000000",
  white:  "#FFFFFF",
} as const;

export const THEMES: Record<string, ThemeDef> = {
  cypherpunk: {
    key: 'cypherpunk',
    primary: BRAND.green,
    primaryDark: BRAND.greenDark,
    accent: BRAND.yellow,
    accent2: BRAND.pink,
    bg: BRAND.green,
    textOnPrimary: BRAND.yellow,
    mono: false,
    uiPrimary: BRAND.green,
    uiAccent: BRAND.yellow
  },
  sunset: {
    key: 'sunset',
    primary: '#7a2c0a',
    primaryDark: '#5c2108',
    accent: '#FFD166',
    accent2: '#ffb703',
    bg: '#7a2c0a',
    textOnPrimary: '#FFF3DC',
    mono: false,
    uiPrimary: '#7a2c0a',
    uiAccent: '#FFD166'
  },
  matrix: {
    key: 'matrix',
    primary: '#000000',
    primaryDark: '#000000',
    accent: '#00FF41',
    accent2: '#00cc33',
    bg: '#000000',
    textOnPrimary: '#00FF41',
    mono: true,
    uiPrimary: '#001a06',
    uiAccent: '#00FF41'
  },
  solana: {
    key: 'solana',
    primary: '#1a0050',
    primaryDark: '#120038',
    accent: '#14F195',
    accent2: '#9945FF',
    bg: '#1a0050',
    textOnPrimary: '#14F195',
    mono: false,
    uiPrimary: '#1a0050',
    uiAccent: '#14F195'
  },
  // legacy aliases
  default: {
    key: 'default',
    primary: BRAND.green,
    primaryDark: BRAND.greenDark,
    accent: BRAND.yellow,
    accent2: BRAND.pink,
    bg: BRAND.green,
    textOnPrimary: BRAND.yellow,
    mono: false,
    uiPrimary: BRAND.green,
    uiAccent: BRAND.yellow
  },
};
