import React, { useId, useState } from 'react';

const BEFORE = import.meta.env.VITE_OSTREV_PLACE_BEFORE_URL;
const AFTER = import.meta.env.VITE_OSTREV_PLACE_AFTER_URL;

function hasPublicScene(value) {
  return typeof value === 'string' && (value.startsWith('/') && !value.startsWith('//') || value.startsWith('https://'));
}

export default function PdOstrevSiteComparison() {
  const titleId = useId();
  const rangeId = useId();
  const [mix, setMix] = useState(100);
  const [badAsset, setBadAsset] = useState(false);

  if (import.meta.env.VITE_OSTREV_PLACE_PREVIEW !== 'true' || !hasPublicScene(BEFORE) || !hasPublicScene(AFTER) || badAsset) return null;
  const label = mix === 0 ? 'Bez mlžítka' : mix === 100 ? 'S mlžítkem' : `Srovnání: ${mix} % návrhu`;

  return (
    <section aria-labelledby={titleId} className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
      <div className="grid gap-6 rounded-xl bg-[#EAF7FA] p-5 text-[#2B3A42] md:grid-cols-[0.8fr_1.2fr] md:gap-10 md:p-9">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#006C82]">Před / po · koncepční studie</p>
          <h2 id={titleId} className="mt-4 text-4xl font-semibold leading-none tracking-tight md:text-5xl">Jedno místo. Dva okamžiky.</h2>
          <p className="mt-4 max-w-md text-[#52636E]">Stejný pohled bez mlžítka a s navrženým mlžením. Vizualizace není fotografie realizace ani měření ochlazení.</p>
        </div>
        <div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-[#DCE5E9]">
            <img className="absolute inset-0 h-full w-full object-cover" src={BEFORE} alt="Prostor bez mlžítka" width="1536" height="1024" loading="lazy" decoding="async" onError={() => setBadAsset(true)} />
            <img className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - mix}% 0 0)` }} src={AFTER} alt="Tentýž prostor s navrženým mlžítkem OSTREV" width="1536" height="1024" loading="lazy" decoding="async" onError={() => setBadAsset(true)} />
            {mix > 0 && mix < 100 && <div aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${mix}%` }} />}
          </div>
          <label htmlFor={rangeId} className="mt-3 block text-sm font-semibold">Porovnat bez mlžítka a s mlžítkem</label>
          <input id={rangeId} type="range" min="0" max="100" step="1" value={mix} aria-valuetext={label} onChange={(e) => setMix(Number(e.target.value))} className="h-11 w-full accent-[#006C82]" />
          <div className="flex flex-wrap items-center gap-2">
            {[[0, 'Před'], [100, 'Po']].map(([value, name]) => <button key={value} type="button" onClick={() => setMix(value)} aria-pressed={mix === value} className="min-h-11 rounded border border-[#006C82] bg-white px-4 text-sm font-semibold text-[#2B3A42] aria-pressed:bg-[#006C82] aria-pressed:text-white">{name}</button>)}
            <output htmlFor={rangeId} className="ml-1 text-sm text-[#52636E]">{label}</output>
          </div>
        </div>
      </div>
    </section>
  );
}
