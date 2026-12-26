import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowDown,ChevronLeft,ChevronRight} from 'lucide-react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/dist/ScrollTrigger';
import './SchoolSolutions.css';

// Existing catalog illustrations only. Unapproved customer proposals are deliberately excluded.
const solutions=[
 {title:'Samostatné mlžítko',label:'STÉBLO',image:'/media/variants/486dbd1bb_mlzitko-steblo-katalog2-562aab055f-960.webp',alt:'Katalogová ukázka nerezového mlžítka STÉBLO',text:'Jedno mlžítko umístěné podle prostoru. Vhodný model, výšku, dosah a napojení posoudíme společně.'},
 {title:'Průchozí sestava',label:'STÉBLO GATE®',image:'/media/gates/steblo-gate-1.webp',alt:'Katalogová studie dvojice mlžných prvků STÉBLO GATE',text:'Dva prvky mohou vymezit průchozí prostor. Rozestupy, dohled i způsob kotvení musí odpovídat konkrétnímu místu.'},
 {title:'Řada nerezových prvků',label:'LINEA',image:'/media/variants/6af16b6a9_linea-rezidencni-mlzeni-6236bda973-960.webp',alt:'Ilustrační katalogový návrh řady nerezových sloupků',text:'Návrh řady přizpůsobíme členění zahrady, zdroji vody a požadavkům provozu. Profil a povrchovou úpravu potvrdíme podle zvolené varianty.'}
];
export default function SchoolSolutions(){
 const root=useRef(null),track=useRef(null),panel=useRef(null),triggerRef=useRef(null),[active,setActive]=useState(0),[enhanced,setEnhanced]=useState(false);
 const indexRef=useRef(0);
 useEffect(()=>{
  if(!root.current||navigator.connection?.saveData)return;
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(min-width:1024px) and (min-height:680px) and (prefers-reduced-motion:no-preference)',()=>{
    root.current.classList.add('school-solutions-enhanced');setEnhanced(true);
    const tween=gsap.to(track.current,{xPercent:-200/3,ease:'none',scrollTrigger:{
      trigger:panel.current,start:'top 100px',end:()=>'+='+Math.round(window.innerHeight*1.65),pin:true,scrub:.65,invalidateOnRefresh:true,anticipatePin:1,
      onUpdate:self=>{const n=Math.min(2,Math.round(self.progress*2));if(indexRef.current!==n){indexRef.current=n;setActive(n);} }
    }});
    triggerRef.current=tween.scrollTrigger;
    return()=>{triggerRef.current=null;tween.scrollTrigger?.kill();tween.kill();root.current?.classList.remove('school-solutions-enhanced');gsap.set(track.current,{clearProps:'transform'});setEnhanced(false);};
  });
  return()=>mm.revert();
 },[]);
 const select=i=>{const n=Math.max(0,Math.min(2,i));const t=triggerRef.current;if(t){window.scrollTo({top:t.start+(t.end-t.start)*n/2,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}else{indexRef.current=n;setActive(n);}};
 const s=solutions[active];
 return <section ref={root} id="navrhova-reseni" className="school-solutions" aria-labelledby="school-solutions-title">
 <div ref={panel} className="school-solutions-panel">
 <header><p className="school-kicker">Pro vaši školní zahradu</p><h2 id="school-solutions-title">Návrhová řešení.</h2><p>Jeden prvek nebo ucelená sestava. Vybereme vhodné řešení podle prostoru.</p></header>
 <div className="school-solutions-layout"><div className="school-solutions-visuals" aria-label="Katalogové ukázky návrhových řešení"><div ref={track} className="school-solutions-track">{solutions.map((v,i)=><figure key={v.label} className={'school-solution-frame '+(i===active?'active':'')} aria-hidden={i!==active&&!enhanced}><img src={v.image} alt={v.alt} loading="lazy" decoding="async"/><figcaption>Katalogová ukázka · nikoliv realizace ve škole</figcaption></figure>)}</div></div>
 <div className="school-solution-detail"><p className="school-kicker">0{active+1} / 03 · {s.label}</p><div key={s.label} className="school-solution-copy"><h3>{s.title}.</h3><p>{s.text}</p></div><div className="school-solution-nav" role="group" aria-label="Vybrat návrhové řešení"><button type="button" aria-label="Předchozí řešení" onClick={()=>select(active-1)} disabled={active===0}><ChevronLeft/></button><div className="school-solution-progress">{solutions.map((v,i)=><button type="button" key={v.label} onClick={()=>select(i)} aria-label={'Zobrazit '+v.label} aria-pressed={i===active}><span/></button>)}</div><button type="button" aria-label="Další řešení" onClick={()=>select(active+1)} disabled={active===2}><ChevronRight/></button></div>
 <a className="school-primary" href="#poptavka">Navrhnout řešení pro školu <ArrowRight size={18}/></a>
 <a className="school-solution-skip" href="#podminky-instalace">Pokračovat k podmínkám instalace <ArrowDown size={16}/></a>
 </div></div>
 </div></section>;
}
