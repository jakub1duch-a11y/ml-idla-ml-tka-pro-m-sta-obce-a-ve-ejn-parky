import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Clock3, Droplets, SlidersHorizontal } from 'lucide-react';
import { estimateM2Water, nozzleCountLabel } from '@/lib/productOperationCalculator';
import { exactNozzles, operatingVariant } from '@/lib/productWaterEstimate';
import './product-configurator-layout.css';

const number = value => new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 1 }).format(value);
const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || min));
const inputClass = 'mt-2 w-full min-h-11 rounded-xl border border-[#CBDDE5] bg-white px-3 py-2 text-[#0A2535] outline-none focus-visible:ring-2 focus-visible:ring-[#087E9D]';

// The floating contact shortcut must not cover an active mobile configurator.
export function useProductConfigContactClearance() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

/**
 * Comparison of operating regimes. Only M2 nozzle flow is currently known in the verified
 * library model. Do not silently substitute M2 for a different nozzle family.
 */
export default function ProductOperatingModes({ product, units = 1, onProfileChange, selectedVariant, onVariantChange }) {
  const [configRef, inView] = useProductConfigContactClearance();
  const variants = (Array.isArray(product?.variants) ? product.variants : []).filter(v => v?.name);
  const [localVariant, setLocalVariant] = useState('');
  const controlled=selectedVariant!==undefined;
  const chosen=operatingVariant(product,controlled?selectedVariant:localVariant);
  const variantIndex=variants.findIndex(v=>v.name===chosen);
  const selectVariant=index=>{const name=variants[index]?.name||'';if(controlled)onVariantChange?.(name);else setLocalVariant(name);};
  const [mode, setMode] = useState('continuous');
  const [hours, setHours] = useState(8);
  const [onMinutes, setOnMinutes] = useState(5);
  const [offMinutes, setOffMinutes] = useState(2);
  const [sessions, setSessions] = useState(10);
  const [manualNozzles, setManualNozzles] = useState('');
  useEffect(() => { setLocalVariant(''); }, [product?.slug]);
  useEffect(() => { setManualNozzles(''); }, [product?.slug,chosen]);

  const known = exactNozzles(product, chosen);
  const count = known ?? (/^\d+$/.test(manualNozzles) ? Number(manualNozzles) : null);
  const m2Documented = /\bM2\b/i.test(String(product?.water_consumption || ''));
  const estimate = useMemo(() => m2Documented ? estimateM2Water({
    nozzles: count, units, mode, hours, onMinutes, offMinutes, sessions,
  }) : null, [m2Documented, count, units, mode, hours, onMinutes, offMinutes, sessions]);

  useEffect(() => {
    onProfileChange?.({
      variant: chosen,
      mode,
      hours,
      onMinutes: mode === 'continuous' ? null : onMinutes,
      offMinutes: mode === 'interval' ? offMinutes : null,
      sessions: mode === 'sessions' ? sessions : null,
      nozzleCount: count,
      nozzleVerified: known !== null,
      totalNozzles: estimate?.totalNozzles ?? null,
      activeMinutes: estimate?.activeMinutes ?? null,
      litres: estimate?.litres ?? null,
    });
  }, [product?.slug, chosen, mode, hours, onMinutes, offMinutes, sessions, count, known, estimate, onProfileChange]);

  const presets = [
    { id: 'continuous', title: 'Nepřetržitý provoz', subtitle: 'Například 8 hodin v kuse' },
    { id: 'interval', title: 'Intervalové mlžení', subtitle: 'Výchozí ukázka: 5 min zap. / 2 min pauza' },
    { id: 'sessions', title: 'Počet spuštění', subtitle: 'Zvolte počet cyklů a jejich délku' },
  ];

  return <section ref={configRef} id="provozni-rezimy" data-product-config-contact-clearance={inView || undefined} aria-labelledby="operating-modes-title" className="scroll-mt-36 rounded-[1.65rem] border border-[#BCDCE6] bg-white text-[#102A3A] shadow-[0_12px_42px_rgba(7,38,53,.08)]">
    <div className="product-operating-inner min-w-0 p-4 sm:p-7">
    <div className="flex items-start gap-3 sm:items-center"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4F6FA] text-[#087E9D] sm:h-11 sm:w-11"><SlidersHorizontal size={21}/></span><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-wider text-[#087E9D]">Provozní kalkulátor</p><h3 id="operating-modes-title" className="text-xl font-bold sm:text-2xl">Kolik vody spotřebuje mlžení?</h3></div></div>
    <p className="mt-4 max-w-2xl text-sm leading-6 text-[#4C6776]">Zvolte variantu mlžítka, délku provozu a režim spínání. Kalkulátor ukazuje modelové rozpětí spotřeby, nikoliv garantovaný průtok.</p>
    {variants.length > 1 && <label className="mt-6 block text-sm font-bold">Varianta produktu
      <select className={inputClass} value={variantIndex} onChange={event => selectVariant(Number(event.target.value))}>
        <option value={-1}>Vyberte provedení</option>
        {variants.map((v, i) => <option key={v.name} value={i}>{v.name}{exactNozzles(product, v.name) ? ' · ' + nozzleCountLabel(exactNozzles(product, v.name)) : ''}</option>)}
      </select>
    </label>}
    {count === null && <label className="mt-5 block text-sm font-bold">Počet trysek na jeden kus (podle dokumentace)
      <input className={inputClass} type="number" min="1" max="200" value={manualNozzles} onChange={event=>setManualNozzles(event.target.value)} placeholder="Doplňte potvrzený počet"/>
      <small className="mt-2 block font-normal text-[#577483]">Údaj zatím není ověřen v produktové evidenci; výpočet ze zadaného počtu bude pouze orientační.</small>
    </label>}
    <fieldset className="mt-5 min-w-0 sm:mt-6"><legend className="text-sm font-bold">Režim mlžení</legend><div className="mt-3 grid gap-2 sm:grid-cols-3">
      {presets.map(preset => <label key={preset.id} className={'flex min-w-0 cursor-pointer flex-col gap-1 rounded-xl sm:min-h-[92px] border p-3 transition-colors '+(mode===preset.id?'border-[#0783A1] bg-[#E6F7FB]':'border-[#D6E4EA] bg-white hover:bg-[#F3FAFC]')}>
        <span className="flex items-center gap-2 text-sm font-bold"><input type="radio" name={'water-mode-'+product?.slug} checked={mode===preset.id} onChange={()=>setMode(preset.id)} className="h-4 w-4 shrink-0 accent-[#087E9D]"/><span className="min-w-0 break-words">{preset.title}</span></span>
        <span className="pl-5 text-xs leading-5 text-[#577483]">{preset.subtitle}</span>
      </label>)}
    </div></fieldset>
    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
      <label className="text-sm font-bold">Doba akce (hod.)<input className={inputClass} type="number" inputMode="decimal" min="0.5" max="24" step="0.5" value={hours} onChange={e=>setHours(clamp(e.target.value,.5,24))}/></label>
      {mode !== 'continuous' && <label className="text-sm font-bold">Mlžení v cyklu (min)<input className={inputClass} type="number" min="1" max="240" value={onMinutes} onChange={e=>setOnMinutes(clamp(e.target.value,1,240))}/></label>}
      {mode === 'interval' && <label className="text-sm font-bold">Pauza (min)<input className={inputClass} type="number" min="0" max="240" value={offMinutes} onChange={e=>setOffMinutes(Math.max(0,Math.min(240,Number(e.target.value)||0)))}/></label>}
      {mode === 'sessions' && <label className="text-sm font-bold">Počet spuštění<input className={inputClass} type="number" min="1" max="200" value={sessions} onChange={e=>setSessions(clamp(e.target.value,1,200))}/></label>}
    </div>
    <div aria-live="polite" className="mt-6 rounded-2xl bg-[#EAF7FA] p-4 sm:p-5">
      {estimate ? <>
        <p className="flex items-center gap-2 text-sm font-bold text-[#087E9D]"><Droplets size={18}/> Modelová spotřeba pro {nozzleCountLabel(estimate.totalNozzles, true)} M2</p>
        <p className="mt-3 text-3xl font-bold tabular-nums sm:text-4xl">{number(estimate.litres[0])}–{number(estimate.litres[1])} <span className="text-base">litrů</span></p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-white p-3"><Clock3 size={16} className="text-[#087E9D]"/><span className="mt-2 block text-[#4C6776]">Skutečná doba mlžení</span><strong>{number(estimate.activeMinutes)} minut</strong></div><div className="rounded-xl bg-white p-3"><Droplets size={16} className="text-[#087E9D]"/><span className="mt-2 block text-[#4C6776]">Spotřeba v m³</span><strong>{number(estimate.cubicMeters[0])}–{number(estimate.cubicMeters[1])} m³</strong></div></div>
      </> : <p className="text-sm leading-6 text-[#35546B]">Pro výpočet chybí potvrzený počet trysek nebo typ trysek M2. Bez těchto údajů spotřebu neodhadujeme. Údaje doplníme podle technické dokumentace konkrétní varianty.</p>}
    </div>
    <p className="mt-4 text-xs leading-5 text-[#526B79]">Výpočet pro trysku M2 vychází z interního modelového rozsahu 6,4–17,7 l/h na trysku, nikoli z měření konkrétní instalace. Skutečná spotřeba závisí na tlaku, průtoku, použité trysce a řízení. U režimu „Počet spuštění“ předpokládáme, že se cykly nepřekrývají a proběhnou v rámci zvolené doby.</p>
    </div>
  </section>;
}
