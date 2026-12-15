import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const options = [
  {name:'Jednoduchý časovač', audience:'Zahrady a terasy', text:'Základní časové spínání bez aplikace a internetu. Ekonomická alternativa pro menší instalace.', features:['Časový program podle možností zařízení','Ruční ovládání podle typu','Bez vzdáleného dohledu'], note:'Zahradní vodní časovače jsou kandidátem pouze po ověření kompatibility s mlžítkem.'},
  {name:'Intervalové řízení bez Wi-Fi', audience:'Města, obce a veřejné areály', text:'Samostatné časové řízení pro pravidelný provoz bez nutnosti připojení k internetu.', features:['Provozní okno a opakované cykly dle řídicí jednotky','Místní správa bez mobilní aplikace','Odborné posouzení a zabezpečení zařízení'], note:'Pro veřejný prostor je nutné projektově posoudit provoz, hygienu, ochranu zařízení a chování při poruše.'},
  {name:'SMART SUPLA', audience:'Města, areály i zahrady', text:'Rozšířená automatizace s možností vzdálené správy a dalších funkcí podle sestavy.', features:['Mobilní aplikace a podporované časové scénáře','Senzory a více zón dle konfigurace','Provozní data pouze s odpovídajícím měřením'],note:'Rozsah funkcí a cenu určuje konkrétní konfigurace.'},
];
export default function ControlOptions(){
  return <section id="smart-moznosti" aria-labelledby="control-options-title" className="scroll-mt-32 bg-[#eef6f5] py-16 text-[#123b45] sm:py-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#006c82]">Ovládání podle projektu a rozpočtu</p>
      <h2 id="control-options-title" className="mt-4 max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Mlžení i bez chytré automatizace.</h2>
      <p className="mt-5 max-w-3xl leading-7">SMART SUPLA není podmínkou provozu mlžítka. Jednoduché časové řízení může být úspornější investiční variantou. Vhodnost ovládání vždy posoudíme podle místa, vody a požadavků provozovatele.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {options.map((option,i)=><article key={option.name} className="flex min-w-0 flex-col border-t-2 border-[#007e8d] bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#006c82]">0{i+1} / {option.audience}</p><h3 className="mt-4 text-2xl font-semibold">{option.name}</h3><p className="mt-4 leading-7">{option.text}</p>
          <ul className="my-6 space-y-3 border-y border-[#cddde0] py-5 text-sm">{option.features.map(feature=><li key={feature}>{feature}</li>)}</ul><p className="mt-auto text-sm leading-6 text-slate-600">{option.note}</p>
        </article>)}
      </div>
      <div className="mt-6 border-y border-[#cddde0] py-5"><h3 className="text-lg font-semibold">Příklad zahradního časovače k posouzení</h3><p className="mt-2 max-w-3xl text-sm leading-6">Claber Aquauno Mist je výrobcem určený pro cyklické mlžení a zahradní zavlažování. Jde o příklad typu zařízení, nikoli schválené příslušenství MLŽIDLA. U běžných zavlažovacích hodin ověřujeme, zda umožňují požadované krátké opakované intervaly.</p><a href="https://www.claber.com/en/prodotti/scheda/8496/Aquauno-Mist" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">Informace výrobce <ArrowRight size={16} aria-hidden="true"/></a></div>
      <p className="mt-6 max-w-4xl text-sm leading-6">Časovač není automaticky součástí ceny mlžítka. Konkrétní model, opakování intervalů, tlakové a průtokové požadavky i cenu potvrdíme v nabídce. Montáž a uvedení do provozu zajišťuje kvalifikovaná osoba podle dokumentace. Pro veřejný prostor není vhodné bez posouzení přebírat běžný zahradní časovač.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link to="/poptavka" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#123b45] px-6 font-semibold text-white">Poptat vhodné ovládání <ArrowRight size={17} aria-hidden="true"/></Link><a href="#smart-intervaly" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#123b45] px-6 font-semibold">Porovnat intervalový provoz <ArrowRight size={17} aria-hidden="true"/></a></div>
    </div>
  </section>;
}
