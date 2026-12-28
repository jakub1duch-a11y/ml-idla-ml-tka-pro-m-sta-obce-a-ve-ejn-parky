import React, { useEffect, useRef, useState, useId } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import FilmClip from '@/components/common/FilmClip';
import usePresentationStill from '@/components/motion/usePresentationStill';
import { getProductInspirations, ENVIRONMENT_LABELS } from '@/lib/productInspiration.mjs';
import '@/styles/product-inspiration.css';

function Slide({ item, name }) {
 const label = name + ' · ' + (ENVIRONMENT_LABELS[item.environment] || item.label || 'návrhové řešení');
 const still=usePresentationStill(), ref=useRef(null), [near,setNear]=useState(false), [ratio,setRatio]=useState(1);
 const onImageLoad=(event)=>{const {naturalWidth:w,naturalHeight:h}=event.currentTarget;if(w&&h)setRatio(w/h);};
 useEffect(()=>{
   if(!item.motionImage || !ref.current || !('IntersectionObserver' in window))return;
   const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{threshold:.35});
   io.observe(ref.current);return ()=>io.disconnect();
 },[item.motionImage]);
 return <div ref={ref} className={'inspiration-slide'+(ratio>=1.55?' inspiration-landscape':'')} role="group" aria-label={label} style={{'--inspiration-ratio':ratio}}>
   {item.kind==='video' ? <FilmClip video={item.url} poster={item.poster} alt={label} contain className="inspiration-media" />
     : <img className="inspiration-media" src={item.motionImage && near && !still ? item.motionImage : item.url} alt={label} loading="lazy" decoding="async" onLoad={onImageLoad} />}
 </div>;
}

export function InspirationGallery({ entries, name, title='Inspirace v prostoru', intro='Návrhová řešení pro různá místa a způsoby využití.' }) {
 const id=useId(), track=useRef(null), still=usePresentationStill();
 const [start,setStart]=useState(true),[end,setEnd]=useState(false);
 const measure=()=>{const el=track.current;if(!el)return;setStart(el.scrollLeft<4);setEnd(el.scrollLeft+el.clientWidth>=el.scrollWidth-4);};
 useEffect(()=>{
   if(!track.current)return;
   track.current.scrollLeft=0;measure();
   const resize=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
   resize?.observe(track.current);Array.from(track.current.children).forEach(child=>resize?.observe(child));window.addEventListener('resize',measure);
   return()=>{resize?.disconnect();window.removeEventListener('resize',measure);};
 },[entries]);
 const step=(direction)=>{const el=track.current;if(!el||!el.firstElementChild)return;const children=Array.from(el.children), origin=children[0].offsetLeft;const pos=children.map(child=>child.offsetLeft-origin);const index=pos.reduce((best,value,i)=>Math.abs(value-el.scrollLeft)<Math.abs(pos[best]-el.scrollLeft)?i:best,0);const next=Math.max(0,Math.min(children.length-1,index+direction));el.scrollTo({left:pos[next],behavior:still?'auto':'smooth'});};
 if(!entries.length)return null;
 return <section className="inspiration-section" aria-labelledby={id} data-no-scroll-motion>
   <div className="inspiration-heading">
     <div><h2 id={id}>{title}</h2><p>{intro}</p></div>
     {entries.length>1&&<div className="inspiration-navigation" role="group" aria-label="Výběr snímku">
       <button type="button" aria-label="Předchozí snímek" disabled={start} onClick={()=>step(-1)}><ChevronLeft size={23} aria-hidden="true"/></button>
       <button type="button" aria-label="Další snímek" disabled={end} onClick={()=>step(1)}><ChevronRight size={23} aria-hidden="true"/></button>
     </div>}
   </div>
   <div ref={track} onScroll={measure} className="inspiration-track" aria-label={title} tabIndex={0}>
     {entries.map(item=><Slide key={item.url} item={item} name={name}/>)}
   </div>
 </section>;
}
export default function ProductInspirationGallery({ product }) {
 const [media,setMedia]=useState({slug:'',items:[]});
 useEffect(()=>{
   let active=true;setMedia({slug:'',items:[]});
   if(!product?.slug)return;
   base44.entities.MediaFile.filter({product_slug:product.slug},'-created_date',250)
     .then(items=>{if(active)setMedia({slug:product.slug,items:items||[]});})
     .catch(()=>{if(active)setMedia({slug:product.slug,items:[]});});
   return()=>{active=false;};
 },[product?.slug]);
 const items=React.useMemo(()=>media.slug===product.slug?getProductInspirations(product.slug,media.items):[],[product.slug,media]);
 return <InspirationGallery entries={items} name={product.name}/>;
}
