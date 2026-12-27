import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { prefersStill } from '@/components/common/FilmClip';
import { HOME_FILM } from '@/components/home/r35/homeFilmData';

// Celoplošný film R35. Načítá se jen jedna verze podle šířky okna.
export default function HomeFilmHero() {
  const videoRef = useRef(null);
  const [film] = useState(() => (window.matchMedia('(max-width: 767px) and (orientation: portrait)').matches ? HOME_FILM.tall : HOME_FILM.wide));
  const [paused, setPaused] = useState(prefersStill);

  useEffect(() => {
    const video = videoRef.current;
    if (paused) { video.pause(); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.2 });
    io.observe(video);
    return () => { io.disconnect(); video.pause(); };
  }, [paused]);

  return (
    <section className="h35-hero" aria-labelledby="home-hero-title" data-no-scroll-motion>
      <video ref={videoRef} className="h35-hero-film" src={film.video} poster={film.poster} muted loop playsInline preload="none" aria-hidden="true" />
      <div className="h35-hero-shade" aria-hidden="true" />
      <div className="h35-hero-copy">
        <p className="h35-kicker">Český design · vlastní výroba HolmTec</p>
        <h1 id="home-hero-title">Osvěžení, které má tvar.</h1>
        <p className="h35-hero-lead">Nerezová mlžítka pro náměstí, parky, školy i zahrady. Jemná vodní mlha a tvar navržený pro vaše místo.</p>
        <div className="h35-actions">
          <Link to="/poptavka" className="ds-btn-primary-dark h35-cta">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link>
          <a href="#h35-produkty" className="h35-link">Prohlédnout produkty <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div id="mlz-cookie-hero-slot" data-no-scroll-motion />
      </div>
      <div className="h35-hero-foot">
        <span>Skutečné realizace a filmové návrhy MLŽIDLA</span>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Spustit video' : 'Pozastavit video'}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}