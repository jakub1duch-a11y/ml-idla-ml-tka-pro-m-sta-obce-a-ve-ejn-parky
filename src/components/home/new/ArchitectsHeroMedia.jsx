import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

function canAutoplay() {
  return typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)').matches && !navigator.connection?.saveData;
}
export default function ArchitectsHeroMedia({scene, paused, setPaused, requested, setRequested, stage}) {
  const ref = useRef(null);
  const [auto, setAuto] = useState(canAutoplay), [visible, setVisible] = useState(false), [tab, setTab] = useState(true);
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false);
  const load = (auto || requested) && !failed, playing = load && !paused;
  useEffect(() => {
    const mq=window.matchMedia('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
    const sync=()=>setAuto(canAutoplay()); mq.addEventListener('change',sync); navigator.connection?.addEventListener?.('change',sync);
    const node=stage.current;
    const observer=typeof IntersectionObserver!=='undefined'&&node ? new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting&&entry.intersectionRatio>=.18),{threshold:.18}) : null;
    if(observer) observer.observe(node); else setVisible(true);
    const onVisibility=()=>setTab(!document.hidden); document.addEventListener('visibilitychange',onVisibility); onVisibility();
    return()=>{observer?.disconnect(); mq.removeEventListener('change',sync); navigator.connection?.removeEventListener?.('change',sync); document.removeEventListener('visibilitychange',onVisibility);};
  },[stage]);
  useEffect(()=>{
    const video=ref.current; if(!video||!load) return;
    let live=true;
    if(playing&&visible&&tab) video.play().catch(err=>{if(live&&err?.name!=='AbortError')setPaused(true);}); else video.pause();
    return()=>{live=false;video.pause();};
  },[load,playing,visible,tab,setPaused]);
  const toggle=()=>{
    if(failed){setFailed(false);setReady(false);setRequested(true);setPaused(false);return;}
    if(playing){ref.current?.pause();setPaused(true);}else{setRequested(true);setPaused(false);}
  };
  return <>
    <div className="arch-r05-media">
      <img className="arch-r05-poster" src={scene.poster} alt={scene.title+' – ilustrační vizualizace'} width="1280" height="720" fetchPriority="high" decoding="async"/>
      {load&&<video ref={ref} src={scene.video} poster={scene.poster} playsInline muted loop preload="metadata" aria-hidden="true" className={ready?'is-ready':''} onLoadedData={()=>setReady(true)} onError={()=>{setFailed(true);setReady(false);setPaused(true);}}/>}
    </div>
    <button type="button" className="arch-r05-play" onClick={toggle} aria-label={playing?'Pozastavit video':failed?'Zkusit video znovu':'Přehrát video'} title={playing?'Pozastavit video':'Přehrát video'}>{playing?<Pause size={18}/>:<Play size={18}/>}<span>{playing?'Pauza':failed?'Zkusit znovu':'Přehrát'}</span></button>
  </>;
}
