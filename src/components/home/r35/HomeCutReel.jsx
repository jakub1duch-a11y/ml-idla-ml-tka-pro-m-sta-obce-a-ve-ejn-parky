import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { prefersStill } from '@/components/common/FilmClip';
import { REAL_CUTS } from '@/components/home/r35/homeFilmData';

const CUT_MS = 3400;

// Rychlý sestřih skutečných záběrů. Hraje jen ve viditelné části stránky, vždy jedno video.
export default function HomeCutReel() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(prefersStill);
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
      <div className="h36-cut-shade" aria-hidden="true" />
      <div className="h36-cut-copy">
        <p className="h35-kicker">Skutečné záběry</p>
        <h2 id="h36-cut-title">Léto u mlžítek.</h2>
        <p className="h36-cut-word" key={index}>{cut.place}</p>
        <p className="h36-cut-line">{cut.line}</p>
      </div>
      <div className="h36-cut-nav" role="group" aria-label="Vybrat záběr">
        {REAL_CUTS.map((item, i) => (
          <button key={item.poster} type="button" className="h36-cut-tick" aria-pressed={i === index} aria-label={`${item.place}: ${item.line}`} onClick={() => setIndex(i)}>
            <span className={i === index && playing ? 'is-running' : ''} />
          </button>
        ))}
        <button type="button" className="h36-cut-toggle" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Spustit sestřih' : 'Pozastavit sestřih'}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}