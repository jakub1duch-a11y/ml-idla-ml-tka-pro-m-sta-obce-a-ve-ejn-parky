import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_FILM } from '@/components/home/r35/homeFilmData';

// Celoplošný film R35. Načítá se jen jedna verze podle šířky okna.
export default function HomeFilmHero() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const [warm,setWarm]=useState(.22);
  const [ready,setReady]=useState(false);
  const [bad,setBad]=useState(false);
  const [film,setFilm] = useState(() => (window.matchMedia('(min-width: 1024px)').matches ? HOME_FILM.wide : HOME_FILM.tall));
  useEffect(()=>{const q=window.matchMedia('(min-width:1024px)');const sync=()=>{setReady(false);setBad(false);setFilm(q.matches?HOME_FILM.wide:HOME_FILM.tall)};q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[]);
  const paused = usePresentationStill();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (paused || !('IntersectionObserver' in window)) { video.pause(); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.45 });
    io.observe(video);
    return () => { io.disconnect(); video.pause(); };
  }, [paused,film]);

  useEffect(() => {
    const hero=heroRef.current;
    if (!hero || paused || !('IntersectionObserver' in window)) { setWarm(.22); return undefined; }
    const io=new IntersectionObserver(([entry])=>setWarm(.22*Math.min(1,entry.intersectionRatio/.85)),{threshold:[0,.15,.3,.45,.6,.75,.9,1]});
    io.observe(hero);
    return ()=>io.disconnect();
  },[paused]);

  return (
    <section ref={heroRef} className="h35-hero" aria-labelledby="home-hero-title" data-no-scroll-motion>
      <img className="h35-hero-poster" src={film.poster} alt="" fetchPriority="high" decoding="async" aria-hidden="true" />
      {!paused&&!bad&&<video key={film.video} ref={videoRef} className={"h35-hero-film"+(ready?" is-ready":"")} src={film.video} poster={film.poster} muted loop playsInline preload={paused?"none":"auto"} onLoadedMetadata={e=>{const v=e.currentTarget;if(film===HOME_FILM.wide&&(v.videoWidth<1920||v.videoHeight<1080||Math.abs(v.videoWidth/v.videoHeight-16/9)>.025)){v.pause();setBad(true);setReady(false);}}} onCanPlay={()=>setReady(true)} onError={()=>setReady(false)} aria-hidden="true" />}
      <div className="h35-hero-warmth" style={{opacity:warm}} aria-hidden="true" />
      <div className="h35-hero-shade" aria-hidden="true" />
      <motion.div initial={paused?false:{y:12}} animate={{y:0}} transition={{duration:paused?0:.45,ease:"easeOut"}} className="h35-hero-copy">
        <p className="h35-kicker">Český design · vlastní výroba HolmTec</p>
        <h1 id="home-hero-title">Osvěžení, které má tvar.</h1>
        <p className="h35-hero-lead">Nerezová mlžítka pro náměstí, parky, školy i zahrady. Jemná vodní mlha a tvar navržený pro vaše místo.</p>
        <div className="h35-actions">
          <Link to="/poptavka" className="ds-btn-primary-dark h35-cta">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link>
          <a href="#h35-produkty" className="h35-link">Prohlédnout produkty <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div id="mlz-cookie-hero-slot" data-no-scroll-motion />
      </motion.div>
    </section>
  );
}
