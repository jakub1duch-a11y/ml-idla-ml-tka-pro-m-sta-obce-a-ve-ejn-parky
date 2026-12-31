import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {Move,ArrowRight,Grid3X3,X} from 'lucide-react';
import {getOptimizedMediaUrl,getOriginalMediaUrl} from '@/lib/optimizedMedia';
import {MAGAZINE_PROPOSALS,offset} from './magazineProposalData';
import './magazine-proposal-canvas.css';

function ProposalImage({item,label=true}) {
  const [failed,setFailed]=useState(false);
  return <figure className={"mag-canvas-cell"+(item.contain?" is-contain":"")}>
    {!failed?<img src={label?getOptimizedMediaUrl(item.src):undefined} data-mag-src={label?undefined:getOptimizedMediaUrl(item.src)} alt={label?item.name+' – návrhová vizualizace · '+item.environment:''} loading="lazy" decoding="async" draggable={false} onError={e=>{const original=getOriginalMediaUrl(item.src);if(original&&e.currentTarget.getAttribute('src')!==original)e.currentTarget.src=original;else setFailed(true);}}/>:<div className="mag-canvas-missing">Náhled nedostupný</div>}
    <figcaption>{item.name}<span>Návrhová vizualizace</span></figcaption>
  </figure>;
}

export default function MagazineProposalCanvas() {
  const viewport=useRef(null),plane=useRef(null),tile=useRef(null),toggle=useRef(null);
  const position=useRef({x:0,y:0}),pointer=useRef(null);
  const [active,setActive]=useState(false),[staticView,setStaticView]=useState(false);
  const draw=()=>{const w=tile.current?.offsetWidth,h=tile.current?.offsetHeight;if(w&&h&&plane.current)plane.current.style.transform='translate3d('+offset(position.current.x,w)+'px,'+offset(position.current.y,h)+'px,0)';};
  const move=(dx,dy)=>{position.current.x+=dx;position.current.y+=dy;draw();};
  useEffect(()=>{
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>{if(mq.matches){setActive(false);setStaticView(true);}};
    update();mq.addEventListener?.('change',update);return ()=>mq.removeEventListener?.('change',update);
  },[]);
  useEffect(()=>{
    if(staticView||!viewport.current)return;
    const el=viewport.current;
    const observer=new ResizeObserver(draw);observer.observe(el);draw();
    // Load only images visible/near this viewport, not every repeated tile.
    const candidates=[...el.querySelectorAll('img[data-mag-src]')].filter(img=>!img.getAttribute('src'));
    const load=img=>{if(img.dataset.magSrc&&!img.getAttribute('src'))img.src=img.dataset.magSrc;};
    const lazy='IntersectionObserver' in window?new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){load(entry.target);lazy.unobserve(entry.target);}
    },{root:el,rootMargin:'100px'}):null;
    if(lazy)candidates.forEach(img=>lazy.observe(img));else candidates.forEach(load);
    const wheel=e=>{
      // No passive scrolling hijack: intentional interaction mode AND current focus required.
      if(!active||document.activeElement!==el||e.ctrlKey)return;
      e.preventDefault();const scale=e.deltaMode===1?16:e.deltaMode===2?el.clientHeight:1;
      const dx=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX,dy=e.shiftKey&&!e.deltaX?0:e.deltaY;
      move(-dx*scale,-dy*scale);
    };
    el.addEventListener('wheel',wheel,{passive:false});
    return ()=>{observer.disconnect();lazy?.disconnect();el.removeEventListener('wheel',wheel);};
  },[active,staticView]);
  function stop(focus=false){pointer.current=null;setActive(false);if(focus)requestAnimationFrame(()=>toggle.current?.focus({preventScroll:true}));}
  function activate(){
    if(active){stop();return;}
    setStaticView(false);setActive(true);requestAnimationFrame(()=>viewport.current?.focus({preventScroll:true}));
  }
  function start(e){
    if(!active||e.button!==0||pointer.current)return;
    pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);
  }
  function drag(e){
    const p=pointer.current;if(!active||!p||p.id!==e.pointerId)return;
    move(e.clientX-p.x,e.clientY-p.y);p.x=e.clientX;p.y=e.clientY;
  }
  function keys(e){
    if(e.key==='Escape'){e.preventDefault();stop(true);return;}
    if(!active)return;
    const d={ArrowLeft:[100,0],ArrowRight:[-100,0],ArrowUp:[0,100],ArrowDown:[0,-100]};
    if(d[e.key]){e.preventDefault();move(...d[e.key]);}
    if(e.key==='Home'){e.preventDefault();position.current={x:0,y:0};draw();}
  }
  return <section id="navrhova-inspirace" className="mag-canvas-section" aria-labelledby="mag-canvas-title">
    <div className="mag-canvas-header">
      <div><p className="mag-canvas-kicker">ARCHIV NÁVRHŮ / MLŽIDLA®</p><h2 id="mag-canvas-title">Mlha mění<br/> <em>prostor.</em></h2></div>
      <div><p>Procházejte návrhy mlžítek v prostoru. Každý snímek je návrhová vizualizace, ne fotografie realizace ani výrobní specifikace.</p><Link to="/katalog-mlzitek" className="mag-canvas-link">Prohlédnout katalog <ArrowRight size={16}/></Link></div>
    </div>
    <div className="mag-canvas-toolbar">
      <button ref={toggle} type="button" aria-pressed={active} onClick={activate}>{active?<X size={17}/>:<Move size={17}/>} {active?'Ukončit procházení':'Zapnout procházení'}</button>
      <button type="button" aria-pressed={staticView} onClick={()=>{stop();setStaticView(s=>!s);}}><Grid3X3 size={17}/> {staticView?'Zobrazit plátno':'Přehled bez pohybu'}</button>
      <p id="mag-canvas-instructions">{active?'Táhněte, posouvejte kolečkem nebo šipkami. Esc ukončí režim.':'Galerii lze procházet do všech směrů. Zapněte režim; jinak běžný posun stránky funguje.'}</p>
    </div>
    {!staticView?<div ref={viewport} className={'mag-canvas-viewport'+(active?' is-active':'')} data-lenis-prevent={active?"":undefined} tabIndex={0} role="region" aria-label="Nekonečná galerie návrhů – interaktivní plátno" aria-describedby="mag-canvas-instructions" onPointerDown={start} onPointerMove={drag} onPointerUp={()=>{pointer.current=null;}} onPointerCancel={()=>{pointer.current=null;}} onLostPointerCapture={()=>{pointer.current=null;}} onKeyDown={keys} onBlur={e=>{if(active&&e.relatedTarget!==toggle.current)stop();}}>
      <div className="mag-canvas-plane" ref={plane} aria-hidden="true">{Array.from({length:9},(_,copy)=><div className="mag-canvas-tile" key={copy} ref={copy===4?tile:undefined}>{MAGAZINE_PROPOSALS.map((item,index)=><div className={'mag-canvas-slot mag-canvas-slot-'+(index+1)} key={item.src}><ProposalImage item={item} label={false}/></div>)}</div>)}</div>
      <span className="mag-canvas-hint" aria-hidden="true">↔ &nbsp; {active?'TAŽENÍ / POSUN':'NÁVRHY V PROSTORU'} &nbsp; ↕</span>
      <span className="sr-only">Přehled všech návrhů je dostupný tlačítkem Přehled bez pohybu.</span>
    </div>:<ul className="mag-canvas-static" aria-label={"Přehled "+MAGAZINE_PROPOSALS.length+" návrhových vizualizací"}>{MAGAZINE_PROPOSALS.map(item=><li key={item.src}><ProposalImage item={item}/><Link to={'/produkt/'+item.slug} className="mag-canvas-link">Detail produktu <ArrowRight size={14}/></Link></li>)}</ul>}
    <p className="mag-canvas-foot">Návrhová inspirace · skutečné provedení, rozměry a osazení trysek ověřte v katalogu.</p>
  </section>;
}
