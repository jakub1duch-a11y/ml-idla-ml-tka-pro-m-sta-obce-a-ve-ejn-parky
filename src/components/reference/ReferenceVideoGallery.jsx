import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { nextPlayableScene } from '@/lib/reference-media-r02';

export default function ReferenceVideoGallery({ scenes, label = 'Záběry z realizace', allowLargeVideo = false }) {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const [largeScene, setLargeScene] = useState(null);
  const [largeError, setLargeError] = useState(false);
  const dialogTitle = useId();
  const dialogRef = useRef(null);
  const largeVideoRef = useRef(null);
  const openButtonRef = useRef(null);

  const videoRef = useRef(null);
  const holderRef = useRef(null);
  const touchStart = useRef(null);
  const scene = scenes[active];
  const canPlay = Boolean(scene?.src);
  const select = (index) => {
    setActive((index + scenes.length) % scenes.length);
    setStarted(false);
    setError(false);
  };
  useEffect(() => {
    const node = holderRef.current;
    if (!node) return undefined;
    const pause = () => videoRef.current?.pause();
    const onVisibility = () => { if (document.hidden) pause(); };
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); }, { threshold: 0.1 })
      : null;
    observer?.observe(node);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  useEffect(() => {
    const node = dialogRef.current;
    if (largeScene && node && !node.open) node.showModal();
  }, [largeScene]);
  useEffect(() => {
    if (!largeScene) return;
    const onVisibility = () => { if (document.hidden) largeVideoRef.current?.pause(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [largeScene]);
  if (!scene) return null;

  const openLargeVideo = () => {
    videoRef.current?.pause();
    setStarted(false);
    setLargeError(false);
    setLargeScene(scene);
  };
  const afterClose = () => {
    largeVideoRef.current?.pause();
    setLargeScene(null);
    openButtonRef.current?.focus({ preventScroll: true });
  };

  const onEnded = () => {
    const next = nextPlayableScene(scenes, active);
    if (next === null) setStarted(false);
    else { setActive(next); setError(false); }
  };
  return (
    <div ref={holderRef} className="min-w-0" aria-label={label} data-reference-video-gallery>
      <div
        className="relative isolate flex aspect-[4/5] max-h-[58svh] min-h-[230px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#03151f] sm:aspect-[4/3] sm:max-h-[480px]"
        onTouchStart={(event) => { if (!started) touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const dx = event.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (!started && scenes.length > 1 && Math.abs(dx) > 50) select(active + (dx < 0 ? 1 : -1));
        }}
      >
        <img src={scene.poster} alt={scene.title} fetchPriority={active === 0 ? 'high' : 'auto'} className="absolute inset-0 h-full w-full object-contain" />
        {canPlay && started && !error && (
          <video
            key={scene.src}
            ref={videoRef}
            src={scene.src}
            poster={scene.poster}
            autoPlay
            muted
            playsInline
            controls
            preload="metadata"
            onEnded={onEnded}
            onError={() => { setError(true); setStarted(false); }}
            className="absolute inset-0 h-full w-full bg-[#03151f] object-contain"
            aria-label={scene.title}
          />
        )}
        {canPlay && !started && (
          <button type="button" onClick={() => { setError(false); setStarted(true); }}
            className="relative z-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#062c3c] shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <Play size={18} aria-hidden="true" /> {error ? 'Zkusit znovu' : 'Přehrát video'}
          </button>
        )}
        {error && <p role="status" className="absolute inset-x-0 bottom-0 bg-black/80 p-3 text-center text-sm text-white">Video se nepodařilo načíst. Náhled zůstává k dispozici.</p>}
        {scenes.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-between px-3">
            <button type="button" aria-label="Předchozí záběr" onClick={() => select(active - 1)} className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/75 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ChevronLeft aria-hidden="true" size={22} /></button>
            <button type="button" aria-label="Další záběr" onClick={() => select(active + 1)} className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/75 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ChevronRight aria-hidden="true" size={22} /></button>
          </div>
        )}
      </div>
      <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-white/90" aria-live="polite">
        <span className="shrink-0 font-semibold text-cyan-200 tabular-nums">{active + 1} / {scenes.length}</span>
        <span>{scene.title} · {canPlay ? 'Video' : 'Fotografie'}</span>
      </p>
      {allowLargeVideo && canPlay && <button type="button" ref={openButtonRef} onClick={openLargeVideo}
        aria-haspopup="dialog" className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 px-4 py-2 text-sm font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">
        <Maximize2 size={16} aria-hidden="true" /> Přehrát ve větším okně
      </button>}
      {allowLargeVideo && <dialog ref={dialogRef} aria-labelledby={dialogTitle} onClose={afterClose}
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-5xl overflow-y-auto rounded-2xl border border-white/30 bg-[#092a39] p-0 text-white shadow-xl backdrop:bg-[#041822]/90">
        <div className="p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id={dialogTitle} className="text-base font-semibold leading-tight text-white sm:text-xl">{largeScene?.title}</h2>
            <button type="button" aria-label="Zavřít video" onClick={() => dialogRef.current.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/35 text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"><X size={20} aria-hidden="true" /></button>
          </div>
          {largeScene && <video ref={largeVideoRef} src={largeScene.src} poster={largeScene.poster} aria-label={largeScene.title}
            autoPlay muted controls playsInline preload="metadata" onError={() => setLargeError(true)}
            className="mx-auto block max-h-[70dvh] w-full rounded-lg bg-[#021219] object-contain" />}
          {largeError && <p role="status" className="mt-2 text-sm text-white">Video se nepodařilo načíst. Původní náhled zůstává k dispozici.</p>}
        </div>
      </dialog>}
      {scenes.length > 1 && (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Vybrat záběr">
          {scenes.map((item, index) => (
            <button type="button" key={item.poster} aria-label={item.title} aria-pressed={index === active} onClick={() => select(index)}
              className={`min-w-0 overflow-hidden rounded-lg border-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${index === active ? 'border-cyan-200 bg-white/10' : 'border-white/15 bg-white/5 hover:border-white/60'}`}>
              <span className="relative block bg-[#03151f]">
                <img src={item.poster} alt="" loading="lazy" decoding="async" className="h-16 w-full object-contain sm:h-20" />
                {item.src && <span className="absolute bottom-1 right-1 rounded bg-black/70 p-1 text-white"><Play size={12} aria-hidden="true"/></span>}
              </span>
              <span className="block px-2 py-1.5 text-xs leading-4 text-white">{String(index + 1).padStart(2, '0')} · {item.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
