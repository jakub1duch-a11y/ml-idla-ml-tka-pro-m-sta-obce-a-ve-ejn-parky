import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import '@/styles/home-calm-hero.css';

const photo = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/04b9cc89e_ZOO_Praha_originalni_zaber_02.jpg';

export default function CalmHomeHero() {
  return (
    <section className="mist-lead" aria-labelledby="mist-lead-title">
      <div className="mist-lead__shell">
        <div className="mist-lead__copy">
          <p className="mist-lead__eyebrow"><span aria-hidden="true" /> MLŽIDLA® BY HOLMTEC</p>
          <h1 id="mist-lead-title">Ochlazení,<br />které má <em>tvar.</em></h1>
          <p className="mist-lead__desc">Navrhujeme a vyrábíme nerezová mlžítka, která v horkých dnech osvěží náměstí, parky i školní dvory.</p>
          <div className="mist-lead__actions">
            <Link to="/poptavka" className="mist-lead__primary">Nezávazná poptávka <ArrowRight size={19} aria-hidden="true" /></Link>
            <a href="#ml-home26-spaces" className="mist-lead__secondary">Najít řešení pro mé místo <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <p className="mist-lead__fact">Vlastní výroba v Trutnově <span aria-hidden="true">·</span> Řešení na míru</p>
        </div>
        <figure className="mist-lead__figure">
          <Link className="mist-lead__photo" to="/reference/6a42491409abbf575447aaeb">
            <img src={photo} alt="Návštěvníci u nerezové mlžné sochy v areálu Zoo Praha" fetchPriority="high" decoding="async" />
            <span className="mist-lead__caption"><span><small>SKUTEČNÁ REALIZACE</small><strong>Zoo Praha</strong></span><ArrowUpRight size={21} aria-hidden="true" /><span className="sr-only">Detail realizace</span></span>
          </Link>
        </figure>
      </div>
    </section>
  );
}
