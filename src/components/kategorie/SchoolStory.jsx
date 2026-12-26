import React, {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,Play} from 'lucide-react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/dist/ScrollTrigger';
import {REFERENCE_MEDIA} from '@/lib/reference-media-r02';
import HeroBackgroundVideo from '@/components/ui/HeroBackgroundVideo';
import './SchoolStory.css';

const media=REFERENCE_MEDIA['6a480e05664f948152611f5f'];
const chapters=[
 {title:'Nejdřív prostor.',body:'Školní zahrada má vlastní rytmus. Při výběru umístění zohledňujeme pohyb dětí, dohled, povrchy a přívod vody.',image:media[1],label:'MŠ Šiškova · umístění MRAKU',link:'/reference/mlzitko-mrak-materska-skola-siskova',action:'Prohlédnout realizaci'},
 {title:'Potom jemná vodní mlha.',body:'Nízkotlaké mlžení rozptyluje vodu v prostoru. Na skutečném záběru ze školní zahrady je vidět mlžení u herních prvků; jeho rozptyl ovlivňuje okolní proudění.',image:media[2],label:'MŠ Šiškova · detail provozu',link:'/mlha-ve-vetru',action:'Jak se mlha rozptyluje'},
 {title:'A řešení podle vaší školy.',body:'Vybereme vhodné provedení, ověříme kotvení a napojení vody a dohodneme hygienický provozní režim. Mlžítko není herní prvek.',image:media[0],label:'MŠ Šiškova · celkový pohled',link:'#poptavka',action:'Popsat naši školní zahradu'}
];

export function SchoolHero(){
 const hero=useRef(null);
 // Jemný nástup textu a průběžný posun záběru při odchodu z úvodu; jen s povoleným pohybem.
 useEffect(()=>{
  if(!hero.current||navigator.connection?.saveData)return;
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const el=hero.current;
   const intro=gsap.from(el.querySelectorAll('.school-hero-copy > *'),{y:18,opacity:0,duration:.6,stagger:.08,ease:'power2.out',clearProps:'opacity,transform'});
   const drift=gsap.to(el.querySelector('.school-hero-scene'),{yPercent:-5,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}});
   return()=>{intro.kill();drift.scrollTrigger?.kill();drift.kill();gsap.set(el.querySelector('.school-hero-scene'),{clearProps:'transform'});};
  });
  return()=>mm.revert();
 },[]);
 return <section ref={hero} className="school-hero" aria-labelledby="school-hero-title">
 <div className="school-hero-copy">
 <p className="school-kicker">MLŽIDLA / Školy a školky</p>
 <h1 id="school-hero-title">Mlžítka pro školy a školky.</h1>
 <p className="school-lead">Nízkotlaké mlžení pro školní zahrady a venkovní pobyt. Návrh podle místa, skutečných výrobků a provozních podmínek.</p>
 <div className="school-actions"><a className="school-primary" href="#poptavka">Probrat záměr <ArrowRight size={18}/></a><a className="school-secondary" href="#skolni-pribeh">Podívat se na realizaci <ArrowDown size={18}/></a></div>
 </div>
 <figure className="school-hero-scene"><div className="school-hero-film"><img src={media[0].poster} className="school-film-poster" alt={media[0].title} fetchPriority="high"/><HeroBackgroundVideo src={media[0].src} poster={media[0].poster} className="absolute inset-0 w-full h-full object-cover"/></div>
 <figcaption>01 / MŠ Šiškova <span>Skutečná realizace · MRAK</span></figcaption></figure>
 </section>;
}
export default function SchoolStory(){
 const root=useRef(null);const [active,setActive]=useState(0);const [play,setPlay]=useState(null);
 useEffect(()=>{
  if(!root.current||typeof window==='undefined')return;
  const section=root.current,steps=Array.from(section.querySelectorAll('[data-school-step]'));
  if(navigator.connection?.saveData)return;
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(min-width: 1024px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)',()=>{
    section.classList.add('school-motion');
    let last=-1, tween;
    const select=(index)=>{if(index===last)return;setActive(index);setPlay(null);
     if(last!==-1){tween?.kill();tween=gsap.fromTo(steps[index].querySelector('.school-step-copy'),{opacity:.55,y:18},{opacity:1,y:0,duration:.46,ease:'power2.out',clearProps:'opacity,transform'});}
     last=index;
    };
    const sync=()=>{const center=window.innerHeight*.52;let nearest=0,best=Infinity;steps.forEach((s,i)=>{const r=s.getBoundingClientRect();const d=Math.abs((r.top+r.bottom)/2-center);if(d<best){best=d;nearest=i;}});select(nearest);};
    const trigger=ScrollTrigger.create({trigger:steps[0],endTrigger:steps[2],start:'top 80%',end:'bottom 20%',onUpdate:sync,onRefresh:sync});
    // Obraz drží na místě ScrollTrigger; CSS sticky v tomto rozvržení stránky nedrží.
    const stage=section.querySelector('.school-stage'),flow=section.querySelector('.school-flow');
    const top=()=>Math.round(Math.max(96,window.innerHeight*.13));
    const pin=ScrollTrigger.create({trigger:flow,start:()=>'top '+top()+'px',end:()=>'bottom '+(top()+stage.offsetHeight)+'px',pin:stage,pinSpacing:false,invalidateOnRefresh:true});
    const focus=e=>{const n=steps.findIndex(s=>s.contains(e.target));if(n>=0)select(n);};
    section.addEventListener('focusin',focus);sync();
    return()=>{pin.kill();trigger.kill();tween?.kill();section.removeEventListener('focusin',focus);section.classList.remove('school-motion');steps.forEach(s=>gsap.set(s.querySelector('.school-step-copy'),{clearProps:'opacity,transform'}));setPlay(null);};
  });
  return()=>mm.revert();
 },[]);
 return <section id="skolni-pribeh" ref={root} className="school-story" aria-labelledby="school-story-title">
 <header><p className="school-kicker">Skutečný projekt / 3 kapitoly</p><h2 id="school-story-title">Od místa k mlžení.</h2><p className="school-lead">MŠ Šiškova ukazuje, jak mlžítko MRAK zapadá do konkrétní školní zahrady.</p></header>
 <div className="school-flow">
 <div className="school-stage" aria-hidden="true">{chapters.map((c,i)=><figure key={c.title} className={i===active?'school-shot current':'school-shot'}><div className="school-shot-frame"><img src={c.image.poster} alt="" loading="lazy"/></div><figcaption>{c.label}</figcaption></figure>)}<div className="school-progress"><span>0{active+1} / 03</span><div>{chapters.map((c,i)=><i key={c.title} className={i===active?'on':''}/>)}</div></div></div>
 <div className="school-steps">{chapters.map((c,i)=><article data-school-step key={c.title} className={i===active?'school-step is-active':'school-step'}>
 <figure className="school-inline-media"><img src={c.image.poster} alt={c.image.title} loading="lazy"/><figcaption>{c.label}</figcaption></figure>
 <div className="school-step-copy"><p className="school-kicker">0{i+1} / 03</p><h3>{c.title}</h3><p>{c.body}</p>
 <div className="school-actions">{c.link.startsWith('#')?<a className="school-primary" href={c.link}>{c.action}<ArrowRight size={18}/></a>:<Link className="school-secondary" to={c.link}>{c.action}<ArrowRight size={18}/></Link>}
 {c.image.src&&<button type="button" className="school-secondary" aria-expanded={play===i} onClick={()=>setPlay(play===i?null:i)}><Play size={16}/>{play===i?'Zavřít video':'Přehrát záběr'}</button>}</div>
 {play===i&&c.image.src&&<video controls muted autoPlay playsInline preload="none" poster={c.image.poster} src={c.image.src} aria-label={c.image.title} className="school-clip"/>}
 </div></article>)}</div></div>
 </section>;
}