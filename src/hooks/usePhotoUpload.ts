import { useCallback, useRef, useState } from "react";
import { playError, playShutter } from "@/lib/sfx";

declare global {
  interface Window {
    heic2any?: (opts: { blob: Blob; toType: string; quality: number }) => Promise<Blob | Blob[]>;
  }
}

interface UsePhotoUploadOptions {
  sfx: boolean;
  onToast: (msg: string) => void;
}

export function usePhotoUpload({ sfx, onToast }: UsePhotoUploadOptions) {
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [photoOffsetX, setPhotoOffsetX] = useState(0.5);
  const [photoOffsetY, setPhotoOffsetY] = useState(0.5);
  const [photoZoom, setPhotoZoom] = useState(1);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    const isHeic = /heic|heif/i.test(file.name) || /heic|heif/i.test(file.type);
    const loadFromBlob = (blob: Blob) => {
      const url = URL.createObjectURL(blob);
      const img = new window.Image();
      img.onload = () => {
        setPhoto(img);
        setPhotoLoaded(true);
        setPhotoOffsetX(0.5);
        setPhotoOffsetY(0.5);
        setPhotoZoom(1);
        playShutter(sfx);
        onToast("Photo loaded ✓");
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        playError(sfx);
        onToast("Could not load image — try another file.");
        URL.revokeObjectURL(url);
      };
      img.src = url;
    };
    if (isHeic && typeof window.heic2any !== "undefined") {
      onToast("Converting HEIC…");
      window
        .heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 })
        .then((c) => loadFromBlob(Array.isArray(c) ? c[0] : c))
        .catch(() => {
          playError(sfx);
          onToast("HEIC conversion failed — try a JPEG instead.");
        });
    } else {
      loadFromBlob(file);
    }
  }, [sfx, onToast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const triggerUpload = useCallback(() => fileInputRef.current?.click(), []);

  const onFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
    e.target.value = "";
  }, [handleFile]);

  const onDragEnter = useCallback((e: React.DragEvent) => { e.preventDefault(); setDragActive(true); }, []);
  const onDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); setDragActive(true); }, []);
  const onDragLeave = useCallback((e: React.DragEvent) => { e.preventDefault(); setDragActive(false); }, []);

  return {
    photo, photoLoaded, dragActive,
    photoOffsetX, setPhotoOffsetX,
    photoOffsetY, setPhotoOffsetY,
    photoZoom, setPhotoZoom,
    fileInputRef,
    handleDrop, triggerUpload, onFileInputChange,
    onDragEnter, onDragOver, onDragLeave,
  };
}
