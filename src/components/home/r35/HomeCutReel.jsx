import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { REAL_CUTS, DESKTOP_REAL_CUTS } from '@/components/home/r35/homeFilmData';

const CUT_SECONDS = 3.4;

// Rychlý sestřih skutečných záběrů. Hraje jen ve viditelné části stránky, vždy jedno video.
export default function HomeCutReel() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [ready,setReady]=useState(false);
  const switched=useRef(false);
  const paused = usePresentationStill();
  const [inView, setInView] = useState(false);
  const playing = inView && !paused;
  const [desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width: 1024px)').matches);
  const cuts=desktop?DESKTOP_REAL_CUTS:REAL_CUTS;
  const active=index % cuts.length;
  const cut=cuts[active];
  useEffect(()=>{const q=window.matchMedia('(min-width: 1024px)');const sync=()=>{setDesktop(q.matches);setIndex(0);setReady(false);};q.addEventListener?.('change',sync);return()=>q.removeEventListener?.('change',sync);},[]);
  const advance=()=>{if(switched.current)return;switched.current=true;setReady(false);setIndex(i=>(i+1)%cuts.length);};
  useEffect(()=>{switched.current=false;},[index]);

  useEffect(() => {
    if(!root.current||!('IntersectionObserver' in window))return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    // Never switch while a clip is still loading. On slow/error display the sharp poster.
    setReady(false);
  }, [playing, index]);

  return (
    <section ref={root} className="h36-cut" aria-labelledby="h36-cut-title" data-no-scroll-motion>
      <div className="h36-cut-media" aria-hidden="true">
        {cuts.map((item, i) => <img key={item.poster} className={i === active ? 'is-on' : ''} src={item.poster} alt="" loading="lazy" decoding="async" />)}
        {playing && <video key={cut.video} className={ready?"is-ready":""} src={cut.video} poster={cut.poster} autoPlay muted playsInline preload="auto" onCanPlay={()=>setReady(true)} onError={()=>setReady(false)} onTimeUpdate={e=>{if(e.currentTarget.currentTime>=CUT_SECONDS)advance();}} onEnded={advance} />}
      </div>
      <div className="h36-cut-shade" aria-hidden="true" />
      <div className="h36-cut-copy">
        <p className="hekr-cut-tag">Skutečný záběr · {cut.place}</p>
        <h2 id="h36-cut-title">Léto u mlžítek.</h2>
        <p className="hekr-cut-detail">{cut.line}</p>
      </div>
    </section>
  );
}
