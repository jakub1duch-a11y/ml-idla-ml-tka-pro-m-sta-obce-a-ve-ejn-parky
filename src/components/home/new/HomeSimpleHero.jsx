import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sun, Moon, Pause, Play } from 'lucide-react';

const SCENES = [
  { title: 'Den', label: 'Skutečná realizace · mlžná brána GATE', video: 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/4d05eca71_mlzidla-gate-hero-faststart.mp4', poster: '/media/optimized/60dab9091_mlnbrnaGATE70V2.webp' },
  { title: 'Večer', label: 'Skutečná realizace · BENDY v Nemojově', video: '/media/reference-videos/r02/nemojov-vecer.mp4', poster: '/media/reference-stills/r02/nemojov-vecer.webp' }
];

export default function HomeSimpleHero() {
  const videoRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const scene = SCENES[active];
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (!playing) { video.pause(); return undefined; }
    if (!window.IntersectionObserver) { video.play().catch(() => {}); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.2 });
    io.observe(video);
    return () => { io.disconnect(); video.pause(); };
  }, [active, playing]);

  return <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-secondary text-secondary-foreground sm:min-h-[100svh]" aria-labelledby="home-hero-title">
    <video key={scene.video} ref={videoRef} className="absolute inset-0 h-full w-full object-cover" src={scene.video} poster={scene.poster} muted loop playsInline preload="metadata" aria-hidden="true"/>
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071f29] via-[#071f29]/55 to-[#071f29]/10" aria-hidden="true" />
    <div className="relative mx-auto w-full max-w-7xl px-5 pb-5 pt-[calc(var(--site-header-height,82px)+1rem)] sm:px-8 sm:pb-10 lg:px-10 lg:pb-16">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Denní nebo večerní hero">
        {SCENES.map((item,index)=><button type="button" key={item.title} onClick={()=>setActive(index)} aria-pressed={index===active} className={'inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 px-4 text-sm font-bold '+(index===active?'bg-white text-[#123748]':'bg-[#071f29]/65 text-white')} >{index===0?<Sun size={16}/>:<Moon size={16}/>} {item.title}</button>)}
        <button type="button" onClick={()=>setPlaying(v=>!v)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 bg-[#071f29]/65 px-3 text-white" aria-label={playing?'Pozastavit video':'Spustit video'}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
      </div>
      <p className="text-xs font-semibold tracking-wider text-white/85" aria-live="polite">{scene.label}</p>
      <h1 id="home-hero-title" className="mt-2 max-w-3xl font-heading font-bold leading-tight text-white" style={{fontSize:'clamp(2rem,7vw,5.25rem)'}}>Ochlazení, které má tvar.</h1>
      <p className="mt-2 max-w-lg text-base text-white/90">Nerezová mlžítka pro náměstí, parky i zahrady. Český návrh a výroba HolmTec.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link to="/poptavka" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#5edbe0] px-5 font-bold text-[#071f29]">Poptat mlžítko <ArrowRight size={17}/></Link>
        <Link to="/katalog-mlzitek" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/80 bg-[#071f29]/65 px-5 font-bold text-white">Prohlédnout modely</Link>
      </div>
      <p className="mt-3 text-xs text-white/70">Vlastní výroba · Nerezová ocel · Skutečné realizace</p>
    </div>
  </section>;
}
