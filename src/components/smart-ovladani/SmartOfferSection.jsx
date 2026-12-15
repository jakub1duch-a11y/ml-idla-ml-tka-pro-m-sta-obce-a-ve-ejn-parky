import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock3, Thermometer, Smartphone, Plus } from 'lucide-react';

const PACKAGES = [
  {
    name: 'BASIC',
    label: 'Časové řízení',
    description: 'Mlžení v předem nastavených intervalech.',
    icon: Clock3,
    features: ['Automatický časový program', 'Cyklický provoz a sezónní nastavení', 'Možnost ručního spuštění'],
    use: 'Zahrady, terasy a menší samostatné instalace.',
  },
  {
    name: 'SMART',
    label: 'Čas + teplota',
    description: 'Mlžení v době provozu a při nastavené teplotě.',
    icon: Thermometer,
    featured: true,
    features: ['Funkce varianty BASIC', 'Teplotní čidlo a nastavitelný limit', 'Automatický i ruční režim'],
    use: 'Náměstí, parky, školy a sportoviště.',
  },
  {
    name: 'SMART PLUS',
    label: 'Vzdálená správa',
    description: 'Přehled a ovládání více zón nebo lokalit.',
    icon: Smartphone,
    features: ['Funkce varianty SMART', 'Vzdálené ovládání při připojení k internetu', 'Správa zón a monitoring podle osazení'],
    use: 'Technické služby a rozsáhlejší areály.',
  },
];

const STEPS = [
  ['01', 'Konzultace', 'Typ instalace, počet mlžítek a provozní režim.'],
  ['02', 'Technický návrh', 'Ventily, senzory, zóny a způsob napájení.'],
  ['03', 'Konfigurace a instalace', 'Nastavení a koordinace zapojení podle projektu.'],
  ['04', 'Předání', 'Zkouška funkcí, nastavení a zaškolení obsluhy.'],
];

const FAQ = [
  ['Musí obsluha systém každý den zapínat?', 'Ne. U automatických variant lze nastavit provozní harmonogram a podmínky spuštění.'],
  ['Co se stane, když se ochladí?', 'U varianty s teplotním řízením může systém zůstat vypnutý pod nastavenou aktivační teplotou.'],
  ['Lze řídit několik mlžítek samostatně?', 'Ano. Pokud je projekt navržen jako vícezónový, mohou mít jednotlivé větve vlastní provozní režim.'],
  ['Je možné systém ovládat ručně?', 'Ano. Podle konfigurace lze zachovat manuální ovládání vedle automatického režimu.'],
  ['Lze chytré řízení doplnit ke stávajícímu systému?', 'Často ano. Nejdříve je ale potřeba posoudit stávající hydraulické a elektrické řešení a způsob ovládání ventilů.'],
  ['Je možné ovládání na dálku?', 'Ano, u konfigurace určené pro vzdálenou správu a při dostupném datovém připojení.'],
];

export default function SmartOfferSection() {
  return <>
    <section id="varianty" data-no-scroll-motion aria-labelledby="smart-variants-title" className="scroll-mt-32 bg-[#edf5f7] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[.15em] text-[#08758b]">Řízení MLŽIDLA / přehled funkcí</p>
          <h2 id="smart-variants-title" className="mt-3 font-heading text-3xl leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">Vyberte způsob řízení mlžení.</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">Od časového programu po vzdálenou správu. Přehled představuje funkční úrovně, konkrétní označení a výbavu sestavy potvrzuje nabídka. Mlžítko může fungovat i bez chytré automatizace.</p>
        </div>

        <div className="mt-7 grid items-stretch gap-4 md:grid-cols-3 lg:mt-10 lg:gap-5">
          {PACKAGES.map((p, i) => (
            <article key={p.name} aria-labelledby={`smart-package-${i}`} className={`flex min-w-0 flex-col rounded-[22px] border p-5 lg:p-7 ${p.featured ? 'border-[#0d4159] bg-[#0c2638] text-white shadow-lg shadow-cyan-950/10' : 'border-slate-200 bg-white text-slate-950'}`}>
              <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${p.featured ? 'bg-white/10 text-[#8be8ee]' : 'bg-[#e8f6f8] text-[#086b81]'}`}><p.icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                {p.featured && <span className="rounded-full bg-[#8be8ee] px-3 py-1.5 text-xs font-bold text-[#0c2638]">Podle projektu</span>}
                {!p.featured && <span aria-hidden="true" className="font-mono text-xs text-slate-500">0{i + 1} / 03</span>}
              </div>
              <h3 id={`smart-package-${i}`} className="mt-4 font-heading text-2xl font-bold leading-tight tracking-tight">{p.name}</h3>
              <p className={`mt-1 text-sm font-semibold ${p.featured ? 'text-[#a6eef2]' : 'text-[#086b81]'}`}>{p.label}</p>
              <p className={`mt-3 text-sm leading-6 md:min-h-[72px] lg:min-h-[48px] ${p.featured ? 'text-slate-100' : 'text-slate-700'}`}>{p.description}</p>
              <ul aria-label={`Funkce ${p.name}`} className={`mt-4 space-y-2.5 border-t pt-4 ${p.featured ? 'border-white/20' : 'border-slate-200'}`}>
                {p.features.map(f => <li key={f} className="flex items-start gap-2.5 text-sm leading-6"><Check size={17} aria-hidden="true" className={`mt-1 shrink-0 ${p.featured ? 'text-[#8be8ee]' : 'text-[#08758b]'}`} /><span>{f}</span></li>)}
              </ul>
              <div className="mt-auto pt-5">
                <p className={`text-sm leading-6 ${p.featured ? 'text-slate-100' : 'text-slate-600'}`}><strong className="font-semibold">Vhodné pro:</strong> {p.use}</p>
                <Link to={`/poptavka?produkt=${encodeURIComponent(`Řízení MLŽIDLA ${p.name}`)}`} className={`mt-4 flex min-h-12 w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${p.featured ? 'bg-[#8be8ee] text-[#0c2638] hover:bg-[#b5f4f7] focus-visible:outline-[#8be8ee]' : 'border border-slate-300 text-slate-950 hover:bg-slate-50 focus-visible:outline-cyan-700'}`}>
                  Navrhnout {p.name} <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-[#c6dfe4] bg-white/80 p-4 sm:p-5">
          <p className="text-sm font-semibold text-slate-950">Výbava podle konkrétní instalace</p>
          <p className="mt-1.5 max-w-5xl text-sm leading-6 text-slate-700">Další zóny, čidla (např. déšť, vítr, pohyb), měření spotřeby, SUPLA, vhodný ventil PEVEKO a servisní šachtu řešíme podle projektu a ověřené kompatibility. Pro vzdálenou správu je nutné odpovídající připojení. Přesný rozsah a cenu stanovíme v nabídce.</p>
        </div>
      </div>
    </section>

    <section data-no-scroll-motion aria-labelledby="smart-process-title" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <h2 id="smart-process-title" className="font-heading text-3xl tracking-tight text-slate-950 lg:text-4xl">Od návrhu po předání.</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([num, title, text]) => <div key={num} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:p-5">
            <span className="font-mono text-xs font-bold text-[#08758b]">{num}</span>
            <h3 className="mt-2 font-heading text-lg font-semibold text-slate-950">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">{text}</p>
          </div>)}
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-6 text-slate-700">Při návrhu ověříme umístění technologie, přívod vody, napájení, servisní přístup a sezónní odstavení. Rozsah dokumentace a dodávky stanovíme podle projektu.</p>
        <div className="mt-10 border-t border-slate-200 pt-8">
          <h2 className="font-heading text-2xl tracking-tight text-slate-950 sm:text-3xl">Nejčastější otázky</h2>
          <div className="mt-4 divide-y divide-slate-200">
            {FAQ.map(([q, a]) => <details key={q} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold leading-6 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700 sm:text-base"><span>{q}</span><Plus size={19} aria-hidden="true" className="shrink-0 text-[#08758b] group-open:rotate-45" /></summary>
              <p className="max-w-3xl pb-4 text-sm leading-6 text-slate-700">{a}</p>
            </details>)}
          </div>
        </div>
      </div>
    </section>
  </>;
}
