import React, { useEffect, useState } from 'react';
import { isNativeWideFilm } from '@/components/home/r35/homeProductMedia';

// Only the active, visible card requests the next still or film. Keep the prior
// frame until the replacement decodes, so a failed media request never blanks it.
export default function HomeProductPanelMedia({ media, allowVideo, allowRotate }) {
  const [current,setCurrent]=useState(media);
  const [previous,setPrevious]=useState(null);
  const [step,setStep]=useState(0);
  const [failed,setFailed]=useState(false);
  const [videoFailed,setVideoFailed]=useState(false);
  const [playing,setPlaying]=useState(false);
  const photos=[media,...(media.alternates||[])].filter((p,i,list)=>p?.src&&list.findIndex(x=>x.src===p.src)===i);
  const hasVideo=Boolean(allowVideo&&media.video&&!videoFailed);
  const cycle=photos.length+(hasVideo?1:0);
  const play=hasVideo&&step===photos.length;
  useEffect(()=>{
    if(!play)setPlaying(false);
  },[play]);
  useEffect(()=>{
    if(!allowRotate||cycle<2)return undefined;
    let cancelled=false;
    const id=setTimeout(()=>{
      const next=(step+1)%cycle;
      if(next===photos.length){setStep(next);return;}
      const target=photos[next];
      const img=new Image();
      img.onload=()=>{if(cancelled)return;setPrevious(current?.src===target.src?null:current);setCurrent(target);setFailed(false);setStep(next);};
      img.onerror=()=>{if(!cancelled)setStep(next);};
      img.src=target.src;
    },5500);
    return()=>{cancelled=true;clearTimeout(id)};
  // Media is a pure resolver result; the key ensures a new orientation remounts.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[media.src,allowRotate,hasVideo,cycle,step]);
  const stopVideo=()=>{setVideoFailed(true);setPlaying(false);setStep(0);};
  const imageError=()=>{
    if(media.fallback?.src&&current?.src!==media.fallback.src){setPrevious(null);setCurrent(media.fallback)}
    else if(previous?.src){setCurrent(previous);setPrevious(null)}
    else setFailed(true);
  };
  const proposal = !failed && (playing&&play? /návrh|vizualizace|ilustrace/i.test(media.videoOrigin||'') : current?.kind === 'proposal' || current?.kind === 'design');
  if(failed||!current?.src)return null;
  return <>
    <div className={'h35-editorial-stage'+(current.kind==='studio'?' is-catalog':'')}>
      {previous?.src&&previous.src!==current.src&&<img src={previous.src} alt="" aria-hidden="true" className="h35-editorial-previous"/>}
      <img key={current.src} src={current.src} width={current.width} height={current.height} alt="" loading="lazy" decoding="async"
        className={'h35-panel-image'+(current.kind==='studio'?' is-catalog-image':'')+(previous?' is-crossfade':'')}
        onError={imageError} onAnimationEnd={()=>setPrevious(null)}/>
      {play&&<video src={media.video} poster={media.videoPoster} autoPlay muted loop playsInline preload="none"
        className={'h35-panel-video'+(playing?' is-ready':'')} aria-hidden="true"
        onPlaying={()=>setPlaying(true)} onError={stopVideo}
        onLoadedMetadata={event=>{const clip=event.currentTarget;if(!isNativeWideFilm(clip.videoWidth,clip.videoHeight)){clip.pause();stopVideo();}}}/>}
    </div>
    {proposal&&<span className="h35-editorial-origin">Návrhová vizualizace</span>}
  </>;
}
