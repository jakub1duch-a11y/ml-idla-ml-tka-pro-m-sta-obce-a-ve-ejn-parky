import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { REAL_CUTS } from '@/components/home/r35/homeFilmData';

const CUT_MS = 3400;

// Rychlý sestřih skutečných záběrů. Hraje jen ve viditelné části stránky, vždy jedno video.
export default function HomeCutReel() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const paused = usePresentationStill();
  const [inView, setInView] = useState(false);
  const playing = inView && !paused;
  const cut = REAL_CUTS[index];

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setIndex((value) => (value + 1) % REAL_CUTS.length), CUT_MS);
    return () => clearTimeout(timer);
  }, [playing, index]);

  return (
    <section ref={root} className="h36-cut" aria-labelledby="h36-cut-title" data-no-scroll-motion>
      <div className="h36-cut-media" aria-hidden="true">
        {REAL_CUTS.map((item, i) => <img key={item.poster} className={i === index ? 'is-on' : ''} src={item.poster} alt="" loading="lazy" decoding="async" />)}
        {playing && <video key={cut.video} src={cut.video} poster={cut.poster} autoPlay muted loop playsInline />}
      </div>
      <h2 id="h36-cut-title" className="sr-only">Léto u mlžítek</h2>
    </section>
  );
}
