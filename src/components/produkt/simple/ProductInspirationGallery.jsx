import React, { useEffect, useRef, useState, useId } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { getUnifiedProductGallery } from '@/lib/productGalleryEditorial.mjs';
import { getProductStudioPreview } from '@/lib/productPageMedia';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';
import FilmClip from '@/components/common/FilmClip';
import usePresentationStill from '@/components/motion/usePresentationStill';
import { ENVIRONMENT_LABELS } from '@/lib/productInspiration.mjs';
import '@/styles/product-inspiration.css';

function Slide({ item, name }) {
 const label = item.label || name + ' · ' + (ENVIRONMENT_LABELS[item.environment] || 'návrhové řešení');
 const still=usePresentationStill(), ref=useRef(null), [near,setNear]=useState(false);
 const [wide,setWide]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
 useEffect(()=>{const q=window.matchMedia('(min-width:1024px)'), update=()=>setWide(q.matches);update();q.addEventListener?.('change',update);return()=>q.removeEventListener?.('change',update);},[]);
 const nativeWide=item.width>=1920&&item.height>=1080&&Math.abs(item.width/item.height-16/9)<.02;
 const playFilm=item.kind==='video'&&!still&&(wide?nativeWide:Boolean(item.mobileVideo));
 const poster=wide?item.poster:item.mobilePoster||item.poster;
 useEffect(()=>{
   if(!item.motionImage || !ref.current || !('IntersectionObserver' in window))return;
   const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{threshold:.35});
   io.observe(ref.current);return ()=>io.disconnect();
 },[item.motionImage]);
 return <div ref={ref} className="inspiration-slide" role="group" aria-label={label}>
   {item.kind==='video' ? <FilmClip video={playFilm?(wide?item.url:item.mobileVideo):undefined} poster={poster} alt={label} contain className="inspiration-media" />
     : item.href?<Link className="inspiration-linked" to={item.href} aria-label={label}><img className="inspiration-media" src={item.url} alt={label} loading="lazy" decoding="async"/><span className="inspiration-link-label">{item.label}</span></Link>:<picture className="inspiration-picture">{item.mobileUrl&&<source media="(max-width: 600px)" srcSet={item.mobileUrl}/>}<img className="inspiration-media" src={item.motionImage && near && !still ? item.motionImage : item.url} srcSet={!item.motionImage?responsiveProductSrcSet(item.url):undefined} sizes="(max-width:600px) 86vw, (max-width:1100px) 64vw, 680px" alt={label} loading="lazy" decoding="async" /></picture> }
 </div>;
}

export function InspirationGallery({ entries, name, title='Inspirace v prostoru', intro='Návrhová řešení pro různá místa a způsoby využití.', editorial=false }) {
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
   <motion.div ref={track} initial={false} onScroll={measure} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onPointerLeave={e=>{if(!drag.current?.moved)up();}} onDragStart={e=>e.preventDefault()} onClickCapture={e=>{if(moved.current){e.preventDefault();e.stopPropagation();moved.current=false;}}} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();step(e.key==="ArrowRight"?1:-1);}}} className={"inspiration-track "+(entries.length>=4?"inspiration-mosaic":"")+(editorial?" inspiration-editorial":"")} aria-label={title} tabIndex={0}>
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
 const ready=media.slug===product.slug?media.items:[];
 return getUnifiedProductGallery(product.slug,ready,getProductStudioPreview(product));
 },[product.slug,media]);
 return <InspirationGallery entries={items} name={product.name} title="Galerie produktu v prostoru" intro="Vybrané snímky, návrhy pro různé prostředí a doložené realizace. Prohlédněte si různé pohledy na stejný produkt." editorial/>;
}
