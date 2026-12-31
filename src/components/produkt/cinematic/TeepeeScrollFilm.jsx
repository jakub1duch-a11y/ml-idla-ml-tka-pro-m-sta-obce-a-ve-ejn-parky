import React from 'react';
import { Link } from 'react-router-dom';
import ScrollFilmStage from '@/components/motion/ScrollFilmStage';
import { getProductFilms, useFilmViewport } from './ProductFilmLibrary';
import {TEEPEE_WIDE} from '@/lib/verifiedProductMotion';

// Existing real-world references from Nové Město na Moravě; retain the approved
// three-legged geometry and existing media on the product, not generic 3D imagery.
const [mist, front, side] = getProductFilms('teepee');
export const TEEPEE_SCROLL_FILMS = [
 { ...front,id:'teepee-front',kicker:'Tvar · Týpí',title:'Tři nohy, otevřený prostor.',text:'Samostatně stojící nerezová trojnožka s rameny, která se nad hlavou rozbíhají do prostoru.',alt:'Týpí na náměstí v Novém Městě na Moravě, čelní záběr' },
 { ...side,id:'teepee-side',kicker:'Proporce · Týpí',title:'Lehká silueta ze všech stran.',text:'Její tvar vynikne v otevřeném prostoru. Katalogové provedení má výšku 2 400 mm a šířku 1 600 mm. Varianty TEEPEE 50 a 60 se liší průměrem trubky i počtem trysek.',alt:'Týpí v Novém Městě na Moravě, profil' },
 { ...mist,id:'teepee-mist',kicker:'Osvěžení · Týpí',title:'Mlha, která zpříjemní místo.',text:'Jemný vodní aerosol se rozptyluje do prostoru. Jeho chování závisí na počasí, nastavení a umístění.',alt:'Týpí při mlžení v Novém Městě na Moravě' },
];
export default function TeepeeScrollFilm({onInquiry,onConfigure}) {
 const desktop=useFilmViewport();
 const chapters=TEEPEE_SCROLL_FILMS.map((c,i)=>desktop===true?i===0?{...c,video:TEEPEE_WIDE.video,poster:TEEPEE_WIDE.poster,portrait:false,alt:TEEPEE_WIDE.title}:i===2?{...c,video:undefined}:c:desktop===null?{...c,video:undefined}:c);
 return <ScrollFilmStage chapters={chapters} title="Osvěžení ze tří směrů." id="teepee-scroll-film">
  <button type="button" className="ds-btn-primary-dark" onClick={()=>onInquiry?.()}>Poptat cenu mlžítka</button>
  {onConfigure && <button type="button" onClick={onConfigure} className="scroll-film-related">Vybrat provedení</button>}
  <Link to="/reference/teepee-nove-mesto-na-morave" className="scroll-film-related">Realizace v Novém Městě na Moravě</Link>
 </ScrollFilmStage>;
}
