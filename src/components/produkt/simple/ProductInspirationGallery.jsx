import React, { useEffect, useRef, useState, useId } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { GARDEN_WIDE } from '@/lib/verifiedProductMotion';
import FilmClip from '@/components/common/FilmClip';
import usePresentationStill from '@/components/motion/usePresentationStill';
import { getProductInspirations, ENVIRONMENT_LABELS } from '@/lib/productInspiration.mjs';
import '@/styles/product-inspiration.css';

function Slide({ item, name }) {
 const label = item.label || name + ' · ' + (ENVIRONMENT_LABELS[item.environment] || 'návrhové řešení');
 const still=usePresentationStill(), ref=useRef(null), [near,setNear]=useState(false);
 useEffect(()=>{
   if(!item.motionImage || !ref.current || !('IntersectionObserver' in window))return;
   const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{threshold:.35});
   io.observe(ref.current);return ()=>io.disconnect();
 },[item.motionImage]);
 return <div ref={ref} className="inspiration-slide" role="group" aria-label={label}>
   {item.kind==='video' ? <FilmClip video={item.url} poster={item.poster} alt={label} contain className="inspiration-media" />
     : item.href?<Link className="inspiration-linked" to={item.href} aria-label={label}><img className="inspiration-media" src={item.url} alt={label} loading="lazy" decoding="async"/><span className="inspiration-link-label">{item.label}</span></Link>:<img className="inspiration-media" src={item.motionImage && near && !still ? item.motionImage : item.url} alt={label} loading="lazy" decoding="async" /> }
 </div>;
}

export function InspirationGallery({ entries, name, title='Inspirace v prostoru', intro='Návrhová řešení pro různá místa a způsoby využití.' }) {
 const id=useId(), track=useRef(null), drag=useRef(null), moved=useRef(false), still=usePresentationStill();
 const [start,setStart]=useState(true),[end,setEnd]=useState(false);
 const measure=()=>{const el=track.current;if(!el)return;setStart(el.scrollLeft<4);setEnd(el.scrollLeft+el.clientWidth>=el.scrollWidth-4);};
 useEffect(()=>{
   if(!track.current)return;
   track.current.scrollLeft=0;measure();
   const resize=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
   resize?.observe(track.current);window.addEventListener('resize',measure);
   return()=>{resize?.disconnect();window.removeEventListener('resize',measure);};
 },[entries]);
 const down=e=>{if(e.pointerType!=='mouse'||e.button!==0)return;moved.current=false;drag.current={x:e.clientX,left:track.current.scrollLeft,id:e.pointerId,moved:false};};
 const move=e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const delta=e.clientX-d.x;if(Math.abs(delta)>6){d.moved=true;moved.current=true;track.current.setPointerCapture?.(e.pointerId);track.current.classList.add('is-dragging');track.current.scrollLeft=d.left-delta;}};
 const up=()=>{drag.current=null;track.current?.classList.remove('is-dragging');};
 const step=(direction)=>{const el=track.current;if(!el||!el.firstElementChild)return;el.scrollBy({left:direction*(el.firstElementChild.getBoundingClientRect().width+16),behavior:still?'auto':'smooth'});};
 if(!entries.length)return null;
 return <section className="inspiration-section" aria-labelledby={id} data-no-scroll-motion>
   <div className="inspiration-heading">
     <div><h2 id={id}>{title}</h2><p>{intro}</p></div>
     {entries.length>1&&<div className="inspiration-navigation" role="group" aria-label="Výběr snímku">
       <button type="button" aria-label="Předchozí snímek" disabled={start} onClick={()=>step(-1)}><ChevronLeft size={23} aria-hidden="true"/></button>
       <button type="button" aria-label="Další snímek" disabled={end} onClick={()=>step(1)}><ChevronRight size={23} aria-hidden="true"/></button>
     </div>}
   </div>
   <motion.div ref={track} initial={false} onScroll={measure} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onPointerLeave={e=>{if(!drag.current?.moved)up();}} onDragStart={e=>e.preventDefault()} onClickCapture={e=>{if(moved.current){e.preventDefault();e.stopPropagation();moved.current=false;}}} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();step(e.key==="ArrowRight"?1:-1);}}} className={"inspiration-track "+(entries.length>=4?"inspiration-mosaic":"")} aria-label={title} tabIndex={0}>
     {entries.map(item=><Slide key={item.url} item={item} name={name}/>)}
   </motion.div>
   {entries.length>1&&<p className="inspiration-hint">Tažením do stran prozkoumejte prostor. Mimo galerii pokračujte dolů.</p>}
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
 const items=React.useMemo(()=>{
 const approved=media.slug===product.slug?getProductInspirations(product.slug,media.items):[];
 // Exact documented combination belongs on both product pages, not just one.
 const shared=['mlzitko-bendy','linea-mlzitko'].includes(product.slug)?[{kind:'image',url:GARDEN_WIDE.poster,environment:'rezidencni_zahrada',label:'BENDY + LINEA · skutečná rodinná zahrada'}]:[];
 // User-selected R03 design visually matched to seven outward nozzles in the catalog;
 // it is a proposal scene, not a technical SKU drawing or a real installation.
 const reviewed=product.slug==='mlzitko-lizatko'?[{kind:'image',url:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/2b28c3e80a4798de4a314116fe1ad8db_MLZ_LIZATKO_Park_Promenada_FHD_R042_NAVRH.webp',environment:'promenada',label:'LÍZÁTKO · návrh pro parkovou promenádu'}]:[];
 return [...new Map([...reviewed,...shared,...approved].map(x=>[x.url,x])).values()];
 },[product.slug,media]);
 return <InspirationGallery entries={items} name={product.name} intro="Návrhové scény a doložené kombinace pro různá místa a způsoby využití."/>;
}
