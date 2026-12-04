import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowRight, CalendarDays, Droplets, MapPin, Play } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { setSEO, SEO_PAGES } from '@/lib/seo';
import RentalInquiryForm from '@/components/pronajem/RentalInquiryForm';
import { rentalMedia } from '@/components/pronajem/rentalMedia';
import './pronajem-r01.css';

const OPTIONS = [
  { title: 'Průchozí brána', example: 'GATE', type: 'gate', slugs: ['mlzna-brana-gate'], summary: 'Na okraj hlavní trasy nebo k místu, kudy hosté přirozeně procházejí.' },
  { title: 'Samostatná mlžná zóna', example: 'TEEPEE', type: 'teepee', slugs: ['teepee'], summary: 'Volně stojící řešení pro jedno vybrané místo. Podklad a zajištění ověříme předem.' },
  { title: 'Osvěžení podél prostoru', example: 'LINEA CE', type: 'line', slugs: ['linea-ce', 'linea-ce-mlzitko'], summary: 'Více štíhlých prvků podél plochy, třeba u terasy nebo v odpočinkové části areálu.' },
];
const STEPS = [
  ['Pošlete termín a místo', 'Stačí datum, obec nebo adresa a přibližná velikost akce. Fotka nebo plánek pomůže.'],
  ['Ověříme podmínky', 'Projdeme dostupnost, přívod vody, podklad, zajištění prvků a bezpečnou trasu hadic.'],
  ['Dostanete nabídku', 'Upřesníme sestavu a cenu. Dopravu, montáž a předání uvedeme podle dohodnutého rozsahu.'],
];
const QUESTIONS = [
  ['Lze mlžítko poptat jen na jeden den?', 'Ano, můžete poptat jeden den i více dní. Dostupnost vybavení a rozsah služby potvrdíme podle termínu a místa.'],
  ['Co potřebujeme na místě?', 'Pro první posouzení stačí fotka místa a informace o přístupu k vodě, pokud ji máte. Požadavky na zdroj vody, připojení, případné napájení a zajištění určíme podle sestavy.'],
  ['Jak se stanovuje cena?', 'Podle modelu, počtu prvků, termínu, délky pronájmu a dopravy. Montáž a další služby v nabídce oddělíme podle dohody.'],
  ['Je možné pronajmout mlžítka bez vrtání?', 'U vhodné sestavy to lze navrhnout. Rozhoduje podklad, možnost bezpečného zatížení, očekávaný vítr a vedení přívodu vody.'],
];

function Figure({ type }) {
  return <svg viewBox="0 0 300 154" aria-hidden="true" focusable="false" className="rent-diagram">
    <path d="M25 121h250" className="rent-diagram-ground"/>
    {type==='gate' && <g><path d="M66 121V60q0-26 26-26h116q26 0 26 26v61" className="rent-diagram-body"/><path d="M101 48l-8 22m35-22-5 25m27-25v27m21-27 5 25m23-25 8 22" className="rent-diagram-mist"/></g>}
    {type==='teepee' && <g><path d="M81 121l40-29 17-44-11-18m92 91-40-29-17-44 11-18m-23 84V31m-40 70 40 8 40-8" className="rent-diagram-body"/><path d="M121 35l-23 6m25 2-36 17m92-25 23 6m-25 2 36 17" className="rent-diagram-mist"/></g>}
    {type==='line' && <g><path d="M64 121V57q0-10 10-10h8m66 74V45q0-10 10-10h8m68 86V33q0-10 10-10h8" className="rent-diagram-body"/><path d="M85 51l20 9M87 46l28 3m55-10 20 9m-17-14 28 3m55-10 20 9m-17-14 28 3" className="rent-diagram-mist"/></g>}
  </svg>;
}

function HeroMedia(){
  const [playing,setPlaying]=useState(false);
  const player=useRef(null);
  useEffect(()=>{ if(playing && player.current){player.current.focus();player.current.play()?.catch(()=>{});} },[playing]);
  return <figure className="rent-hero-media">
    {playing && rentalMedia.video ? <video key={rentalMedia.video} ref={player} controls playsInline muted preload="none" poster={rentalMedia.poster} aria-label="Krátká ukázka mlžítek v provozu"><source src={rentalMedia.video} type="video/mp4"/>Video není dostupné v tomto prohlížeči.</video> :
    <><img src={rentalMedia.poster} alt={rentalMedia.alt} width="960" height="540" fetchPriority="high"/>{rentalMedia.video && <button type="button" className="rent-play" onClick={()=>setPlaying(true)}><Play size={16} aria-hidden="true"/> Přehrát ukázku</button>}</>}
    <figcaption>{rentalMedia.caption}</figcaption>
  </figure>;
}

export default function Pronajem() {
  const [products, setProducts]=useState([]);
  const location=useLocation();
  const selectRef=useRef(null);
  const chosen=new URLSearchParams(location.search).get('produkt')||'';
  useEffect(()=>{
    setSEO(SEO_PAGES.pronajem);
    let active=true;
    base44.entities.Product.list().then(data=>{if(active && Array.isArray(data)) setProducts(data.filter(p=>p?.id && p?.name));}).catch(()=>{});
    return ()=>{active=false;};
  },[]);
  useEffect(()=>{if(location.hash==='#poptavka') selectRef.current?.scrollIntoView();},[location.hash,location.search]);
  const match=(option)=>products.find(x=>option.slugs.includes(x.slug)) || products.find(x=>x.name?.toLowerCase().includes(option.example.toLowerCase()));
  const selectedProduct=chosen&&!products.some(x=>x.name===chosen)?{id:'requested-preview-model',name:chosen}:null;
  const formProducts=selectedProduct?[selectedProduct,...products]:products;
  return <main className="rent-page">
    <section className="rent-wrap rent-hero" aria-labelledby="rent-title">
      <div>
        <p className="rent-kicker">PRONÁJEM MLŽÍTEK · KOLEKCE GO</p>
        <h1 id="rent-title">Jemná mlha<br/> <em>pro vaši letní akci.</em></h1>
        <p className="rent-lead">Plánujete festival, městské slavnosti nebo firemní den? Navrhneme dočasnou mlžnou zónu podle místa, počtu hostů a termínu.</p>
        <div className="rent-buttons"><a className="rent-primary" href="#poptavka">Poptat termín a cenu <ArrowDown size={17} aria-hidden="true"/></a><a className="rent-secondary" href="#varianty">Prohlédnout možnosti</a></div>
        <ul className="rent-facts" aria-label="Co lze poptat"><li><CalendarDays size={17}/> Jeden den i více dní</li><li><MapPin size={17}/> Návrh umístění</li><li><Droplets size={17}/> Připojení podle místa</li></ul>
      </div>
      <HeroMedia/>
    </section>
    <section id="varianty" className="rent-wrap rent-section" aria-labelledby="rent-options-title">
      <p className="rent-kicker">01 / MOŽNOSTI</p>
      <h2 id="rent-options-title">Tři způsoby, jak akci osvěžit.</h2>
      <p className="rent-copy">Nemusíte znát model předem. Vyberte, co má mlžná zóna dělat, a my prověříme vhodnou sestavu i dostupnost. Obrázky znázorňují princip.</p>
      <div className="rent-options">{OPTIONS.map((item)=>{
        const product=match(item);
        return <article key={item.type} className="rent-option"><Figure type={item.type}/><div className="rent-option-content"><span className="rent-tag">NAPŘ. {item.example}</span><h3>{item.title}</h3><p>{item.summary}</p><Link className="rent-textlink" to={{ pathname:'/pronajem',search:'?produkt='+encodeURIComponent(product?.name||item.example),hash:'#poptavka' }}>Poptat tuto variantu <ArrowRight size={16} aria-hidden="true"/></Link></div></article>;
      })}</div>
    </section>
    <section className="rent-process" aria-labelledby="rent-process-title"><div className="rent-wrap rent-section">
      <p className="rent-kicker">02 / JAK TO PROBÍHÁ</p><h2 id="rent-process-title">Od zadání po nabídku.</h2>
      <ol className="rent-steps">{STEPS.map(([name,desc],i)=><li key={name}><span>0{i+1}</span><h3>{name}</h3><p>{desc}</p></li>)}</ol>
    </div></section>
    <section id="poptavka-pronajmu" ref={selectRef} className="rent-wrap rent-section rent-inquiry" aria-labelledby="rent-inquiry-title">
      <div><p className="rent-kicker">03 / NEZÁVAZNÁ POPTÁVKA</p><h2 id="rent-inquiry-title">Kdy a kde se akce koná?</h2><p className="rent-copy">Napište místo, datum a odhad návštěvnosti. Můžete přiložit fotku prostoru nebo situační plánek. Odpovědí bude návrh vhodné varianty a informace o dostupnosti, nikoli rezervace.</p><p className="rent-copy">Hledáte řešení na více sezón? <Link className="rent-textlink" to="/mobilni-mlzitka">Výroba mobilních mlžítek <ArrowRight size={16}/></Link></p></div>
      <RentalInquiryForm key={chosen} products={formProducts}/>
    </section>
    <section className="rent-wrap rent-section rent-faq" aria-labelledby="rent-faq-title"><p className="rent-kicker">04 / PŘED AKCÍ</p><h2 id="rent-faq-title">Na co se často ptáte.</h2>{QUESTIONS.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
  </main>;
}
