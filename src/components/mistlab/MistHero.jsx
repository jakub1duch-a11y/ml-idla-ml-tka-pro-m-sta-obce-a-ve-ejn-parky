import React, { useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';

const VIDEO = '/media/reference-videos/r02/siskova-zahrada.mp4';
const POSTER = '/media/reference-stills/r02/siskova-zahrada.webp';

export default function MistHero() {
  const reduced = useReducedMotion();
  const video = useRef(null);
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    if (!video.current) return;
    if (video.current.paused) { video.current.play(); setPaused(false); } else { video.current.pause(); setPaused(true); }
  };

  return <section className="mist-hero" data-no-scroll-motion>
    <div className="mist-hero-media" data-mist-parallax>
      {reduced
        ? <img src={POSTER} alt="" decoding="async" fetchPriority="high" />
        : <video ref={video} src={VIDEO} poster={POSTER} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />}
    </div>
    <div className="mist-hero-shade" aria-hidden="true" />
    <div className="mist-drops" data-mist-drift aria-hidden="true" />
    <div className="mist-shell mist-hero-copy">
      <p className="mist-kicker">MLŽIDLA / Mlha ve větru</p>
      <h1>Vítr mění příběh mlhy.</h1>
      <p>Jemná mlha se nese vzduchem, mění směr a postupně se rozptyluje. Podívejte se na skutečné záběry z provozu a vyzkoušejte, co s oblakem udělá vítr, teplota a vlhkost.</p>
      <div className="mist-actions">
        <MistLaunchButton />
        <a className="mist-ghost" href="#mist-model">Vyzkoušet model proudění <ArrowDown size={17} aria-hidden="true" /></a>
      </div>
    </div>
    <div className="mist-hero-foot">
      <span>Skutečný záběr z provozu · MŠ Šiškova</span>
      {!reduced && <button type="button" onClick={toggle} aria-label={paused ? 'Přehrát video na pozadí' : 'Pozastavit video na pozadí'}>{paused ? <Play size={18} /> : <Pause size={18} />}</button>}
    </div>
  </section>;
}