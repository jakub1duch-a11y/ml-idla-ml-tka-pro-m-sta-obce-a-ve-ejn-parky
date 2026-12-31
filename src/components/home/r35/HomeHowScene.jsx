import React,{useEffect,useState} from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FilmClip from '@/components/common/FilmClip';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';
import { HOW_FILM, DESKTOP_REAL_CUTS } from '@/components/home/r35/homeFilmData';

const STEPS = [
  ['Voda', 'Přímé napojení na vodovodní řad.'],
  ['Tryska', 'Nízký tlak rozptýlí vodu do jemné mlhy.'],
  ['Mlha', 'Vítr a místo určí, kam se mlha ponese.'],
];

// Jak to funguje: skutečný detail z provozu, kamera se při scrollu přibližuje.
// Místo pro budoucí schválený 3D render: stačí vyměnit HOW_FILM v homeFilmData.js.
export default function HomeHowScene() {
  const [desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
  useEffect(()=>{const q=window.matchMedia('(min-width:1024px)');const sync=()=>setDesktop(q.matches);q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[]);
  const scene=desktop?DESKTOP_REAL_CUTS[0]:HOW_FILM;
  return (
    <section className="h35-how" aria-labelledby="h35-how-title" data-no-scroll-motion>
      <FilmClip className="h35-how-film" cam video={scene.video} poster={scene.poster} alt={desktop?"Skutečný detail mlžení · Jičín":HOW_FILM.alt} caption={desktop?"Skutečný záběr · Jičín":"Skutečný záběr · Nemojov"} />
      <div className="h35-how-shade" aria-hidden="true" />
      <div className="mist-drops" aria-hidden="true" />
      <div className="h35-how-copy">
        <p className="h35-kicker">Jak to funguje</p>
        <h2 id="h35-how-title">Z vody mlha. Z horka úleva.</h2>
        <ol className="h35-steps">
          {STEPS.map(([name, text], index) => <li key={name}><span>0{index + 1}</span><strong>{name}</strong><p>{text}</p></li>)}
        </ol>
        <p className="h35-note">Při orientační terénní zkoušce v Nemojově za slunečného počasí klesl po zapnutí mlžení údaj na teploměru z přibližně 28–29 °C na 25 °C. Výsledek závisí na podmínkách místa.</p>
        <div className="h35-actions">
          <MistLaunchButton>Spustit simulátor mlhy</MistLaunchButton>
          <Link className="h35-link" to="/obrazove-navody">Obrazový průvodce <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}