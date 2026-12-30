import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronLeft,ChevronRight,ArrowRight} from 'lucide-react';
import {getPortfolioPrimary} from '@/lib/productPortfolio.mjs';
import './MrakFamilyCarousel.css';
const SLUGS=['mlzny-mrak-1414','mlzny-mrak-1413','mlzny-mrak-1480','mlzny-mrak-2424'];
const MODELS=SLUGS.map(slug=>({slug,name:'MRAK '+slug.slice(-4),item:{...getPortfolioPrimary({slug}),url:'/media/mrak-family-r03/'+slug+'.webp'}}));
export const isMrakFamily = slug=>SLUGS.includes(slug);
export default function MrakFamilyCarousel({product,onInquiry}){
 const initial=MODELS.findIndex(m=>m.slug===product.slug);const [index,setIndex]=useState(Math.max(0,initial));const start=useRef(null);const [imageError,setImageError]=useState(false);
 useEffect(()=>{setIndex(Math.max(0,initial));},[initial]);useEffect(()=>setImageError(false),[index]);
 const active=MODELS[index];const selected=active.slug===product.slug;const step=d=>setIndex(i=>(i+d+MODELS.length)%MODELS.length);
 const keyDown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}};
 const end=e=>{const s=start.current;start.current=null;if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)step(dx<0?1:-1);};
 return <section id="prehled" className="mrak-family-hero" aria-labelledby="mrak-family-title">
  <div className="mrak-family-head"><div><p className="mrak-family-eyebrow">MLŽIDLA / KOLEKCE MRAK</p><h1 id="mrak-family-title">{product.name}</h1><p className="mrak-family-lead">Čtyři tvary. Jedna kolekce.</p><p>{product.short_description||'Vyberte mlžný prvek, který ladí s vaším prostorem. Provedení potvrdíme podle technického návrhu.'}</p><div className="mrak-family-actions"><button type="button" className="mlz-sales-button" onClick={onInquiry}>Poptat řešení <ArrowRight size={17}/></button><a href="#tvar-mraku">Prohlédnout celou kolekci</a></div></div><div className="mrak-family-active" tabIndex={0} role="group" aria-label="Náhled kolekce MRAK, šipkami změňte model" onKeyDown={keyDown} onPointerDown={e=>{start.current={x:e.clientX,y:e.clientY}}} onPointerUp={end} onPointerCancel={()=>start.current=null}><figure>{!imageError&&active.item?.url?<img key={active.slug} src={active.item.url} alt={active.name+' · katalogový náhled'} onError={()=>setImageError(true)} decoding="async" fetchPriority="high"/>:<span>Náhled připravujeme.</span>}<figcaption>Katalogový náhled · výrobní provedení dle dokumentace</figcaption></figure><button className="mrak-family-arrow prev" type="button" onClick={()=>step(-1)} aria-label="Předchozí model"><ChevronLeft/></button><button className="mrak-family-arrow next" type="button" onClick={()=>step(1)} aria-label="Další model"><ChevronRight/></button><div className="mrak-family-current" aria-live="polite"><div><span>{selected?'Právě prohlížený produkt':'Náhled dalšího modelu'}</span><strong>{active.name}</strong></div>{!selected&&<Link to={'/produkt/'+active.slug}>Detail modelu <ArrowRight size={16}/></Link>}</div></div></div>
  <div id="tvar-mraku" className="mrak-family-cards" role="group" aria-label="Vyberte jeden ze čtyř modelů MRAK">{MODELS.map((m,i)=><div className={'mrak-family-card '+(index===i?'is-preview':'')} key={m.slug}><button type="button" onClick={()=>setIndex(i)} aria-pressed={index===i} aria-label={'Náhled '+m.name}><img src={m.item?.url} alt="" decoding="async" loading="eager"/><strong>{m.name}</strong></button><Link to={'/produkt/'+m.slug} aria-current={m.slug===product.slug?'page':undefined}>{m.slug===product.slug?'Aktuální detail':'Otevřít detail'} <ArrowRight size={13}/></Link></div>)}</div>
 </section>;
}
