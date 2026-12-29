import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import usePresentationStill from '@/components/motion/usePresentationStill';

const POSTER='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/f72bb1c7b22392d49dab2dba486a9282_bendy-jicin-hd.webp';
const MOBILE='/media/optimized/e7593e68f_realizace-IMG_5072.webp';
const VIDEO='/media/reference-videos/bendy-jicin-content.mp4';
export default function MotionHeroR051(){
 const root=useRef(null),vid=useRef(null);
 const [wide,setWide]=useState(false),[visible,setVisible]=useState(false),[ready,setReady]=useState(false);
 const still=usePresentationStill();
 useEffect(()=>{const q=window.matchMedia('(min-width:1024px)');const sync=()=>{setWide(q.matches);setReady(false)};sync();q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[]);
 useEffect(()=>{if(!root.current||!('IntersectionObserver' in window))return;const io=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{threshold:.18});io.observe(root.current);return()=>io.disconnect()},[]);
 const play=wide&&visible&&!still;
 useEffect(()=>{if(play)vid.current?.play().catch(()=>{});else{vid.current?.pause();setReady(false)}},[play]);
 return <section ref={root} className="r051-hero" aria-labelledby="r051-title" data-no-scroll-motion>
   <picture className="r051-media"><source media="(min-width:1024px)" srcSet={POSTER}/><img src={MOBILE} alt="" width="1200" height="1600" fetchPriority="high" decoding="async" aria-hidden="true"/></picture>
   {play&&<video ref={vid} className={'r051-media r051-video'+(ready?' is-ready':'')} src={VIDEO} poster={POSTER} muted playsInline preload="none" onLoadedMetadata={e=>{if(e.currentTarget.duration>14)e.currentTarget.currentTime=12}} onSeeked={()=>setReady(true)} onCanPlay={()=>setReady(true)} onTimeUpdate={e=>{if(e.currentTarget.currentTime>15.8)e.currentTarget.currentTime=12}} onEnded={e=>{e.currentTarget.currentTime=12;e.currentTarget.play().catch(()=>{})}} onError={()=>setReady(false)} aria-hidden="true"/>}
   <div className="r051-hero-shade" aria-hidden="true"/>
   <div className="r051-hero-copy"><p className="r051-kicker">Český design / vlastní výroba HolmTec</p><h1 id="r051-title" data-r051-title>Léto má tvar.<br/><span>Mlha vrací život.</span></h1><p className="r051-lead">Nerezová mlžítka pro města, parky a zahrady. Jemná vodní mlha a tvar navržený pro vaše místo.</p><div className="r051-actions"><Link to="/poptavka" className="r051-cta">Navrhnout řešení <ArrowRight size={18}/></Link><a className="r051-secondary" href="#h35-produkty">Objevit naše tvary ↘</a></div><div id="mlz-cookie-hero-slot" data-no-scroll-motion/></div>
 </section>
}
