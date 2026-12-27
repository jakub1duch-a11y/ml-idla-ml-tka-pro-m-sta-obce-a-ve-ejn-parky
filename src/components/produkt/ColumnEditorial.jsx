import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import FilmClip from '@/components/common/FilmClip';
import { EDITORIAL_MEDIA as E } from '@/lib/editorialMedia';
import '@/styles/column-editorial.css';

// Distinct product families, not interchangeable SKU variants.
export const LINEA_CHOICES = [
  { title: 'LINEA', subtitle: 'Čistá vertikála', description: 'Samostatný rovný sloup pro pobytový prostor.', image: '/media/optimized/6505aa131_generated_image.webp', path: '/produkt/linea-mlzitko' },
  { title: 'LINEA CE', subtitle: 'Výrazná linie', description: 'Samostatný produkt s charakteristickým ohybem.', image: '/media/optimized/4a183deae_generated_image.webp', path: '/produkt/Linea-ce' },
  { title: 'LINEA AVENUE', subtitle: 'Rytmus prostoru', description: 'Víceprvková alej podél pěší trasy.', image: '/media/optimized/e3e9b011c_generated_image.webp', path: '/produkt/linea-avenue' },
];
const SPACES=[
  {image:E.park, title:'Parky a promenády', text:'Osvěžení podél cesty a u míst k posezení.', alt:'Návrh aleje LINEA v pobytovém parku', path:'/kategorie/parky-hriste'},
  {image:E.square, title:'Náměstí a předprostory', text:'Štíhlá linie, která nechává vyniknout architekturu.', alt:'Návrh tří sloupků LINEA na náměstí', path:'/mlzitka-pro-mesta-obce'},
  {image:E.school, title:'Školní zahrady', text:'Prostor pro pohyb, hru a odpočinek.', alt:'Návrh sloupků LINEA na školní zahradě', path:'/kategorie/skoly-skolky-deti'},
  {image:E.hotel, title:'Hotely a terasy', text:'Osvěžení jako součást příjemného posezení.', alt:'Sloup LINEA s hranatým profilem na hotelové terase', path:'/kategorie/hotely-resorty'},
];
export default function ColumnEditorial(){
  return <>
    <section className="ce-section" aria-labelledby="ce-linea">
      <header className="ce-heading"><p className="ce-kicker">Kolekce / LINEA</p><h2 id="ce-linea">Jeden prostor.<br/>Tři způsoby osvěžení.</h2><p>Rovná linie, samostatný zakřivený prvek nebo alej. Vyberte charakter, který odpovídá vašemu místu.</p></header>
      <div className="ce-lineup">{LINEA_CHOICES.map((item,index)=><Link className="ce-choice" key={item.path} to={item.path}>
        <div className="ce-choice-copy"><span>0{index+1} / {item.subtitle}</span><h3>{item.title}</h3><p>{item.description}</p></div><img src={item.image} alt={item.title+' – tvar mlžicího prvku'} loading="lazy" decoding="async" width="1024" height="1024"/><span className="ce-choice-link">Detail produktu <ArrowUpRight size={20} aria-hidden="true"/></span>
      </Link>)}</div>
    </section>
    <figure className="ce-aerial"><img src={E.aerial} alt="Pohled shora na návrh aleje mlžítek a pobytovou plochu sportovního parku" loading="lazy" decoding="async"/><figcaption><span className="ce-kicker">Rozmístění v prostoru</span><strong>Od jednotlivého sloupu k celé aleji.</strong></figcaption></figure>
    <section className="ce-film" aria-labelledby="ce-film-title">
      <FilmClip className="ce-film-clip" video="/media/reference-videos/r02/bendy-linea-zahrada.mp4" poster={E.garden} alt="LINEA a BENDY v provozu v rodinné zahradě"/>
      <div className="ce-film-copy"><p className="ce-kicker">V prostoru / skutečné použití</p><h2 id="ce-film-title">Mlha mezi lidmi a zelení.</h2><p>Nerezové prvky mohou fungovat samostatně i v jedné propojené zóně.</p><Link to="/reference/bendy-linea-rodinna-zahrada">Prohlédnout realizaci <ArrowRight size={18}/></Link></div>
    </section>
    <section className="ce-section" aria-labelledby="ce-places"><header className="ce-heading"><p className="ce-kicker">Inspirace v prostoru</p><h2 id="ce-places">Kde se lidé zastavují.</h2><p>Návrhy různých prostředí a rozmístění sloupků od parkové cesty po hotelovou terasu.</p></header>
      <div className="ce-places">{SPACES.map(item=><Link className="ce-place" to={item.path} key={item.path}><img src={item.image} alt={item.alt} loading="lazy" decoding="async"/><div><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={23} aria-hidden="true"/></div></Link>)}</div>
    </section>
  </>;
}

export function AtelierEditorial(){
 const items=[
  {title:'MRAK',image:'/media/reference-stills/r02/siskova-confirmed.webp',alt:'Mlžná socha MRAK na školní zahradě',text:'Hravá nerezová kresba v prostoru.',path:'/produkt/mlzitko-mrak'},
  {title:'TÝPÍ',image:E.teepeeDusk,alt:'Tři ramena TÝPÍ v návrhu večerního parku',text:'Samostojné provedení, možnost kotvení podle místa.',path:'/produkt/teepee'},
  {title:'AURA',image:'/media/optimized/3bd7f70e9_MlitkoAURA-zahradnimlzidlo.webp',alt:'Kruhová hlavice mlžítka AURA v zahradě',text:'Jemný kruhový motiv pro pobytový prostor.',path:'/produkt/aura-mlzitko'},
 ];
 return <section className="ce-section" aria-labelledby="ce-atelier"><header className="ce-heading"><p className="ce-kicker">Kolekce / tvary</p><h2 id="ce-atelier">Forma, která dává místu charakter.</h2><p>Prohlédněte si různé tvary ve vztahu k prostředí, ve kterém mohou lidé odpočívat a setkávat se.</p></header><div className="ce-places ce-places-atelier">{items.map(item=><Link className="ce-place" to={item.path} key={item.path}><img src={item.image} alt={item.alt} loading="lazy" decoding="async"/><div><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={23} aria-hidden="true"/></div></Link>)}</div></section>;
}
