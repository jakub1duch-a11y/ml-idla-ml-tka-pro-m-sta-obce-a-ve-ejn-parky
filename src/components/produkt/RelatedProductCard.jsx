import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductHoverImage from '@/components/ui/ProductHoverImage';

export default function RelatedProductCard({ product, index }) {
  const isNozzle = product.slug === 'mlzici-tryska';
  return (
    <Link to={`/produkt/${product.slug}`} className="hekr-related-card group block h-full min-w-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <ProductHoverImage product={product} alt={product.name + ' – produktový náhled'} className="h-full w-full" cleanPreview />

      </div>
      <div className="py-4">
        <div className="flex items-start justify-between gap-3"><h3 className="font-heading text-lg text-slate-900">{product.name}{isNozzle && <small className="block text-xs font-normal text-secondary">Standard M2</small>}</h3><ArrowRight size={16} className="mt-1 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-secondary" /></div>
        {product.short_description && <p className="mt-2 line-clamp-2 leading-relaxed text-slate-500 text-sm">{product.short_description}</p>}
        {isNozzle && <div className="border-t border-slate-100"><p className="text-[10px] font-bold uppercase tracking-widest text-secondary hidden">Varianty</p><div className="mt-2 flex gap-2 hidden">{['M1', 'M2 · standard', 'M3'].map((item) => <span key={item} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.startsWith('M2') ? 'bg-primary text-primary-foreground' : 'bg-slate-100 text-slate-500'}`}>{item}</span>)}</div><p className="mt-3 text-[11px] text-slate-500">{product.pressure} · {product.water_consumption}</p></div>}
      </div>
    </Link>);

}