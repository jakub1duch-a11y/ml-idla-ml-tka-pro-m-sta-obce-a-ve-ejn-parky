import React,{useState} from 'react';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getVariantMedia,getArmistProfiles } from '@/lib/productVariantMedia.mjs';

function MediaFrame({media,name,compact=false}) {
  const [failed,setFailed]=useState(false);
  const good=Boolean(media?.url&&!failed);
  return <figure className={'relative w-full min-w-0 overflow-hidden border border-[#dbe1de] bg-[#f7f7f3] '+(compact?'aspect-[4/3]':'min-h-0 aspect-[4/3] sm:aspect-[16/10]')} data-variant-media={good?media.kind:'pending'}>
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#fff_10%,#f7f7f3_60%,#e0e6e3_100%)]"/>
    {good?<img src={media.url} alt={name+' – '+(media.kind==='design'?'návrhová vizualizace':'katalogový pohled')} onError={()=>setFailed(true)} className="absolute inset-0 h-full w-full object-contain p-4 sm:p-6" loading="eager" decoding="async"/>:<div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-[#526b72]"><ImageOff size={32} aria-hidden="true"/><p className="text-sm font-semibold">Náhled přesné varianty připravujeme.</p><p className="max-w-[28ch] text-xs">Nesprávný nebo obecný produktový obrázek nepoužíváme jako náhradu.</p></div>}
    {!compact&&good&&<figcaption className="absolute bottom-3 left-3 right-3 text-center text-xs font-semibold tracking-wide text-[#244b53]"><span className="inline-block max-w-full break-words bg-white/90 px-2 py-1">{media.kind==='design'?'Návrhová vizualizace · nejedná se o výrobní MASTER':'Katalogový pohled vybrané varianty'}</span></figcaption>}
  </figure>;
}

export function ArmistProfileSwitch({product}) {
  const profiles=getArmistProfiles(product.slug);
  if(!profiles.length)return null;
  return <section className="border-b border-border bg-card px-5 py-9 sm:px-8 lg:px-10" aria-label="Volba profilu Y-ARMIST">
    <div className="mx-auto max-w-5xl">
      <p className="text-xs font-semibold tracking-widest text-[#087083] uppercase">Y-ARMIST / dva samostatné produkty</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#193e46] sm:text-3xl">Kulatá trubka nebo hranatý jekl.</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6">
        {profiles.map(p=><Link key={p.slug} to={'/produkt/'+p.slug} aria-current={p.current?'page':undefined} className={'group relative block min-w-0 border bg-white p-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#097d8c] '+(p.current?'border-[#057d8b] ring-2 ring-[#057d8b] ring-offset-2':'border-[#dbe1de] hover:border-[#057d8b]')}>
          <MediaFrame key={p.slug} media={p} name={p.name} compact/>
          <div className="flex items-start gap-1 px-2 py-3">
            <div className="min-w-0 flex-1"><span className="block text-xs font-semibold text-[#54777d]">{p.current?'Právě zobrazeno':'Zobrazit produkt'}</span><strong className="mt-1 block break-words text-sm text-[#163f48] sm:text-lg">{p.label}</strong><span className="mt-1 block text-xs text-[#526b72]">{p.name} · {p.profile}</span></div>
            <ArrowUpRight size={17} aria-hidden="true" className="mt-1 shrink-0 text-[#087083]"/>
          </div>
        </Link>)}
      </div>
    </div>
  </section>;
}

export default function ProductVariantPreview({product,records,variant,onVariant}) {
  if(!records.length)return null;
  const selected=records.find(r=>r.name===variant);
  const media=selected?getVariantMedia(product,selected):null;
  return <section className="mt-6 border-t border-border pt-6" aria-labelledby="produkt-varianta">
    <p id="produkt-varianta" className="text-base font-bold text-foreground">Varianta · přesný náhled</p>
    <p className="mt-2 text-sm text-muted-foreground">Vyberte provedení. Náhled a dostupné parametry se přepnou podle katalogové varianty.</p>
    <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" role="group" aria-labelledby="produkt-varianta">
      {records.map((row,i)=><button type="button" key={row.name} onClick={()=>onVariant(row.name)} aria-pressed={variant===row.name} className={'flex min-w-0 items-center gap-3 border p-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087083] '+(variant===row.name?'border-[#087083] bg-[#e6f4f4]':'border-border bg-white hover:border-[#087083]')}>
        <span className="flex size-8 shrink-0 items-center justify-center border border-[#a5bfbe] text-xs font-semibold text-[#087083]">{String.fromCharCode(65+i)}</span>
        <span className="min-w-0 break-words text-sm font-semibold text-[#193e46]">{row.label}</span>
      </button>)}
    </div>
    {selected?<div className="mt-4 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 border border-[#dbe1de] bg-[#fbfcfa] p-3 sm:p-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" aria-live="polite">
      <MediaFrame key={selected.name+'|'+media.url} media={media} name={selected.label}/>
      <div className="min-w-0 self-center px-2 pb-3 sm:p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#087083]">Vybrané provedení</p>
        <h3 className="mt-2 break-words text-2xl font-semibold text-[#193e46]">{selected.name}</h3>
        <dl className="mt-4 divide-y divide-[#dbe1de] border-y border-[#dbe1de] text-sm">
          {[['Profil',selected.profile],['Rozměry (katalog)',selected.dimensions_mm||selected.dimensions],['Trysky',selected.nozzle_count??selected.nozzles]].map(([label,value])=><div key={label} className="flex flex-wrap justify-between gap-2 py-2.5"><dt className="text-[#526b72]">{label}</dt><dd className="min-w-0 break-words font-semibold text-[#193e46]">{value===undefined||value===null||value===''?'Neuvedeno':String(value)}</dd></div>)}
        </dl>
      </div>
    </div>:<p className="mt-4 border border-dashed border-[#b8cece] bg-[#f5f8f6] p-5 text-sm text-[#526b72]" role="status">Zvolte konkrétní variantu pro zobrazení jejího náhledu.</p>}
    {selected&&<button type="button" onClick={()=>onVariant('')} className="mt-3 min-h-11 text-sm font-medium underline underline-offset-4 text-[#087083]">Zrušit volbu a zobrazit obecné pohledy na produkt</button>}
  </section>;
}
