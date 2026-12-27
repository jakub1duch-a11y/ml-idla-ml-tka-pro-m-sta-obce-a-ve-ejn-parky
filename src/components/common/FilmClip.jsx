import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import '@/styles/film-clip.css';

export const prefersStill = () => typeof window !== 'undefined'
  && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData));

// Tichý záběr: hraje jen ve viditelné části stránky, s plakátem a ručním zastavením.
// Při omezeném pohybu nebo úsporném režimu zůstává plakát, dokud jej návštěvník nespustí.
export default function FilmClip({ video, poster, alt, caption, className = '', cam = false, eager = false }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(prefersStill);

  useEffect(() => {
    const node = ref.current;
    if (!node || !video) return undefined;
    if (paused) { node.pause(); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.3 });
    io.observe(node);
    return () => { io.disconnect(); node.pause(); };
  }, [paused, video]);

  const camera = cam ? { 'data-film-cam': '' } : {};
  return (
    <figure className={'film-clip ' + className}>
      <div className="film-clip-frame">
        {video
          ? <video ref={ref} {...camera} src={video} poster={poster} muted loop playsInline preload="none" aria-label={alt} />
          : <img {...camera} src={poster} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />}
      </div>
      {video && (
        <button type="button" className="film-clip-toggle" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Spustit video' : 'Pozastavit video'}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}