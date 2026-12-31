import React,{useState,useRef} from 'react';
import {Droplets,SlidersHorizontal} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription,DialogTrigger} from '@/components/ui/dialog';
import {exactNozzles,operatingVariant,waterComparison,normalizeOperatingRequest,fmtRange} from '@/lib/productWaterEstimate';
import {WATER_PRICE_CZK_M3} from '@/lib/waterCost';
const input='w-full min-h-11 rounded-lg border border-[#CBDDDE] bg-white px-3 text-[#102B3A]';
function Compare({value,hours}){
 if(!value)return <p className="rounded-xl bg-white p-4 text-sm text-[#49636A]">Počet trysek pro toto provedení upřesníme. Můžete si zkusit vlastní model v kalkulátoru.</p>;
 return <div className="grid grid-cols-2 gap-2 sm:gap-4" aria-live="polite">
 {[[`Stálé mlžení · ${hours} h`,value.continuous],[`Interval · ${hours} h`,value.interval]].map(([label,v])=><div key={label} className="min-w-0 rounded-xl bg-white p-3 sm:p-5"><p className="text-xs font-semibold text-[#49636A]">{label}</p><p className="mt-2 break-words text-[clamp(1rem,3.8vw,1.9rem)] font-bold leading-tight text-[#0E4D57]">{fmtRange(v.litres)} l</p><p className="mt-2 break-words text-base font-semibold text-[#102B3A]">{fmtRange(v.cost)} Kč</p></div>)}
 </div>;
}
export default function ProductWaterEstimate({product,variant='',quantity,onInquiry}){
 const rows=Array.isArray(product.variants)?product.variants.filter(v=>v?.name):[];
 const shown=operatingVariant(product,variant);
 const known=exactNozzles(product,shown);
 const [open,setOpen]=useState(false);
 const [s,setS]=useState({hours:8,onMinutes:5,offMinutes:2,tariff:WATER_PRICE_CZK_M3,manualNozzles:''});
 const touch=useRef(null);
 const set=(key,v)=>setS(x=>({...x,[key]:v}));
 const request=normalizeOperatingRequest(s);
 const preview=waterComparison(product,shown,quantity,{...request,hours:8,manualNozzles:null});
 const custom=waterComparison(product,shown,quantity,request);
 const advance=()=>{setOpen(false);setTimeout(()=>onInquiry({variantName:shown,operatingRequest:request}),150)};
 if(product.slug==='mlzici-tryska')return null;
 return <section className="mt-6 rounded-2xl bg-[#EAF4F3] p-4 sm:p-6" aria-label="Orientační náklady na vodu">
 <div className="flex items-start gap-3"><Droplets className="shrink-0 text-[#0E4D57]" aria-hidden="true"/><div><h3 className="text-lg font-bold text-[#102B3A]">Kolik stojí mlžení?</h3><p className="mt-1 text-sm text-[#49636A]">{shown|| (rows.length>1?'Vyberte provedení':'Provedení dle návrhu')} · {quantity} ks · 8 hodin</p></div></div>
 <div className="mt-4"><Compare value={preview} hours={8}/></div>
 <div className="mt-4 grid grid-cols-2 gap-3">
 <label className="text-xs font-semibold text-[#49636A]">Mlžení (min)<input className={input+' mt-1'} type="number" min="1" max="120" value={s.onMinutes} onChange={e=>set('onMinutes',e.target.value)}/></label>
 <label className="text-xs font-semibold text-[#49636A]">Pauza (min)<input className={input+' mt-1'} type="number" min="1" max="120" value={s.offMinutes} onChange={e=>set('offMinutes',e.target.value)}/></label>
 </div>
 <p className="mt-3 text-xs leading-relaxed text-[#49636A]">Orientační model M2, vodné a stočné {request.tariff.toLocaleString('cs-CZ')} Kč/1 000 l. Skutečná spotřeba závisí na tlaku a nastavení. Nezahrnuje ostatní náklady.</p>
 <Dialog open={open} onOpenChange={setOpen}>
 <DialogTrigger asChild><button type="button" className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E4D57] px-4 py-3 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D57]"><SlidersHorizontal size={17}/> Navrhnout vlastní řešení a spočítat provoz</button></DialogTrigger>
 <DialogContent className="!bottom-0 !top-auto !left-0 !translate-x-0 !translate-y-0 !w-full !max-w-none max-h-[92svh] overflow-y-auto rounded-t-2xl border-0 bg-[#F5FAF9] p-5 sm:!bottom-auto sm:!top-1/2 sm:!left-1/2 sm:!-translate-x-1/2 sm:!-translate-y-1/2 sm:!max-w-lg sm:rounded-2xl">
 <div onTouchStart={e=>touch.current=e.touches[0].clientY} onTouchEnd={e=>{if(touch.current!==null&&e.changedTouches[0].clientY-touch.current>65)setOpen(false);touch.current=null}} className="mx-auto h-5 w-16 touch-none sm:hidden"><div className="mx-auto mt-1 h-1.5 w-12 rounded-full bg-[#A8BDBD]"/></div>
 <DialogTitle className="text-2xl font-bold text-[#102B3A]">Váš provoz, vaše řešení</DialogTitle>
 <DialogDescription className="text-sm text-[#49636A]">{shown||product.name+' · provedení není vybráno'} · {quantity} ks. Upravte délku dne i interval, potom si můžete vyžádat cenu řešení.</DialogDescription>
 <div className="grid grid-cols-2 gap-3">
 {[[ 'hours','Provoz (h)',.5,24,.5],['tariff','Vodné a stočné (Kč / 1 000 l)',1,2000,.01],['onMinutes','Mlžení (min)',1,120,1],['offMinutes','Pauza (min)',1,120,1],...(!known?[['manualNozzles','Předpokládaný počet trysek / kus',1,100,1]]:[])].map(([key,label,min,max,step])=><label key={key} className={'text-xs font-semibold text-[#49636A] '+(key==='manualNozzles'?'col-span-2':'')}>{label}<input type="number" min={min} max={max} step={step} value={s[key]} onChange={e=>set(key,e.target.value)} className={input+' mt-1'}/></label>)}
 </div>
 <Compare value={custom} hours={request.hours}/>
 <p className="text-xs text-[#49636A]">{custom?.manual?'Vlastní odhad počtu trysek, nikoli potvrzená konfigurace. ':''}Přibližné náklady na vodu; skutečná spotřeba závisí na tlaku a nastavení.</p>
 <button type="button" onClick={advance} className="min-h-12 rounded-full bg-[#0E4D57] px-4 font-bold text-white">Zjistit cenu mého řešení</button>
 <button type="button" onClick={()=>setOpen(false)} className="min-h-11 text-sm font-semibold text-[#0E4D57] underline underline-offset-4">Zpět k produktu</button>
 </DialogContent></Dialog>
 </section>;
}
