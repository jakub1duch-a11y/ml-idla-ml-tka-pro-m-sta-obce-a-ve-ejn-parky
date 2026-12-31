import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageOff } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { getProductStudioPreview } from '@/lib/productPageMedia';
import { relatedProductSlugs } from '@/lib/productRelated.mjs';

// Jednotný zdroj studiového náhledu sdílený s katalogem.

function ModelImage({ src, fit }) {
  const [unavailable, setUnavailable] = useState(false);
  if (!src || unavailable) return <div className="grid h-full place-items-center text-slate-400" aria-label="Bez fotografie"><ImageOff size={25} aria-hidden="true" /></div>;
  return <img src={src} alt="" loading="lazy" decoding="async" onError={() => setUnavailable(true)} className="h-full w-full object-contain p-3" />;
}



export default function KruhModelStrip({ product }) {
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    let active=true;setSelected([]);const slugs=relatedProductSlugs(product.slug);
    Promise.allSettled(slugs.map(slug=>base44.entities.Product.filter({slug}))).then(results=>{
      if(active)setSelected(results.map((result,index)=>result.status==='fulfilled'?(result.value||[]).find(item=>item.slug===slugs[index]):null).filter(Boolean));
    });
    return()=>{active=false};
  }, [product.slug]);
  const models=selected.filter(m=>m.slug!==product.slug).slice(0,4);
  if(!models.length)return null;

  return (
    <section className="bg-muted py-8" aria-labelledby="kruh-modely">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <h2 id="kruh-modely" className="text-xl font-bold text-foreground">Objevte další možnosti osvěžení.</h2>
          <Link to="/katalog-mlzitek" className="text-sm font-semibold text-foreground underline-offset-4 hover:underline">Všechny produkty</Link>
        </div>
        <ul className="mt-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:px-8 lg:px-10">
          {models.map((model) => {
            const {url: src, kind} = getProductStudioPreview(model);
            const label = kind === 'design' ? 'Návrhový pohled' : kind === 'product' ? 'Produktový pohled' : '';
            const fit = 'contain';
            return (
              <li key={model.slug} className="w-[46%] shrink-0 snap-start sm:w-52">
                <Link
                  to={`/produkt/${model.slug}`}
                  className={`block h-full overflow-hidden rounded-xl border-2 bg-white text-[#123748] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087DA5] border-transparent hover:border-[#B8DFE8]`}
                >
                  <div className="relative aspect-square bg-[#FAF9F6]">
                    <ModelImage key={src} src={src} fit={fit} />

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