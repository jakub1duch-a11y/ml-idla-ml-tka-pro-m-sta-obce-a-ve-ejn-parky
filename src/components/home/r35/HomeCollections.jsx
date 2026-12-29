import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PLACE_CHAPTERS } from '@/components/home/r35/homeFilmData';

// Kolekce podle místa: tři celoplošné obrazy, které se na velké obrazovce překrývají jako filmové střihy.
export default function HomeCollections() {
  return (
    <section className="h36-col" aria-labelledby="h36-col-title" data-no-scroll-motion>
      <div className="h35-head h36-col-head">
        <p className="h35-kicker">Kolekce podle místa</p>
        <h2 id="h36-col-title">Jedno léto. Tři různá místa.</h2>
      </div>
      <div className="hekr-place-grid">{PLACE_CHAPTERS.map((chapter, index) => (
        <article key={chapter.to} className="h36-chapter">
          <img src={chapter.image} alt={chapter.alt} loading="lazy" decoding="async" />
          <div className="h36-chapter-shade" aria-hidden="true" />
          <span className="h36-chapter-origin">Návrhová vizualizace</span>
          <div className="h36-chapter-copy">
            <p className="h35-kicker">0{index + 1} / {chapter.label}</p>
            <h3>{chapter.title}</h3>
            <p>{chapter.text}</p>
            <div className="h35-actions">
              <Link className="ds-btn-primary-dark h35-cta" to={chapter.to}>{chapter.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
              {chapter.more && <Link className="h35-link" to={chapter.more[0]}>{chapter.more[1]} <ArrowRight size={16} aria-hidden="true" /></Link>}
            </div>
          </div>
        </article>
      ))}</div>
    </section>
  );
}