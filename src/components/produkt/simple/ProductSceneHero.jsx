import React, { useState } from 'react';
import ProductSceneToggle from '@/components/produkt/simple/ProductSceneToggle';
import { CircleCheck } from 'lucide-react';
import { getLine } from '@/lib/productFamilies';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';

// Úvod produktové stránky podle vzoru KRUHU: velký snímek, název, jedna věta a cesta k poptávce.
export default function ProductSceneHero({ product, image, eveningImage, eveningLabel, onInquiry, onTechnical }) {
  const [evening, setEvening] = useState(false);
  const showEvening = Boolean(image && eveningImage && evening);
  const sceneImage = showEvening ? eveningImage : image;
  const features = [product.material, product.pressure, product.micron_size].filter(Boolean);

  return (
    <section id="prehled" className={`product-sites-hero ${image ? 'has-scene' : ''} bg-secondary text-secondary-foreground`}>
      {image ? (
        <div className="product-sites-hero-media relative aspect-[9/10] w-full overflow-hidden bg-secondary sm:aspect-[16/10] lg:aspect-[16/8]">
          <img
            src={sceneImage}
            srcSet={responsiveProductSrcSet(sceneImage)}
            sizes="100vw"
            alt={showEvening ? (eveningLabel || 'Večerní návrhová vizualizace') : product.image_alt || `${product.name} v prostoru`}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="product-sites-hero-shade pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary to-transparent" />
          {eveningImage && <div className="product-sites-hero-controls absolute inset-x-0 top-0 flex items-center gap-3 px-5 sm:px-8">
            <ProductSceneToggle evening={showEvening} onChange={setEvening} />
            <span className="product-scene-caption" aria-live="polite">{showEvening ? (eveningLabel || 'Večerní návrhová vizualizace') : 'Denní scéna'}</span>
          </div>}

        </div>
      ) : <div className="h-28" />}

      <div className="product-sites-hero-copy mx-auto max-w-5xl px-5 pb-10 pt-5 sm:px-8 lg:px-10">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase text-secondary-foreground">
          <span className="h-0.5 w-8 bg-accent" aria-hidden="true" /> {getLine(product).label}
        </p>
        <h1 className="mt-2 break-words font-bold text-secondary-foreground" style={{ fontSize: 'clamp(2.4rem, 10vw, 5rem)' }}>{product.name}</h1>
        {product.short_description && <p className="mt-3 max-w-xl text-lg text-secondary-foreground/85">{product.short_description}</p>}

        {features.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-secondary-foreground/90">
                <CircleCheck size={18} className="shrink-0 text-accent" aria-hidden="true" /> {feature}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={onInquiry} className="ds-btn-primary-dark">Připravit poptávku</button>
          <button type="button" aria-haspopup="dialog" aria-controls="technicke-informace" onClick={onTechnical} className="inline-flex min-h-12 items-center justify-center border border-secondary-foreground/35 px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary-foreground/10">
            Technické informace
          </button>
        </div>
      </div>
    </section>
  );
}