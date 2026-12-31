import usePresentationStill from '@/components/motion/usePresentationStill';
import React,{useEffect,useRef,useState} from 'react';
import {motion,useScroll,useTransform,useMotionValueEvent} from 'framer-motion';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,Pause,Play} from 'lucide-react';
import {HOME_HERO_SEQUENCE,getHeroChapter,chapterJumpProgress,proposalMedia} from './homeHeroChapters';
import HomeHeroProposalScene from './HomeHeroProposalScene';

// HEKR R04: one native sticky stage, one active asset, reversible scrub.
export default function HomeFilmHero(){
 const heroRef=useRef(null),stageRef=useRef(null);
 const [wide,setWide]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
 const [chapter,setChapter]=useState(0),[localPause,setLocalPause]=useState(false);
 const [near,setNear]=useState(true),[visible,setVisible]=useState(()=>typeof document==='undefined'||!document.hidden);
 const [warm,setWarm]=useState(false);
 const still=usePresentationStill({keepLayoutWhenHidden:true});
 const paused=still||localPause||!visible;
 const {scrollYProgress}=useScroll({target:heroRef,offset:['start start','end end']});
 const progress=useTransform(scrollYProgress,[0,1],[0,1]);
 useMotionValueEvent(scrollYProgress,'change',value=>{if(!paused){if(!warm&&value>.004)setWarm(true);setChapter(getHeroChapter(value).index);}});
 useEffect(()=>{if(!paused)setChapter(getHeroChapter(scrollYProgress.get()).index);},[paused,scrollYProgress]);
 useEffect(()=>{
  const q=window.matchMedia('(min-width:1024px)'),sync=()=>setWide(q.matches),visibility=()=>setVisible(!document.hidden);
  sync();visibility();q.addEventListener('change',sync);document.addEventListener('visibilitychange',visibility);
  return()=>{q.removeEventListener('change',sync);document.removeEventListener('visibilitychange',visibility);};
 },[]);
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||!stageRef.current)return;
  // Release the decoder away from the sticky stage; poster stays in the layout.
  const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{rootMargin:'240px 0px'});
  io.observe(stageRef.current);return()=>io.disconnect();
 },[]);
 const activeChapter=still?0:chapter;
 const scene=HOME_HERO_SEQUENCE[activeChapter],opening=activeChapter===0;
 // Initial high-priority still can paint before loading the first motion decoder.
 useEffect(()=>{if(still||!near||!visible||warm)return;const t=setTimeout(()=>setWarm(true),700);return()=>clearTimeout(t);},[still,near,visible,warm]);
 const enabled=warm&&near&&visible&&!still;
 useEffect(()=>{
  if(!enabled||localPause||activeChapter>=HOME_HERO_SEQUENCE.length-1)return;
  // Warm only the next poster after initial paint, never another video decoder.
  let cancelled=false;
  const id=setTimeout(()=>{if(!cancelled){const img=new Image();img.fetchPriority='low';img.src=proposalMedia(HOME_HERO_SEQUENCE[activeChapter+1],wide).poster;}},1400);
  return()=>{cancelled=true;clearTimeout(id);};
 },[activeChapter,enabled,wide,localPause]);
 const jump=index=>{
  const section=heroRef.current;if(!section)return;
  const top=section.getBoundingClientRect().top+window.scrollY;
  const distance=Math.max(0,section.offsetHeight-window.innerHeight);
  setChapter(index);window.scrollTo({top:top+distance*chapterJumpProgress(index),behavior:'instant'});
 };
 return <section ref={heroRef} className={'h35-hero-scroll h35-r02-hero h35-r04-hero'+(still?' is-still':'')} aria-labelledby="home-hero-title" data-no-scroll-motion>
  <div ref={stageRef} className="h35-hero h35-architect-stage" data-home-hero-chapter={scene.id}>
   <HomeHeroProposalScene key={scene.id+wide+enabled} chapter={scene} index={activeChapter} wide={wide} scrollProgress={scrollYProgress} paused={paused} enabled={enabled}/>
   <div className="h35-hero-shade" aria-hidden="true"/>
   <div className="h35-architect-mast" aria-hidden="true">
    <span>{String(activeChapter+1).padStart(2,'0')} / MLŽIDLA.CZ</span><span>Český design<br/>Vlastní výroba HolmTec</span>
   </div>
   <motion.div initial={still?false:{y:12,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:still?0:.45,ease:[.22,1,.36,1]}} className="h35-hero-copy">
    <div className={'h35-architect-copy-main'+(!opening?' h35-r02-chapter-copy':'')}>
     <p className="h35-kicker">{scene.label}</p>
     <h1 id="home-hero-title" className={!opening?'sr-only':''}>Osvěžení,<br/>které má tvar.</h1>
     {!opening&&<h2>{scene.title}</h2>}
     <p className="h35-hero-lead">{opening?'Nerezová mlžítka pro náměstí, parky, školy i zahrady. Jemná vodní mlha a tvar navržený pro vaše místo.':scene.description}</p>
    </div>
    <div className="h35-architect-side">
     <div className="h35-actions"><Link to="/poptavka" aria-label="Navrhnout řešení pro mé místo" className="ds-btn-primary-dark h35-cta">Navrhnout řešení <ArrowRight size={18} aria-hidden="true"/></Link></div>
     <a className="h35-architect-explore" href="#h35-produkty" aria-label="Přeskočit film a přejít na kolekce"><span>PŘESKOČIT NA<br/>KOLEKCE</span><ArrowDown size={20} aria-hidden="true"/></a>
    </div>
    <div id="mlz-cookie-hero-slot" data-no-scroll-motion/>
   </motion.div>
   {!still&&<nav className="h35-r04-chapter-nav" aria-label="Kapitoly filmové prezentace">{HOME_HERO_SEQUENCE.map((c,i)=><button type="button" key={c.id} aria-current={i===activeChapter?'step':undefined} aria-label={String(i+1).padStart(2,'0')+' '+c.nav} onClick={()=>jump(i)}><span>{String(i+1).padStart(2,'0')}</span><span className="h35-r04-nav-name">{c.nav}</span></button>)}</nav>}
   {!still&&<button type="button" className="h35-architect-pause" aria-pressed={localPause} aria-label={localPause?'Obnovit pohyb hero':'Pozastavit pohyb hero'} onClick={()=>setLocalPause(p=>!p)}>{localPause?<Play size={16}/>:<Pause size={16}/>}</button>}
   {!still&&<motion.div className="h35-architect-progress" style={{scaleX:progress}} aria-hidden="true"/>}
  </div>
  {still&&<div className="h35-r02-static-chapters">{HOME_HERO_SEQUENCE.slice(1).map(c=><figure key={c.id}><img src={proposalMedia(c,wide).poster} alt={c.label} loading="lazy" decoding="async"/><figcaption>{c.label}</figcaption></figure>)}</div>}
 </section>;
}
