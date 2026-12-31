import React,{useEffect,useRef,useState} from 'react';
import {proposalMedia} from './homeHeroChapters';
import HomeHeroFrameCanvas from './HomeHeroFrameCanvas';

// R05: poster is always visible; desktop can draw approved frame manifests.
// Optional ordinary video is mounted only after the visitor explicitly asks to play.
export default function HomeHeroProposalScene({chapter,index,wide,scrollProgress,paused,sequence,videoRequested,playing,onFrameFatal,onVideoEnded,onVideoFailed}){
 const media=proposalMedia(chapter,wide),ref=useRef(null);
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const showVideo=videoRequested&&!failed&&!sequence;
 useEffect(()=>{
  if(!showVideo){setReady(false);return;}
  const v=ref.current;if(!v)return;
  if(playing)v.play().catch(()=>{setFailed(true);onVideoFailed();});else v.pause();
  return()=>v.pause();
 },[showVideo,playing,onVideoFailed]);
 return <div className={'h35-architect-design h35-r02-chapter h35-r04-media h35-r05-media'+(chapter.contain?' is-contain':'')} data-hero-chapter={chapter.id} aria-hidden="true">
  <img src={media.poster} alt="" decoding="async" fetchPriority={index===0?'high':'auto'}/>
  {sequence&&<HomeHeroFrameCanvas sequence={sequence} index={index} scrollProgress={scrollProgress} paused={paused} onFatal={onFrameFatal}/>}
  {showVideo&&<video ref={ref} src={media.video} poster={media.poster} className={ready?'is-ready':''} muted playsInline preload="metadata" disablePictureInPicture aria-hidden="true"
   onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth!==media.width||v.videoHeight!==media.height){v.pause();setFailed(true);onVideoFailed();}}}
   onCanPlay={()=>setReady(true)} onEnded={onVideoEnded} onError={()=>{setFailed(true);onVideoFailed();}}/>}
 </div>;
}
