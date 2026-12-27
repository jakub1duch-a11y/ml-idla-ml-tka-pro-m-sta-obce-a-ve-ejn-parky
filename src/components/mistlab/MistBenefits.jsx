import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MistClip from '@/components/mistlab/MistClip';

const BENEFITS = [
  ['Napojení na běžný vodovodní řad', 'Nízkotlaké řady MLŽIDLA® navrhujeme pro provoz z vodovodního řadu podle ověřeného tlaku a průtoku v místě.'],
  ['Bez vysokotlakého čerpadla', 'Nízkotlaký princip nepotřebuje vysokotlaké čerpadlo. Sestavu tvoří voda, filtrace, řízení a trysky.'],
  ['Ochlazení odparem', 'Jemné kapky vodní mlhy se ve vzduchu částečně odpařují a odebírají z něj teplo.'],
  ['Tryska, tlak a průtok jako jeden celek', 'Trysky volíme podle tlaku a průtoku, aby mlha odpovídala místu a pohybu lidí.'],
  ['Řízení podle podmínek', 'Jednoduché intervaly nebo vlastní řízení HolmTec s volitelnou integrací SUPLA.'],
];

export default function MistBenefits() {
  return <section id="mist-benefits" className="mist-band mist-band-teal" data-no-scroll-motion aria-labelledby="mist-benefits-title">
    <div className="mist-drops" data-mist-drift aria-hidden="true" />
    <div className="mist-fog" data-mist-fog style={{ bottom: '-10%', right: '-22%' }} aria-hidden="true" />
    <div className="mist-shell">
      <p className="mist-kicker" data-mist-reveal>02 / Nízkotlaké mlžení</p>
      <h2 id="mist-benefits-title" data-mist-reveal>Proč mlžit nízkým tlakem.</h2>
      <div className="mist-split mist-split-benefits">
        <MistClip tall video="/media/reference-videos/r02/siskova-detail.mp4" still="/media/reference-stills/r02/siskova-detail.webp" alt="Detail mlžení mlžítka MRAK na zahradě MŠ Šiškova" caption="Skutečný detail mlžení · MRAK, MŠ Šiškova" />
        <div>
          <ol className="mist-steps">
            {BENEFITS.map(([title, text], index) => <li key={title} data-mist-reveal><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
          </ol>
          <p className="mist-note" data-mist-reveal>Konkrétní parametry stanovíme až po posouzení místa.</p>
          <Link className="mist-ghost" to="/jak-to-funguje" data-mist-reveal>Princip nízkotlakého mlžení <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </section>;
}