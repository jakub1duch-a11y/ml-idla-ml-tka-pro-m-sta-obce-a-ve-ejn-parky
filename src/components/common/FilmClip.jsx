import React, { useEffect, useRef } from 'react';
import usePresentationStill from '@/components/motion/usePresentationStill';
import '@/styles/film-clip.css';
export { prefersStill } from '@/components/motion/usePresentationStill';

// Clean, silent presentation frame. No captions or playback UI over the image.
export default function FilmClip({ video, poster, alt, caption, className = '', cam = false, eager = false, contain = false }) {
  const ref = useRef(null);
  const still = usePresentationStill();
  useEffect(() => {
    const node = ref.current;
    if (!node || !video) return undefined;
    if (still || !('IntersectionObserver' in window)) { node.pause(); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.3 });
    io.observe(node);
    return () => { io.disconnect(); node.pause(); };
  }, [still, video]);
  const camera = cam ? { 'data-film-cam': '' } : {};
  return <figure className={'film-clip ' + className}>
    <div className="film-clip-frame">
      {video
        ? <video ref={ref} {...camera} src={video} poster={poster} muted loop playsInline preload="none" aria-label={alt || caption} style={contain ? {objectFit:'contain'} : undefined} />
        : <img {...camera} src={poster} alt={alt || caption || ''} loading={eager ? 'eager' : 'lazy'} decoding="async" />}
    </div>
  </figure>;
}
