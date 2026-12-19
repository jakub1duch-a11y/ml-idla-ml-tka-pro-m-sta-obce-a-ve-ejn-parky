import React from 'react';
import { Link } from 'react-router-dom';
import { getLine } from '@/lib/productFamilies';
import { getProductPreview } from '@/lib/productPageMedia';
import { getOptimizedMediaUrl, getOriginalMediaUrl } from '@/lib/optimizedMedia';

// Karta Produkt z design systému se studiovým snímkem výrobku.
export default function CatalogCard({ product, recommended = false }) {
  const preview = getProductPreview(product);
  const fallback = (event) => {
    const original = getOriginalMediaUrl(preview);
    if (original && event.currentTarget.getAttribute('src') !== original) event.currentTarget.src = original;
  };

  return (
    <Link to={`/produkt/${product.slug}`} className="ds-card-product">
      <div className="media">
        {preview && <img src={getOptimizedMediaUrl(preview)} onError={fallback} alt={product.image_alt || product.name} loading="lazy" decoding="async" />}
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