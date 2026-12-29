import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FILM_PRODUCTS } from '@/components/home/r35/homeFilmData';

// Produkty z úvodního filmu: aktivní pás se rozšíří a na velké obrazovce přehraje svůj záběr.
export default function HomeFilmProducts() {
  const fallback={STÉBLO:'/media/studio/steblo-studio.webp',MRAK:'/media/studio/mrak-studio.webp',GATE:'/media/studio/gate-studio.webp'};
  const [active, setActive] = useState(0);
  const root=useRef(null);
  const strip=useRef(null);
  const [visible,setVisible]=useState(false);
  useEffect(()=>{if(!root.current||!('IntersectionObserver' in window))return;const io=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{threshold:.35});io.observe(root.current);return ()=>io.disconnect();},[]);
  const still = usePresentationStill();
  const [desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
  useEffect(()=>{const q=window.matchMedia('(min-width:1024px)');const sync=()=>setDesktop(q.matches);q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[]);
  const motion = !still && visible && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches;
  const move = (delta) => {
    const next = (active + delta + FILM_PRODUCTS.length) % FILM_PRODUCTS.length;
    setActive(next);
    requestAnimationFrame(() => strip.current?.children[next]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:still?'auto':'smooth'}));
  };

  return (
    <section ref={root} className="h35-products" id="h35-produkty" aria-labelledby="h35-products-title" data-no-scroll-motion>
      <div className="h35-head">
        <p className="h35-kicker">Produktové příběhy</p>
        <h2 id="h35-products-title">Devět produktových řad. Každá pro jiné místo.</h2>
        <div className="h35-carousel-actions"><button type="button" onClick={()=>move(-1)} aria-label="Předchozí produkt"><ArrowLeft size={20} aria-hidden="true"/></button><button type="button" onClick={()=>move(1)} aria-label="Další produkt"><ArrowRight size={20} aria-hidden="true"/></button><Link className="h35-link" to="/katalog-mlzitek">Všechny produkty <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </div>
      <div ref={strip} className="h35-strip h35-strip--expanded">
        {FILM_PRODUCTS.map((product, index) => (
          <Link key={product.to} to={product.to} className={'h35-panel' + (index === active ? ' is-active' : '') + ((product.studio || desktop&&!product.desktopPoster&&product.name!=='KATALOG') ? ' is-studio' : '')}
            onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} aria-label={`${product.name}: ${product.line}. ${product.origin}`}>
            {desktop ? <img src={product.desktopPoster||fallback[product.name]||product.poster} alt="" loading="lazy" decoding="async" style={!product.desktopPoster&&product.name!=='KATALOG'?{objectFit:'contain'}:undefined}/> : <img src={product.poster} alt="" loading="lazy" decoding="async" />}
            {motion && index === active && product.desktopPoster && product.video && <video src={product.video} poster={product.desktopPoster || product.poster} autoPlay muted loop playsInline preload="none" onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth<1920||v.videoHeight<1080||Math.abs(v.videoWidth/v.videoHeight-16/9)>.025){v.pause();v.style.display="none";}}} aria-hidden="true" />}
            <span className="h35-panel-shade" aria-hidden="true" />
            
            <span className="h35-panel-copy">
              <strong>{product.name}</strong>
              <span>{product.line}</span>
              <em>{product.cta || 'Otevřít produkt'} <ArrowRight size={16} aria-hidden="true" /></em>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}