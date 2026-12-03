import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import NozzleOperatingEstimate from './NozzleOperatingEstimate';
import { nozzleCountFromProduct } from '@/lib/m2OperatingModel';
export default function MlzeniKalkulator() {
  const [products,setProducts] = useState([]);
  const [slug,setSlug] = useState('');
  const [nozzles,setNozzles] = useState(5);
  useEffect(()=>{let active=true;base44.entities.Product.list().then(items=>{if(active)setProducts((items||[]).filter(p=>p.slug && !p.slug.startsWith('archived-') && /M2/.test(p.water_consumption||'')));}).catch(()=>{});return()=>{active=false;};},[]);
  const product=products.find(p=>p.slug===slug);
  return <section className="rounded-3xl border border-white/10 bg-[#071B25] p-5 text-white sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-cyan-200">Provozní kalkulace · 8 hodin</p>
    <h3 className="mt-3 font-heading text-3xl">Kolik vody spotřebuje vaše sestava?</h3>
    <p className="mt-2 text-sm text-white/80">Vyberte produkt nebo přímo počet trysek. Výsledek platí pro nepřetržité mlžení s tryskami M2.</p>
    <label className="mt-5 block text-sm font-semibold">Model mlžítka (volitelné)<select value={slug} onChange={e=>{setSlug(e.target.value);const p=products.find(x=>x.slug===e.target.value);if(p)setNozzles(nozzleCountFromProduct(p));}} className="mt-2 w-full rounded-xl bg-white p-3 text-slate-950"><option value="">Vlastní sestava M2</option>{products.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
    <div className="mt-5"><NozzleOperatingEstimate product={product} nozzles={nozzles} setNozzles={setNozzles}/></div>
    <p className="mt-4 text-xs leading-5 text-white/70">Automatizace může dobu skutečného mlžení zkrátit podle nastavení. Úsporu nezapočítáváme bez konkrétního provozního scénáře.</p>
  </section>;
}
