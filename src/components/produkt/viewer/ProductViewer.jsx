import React, { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize, Pause, Play } from 'lucide-react';
import { isAvenueDesignPhoto } from '@/lib/productPageMedia';
import { isProductDesignPhoto } from '@/lib/productDesignHero';
import { getProductSketch } from '@/lib/productSketches';
import useSketchScene from '@/components/produkt/viewer/useSketchScene';

const chip = 'inline-flex min-h-11 items-center gap-2 border px-5 text-sm font-semibold transition-colors';
const range = 'mt-1 block h-11 w-full cursor-pointer accent-[hsl(var(--accent))]';

// Jednotný náhled výrobku: orientační 3D skica se simulací mlhy (kde je tvar zpracovaný) a snímky.
// Bez automatického otáčení; otáčí se tahem nebo posuvníkem.
// autoMist (pilot LINEA): mlha se pustí sama, jakmile je model vidět; zůstává jen decentní zastavení pohybu.
export default function ProductViewer({ slug, name, photos, autoMist = false }) {
  const reduced = useReducedMotion();
  const sketch = getProductSketch(slug);
  const hasMist = Boolean(sketch?.nozzles?.length);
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
  const [mist, setMist] = useState(autoMist && !reduced);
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
  const selectedIsDesign = isAvenueDesignPhoto(photos[index]) || isProductDesignPhoto(photos[index]);
  const caption = !is3d
    ? `${selectedIsDesign ? 'Návrhová vizualizace · konkrétní provedení dle projektu · ' : ''}snímek ${index + 1}/${photos.length}`
    : autoMist ? 'Orientační 3D skica, ne výrobní model. Znázorňuje šest poloh trysek; vyráběná provedení mají podle tabulky variant tři nebo čtyři.'
    : hasMist ? 'Orientační 3D skica a simulace mlhy. Počet a polohy trysek potvrdíme podle provedení.' : 'Orientační 3D skica bez osazení trysek';

  return (
    <section id="tvar" className="scroll-mt-28 bg-card px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div ref={cardRef} className={`relative overflow-hidden rounded-[1.5rem] border border-border ${is3d ? 'bg-[#FAF9F6] text-[#123748]' : 'bg-card'}`}>
          <div className="absolute inset-x-4 top-4 z-10 flex items-center gap-2">
            {sketch && photos.length > 0 && (
              <button type="button" onClick={() => setMode(is3d ? 'photo' : '3d')} className={`${chip} border-border bg-card text-foreground hover:border-foreground`}>
                {is3d ? 'Fotografie' : '3D skica'}
              </button>
            )}
            {is3d && hasMist && !autoMist && (
              <button type="button" onClick={() => setMist((value) => !value)} aria-pressed={mist} className={`${chip} border-[#D6D0C7] bg-white text-[#123748] hover:bg-[#F2EFE9]`}>
                {mist ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} {mist ? 'Pozastavit mlžení' : 'Pustit mlžení'}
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
            {is3d && !ready && <p className="absolute inset-0 flex items-center justify-center text-sm text-[#486477]">Načítám náhled…</p>}
            {!is3d && <img src={photos[index]} alt={`${name}: ${selectedIsDesign ? 'návrhová vizualizace' : 'snímek'} ${index + 1} z ${photos.length}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />}
          </div>

          {is3d && (
            <div className="grid gap-x-8 gap-y-2 px-5 pb-5 sm:grid-cols-2 sm:px-8">
              <div>
                <label htmlFor={`${id}-angle`} className="flex items-baseline justify-between text-sm text-[#486477]">
                  Otočení <strong className="text-base font-bold text-[#123748]">{angle}°</strong>
                </label>
                <input id={`${id}-angle`} type="range" min={-180} max={180} step={1} value={angle} onChange={(event) => setAngle(Number(event.target.value))} aria-valuetext={`${angle} stupňů`} className={range} />
              </div>
              {hasMist && (
                <div>
                  <label htmlFor={`${id}-wind`} className="flex items-baseline justify-between text-sm text-[#486477]">
                    Vítr <strong className="text-base font-bold text-[#123748]">{wind.toLocaleString('cs-CZ')} m/s</strong>
                  </label>
                  <input id={`${id}-wind`} type="range" min={0} max={4} step={0.5} value={wind} onChange={(event) => setWind(Number(event.target.value))} aria-valuetext={`${wind} metrů za sekundu`} className={range} />
                </div>
              )}
              {autoMist && hasMist && (
                <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                  <button type="button" onClick={() => setMist((value) => !value)} className="inline-flex min-h-11 items-center gap-2 text-sm text-[#486477] underline-offset-4 hover:underline">
                    {mist ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} {mist ? 'Zastavit pohyb mlhy' : 'Spustit pohyb mlhy'}
                  </button>
                  <Link to="/mlha-ve-vetru" className="ds-btn-secondary inline-flex items-center">Vyzkoušet simulátor mlhy</Link>
                </div>
              )}
            </div>
          )}
        </div>

        {photos.length > 0 && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Galerie produktových pohledů">
            {photos.map((src,i) => (
              <button type="button" key={src} onClick={() => {setMode('photo'); setIndex(i);}} aria-label={`Pohled ${i+1}`} aria-pressed={!is3d && index===i}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FAF9F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087DA5] ${!is3d && index===i ? 'border-[#087DA5]' : 'border-transparent'}`}>
                <img src={src} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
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