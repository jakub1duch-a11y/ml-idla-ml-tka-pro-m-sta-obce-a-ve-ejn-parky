import React,{useEffect,useRef,useState} from 'react';
import {useMotionValueEvent} from 'framer-motion';
import {getHeroChapter,proposalMedia,scrubTarget} from './homeHeroChapters';
export default function HomeHeroProposalScene({chapter,wide,scrollProgress,paused}){
 const media=proposalMedia(chapter,wide);
 const ref=useRef(null),frame=useRef(null),last=useRef(scrollProgress.get());
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const [posterReady,setPosterReady]=useState(false),[posterFailed,setPosterFailed]=useState(false);
 const seek=()=>{
  const v=ref.current;
  if(paused||!v||!Number.isFinite(v.duration)||v.duration<=0||v.seeking)return;
  const p=getHeroChapter(last.current);
  const target=scrubTarget(p.relative,v.duration);
  if(Math.abs(v.currentTime-target)>.04)v.currentTime=target;
 };
 const schedule=()=>{if(frame.current!==null)return;frame.current=requestAnimationFrame(()=>{frame.current=null;seek();});};
 useMotionValueEvent(scrollProgress,'change',v=>{last.current=v;if(!paused)schedule();});
 useEffect(()=>{setReady(false);setFailed(false);return()=>{if(frame.current!==null)cancelAnimationFrame(frame.current);frame.current=null;};},[media.video]);
 useEffect(()=>{if(!paused){last.current=scrollProgress.get();schedule();}},[paused,media.video]);
 return <div className={'h35-architect-design h35-r02-chapter'+(chapter.contain?' is-contain':'')} data-hero-chapter={chapter.id}>
  <img src={media.poster} alt="" decoding="async" onLoad={()=>setPosterReady(true)} onError={()=>setPosterFailed(true)} aria-hidden="true"/>
  {!posterReady&&!ready&&<p className="h35-r02-chapter-status" role="status">{posterFailed&&failed?'Vizualizace se nepodařila načíst.':'Načítá se vizualizace…'}</p>}
  {!failed&&<video key={media.video} ref={ref} src={media.video} poster={media.poster} className={ready?'is-ready':''} muted playsInline preload="metadata" disablePictureInPicture aria-hidden="true" onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth!==media.width||v.videoHeight!==media.height){setFailed(true);return;}seek();}} onCanPlay={()=>{setReady(true);schedule();}} onSeeked={schedule} onError={()=>{setFailed(true);setReady(false);}}/>}
  <span>{chapter.label}</span>
 </div>;
}
