import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';

// Vizuální vstup z HOME na stránku Mlha ve větru.
export default function HomeMistEntry() {
  return <section className="mist-home-entry" aria-labelledby="mist-home-title" data-no-scroll-motion>
    <img src="/media/reference-stills/r02/siskova-detail.webp" alt="Detail vodní mlhy z mlžítka MRAK na zahradě MŠ Šiškova" loading="lazy" decoding="async" />
    <div className="mist-home-shade" aria-hidden="true" />
    <div className="mist-drops" aria-hidden="true" />
    <div className="mist-home-copy">
      <p className="mist-kicker">Jak fungují / Interaktivní simulátor</p>
      <h2 id="mist-home-title">Vítr mění příběh mlhy.</h2>
      <p>Prozkoumejte vliv počasí a vyberte způsob řízení mlžení podle skutečných podmínek vašeho místa.</p>
      <div className="mist-actions">
        <MistLaunchButton to="/mlha-ve-vetru">Mlha ve větru</MistLaunchButton>
        <Link className="mist-ghost" to="/smart-ovladani">Chytré ovládání SUPLA <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </div>
    <span className="mist-home-caption">Skutečný záběr · MŠ Šiškova</span>
  </section>;
}