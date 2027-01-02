import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Droplets, Gauge, Layers3, PlugZap, Ruler, Scan, Waves } from 'lucide-react';
import PdSpecTable from '@/components/produkt/new/PdSpecTable';
import PdDocuments from '@/components/produkt/new/PdDocuments';

export function formatTechnicalDimensions(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text || /^výška spec\.?$/iu.test(text) || /\b(?:undefined|NaN)\b/i.test(text)) return 'Upřesníme podle provedení';
  const incomplete = text.match(/^([\d\s.,]+)\s*[x×]\s*[-–—]\s*(?:mm)?$/iu);
  return incomplete ? `${incomplete[1].trim()} mm · druhý rozměr upřesníme` : text;
}

export default function PdSpecs({ product, compact = false }) {
  const construction = [
    product.material && { label: 'Materiál', value: product.material, icon: Layers3 },
    product.coverage_area && { label: 'Plocha pokrytí / dosah', value: product.coverage_area, icon: Ruler },
  ].filter(Boolean);
  const operation = [
    product.pressure && { label: 'Provozní tlak', value: product.pressure, icon: Gauge },
    product.water_consumption && { label: 'Spotřeba vody', value: product.water_consumption, icon: Droplets },
    product.micron_size && { label: 'Velikost kapek', value: product.micron_size, icon: Waves },
    product.power_supply && { label: 'Napájení / řízení', value: product.power_supply, icon: PlugZap },
  ].filter(Boolean);
  const variants = Array.isArray(product.variants) ? product.variants.filter((item) => item?.name) : [];
  const gate = product.slug === 'mlzna-brana-gate';
  return (
    <section className={compact ? "bg-[#F6FBFD] py-5 sm:py-6" : "bg-[#F6FBFD] py-12 sm:py-16 lg:py-20"}>
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
        {!compact && <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold text-primary">Technická specifikace</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-.035em] text-[#0A2342] sm:text-4xl">Parametry pro váš projekt</h2>
          <p className="mt-4 text-base text-muted-foreground">Konstrukce a provozní údaje produktu {product.name}. Rozměry a počty trysek jednotlivých provedení najdete ve variantách.</p>
        </div>}
        <details open={!gate} className="group rounded-2xl border border-[#D8E8ED] bg-white p-4 sm:p-5"><summary className="flex cursor-pointer items-center justify-between gap-3 rounded-lg py-2 font-semibold text-[#0A2342]">Spotřeba vody a provozní kalkulátor<ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180"/></summary><div className="pt-3">
        {operation.length > 0 ? <PdSpecTable title="Voda, mlžení a napájení" rows={operation} icon={Gauge} /> : <p className="text-sm text-muted-foreground">Provozní parametry ověříme pro konkrétní variantu.</p>}
        <Link to="/kalkulacka" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-[#BFCAC6] px-4 font-semibold text-[#0D2A2A]">Otevřít provozní kalkulátor</Link>
        </div></details>
        {variants.length > 0 && (
          <details id="varianty" open={!gate} className="group mt-4 scroll-mt-36 overflow-hidden rounded-2xl border border-[#D8E8ED] bg-white">
            <summary className="flex cursor-pointer items-center gap-3 border-b border-[#E6F0F3] p-4 sm:p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E4F6FA] text-[#087E9D]"><Scan size={21} aria-hidden="true" /></span>
              <div><h3 className="font-heading text-xl font-bold text-[#0A2342]">Rozměry a dostupná provedení</h3>
                <p className="mt-1 text-sm text-[#5A7080]">Pouze údaje z katalogu konkrétního produktu.</p></div><ChevronDown size={18} aria-hidden="true" className="ml-auto shrink-0 group-open:rotate-180"/>
            </summary>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-left text-sm">
                <thead className="bg-[#F2F8FB] text-xs uppercase tracking-wide text-[#486776]">
                  <tr><th scope="col" className="px-5 py-3 font-semibold sm:px-6">Varianta</th><th scope="col" className="px-5 py-3 font-semibold">Profil</th><th scope="col" className="px-5 py-3 font-semibold">Rozměry</th><th scope="col" className="px-5 py-3 font-semibold">Trysky</th></tr>
                </thead>
                <tbody className="divide-y divide-[#E9F0F3]">
                  {variants.map((variant, index) => (
                    <tr key={`${variant.name}-${index}`}>
                      <th scope="row" className="px-5 py-4 font-semibold text-[#0A2342] sm:px-6">{variant.name}</th>
                      <td className="px-5 py-4 text-[#426272]">{variant.profile || '—'}</td>
                      <td className="px-5 py-4 text-[#426272]">{formatTechnicalDimensions(variant.dimensions)}</td>
                      <td className="px-5 py-4 text-[#426272]">{variant.nozzles || 'Upřesníme podle provedení'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
        <details open={!gate} className="group mt-4 rounded-2xl border border-[#D8E8ED] bg-white p-4 sm:p-5"><summary className="flex cursor-pointer items-center justify-between gap-3 rounded-lg py-2 font-semibold text-[#0A2342]">Kotvení, přívod vody a stavební připravenost<ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180"/></summary><div className="pt-3">
          {construction.length > 0 && <PdSpecTable title="Konstrukce a provedení" rows={construction} icon={Ruler} />}
          <PdDocuments product={product} />
          <p className="mt-7 border-l-2 border-primary pl-4 text-sm text-muted-foreground">Kotvení, přívod vody, filtrace a případné řízení se upřesňují podle konkrétního místa a zvolené konfigurace. Chybějící údaje potvrdíme v technickém návrhu.</p>
          <Link to={'/poptavka?'+new URLSearchParams({produkt:product.slug,zprava:'Prosím o technické podklady (PDF/DWG) pro '+product.name}).toString()} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#0D2A2A] px-4 text-sm font-bold text-white">Vyžádat technické podklady</Link>
        </div></details>
      </div>
    </section>
  );
}