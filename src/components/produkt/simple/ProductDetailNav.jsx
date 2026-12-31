import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {getPortfolioPrimary} from '@/lib/productPortfolio.mjs';
import {getPublicProductFaq} from '@/lib/publicProductFaq';
import './ProductDetailNav.css';

export default function ProductDetailNav({product,onInquiry}) {
 const [active,setActive]=useState('prehled'),[pinned,setPinned]=useState(false),[top,setTop]=useState(0);
 const nav=useRef(null),slot=useRef(null);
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
  const measure=()=>{frame=0;const header=document.querySelector('.mlz-site-header');const edge=Math.max(0,header?.getBoundingClientRect().bottom||0);const height=nav.current?.offsetHeight||50;const root=slot.current?.closest('.arch-product');const hit=Boolean(slot.current&&root&&slot.current.getBoundingClientRect().top<=edge&&root.getBoundingClientRect().bottom>edge+height);setPinned(v=>v===hit?v:hit);setTop(v=>v===Math.round(edge)?v:Math.round(edge));const marker=edge+height+160;const sections=items.map(([id])=>document.getElementById(id)).filter(Boolean);let current=sections[0]?.id;for(const section of sections){if(section.getBoundingClientRect().top<=marker)current=section.id;}if(current)setActive(current);};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure);};
  const header=document.querySelector('.mlz-site-header');measure();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);header?.addEventListener('transitionend',schedule);return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);header?.removeEventListener('transitionend',schedule);if(frame)cancelAnimationFrame(frame);};
 },[product.slug]);
 const select=id=>{const target=document.getElementById(id);if(!target)return;setActive(id);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const edge=Math.max(0,document.querySelector('.mlz-site-header')?.getBoundingClientRect().bottom||0);const offset=id==='prehled'?edge:edge+(nav.current?.offsetHeight||50)+12;const y=Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset);if(typeof window.__lenis?.scrollTo==='function')window.__lenis.scrollTo(y,{immediate:reduced||window.innerWidth<900});else window.scrollTo({top:y,behavior:reduced||window.innerWidth<900?'instant':'smooth'});};
 return <div ref={slot} className="mlz-detail-nav-slot"><div ref={nav} className={"mlz-detail-nav"+(pinned?" is-pinned":"")} style={{'--pdp-nav-top':top+'px'}} data-product-section-nav>
  <div className="mlz-detail-nav-inner"><nav aria-label="Navigace produktového detailu" className="mlz-detail-nav-links">{items.map(([id,label])=><button type="button" key={id} onClick={()=>select(id)} aria-current={active===id?'location':undefined}>{label}</button>)}</nav>
  <button type="button" className="mlz-detail-nav-cta" onClick={()=>onInquiry?.()}>Poptat <ArrowRight size={15} aria-hidden="true"/></button></div>
 </div></div>;
}
