import React, { useState } from 'react';
import useMotionPlayback from '@/components/motion/useMotionPlayback';
import MotionHeading from '@/components/motion/MotionHeading';
import { motion } from 'framer-motion';
import { Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';

const details = [
  { file: 'mlzidla-filter-focus', title: 'Filtrace na vstupu', description: 'Detail filtru a připojení vody.', alt: 'Výřez vodního filtru s modrou hlavou a průhlednou nádobou.' },
  { file: 'mlzidla-valves-zones', title: 'Samostatné zóny', description: 'Přehledné ovládání jednotlivých větví.', alt: 'Dvojice ventilů s postupným zvýrazněním první a druhé zóny.' },
  { file: 'mlzidla-controller-status', title: 'Řídicí jednotka HolmTec', description: 'Řídicí modul vyhodnocuje provozní režim; vzdálené funkce závisí na výbavě.', alt: 'Řídicí modul MLŽIDLA se světelnou indikací.' },
];

export default function CabinetMotionGallery() {
  const { ref, reduced: reduceMotion, paused, setPaused, playing } = useMotionPlayback();
  const [step, setStep] = useState(0);
  const detail = details[step];
  const extension = playing ? '.gif' : '-poster.webp';
  const source = name => `/media/smart/${name}${extension}`;

  return (
    <div ref={ref} className="relative mx-auto mt-12 max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="overflow-hidden rounded-[2rem] bg-white/90 p-5 shadow-[0_24px_80px_rgba(8,47,63,.08)] sm:p-8">
        <div className="grid items-center gap-7 lg:grid-cols-[.95fr_1.05fr]">
          <figure className="min-w-0">
            <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-cyan-900/10 bg-[#eaf3f4] shadow-[0_20px_42px_rgba(8,47,63,.13)]">
              <picture aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <source media="(max-width: 639px)" srcSet="/media/smart/mlzidla-city-blur-v1-mobile.webp" />
                <img src="/media/smart/mlzidla-city-blur-v1.webp" width="1440" height="810" alt="" className="h-full w-full scale-105 object-cover opacity-80" loading="lazy" decoding="async" />
              </picture>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/15 via-[#eaf6f7]/20 to-[#edf7f8]/80" />
              <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-[#073142]/85 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[.16em] text-white shadow-lg backdrop-blur-xl">
                  <motion.span animate={playing ? { opacity: [0.45, 1, 0.45], scale: [0.8, 1.25, 0.8] } : false} transition={{ duration: 4.5, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-[#7AE1EF] shadow-[0_0_12px_rgba(122,225,239,.95)]" />
                  Animace řešení
                </span>
                <span className="rounded-full bg-white/80 px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-cyan-950 shadow-sm">{playing ? 'UKÁZKA' : 'PAUZA'}</span>
              </div>
              {playing && (
                <motion.div aria-hidden="true" initial={{ x: '-130%', opacity: 0 }} animate={{ x: '170%', opacity: [0, 0.6, 0] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }} className="pointer-events-none absolute inset-y-0 z-[1] w-[28%] -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent blur-sm" />
              )}
              <img key={playing ? 'cabinet-motion' : 'cabinet-poster'} src={source('mlzidla-cabinet-open-close')} width="640" height="512" alt="Nerezový rozvaděč MLŽIDLA: dveře s logem se otevřou, ukážou vnitřní výbavu a znovu zavřou." className="relative aspect-[5/4] h-auto w-full object-contain p-3 drop-shadow-[0_18px_18px_rgba(8,47,63,.18)] sm:p-5" loading="lazy" decoding="async" />
              <div className="pointer-events-none absolute inset-x-5 bottom-4 z-10 flex items-center gap-3 rounded-xl border border-white/40 bg-white/70 px-3 py-2 shadow-sm backdrop-blur">
                <motion.span animate={playing ? { scaleX: [0.16, 1, 0.32] } : false} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }} className="h-1 w-12 origin-left rounded-full bg-cyan-500" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[.14em] text-cyan-950">{playing ? 'Otevírání · přístup · detail' : 'Statický náhled'}</span>
              </div>
            </div>
            <figcaption className="mt-3 flex items-center justify-center gap-2 text-center text-sm font-semibold text-cyan-900">
              <span className={playing ? 'h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,.85)]' : 'h-2 w-2 rounded-full bg-slate-300'} />
              Přístup pro montáž a servis
            </figcaption>
          </figure>
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[.16em] text-cyan-800">Uvnitř chytrého mlžení</p>
            <MotionHeading as="h3" className="mt-3 font-heading text-2xl font-semibold leading-tight tracking-[-.025em] text-[#082f3f] sm:text-3xl">Otevřete si přehled o celém řešení.</MotionHeading>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Za zavřenými dveřmi s logem MLŽIDLA je prostor pro řízení, filtraci a napojení zón. Prohlédněte si otevřený box i jednotlivé části jeho výbavy.</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">Ilustrační sestava a městský prostor. Výbava i způsob montáže se navrhují podle konkrétního místa.</p>
            {reduceMotion === false && (
              <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#073142] px-5 text-sm font-semibold text-white transition hover:bg-cyan-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 focus-visible:ring-offset-2">
                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                {paused ? 'Přehrát ukázky' : 'Zastavit ukázky'}
              </button>
            )}
          </div>
        </div>
        <section className="mt-10 border-t border-slate-200 pt-8" aria-labelledby="cabinet-guide-title">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-widest text-cyan-800">MLŽIDLA Visual Guide</p><h3 id="cabinet-guide-title" className="mt-2 font-heading text-2xl font-semibold text-[#082f3f] sm:text-3xl">Poznejte jednotlivé části technologie.</h3></div><p className="text-sm font-semibold tabular-nums text-slate-600">0{step+1} / 0{details.length}</p></div>
          <div className="mt-5 grid items-center gap-6 rounded-xl bg-[#f2fafb] p-4 sm:p-6 lg:grid-cols-2" onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();setStep(s=>Math.max(0,s-1));}if(e.key==='ArrowRight'){e.preventDefault();setStep(s=>Math.min(details.length-1,s+1));}}}>
            <figure className="min-w-0"><img key={detail.file} src={source(detail.file)} width="360" height="360" alt={detail.alt} className="mx-auto aspect-square h-auto w-full max-w-[360px] object-contain" loading="lazy" decoding="async"/><figcaption className="mt-2 text-center text-xs text-slate-600">Ilustrační detail sestavy, nikoli montážní návod.</figcaption></figure>
            <div className="min-w-0"><div aria-live="polite"><p className="text-xs font-semibold text-cyan-800">Detail 0{step+1}</p><h4 className="mt-2 text-2xl font-semibold text-[#082f3f]">{detail.title}</h4><p className="mt-3 leading-7 text-slate-700">{detail.description}</p></div>
              <div role="group" aria-label="Vybrat detail technologie" className="mt-6 flex flex-wrap gap-2">{details.map((d,i)=><button type="button" key={d.file} aria-pressed={i===step} onClick={()=>setStep(i)} className={'min-h-11 rounded-full border border-cyan-900/30 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 '+(i===step?'bg-[#073142] text-white':'bg-white text-[#073142]')}>{d.title}</button>)}</div>
              <div className="mt-5 flex items-center justify-between gap-3"><button type="button" disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-slate-300 px-3 text-sm font-semibold text-[#073142] disabled:opacity-40"><ChevronLeft size={17} aria-hidden="true"/> Předchozí</button><button type="button" disabled={step===details.length-1} onClick={()=>setStep(s=>Math.min(details.length-1,s+1))} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#073142] px-4 text-sm font-semibold text-white disabled:opacity-40">Další <ChevronRight size={17} aria-hidden="true"/></button></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-600">Přepínání je ruční, animace lze pozastavit ovladačem nahoře. Přesné technické podklady a servisní pokyny se řídí konkrétní sestavou.</p>
          <a href="/ke-stazeni" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cyan-900 underline underline-offset-4">Technické listy a návody MLŽIDLA</a>
        </section>
      </div>
    </div>
  );
}

