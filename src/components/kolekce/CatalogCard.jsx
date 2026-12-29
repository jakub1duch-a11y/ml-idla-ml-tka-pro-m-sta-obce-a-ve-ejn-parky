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
        {playing && designFilm && <span className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 text-[11px] text-slate-700">{designFilm.label.split(' · ')[0]} · ilustrační vizualizace</span>}
        {!playing && (kind === 'design' || kind === 'context' && product.slug === 'ostrev-city') && <span className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 text-[11px] text-slate-700">{kind === 'context' ? 'Pohled z prostoru' : 'Návrhový pohled'}</span>}
        {recommended && <span className="ds-badge-primary absolute left-3 top-3">Doporučujeme</span>}
      </div>
      <div className="body">
        <div className="eyebrow">{getLine(product).label}</div>
        <h3>{product.name}</h3>
        {product.short_description && <p>{product.short_description}</p>}
        <span className="cta">Detail produktu →</span>
      </div>
    </Link>
  );
}