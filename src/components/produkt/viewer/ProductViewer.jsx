import React, { useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize, Pause, Play } from 'lucide-react';
import { getProductSketch } from '@/lib/productSketches';
import useSketchScene from '@/components/produkt/viewer/useSketchScene';

const chip = 'inline-flex min-h-11 items-center gap-2 border px-5 text-sm font-semibold transition-colors';
const range = 'mt-1 block h-11 w-full cursor-pointer accent-[hsl(var(--accent))]';

// Jednotný náhled výrobku: orientační 3D skica se simulací mlhy (kde je tvar zpracovaný) a snímky.
// Bez automatického otáčení; otáčí se tahem nebo posuvníkem.
export default function ProductViewer({ slug, name, photos }) {
  const sketch = getProductSketch(slug);
  const hasMist = Boolean(sketch?.nozzles?.length);
  const reduced = useReducedMotion();
  const id = useId();
  const cardRef = useRef(null);
  const wrapRef = useRef(null);
  const glRef = useRef(null);
  const mistRef = useRef(null);
  const dragRef = useRef(null);
  const [mode, setMode] = useState(sketch ? '3d' : 'photo');
  const [index, setIndex] = useState(0);
  const [angle, setAngle] = useState(16);
  const [wind, setWind] = useState(0);
  const [mist, setMist] = useState(!reduced);
  const is3d = mode === '3d';
  const ready = useSketchScene({ sketch, wrapRef, glRef, mistRef, angle, wind, mist: hasMist && mist && is3d });

  if (!sketch && !photos.length) return null;

  const clamp = (value) => Math.max(-180, Math.min(180, Math.round(value)));
  const onPointerDown = (event) => {
    if (!is3d) return;
    dragRef.current = { x: event.clientX, angle };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event) => {
    const start = dragRef.current;
    if (start) setAngle(clamp(start.angle + (event.clientX - start.x) * 0.6));
  };
  const onPointerUp = () => { dragRef.current = null; };
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else cardRef.current?.requestFullscreen?.();
  };
  const step = (delta) => setIndex((value) => (value + delta + photos.length) % photos.length);
  const caption = !is3d
    ? `snímek ${index + 1}/${photos.length}`
    : hasMist ? 'Orientační 3D skica a simulace mlhy. Počet a polohy trysek potvrdíme podle provedení.' : 'Orientační 3D skica bez osazení trysek';

  return (
    <section id="tvar" className="scroll-mt-28 bg-card px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div ref={cardRef} className={`relative overflow-hidden border border-border ${is3d ? 'bg-secondary text-secondary-foreground' : 'bg-card'}`}>
          <div className="absolute inset-x-4 top-4 z-10 flex items-center gap-2">
            {sketch && photos.length > 0 && (
              <button type="button" onClick={() => setMode(is3d ? 'photo' : '3d')} className={`${chip} border-border bg-card text-foreground hover:border-foreground`}>
                {is3d ? 'Fotografie' : '3D skica'}
              </button>
            )}
            {is3d && hasMist && (
              <button type="button" onClick={() => setMist((value) => !value)} aria-pressed={mist} className={`${chip} border-secondary-foreground/35 text-secondary-foreground hover:bg-secondary-foreground/10`}>
                {mist ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} Mlha
              </button>
            )}
            <button type="button" onClick={toggleFullscreen} aria-label="Zobrazit na celou obrazovku" className="ds-btn-icon ml-auto bg-card">
              <Maximize size={16} aria-hidden="true" />
            </button>
          </div>

          <div
            ref={wrapRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`relative aspect-[4/5] w-full touch-pan-y select-none sm:aspect-[16/10] ${is3d ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {sketch && <canvas ref={glRef} className={`absolute inset-0 h-full w-full ${is3d ? '' : 'hidden'}`} role="img" aria-label={`Orientační 3D skica: ${name}, otočení ${angle} stupňů`} />}
            {sketch && <canvas ref={mistRef} className={`pointer-events-none absolute inset-0 h-full w-full ${is3d ? '' : 'hidden'}`} aria-hidden="true" />}
            {is3d && !ready && <p className="absolute inset-0 flex items-center justify-center text-sm text-secondary-foreground/70">Načítám náhled…</p>}
            {!is3d && <img src={photos[index]} alt={`${name}: snímek ${index + 1} z ${photos.length}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />}
          </div>

          {is3d && (
            <div className="grid gap-x-8 gap-y-2 px-5 pb-5 sm:grid-cols-2 sm:px-8">
              <div>
                <label htmlFor={`${id}-angle`} className="flex items-baseline justify-between text-sm text-secondary-foreground/75">
                  Otočení <strong className="text-base font-bold text-secondary-foreground">{angle}°</strong>
                </label>
                <input id={`${id}-angle`} type="range" min={-180} max={180} step={1} value={angle} onChange={(event) => setAngle(Number(event.target.value))} aria-valuetext={`${angle} stupňů`} className={range} />
              </div>
              {hasMist && (
                <div>
                  <label htmlFor={`${id}-wind`} className="flex items-baseline justify-between text-sm text-secondary-foreground/75">
                    Vítr <strong className="text-base font-bold text-secondary-foreground">{wind.toLocaleString('cs-CZ')} m/s</strong>
                  </label>
                  <input id={`${id}-wind`} type="range" min={0} max={4} step={0.5} value={wind} onChange={(event) => setWind(Number(event.target.value))} aria-valuetext={`${wind} metrů za sekundu`} className={range} />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{name} · {caption}</p>
          {!is3d && photos.length > 1 && (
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