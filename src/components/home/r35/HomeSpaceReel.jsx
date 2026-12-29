import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FilmClip from '@/components/common/FilmClip';
import { SPACE_SLIDES } from '@/components/home/r35/homeFilmData';

// Prostorové návrhy v jednom pásu: na velké obrazovce jej posouvá scroll, na mobilu prst.
export default function HomeSpaceReel() {
  const [desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
  useEffect(()=>{const q=window.matchMedia('(min-width:1024px)');const sync=()=>setDesktop(q.matches);q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[]);
  return (
    <section className="h35-reel" data-h35-reel aria-labelledby="h35-reel-title" data-no-scroll-motion>
      <div className="h35-head">
        <p className="h35-kicker">Návrhová řešení</p>
        <h2 id="h35-reel-title">Od školního dvora po mlhoviště.</h2>
      </div>
      <div className="h35-track" data-h35-track tabIndex={0} role="group" aria-label="Návrhy pro různé prostory">
        {SPACE_SLIDES.map((slide) => (
          <article key={slide.to + slide.title} className="h35-slide">
            <FilmClip key={desktop && slide.desktopVideo ? slide.desktopVideo : slide.video || slide.poster} video={desktop && slide.desktopVideo ? slide.desktopVideo : slide.video} poster={desktop && slide.desktopPoster ? slide.desktopPoster : slide.poster} alt={slide.alt} caption={slide.real ? 'Skutečný záběr' : undefined} />
            <div className="h35-slide-copy">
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