import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ImageOff } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { getProductStudioPreview } from '@/lib/productPageMedia';

// Jednotný zdroj studiového náhledu sdílený s katalogem.

function ModelImage({ src, fit }) {
  const [unavailable, setUnavailable] = useState(false);
  if (!src || unavailable) return <div className="grid h-full place-items-center text-slate-400" aria-label="Bez fotografie"><ImageOff size={25} aria-hidden="true" /></div>;
  return <img src={src} alt="" loading="lazy" decoding="async" onError={() => setUnavailable(true)} className="h-full w-full object-contain p-3" />;
}

const SLUGS = ['mlzitko-kruh', 'mlzitko-steblo', 'mlzitko-bendy', 'mlzny-mrak-1414', 'ostrev-city', 'teepee'];

export default function KruhModelStrip({ product }) {
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    base44.entities.Product.filter({ slug: { $in: SLUGS } }).then((found) => {
      setSelected(SLUGS.map((slug) => found.find((item) => item.slug === slug)).filter(Boolean));
    }).catch(() => setSelected([]));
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
            const {url: src, kind} = getProductStudioPreview(model);
            const label = kind === 'design' ? 'Návrhový pohled' : kind === 'product' ? 'Produktový pohled' : '';
            const fit = 'contain';
            return (
              <li key={model.slug} className="w-[46%] shrink-0 snap-start sm:w-52">
                <Link
                  to={`/produkt/${model.slug}`}
                  aria-current={current ? 'page' : undefined}
                  className={`block h-full overflow-hidden rounded-xl border-2 bg-white text-[#123748] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087DA5] ${current ? 'border-[#087DA5]' : 'border-[#D5E8EF]'}`}
                >
                  <div className="relative aspect-square bg-[#FAF9F6]">
                    <ModelImage key={src} src={src} fit={fit} />
                  {current && (
                    <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#087DA5] text-white">
                      <Check size={16} aria-hidden="true" />
                    </span>
                  )}
                  </div>
                  <div className="px-3 py-2.5">
                    <span className="block text-sm font-bold">{model.name}</span>
                    {label && <span className="mt-0.5 block text-[11px] text-slate-600">{label}</span>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}