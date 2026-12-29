import usePresentationStill from '@/components/motion/usePresentationStill';
import PresentationPreference from '@/components/motion/PresentationPreference';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_FILM } from '@/components/home/r35/homeFilmData';

// Celoplošný film R35. Načítá se jen jedna verze podle šířky okna.
export default function HomeFilmHero() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const [warm,setWarm]=useState(.22);
  const [ready,setReady]=useState(false);
  const [film] = useState(() => (window.matchMedia('(max-width: 767px) and (orientation: portrait)').matches ? HOME_FILM.tall : HOME_FILM.wide));
  const paused = usePresentationStill();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) { setReady(false); return undefined; }
    if (paused || !('IntersectionObserver' in window)) { video.pause(); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.45 });
    io.observe(video);
    return () => { io.disconnect(); video.pause(); };
  }, [paused]);

  useEffect(() => {
    const hero=heroRef.current;
    if (!hero || paused || !('IntersectionObserver' in window)) { setWarm(.22); return undefined; }
    const io=new IntersectionObserver(([entry])=>setWarm(.22*Math.min(1,entry.intersectionRatio/.85)),{threshold:[0,.15,.3,.45,.6,.75,.9,1]});
    io.observe(hero);
    return ()=>io.disconnect();
  },[paused]);

  return (
    <section ref={heroRef} className="h35-hero" aria-labelledby="home-hero-title" data-no-scroll-motion>
      {/* Native lowercase fetchpriority avoids the React 18 unknown-prop warning. */}
      <img className="h35-hero-poster" src={film.poster} alt="" {...{fetchpriority: "high"}} decoding="async" aria-hidden="true" />
      {!paused && <video ref={videoRef} className={"h35-hero-film"+(ready?" is-ready":"")} src={film.video} poster={film.poster} muted loop playsInline preload="metadata" onCanPlay={()=>setReady(true)} onError={()=>setReady(false)} aria-hidden="true" />}
      <div className="h35-hero-warmth" style={{opacity:warm}} aria-hidden="true" />
      <div className="h35-hero-shade" aria-hidden="true" />
      <div className="h35-hero-copy">
        <p className="h35-kicker">Český design · vlastní výroba HolmTec</p>
        <h1 id="home-hero-title">Osvěžení, které má tvar.</h1>
        <p className="h35-hero-lead">Designová nerezová mlžítka pro náměstí, parky, školy i zahrady. Jemná vodní mlha, tvar podle vašeho místa.</p>
        <div className="h35-actions">
          <Link to="/poptavka" className="ds-btn-primary-dark h35-cta">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link>
          <a href="#h35-produkty" className="h35-link">Prohlédnout produkty <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div id="mlz-cookie-hero-slot" data-no-scroll-motion />
        <div className="hekr-hero-meta"><span className="hekr-hero-caption">Návrhová vizualizace · OSTREV</span><PresentationPreference className="hekr-motion-preference" /></div>
      </div>
    </section>
  );
}
