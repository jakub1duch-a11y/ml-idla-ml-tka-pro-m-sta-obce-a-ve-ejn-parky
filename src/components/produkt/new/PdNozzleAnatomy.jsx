import { useState } from 'react';

const parts = [
  ['Tělo trysky', 'Spojuje jednotlivé části. Čelním otvorem vystupuje vodní mlha.'],
  ['Čep jádra', 'Společně s jádrem usměrňuje proud vody uvnitř trysky.'],
  ['Atomizační jádro', 'Podílí se na rozptýlení proudu vody na jemné kapky.'],
  ['Sítko', 'Zachytává mechanické nečistoty. Rozpuštěné minerály neodstraňuje.'],
  ['Tělo filtru', 'Drží sítko na vstupní straně trysky.'],
];

export default function PdNozzleAnatomy() {
  const [assembled, setAssembled] = useState(false);
  return (
    <section id="slozeni-trysky" aria-labelledby="tryska-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 md:py-16">
      <style>{`#slozeni-trysky svg text{font-family:system-ui,sans-serif;fill:#2b3a42}
#slozeni-trysky .mlz-nozzle-label{font-weight:700;font-size:15px}
#slozeni-trysky .mlz-nozzle-small{font-size:13px}
#slozeni-trysky .mlz-nozzle-line{fill:none;stroke:#006c82;stroke-width:1.5}
#slozeni-trysky .mlz-nozzle-edge{stroke:#465962;stroke-width:1.2}
#slozeni-trysky .mlz-nozzle-rib{fill:none;stroke:#60727b;stroke-width:1.4}
#slozeni-trysky .mlz-nozzle-unit{transition:transform 850ms cubic-bezier(.36,.1,.25,1)}
#slozeni-trysky [data-assembled=true] .mlz-nozzle-unit{transform:translateX(var(--dx))}
#slozeni-trysky [data-assembled=true] .mlz-nozzle-legend{visibility:hidden}
@media (prefers-reduced-motion:reduce){#slozeni-trysky .mlz-nozzle-unit{transition:none}}`}</style>
      <div className="border-t border-[#DCE5E9] pt-8 md:pt-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#006C82]">Technický detail · typ M</p>
        <h2 id="tryska-title" className="mt-3 text-3xl font-semibold tracking-tight text-[#2B3A42] md:text-5xl">
          Jak je složená mlžicí tryska
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#52636E]">
          Od sítka na vstupu po otvor, kterým vystupuje mlha. Na příkladu typu M ukazujeme pět částí rozebíratelné trysky.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <figure className="overflow-hidden rounded-2xl border border-[#DCE5E9] bg-[#F6F8F9] px-4 pb-5 pt-4 sm:px-7">
            
          <div tabIndex={0} role="region" aria-label="Schéma trysky, na menším displeji posuvné" className="overflow-x-auto rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#006C82]" data-assembled={assembled}>
          <svg className="block h-auto w-full min-w-[510px]" viewBox="0 0 760 254" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="ostrev-nozzle-filterTitle ostrev-nozzle-filterDesc">
<title id="ostrev-nozzle-filterTitle">Servisní rozklad mlžicí trysky typu M</title><desc id="ostrev-nozzle-filterDesc">Od výstupu mlhy po přívod vody: tělo trysky, čep jádra, atomizační jádro, síťová vložka a tělo filtru. V sestavě sítko obepíná zadní tělo filtru.</desc>
<defs><linearGradient id="ostrev-nozzle-metal" x1="0%" x2="0%" y1="0%" y2="100%" gradientUnits="objectBoundingBox"><stop stopColor="#808d92"/><stop offset=".25" stopColor="#ebf0f0"/><stop offset=".57" stopColor="#b5c2c7"/><stop offset=".8" stopColor="#62747c"/><stop offset="1" stopColor="#a9b5b8"/></linearGradient><pattern id="ostrev-nozzle-grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0L4 4 M4 0L0 4" stroke="#324854" strokeWidth=".58"/></pattern></defs>
<rect width="760" height="254" rx="8" fill="#F6F8F9"/><text x="30" y="34" fontSize="16" fontWeight="700">Servisní rozklad · tryska typu M</text><text x="730" y="34" textAnchor="end" className="mlz-nozzle-small">Schéma bez měřítka</text>
<path d="M30 118H730" stroke="#8fa9b2" strokeDasharray="4 5"/>
<defs><g id="ostrev-nozzle-parts"><g fill="url(#ostrev-nozzle-metal)" className="mlz-nozzle-edge">
<path d="M52 93 Q45 96 45 102 V134 Q45 140 52 143 H68 L75 149 H123 L129 143 H170 L175 137 V99 L170 93 H129 L123 87 H75 L68 93Z"/>
<path d="M223 108 H242 Q247 109 247 113 H264 V123 H247 Q247 128 242 128 H223 Q219 128 219 123 V113 Q219 108 223 108Z"/>
<path d="M299 104H325L331 95H359L365 101V135L359 141H331L325 132H299Z"/>
<path d="M410 96H484Q490 96 490 101V135Q490 140 484 140H410Q405 140 405 135V101Q405 96 410 96Z"/>
<path d="M561 101H586L592 96H651L658 101H669L679 110V126L669 135H658L651 140H592L586 135H561L555 129V107Z"/>
</g>
<path className="mlz-nozzle-rib" d="M70 94H124M70 142H124M134 94L130 142M140 94L136 142M146 94L142 142M152 94L148 142M158 94L154 142M164 94L160 142M170 94L166 142 M341 96L336 140M347 96L342 140M353 96L348 140M359 96L354 140M565 102L560 134M571 102L566 134M577 102L572 134M583 102L578 134 M651 101V135M658 103V133"/>
<rect x="407" y="98" width="81" height="40" rx="4" fill="url(#ostrev-nozzle-grid)"/><circle cx="613" cy="118" r="5.1" fill="#3b4a4e"/><circle cx="633" cy="118" r="5.1" fill="#3b4a4e"/>
</g><clipPath id="ostrev-nozzle-part0"><rect x="38" y="73" width="142" height="87"/></clipPath><clipPath id="ostrev-nozzle-part1"><rect x="213" y="73" width="58" height="87"/></clipPath><clipPath id="ostrev-nozzle-part2"><rect x="292" y="73" width="82" height="87"/></clipPath><clipPath id="ostrev-nozzle-part3"><rect x="398" y="73" width="98" height="87"/></clipPath><clipPath id="ostrev-nozzle-part4"><rect x="548" y="73" width="138" height="87"/></clipPath></defs><g data-shift="-380" className="mlz-nozzle-unit" style={{ '--dx': '-380px' }}><g clipPath="url(#ostrev-nozzle-part4)"><use href="#ostrev-nozzle-parts"/></g></g><g data-shift="-195" className="mlz-nozzle-unit" style={{ '--dx': '-195px' }}><g clipPath="url(#ostrev-nozzle-part3)"><use href="#ostrev-nozzle-parts"/></g></g><g data-shift="-190" className="mlz-nozzle-unit" style={{ '--dx': '-190px' }}><g clipPath="url(#ostrev-nozzle-part2)"><use href="#ostrev-nozzle-parts"/></g></g><g data-shift="-70" className="mlz-nozzle-unit" style={{ '--dx': '-70px' }}><g clipPath="url(#ostrev-nozzle-part1)"><use href="#ostrev-nozzle-parts"/></g></g><g data-shift="0" className="mlz-nozzle-unit" style={{ '--dx': '0px' }}><g clipPath="url(#ostrev-nozzle-part0)"><use href="#ostrev-nozzle-parts"/></g></g><g className="mlz-nozzle-legend"><path className="mlz-nozzle-line" d="M100 149V169M240 129V169M333 142V169M447 142V169M613 142V169"/>
<text className="mlz-nozzle-label" x="100" y="190" textAnchor="middle">Tělo trysky</text><text className="mlz-nozzle-label" x="240" y="190" textAnchor="middle">Čep jádra</text><text className="mlz-nozzle-label" x="333" y="209" textAnchor="middle">Atomizační jádro</text><text className="mlz-nozzle-label" x="447" y="190" textAnchor="middle">Filtrační sítko</text><text className="mlz-nozzle-label" x="613" y="190" textAnchor="middle">Tělo filtru</text>
<text className="mlz-nozzle-small" x="30" y="238">← Výstup mlhy</text><text className="mlz-nozzle-small" x="730" y="238" textAnchor="end">Přívod vody ←</text>
</g></svg>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" aria-pressed={assembled} onClick={() => setAssembled(a => !a)} className="min-h-11 rounded-md border border-[#006C82] px-4 font-semibold text-[#006C82] aria-pressed:bg-[#006C82] aria-pressed:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C82]">Složený pohled</button>
              <span role="status" className="text-sm text-[#52636E]">{assembled ? 'Složená tryska. Sítko je na těle filtru.' : 'Rozložená tryska. Sítko lze vyjmout a vyčistit.'}</span>
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-[#52636E]">
              Schéma trysky typu M, bez měřítka. Nejde o výkres trysky M2.
            </figcaption>
          </figure>
          <ol className="divide-y divide-[#DCE5E9] rounded-2xl border border-[#DCE5E9] px-4 sm:px-6">
            {parts.map(([name, description], index) => (
              <li key={name}>
                <details className="group py-3" open={index === 0 || undefined}>
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-sm text-[#2B3A42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C82] [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="text-xs font-semibold tabular-nums text-[#006C82]">{String(index + 1).padStart(2, '0')}</span>
                    <span className="flex-1 font-semibold">{name}</span>
                    <span aria-hidden="true" className="group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden group-open:inline">−</span>
                  </summary>
                  <p className="pb-2 pl-7 text-sm leading-relaxed text-[#52636E]">{description}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 text-sm text-[#52636E]"><a className="font-semibold text-[#006C82] underline underline-offset-4" href="https://www.mlhoviste.cz/soubor/tryska/">Návod k údržbě trysky typu M (PDF)</a></p>
      </div>
    </section>
  );
}
