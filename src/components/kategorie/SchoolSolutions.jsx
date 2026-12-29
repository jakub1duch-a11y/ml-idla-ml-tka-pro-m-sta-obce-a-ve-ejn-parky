import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowDown,ChevronLeft,ChevronRight} from 'lucide-react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/dist/ScrollTrigger';
import './SchoolSolutions.css';

// Existing catalog illustrations only. Unapproved customer proposals are deliberately excluded.
const solutions=[
 {title:'Samostatné mlžítko',label:'STÉBLO',image:'/media/variants/486dbd1bb_mlzitko-steblo-katalog2-562aab055f-960.webp',alt:'Katalogová ukázka nerezového mlžítka STÉBLO',text:'Jedno mlžítko umístěné podle prostoru. Vhodný model, výšku, dosah a napojení posoudíme společně.'},
 {title:'Průchozí sestava',label:'STÉBLO GATE®',image:'/media/gates/steblo-gate-1.webp',alt:'Katalogová studie dvojice mlžných prvků STÉBLO GATE',text:'Dva prvky mohou vymezit průchozí prostor. Rozestupy, dohled i způsob kotvení musí odpovídat konkrétnímu místu.'},
 {title:'Řada nerezových prvků',label:'LINEA',image:'/media/variants/6af16b6a9_linea-rezidencni-mlzeni-6236bda973-960.webp',alt:'Ilustrační katalogový návrh řady nerezových sloupků',text:'Návrh řady přizpůsobíme členění zahrady, zdroji vody a požadavkům provozu. Profil a povrchovou úpravu potvrdíme podle zvolené varianty.'},
 {title:'Mlhoviště v zahradě',label:'LINEA AVENUE',image:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7dc33255aee8e4fff84691aa205e18f8_linea-avenue-navrh-skolni-zahrada.webp',alt:'Katalogový návrh mlžicích prvků LINEA AVENUE ve školní zahradě',text:'Pro členitou zahradu můžeme navrhnout soustavu více prvků. Konkrétní modely, počet, rozteče, napojení a dohled ověříme podle prostoru.'}
];
const LAST=solutions.length-1;
const calm=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function SchoolSolutions(){
 const root=useRef(null),track=useRef(null),visuals=useRef(null),panel=useRef(null),triggerRef=useRef(null),indexRef=useRef(0);
 const [active,setActive]=useState(0);
 const show=n=>{if(indexRef.current!==n){indexRef.current=n;setActive(n);}};

 // Desktop: sekce se připne, karty se posouvají scrollem a po poslední kartě se stránka uvolní.
 useEffect(()=>{
  if(!root.current||navigator.connection?.saveData)return;
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(min-width:1024px) and (min-height:700px) and (prefers-reduced-motion:no-preference)',()=>{
    const section=root.current,row=track.current;
    section.classList.add('school-solutions-enhanced');row.scrollLeft=0;
    const tween=gsap.to(row,{x:()=>-Math.max(0,row.scrollWidth-visuals.current.clientWidth),ease:'none',scrollTrigger:{
      trigger:panel.current,start:'top 96px',end:()=>'+='+Math.round(window.innerHeight*1.6),pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1,
      onUpdate:self=>{section.style.setProperty('--school-rail',self.progress.toFixed(3));show(Math.min(LAST,Math.round(self.progress*LAST)));}
    }});
    triggerRef.current=tween.scrollTrigger;
    // Obsah nad sekcí mění výšku (cookies, přehrané video), proto pozice přepočítáme.
    let timer;const observer=new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>ScrollTrigger.refresh(),250);});
    observer.observe(document.body);
    return()=>{observer.disconnect();clearTimeout(timer);triggerRef.current=null;tween.scrollTrigger?.kill();tween.kill();gsap.set(row,{clearProps:'transform'});section.classList.remove('school-solutions-enhanced');section.style.removeProperty('--school-rail');};
  });
  return()=>mm.revert();
 },[]);

 // Mobil, tablet a omezený pohyb: obyčejný vodorovný posun, aktivní karta se určí podle polohy.
 const onScroll=()=>{
  if(triggerRef.current)return;
  const row=track.current,frames=Array.from(row.children);
  let nearest=0,best=Infinity;
  frames.forEach((f,i)=>{const d=Math.abs(f.offsetLeft-row.offsetLeft-row.scrollLeft);if(d<best){best=d;nearest=i;}});
  show(nearest);
 };
 const select=i=>{
  const n=Math.max(0,Math.min(LAST,i)),t=triggerRef.current,row=track.current;
  if(t){const top=t.start+(t.end-t.start)*n/LAST;if(window.__lenis)window.__lenis.scrollTo(top);else window.scrollTo({top,behavior:'smooth'});return;}
  row.scrollTo({left:row.children[n].offsetLeft-row.offsetLeft,behavior:calm()?'auto':'smooth'});show(n);
 };
 const s=solutions[active];
 return <section ref={root} id="navrhova-reseni" className="school-solutions" aria-labelledby="school-solutions-title">
 <div ref={panel} className="school-solutions-panel">
 <header><p className="school-kicker">Pro vaši školní zahradu</p><h2 id="school-solutions-title">Návrhová řešení.</h2><p>Od jednoho mlžítka po ucelenou sestavu několika prvků. Pro vaši zahradu navrhneme kombinaci podle dispozice, dohledu a bezpečného umístění.</p></header>
 <div className="school-solutions-layout">
 <div ref={visuals} className="school-solutions-visuals">
  <div ref={track} className="school-solutions-track" role="group" tabIndex={0} aria-label="Katalogové ukázky návrhových řešení" onScroll={onScroll}>{solutions.map((v,i)=><figure key={v.label} className={'school-solution-frame'+(i===active?' active':'')}><img src={v.image} alt={v.alt} loading="lazy" decoding="async"/><figcaption>{v.label} · katalogová ukázka, nikoliv realizace ve škole</figcaption></figure>)}</div>
  <div className="school-solutions-rail" aria-hidden="true"><i/></div>
 </div>
 <div className="school-solution-detail"><p className="school-kicker" aria-live="polite">0{active+1} / 0{solutions.length} · {s.label}</p><div key={s.label} className="school-solution-copy"><h3>{s.title}.</h3><p>{s.text}</p></div>
 <div className="school-solution-nav" role="group" aria-label="Vybrat návrhové řešení"><button type="button" aria-label="Předchozí řešení" onClick={()=>select(active-1)} disabled={active===0}><ChevronLeft/></button><div className="school-solution-progress">{solutions.map((v,i)=><button type="button" key={v.label} onClick={()=>select(i)} aria-label={'Zobrazit '+v.label} aria-pressed={i===active}><span/></button>)}</div><button type="button" aria-label="Další řešení" onClick={()=>select(active+1)} disabled={active===LAST}><ChevronRight/></button></div>
 <a className="school-primary" href="#poptavka">Navrhnout řešení pro školu <ArrowRight size={18}/></a><br/>
 <a className="school-solution-skip" href="#podminky-instalace">Pokračovat k podmínkám instalace <ArrowDown size={16}/></a>
 </div></div>
 </div></section>;
}