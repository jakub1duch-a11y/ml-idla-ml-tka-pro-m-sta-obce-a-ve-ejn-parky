import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { getProductPreview } from '@/lib/productPageMedia';

const SLUGS = ['mlzitko-kruh', 'mlzitko-steblo', 'mlzitko-bendy', 'mlzny-mrak-1414', 'ostrev-city', 'teepee'];

export default function KruhModelStrip({ product }) {
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    base44.entities.Product.filter({ slug: { $in: SLUGS } }).then((found) => {
      setSelected(SLUGS.map((slug) => found.find((item) => item.slug === slug)).filter(Boolean));
    });
  }, []);
  const models = selected.some((item) => item.slug === product.slug) ? selected : [product, ...selected];

  return (
    <section className="bg-muted py-8" aria-labelledby="kruh-modely">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <h2 id="kruh-modely" className="text-xl font-bold text-foreground">Vybrané modely</h2>
          <Link to="/katalog-mlzitek" className="text-sm font-semibold text-foreground underline-offset-4 hover:underline">Všechny produkty</Link>
        </div>
        <ul className="mt-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:px-8 lg:px-10">
          {models.map((model) => {
            const current = model.slug === product.slug;
            return (
              <li key={model.slug} className="w-[46%] shrink-0 snap-start sm:w-52">
                <Link
                  to={`/produkt/${model.slug}`}
                  aria-current={current ? 'page' : undefined}
                  className={`relative block aspect-square overflow-hidden border-[3px] bg-card ${current ? 'border-accent' : 'border-transparent'}`}
                >
                  <img src={model.hero_background_url || getProductPreview(model)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-secondary/85 to-transparent" aria-hidden="true" />
                  {current && (
                    <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center bg-accent text-accent-foreground">
                      <Check size={16} aria-hidden="true" />
                    </span>
                  )}
                  <span className="absolute bottom-3 left-3 right-3 text-base font-bold uppercase text-secondary-foreground">{model.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}