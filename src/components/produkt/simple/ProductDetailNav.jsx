import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {getPortfolioPrimary} from '@/lib/productPortfolio.mjs';
import {getPublicProductFaq} from '@/lib/publicProductFaq';
import './ProductDetailNav.css';

export default function ProductDetailNav({product,onInquiry}) {
 const [active,setActive]=useState('mlz-predstaveni');
 const nav=useRef(null);
 const items=[
  ['prehled','Přehled'],['mlz-predstaveni','Příběh'],
  ...(product.slug==='mlzici-tryska'?[]:[['vyroba','Výroba']]),
  ['vyber-provedeni','Provedení'],
  ...(getPortfolioPrimary(product)?[['produktove-portfolio','Galerie']]:[]),
  ['parametry','Parametry'],
  ...(getPublicProductFaq(product).length?[['faq','FAQ']]:[]),
  ['poptat-produkt','Poptávka']
 ];
 useEffect(()=>{
  let frame=0;
  const measure=()=>{frame=0;const top=(nav.current?.getBoundingClientRect().bottom||0)+28;const sections=items.map(([id])=>document.getElementById(id)).filter(Boolean);let current=sections[0]?.id;for(const section of sections){if(section.getBoundingClientRect().top<=top)current=section.id;}if(current)setActive(current);};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure);};
  measure();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame)cancelAnimationFrame(frame);};
 },[product.slug]);
 const select=id=>{const target=document.getElementById(id);if(!target)return;setActive(id);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;target.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});};
 return <div ref={nav} className="mlz-detail-nav" data-product-section-nav>
  <div className="mlz-detail-nav-inner"><nav aria-label="Navigace produktového detailu" className="mlz-detail-nav-links">{items.map(([id,label])=><button type="button" key={id} onClick={()=>select(id)} aria-current={active===id?'location':undefined}>{label}</button>)}</nav>
  <button type="button" className="mlz-detail-nav-cta" onClick={()=>onInquiry?.()}>Poptat <ArrowRight size={15} aria-hidden="true"/></button></div>
 </div>;
}
