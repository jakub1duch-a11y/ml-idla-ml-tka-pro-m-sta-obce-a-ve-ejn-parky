import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ArchitectsHeroMedia from './ArchitectsHeroMedia';
import { ARCHITECTS_HERO_SCENES as scenes, ARCHITECTS_HERO_CAPTION as caption } from './architectsHeroMedia';
import './architects-hero-r05.css';

export default function ArchitectsHero() {
  const root = useRef(null), stage = useRef(null), rail = useRef(null), chapter = useRef(0), swipe = useRef(null);
  const [active, setActive] = useState(0), [paused, setPaused] = useState(false);
  const [requested, setRequested] = useState(false), scene = scenes[active];
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      chapter.current = 0;
      const trigger = ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => {
          const index = Math.min(scenes.length - 1, Math.floor(progress * scenes.length));
          if (index !== chapter.current) { chapter.current = index; setActive(index); }
          if (rail.current) rail.current.style.setProperty('--arch-progress', String(progress));
        },
      });
      return () => trigger.kill();
    }, root.current);
    return () => mm.revert();
  }, []);
  const select = (index) => setActive((index + scenes.length) % scenes.length);
  const handleKeys = (event) => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? scenes.length - 1 : (active + (event.key === 'ArrowRight' ? 1 : -1) + scenes.length) % scenes.length;
    select(next); rail.current?.querySelector('[data-chapter="'+next+'"]')?.focus();
  };
  return <section ref={root} className="arch-r05-hero" aria-label="Úvodní prezentace MLŽIDLA.cz" data-no-scroll-motion>
    <div ref={stage} className="arch-r05-stage">
      <div className="arch-r05-frame" onTouchStart={e => { swipe.current = [e.touches[0].clientX,e.touches[0].clientY]; }} onTouchEnd={e => { if (!swipe.current) return; const [x,y]=swipe.current; const touch=e.changedTouches[0]; const dx=touch.clientX-x,dy=touch.clientY-y; swipe.current=null; if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5) select(active+(dx<0?1:-1)); }}>
        <ArchitectsHeroMedia key={scene.id} scene={scene} paused={paused} setPaused={setPaused} requested={requested} setRequested={setRequested} stage={stage} />
        <div className="arch-r05-scrim" aria-hidden="true"/>
        <div className="arch-r05-copy">
          <p className="arch-r05-eyebrow">MLŽIDLA.cz · Český design a výroba HolmTec</p>
          <h1>Ochlazení,<br/>které má tvar.</h1>
          <p className="arch-r05-lead">Nerezová mlžítka a mlžné sochy pro města, parky i zahrady.</p>
          <div className="arch-r05-actions"><Link to="/poptavka">Poptat řešení</Link><Link to="/katalog-mlzitek">Prohlédnout katalog</Link></div>
        </div>
        <div className="arch-r05-film-label"><strong>{scene.name} · {scene.title}</strong><span>{caption}</span></div>
      </div>
      <div className="arch-r05-rail" ref={rail} role="group" aria-label="Výběr filmové kapitoly" onKeyDown={handleKeys}>
        <button type="button" className="arch-r05-nav" onClick={()=>select(active-1)} aria-label="Předchozí kapitola"><ChevronLeft size={22}/></button>
        {scenes.map((item,i)=><button type="button" key={item.id} data-chapter={i} aria-pressed={i===active} onClick={()=>select(i)} className={'arch-r05-chapter'+(i===active?' is-active':'')}><img src={item.poster} alt="" width="90" height="51" loading={i===0?'eager':'lazy'} decoding="async"/><span><strong>{item.title}</strong><small>{item.duration} s · {item.name}</small></span></button>)}
        <button type="button" className="arch-r05-nav" onClick={()=>select(active+1)} aria-label="Další kapitola"><ChevronRight size={22}/></button>
        <span className="arch-r05-progress" aria-hidden="true"/>
      </div>
      <a className="arch-r05-continue" href="#home-after-hero"><ArrowDown size={16}/> Objevte řešení MLŽIDLA</a>
    </div>
  </section>;
}
