import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getProductStudioPreview } from '@/lib/productPageMedia';
import { getLine } from '@/lib/productFamilies';
import { getOptimizedMediaUrl, getOriginalMediaUrl } from '@/lib/optimizedMedia';
import GuideVariants from './GuideVariants';

export default function GuideRecommendationCard({ product, recommended, proposal }) {
  const {url, kind}=getProductStudioPreview(product);
  const [unavailable, setUnavailable]=useState(false);
  const [contextUnavailable,setContextUnavailable]=useState('');
  const studio=kind==='product' && url && !unavailable;
  const contextCandidate=proposal?.url || (kind!=='product'?url:'');
  const context=contextCandidate && contextUnavailable!==contextCandidate?contextCandidate:'';
  const handleError=e=>{
    const original=getOriginalMediaUrl(url);
    if(original && e.currentTarget.getAttribute('src')!==original) e.currentTarget.src=original;
    else setUnavailable(true);
  };
  return <article className="flex min-w-0 flex-col overflow-hidden border border-border bg-card">
    {studio ? <div className="relative isolate overflow-hidden bg-slate-100 p-5">
      {proposal && <img className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20 grayscale" src={proposal.url} alt="" aria-hidden="true" loading="lazy" decoding="async" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/20 to-white/90" aria-hidden="true" />
      {recommended && <span className="ds-badge-primary absolute left-3 top-3 z-10">Doporučujeme</span>}
      <div className="relative mx-auto flex aspect-square max-h-[280px] w-full items-center justify-center p-5">
        <img className="h-full w-full object-contain drop-shadow-sm" src={getOptimizedMediaUrl(url)} onError={handleError} alt={product.name+' — studiový pohled'} loading="lazy" decoding="async" />
      </div>
      {proposal && <p className="mt-1 text-center text-xs text-slate-600">Pozadí: ilustrační vizualizace · {proposal.label}</p>}
      <p className="mt-1 text-center text-xs text-slate-600">Studiový pohled na model, nikoli výkres varianty.</p>
    </div> : context && <figure className="relative overflow-hidden bg-slate-100">
      {recommended && <span className="ds-badge-primary absolute left-3 top-3 z-10">Doporučujeme</span>}
      <img className="aspect-square w-full object-cover" src={context} alt={product.name+' — ilustrační pohled'} loading="lazy" decoding="async" onError={()=>setContextUnavailable(context)} />
      <figcaption className="bg-white px-4 py-2 text-xs text-slate-600">Ilustrační pohled · konfigurace dle technických údajů</figcaption>
    </figure>}
    <div className="flex flex-1 flex-col p-5">
      {recommended && !studio && !context && <span className="ds-badge-primary mb-3 self-start">Doporučujeme</span>}
      <p className="font-mono text-xs uppercase text-muted-foreground">{getLine(product).label}</p>
      <h3 className="mt-2 text-xl font-bold text-foreground">{product.name}</h3>
      {product.short_description && <p className="mt-3 text-sm text-muted-foreground">{product.short_description}</p>}
      <GuideVariants variants={product.variants}/>
      <Link to={'/produkt/'+product.slug} className="ds-link-accent mt-auto pt-6">Detail produktu →</Link>
    </div>
  </article>;
}
