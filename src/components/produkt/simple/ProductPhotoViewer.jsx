import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

// Prohlížeč snímků výrobku. Snímek se nikdy neořezává, aby zůstal vidět celý tvar.
export default function ProductPhotoViewer({ name, photos }) {
  const cardRef = useRef(null);
  const [index, setIndex] = useState(0);
  if (!photos.length) return null;
  const step = (delta) => setIndex((value) => (value + delta + photos.length) % photos.length);
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else cardRef.current?.requestFullscreen?.();
  };

  return (
    <section id="tvar" className="scroll-mt-28 bg-card px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div ref={cardRef} className="relative overflow-hidden border border-border bg-card">
          <button type="button" onClick={toggleFullscreen} aria-label="Zobrazit na celou obrazovku" className="ds-btn-icon absolute right-4 top-4 z-10 bg-card">
            <Maximize size={16} aria-hidden="true" />
          </button>
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10]">
            <img src={photos[index]} alt={`${name}: snímek ${index + 1} z ${photos.length}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{name} · snímek {index + 1}/{photos.length}</p>
          {photos.length > 1 && (
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Předchozí snímek" className="ds-btn-icon"><ChevronLeft size={18} aria-hidden="true" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Další snímek" className="ds-btn-icon"><ChevronRight size={18} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}