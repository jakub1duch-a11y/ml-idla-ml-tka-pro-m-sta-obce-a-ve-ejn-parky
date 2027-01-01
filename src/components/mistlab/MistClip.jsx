import React, { useEffect, useRef, useState } from 'react';
import usePresentationStill from '@/components/motion/usePresentationStill';

export default function MistClip({ video, still, alt, caption, tall = false }) {
  const ref = useRef(null);
  const reduce = usePresentationStill();
  const [failed,setFailed] = useState(false);
  useEffect(()=>{
    const node=ref.current;
    if(!node || !('IntersectionObserver' in window))return;
    const watcher=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)node.pause();},{threshold:.1});
    watcher.observe(node);
    return ()=>{watcher.disconnect();node.pause();};
  },[failed]);
  useEffect(()=>{if(reduce)ref.current?.pause();},[reduce]);
  return <figure className={'mist-clip' + (tall ? ' mist-clip-tall' : '')} data-mist-reveal>
    <div className="mist-clip-frame">
      {video && !failed ? <video ref={ref} controls playsInline muted preload="none" src={video} poster={still} aria-label={alt} onError={()=>setFailed(true)}/> : <img src={still} alt={alt} loading="lazy" decoding="async"/>}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>;
}