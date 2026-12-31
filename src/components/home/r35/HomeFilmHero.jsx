import usePresentationStill from '@/components/motion/usePresentationStill';
import React,{useCallback,useEffect,useRef,useState} from 'react';
import {motion,useScroll,useTransform,useMotionValueEvent} from 'framer-motion';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,Pause,Play} from 'lucide-react';
import {HOME_HERO_SEQUENCE,getHeroChapter,chapterJumpProgress,proposalMedia} from './homeHeroChapters';
import HomeHeroPosterDeck from './HomeHeroPosterDeck';
import {validSequence} from './homeHeroFrameCache';
import HomeHeroProposalScene from './HomeHeroProposalScene';

const QA_MANIFEST='/media/hekr-r05-qa/manifest.json';
const EMPTY_PLAYBACK={id:null,requested:false,playing:false,unavailable:false};
// R05: one pinned editorial stage; approved desktop sequences only.
// Mobile/fallback uses stable posters and never loads video without explicit play.
export default function HomeFilmHero(){
 const heroRef=useRef(null),stageRef=useRef(null);
 const [wide,setWide]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
 const [chapter,setChapter]=useState(0),[targetChapter,setTargetChapter]=useState(0),[localPause,setLocalPause]=useState(false);
 const [posterLoad,setPosterLoad]=useState([0]),[posterReady,setPosterReady]=useState([]),[posterFailed,setPosterFailed]=useState([]);
 const [near,setNear]=useState(true),[visible,setVisible]=useState(()=>typeof document==='undefined'||!document.hidden);
 const [qaSequences,setQaSequences]=useState({}),[frameFailed,setFrameFailed]=useState([]),[playback,setPlayback]=useState(EMPTY_PLAYBACK);
 const still=usePresentationStill({keepLayoutWhenHidden:true});
 const activeChapter=still?0:chapter,scene=HOME_HERO_SEQUENCE[activeChapter],opening=activeChapter===0;
 const source=scene.sequence?.status==='approved'?scene.sequence:qaSequences[scene.id];
 const sequence=wide&&near&&visible&&!still&&!frameFailed.includes(scene.id)&&validSequence(source)?source:null;
 const paused=still||!visible||Boolean(localPause&&sequence);
 const videoState=playback.id===scene.id?playback:EMPTY_PLAYBACK;
 const videoRequested=!sequence&&!still&&near&&visible&&videoState.requested&&!videoState.unavailable;
 const {scrollYProgress}=useScroll({target:heroRef,offset:['start start','end end']});
 const progress=useTransform(scrollYProgress,[0,1],[0,1]);
 const requestChapter=useCallback(next=>{setTargetChapter(old=>old===next?old:next);setPosterLoad(old=>old.includes(next)?old:[...old,next]);},[]);
 const markReady=useCallback(key=>{setPosterReady(old=>old.includes(key)?old:[...old,key]);setPosterFailed(old=>old.includes(key)?old.filter(x=>x!==key):old);},[]);
 const markFailed=useCallback(key=>setPosterFailed(old=>old.includes(key)?old:[...old,key]),[]);
 const targetKey=String(wide)+HOME_HERO_SEQUENCE[targetChapter].id;
 const targetUnavailable=targetChapter!==chapter&&posterFailed.includes(targetKey);
 useMotionValueEvent(scrollYProgress,'change',value=>{if(!paused)requestChapter(getHeroChapter(value).index);});
 useEffect(()=>{if(!paused)requestChapter(getHeroChapter(scrollYProgress.get()).index);},[paused,scrollYProgress,requestChapter]);
 useEffect(()=>{if(!paused&&targetChapter!==chapter&&posterReady.includes(targetKey))setChapter(targetChapter);},[paused,targetChapter,chapter,posterReady,targetKey]);
 useEffect(()=>{
  const q=window.matchMedia('(min-width:1024px)'),sync=()=>setWide(q.matches),visibility=()=>setVisible(!document.hidden);
  sync();visibility();q.addEventListener('change',sync);document.addEventListener('visibilitychange',visibility);
  return()=>{q.removeEventListener('change',sync);document.removeEventListener('visibilitychange',visibility);};
 },[]);
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||!stageRef.current)return;
  const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{rootMargin:'0px'});
  io.observe(stageRef.current);return()=>io.disconnect();
 },[]);
 useEffect(()=>{
  if(!wide||still||new URLSearchParams(window.location.search).get('hekr-r05-motion-qa')!=='1')return;
  const controller=new AbortController();
  fetch(QA_MANIFEST,{signal:controller.signal}).then(response=>{if(!response.ok)throw Error('QA proof not mounted');return response.json();}).then(data=>{
   const accepted={};for(const c of HOME_HERO_SEQUENCE){const s=data.sequences?.[c.id];if(s?.status==='qa'&&s.basePath?.startsWith('/media/hekr-r05-qa/')&&validSequence(s))accepted[c.id]=s;}
   setQaSequences(accepted);
  }).catch(()=>{});
  return()=>controller.abort();
 },[wide,still]);
 useEffect(()=>{if(!near||!visible||still)setPlayback(EMPTY_PLAYBACK);},[near,visible,still]);
 useEffect(()=>{setPlayback(old=>old.id&&old.id!==scene.id?EMPTY_PLAYBACK:old);},[scene.id]);
 useEffect(()=>{
  if(!near||!visible||still)return;
  // Only after initial paint, warm the two remaining stills (no extra video).
  const id=setTimeout(()=>setPosterLoad(old=>old.length===HOME_HERO_SEQUENCE.length?old:HOME_HERO_SEQUENCE.map((_,i)=>i)),1400);
  return()=>clearTimeout(id);
 },[near,visible,still]);
 const onFrameFatal=useCallback(()=>{setFrameFailed(old=>old.includes(scene.id)?old:[...old,scene.id]);setLocalPause(false);},[scene.id]);
 const onVideoEnded=useCallback(()=>setPlayback(old=>old.id===scene.id?{...old,playing:false}:old),[scene.id]);
 const onVideoFailed=useCallback(()=>setPlayback({id:scene.id,requested:false,playing:false,unavailable:true}),[scene.id]);
 const toggle=()=>{
  if(sequence){setLocalPause(old=>!old);return;}
  if(videoState.unavailable)return;
  setPlayback(old=>old.id===scene.id&&old.requested?{...old,playing:!old.playing}:{id:scene.id,requested:true,playing:true,unavailable:false});
 };
 const jump=index=>{
  const section=heroRef.current;if(!section)return;
  const top=section.getBoundingClientRect().top+window.scrollY,distance=Math.max(0,section.offsetHeight-window.innerHeight);
  setLocalPause(false);setPlayback(EMPTY_PLAYBACK);requestChapter(index);window.scrollTo({top:top+distance*chapterJumpProgress(index),behavior:'instant'});
 };
 const controlLabel=sequence?(localPause?'Obnovit pohyb hero':'Pozastavit pohyb hero'):(videoState.playing?'Pozastavit film kapitoly':'Přehrát film kapitoly');
 return <section ref={heroRef} className={'h35-hero-scroll h35-r02-hero h35-r04-hero h35-r05-hero'+(still?' is-still':'')} aria-labelledby="home-hero-title" data-no-scroll-motion>
  <div ref={stageRef} className="h35-hero h35-architect-stage" data-home-hero-chapter={scene.id} data-home-hero-motion={sequence?'frames':videoRequested?'video':'poster'}>
   <HomeHeroPosterDeck wide={wide} active={activeChapter} target={still?0:targetChapter} load={still?[0]:posterLoad} onReady={markReady} onFailed={markFailed}/>
   <HomeHeroProposalScene key={scene.id+wide} chapter={scene} index={activeChapter} wide={wide} scrollProgress={scrollYProgress} paused={paused} sequence={sequence} videoRequested={videoRequested} playing={videoState.playing} onFrameFatal={onFrameFatal} onVideoEnded={onVideoEnded} onVideoFailed={onVideoFailed}/>
   <div className="h35-hero-shade" aria-hidden="true"/>
   <div className="h35-architect-mast" aria-hidden="true">
    <span>{String(activeChapter+1).padStart(2,'0')} / MLŽIDLA.CZ</span><span>Český design<br/>Vlastní výroba HolmTec</span>
   </div>
   {sequence?.status==='qa'&&<small className="h35-r05-qa-label">QA · {sequence.width}×{sequence.height} · test mechaniky, ne 2K</small>}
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
   {!still&&<button type="button" className="h35-architect-pause" aria-pressed={sequence?localPause:videoState.playing} aria-label={controlLabel} disabled={videoState.unavailable&&!sequence} onClick={toggle}>{(sequence?!localPause:videoState.playing)?<Pause size={16}/>:<Play size={16}/>}</button>}
   {(videoState.unavailable&&!sequence||targetUnavailable)&&<small className="h35-r05-unavailable" role="status">{targetUnavailable?'Kapitola dočasně nedostupná':'Film dočasně nedostupný'}</small>}
   {!still&&<motion.div className="h35-architect-progress" style={{scaleX:progress}} aria-hidden="true"/>}
  </div>
  {still&&<div className="h35-r02-static-chapters">{HOME_HERO_SEQUENCE.slice(1).map(c=><figure key={c.id}><img src={proposalMedia(c,wide).poster} alt={c.label} loading="lazy" decoding="async"/><figcaption>{c.label}</figcaption></figure>)}</div>}
 </section>;
}
