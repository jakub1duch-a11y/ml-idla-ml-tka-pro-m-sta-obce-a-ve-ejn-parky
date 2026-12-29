import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FilmClip from '@/components/common/FilmClip';
import { SPACE_SLIDES } from '@/components/home/r35/homeFilmData';

// Prostorové návrhy v jednom přirozeně posuvném pásu bez blokování svislého scrollu.
export default function HomeSpaceReel() {
  return (
    <section className="h35-reel" data-h35-reel aria-labelledby="h35-reel-title" data-no-scroll-motion>
      <div className="h35-head">
        <p className="h35-kicker">Návrhová řešení</p>
        <h2 id="h35-reel-title">Od školního dvora po mlhoviště.</h2>
        <p className="h35-link" style={{border:0, minHeight:0, cursor:"default"}}>Posuňte galerii do stran →</p>
      </div>
      <div className="h35-track" data-h35-track tabIndex={0} role="group" aria-label="Návrhy pro různé prostory">
        {SPACE_SLIDES.map((slide) => (
          <article key={slide.to + slide.title} className="h35-slide">
            <FilmClip video={slide.video} poster={slide.poster} alt={slide.alt} caption={slide.real ? 'Skutečný záběr' : undefined} />
            <div className="h35-slide-copy">
              <p className="hekr-slide-source">{slide.real ? "Skutečný záběr" : "Návrhový / katalogový pohled"}</p>
              <h3>{slide.title}</h3>
              <p>{slide.text}</p>
              <Link className="h35-link" to={slide.to}>{slide.cta} <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}