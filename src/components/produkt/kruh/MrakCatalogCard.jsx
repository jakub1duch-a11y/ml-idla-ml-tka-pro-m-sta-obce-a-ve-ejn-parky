import React,{useState} from 'react';
import { getProductStudioPreview } from '@/lib/productPageMedia';

// One verified catalogue family, one SKU in the live product record. The photograph is not a CAD master.
// A real spin requires approved, ordered, geometry-consistent angles or an exact approved model;
// the private R12 Veo contact sheet and prototype GLB do not meet that requirement.
export function isMrakCatalogPilot(product) {
  return product?.slug==='mlzny-mrak-1414' && Array.isArray(product.variants) && product.variants.length===1 && product.variants[0]?.name==='MRAK 10R 1414';
}

export default function MrakCatalogCard({product}) {
  const [failed,setFailed]=useState(false);
  const row=product.variants[0];
  const preview=getProductStudioPreview(product);
  const image=preview.kind==='product'?preview.url:'';
  const dimensions=row.dimensions_mm||row.dimensions;
  const nozzleCount=row.nozzle_count??row.nozzles;
  return <article className="min-w-0 pb-4" data-mrak-catalog-card aria-labelledby="mrak-catalog-title">
    {image&&!failed&&<figure className="m-0 bg-[#FAF9F6]">
      <img src={image} alt="MRAK 1414 – katalogový pohled rodiny" loading="lazy" decoding="async" onError={()=>setFailed(true)} className="block h-[clamp(240px,45vw,430px)] w-full object-contain" />
      <figcaption className="px-3 py-2 text-center text-xs text-muted-foreground">Katalogový pohled · výrobní provedení dle výkresu</figcaption>
    </figure>}
    <h2 id="mrak-catalog-title" className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{product.name}</h2>
    <dl className="mt-5 flex flex-wrap items-start gap-x-10 gap-y-4">
      {dimensions&&<div><dt className="text-xs text-muted-foreground">Rozměry (katalog)</dt><dd className="mt-1 text-xl font-semibold text-foreground">{String(dimensions).replace(/\s*[x×]\s*/g,' × ')}{String(dimensions).includes('mm')?'':' mm'}</dd></div>}
      {nozzleCount!==undefined&&nozzleCount!==null&&String(nozzleCount).trim()!==''&&<div><dt className="text-xs text-muted-foreground">Mlžicí trysky</dt><dd className="mt-1 text-xl font-semibold text-foreground">{String(nozzleCount)}</dd></div>}
    </dl>
    {product.short_description&&<p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">{product.short_description}</p>}
  </article>;
}
