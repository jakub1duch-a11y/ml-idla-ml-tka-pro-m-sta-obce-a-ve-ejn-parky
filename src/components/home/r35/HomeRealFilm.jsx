import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FilmClip from '@/components/common/FilmClip';
import { REAL_PLACES } from '@/components/home/r35/homeFilmData';

// Jeden filmový blok realizací místo dvou souběžných sekcí.
export default function HomeRealFilm() {
  const [active, setActive] = useState(0);
  const place = REAL_PLACES[active];
  const [desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width: 1024px)').matches);
  useEffect(()=>{const q=window.matchMedia('(min-width: 1024px)');const sync=()=>setDesktop(q.matches);q.addEventListener?.('change',sync);return()=>q.removeEventListener?.('change',sync);},[]);

  return (
    <section className="h35-real" id="pribeh-realizaci" aria-labelledby="h35-real-title" data-no-scroll-motion>
      <div className="h35-head">
        <p className="h35-kicker">Skutečné realizace</p>
        <h2 id="h35-real-title">Místa, kde už mlha osvěžuje.</h2>
        <Link className="h35-link" to="/reference">Všechny realizace <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="h35-real-stage">
        {desktop&&!place.desktopPoster ? <figure className="film-clip h35-real-film" aria-label="Detail realizace dostupný na její stránce"><div className="film-clip-frame" /></figure> : <FilmClip key={place.id} className="h35-real-film" video={desktop?place.desktopVideo:place.video} poster={desktop?place.desktopPoster:place.poster} alt={'Skutečný záběr: ' + place.place} caption={'Skutečný záběr · ' + place.place} />}
        <div className="h35-real-list" role="group" aria-label="Vybrat realizaci">
          {REAL_PLACES.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <span>0{index + 1}</span>{item.place}
            </button>
          ))}
          <div className="h35-real-detail" aria-live="polite">
            <p>{place.text}</p>
            <Link className="h35-link" to={place.to}>Detail: {place.place} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <div className="h35-real-cta">
        <p>Máte vlastní místo? Pošlete fotografii a pár slov. Navrhneme tvar i umístění.</p>
        <Link to="/poptavka" className="ds-btn-primary-dark h35-cta">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link>
        <div className="h35-real-links">
          <a className="h35-link" href="/aplikace/mlha-ve-vetru.html#vitr">Simulátor mlhy <ArrowRight size={16} aria-hidden="true" /></a>
          <Link className="h35-link" to="/obrazove-navody">Obrazový průvodce <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}