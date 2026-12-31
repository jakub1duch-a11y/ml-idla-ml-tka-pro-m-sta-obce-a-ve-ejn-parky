import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {motion} from 'framer-motion';
import usePresentationStill from '@/components/motion/usePresentationStill';
import { GARDEN_WIDE } from '@/lib/verifiedProductMotion';
const FILM='https://media.base44.com/videos/public/6b335159cdd4d7d321eaeb67/8743d022c095c15f983392d1d125e790_MLZ_HERO_LETO_ZAHRADA_JICIN_1920x1080_WEB_R03.webm';
const PORTRAIT='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp';
export default function HomeMotionChapter(){
 const root=useRef(null),vid=useRef(null),still=usePresentationStill(),[wide,setWide]=useState(false),[near,setNear]=useState(false),[ready,setReady]=useState(false),[fail,setFail]=useState(false);
 const active=wide&&!still&&!fail;
 useEffect(()=>{const q=window.matchMedia('(min-width:1024px)');const sync=()=>setWide(q.matches);sync();q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync);},[]);
 useEffect(()=>{if(!active||!root.current)return;const io=new IntersectionObserver(([e])=>setNear(e.isIntersecting),{rootMargin:'300px'});io.observe(root.current);return()=>io.disconnect();},[active]);
 useEffect(()=>{
  if(!active||!near||!ready||!vid.current||!root.current)return;
  const v=vid.current;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
  mm.add('(min-width:1024px) and (prefers-reduced-motion:no-preference)',()=>{
    const seek=p=>{if(Number.isFinite(v.duration))v.currentTime=Math.max(0,Math.min(v.duration-.04,p*v.duration));};
    v.pause();const trigger=ScrollTrigger.create({trigger:root.current,start:'top top',end:'bottom bottom',scrub:true,onUpdate:s=>seek(s.progress),onRefresh:s=>seek(s.progress)});seek(trigger.progress);
    return()=>trigger.kill();
  });return()=>mm.revert();
 },[active,near,ready]);
 return <section ref={root} id="architecture-motion" data-home-frame className={active?'relative min-h-[165svh] bg-secondary':'relative bg-secondary'}>
  <div className={active?'sticky top-0':'relative'}>
   <div className="relative overflow-hidden bg-secondary aspect-[4/5] lg:aspect-video">
    <picture><source media="(max-width:1023px)" srcSet={PORTRAIT}/><img src={GARDEN_WIDE.poster} alt="BENDY a LINEA v rodinné zahradě" className="absolute inset-0 w-full h-full object-contain" loading="lazy"/></picture>
    {active&&near&&<video ref={vid} data-home-gsap-video aria-hidden="true" muted playsInline preload="auto" src={FILM} poster={GARDEN_WIDE.poster} className={'absolute inset-0 h-full w-full object-contain '+(ready?'opacity-100':'opacity-0')}
      onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth<1920||v.videoHeight<1080||Math.abs(v.videoWidth/v.videoHeight-16/9)>.025)setFail(true);}} onLoadedData={()=>setReady(true)} onError={()=>setFail(true)}/>}
   </div>
   <motion.div initial={false} className="mx-auto max-w-7xl px-5 py-7 flex flex-wrap items-end justify-between gap-5 sm:px-8 lg:px-10">
    <div><p className="text-xs font-semibold uppercase tracking-widest text-accent">Architektura vody</p><h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">Místo, které spojuje.</h2><p className="mt-2 max-w-xl">Doložené záběry z města a zahrady. Mlha se stává součástí pobytového prostoru.</p></div>
    <Link to="/reference" className="ds-btn-primary-dark">Prohlédnout realizace</Link>
   </motion.div>
  </div>
 </section>;
}

