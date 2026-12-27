import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef } from 'react';

const MEDIA = 'https://media.base44.com/';
const FILM = MEDIA + 'videos/public/6a3ee88c10959cd3588c4d68/d7aba6ef718d90a865ef7ac3ad0ead0b_MLZIDLA_WEB_Hero_Loop_Desktop_16x9_10s_Tichy_R04_NAVRH.webm';
const POSTER = MEDIA + 'images/public/6a3ee88c10959cd3588c4d68/d4c0d1f2ec7980787f1752b89275e627_MLZIDLA_WEB_Clanek_Animace_Smer_Vetru_16x9_R04_NAVRH_1_.jpg';

// Návrhový film STÉBLO jako úvod k modelu. Hraje jen ve chvíli, kdy je vidět; při omezeném pohybu zůstává poster.
export default function MistDesignFilm({ children }) {
  const reduced = usePresentationStill();
  const video = useRef(null);

  useEffect(() => {
    const node = video.current;
    if (!node || reduced || !('IntersectionObserver' in window)) return undefined;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.2 });
    watcher.observe(node);
    return () => { watcher.disconnect(); node.pause(); };
  }, [reduced]);

  return <div className="mist-film-head">
    {reduced
      ? <img className="mist-film-bg" src={POSTER} alt="Návrhový film sestavy STÉBLO" loading="lazy" decoding="async" />
      : <video ref={video} className="mist-film-bg" src={FILM} poster={POSTER} muted loop playsInline preload="none" aria-label="Návrhový film sestavy STÉBLO" />}
    <div className="mist-shell mist-film-copy">{children}</div>
  </div>;
}
