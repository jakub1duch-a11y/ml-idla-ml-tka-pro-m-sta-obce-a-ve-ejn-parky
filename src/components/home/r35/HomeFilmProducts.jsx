import React, {useEffect,useMemo,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,ArrowDown} from 'lucide-react';
import usePresentationStill from '@/components/motion/usePresentationStill';
import {FILM_PRODUCTS} from '@/components/home/r35/homeFilmData';
import {resolveHomeProductMedia} from '@/components/home/r35/homeProductMedia';
import {PORTFOLIO_PRIMARY} from '@/lib/productPortfolio.mjs';
import HomeSeriesVisual,{SeriesImage} from '@/components/home/r35/HomeSeriesVisual';
import {seriesRowFocus,seriesScrollPosition} from './seriesScrollMath';
import './home-series-scroll.css';

const wideQuery='(min-width: 900px) and (min-height: 560px)';
const first={index:0,next:0,mix:0,active:0};
const GROUPS=['01 / Linie a oblouky','02 / Sochy a architektura','03 / Brány a koruny'];
const family=FILM_PRODUCTS.filter(p=>p.name!=='KATALOG');
function InlineSeriesVisual({product}){
  const [origin,setOrigin]=useState(product.media.origin);
  return <div className="h35-series-inline"><SeriesImage media={product.media} name={product.name} onReady={media=>setOrigin(media.origin)}/><span>{origin}</span></div>;
}
export default function HomeFilmProducts(){
  const still=usePresentationStill({keepLayoutWhenHidden:true}), section=useRef(null), rows=useRef([]);
  const [wide,setWide]=useState(false),[position,setPosition]=useState(first),[near,setNear]=useState(false);
  const cinematic=wide&&!still;
  const items=useMemo(()=>family.map(p=>{const candidate=resolveHomeProductMedia(p,wide,true);
    // The existing Nové Město photo was visibly stormy; use the exact catalog illustration, not a fictional sunny edit.
    if(p.name==='TEEPEE')return {...p,media:{src:PORTFOLIO_PRIMARY.teepee.url,width:1024,height:1024,kind:'studio',origin:'Katalogový produktový náhled'}};
    return {...p,media:candidate.kind==='proposal'?resolveHomeProductMedia(p,false,true):candidate};}),[wide]);
  useEffect(()=>{
    const mq=window.matchMedia(wideQuery),sync=()=>setWide(mq.matches);
    sync();mq.addEventListener?.('change',sync);return()=>mq.removeEventListener?.('change',sync);
  },[]);
  useEffect(()=>{
    if(!('IntersectionObserver' in window)){setNear(true);return;}
    const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{rootMargin:'500px 0px'});
    if(section.current)io.observe(section.current);return()=>io.disconnect();
  },[]);
  useEffect(()=>{
    if(!cinematic||!near)return;
    let raf=0;
    const update=()=>{raf=0;if(document.hidden)return;const target=window.innerHeight*.55;
      const centers=rows.current.map(el=>{const b=el.getBoundingClientRect();return b.top+b.height/2;});
      if(centers.length!==items.length)return;
      const p=seriesScrollPosition(centers,target);
      setPosition(old=>old.index===p.index&&old.next===p.next&&old.active===p.active&&Math.abs(old.mix-p.mix)<.008?old:p);
    };
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.addEventListener('visibilitychange',schedule);schedule();
    return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',schedule);if(raf)cancelAnimationFrame(raf);};
  },[cinematic,near,items.length]);
  const jump=i=>{const el=rows.current[i];if(!el)return;const b=el.getBoundingClientRect();
    window.scrollTo({top:window.scrollY+b.top+b.height/2-window.innerHeight*.55,behavior:'auto'});};
  return <section ref={section} className={'h35-products h35-series'+(cinematic?' is-cinematic':' is-static')+(!wide&&!still?' is-mobile-motion':'')} id="h35-produkty" aria-labelledby="h35-products-title" data-no-scroll-motion>
    <div className="h35-series-paper h35-series-paper--intro"><div className="h35-head h35-series-head">
      <div><p className="h35-kicker">Kolekce / MLŽIDLA</p><h2 id="h35-products-title">Devět řad.<br/><span>Jedna myšlenka.</span></h2></div>
      <div className="h35-series-intro"><p>Od štíhlé nerezové linie po prostorovou sochu. Prolistujte si tvary a najděte řešení, které patří právě k vašemu místu.</p><Link className="h35-link" to="/katalog-mlzitek">Všechny produkty <ArrowRight size={17} aria-hidden="true"/></Link></div>
    </div></div>
    <div className="h35-series-layout">
      {cinematic&&<div className="h35-series-sticky"><div className="h35-series-rail"><span>Produktové portfolio</span><span><ArrowDown size={14} aria-hidden="true"/> Rolujte pro další řadu</span></div><HomeSeriesVisual items={items} position={position} near={near}/></div>}
      <ol className="h35-series-list">
        {items.map((product,i)=>{
          const active=cinematic&&position.active===i;
          const group=i%3===0?GROUPS[Math.floor(i/3)]:null;
          return <li ref={el=>{rows.current[i]=el;}} key={product.to} className={'h35-series-row'+(active?' is-current':'')} data-series={product.name} style={cinematic?{'--series-focus':seriesRowFocus(position,i)}:undefined}>
            {group&&<span className="h35-series-group">{group}</span>}
            {!cinematic&&<InlineSeriesVisual key={product.media.src} product={product}/>}
            <div className="h35-series-line"><span className="h35-series-num">{String(i+1).padStart(2,'0')}</span>
              <h3>{cinematic?<button type="button" onClick={()=>jump(i)} aria-current={active?'true':undefined} aria-label={'Přejít na '+product.name}>{product.name}</button>:product.name}</h3>
            </div><div className="h35-series-details"><p>{product.line}</p><Link className="h35-series-detail" to={product.to}>Prohlédnout řadu <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
          </li>;
        })}
      </ol>
    </div>
    <div className="h35-series-paper h35-series-paper--outro"><div className="h35-series-end"><span>09 / 09 · Objevte všechny varianty</span><Link className="h35-link" to="/katalog-mlzitek">Otevřít katalog <ArrowRight size={17}/></Link></div></div>
  </section>;
}
