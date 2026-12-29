import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { USAGE_PACKAGES, usageKey } from '@/lib/usagePackages';
import { getProductStudioPreview } from '@/lib/productPageMedia';
import usePresentationStill from '@/components/motion/usePresentationStill';
import FilmClip from '@/components/common/FilmClip';
import { GARDEN_WIDE } from '@/lib/verifiedProductMotion';
import { usagePackageInquiryUrl } from '@/lib/usagePackageInquiry.mjs';

// Show one real combined reference only when both exact product slugs match.
// Other sets are clearly marked editorial collages, not invented installations.
function AssemblyVisual({ items }) {
  const still=usePresentationStill();
  const gardenPair = items.length === 2 && items.some(p => p.slug === 'mlzitko-bendy') && items.some(p => p.slug === 'linea-mlzitko');
  return <figure className="relative m-0 overflow-hidden rounded-t-[1.25rem] bg-[#F0EFEB]">
    {gardenPair ? <>
      <div className="relative aspect-video w-full overflow-hidden"><FilmClip video={still?undefined:GARDEN_WIDE.video} poster={GARDEN_WIDE.poster} alt="Skutečná ukázka BENDY a LINEA v jedné rodinné zahradě" contain className="absolute inset-0 h-full w-full" /></div>
      <figcaption className="bg-[#E7F4F2] px-4 py-2 text-[11px] font-medium leading-4 text-[#075D70]">Ukázka společného použití · skutečná zahrada</figcaption>
    </> : <>
      <div className="relative grid aspect-video min-h-[145px] grid-cols-2 divide-x divide-[#D5DCD9] overflow-hidden bg-gradient-to-br from-white to-[#E9E8E2]">
        {items.map(p => <AssemblyProductImage key={p.slug} product={p} />)}
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-[#0E4D57] text-white shadow-sm"><Plus size={16} /></span>
      </div>
      <figcaption className="bg-[#E7F4F2] px-4 py-2 text-[11px] font-medium leading-4 text-[#075D70]">Návrhová kombinace · samostatné produktové náhledy, nikoli realizace</figcaption>
    </>}
  </figure>;
}

function AssemblyProductImage({ product }) {
  const [failed, setFailed] = useState(false);
  const preview = getProductStudioPreview(product);
  // Deliberately decline arbitrary legacy galleries, uncertain contexts, and private proposals.
  const image = preview.kind === 'product' ? preview.url : '';
  return <div className="flex min-w-0 flex-col items-center justify-center px-2 py-2 sm:p-3">
    {image && !failed ? <img src={image} alt={`Katalogový produktový náhled: ${product.name}`} loading="lazy" decoding="async" onError={() => setFailed(true)} className="min-h-0 w-full flex-1 object-contain" /> : <div className="flex min-h-0 flex-1 items-center px-1 text-center text-xs text-slate-600">Ověřený náhled zatím není k dispozici</div>}
    <span className="mt-1 text-center text-[10px] font-medium leading-tight text-slate-700 sm:text-xs">{product.name}</span>
  </div>;
}

export default function UsagePackages({ products = [], categoryTitle }) {
  const data = USAGE_PACKAGES[usageKey(categoryTitle)];
  if (!data || !products.length) return null;
  const bySlug = new Map(products.map(p => [p.slug, p]));
  const sets = data.sets.map(([name, ids, description]) => ({ name, items: ids.map(id => bySlug.get(id)).filter(Boolean), description, expected: ids.length })).filter(s => s.items.length === s.expected);
  const recommended = data.rec.map(id => bySlug.get(id)).filter(Boolean);
  if (!sets.length && !recommended.length) return null;
  return <div className="mb-12 border-b border-slate-200 pb-10" aria-labelledby="usage-packages-title">
    <p className="font-mono text-xs uppercase tracking-[.18em] text-cyan-700">Doporučené kombinace / {data.title}</p>
    <h3 id="usage-packages-title" className="mt-3 text-2xl font-semibold text-slate-950 sm:text-3xl">Sestavte osvěžovací zónu</h3>
    <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Vyberte kombinaci, která se hodí k vašemu prostoru. Počet prvků, rozmístění a cenu připravíme podle místa a skutečných provozních podmínek; nejde o hotové bezpečnostně posouzené instalace.</p>
    <div className="mt-6 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
      {sets.map((set, i) => <article key={set.name} className="group flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-[#D8E1DF] bg-white shadow-sm">
        <AssemblyVisual items={set.items} />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[.16em] text-[#075D70]">SET {String(i + 1).padStart(2, '0')} / {set.items.length} typy prvků</span>
          <h4 className="mt-2 text-xl font-semibold tracking-tight text-[#07131D]">{set.name}</h4>
          <div className="mt-4 flex flex-wrap items-center gap-2">{set.items.map((p,j) => <React.Fragment key={p.slug}>{j > 0 && <Plus size={14} className="shrink-0 text-slate-400" aria-hidden="true" />}<Link to={'/produkt/' + encodeURIComponent(p.slug)} className="font-medium text-[#075D70] underline underline-offset-4">{p.name}</Link></React.Fragment>)}</div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{set.description}</p>
          <div className="mt-auto pt-6"><Link className="inline-flex min-h-12 w-full items-center justify-between gap-2 rounded-full bg-[#0E4D57] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#07131D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D57]" aria-label={`Poptat sestavu ${set.name}`} to={usagePackageInquiryUrl(set, data.title)}>Poptat tuto sestavu <ArrowRight size={17} className="shrink-0" /></Link></div>
        </div>
      </article>)}
    </div>
    {recommended.length > 0 && <div className="mt-7"><p className="mb-3 text-xs font-mono uppercase tracking-wide text-slate-500">Doporučené produkty pro tento prostor</p><div className="flex flex-wrap gap-2">{recommended.map(p => <Link className="rounded-full border border-slate-300 px-3 py-2 text-sm text-slate-800 hover:border-cyan-600" key={p.slug} to={'/produkt/' + encodeURIComponent(p.slug)}>{p.name} <span aria-hidden="true">→</span></Link>)}</div></div>}
  </div>;
}
