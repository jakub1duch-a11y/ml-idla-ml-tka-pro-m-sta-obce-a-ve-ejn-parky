import React,{useEffect,useId,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize2,X,ImageOff} from 'lucide-react';
import {getPortfolioPrimary,getPortfolioEntries} from '@/lib/productPortfolio.mjs';
import {getReviewedViewerPhotos,isAvenueDesignPhoto} from '@/lib/productPageMedia';
import {isProductDesignPhoto} from '@/lib/productDesignHero';
import {responsiveProductSrcSet} from '@/lib/responsiveProductMedia';
import './ProductPortfolio.css';

function PortfolioImage({item,alt,className='',sizes}) {
 const [error,setError]=useState(false);
 if(!item?.url||error)return <span className={'mlz-portfolio-unavailable '+className}><ImageOff size={22} aria-hidden="true"/> Náhled připravujeme</span>;
 return <img src={item.url} alt={alt} loading="lazy" decoding="async" srcSet={responsiveProductSrcSet(item.url)} sizes={sizes} onError={()=>setError(true)} className={className}/>;
}
export function ProductPortfolioCover({product}) {
 const item=getPortfolioPrimary(product);
 return <div className={'mlz-portfolio-cover is-'+(item?.kind||'empty')}>
   <PortfolioImage key={item?.url} item={item} alt={product.name+' · '+(item?.label||'náhled připravujeme')} className="mlz-portfolio-cover-image" sizes="(min-width:1280px) 25vw,(min-width:768px) 33vw, 100vw"/>
   <span className="mlz-portfolio-cover-tag">{item?.label||'Náhled připravujeme'}</span>
 </div>;
}

export default function ProductPortfolio({product}) {
 const entries=getPortfolioEntries(product,getReviewedViewerPhotos(product),url=>isAvenueDesignPhoto(url)||isProductDesignPhoto(url));const id=useId(),dialog=useRef(null),trigger=useRef(null);const [index,setIndex]=useState(0);
 useEffect(()=>setIndex(0),[product.slug]);const selected=entries[index]||entries[0];const step=delta=>setIndex(i=>(i+delta+entries.length)%entries.length);
 if(!selected||!getPortfolioPrimary(product))return null;
 const close=()=>{dialog.current?.close();trigger.current?.focus();};
 return <section className="mlz-portfolio" id="produktove-portfolio" aria-labelledby={id} data-no-scroll-motion>
   <div className="mlz-portfolio-head"><div><p className="mlz-portfolio-eyebrow">Produktové portfolio · {product.name}</p><h2 id={id}>Tvar a detail.</h2></div><p>Prohlédněte si celé mlžítko i konstrukční detaily. Náhledy nejsou výkresy ani potvrzením výbavy konkrétní varianty.</p></div>
   <div className="mlz-portfolio-layout">
     <figure className="mlz-portfolio-stage"><button ref={trigger} className="mlz-portfolio-open" type="button" onClick={()=>dialog.current?.showModal()} aria-label={'Zvětšit: '+selected.label}><PortfolioImage key={selected.url} item={selected} alt={product.name+' · '+selected.label} className="mlz-portfolio-main-image" sizes="(min-width:1024px) 62vw, 100vw"/><span className="mlz-portfolio-zoom"><Maximize2 size={18}/><span>Zvětšit</span></span></button><figcaption aria-live="polite"><span>{String(index+1).padStart(2,'0')} / {String(entries.length).padStart(2,'0')}</span><strong>{selected.label}</strong>{selected.caption&&<p>{selected.caption}</p>}</figcaption></figure>
     <div className="mlz-portfolio-aside"><div className="mlz-portfolio-pager"><span>VYBERTE POHLED</span><div><button type="button" aria-label="Předchozí náhled" onClick={()=>step(-1)}><ChevronLeft size={20}/></button><button type="button" aria-label="Další náhled" onClick={()=>step(1)}><ChevronRight size={20}/></button></div></div>
       <div className="mlz-portfolio-thumbs" role="group" aria-label="Náhledy a detail patky">{entries.map((item,i)=><button type="button" key={item.url} className={'mlz-portfolio-thumb is-'+item.kind} aria-pressed={i===index} onClick={()=>setIndex(i)}><PortfolioImage key={item.url} item={item} alt="" className="mlz-portfolio-thumb-image" sizes="(min-width:1024px) 16vw, 42vw"/><span>{item.label}</span></button>)}</div>
     </div>
   </div>
   <dialog ref={dialog} className="mlz-portfolio-dialog" onClose={()=>trigger.current?.focus()} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);}} aria-label={'Zvětšený náhled '+product.name}>
     <div className="mlz-portfolio-dialog-head"><p>{product.name} · {selected.label}</p><button type="button" aria-label="Zavřít" onClick={close}><X size={25}/></button></div><PortfolioImage key={selected.url} item={selected} alt={selected.label} className="mlz-portfolio-dialog-image" sizes="100vw"/><p>{selected.caption}</p><div className="mlz-portfolio-pager"><button type="button" onClick={()=>step(-1)} aria-label="Předchozí"><ChevronLeft size={22}/></button><button type="button" onClick={()=>step(1)} aria-label="Další"><ChevronRight size={22}/></button></div>
   </dialog>
 </section>;
}
