import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { prefersStill } from '@/components/common/FilmClip';
import { FILM_PRODUCTS } from '@/components/home/r35/homeFilmData';

// Produkty z úvodního filmu: aktivní pás se rozšíří a na velké obrazovce přehraje svůj záběr.
export default function HomeFilmProducts() {
  const [active, setActive] = useState(0);
  const [motion] = useState(() => !prefersStill() && window.matchMedia('(min-width: 900px) and (hover: hover)').matches);

  return (
    <section className="h35-products" id="h35-produkty" aria-labelledby="h35-products-title" data-no-scroll-motion>
      <div className="h35-head">
        <p className="h35-kicker">Produkty z filmu</p>
        <h2 id="h35-products-title">Pět tvarů. Každý pro jiné místo.</h2>
        <Link className="h35-link" to="/katalog-mlzitek">Všechny produkty <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="h35-strip">
        {FILM_PRODUCTS.map((product, index) => (
          <Link key={product.to} to={product.to} className={'h35-panel' + (index === active ? ' is-active' : '')}
            onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} aria-label={`${product.name}: ${product.line}`}>
            <img src={product.poster} alt="" loading="lazy" decoding="async" />
            {motion && index === active && product.video && <video src={product.video} poster={product.poster} autoPlay muted loop playsInline aria-hidden="true" />}
            <span className="h35-panel-shade" aria-hidden="true" />
            <span className="h35-panel-origin">{product.origin}</span>
            <span className="h35-panel-copy">
              <strong>{product.name}</strong>
              <span>{product.line}</span>
              <em>Otevřít produkt <ArrowRight size={16} aria-hidden="true" /></em>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}