import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { validateProductForVisualization } from '@/lib/driveProductMasterRegistry';

/**
 * TEEPEE scroll story R01.
 * Model is a PREVIEW only until a human confirms it against the approved product MASTER.
 * Uses the existing model-viewer dependency and GSAP; no new model geometry is generated.
 */
const MODEL_URL = 'https://media.base44.com/files/public/6a3ee88c10959cd3588c4d68/88e8f9af335c142241cafe0dbe4b451f_BT260_910_TEEPEE_50_R01_k_overeni.glb';
const STEPS = [
  { kicker: '01 / DESIGN', heading: 'TEEPEE. Prostor pro osvěžení.', body: 'Samostojné mlžítko s charakteristickou trojnohou konstrukcí.', orbit: '30deg 72deg 4.8m', target: '0m 1.15m 0m' },
  { kicker: '02 / KONSTRUKCE', heading: 'Tvar ze všech stran.', body: 'Prohlédněte si prostorové uspořádání konstrukce a jednotlivých ramen.', orbit: '125deg 72deg 4.4m', target: '0m 1.15m 0m' },
  { kicker: '03 / DETAIL', heading: 'Konstrukční detaily.', body: 'Přibližte si ramena a jednotlivé prvky konstrukce. Osazení trysek je nutné ověřit podle výrobního MASTER.', orbit: '205deg 65deg 3.2m', target: '0m 1.75m 0m' },
  { kicker: '04 / UMÍSTĚNÍ', heading: 'Varianty umístění.', body: 'TEEPEE lze podle podmínek prostoru stabilizovat zatížením nebo kotvením. Konkrétní řešení se určuje projektem.', orbit: '305deg 76deg 3.5m', target: '0m .4m 0m' },
  { kicker: '05 / VYUŽITÍ', heading: 'Pro veřejný prostor i akce.', body: 'Konstrukci lze začlenit do dočasné osvěžovací zóny. Podmínky přívodu vody a provozu řešíme individuálně.', orbit: '395deg 72deg 4.8m', target: '0m 1.15m 0m' },
];
const lerp = (a,b,t) => a+(b-a)*t;
const parsePose = p => p.match(/-?\d+(?:\.\d+)?/g).map(Number);
const poseText = (a,b,t,units) => a.map((v,i)=>`${lerp(v,b[i],t).toFixed(3)}${units[i]}`).join(' ');

export default function Teepee3DScroll({ product }) {
  const sectionRef=useRef(null), viewerRef=useRef(null), frameRef=useRef(null);
  const [active,setActive]=useState(0),[manual,setManual]=useState(false),[loaded,setLoaded]=useState(false),[failed,setFailed]=useState(false);
  const [reduced,setReduced]=useState(false),[visible,setVisible]=useState(false);
  const master=validateProductForVisualization(product);
  useEffect(()=>{
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange=()=>setReduced(mq.matches);
    onChange(); mq.addEventListener?.('change',onChange);
    return ()=>mq.removeEventListener?.('change',onChange);
  },[]);
  useEffect(()=>{
    let cancelled=false;
    import('@google/model-viewer').catch(()=>{if(!cancelled)setFailed(true)});
    return ()=>{cancelled=true};
  },[]);
  useEffect(()=>{
    const node=sectionRef.current;
    if(!node || !('IntersectionObserver' in window)){setVisible(true);return}
    const obs=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'500px 0px'});
    obs.observe(node);return()=>obs.disconnect();
  },[]);
  useEffect(()=>{
    if(!visible || reduced || manual || failed)return;
    let context, trigger;
    (async()=>{
      try{
        const [{default:gsap},{ScrollTrigger}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger')]);
        if(!sectionRef.current)return;
        gsap.registerPlugin(ScrollTrigger);
        context=gsap.context(()=>{
          trigger=ScrollTrigger.create({
            trigger:sectionRef.current,start:'top top',end:'bottom bottom',scrub:true,
            onUpdate:self=>{
              if(!viewerRef.current)return;
              const p=Math.min(STEPS.length-1,Math.max(0,self.progress*(STEPS.length-1)));
              const i=Math.min(STEPS.length-2,Math.floor(p)),t=p-i;
              const orbitA=parsePose(STEPS[i].orbit),orbitB=parsePose(STEPS[i+1].orbit);
              const targetA=parsePose(STEPS[i].target),targetB=parsePose(STEPS[i+1].target);
              viewerRef.current.cameraOrbit=poseText(orbitA,orbitB,t,['deg','deg','m']);
              viewerRef.current.cameraTarget=poseText(targetA,targetB,t,['m','m','m']);
              setActive(Math.min(STEPS.length-1,Math.round(p)));
            }
          });
        },sectionRef);
        ScrollTrigger.refresh();
      }catch{setFailed(true)}
    })();
    return()=>{trigger?.kill();context?.revert()};
  },[visible,reduced,manual,failed]);
  useEffect(()=>{
    if(!viewerRef.current || !reduced)return;
    viewerRef.current.cameraOrbit=STEPS[active].orbit;
    viewerRef.current.cameraTarget=STEPS[active].target;
  },[active,reduced,loaded]);
  const placeholder=!master.ok;
  return <section ref={sectionRef} aria-labelledby="teepee-3d-heading" id="teepee-3d" className="relative bg-[#071B2A] text-white">
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 sm:px-8">
      <p className="text-xs font-semibold tracking-[.18em] text-cyan-200">INTERAKTIVNÍ PROHLÍDKA</p>
      <h2 id="teepee-3d-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Prozkoumejte TEEPEE ve 3D</h2>
      <p className="mt-4 max-w-2xl text-white/85">Při posouvání stránky se model otáčí a přibližuje. Můžete jej také prohlížet ručně.</p>
    </div>
    <div className="relative mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-10">
      <div className="sticky top-[var(--site-header-height,80px)] z-10 h-[52svh] min-h-[310px] overflow-hidden border-y border-white/10 bg-[radial-gradient(circle_at_50%_42%,#23475B,#071B2A_76%)] lg:h-[calc(100svh-var(--site-header-height,80px))] lg:min-h-[570px] lg:border-r">
        {!failed&&visible&&<model-viewer
          ref={viewerRef} src={MODEL_URL} alt="Pracovní 3D model TEEPEE – výrobní geometrie dosud neověřena"
          camera-controls={manual?'':undefined} interaction-prompt="none" shadow-intensity="1"
          exposure="1.15" camera-orbit={STEPS[0].orbit} camera-target={STEPS[0].target}
          min-camera-orbit="auto 20deg auto" max-camera-orbit="auto 110deg auto"
          style={{width:'100%',height:'100%',display:'block'}}
          onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)}
        />}
        {(!loaded||failed)&&<div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-white/80">
          {failed?'3D prohlížeč se nepodařilo načíst.':'Načítání 3D modelu TEEPEE…'}
        </div>}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
          <div className="rounded-xl border border-amber-300/30 bg-[#071B2A]/90 px-3 py-2 text-xs text-amber-100">
            {placeholder?'Koncept – geometrie neověřena':'Pracovní 3D podklad – čeká na geometrickou kontrolu'}
          </div>
          <button type="button" aria-pressed={manual} onClick={()=>setManual(x=>!x)}
            className="pointer-events-auto min-h-11 rounded-xl border border-white/35 bg-[#0C354D]/95 px-4 py-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
            {manual?'Zpět na scroll animaci':'Otáčet ručně'}
          </button>
        </div>
      </div>
      <div className="relative px-5 sm:px-8 lg:px-0">
        {STEPS.map((step,i)=><article key={step.kicker} className="flex min-h-[55svh] flex-col justify-center border-b border-white/15 py-14 lg:min-h-[85svh] lg:pr-10">
          <p className="text-xs font-semibold tracking-widest text-cyan-200">{step.kicker}</p>
          <h3 className="mt-4 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">{step.heading}</h3>
          <p className="mt-5 max-w-md text-base leading-7 text-white/85">{step.body}</p>
          {reduced &&<button type="button" onClick={()=>setActive(i)} className="mt-6 min-h-11 w-fit rounded-lg border border-cyan-300/50 px-4 py-2 text-sm">Zobrazit tento pohled</button>}
          {i===STEPS.length-1&&<Link className="mt-8 inline-flex min-h-12 w-fit items-center rounded-full bg-[#1AC0E6] px-6 font-semibold text-[#072235] hover:bg-[#70DDF2]" to="/poptavka?produkt=teepee">Nezávazně poptat TEEPEE →</Link>}
        </article>)}
      </div>
    </div>
    <p className="mx-auto max-w-7xl px-5 py-5 text-xs leading-5 text-white/70 sm:px-8">Pracovní 3D prezentace R01. Model dosud nebyl výrobně ověřen vůči schválenému MASTER. Zobrazené detaily proto neslouží jako technický výkres ani závazná specifikace.</p>
  </section>;
}
