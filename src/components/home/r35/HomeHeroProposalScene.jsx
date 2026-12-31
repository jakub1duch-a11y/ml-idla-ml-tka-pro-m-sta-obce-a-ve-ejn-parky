import React,{useCallback,useEffect,useRef,useState} from 'react';
import {useMotionValueEvent} from 'framer-motion';
import {chapterProgress,proposalMedia,scrubTarget} from './homeHeroChapters';

// R04: a single decoded video, driven by native scroll; never auto-plays.
export default function HomeHeroProposalScene({chapter,index,wide,scrollProgress,paused,enabled}){
 const media=proposalMedia(chapter,wide);
 const ref=useRef(null),frame=useRef(null),timer=useRef(null),lastSeek=useRef(0),latest=useRef(scrollProgress.get());
 const seekInterval=wide?70:95; // display stays native; cap expensive random-access video seeks
 const suspended=useRef(paused);
 suspended.current=paused||!enabled;
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const seek=useCallback(()=>{
  const v=ref.current;
  if(suspended.current||document.hidden||!v||!Number.isFinite(v.duration)||v.duration<=0||v.seeking)return;
  const target=scrubTarget(chapterProgress(latest.current,index),v.duration);
  if(Math.abs(v.currentTime-target)>.045){lastSeek.current=performance.now();v.currentTime=target;return;}
  if(v.readyState>=2)setReady(true);
 },[index]);
 const schedule=useCallback(()=>{
  if(suspended.current||frame.current!==null||timer.current!==null)return;
  const tick=()=>{if(!suspended.current)frame.current=requestAnimationFrame(()=>{frame.current=null;seek();});};
  const wait=Math.max(0,seekInterval-(performance.now()-lastSeek.current));
  if(wait>4)timer.current=setTimeout(()=>{timer.current=null;tick();},wait);else tick();
 },[seek,seekInterval]);
 useMotionValueEvent(scrollProgress,'change',value=>{latest.current=value;schedule();});
 useEffect(()=>{if(!enabled){setReady(false);setFailed(false);lastSeek.current=0;}},[enabled]);
 useEffect(()=>{
  if(enabled&&!paused){latest.current=scrollProgress.get();schedule();}
  return()=>{if(frame.current!==null)cancelAnimationFrame(frame.current);if(timer.current!==null)clearTimeout(timer.current);frame.current=null;timer.current=null;};
 },[enabled,paused,scrollProgress,schedule]);
 return <div className={'h35-architect-design h35-r02-chapter h35-r04-media'+(chapter.contain?' is-contain':'')} data-hero-chapter={chapter.id} aria-hidden="true">
  <img src={media.poster} alt="" decoding="async" fetchPriority={index===0?'high':'auto'}/>
  {enabled&&!failed&&<video ref={ref} src={media.video} poster={media.poster} className={ready?'is-ready':''} muted playsInline preload="metadata" disablePictureInPicture aria-hidden="true"
   onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth!==media.width||v.videoHeight!==media.height){setFailed(true);return;}schedule();}}
   onCanPlay={schedule} onSeeked={schedule} onError={()=>setFailed(true)}/>}
 </div>;
}
