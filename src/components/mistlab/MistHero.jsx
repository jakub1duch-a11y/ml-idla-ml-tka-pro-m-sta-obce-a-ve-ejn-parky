import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useRef, useEffect, useState } from 'react';
import { ArrowDown, Wind, Droplets, ThermometerSun } from 'lucide-react';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';
import '@/styles/mistlab-r01.css';

const VIDEO = '/media/reference-videos/r02/jicin-namesti.mp4';
const POSTER = '/media/reference-stills/r02/jicin-namesti.webp';
const controls = [[Wind, 'Vítr'], [ThermometerSun, 'Teplota'], [Droplets, 'Vlhkost']];

export default function MistHero() {
  const still = usePresentationStill();
  const video = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const node = video.current;
    if (!node || still || failed || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting ? node.play().catch(()=>{}) : node.pause(), {threshold:.35});
    io.observe(node); return () => {io.disconnect();node.pause();};
  }, [still, failed]);

  return <section className="mist-hero mist-editorial-hero" data-no-scroll-motion aria-labelledby="mist-hero-title">
    <div className="mist-shell mist-editorial-grid">
      <div className="mist-hero-copy">
        <p className="mist-kicker"><span className="mist-status-dot" aria-hidden="true"/> MLŽIDLA / Praktický průvodce</p>
        <h1 id="mist-hero-title">Vítr mění <span>příběh mlhy.</span></h1>
        <p>Jemná mlha se nese vzduchem, mění směr a postupně se rozptyluje. Podívejte se na skutečné záběry z provozu a vyzkoušejte, co s oblakem udělá vítr, teplota a vlhkost.</p>
        <div className="mist-actions">
          <MistLaunchButton />
          <a className="mist-ghost" href="#mist-model">Model proudění <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <ul className="mist-hero-factors" aria-label="Podmínky proudění">{controls.map(([Icon,label]) => <li key={label}><Icon size={18} aria-hidden="true"/>{label}</li>)}</ul>
      </div>
      <figure className="mist-hero-frame">
        <div className="mist-editorial-media">
          {still || failed ? <img src={POSTER} alt="Mlžítko v provozu na náměstí v Jičíně" decoding="async" fetchPriority="high" /> : <video ref={video} src={VIDEO} poster={POSTER} muted loop playsInline preload="none" aria-label="Mlžítko v provozu na náměstí v Jičíně" onError={()=>setFailed(true)}/>}
        </div>
        <figcaption><span className="mist-caption-dot" aria-hidden="true"/> Skutečný záběr z provozu · Jičín, náměstí</figcaption>
        <div className="mist-editorial-photo-index" aria-hidden="true">01 / POZOROVÁNÍ</div>
      </figure>
    </div>
  </section>;
}

