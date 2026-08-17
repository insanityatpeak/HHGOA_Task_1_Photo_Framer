"use client";

import { useCallback, useState } from "react";
import { useCanvasRenderer } from "@/hooks/useCanvasRenderer";
import { usePhotoUpload } from "@/hooks/usePhotoUpload";
import { pickTitle } from "@/lib/title-generator";
import { BRAND } from "@/lib/theme";
import { playChime, playClick, playError } from "@/lib/sfx";
import type { FormatType, ThemeKey } from "@/lib/constants";
import { Toast } from "@/components/hh/Toast";
import { ArchiveModal } from "@/components/hh/ArchiveModal";
import { ManifestoModal } from "@/components/hh/ManifestoModal";
import { SiteHeader } from "@/components/hh/SiteHeader";
import { HeroBanner } from "@/components/hh/HeroBanner";
import { ControlsPanel } from "@/components/hh/ControlsPanel";
import { PreviewPanel } from "@/components/hh/PreviewPanel";
import { SiteFooter } from "@/components/hh/SiteFooter";

export default function Home() {
  const [format, setFormat] = useState<FormatType>("pfp");
  const [themeKey, setThemeKey] = useState<ThemeKey>("cypherpunk");
  const [name, setName] = useState("ANON_BUILDER");
  const [stack, setStack] = useState("FULLSTACK");
  const [motto, setMotto] = useState("Less Noise. More Signal.");
  const [sfx, setSfx] = useState(true);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copyLinkDone, setCopyLinkDone] = useState(false);

  const showToast = useCallback((msg: string) => setToast(msg), []);

  const {
    photo, photoLoaded, dragActive,
    photoOffsetX, setPhotoOffsetX,
    photoOffsetY, setPhotoOffsetY,
    photoZoom, setPhotoZoom,
    fileInputRef,
    handleDrop, triggerUpload, onFileInputChange,
    onDragEnter, onDragOver, onDragLeave,
  } = usePhotoUpload({ sfx, onToast: showToast });

  const generatedTitle = pickTitle(name, stack);

  const { canvasRef } = useCanvasRenderer({
    photo, name, stack, motto,
    format,
    theme: themeKey,
    photoOffsetX, photoOffsetY, photoZoom,
  });

  const handleFormatChange = useCallback((f: FormatType) => { setFormat(f); playClick(sfx); }, [sfx]);
  const handleThemeChange = useCallback((t: ThemeKey) => { setThemeKey(t); playClick(sfx); }, [sfx]);
  const handleToggleSfx = useCallback(() => { const next = !sfx; setSfx(next); if (next) playClick(true); }, [sfx]);
  const handleOpenArchive = useCallback(() => { setArchiveOpen(true); playClick(sfx); }, [sfx]);
  const handleCloseArchive = useCallback(() => { setArchiveOpen(false); playClick(sfx); }, [sfx]);
  const handleOpenManifesto = useCallback(() => { setManifestoOpen(true); playClick(sfx); }, [sfx]);
  const handleCloseManifesto = useCallback(() => { setManifestoOpen(false); playClick(sfx); }, [sfx]);

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) { showToast("Generate your card first!"); return; }
    canvas.toBlob((blob) => {
      if (!blob) { showToast("Export failed — try again."); return; }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hhgoa2026-${format}-${(name || "builder").replace(/\s+/g, "_").toLowerCase()}.png`;
      a.rel = "noopener noreferrer";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      playChime(sfx); showToast("Image downloaded ✓");
    }, "image/png", 1.0);
  }, [canvasRef, format, name, sfx, showToast]);

  const handleShareX = useCallback(() => {
    const tweetText =
      `Just generated my Builder ID for Hacker House Goa 2026! 🌴\n` +
      `500 elite builders. Goa. 28–31 Oct 2026.\n` +
      `\n#FrameInGoa #HackerHouseGoa`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.location.href = url;
    playClick(sfx);
  }, [sfx]);

  const handleCopyLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => { setCopyLinkDone(true); setTimeout(() => setCopyLinkDone(false), 2000); playClick(sfx); showToast("Link copied ✓"); })
      .catch(() => { showToast("Could not copy — try manually."); playError(sfx); });
  }, [sfx, showToast]);

  const canvasDims = format === "pfp" ? "1080×1080" : "1080×566";

  return (
    <div className="min-h-screen flex flex-col relative" style={{ backgroundColor: BRAND.greenDeep }}>
      <SiteHeader
        sfxOn={sfx}
        onToggleSfx={handleToggleSfx}
        onOpenArchive={handleOpenArchive}
        onOpenManifesto={handleOpenManifesto}
      />

      <HeroBanner />

      {/* ── MAIN CARD ── */}
      <main className="flex-grow flex items-start justify-center py-6 px-3 md:px-6 relative z-10">
        <div
          id="live-preview"
          className="w-full max-w-5xl relative p-5 md:p-10"
          style={{
            backgroundColor: BRAND.cream,
            border: `4px solid ${BRAND.green}`,
            boxShadow: `12px 12px 0px 0px ${BRAND.black}60`,
          }}
        >
          {/* Pink corner registration marks */}
          {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-3 h-3 rounded-full`}
              style={{ backgroundColor: BRAND.pink, boxShadow: `1px 1px 0 0 ${BRAND.black}` }}
            />
          ))}

          {/* Edition sticker */}
          <div
            className="absolute top-5 right-[-8px] font-mono text-[10px] font-bold uppercase tracking-widest px-4 py-1 rotate-2 z-20"
            style={{ backgroundColor: BRAND.yellow, color: BRAND.green, border: `2px solid ${BRAND.green}`, boxShadow: `3px 3px 0 0 ${BRAND.green}` }}
          >
            HH GOA 2026
          </div>

          {/* Title row */}
          <div className="mb-6 pb-4" style={{ borderBottom: `3px solid ${BRAND.green}` }}>
            <h1
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl uppercase tracking-tighter font-black"
              style={{ color: BRAND.green }}
            >
              Identity Generator
            </h1>
            <p
              className="font-mono text-sm md:text-base font-bold mt-3 max-w-xl leading-relaxed"
              style={{ color: BRAND.green }}
            >
              Upload your photo. Personalize your card.{" "}
              Ship your HH Goa 2026 builder identity in under 30 seconds.{" "}
              <span className="font-black uppercase tracking-widest" style={{ color: BRAND.pink }}>NO LOGIN. NO SIGNUP.</span>
            </p>
          </div>

          {/* ── TWO-COLUMN ── */}
          <div className="flex flex-col md:flex-row gap-8">
            <ControlsPanel
              format={format}
              onFormatChange={handleFormatChange}
              themeKey={themeKey}
              onThemeChange={handleThemeChange}
              photoLoaded={photoLoaded}
              dragActive={dragActive}
              fileInputRef={fileInputRef}
              onFileInputChange={onFileInputChange}
              onDragEnter={onDragEnter}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={handleDrop}
              onUploadClick={triggerUpload}
              photoOffsetX={photoOffsetX}
              setPhotoOffsetX={setPhotoOffsetX}
              photoOffsetY={photoOffsetY}
              setPhotoOffsetY={setPhotoOffsetY}
              photoZoom={photoZoom}
              setPhotoZoom={setPhotoZoom}
              name={name}
              setName={setName}
              stack={stack}
              setStack={setStack}
              motto={motto}
              setMotto={setMotto}
              generatedTitle={generatedTitle}
              onDownload={handleDownload}
              onShareX={handleShareX}
            />

            <PreviewPanel
              canvasRef={canvasRef}
              canvasDims={canvasDims}
              photoLoaded={photoLoaded}
              onUploadClick={triggerUpload}
              copyLinkDone={copyLinkDone}
              onCopyLink={handleCopyLink}
            />
          </div>

          <SiteFooter />
        </div>
      </main>

      {/* ── MODALS ── */}
      {archiveOpen && <ArchiveModal onClose={handleCloseArchive} />}
      {manifestoOpen && <ManifestoModal onClose={handleCloseManifesto} />}

      {/* ── TOAST ── */}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
