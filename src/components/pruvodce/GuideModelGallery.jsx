import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import GalleryLightbox from '@/components/GalleryLightbox';
import GuideGalleryStrip from '@/components/pruvodce/GuideGalleryStrip';
import GuideReferences from '@/components/pruvodce/GuideReferences';
import GuideVariants from '@/components/pruvodce/GuideVariants';

// Galerie jednoho doporučeného modelu: skutečné instalace a zvlášť označené vizualizace.
export default function GuideModelGallery({ product, photos, visuals, references }) {
  const variants = (product.variants || []).filter((variant) => variant?.name);
  const [lightbox, setLightbox] = useState(null);
  const open = (items, title, subtitle) => (index) => setLightbox({ images: items.map((item) => item.url), title, subtitle, index });

  return (
    <article className="border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-semibold text-foreground">{product.name}</h3>
        <Link to={`/produkt/${product.slug}`} className="ds-link-accent">Detail produktu →</Link>
      </div>
      <div className="mt-6 space-y-8">
        {photos.length > 0 ? (
          <GuideGalleryStrip
            title="Reálné instalace"
            note="Fotografie z dokončených realizací této produktové řady."
            items={photos}
            altPrefix={`${product.name}, realizace`}
            onOpen={open(photos, `${product.name} · reálné instalace`, 'Fotografie z dokončených realizací')}
          />
        ) : (
          <p className="border-l-2 border-accent pl-4 text-sm text-muted-foreground">Fotografie z realizace tohoto modelu zatím připravujeme. Níže najdete vizualizace návrhu.</p>
        )}
        {references.length > 0 && <GuideReferences references={references} />}
        {variants.length > 0 && <GuideVariants variants={variants} />}
        {visuals.length > 0 && (
          <GuideGalleryStrip
            title="Inspirace pro váš prostor"
            badge="Vizualizace"
            note="Návrhové vizualizace umístění, nikoli fotografie hotových realizací."
            items={visuals}
            altPrefix={`${product.name}, vizualizace návrhu`}
            onOpen={open(visuals, `${product.name} · vizualizace návrhu`, 'Návrhové vizualizace, nikoli fotografie realizací')}
          />
        )}
      </div>
      {lightbox && (
        <GalleryLightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          title={lightbox.title}
          subtitle={lightbox.subtitle}
          productUsed={product.name}
          onClose={() => setLightbox(null)}
        />
      )}
    </article>
  );
}