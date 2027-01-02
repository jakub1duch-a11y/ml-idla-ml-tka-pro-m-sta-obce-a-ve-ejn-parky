import React, { useState } from 'react';

// Interní konfigurační náhled podle podkladů 23.12.2026.
// Nepřepisuje stávající produktový katalog ani schválené výrobní výkresy.
const configurations = [
  ['60_2115', 60, 1800, 2100, 4],
  ['60_2130', 60, 1800, 2130, 4],
  ['60_2130', 60, 1800, 2130, 5],
  ['76_2130', 76, 1800, 2130, 5],
  ['76_2420', 76, 2000, 2400, 5],
  ['76_2420', 76, 2000, 2400, 6],
  ['76_2430', 76, 2200, 2400, 6],
  ['76_2430', 76, 2200, 2400, 7],
];
export default function GateTubeDraft() {
  const [selected, setSelected] = useState(0);
  const [code, diameter, width, height, nozzles] = configurations[selected];
  const sx = 60, sy = 36, scale = 0.1, x = sx + width * scale, y = sy + height * scale;
  const radius = 12.5;
  const span = (width * scale - radius * 2);
  const pts = Array.from({length: nozzles}, (_,i) => sx+radius+span*(i+0.5)/nozzles);
  return (
    <section id="gate-tube-navrh" className="scroll-mt-28 bg-[#FAF9F6] px-5 py-12 sm:px-8 lg:px-10" aria-labelledby="gate-tube-title">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-wider text-[#087DA5]">Trubková řada · pracovní návrh 2027</p>
        <h2 id="gate-tube-title" className="mt-2 text-3xl font-bold text-[#081F32]">GATE TUBE</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#486477]">Kruhová nerezová trubka, skryté kotvení a samostatná konfigurace pro každý počet trysek. Nové rozměrové varianty jsou uvedeny odděleně od dosavadního katalogu; před nabídkou se ověří výkres, umístění trysek a cena.</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Varianty trubkové brány">
              {configurations.map(([c,d,w,h,n],i)=><button type="button" key={c+'-'+n} aria-pressed={i===selected} onClick={()=>setSelected(i)} className={`min-h-16 rounded-xl border p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087DA5] ${i===selected?'border-[#087DA5] bg-[#E3F7FA] text-[#0B3D56]':'border-[#D6D0C7] bg-white text-[#123748]'}`}><strong className="block text-sm">{c} · {n}T</strong><span className="text-xs">Ø {d} · {w} × {h} mm</span></button>)}
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-[#123748]" aria-live="polite">
              <div><dt className="text-xs uppercase">Profil</dt><dd className="font-bold">Ø {diameter} mm</dd></div>
              <div><dt className="text-xs uppercase">Trysky</dt><dd className="font-bold">{nozzles} ks</dd></div>
              <div><dt className="text-xs uppercase">Šířka</dt><dd className="font-bold">{width} mm</dd></div>
              <div><dt className="text-xs uppercase">Výška</dt><dd className="font-bold">{height} mm</dd></div>
            </dl>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#E2DDD4] bg-white p-3 sm:p-5">
            <svg viewBox="0 0 360 330" className="block aspect-[4/3] w-full" aria-label={`Orientační schéma GATE TUBE ${code}, ${nozzles} trysek`} role="img">
              <defs><linearGradient id="gate-draft-metal"><stop stopColor="#82919A"/><stop offset=".45" stopColor="#E1E7E8"/><stop offset="1" stopColor="#86939C"/></linearGradient></defs>
              <path d={`M${sx} ${y} V${sy+radius} Q${sx} ${sy} ${sx+radius} ${sy} H${x-radius} Q${x} ${sy} ${x} ${sy+radius} V${y}`} fill="none" stroke="url(#gate-draft-metal)" strokeWidth={diameter * scale} strokeLinecap="round"/>
              <path d={`M${sx-16} ${y+4} H${x+16}`} stroke="#B6B5AC" strokeWidth="1.3"/>
              {pts.map((px,i)=><g key={i}><circle cx={px} cy={sy+diameter*scale/2} r="1.7" fill="#087DA5"/><path d={`M${px} ${sy+8} l-7 22 h14 Z`} fill="#83CADD" opacity=".22"/></g>)}
              <text x={(sx+x)/2} y={y+23} textAnchor="middle" fill="#486477" fontSize="11">{width} mm</text>
              <text x={x+8} y={(sy+y)/2} fill="#486477" fontSize="10">{height} mm</text>
            </svg>
            <p className="mt-2 text-xs leading-5 text-[#486477]">Orientační schéma počet a měřítko. Rozložení trysek je pouze ilustrativní, nikoli výkres. Přesná fotografie a technický podklad vyžadují přiřazení ke zvolené konfiguraci.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
