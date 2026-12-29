import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FILM_PRODUCTS } from '@/components/home/r35/homeFilmData';

const number = index => String(index + 1).padStart(2, '0');

// Name links open exact existing product routes. Focus/hover select the preview;
// separate controls support touch and keyboard without movement or navigation.
export default function HomeFilmProducts() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const root = useRef(null);
  const still = usePresentationStill();
  const product = FILM_PRODUCTS[active];
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold:.2});
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  const motion = !still && visible && typeof window !== 'undefined' && window.matchMedia('(min-width: 900px) and (hover: hover)').matches;
  const move = delta => setActive(index => (index + delta + FILM_PRODUCTS.length) % FILM_PRODUCTS.length);

  return <section ref={root} className="h35-products" id="h35-produkty" aria-labelledby="h35-products-title" data-no-scroll-motion>
    <div className="hekr-product-head">
      <div><p className="h35-kicker">01 / Produkty</p>
        <h2 id="h35-products-title">Vyberte tvar pro své místo.</h2>
        <p>Devět produktových řad. Každá pro jiné místo.</p>
      </div>
      <Link to="/katalog-mlzitek" className="h35-link">Všechny produkty <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
    <div className="hekr-chooser">
      <Link key={product.to} to={product.to} className={'hekr-product-media' + (product.studio ? ' is-studio' : '')} aria-label={product.name + ': ' + product.line + '. ' + product.origin}>
        <img src={product.poster} alt="" loading="lazy" decoding="async" />
        {motion && product.video && <video src={product.video} poster={product.poster} autoPlay muted loop playsInline preload="none" aria-hidden="true" />}
        <span className="hekr-product-origin">{product.origin}</span>
        <span className="hekr-product-copy"><strong>{product.name}</strong><span>{product.line}</span><em>{product.cta || 'Otevřít produkt'} <ArrowRight size={17} aria-hidden="true" /></em></span>
      </Link>
      <div className="hekr-product-rail">
        <ul aria-label="Produktové řady">
          {FILM_PRODUCTS.map((item, index) => <li key={item.to}><Link to={item.to} onFocus={() => setActive(index)} onMouseEnter={() => setActive(index)} className={index === active ? 'is-active' : ''}>
            <span aria-hidden="true">{number(index)}</span>{item.name}<ArrowUpRight size={15} aria-hidden="true" /></Link></li>)}
        </ul>
        <div className="hekr-product-navigation">
          <button type="button" onClick={() => move(-1)} aria-label="Předchozí produkt"><ArrowLeft size={20} aria-hidden="true"/></button>
          <p aria-live="polite">{number(active)} / {String(FILM_PRODUCTS.length).padStart(2,'0')} · {product.name}</p>
          <button type="button" onClick={() => move(1)} aria-label="Další produkt"><ArrowRight size={20} aria-hidden="true"/></button>
        </div>
      </div>
    </div>
  </section>;
}
