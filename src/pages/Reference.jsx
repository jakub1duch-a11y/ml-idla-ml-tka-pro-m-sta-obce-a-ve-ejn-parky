import React, { useEffect } from 'react';
import { ArrowRight, Building2, Trees, Hotel, Utensils, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { setSEO } from '@/lib/seo';
import ReferenceMetrics from '@/components/premium/ReferenceMetrics';
import ReferenceShowcase from '@/components/premium/ReferenceShowcase';

const sectors = [
{ Icon: Building2, label: 'Města', path: '/mlzitka-pro-mesta-obce' },
{ Icon: Trees, label: 'Parky', path: '/kategorie/parky-hriste' },
{ Icon: Hotel, label: 'Hotely', path: '/kategorie/komercni' },
{ Icon: Utensils, label: 'Restaurace', path: '/kategorie/komercni' }];



export default function Reference() {
  useEffect(() => setSEO({
    title: 'Reference mlžítek a mlžných bran – realizace pro města a zahrady',
    description: 'Skutečné realizace nerezových mlžítek, mlžných bran a ochlazovacích zón v ZOO Praha, Jičíně, Polné, školách i zahradách. Fotografie a videa projektů.',
    canonicalPath: '/reference'
  }), []);

  return (
    // A long, asynchronously populated gallery must remain visible even if a
    // scroll observer cannot reach its intersection threshold on a phone.
    <div data-no-scroll-motion className="arch-reference bg-background">
      <section className="arch-reference-hero relative overflow-hidden bg-primary lg:min-h-[760px]">
        <img src="https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b13bbe24033ffb3d422e067bc62e7ff7_MLZ_R053_BENDY_LINEA_REAL_GARDEN_POSTER_1920x1080.webp" alt="BENDY a LINEA v rodinné zahradě" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="arch-reference-shade absolute inset-0 bg-gradient-to-r from-[#041c28]/95 via-[#082f3f]/78 to-[#041c28]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041c28]/70 via-transparent to-[#041c28]/10" />

        <div className="relative mx-auto grid min-h-[560px] max-w-7xl items-end gap-8 px-4 pb-12 pt-28 sm:min-h-[680px] sm:px-6 sm:pt-32 lg:min-h-[760px] lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:pb-20 lg:pt-36">
          <div className="max-w-3xl">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Reference MLŽIDLA®</p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-[-0.02em] text-white">Realizace mlžítek, mlžných bran a mlhovišť</h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[hsl(var(--background))]">Od ZOO Praha přes náměstí a parky až po hotely a soukromé zahrady. Navrhujeme nerezové mlžicí systémy, které spojují funkci, design a spolehlivý provoz.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/poptavka" className="btn-metallic-mist inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold">Poptat podobné řešení <ArrowRight size={16} /></Link>
              <a href="#realizace" className="btn-secondary-outline inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white">Prohlédnout realizace <ArrowRight size={16} /></a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/82">
              <span className="inline-flex items-center gap-2 text-[hsl(var(--background))]"><ShieldCheck size={16} className="text-cyan" /> Český návrh a výroba</span>
              <span className="inline-flex items-center gap-2 text-[hsl(var(--background))]"><MapPin size={16} className="text-cyan" /> Realizace po celé ČR</span>
            </div>
          </div>

          <div className="hidden lg:block">
            <Link to="/blog/zoo-praha-mlzitka-sest-nerezovych-soch" className="arch-reference-feature group ml-auto block max-w-md border border-white/20 bg-[#062d3b]/88 p-7 text-white shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan/60 hover:bg-[#062d3b]/95">
              <div className="flex items-center gap-3"><Sparkles size={18} className="text-cyan" /><p className="font-mono text-[10px] uppercase tracking-[.16em] text-cyan">Z magazínu MLŽIDLA.cz</p></div>
              <h2 className="mt-5 font-heading text-3xl tracking-[-0.01em]">ZOO Praha</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/82">Šest autorských nerezových mlžných soch. Příběh spolupráce designérů, projektantů a výroby HolmTec.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-cyan">Přečíst redakční příběh <ArrowRight size={15} /></span>
            </Link>
          </div>
        </div>
      </section>

      <ReferenceMetrics />

      <section id="realizace" className="arch-reference-gallery scroll-mt-20 bg-[#F5F8F9] pt-16 lg:pt-24" aria-labelledby="reference-realizace-title">
        <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.19em] text-teal-700">Dokončené projekty · fotografie a videa</p>
          <h2 id="reference-realizace-title" className="max-w-4xl font-heading text-3xl leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Skutečné realizace mlžítek pro města, školy, ZOO i zahrady.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            Podívejte se, jak nerezová mlžítka, mlžné brány a mlžné zóny fungují v konkrétních místech.
            U každé realizace najdete příběh projektu, fotografie, dostupná videa a informace o použitých prvcích.
          </p>
        </div>
        <ReferenceShowcase />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8" aria-label="Mlžítka podle typu prostoru">
        <div className="grid grid-cols-2 overflow-hidden border border-slate-200 bg-white lg:grid-cols-4">
          {sectors.map(({ Icon, label, path }) =>
            <Link to={path} key={label} className="group flex items-center justify-center gap-3 border-b border-r border-slate-200 px-4 py-6 transition hover:bg-slate-50 lg:border-b-0 last:border-r-0">
              <Icon size={19} className="text-teal-700 transition-transform group-hover:scale-110" />
              <span className="font-medium text-slate-700">{label}</span>
            </Link>
          )}
        </div>
      </section>

      <section className="bg-[#062d3b] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-end gap-8 px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Váš projekt</p>
            <h2 className="max-w-3xl font-heading text-white text-3xl lg:text-3xl">Navrhneme řešení, které obstojí vizuálně i v každodenním provozu.</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-[hsl(var(--background))] text-base">Pošlete nám fotografii, rozměry nebo situační plán. Doporučíme vhodný produkt, způsob instalace a další postup.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/poptavka" className="btn-metallic-mist rounded-full px-7 py-3.5 text-sm font-bold">Popsat projekt</Link>
            <Link to="/kontakt" className="btn-secondary-outline rounded-full px-7 py-3.5 text-sm font-semibold text-white">Probrat záměr</Link>
          </div>
        </div>
      </section>
    </div>);

}