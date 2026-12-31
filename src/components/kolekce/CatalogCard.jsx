import React from 'react';
import { Link } from 'react-router-dom';
import { getLine } from '@/lib/productFamilies';
import { getProductStudioPreview } from '@/lib/productPageMedia';
import { getOptimizedMediaUrl, getOriginalMediaUrl } from '@/lib/optimizedMedia';
import { JICIN_WIDE, TEEPEE_WIDE, getProductDesignFilm } from '@/lib/verifiedProductMotion';

// Only exact-slug, previously inspected documentary clips. No cross-model substitutions.
const CLIPS = { 'mlzitko-bendy': JICIN_WIDE, teepee: TEEPEE_WIDE };

// Karta Produkt z design systému se studiovým snímkem výrobku.
export default function CatalogCard({ product, recommended = false }) {
  const { url: preview, kind } = getProductStudioPreview(product);
  const [playing,setPlaying]=React.useState(false);
  const designFilm=getProductDesignFilm(product.slug);
  const clip=designFilm || CLIPS[product.slug];
  const play=()=>{if(clip && window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches && !navigator.connection?.saveData)setPlaying(true);};
  const fallback = (event) => {
    const original = getOriginalMediaUrl(preview);
    if (original && event.currentTarget.getAttribute('src') !== original) event.currentTarget.src = original;
  };

  return (
    <Link to={`/produkt/${product.slug}`} className="ds-card-product hekr-square-card" onMouseEnter={play} onMouseLeave={()=>setPlaying(false)}>
      <div className="media">
        {preview && <img src={getOptimizedMediaUrl(preview)} onError={fallback} alt={product.name + (kind === 'design' ? ' – návrhové řešení' : ' – produktový pohled')} loading="lazy" decoding="async" />}
        {playing && clip && <video src={clip.video} poster={clip.poster} autoPlay muted loop playsInline preload="none" aria-hidden="true" onError={()=>setPlaying(false)} />}
      </div>
      <div className="body">
        <div className="eyebrow">{getLine(product).label}{recommended ? ' · doporučeno pro vybraný prostor' : ''}</div>
        {((playing && designFilm) || (!playing && kind === 'design')) && <p className="hekr-media-caption">Ilustrační vizualizace – konfigurace dle technických údajů</p>}
        {!playing && kind === 'context' && product.slug === 'ostrev-city' && <p className="hekr-media-caption">Pohled z prostoru</p>}
        <h3>{product.name}</h3>
        {product.short_description && <p>{product.short_description}</p>}
        <span className="hekr-catalog-detail">Detail produktu →</span>
      </div>
    </Link>
  );
}