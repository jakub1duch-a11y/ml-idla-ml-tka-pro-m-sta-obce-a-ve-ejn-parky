import React from 'react';
const cards=[
 ['Inženýrský konzultant','Příprava briefu','Gemini reasoning / odpověď s ověřenými fakty, modelové připojení čeká.'],
 ['Výkresy a video','Lokální kontrola','Náhled, metadata a export snímku; AI rozbor PDF/video až s modelem.'],
 ['Sémantické hledání','Lokální klíčová slova','Skutečné embeddings vyžadují model a schválenou privátní databázi.'],
 ['Deep Research','Příprava zadání','Asynchronní výzkum se zdroji vyžaduje ověřeného výzkumného agenta.'],
 ['Nano Banana 3','Ověřený model, vypnuto','1K/2K/4K; Base44 odhad 7/10/23 kreditů za jeden obrázek.'],
 ['AI video','Ověřené modely, vypnuto','6 s / 720p – Veo Lite 60, Muse Video 2 96, Kling 4 Flash 113 kreditů. Veo přes ověřené media API bez obrazové reference.'],
 ['SVG vrstvy','Lokální export','Editovatelné skupiny; AI vektorizace je samostatná placená funkce.'],
 ['Živý hlasový překladač','Nepřipojeno','Gemini Live vyžaduje samostatný realtime audio kanál a souhlas; mikrofon se zde nezapíná.']
];
export default function EngineeringCapabilityPanel(){return <section className="space-y-4"><div className="border border-white/10 rounded-2xl p-4"><h2 className="text-xl font-medium">Gemini Multimodal Engineering Suite</h2><p className="text-white/70 text-sm">Mapa schopností · bez přímého API klíče, žádné automatické volání placených modelů. Ceny z ověřeného Base44 dry-run 30. 12. 2026, pro konkrétní testovací prompt; skutečná cena se může změnit.</p><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 mt-4">{cards.map(([name,status,detail])=><article className="rounded-xl border border-white/10 bg-white/5 p-3" key={name}><h3 className="font-medium">{name}</h3><p className="text-cyan text-xs mt-1">{status}</p><p className="text-sm text-white/70 mt-2">{detail}</p></article>)}</div><p className="mt-4 text-sm text-white/70">Seedance 2.5 / 6 s / 1080p: 682 kreditů v testovacím odhadu; pro první návrh raději Blender + Flow. <a className="text-cyan underline" href="https://flow.google.com/project/b91b26a0-bf79-421d-889e-5a62fdcd08a2" target="_blank" rel="noopener noreferrer">MRAK 2424 Flow R01</a></p></div></section>}
