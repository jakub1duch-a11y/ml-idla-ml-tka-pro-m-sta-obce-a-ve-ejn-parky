import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Code2, Clock3 } from 'lucide-react';
import { operatingMinutes } from '@/lib/productOperationCalculator';

const number = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 1 });
const bounded = (value, min, max) => Math.min(max, Math.max(min, Math.round(Number(value) || min)));

export default function SuplaIntervalStudio() {
  const [hours, setHours] = useState(8);
  const [on, setOn] = useState(5);
  const [off, setOff] = useState(2);
  const duration = hours * 60;
  const active = operatingMinutes({ mode: 'interval', hours, onMinutes: on, offMinutes: off });
  const fraction = active / duration;
  const cycle = on + off;
  return <section id="smart-intervaly" className="scroll-mt-32 bg-[#071f29] py-16 text-white sm:py-24" aria-labelledby="supla-interval-title">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#7fe0e3]">SMART SUPLA / Provozní studio</p>
      <h2 id="supla-interval-title" className="mt-4 max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Mlžení ve správný čas.</h2>
      <p className="mt-5 max-w-3xl leading-7 text-slate-200">Vyzkoušejte model intervalového provozu. Mlžítko střídá aktivní fázi s pauzou. Tato interaktivní ukázka není připojena k žádnému zařízení a nic nespíná.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <fieldset className="min-w-0 space-y-6"><legend className="mb-5 text-lg font-semibold">Modelový scénář</legend>
          <label className="block">Provozní okno: <strong>{hours} h</strong><input aria-label="Délka provozního okna v hodinách" className="mt-3 block w-full accent-[#7fe0e3]" type="range" min="1" max="12" value={hours} onChange={e=>setHours(bounded(e.target.value,1,12))}/></label>
          <label className="block">Mlžení: <strong>{on} min</strong><input aria-label="Doba mlžení v minutách" className="mt-3 block w-full accent-[#7fe0e3]" type="range" min="1" max="15" value={on} onChange={e=>setOn(bounded(e.target.value,1,15))}/></label>
          <label className="block">Pauza: <strong>{off} min</strong><input aria-label="Délka pauzy v minutách" className="mt-3 block w-full accent-[#7fe0e3]" type="range" min="1" max="15" value={off} onChange={e=>setOff(bounded(e.target.value,1,15))}/></label>
          <button type="button" className="min-h-11 rounded-full border border-white/40 px-5 text-sm font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200" onClick={()=>{setHours(8);setOn(5);setOff(2);}}>Obnovit ukázku 5 / 2 min</button>
        </fieldset>
        <div className="min-w-0 rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-8">
          <div className="flex items-center gap-2 text-sm text-cyan-100"><Clock3 size={18} aria-hidden="true"/> Jeden cyklus · {cycle} min</div>
          <div className="mt-4 flex h-12 overflow-hidden rounded-md border border-white/30" aria-label={`Mlžení ${on} minut, pauza ${off} minut`}><div className="grid place-items-center bg-[#7fe0e3] text-xs font-bold text-[#071f29]" style={{width:100*on/cycle+'%'}}>{on} min</div><div className="grid flex-1 place-items-center bg-[#2c4b56] text-xs">{off} min</div></div>
          <p className="mt-2 text-xs text-slate-300">Tyrkysová = mlžení, tmavá = pauza</p>
          <div className="mt-8 grid grid-cols-2 gap-4" aria-live="polite">
            <div className="min-w-0 border-t border-white/20 pt-4"><p className="text-xs text-slate-300">Doba mlžení</p><p className="mt-2 text-3xl font-semibold tabular-nums">{number.format(active)} <span className="text-sm">min</span></p></div>
            <div className="min-w-0 border-t border-white/20 pt-4"><p className="text-xs text-slate-300">Podíl aktivní doby</p><p className="mt-2 text-3xl font-semibold tabular-nums">{number.format(fraction*100)} %</p></div>
            <div className="col-span-2 border-t border-white/20 pt-4"><p className="text-xs text-slate-300">Teoreticky méně vody při stejném průtoku</p><p className="mt-2 text-3xl font-semibold tabular-nums">{number.format((1-fraction)*100)} %</p></div>
          </div>
          <p className="mt-5 text-xs leading-6 text-slate-300">Model počítá od začátku aktivní fáze. Nezahrnuje proplachy, změny tlaku ani další spotřebu. Nejde o garantovanou úsporu ani schválené nastavení konkrétního zařízení.</p>
          <Link to="/kalkulacka" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#7fe0e3] underline underline-offset-4">Kalkulace podle produktu <ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
      </div>
      <div className="mt-16 grid gap-8 border-t border-white/20 pt-10 md:grid-cols-2">
        <article className="min-w-0"><Smartphone className="text-[#7fe0e3]" aria-hidden="true"/><h3 className="mt-4 text-2xl font-semibold">Mobilní aplikace SUPLA</h3><p className="mt-3 leading-7 text-slate-200">Android a iOS: přehled přidělených zón a podporovaných funkcí. Časové scénáře a automatizaci správce řeší podle osazených zařízení a jejich konfigurace v SUPLA Cloud. Po předání se řiďte návodem konkrétní sestavy.</p><div className="mt-5 flex flex-wrap gap-4"><a className="inline-flex min-h-11 items-center underline underline-offset-4 text-cyan-100" href="https://supla.org/cs/download" target="_blank" rel="noopener noreferrer">Oficiální aplikace</a><a className="inline-flex min-h-11 items-center underline underline-offset-4 text-cyan-100" href="https://supla.org/cs/get-started/for-users" target="_blank" rel="noopener noreferrer">Průvodce SUPLA</a></div><Link to="/ke-stazeni" className="mt-2 inline-flex min-h-11 items-center gap-2 text-cyan-100 underline underline-offset-4">Manuály MLŽIDLA <ArrowRight size={16}/></Link></article>
        <article id="smart-api" className="min-w-0 scroll-mt-32"><Code2 className="text-[#7fe0e3]" aria-hidden="true"/><h3 className="mt-4 text-2xl font-semibold">Integrace a API</h3><p className="mt-3 leading-7 text-slate-200">SUPLA poskytuje REST API s autorizací OAuth 2.0 a možnost integrace přes MQTT. Pro městský dohled lze připravit oddělené, autorizované čtení dostupných stavů a měření. Údaje z průtokoměru nebo senzoru jsou dostupné pouze u příslušně vybavené sestavy.</p><p className="mt-3 text-sm text-slate-300">Přístupové údaje nepatří do veřejného webu. Tato ukázka nevolá API, nezobrazuje živou telemetrii a neovládá ventily.</p><a className="mt-5 inline-flex min-h-11 items-center gap-2 text-cyan-100 underline underline-offset-4" href="https://supla.org/cs/get-started/integrate-and-build" target="_blank" rel="noopener noreferrer">Oficiální dokumentace integrací <ArrowRight size={17}/></a></article>
      </div>
    </div>
  </section>;
}
