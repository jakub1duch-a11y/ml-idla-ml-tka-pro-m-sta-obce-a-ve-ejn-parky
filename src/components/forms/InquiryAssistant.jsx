import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { buildInquiryDetails, normalizeQuantity, WATER_OPTIONS, MULTI_UNIT_POLICY } from '@/lib/inquiryAssistant';
const fieldClass = 'mt-1 w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600';

export default function InquiryAssistant({ product, assembly, onApply }) {
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [space, setSpace] = useState('');
  const [water, setWater] = useState('');
  const [applied, setApplied] = useState(false);
  const invalidQuantity = quantity !== '' && normalizeQuantity(quantity) === null;
  const update = (setter) => (event) => { setter(event.target.value); setApplied(false); };
  const apply = () => {
    if (invalidQuantity) return;
    onApply(buildInquiryDetails({quantity, location, space, water, assembly: Boolean(assembly)}));
    setApplied(true);
  };
  return <section aria-labelledby="inquiry-assistant-heading" className="mt-7 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 sm:p-5">
    <div className="flex items-start gap-3">
      <Sparkles size={20} className="mt-1 shrink-0 text-teal-700" aria-hidden="true" />
      <div>
        <h3 id="inquiry-assistant-heading" className="font-heading text-lg text-slate-950">Pomůžeme vám s poptávkou</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">Doplňte, co už víte. Pokud si nejste jistí, položku můžete nechat prázdnou.</p>
        {product && <p className="mt-2 break-words text-xs text-teal-800">Vybraný produkt: {product}</p>}
      </div>
    </div>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {!assembly && <label className="text-xs font-semibold text-slate-700">Počet kusů (nepovinné)
        <input inputMode="numeric" value={quantity} onChange={update(setQuantity)} className={fieldClass} placeholder="Zatím nevím" aria-invalid={invalidQuantity} />
      </label>}
      <label className="text-xs font-semibold text-slate-700">Město / místo instalace
        <input value={location} onChange={update(setLocation)} maxLength={200} className={fieldClass} placeholder="Např. Trutnov" />
      </label>
      <label className="text-xs font-semibold text-slate-700">Typ prostoru
        <select value={space} onChange={update(setSpace)} className={fieldClass}><option value="">Vyberte (nepovinné)</option>
          {['Náměstí', 'Park', 'Škola / školka', 'Sportoviště', 'Areál / koupaliště', 'Terasa / zahrada', 'Jiný prostor'].map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className="text-xs font-semibold text-slate-700">Přívod vody
        <select value={water} onChange={update(setWater)} className={fieldClass}><option value="">Vyberte (nepovinné)</option>{Object.entries(WATER_OPTIONS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
      </label>
    </div>
    {invalidQuantity && <p role="alert" className="mt-2 text-xs text-rose-700">Uveďte celé kladné číslo od 1 do 10 000, nebo ponechte pole prázdné.</p>}
    <p className="mt-4 text-sm leading-relaxed text-slate-700">{MULTI_UNIT_POLICY} Konkrétní cenu potvrdíme až na základě nezávazné poptávky.</p>
    <button type="button" disabled={invalidQuantity} onClick={apply} className="mt-4 min-h-11 rounded-full bg-teal-800 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-900 focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:opacity-50">Vložit údaje do poptávky</button>
    <p role="status" className="mt-2 text-xs text-slate-600">{applied ? 'Údaje byly vloženy. Před odesláním je můžete zkontrolovat a upravit.' : 'Tímto krokem se poptávka ještě neodesílá.'}</p>
  </section>;
}
