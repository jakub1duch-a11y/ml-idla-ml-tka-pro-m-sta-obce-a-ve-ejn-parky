import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '@/styles/mist-comparison.css';

const ZOO = 'https://mlzidla.cz/media/reference-stills/r02/zoo-mrak.webp';
export default function MistComparison() {
  const [mix, setMix] = useState(52);
  return (
    <section className="mist-compare" aria-labelledby="mist-compare-title">
      <figure className="mist-compare__figure">
        <div className="mist-compare__stage" style={{'--split': mix + '%'}}>
          <img src={ZOO} alt="Nerezová mlžná socha mezi stromy v Zoo Praha" loading="lazy" decoding="async" />
          <div className="mist-compare__layer" aria-hidden="true"><div className="mist-vapour" /></div>
          <div className="mist-compare__divider" aria-hidden="true"><span>‹ ›</span></div>
          <span className="mist-compare__tag mist-compare__tag--left" aria-hidden="true">Bez mlhy</span>
          <span className="mist-compare__tag mist-compare__tag--right" aria-hidden="true">V provozu</span>
          <input className="mist-compare__slider" type="range" min="0" max="100" step="1" value={mix} aria-label="Srovnání vzhledu bez mlhy a v provozu" aria-valuetext={mix === 100 ? 'Bez mlhy' : mix === 0 ? 'V provozu' : ((100 - mix) + ' procent ukázky mlžení')} onChange={event => setMix(Number(event.target.value))} />
        </div>
        <div className="mist-compare__actions"><button type="button" onClick={()=>setMix(100)} aria-pressed={mix===100}>Bez mlhy</button><button type="button" onClick={()=>setMix(0)} aria-pressed={mix===0}>V provozu</button></div>
        <figcaption>Zoo Praha · skutečná realizace, mlha v posuvníku je ilustrační.</figcaption>
      </figure>
      <div className="mist-compare__copy">
        <p className="mist-compare__eyebrow">01 / VZHLED A PROVOZ</p>
        <h2 id="mist-compare-title">Vypadá dobře i bez mlhy.</h2>
        <p>V klidu je mlžítko součástí prostoru. Když se spustí, jemná vodní mlha lidi přirozeně láká blíž a v horku je pocitově osvěží.</p>
        <Link className="mist-compare__cta" to="/poptavka">Navrhnout mlžení pro moje místo <ArrowRight size={17} aria-hidden="true" /></Link>
        <p className="mist-compare__fact">V jedné terénní studii snížila kombinace mlžení a stínu index pocitové tepelné zátěže UTCI téměř o 10 °C. Nejde o pokles teploty vzduchu ani garantovaný výkon našich mlžítek. <a href="https://pubmed.ncbi.nlm.nih.gov/33244662/" target="_blank" rel="noopener noreferrer">Zdroj studie</a></p>
      </div>
    </section>
  );
}
