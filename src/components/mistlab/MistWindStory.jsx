import React from 'react';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';

const MEDIA = 'https://media.base44.com/';
const DEMO = MEDIA + 'videos/public/6a3ee88c10959cd3588c4d68/8ce01d043e805e9be5b95eed1eb5ee77_MLZIDLA_R28_SIMULATOR_WIND_DEMO.mp4';
const DEMO_POSTER = MEDIA + 'images/public/6a3ee88c10959cd3588c4d68/28050abb484cde27376892c8b6695f37_MLZIDLA_R28_SIMULATOR_WIND_POSTER.webp';

const STEPS = [
  ['Bezvětří', 'Mlha se drží kolem zdroje a rozptyluje se podle místního proudění vzduchu.'],
  ['Slabý až mírný vítr', 'Vítr odnáší kapky ve směru proudění. Oblak se protáhne a osvěžené místo se posune po větru.'],
  ['Silnější vítr', 'Mlha se rychleji ředí do většího objemu vzduchu. Proto při návrhu záleží na umístění prvků vůči převládajícímu směru větru.'],
];

export default function MistWindStory() {
  return <section id="mist-wind" className="mist-band mist-band-slate" data-no-scroll-motion aria-labelledby="mist-wind-title">
    <div className="mist-fog" data-mist-fog style={{ top: '8%', left: '-18%' }} aria-hidden="true" />
    <div className="mist-shell">
      <p className="mist-kicker" data-mist-reveal>01 / Vítr a rozptyl</p>
      <h2 id="mist-wind-title" data-mist-reveal>Stejná tryska, jiný vítr, jiný oblak.</h2>
      <p className="mist-lede" data-mist-reveal>Vodní mlha nemá pevný tvar. O tom, kam doletí a jak rychle zmizí, rozhoduje pohyb vzduchu, jeho teplota a vlhkost.</p>
      <div className="mist-split">
        <figure className="mist-film" data-mist-reveal>
          <video src={DEMO} poster={DEMO_POSTER} controls muted playsInline preload="none" aria-label="Ukázka simulátoru: mlha při různé síle větru" />
          <figcaption>Ukázka ze simulátoru. Jde o simulaci, nikoli o fotografii realizace.</figcaption>
        </figure>
        <div>
          <ol className="mist-steps">
            {STEPS.map(([title, text], index) => <li key={title} data-mist-reveal><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
          </ol>
          <p className="mist-note" data-mist-reveal>V sušším vzduchu je větší potenciál odparu, vyšší vlhkost odpar omezuje. Výsledek vždy závisí také na tryskách, tlaku a místě.</p>
          <div data-mist-reveal><MistLaunchButton /></div>
        </div>
      </div>
    </div>
  </section>;
}