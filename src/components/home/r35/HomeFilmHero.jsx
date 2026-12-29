import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { HOME_FILM, PLACE_CHAPTERS } from '@/components/home/r35/homeFilmData';

// Architects-inspired editorial arrival: existing MLŽIDLA film, not template assets.
// Scroll fades into an explicitly marked design scene. No scroll interception.
export default function HomeFilmHero() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const [ready,setReady]=useState(false);
  const [bad,setBad]=useState(false);
  const [localPause,setLocalPause]=useState(false);
  const [film,setFilm] = useState(() => (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? HOME_FILM.wide : HOME_FILM.tall));
  const still = usePresentationStill();
  const paused = still || localPause;
  const { scrollYProgress }=useScroll({target:heroRef,offset:['start start','end end']});
  const chapterFade=useTransform(scrollYProgress,[0,.2,.65,.95],[0,0,1,1]);
  const progress=useTransform(scrollYProgress,[0,1],[0,1]);
  useEffect(()=>{
    const q=window.matchMedia('(min-width:1024px)');
    const sync=()=>{setReady(false);setBad(false);setFilm(q.matches?HOME_FILM.wide:HOME_FILM.tall)};
    q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync);
  },[]);
  useEffect(()=>{
    const video=videoRef.current;
    if(!video)return undefined;
    if(paused){video.pause();return undefined;}
    if(!('IntersectionObserver' in window)){video.play().catch(()=>{});return undefined;}
    const io=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting)video.play().catch(()=>{});else video.pause();
    },{threshold:.35});
    io.observe(video);
    return()=>{io.disconnect();video.pause()};
  },[paused,film]);

  return (
    <section ref={heroRef} className={'h35-hero-scroll'+(still?' is-still':'')} aria-labelledby="home-hero-title" data-no-scroll-motion>
      <div className="h35-hero h35-architect-stage">
        <img className="h35-hero-poster" src={film.poster} alt="" fetchPriority="high" decoding="async" aria-hidden="true"/>
        {!still&&!bad&&<video key={film.video} ref={videoRef} className={'h35-hero-film'+(ready?' is-ready':'')} src={film.video} poster={film.poster} muted loop playsInline preload="metadata" onLoadedMetadata={e=>{const v=e.currentTarget;if(film===HOME_FILM.wide&&(v.videoWidth<1920||v.videoHeight<1080||Math.abs(v.videoWidth/v.videoHeight-16/9)>.025)){v.pause();setBad(true);setReady(false);}}} onCanPlay={()=>setReady(true)} onError={()=>setReady(false)} aria-hidden="true"/>}
        {!still&&<motion.div className="h35-architect-design" style={{opacity:chapterFade}} aria-hidden="true">
          <img src={PLACE_CHAPTERS[0].image} alt="" decoding="async" loading="lazy"/>
          <span>Návrhová vizualizace · městský prostor</span>
        </motion.div>}
        <div className="h35-hero-shade" aria-hidden="true"/>
        <div className="h35-architect-mast" aria-hidden="true">
          <span>01 / MLŽIDLA.CZ</span><span>Český design<br/>Vlastní výroba HolmTec</span>
        </div>
        <motion.div initial={still?false:{y:12,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:still?0:.65,ease:[.22,1,.36,1]}} className="h35-hero-copy">
          <div className="h35-architect-copy-main">
            <p className="h35-kicker">Vodní mlha · architektura prostoru</p>
            <h1 id="home-hero-title">Osvěžení,<br/>které má tvar.</h1>
            <p className="h35-hero-lead">Nerezová mlžítka pro náměstí, parky, školy i zahrady. Jemná vodní mlha a tvar navržený pro vaše místo.</p>
          </div>
          <div className="h35-architect-side">
            <div className="h35-actions">
              <Link to="/poptavka" className="ds-btn-primary-dark h35-cta">Navrhnout řešení <ArrowRight size={18} aria-hidden="true"/></Link>
              <a href="#h35-produkty" className="h35-link">Prohlédnout produkty <ArrowRight size={16} aria-hidden="true"/></a>
            </div>
            <a href="#h35-produkty" className="h35-architect-explore" aria-label="Přejít k produktům"><span>POSUŇTE<br/>A OBJEVUJTE</span><ArrowDown size={20} aria-hidden="true"/></a>
          </div>
          <div id="mlz-cookie-hero-slot" data-no-scroll-motion/>
        </motion.div>
        {!still&&!bad&&<button type="button" className="h35-architect-pause" aria-label={localPause?'Přehrát úvodní film':'Pozastavit úvodní film'} onClick={()=>setLocalPause(p=>!p)}>{localPause?<Play size={16}/>:<Pause size={16}/>}</button>}
        {!still&&<motion.div className="h35-architect-progress" style={{scaleX:progress}} aria-hidden="true"/>}
      </div>
    </section>
  );
}
