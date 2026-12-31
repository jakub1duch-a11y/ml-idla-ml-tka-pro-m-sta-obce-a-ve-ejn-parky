import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Image as ImageIcon, MapPin, PencilLine } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import { DESKTOP_REAL_CUTS } from '@/components/home/r35/homeFilmData';
import '@/styles/home-inquiry-cta.css';

// Use existing reviewed FHD photography; never suggest it is the user's site.
const project = DESKTOP_REAL_CUTS[0];

export default function HomeInquiryCTA() {
  return (
    <section id="poptavka-home" className="mlz-project-cta" aria-labelledby="mlz-project-cta-title" data-no-scroll-motion>
      <figure className="mlz-project-cta__visual">
        <img src={project.poster} alt="" width="1920" height="1080" loading="lazy" decoding="async" />
        <figcaption className="mlz-project-cta__credit">SKUTEČNÁ REALIZACE · JIČÍN / BENDY</figcaption>
      </figure>
      <div className="mlz-project-cta__inner">
        <p className="mlz-project-cta__kicker">VÁŠ PROJEKT · NEZÁVAZNÁ POPTÁVKA</p>
        <h2 id="mlz-project-cta-title">Mlha pro<br className="mlz-project-cta__break" /> vaše místo.</h2>
        <div className="mlz-project-cta__panel">
          <Logo size="sm" tone="light" />
          <h3>Začněte svým prostorem.</h3>
          <p>Máte náměstí, školní zahradu nebo terasu? Popište nám místo a představu. Společně najdeme vhodný tvar i řešení.</p>
          <ul className="mlz-project-cta__prep" aria-label="Co můžete připravit">
            <li><MapPin size={19} aria-hidden="true" /><span>Místo</span></li>
            <li><PencilLine size={19} aria-hidden="true" /><span>Krátký popis</span></li>
            <li><ImageIcon size={19} aria-hidden="true" /><span>Fotografie (nepovinná)</span></li>
          </ul>
          <Link className="mlz-project-cta__action" to="/poptavka">Poptat řešení <ArrowRight size={21} aria-hidden="true" /></Link>
          <p className="mlz-project-cta__note">Otevře se poptávkový formulář. Fotografie a výkresy můžete přiložit tam, nikoli zde.</p>
        </div>
      </div>
    </section>
  );
}
