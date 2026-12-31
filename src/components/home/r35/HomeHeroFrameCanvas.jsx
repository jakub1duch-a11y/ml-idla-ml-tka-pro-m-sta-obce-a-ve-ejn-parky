import React,{useEffect,useRef} from 'react';
import {useMotionValueEvent} from 'framer-motion';
import {chapterProgress} from './homeHeroChapters';
import {FRAME_CACHE_LIMIT,FRAME_PENDING_LIMIT,frameIndex,frameWindow,sequenceFrameUrl,validSequence} from './homeHeroFrameCache';

// One 2D stage, decoded window only. No full-film preload or currentTime seeking.
export function createFrameController({canvas,sequence,index,initialProgress,paused,onFatal}){
 const context=canvas.getContext('2d',{alpha:false});
 if(!context||typeof createImageBitmap!=='function'||!validSequence(sequence)){onFatal();return null;}
 let destroyed=false,suspended=paused,wanted=frameIndex(chapterProgress(initialProgress,index),sequence.count),direction=1,drawn=-1,frame=null;
 let drawCount=0,bytes=0,peakCache=0,peakPending=0,desiredAt=performance.now();
 const cache=new Map(),pending=new Map(),failed=new Set();
 const report=()=>{
  Object.assign(canvas.dataset,{frameTarget:String(wanted),frameDrawn:String(drawn),frameCache:String(cache.size),framePending:String(pending.size),framePeakCache:String(peakCache),framePeakPending:String(peakPending),frameDrawCount:String(drawCount),frameFetchedBytes:String(bytes)});
 };
 const resize=()=>{
  const cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return false;
  const ratio=Math.min(window.devicePixelRatio||1,1.5,sequence.width/cw,sequence.height/ch);
  const w=Math.max(1,Math.round(cw*ratio)),h=Math.max(1,Math.round(ch*ratio));
  if(canvas.width===w&&canvas.height===h)return false;canvas.width=w;canvas.height=h;return true;
 };
 const draw=force=>{
  if(destroyed||suspended)return;
  const candidate=cache.get(wanted);
  if(!candidate)return;
  const resized=resize();if(!force&&!resized&&drawn===wanted)return;
  const w=canvas.width,h=canvas.height,scale=Math.max(w/candidate.width,h/candidate.height);
  context.drawImage(candidate,(w-candidate.width*scale)/2,(h-candidate.height*scale)/2,candidate.width*scale,candidate.height*scale);
  const changed=drawn!==wanted;drawn=wanted;canvas.dataset.frameReady='true';
  if(changed){
   drawCount++;const lag=performance.now()-desiredAt;canvas.dataset.frameLastLagMs=String(Math.round(lag));
   canvas.dispatchEvent(new CustomEvent('hekr:frame-drawn',{bubbles:true,detail:{index:drawn,lagMs:lag,at:performance.now()}}));
  }
  report();
 };
 const scheduleDraw=()=>{
  if(destroyed||suspended||frame!==null)return;
  frame=requestAnimationFrame(()=>{frame=null;draw(false);});
 };
 const prune=windowIndices=>{
  const allowed=new Set(windowIndices);
  for(const [i,bitmap] of cache)if(!allowed.has(i)){bitmap.close();cache.delete(i);}
  for(const [i,controller] of pending)if(!allowed.has(i)){controller.abort();}
 };
 const pump=()=>{
  if(destroyed||suspended)return;
  const desired=frameWindow(wanted,direction,sequence.count);prune(desired);
  for(const i of desired){
   if(pending.size>=FRAME_PENDING_LIMIT)break;
   if(cache.has(i)||pending.has(i)||failed.has(i))continue;
   const controller=new AbortController();pending.set(i,controller);peakPending=Math.max(peakPending,pending.size);report();
   (async()=>{
    let bitmap;
    try{
     const response=await fetch(sequenceFrameUrl(sequence,i),{cache:'force-cache',signal:controller.signal});
     if(!response.ok)throw Error('frame unavailable');
     const blob=await response.blob();bytes+=blob.size;
     bitmap=await createImageBitmap(blob);
     if(bitmap.width!==sequence.width||bitmap.height!==sequence.height)throw Error('unexpected frame dimensions');
     if(destroyed||controller.signal.aborted||!frameWindow(wanted,direction,sequence.count).includes(i)){bitmap.close();bitmap=null;return;}
     cache.set(i,bitmap);bitmap=null;peakCache=Math.max(peakCache,cache.size);scheduleDraw();
    }catch(error){
     bitmap?.close();
     if(!destroyed&&!controller.signal.aborted){failed.add(i);if(i===wanted){onFatal();return;}}
    }finally{
     if(pending.get(i)===controller)pending.delete(i);
     if(!destroyed){report();pump();}
    }
   })();
  }
 };
 const update=progress=>{
  if(destroyed||suspended)return;
  const next=frameIndex(chapterProgress(progress,index),sequence.count);
  if(next!==wanted){direction=next>wanted?1:-1;wanted=next;desiredAt=performance.now();}
  if(failed.has(wanted)){onFatal();return;}
  scheduleDraw();pump();report();
 };
 const onResize=()=>{if(resize()){canvas.dataset.frameReady='false';draw(true);}};
 let observer;
 if('ResizeObserver'in window){observer=new ResizeObserver(onResize);observer.observe(canvas);}
 else window.addEventListener('resize',onResize);
 update(initialProgress);
 return {
  update,
  pause(next,progress){suspended=next;if(!next)update(progress);},
  destroy(){destroyed=true;if(frame!==null)cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',onResize);for(const controller of pending.values())controller.abort();pending.clear();for(const bitmap of cache.values())bitmap.close();cache.clear();}
 };
}

export default function HomeHeroFrameCanvas({sequence,index,scrollProgress,paused,onFatal}){
 const ref=useRef(null),controller=useRef(null);
 useMotionValueEvent(scrollProgress,'change',p=>controller.current?.update(p));
 useEffect(()=>{
  if(!ref.current)return;
  controller.current=createFrameController({canvas:ref.current,sequence,index,initialProgress:scrollProgress.get(),paused,onFatal});
  return()=>{controller.current?.destroy();controller.current=null;};
 },[sequence,index,scrollProgress,onFatal]);
 useEffect(()=>controller.current?.pause(paused,scrollProgress.get()),[paused,scrollProgress]);
 return <canvas ref={ref} className="h35-r05-canvas" aria-hidden="true" data-frame-ready="false"/>;
}
