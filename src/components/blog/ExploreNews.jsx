import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import '@/styles/explore-news.css';

const VIVA='/media/editorial/viva-zahrada-r06.webp';
const DETAIL='/media/editorial/viva-detail-r06.webp';
const entries=[
  {id:'pripravujeme-viva',tag:'Připravujeme · léto 2027',title:'VIVA a akátové kmeny. Přírodní materiál, jemná vodní mlha.',text:'Připravujeme akátové kmeny a kombinace dřeva s nerezovými prvky. Hledáme novou podobu osvěžení pro zahrady, parky a místa, kde se lidé setkávají.',image:VIVA,alt:'Návrh mlžítek VIVA s dřevěnou spodní částí v zahradě',path:'/blog#pripravujeme-viva'},
  {id:'novinky-smart',tag:'Technologie · vlastní vývoj',title:'Chytré mlžení, které reaguje na počasí.',text:'SMART SUPLA umožňuje přizpůsobit provoz konkrétnímu prostoru. Volitelné čidlo slunečního svitu může při zatažení mlžení omezit či zastavit, aby se snížilo riziko zvlhčení povrchu.',image:'/media/reference-stills/r02/nemojov-slunce.webp',alt:'Mlžítko BENDY v provozu za slunečného dne v Nemojově',path:'/smart-ovladani'},
  {id:'novinky-zahrada',tag:'Praktická inspirace · rozvíjíme',title:'Zahrada, ve které voda dává smysl.',text:'Zkoumáme možnosti začlenění mlžení do stávajících zahradních rozvodů, například s prvky GARDENA. Vhodnost napojení, tlak vody a způsob řízení posuzujeme vždy pro konkrétní sestavu.',image:'/media/editorial/linea-hotel-r25.webp',alt:'Nerezový sloup LINEA u odpočinkové terasy',path:'/rezidencni-mlzeni'},
];
export default function ExploreNews({compact=false}){
 return <section className={'en-section'+(compact?' en-compact':'')} id="prozkoumejte-novinky" aria-labelledby="en-title">
  <header className="en-heading"><div><p className="en-kicker">MLŽIDLA / Novinky a inspirace</p><h2 id="en-title">Prozkoumejte novinky.</h2></div><p>Nové nápady, materiály a chytré technologie. Sledujte, co připravujeme pro příští léto.</p></header>
  <div className="en-grid">{entries.map((item,index)=><article key={item.id} id={compact?undefined:item.id} className={'en-card'+(index===0?' en-feature':'')}>
    <img src={compact&&index===0?DETAIL:item.image} alt={compact&&index===0?"Návrhový detail mlžítka VIVA: nerezové rameno s dřevěnou spodní částí":item.alt} loading="lazy" decoding="async" width={index===0?(compact?1122:1536):undefined} height={index===0?(compact?1402:1024):undefined}/>
    <div className="en-copy"><p className="en-kicker">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p>
    {index===0&&!compact?<p className="en-follow">Vývoj nyní pokračuje. O novinkách a dostupnosti vás budeme před létem a v průběhu sezóny informovat tady v magazínu a na našich sociálních sítích.</p>:<Link to={item.path}>{index===0?'Co připravujeme':index===1?'Prozkoumat SMART SUPLA':'Inspirace pro zahradu'} <ArrowUpRight size={18}/></Link>}
    </div>
    {index===0&&!compact&&<div className="en-detail en-detail-single"><img src={DETAIL} alt="Návrh kombinace akátového dřeva s nerezovým ramenem VIVA" loading="lazy" decoding="async"/></div>}
  </article>)}</div>
  <div className="en-cta">{compact?<Link to="/blog#prozkoumejte-novinky">Číst magazín <ArrowRight size={18}/></Link>:<><a href="https://www.instagram.com/mlzidla/" target="_blank" rel="noopener noreferrer">Sledujte nás na Instagramu <ArrowUpRight size={18}/></a><a href="#novinky">Další články a realizace <ArrowRight size={18}/></a></>}</div>
 </section>;
}
