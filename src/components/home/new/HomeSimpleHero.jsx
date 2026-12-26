import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const VIDEO = 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/4d05eca71_mlzidla-gate-hero-faststart.mp4';
const POSTER = '/media/optimized/60dab9091_mlnbrnaGATE70V2.webp';

// Klidný úvod: jedno video ze skutečné realizace, jedna věta, jedno tlačítko.
export default function HomeSimpleHero() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (paused) { video.pause(); return undefined; }
    if (!('IntersectionObserver' in window)) { video.play().catch(()=>{}); return () => video.pause(); }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.2 });
    io.observe(video);
    return () => { io.disconnect(); video.pause(); };
  }, [paused]);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-secondary text-secondary-foreground" aria-labelledby="home-hero-title">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO}
        poster={POSTER}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-secondary via-secondary/75 to-secondary/10" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-40 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
        <p className="font-mono text-[11px] uppercase tracking-[.2em] text-secondary-foreground/75">Skutečná realizace · mlžná brána GATE</p>
        <h1 id="home-hero-title" className="mt-4 max-w-3xl font-heading font-bold text-secondary-foreground">
          Ochlazení, které má tvar.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-secondary-foreground">Česká nerezová mlžítka pro náměstí, parky i zahrady. Jemná vodní mlha, promyšlený tvar a řešení podle vašeho místa.</p>
        <Link
          to="/poptavka"
          className="ds-btn-primary-dark mt-8 inline-flex max-w-full items-center gap-2 !whitespace-normal"
        >
          Navrhnout řešení pro mé místo <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
        </Link>
        <a href="#ml-home26-products" className="ml-0 mt-4 inline-flex min-h-12 items-center gap-2 font-semibold text-secondary-foreground underline underline-offset-4 sm:ml-6">Prohlédnout mlžítka <ArrowRight size={16} aria-hidden="true" /></a>
        <button type="button" className="ml-4 inline-flex min-h-12 items-center text-xs text-secondary-foreground underline underline-offset-4" onClick={()=>setPaused(v=>!v)}>{paused?'Spustit video':'Pozastavit video'}</button>
        <div id="mlz-cookie-hero-slot" data-no-scroll-motion />
        <dl className="mt-10 grid max-w-3xl gap-y-4 sm:grid-cols-3">
          {[['Vlastní výroba', 'HolmTec, Trutnov'], ['Nerezová ocel', 'provedení podle sestavy'], ['Realizace', 'Zoo Praha, Jičín, Polná']].map(([term, detail]) => (
            <div key={term} className="border-l border-accent pl-4">
              <dt className="font-heading text-lg font-bold text-secondary-foreground">{term}</dt>
              <dd className="text-sm text-secondary-foreground/70">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}