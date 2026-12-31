import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { HOME_HERO_OPENING,HOME_HERO_SECONDARY_CHAPTERS,getHeroChapter,proposalMedia } from './homeHeroChapters';
import HomeHeroProposalScene from './HomeHeroProposalScene';

// Existing MLŽIDLA assets, with an explicitly marked proposal opening.
// Scroll leads through documentary footage and GATE; no scroll interception.
export default function HomeFilmHero() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const [ready,setReady]=useState(false);
  const [bad,setBad]=useState(false);
  const [localPause,setLocalPause]=useState(false);
  const [chapter,setChapter]=useState(0);
  const [wide,setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);
  const film=proposalMedia(HOME_HERO_OPENING,wide);
  const still = usePresentationStill();
  const paused = still || localPause;
  const { scrollYProgress }=useScroll({target:heroRef,offset:['start start','end end']});
  useMotionValueEvent(scrollYProgress,"change",value=>{if(!paused)setChapter(getHeroChapter(value).index);});
  useEffect(()=>{if(!paused)setChapter(getHeroChapter(scrollYProgress.get()).index);},[paused,scrollYProgress]);
  const activeChapter=still?0:chapter;
  const secondary=HOME_HERO_SECONDARY_CHAPTERS[activeChapter-1];
  const progress=useTransform(scrollYProgress,[0,1],[0,1]);
  useEffect(()=>{
    const q=window.matchMedia('(min-width:1024px)');
    const sync=()=>{setReady(false);setBad(false);setWide(q.matches)};
    q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync);
  },[]);
  useEffect(()=>{
    const video=videoRef.current;
    if(!video)return undefined;
    if(paused||activeChapter!==0){video.pause();return undefined;}
    if(!('IntersectionObserver' in window)){video.play().catch(()=>{});return undefined;}
    const io=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting)video.play().catch(()=>{});else video.pause();
    },{threshold:.35});
    io.observe(video);
    return()=>{io.disconnect();video.pause()};
  },[paused,film,activeChapter]);

  return (
    <section ref={heroRef} className={'h35-hero-scroll h35-r02-hero'+(still?' is-still':'')} aria-labelledby="home-hero-title" data-no-scroll-motion>
      <div className="h35-hero h35-architect-stage" data-home-hero-chapter={secondary?.id||HOME_HERO_OPENING.id}>
        <img className="h35-hero-poster" src={film.poster} alt="" fetchPriority="high" decoding="async" aria-hidden="true"/>
        {!still&&!bad&&<video key={film.video} ref={videoRef} className={'h35-hero-film'+(ready?' is-ready':'')} src={film.video} poster={film.poster} muted loop playsInline preload="metadata" onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth!==film.width||v.videoHeight!==film.height){v.pause();setBad(true);setReady(false);}}} onCanPlay={()=>setReady(true)} onError={()=>setReady(false)} aria-hidden="true"/>}
        {!still&&secondary&&<HomeHeroProposalScene key={secondary.id+wide} chapter={secondary} wide={wide} scrollProgress={scrollYProgress} paused={paused}/>}
        <div className="h35-hero-shade" aria-hidden="true"/>
        <div className="h35-architect-mast" aria-hidden="true">
          <span>{String(activeChapter+1).padStart(2,"0")} / MLŽIDLA.CZ</span><span>Český design<br/>Vlastní výroba HolmTec</span>
        </div>
        <motion.div initial={still?false:{y:12,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:still?0:.65,ease:[.22,1,.36,1]}} className="h35-hero-copy">
          <div className={"h35-architect-copy-main"+(secondary?" h35-r02-chapter-copy":"")}>
            <p className="h35-kicker">{secondary?secondary.label:HOME_HERO_OPENING.label}</p>
            <h1 id="home-hero-title" className={secondary?"sr-only":""}>Osvěžení,<br/>které má tvar.</h1>
            {secondary&&<h2>{secondary.title}</h2>}
            <p className="h35-hero-lead">{secondary?secondary.description:"Nerezová mlžítka pro náměstí, parky, školy i zahrady. Jemná vodní mlha a tvar navržený pro vaše místo."}</p>
          </div>
          <div className="h35-architect-side">
            <div className="h35-actions">
              <Link to="/poptavka" aria-label="Navrhnout řešení pro mé místo" className="ds-btn-primary-dark h35-cta">Navrhnout řešení <ArrowRight size={18} aria-hidden="true"/></Link>
            </div>
            <span className="h35-architect-explore" aria-hidden="true"><span>POSUŇTE<br/>A OBJEVUJTE</span><ArrowDown size={20}/></span>
          </div>
          <div id="mlz-cookie-hero-slot" data-no-scroll-motion/>
        </motion.div>
        {!still&&<button type="button" className="h35-architect-pause" aria-pressed={localPause} aria-label={localPause?'Obnovit pohyb hero':'Pozastavit pohyb hero'} onClick={()=>setLocalPause(p=>!p)}>{localPause?<Play size={16}/>:<Pause size={16}/>}</button>}
        {!still&&<motion.div className="h35-architect-progress" style={{scaleX:progress}} aria-hidden="true"/>}
      </div>
      {still&&<div className="h35-r02-static-chapters">{HOME_HERO_SECONDARY_CHAPTERS.map(c=><figure key={c.id}><img src={proposalMedia(c,wide).poster} alt={c.label} loading="lazy" decoding="async"/><figcaption>{c.label}</figcaption></figure>)}</div>}
    </section>
  );
}
