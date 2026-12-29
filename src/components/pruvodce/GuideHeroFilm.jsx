import React, {useEffect, useRef, useState} from 'react';
import {getProductDesignFilm} from '@/lib/verifiedProductMotion';
const film=getProductDesignFilm('mlzitko-bendy');

export default function GuideHeroFilm() {
  const [play,setPlay]=useState(false);
  const [failed,setFailed]=useState(false);
  const videoRef=useRef(null);
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setPlay(!preference.matches && !navigator.connection?.saveData);
    update();
    preference.addEventListener?.('change',update);
    return ()=>preference.removeEventListener?.('change',update);
  },[]);
  const showVideo=Boolean(film && play && !failed);
  useEffect(()=>{ if(showVideo) videoRef.current?.play().catch(()=>setFailed(true)); },[showVideo]);
  if(!film) return null;
  return <>
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <img src={film.poster} alt="" className="h-full w-full object-cover object-center opacity-50" decoding="async" />
      {showVideo && <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover object-center opacity-50" src={film.video} poster={film.poster} muted loop playsInline autoPlay preload="none" onError={()=>setFailed(true)} />}
      <div className="absolute inset-0 bg-gradient-to-r from-[#081c32]/95 via-[#081c32]/75 to-[#081c32]/35" />
    </div>
    <div className="absolute bottom-3 right-5 z-10 flex items-center gap-3 text-xs text-white/90 sm:right-8">
      <span>{film.label}</span>
      {showVideo && <button type="button" className="rounded border border-white/40 px-2 py-1" onClick={()=>setPlay(false)}>Pozastavit animaci</button>}
    </div>
  </>;
}
