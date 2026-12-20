import React, { useEffect, useRef } from 'react';
import { QuickInquiryButton } from '@/components/forms/QuickInquiryDialog';
import { ArrowRight } from 'lucide-react';

const VIDEO = 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/4d05eca71_mlzidla-gate-hero-faststart.mp4';
const POSTER = '/media/optimized/60dab9091_mlnbrnaGATE70V2.webp';

// Klidný úvod: jedno video ze skutečné realizace, jedna věta, jedno tlačítko.
export default function HomeSimpleHero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.2 });
    io.observe(video);
    return () => io.disconnect();
  }, []);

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
        preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-secondary via-secondary/75 to-secondary/10" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-40 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
        <p className="font-mono text-[11px] uppercase tracking-[.2em] text-secondary-foreground/75">Skutečná realizace · mlžná brána GATE</p>
        <h1 id="home-hero-title" className="mt-4 max-w-3xl font-heading font-bold text-secondary-foreground">
          Nerezová mlžítka, která v horku ochladí náměstí, parky i zahrady jemnou vodní mlhou.
        </h1>
        <QuickInquiryButton
          className="ds-btn-primary-dark mt-8 inline-flex items-center gap-2"
        >
          Rychlá poptávka <ArrowRight size={18} aria-hidden="true" />
        </QuickInquiryButton>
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