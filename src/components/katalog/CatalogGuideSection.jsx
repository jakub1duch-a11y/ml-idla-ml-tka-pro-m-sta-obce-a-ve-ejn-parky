import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Compass } from 'lucide-react';
import { GUIDE_SPACES } from '@/components/pruvodce/guideSpaces';

const POSTER = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/bfa8ae002_mlznymrak.jpg';
const VIDEO = '/media/reference-videos/mrak-zahrada-hero.mp4';

export default function CatalogGuideSection() {
  return (
    <section id="katalog-pruvodce" aria-labelledby="catalog-guide-title" className="relative overflow-hidden rounded-[28px] bg-[#071a2b] text-white">
      <div className="grid items-stretch lg:grid-cols-[.95fr_1.05fr]">
        <div className="relative min-h-[220px] overflow-hidden bg-slate-950 lg:min-h-[410px]">
          <video className="absolute inset-0 h-full w-full object-cover" poster={POSTER} controls playsInline muted preload="none" aria-label="Ukázka zahradního mlžení">
            <source src={VIDEO} type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-slate-950/60 to-transparent p-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-cyan-100"><Compass size={15} aria-hidden="true" /> Výběr podle prostoru</span>
          </div>
        </div>
        <div className="px-6 py-7 sm:px-9 sm:py-10 lg:px-11">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-cyan-300">Průvodce výběrem / MLŽIDLA®</p>
          <h2 id="catalog-guide-title" className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-[-.035em] text-white sm:text-4xl">Nevíte, které mlžítko vybrat?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">Vyberte typ prostoru a průvodce vám ukáže až tři vhodné modely z našeho katalogu. Bez složitého hledání.</p>
          <div className="mt-6 grid grid-flow-col auto-cols-[minmax(190px,78%)] snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:overflow-visible" aria-label="Typ prostoru">
            {GUIDE_SPACES.map(({ value, icon: Icon, title, text }) => (
              <Link key={value} to={`/pruvodce-vyberem?prostor=${encodeURIComponent(value)}#doporuceni`} className="group flex min-h-20 snap-start items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-white transition-colors hover:border-cyan-300 hover:bg-cyan-200/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                <Icon className="shrink-0 text-cyan-300" size={23} strokeWidth={1.6} aria-hidden="true" />
                <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-tight">{title}</span><span className="mt-1 block text-xs leading-snug text-slate-300">{text}</span></span>
                <ChevronRight className="shrink-0 text-cyan-200" size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link to="/pruvodce-vyberem" className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Najít vhodné mlžítko <ArrowRight size={18} aria-hidden="true" /></Link>
          <p className="mt-3 text-xs leading-5 text-slate-300">Vhodnost konkrétní instalace potvrdíme podle místních podmínek.</p>
        </div>
      </div>
    </section>
  );
}

