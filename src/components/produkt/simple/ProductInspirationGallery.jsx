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
import { canPlayEditorialMotion } from '@/lib/approvedFamilyMotion';
import { ENVIRONMENT_LABELS } from '@/lib/productInspiration.mjs';
import '@/styles/product-inspiration.css';

<<<<<<< HEAD
function Slide({ item, name }) {
 const label = name + ' · ' + (ENVIRONMENT_LABELS[item.environment] || item.label || 'návrhové řešení');
 const still=usePresentationStill(), ref=useRef(null), [near,setNear]=useState(false), [ratio,setRatio]=useState(1);
 const onImageLoad=(event)=>{const {naturalWidth:w,naturalHeight:h}=event.currentTarget;if(w&&h)setRatio(w/h);};
=======
function Slide({ item, name, active }) {
 const label = item.label || name + ' · ' + (ENVIRONMENT_LABELS[item.environment] || 'návrhové řešení');
 const still=usePresentationStill(), ref=useRef(null), [near,setNear]=useState(false);
 const [wide,setWide]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
 useEffect(()=>{const q=window.matchMedia('(min-width:1024px)'), update=()=>setWide(q.matches);update();q.addEventListener?.('change',update);return()=>q.removeEventListener?.('change',update);},[]);
 const playFilm=active&&!still&&canPlayEditorialMotion(item,wide);
 const poster=wide?item.poster:item.mobilePoster||item.poster;
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
 useEffect(()=>{
   if(!item.motionImage || !ref.current || !('IntersectionObserver' in window))return;
   const io=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{threshold:.35});
   io.observe(ref.current);return ()=>io.disconnect();
 },[item.motionImage]);
<<<<<<< HEAD
 return <div ref={ref} className={'inspiration-slide'+(ratio>=1.55?' inspiration-landscape':'')} role="group" aria-label={label} style={{'--inspiration-ratio':ratio}}>
   {item.kind==='video' ? <FilmClip video={item.url} poster={item.poster} alt={label} contain className="inspiration-media" />
     : <img className="inspiration-media" src={item.motionImage && near && !still ? item.motionImage : item.url} alt={label} loading="lazy" decoding="async" onLoad={onImageLoad} />}
=======
 return <div ref={ref} className="inspiration-slide" role="group" aria-label={label}>
   {item.kind==='video' ? (item.smallCardMotion ? <div data-small-family-motion className="flex h-full flex-col"><FilmClip video={playFilm?(wide?item.url:item.mobileVideo):undefined} poster={poster} alt={label} contain className="inspiration-media min-h-0 flex-1"/><p className="m-0 shrink-0 bg-white px-3 py-1 text-[11px] leading-4 text-slate-700">{label}</p></div> : <FilmClip video={playFilm?(wide?item.url:item.mobileVideo):undefined} poster={poster} alt={label} className="inspiration-media" />)
     : item.href?<Link className="inspiration-linked" to={item.href} aria-label={label}><img className="inspiration-media" src={item.url} alt={label} loading="lazy" decoding="async"/><span className="inspiration-link-label">{item.label}</span></Link>:<picture className="inspiration-picture">{item.mobileUrl&&<source media="(max-width: 600px)" srcSet={item.mobileUrl}/>}<img className="inspiration-media" src={item.motionImage && near && !still ? item.motionImage : item.url} srcSet={!item.motionImage?responsiveProductSrcSet(item.url):undefined} sizes="(max-width:600px) 86vw, (max-width:1100px) 64vw, 680px" alt={label} loading="lazy" decoding="async" /></picture> }
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
 </div>;
}

export function InspirationGallery({ entries, name, title='Inspirace v prostoru', intro='Návrhová řešení pro různá místa a způsoby využití.', editorial=false }) {
 const id=useId(), track=useRef(null), drag=useRef(null), moved=useRef(false), still=usePresentationStill();
 const [start,setStart]=useState(true),[end,setEnd]=useState(false),[activeVideo,setActiveVideo]=useState('');
 const measure=()=>{const el=track.current;if(!el)return;setStart(el.scrollLeft<4);setEnd(el.scrollLeft+el.clientWidth>=el.scrollWidth-4);
  const box=el.getBoundingClientRect(),center=(box.left+box.right)/2,wide=window.matchMedia('(min-width:1024px)').matches;let best=null;
  Array.from(el.children).forEach((child,index)=>{const entry=entries[index];if(!canPlayEditorialMotion(entry,wide))return;const r=child.getBoundingClientRect();const visible=Math.max(0,Math.min(box.right,r.right)-Math.max(box.left,r.left));if(visible<Math.min(r.width*.3,box.width*.3))return;const d=Math.abs((r.left+r.right)/2-center);if(!best||d<best.d)best={d,url:entry.url};});setActiveVideo(best?.url||'');
 };
 useEffect(()=>{
   if(!track.current)return;
   track.current.scrollLeft=0;measure();
   const resize=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
   resize?.observe(track.current);Array.from(track.current.children).forEach(child=>resize?.observe(child));window.addEventListener('resize',measure);
   return()=>{resize?.disconnect();window.removeEventListener('resize',measure);};
 },[entries]);
<<<<<<< HEAD
 const step=(direction)=>{const el=track.current;if(!el||!el.firstElementChild)return;const children=Array.from(el.children), origin=children[0].offsetLeft;const pos=children.map(child=>child.offsetLeft-origin);const index=pos.reduce((best,value,i)=>Math.abs(value-el.scrollLeft)<Math.abs(pos[best]-el.scrollLeft)?i:best,0);const next=Math.max(0,Math.min(children.length-1,index+direction));el.scrollTo({left:pos[next],behavior:still?'auto':'smooth'});};
=======
 const down=e=>{if(e.pointerType!=='mouse'||e.button!==0)return;moved.current=false;drag.current={x:e.clientX,left:track.current.scrollLeft,id:e.pointerId,moved:false};};
 const move=e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const delta=e.clientX-d.x;if(Math.abs(delta)>6){d.moved=true;moved.current=true;track.current.setPointerCapture?.(e.pointerId);track.current.classList.add('is-dragging');track.current.scrollLeft=d.left-delta;}};
 const up=()=>{drag.current=null;track.current?.classList.remove('is-dragging');};
 const step=(direction)=>{const el=track.current;if(!el||!el.firstElementChild)return;el.scrollBy({left:direction*(el.firstElementChild.getBoundingClientRect().width+16),behavior:still?'auto':'smooth'});};
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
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
     {entries.map(item=><Slide key={item.url} item={item} name={name} active={item.url===activeVideo}/>)}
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
