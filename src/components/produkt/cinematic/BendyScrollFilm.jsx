import React from 'react';
import { Link } from 'react-router-dom';
import ScrollFilmStage from '@/components/motion/ScrollFilmStage';
import {useFilmViewport} from './ProductFilmLibrary';
import {JICIN_WIDE,GARDEN_WIDE} from '@/lib/verifiedProductMotion';

const film = (id, kicker, title, text, alt) => ({
  id, kicker, title, text, alt, portrait:id.startsWith('nemojov-'), video:'/media/reference-videos/r02/'+id+'.mp4',
  poster:'/media/reference-stills/r02/'+id+'.webp'
});
export const BENDY_SCROLL_FILMS = [
  film('jicin-namesti','Město · Jičín','Tvar, který patří do prostoru.',
    'Na Valdštejnově náměstí se BENDY přirozeně začleňuje do místa, kudy lidé procházejí.',
    'Skutečné mlžítko BENDY na Valdštejnově náměstí v Jičíně'),
  film('nemojov-detail','Zahrada · Nemojov','Jeden plynulý ohyb.',
    'Zahradní a městské provedení se liší tvarem a možnostmi přizpůsobení. Každý detail řešíme pro dané místo.',
    'Detail skutečného BENDY v zahradě v Nemojově'),
  film('nemojov-slunce','Mlha · Nemojov','Jemná mlha v letním světle.',
    'Lehký vodní aerosol se rozptyluje podle teploty, vlhkosti a větru. Krátké intervaly pomáhají přizpůsobit provoz počasí.',
    'Mlžení BENDY za slunečného počasí v Nemojově')
];
export default function BendyScrollFilm({onInquiry}) {
  const desktop=useFilmViewport();
  const chapters=BENDY_SCROLL_FILMS.map((c,i)=>desktop===true?i===0?{...c,video:JICIN_WIDE.video,poster:JICIN_WIDE.poster,portrait:false}:{...c,video:undefined}:desktop===null?{...c,video:undefined}:c);
  if(desktop===true) chapters.push({ ...GARDEN_WIDE,id:'bendy-linea-garden',kicker:'Zahrada · BENDY a LINEA',title:'Dva tvary, jedna zahrada.',text:'Skutečná kombinace oblouku a rovného sloupu v jednom prostoru.',alt:'BENDY a LINEA vedle sebe v rodinné zahradě'});
  return <ScrollFilmStage chapters={chapters} title="Od tvaru k osvěžení." id="bendy-scroll-film">
    <button type="button" className="ds-btn-primary-dark" onClick={()=>onInquiry?.()}>Poptat cenu mlžítka</button>
    <Link to="/produkt/teepee" className="scroll-film-related">Objevte také Týpí</Link>
  </ScrollFilmStage>;
}

