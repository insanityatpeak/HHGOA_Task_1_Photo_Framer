# 🏝️ HH GOA 2026 — Identity Generator

**Less Noise. More Signal.**
The official badge/PFP generator for **Hacker House Goa 2026** — Goa, India · 28–31 Oct 2026.

Upload a photo, drop in your name and stack, pick a theme, and ship a personalized **Builder ID card** or **PFP frame** in under 30 seconds. No login, no signup, no server.

---

## What it is

The Identity Generator is a single-page, brutalist/cypherpunk-styled tool that turns a name, a role, a motto, and a selfie into a shareable, on-brand HH Goa 2026 identity asset:

- **PFP Frame (1:1)** — a circular profile-picture badge with your photo, an algorithmically generated "builder class," and event branding wrapped around the edge.
- **Builder ID (16:9)** — a boarding-pass-style card with your photo, name, role, and a barcode/perforation motif.

Everything — photo compositing, text layout, theming, and the final PNG export — is drawn live on an HTML `<canvas>` in the browser and updates on every keystroke, so what you see in the preview is exactly what you download.

## Highlights

- 🖼️ **Entirely client-side** — your photo is decoded and drawn straight into a `<canvas>` in your own browser. It is never uploaded, transmitted, or persisted anywhere; closing the tab discards it completely.
- 🎨 **4 selectable themes** — Cypherpunk, Goa Sunset, Matrix Terminal, and Solana Multichain — each remixing the accent palette while keeping the core HH Goa brand identity.
- 📸 **Drag-and-drop or click-to-upload**, with pan/zoom controls to reposition your photo inside the frame, and automatic HEIC/HEIF conversion for iPhone photos.
- 🔊 Optional retro shutter/chime/click sound effects generated live with the Web Audio API (no audio files).
- ⬇️ **One-click PNG download** and **one-click Share to X**, plus a copy-page-link action.
- ♿ Keyboard-navigable controls, ARIA labeling on custom interactive elements, and dialog semantics on the Archive/Manifesto modals (including Escape-to-close).

## Tech stack

- **[Next.js](https://nextjs.org)** (App Router, Turbopack) — React framework and dev/build tooling
- **[React](https://react.dev)** — UI and state management (hooks-based, no external state library)
- **HTML5 [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)** — all badge/ID-card rendering, image compositing, and PNG export happen here, with zero server-side image processing
- **TypeScript** — end to end
- **Tailwind CSS v4** — styling
- **Web Audio API** — procedural UI sound effects

No backend, no database, no image-hosting service — the entire generator runs in the browser.

## Getting started

**Prerequisites:** Node.js 18.18+ (or newer) and npm.

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

```bash
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # Run ESLint
```

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Main page: layout, form state, wiring for hooks/components
│   ├── layout.tsx            # Root layout, fonts, metadata
│   └── globals.css           # Global styles (Tailwind + brand tokens)
├── components/hh/            # UI: header, hero, controls panel, preview panel,
│                              # modals, toast, GlowButton, icons
├── hooks/
│   ├── useCanvasRenderer.ts  # Loads brand assets, draws the live preview to <canvas>
│   └── usePhotoUpload.ts     # Drag/drop + file-input handling, HEIC conversion, pan/zoom
└── lib/
    ├── theme.ts              # Brand palette + per-theme color definitions
    ├── constants.ts          # Format/theme option labels, hhgoa.com brand asset URLs
    ├── sfx.ts                # Procedural Web Audio shutter/chime/click/error sounds
    ├── title-generator.ts    # Deterministic "builder class" title generation
    ├── canvas-helpers.ts     # Low-level canvas primitives shared by lib/canvas/*
    └── canvas/
        ├── types.ts                 # Shared canvas render types
        ├── constants.ts             # Canvas pixel dimensions per format, asset URLs
        ├── rng.ts                   # Seeded PRNG (deterministic per-name details)
        ├── primitives.ts            # Higher-level draw ops (barcode, hologram seal, etc.)
        ├── render-boarding-pass.ts  # Builder ID (boarding-pass) layout
        └── render-pfp.ts            # PFP frame layout
```

## Privacy

No accounts, no cookies for tracking, no image upload. Photos are loaded into memory as a local object URL just long enough to decode them into the canvas, and that URL is revoked immediately after. The generated image never leaves your device unless you explicitly click **Download** or **Share to X**.

---

*A [2:47 PM Studio](https://hhgoa.com) production for Hacker House Goa 2026.*
