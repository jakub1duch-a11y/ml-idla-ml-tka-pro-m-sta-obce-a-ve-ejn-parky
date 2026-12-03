import React from 'react';
import { Droplets, Clock3, WalletCards, Ruler } from 'lucide-react';
import { WATER_PRICE_CZK_M3 } from '@/lib/waterCost';
import { coverageFromProduct, m2OperatingRange } from '@/lib/m2OperatingModel';
const fmt = new Intl.NumberFormat('cs-CZ',{maximumFractionDigits:2});
const range = a => a.map(x=>fmt.format(x)).join('–');
export default function NozzleOperatingEstimate({product, nozzles, setNozzles, tariff = WATER_PRICE_CZK_M3}) {
  const model = m2OperatingRange(nozzles, tariff);
  const coverage = coverageFromProduct(product);
  return <div className="rounded-2xl border border-cyan-900/10 bg-[#F0F8FA] p-5 text-[#0D2F4F]">
    <div className="flex items-center gap-2"><Droplets size={18}/><h3 className="text-sm font-bold">Orientační provoz · tryska M2</h3></div>
    <label className="mt-4 block text-sm font-semibold">Požadovaný počet trysek celkem
      <input type="number" min="1" max="2000" value={nozzles} onChange={e=>setNozzles(Math.min(2000,Math.max(1,Math.floor(Number(e.target.value)||1))))} className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3"/>
    </label>
    <input aria-label="Počet trysek" type="range" min="1" max={Math.max(100,nozzles)} value={nozzles} onChange={e=>setNozzles(Number(e.target.value))} className="mt-3 w-full accent-[#087A9B]"/>
    <div className="mt-4 grid grid-cols-2 gap-3">
      {[[Droplets,'Spotřeba za hodinu',range(model.hourly)+' l'],[Clock3,'8 h nepřetržitě',range(model.litres)+' l'],[WalletCards,'Cena vody za 8 h',range(model.cost)+' Kč'],[Ruler,'Ochlazovací prostor',coverage ? range([coverage.min,coverage.max])+' m² / prvek':'Dle návrhu']].map(([Icon,label,value])=><div key={label} className="min-w-0 rounded-xl bg-white p-3"><Icon size={16} className="text-cyan-700"/><span className="mt-2 block text-xs text-slate-600">{label}</span><strong className="mt-1 block text-base tabular-nums sm:text-lg">{value}</strong></div>)}
    </div>
    <p className="mt-3 text-xs leading-5 text-slate-600">Model M2: 6,4–17,7 l/h na trysku; modelová sazba vodného a stočného {fmt.format(tariff)} Kč/m³. Skutečná spotřeba závisí na tlaku. {coverage ? 'Plocha dle produktových údajů, ne součet ploch trysek.' : 'Plochu v m² potvrdíme podle orientace trysek, větru, vlhkosti a rozmístění.'}</p>
  </div>;
}
