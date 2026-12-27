import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useRef, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';

const VIDEO = '/media/reference-videos/r02/siskova-zahrada.mp4';
const POSTER = '/media/reference-stills/r02/siskova-zahrada.webp';

export default function MistHero() {
  const reduced = usePresentationStill();
  const video = useRef(null);
  useEffect(() => {
    const node = video.current;
    if (!node || reduced || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting ? node.play().catch(()=>{}) : node.pause(), {threshold:.2});
    io.observe(node); return () => {io.disconnect();node.pause();};
  }, [reduced]);

  return <section className="mist-hero" data-no-scroll-motion>
    <div className="mist-hero-media" data-mist-parallax>
      {reduced
        ? <img src={POSTER} alt="" decoding="async" fetchPriority="high" />
        : <video ref={video} src={VIDEO} poster={POSTER} muted loop playsInline preload="metadata" aria-hidden="true" />}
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
  </section>;
}
