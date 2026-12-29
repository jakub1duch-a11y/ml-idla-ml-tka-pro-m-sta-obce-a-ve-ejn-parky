import React from 'react';
import { Link } from 'react-router-dom';
import { getLine } from '@/lib/productFamilies';
import { getProductStudioPreview } from '@/lib/productPageMedia';
import { getOptimizedMediaUrl, getOriginalMediaUrl } from '@/lib/optimizedMedia';

// Karta Produkt z design systému se studiovým snímkem výrobku.
export default function CatalogCard({ product, recommended = false }) {
  const { url: preview, kind } = getProductStudioPreview(product);
  const fallback = (event) => {
    const original = getOriginalMediaUrl(preview);
    if (original && event.currentTarget.getAttribute('src') !== original) event.currentTarget.src = original;
  };

  return (
    <Link to={`/produkt/${product.slug}`} className="ds-card-product hekr-square-card">
      <div className="media">
        {preview && <img src={getOptimizedMediaUrl(preview)} onError={fallback} alt={product.name + (kind === 'design' ? ' – návrhové řešení' : ' – produktový pohled')} loading="lazy" decoding="async" />}
        {kind === 'design' && <span className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 text-[11px] text-slate-700">Návrhový pohled</span>}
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