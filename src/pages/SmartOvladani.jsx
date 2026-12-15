import React, { useEffect, useState } from 'react';
import { setSEO } from '@/lib/seo';
import ClaberIntervalDemo from '@/components/smart-ovladani/ClaberIntervalDemo';
import ControlOptions from '@/components/smart-ovladani/ControlOptions';
import SuplaIntervalStudio from '@/components/smart-ovladani/SuplaIntervalStudio';
import SmartHero from '@/components/smart-ovladani/SmartHero';
import SmartBenefits from '@/components/smart-ovladani/SmartBenefits';
import SmartAppConsumptionSection from '@/components/smart-ovladani/SmartAppConsumptionSection';
import SmartSensorsSection from '@/components/smart-ovladani/SmartSensorsSection';
import SmartAutomationFlow from '@/components/smart-ovladani/SmartAutomationFlow';
import SmartCTA from '@/components/smart-ovladani/SmartCTA';
import SmartOfferSection from '@/components/smart-ovladani/SmartOfferSection';
import SmartValveMediaSection from '@/components/smart-ovladani/SmartValveMediaSection';
import SmartCoolingConcept from '@/components/smart-ovladani/SmartCoolingConcept';
import SmartCoolingCityUseCases from '@/components/smart-ovladani/SmartCoolingCityUseCases';
import SmartControlCabinetSection from '@/components/smart-ovladani/SmartControlCabinetSection';
import MlzeniKalkulator from '@/components/poradce/MlzeniKalkulator';
import ContextLinks from '@/components/common/ContextLinks';

const SMART_OVERVIEW = [
  ['01', 'Jedna řídicí vrstva', 'Ventil, senzory a zóny v jednom přehledu.'],
  ['02', 'Provoz podle pravidel', 'Čas, teplota a podmínky podle projektu.'],
  ['03', 'Data pro správu', 'Spotřeba a stav systému podle osazené konfigurace.'],
  ['04', 'Připraveno k růstu', 'Od jednoho mlžítka po více lokalit.'],
];

export default function SmartOvladani() {
  const [mobileSection, setMobileSection] = useState('prehled');
  const jumpTo = (id) => {
    setMobileSection(id);
    document.getElementById(`smart-${id}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };

  useEffect(() => {
    setSEO({
      title: 'Řízení mlžítek HolmTec – intervaly a SMART SUPLA | MLŽIDLA.cz',
      description: 'Vlastní řídicí technologie MLŽIDLA od HolmTec. Intervalové mlžení, řídicí jednotka, vodní technologie, volitelná integrace SUPLA, návody a možnosti vzdálené správy.',
      keywords: 'smart cooling, chytré městské ochlazování, smart city mlžítka, automatizace mlžení, chytré senzory mlžítka, řízení mlžného systému, PEVEKO ventil',
      canonicalPath: '/smart-ovladani',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: 'Automatizace MLŽIDLA® — chytré městské ochlazování',
            provider: { '@type': 'Organization', name: 'HolmTec' },
            areaServed: 'CZ',
            serviceType: 'Řízené ochlazování veřejného prostoru pomocí mlžných systémů, senzorů a automatizace',
            url: 'https://mlzidla.cz/smart-ovladani'
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'Co je Smart Cooling?', acceptedAnswer: { '@type': 'Answer', text: 'Smart Cooling propojuje mlžítko, hydrauliku, senzory, chytré ventily, provozní scénáře a podle konfigurace také data a vzdálenou správu.' } },
              { '@type': 'Question', name: 'Lze řídit více mlžítek samostatně?', acceptedAnswer: { '@type': 'Answer', text: 'Ano. Projekt lze rozdělit do více samostatných zón s vlastním časovým a provozním režimem.' } },
              { '@type': 'Question', name: 'Je možné automatické spuštění podle teploty?', acceptedAnswer: { '@type': 'Answer', text: 'Ano. U varianty s teplotním řízením lze nastavit aktivační teplotu a další podmínky, například časové okno.' } },
              { '@type': 'Question', name: 'Je Smart Cooling vhodný pro města a veřejný prostor?', acceptedAnswer: { '@type': 'Answer', text: 'Ano. Řešení je určeno pro náměstí, parky, školy, hřiště, sportoviště, koupaliště a další veřejné prostory.' } }
            ]
          }
        ]
      },
    });
  }, []);

  return (
    <div className="architecture-site smart-control-page min-h-screen bg-[#f5fafc]">
      <div id="smart-prehled" className="scroll-mt-28"><SmartHero /></div>
      <SmartControlCabinetSection />
      <section className="border-y border-slate-200 bg-white py-12 sm:py-16" aria-labelledby="smart-holmtec-title"><div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-10"><div><p className="text-xs font-semibold uppercase tracking-widest text-[#007e8d]">Technické zázemí HolmTec</p><h2 id="smart-holmtec-title" className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#123b45] sm:text-4xl">Od návrhu k ověření funkce.</h2><p className="mt-4 max-w-xl leading-7 text-slate-700">Výrobní a zkušební zázemí HolmTec propojuje konstrukci nerezových mlžítek s návrhem a sestavením jejich řídicí technologie. Konkrétní řešení a funkční zkoušky vycházejí z dokumentace daného projektu.</p><a href="/o-nas#vyroba" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#006c82] underline underline-offset-4">Poznat výrobní zázemí</a></div><a href="/o-nas#vyroba" className="group block overflow-hidden rounded-xl border border-slate-200"><img src="https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/779157ad6d47c6dbd3b5f036cb3cb3a7_MLZIDLA_O_nas_Poster_R02.webp" alt="Náhled firemního filmu Od nerezu k jemné mlze" className="aspect-video w-full object-cover" loading="lazy" decoding="async"/><span className="block p-3 text-sm font-semibold text-[#123b45]">Od nerezu k jemné mlze · firemní film</span></a></div></section>
      <div className="sticky top-16 z-30 mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[20px] border border-slate-200/80 bg-white/90 p-1.5 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
          <nav className="flex flex-wrap gap-1" aria-label="Navigace automatizace">
            {[['prehled','Přehled'],['automatizace','Automatizace'],['moznosti','Možnosti řízení'],['intervaly','Intervaly'],['senzory','Senzory'],['varianty','Varianty'],['api','API']].map(([id,label]) => (
              <button type="button" key={id} aria-pressed={mobileSection === id} onClick={() => jumpTo(id)}
                className={`min-h-11 flex-1 rounded-[14px] px-2 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 sm:px-3 sm:text-xs ${mobileSection === id ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}>
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      <section aria-label="Přehled Smart řízení" className="relative z-10 -mt-1 border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-slate-200 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
          {SMART_OVERVIEW.map(([index, title, text]) => (
            <div key={title} className="bg-white px-4 py-5 sm:px-6 lg:py-7">
              <p className="font-mono text-[10px] tracking-[.2em] text-cyan-700">{index}</p>
              <p className="mt-2 font-heading text-base font-semibold tracking-[-.02em] text-slate-950">{title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <SmartCoolingConcept />
      <SmartCoolingCityUseCases />
      <div id="smart-automatizace" className="scroll-mt-32"><SmartAutomationFlow /></div>
      <SmartBenefits />
      <ControlOptions />
      <ClaberIntervalDemo />
      <SuplaIntervalStudio />
      <SmartAppConsumptionSection />
      <div id="smart-senzory" className="scroll-mt-32"><SmartSensorsSection /></div>
      <SmartValveMediaSection />
      <div id="smart-varianty" className="scroll-mt-32"><SmartOfferSection /></div>
      <section className="bg-primary py-20 lg:py-24"><div className="mx-auto max-w-7xl px-6 lg:px-10"><p className="font-mono text-[11px] uppercase tracking-[.18em] text-accent">Kalkulačka provozu</p><h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.08] tracking-[-.02em] text-primary-foreground sm:text-4xl lg:text-5xl">Spočítejte orientační spotřebu vody.</h2><p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/70 sm:text-lg">Porovnejte modelovou spotřebu podle ověřených parametrů konkrétního produktu a doby provozu. Výsledek závisí na tlaku, typu trysek a zvoleném režimu.</p><div className="mt-10"><MlzeniKalkulator /></div></div></section>
      <ContextLinks eyebrow="Související obsah" title="Automatizace je jedna část celého řešení." items={[
        { path: '/jak-to-funguje', kicker: 'Princip', title: 'Jak mlžítka fungují', text: 'Technický princip mlžení, napojení a provozní souvislosti.' },
        { path: '/mestske-mlzitka', kicker: 'Produkty', title: 'Městská mlžítka', text: 'Vyberte konkrétní systém, který lze doplnit o automatizaci.' },
        { path: '/ochrana-zdravi', kicker: 'Hygiena', title: 'Ochrana zdraví', text: 'Provozní režim, voda, proplach a servis u veřejných instalací.' },
        { path: '/vyhody', kicker: 'Přínosy', title: 'Výhody a benefity', text: 'Jak automatizace přispívá ke komfortu, správě a efektivnímu provozu.' },
        { path: '/kalkulacka', kicker: 'Náklady', title: 'Kalkulačka provozu', text: 'Samostatná kalkulačka orientační spotřeby vody pro aktivní produkty.' },
        { path: '/reference', kicker: 'Praxe', title: 'Reference', text: 'Reálné instalace a ukázky řešení v provozu.' }
      ]} />
      <SmartCTA />
    </div>);

}
