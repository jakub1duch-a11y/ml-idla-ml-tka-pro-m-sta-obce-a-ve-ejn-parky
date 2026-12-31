import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import usePresentationStill from '@/components/motion/usePresentationStill';

// Only called for checked native-FHD wide video. No autoplay, no scroll trapping.
// Desktop playback position is driven by document scrolling in both directions.
export default function FramerProductFilm({item}) {
 const root=useRef(null), video=useRef(null), pending=useRef(0);
 const still=usePresentationStill(), [near,setNear]=useState(false), [ok,setOk]=useState(false), [failed,setFailed]=useState(false);
 const {scrollYProgress}=useScroll({target:root,offset:['start 15%','end end']});
 const seek=(p)=>{
   const el=video.current;
   if(still||!near||!el||!el.duration||!Number.isFinite(el.duration)||el.videoWidth<1920||el.videoHeight<1080||Math.abs(el.videoWidth/el.videoHeight-16/9)>.025)return;
   cancelAnimationFrame(pending.current);
   pending.current=requestAnimationFrame(()=>{if(video.current===el)el.currentTime=Math.max(0,Math.min(el.duration-.04,p*el.duration));});
 };
 useMotionValueEvent(scrollYProgress,'change',seek);
 useEffect(()=>{
   setOk(false);setFailed(false);
   if(still||!root.current||!('IntersectionObserver' in window)){setNear(false);return;}
   const io=new IntersectionObserver(([e])=>setNear(e.isIntersecting),{rootMargin:'250px'});
   io.observe(root.current);return()=>{io.disconnect();cancelAnimationFrame(pending.current);};
 },[still,item.video]);
 const active=!still&&!failed;
 return <div ref={root} data-framer-product-film className={active?'relative min-h-[145svh]':'relative'}>
   <div className={active?'sticky top-[max(82px,12vh)]':'relative'}>
    <motion.div initial={false} className="relative aspect-video w-full overflow-hidden rounded-sm bg-secondary">
      <img src={item.poster} alt={item.title} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
      {active&&near&&<video ref={video} data-framer-scrub src={item.video} poster={item.poster} muted playsInline preload="auto" tabIndex={-1} aria-hidden="true"
       className={'absolute inset-0 h-full w-full object-contain '+(ok?'opacity-100':'opacity-0')}
       onLoadedMetadata={e=>{const el=e.currentTarget;if(el.videoWidth<1920||el.videoHeight<1080||Math.abs(el.videoWidth/el.videoHeight-16/9)>.025){setFailed(true);return;}el.pause();seek(scrollYProgress.get());}}
       onLoadedData={()=>{setOk(true);seek(scrollYProgress.get());}} onError={()=>setFailed(true)}/>}
    </motion.div>
    <p className="mt-3 text-sm text-secondary-foreground/80">{item.title}</p>
   </div>
 </div>;
}

