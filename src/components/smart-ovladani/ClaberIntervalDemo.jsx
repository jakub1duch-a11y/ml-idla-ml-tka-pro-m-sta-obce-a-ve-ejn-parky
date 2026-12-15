import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Timer, Smartphone } from 'lucide-react';

const durations=[5,10,15,20,30,45], frequencies=[1,3,5,10];
const media='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const scenarios=[
  {id:'garden',title:'Zahrada a terasa',model:'KRUH',image:media+'bb98ea004_kruh_gate_hero_desktop.webp',path:'/produkt/mlzitko-kruh',note:'Modelový příklad malého projektu. O vhodnosti časovače rozhoduje ověření hydrauliky a dokumentace.'},
  {id:'city',title:'Město a veřejný park',model:'MRAK 1414',image:media+'e88fa9954_mrak_desktop.webp',path:'/produkt/mlzny-mrak-1414',note:'Samostatné intervalové řízení bez Wi-Fi. CLABER není pro tuto instalaci schválený; konkrétní jednotku posoudí technik.'}
];
const guide='https://www.claber.com/en/assistenza/manuali-istruzioni/guida/8496/Aquauno-Mist';
const app='https://www.claber.com/en/prodotti/in-evidenza/myaquasystem/';
const fmt=n=>new Intl.NumberFormat('cs-CZ',{maximumFractionDigits:1}).format(n);
export default function ClaberIntervalDemo(){
  const [site,setSite]=useState('garden');
  const [seconds,setSeconds]=useState(20);
  const [frequency,setFrequency]=useState(3);
  const scene=scenarios.find(s=>s.id===site);
  const cycle=frequency*60,pause=cycle-seconds,duty=seconds/cycle;
  return <section id="claber-intervaly" aria-labelledby="claber-title" className="scroll-mt-32 bg-white py-16 text-[#123b45] sm:py-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#007e8d]">Základní časové ovládání / bez Wi-Fi</p>
      <h2 id="claber-title" className="mt-4 max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Mlžení. Pauza. Znovu.</h2>
      <p className="mt-5 max-w-3xl leading-7">Intervalové řízení je možnost pro zahradní i městská mlžítka. Pro krátké cykly na zahradě existuje CLABER Aquauno Mist 8496. Ve veřejném prostoru je vhodnost konkrétního zařízení předmětem odborného posouzení.</p>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Prostředí projektu">{scenarios.map(s=><button key={s.id} type="button" aria-pressed={site===s.id} onClick={()=>setSite(s.id)} className={'min-h-12 rounded-full border border-[#123b45] px-5 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 '+(site===s.id?'bg-[#123b45] text-white':'bg-white text-[#123b45]')}>{s.title}</button>)}</div>
      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <figure className="min-w-0 overflow-hidden rounded-xl bg-[#071f29] text-white"><img src={scene.image} alt={scene.model+' – existující produktový náhled MLŽIDLA'} className="aspect-[4/3] w-full object-contain" loading="lazy" decoding="async"/><figcaption className="p-5"><p className="text-xs text-cyan-100">Ilustrační produktový náhled · ne sestava s ověřeným CLABER</p><h3 className="mt-2 text-3xl font-semibold text-[#7fe0e3]">{scene.model}</h3><p className="mt-3 text-sm leading-6 text-slate-200">{scene.note}</p><Link to={scene.path} className="mt-4 inline-flex min-h-11 items-center gap-2 underline">Detail mlžítka <ArrowRight size={16}/></Link></figcaption></figure>
        <div className="min-w-0 rounded-xl border border-[#cddde0] bg-[#eef6f5] p-5 sm:p-8">
          <div className="flex items-center gap-3"><Timer size={23} aria-hidden="true"/><h3 className="text-2xl font-semibold">CLABER Aquauno Mist</h3></div><p className="mt-2 text-sm">Model 8496 · ovládání dvěma otočnými prvky · bez aplikace</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Délka mlžení<select className="mt-2 block min-h-12 w-full rounded-md border border-[#78999e] bg-white px-3" value={seconds} onChange={e=>setSeconds(Number(e.target.value))}>{durations.map(v=><option key={v} value={v}>{v} s</option>)}</select></label><label className="block text-sm font-semibold">Opakování od začátku cyklu<select className="mt-2 block min-h-12 w-full rounded-md border border-[#78999e] bg-white px-3" value={frequency} onChange={e=>setFrequency(Number(e.target.value))}>{frequencies.map(v=><option key={v} value={v}>{v} min</option>)}</select></label></div>
          <p className="mt-6 text-sm font-semibold">Schéma prvních tří cyklů</p><div className="mt-3 flex h-10 overflow-hidden rounded-md border border-[#78999e]" role="img" aria-label={'Mlžení '+seconds+' sekund, pauza '+pause+' sekund, třikrát opakováno'}>{[0,1,2].map(i=><React.Fragment key={i}><span style={{flex:seconds}} className="bg-[#007e8d]"/><span style={{flex:pause}} className="border-r border-white bg-[#d3e2e2]"/></React.Fragment>)}</div><p className="mt-2 text-xs">Tyrkysová: mlžení · světlá: pauza</p>
          <div aria-live="polite" className="mt-6 grid grid-cols-2 gap-3 border-t border-[#cddde0] pt-5"><div><p className="text-xs">Pauza</p><p className="text-3xl font-semibold tabular-nums">{pause} s</p></div><div><p className="text-xs">Aktivní podíl cyklu</p><p className="text-3xl font-semibold tabular-nums">{fmt(duty*100)} %</p></div></div>
          <p className="mt-4 text-sm leading-6">Jde o simulaci dostupných předvoleb, nikoli dálkové ovládání. Opakování je vzdálenost mezi začátky cyklů, ne délka pauzy. Nepodporuje cyklus 5 min mlžení / 2 min pauza.</p>
          <a href={guide} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline">Oficiální návod s obrázky <ArrowRight size={16}/></a>
        </div>
      </div>
      <div className="mt-10 grid gap-8 border-t border-[#cddde0] pt-8 md:grid-cols-2"><article><h3 className="text-xl font-semibold">Technické údaje CLABER 8496</h3><p className="mt-3 leading-7">Dle výrobce: tlak 0,5–10 bar, 9 V alkalická baterie, omyvatelný filtr. Uvedený tlakový rozsah neznamená automatickou kompatibilitu s naším mlžítkem. Časovač není součástí základní ceny.</p><a href="https://www.claber.com/en/assistenza/manuali-istruzioni/manuale/8496/Aquauno-Mist" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 underline">Technický popis a video výrobce <ArrowRight size={16}/></a></article><article><Smartphone size={22} aria-hidden="true"/><h3 className="mt-2 text-xl font-semibold">myClaber a SUPLA nejsou totéž</h3><p className="mt-3 leading-7">Aquauno Mist 8496 nemá mobilní aplikaci. myClaber je Bluetooth aplikace pro jiné podporované zavlažovací modely; například Tempo myAquaSolar má nejvýše dva cykly za den, takže není náhradou krátkého intervalového mlžení. Pro vzdálené řízení nabízíme samostatné řešení SMART SUPLA dle sestavy.</p><a href={app} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 underline">Originální ukázky aplikace myClaber <ArrowRight size={16}/></a></article></div>
      <p className="mt-6 border-l-2 border-[#007e8d] pl-4 text-sm leading-6">Pro městské instalace posuzujeme provozní čas, požadované cykly, ochranu proti neoprávněné manipulaci, hygienu a bezpečný stav při poruše. Časovač ani předvolby nejsou pro konkrétní model schválené bez technického ověření.</p>
    </div>
  </section>;
}
