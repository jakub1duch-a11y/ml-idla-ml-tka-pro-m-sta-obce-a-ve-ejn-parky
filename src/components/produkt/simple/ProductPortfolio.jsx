import React,{useEffect,useId,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize2,X,ImageOff} from 'lucide-react';
import {getPortfolioPrimary,getPortfolioEntries,getPortfolioGroups,filterPortfolioEntries,getPortfolioMediaGroup,PORTFOLIO_GROUP_LABELS,selectedPortfolioEntries} from '@/lib/productPortfolio.mjs';
import {getReviewedViewerPhotos,isAvenueDesignPhoto} from '@/lib/productPageMedia';
import {isProductDesignPhoto} from '@/lib/productDesignHero';
import {responsiveProductSrcSet} from '@/lib/responsiveProductMedia';
import './ProductPortfolio.css';

function PortfolioImage({item,alt,className='',sizes,onLoad}) {
 const [error,setError]=useState(false);
 if(!item?.url||error)return <span className={'mlz-portfolio-unavailable '+className}><ImageOff size={22} aria-hidden="true"/> Náhled připravujeme</span>;
 return <img src={item.url} alt={alt} loading="lazy" decoding="async" srcSet={item.srcSet || responsiveProductSrcSet(item.url)} sizes={sizes} onError={()=>setError(true)} onLoad={onLoad} className={className}/>;
}
export function ProductPortfolioCover({product}) {
 const item=getPortfolioPrimary(product);
 return <div className={'mlz-portfolio-cover is-'+(item?.kind||'empty')}>
   <PortfolioImage key={item?.url} item={item} alt={product.name+' · '+(item?.label||'náhled připravujeme')} className="mlz-portfolio-cover-image" sizes="(min-width:1280px) 25vw,(min-width:768px) 33vw, 100vw"/>
   <span className="mlz-portfolio-cover-tag">{item?.label||'Náhled připravujeme'}</span>
 </div>;
}

const shortLabel=item=>item.label==='Další produktový pohled'?'Produktový pohled':item.label==='Katalogový produktový náhled'?'Katalogový pohled':item.label;
export default function ProductPortfolio({product,variant="",embedded=false}) {
 const sourceEntries=getPortfolioEntries(product,getReviewedViewerPhotos(product),url=>isAvenueDesignPhoto(url)||isProductDesignPhoto(url));
 const allEntries=selectedPortfolioEntries(product,variant,sourceEntries);
 const groups=getPortfolioGroups(allEntries);
 const id=useId(),dialog=useRef(null),trigger=useRef(null),strip=useRef(null),pointer=useRef(null),suppress=useRef(0);
 const [index,setIndex]=useState(0),[ratios,setRatios]=useState({}),[filter,setFilter]=useState('all'),[crop,setCrop]=useState(false);
 const currentFilter=groups.includes(filter)?filter:'all';
 const entries=filterPortfolioEntries(allEntries,currentFilter);
 useEffect(()=>{setIndex(0);setRatios({});setFilter('all');setCrop(false);},[product.slug,variant]);
 const chooseFilter=group=>{setFilter(group);setIndex(0);};
 const selected=entries[index]||entries[0],count=entries.length;
 const cropAvailable=embedded&&product.slug==='mlzitko-steblo'&&selected?.kind==='studio';
 const step=delta=>setIndex(i=>count?(i+delta+count)%count:0);
 const key=e=>{if(count>1&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();e.stopPropagation();if(e.key==='Home')setIndex(0);else if(e.key==='End')setIndex(count-1);else step(e.key==='ArrowRight'?1:-1);}};
 useEffect(()=>{const row=strip.current,active=row?.children[index];if(!row||!active)return;const offset=active.getBoundingClientRect().left-row.getBoundingClientRect().left+row.scrollLeft;if(offset<row.scrollLeft||offset+active.offsetWidth>row.scrollLeft+row.clientWidth)row.scrollTo({left:Math.max(0,offset-(row.clientWidth-active.offsetWidth)/2),behavior:'instant'});},[index]);
 const touchStart=e=>{if(e.pointerType==='touch'||e.pointerType==='pen'){pointer.current={x:e.clientX,y:e.clientY,id:e.pointerId};}};
 const touchEnd=e=>{const start=pointer.current;pointer.current=null;if(!start||start.id!==e.pointerId||count<2)return;const x=e.clientX-start.x,y=e.clientY-start.y;if(Math.abs(x)>36&&Math.abs(x)>Math.abs(y)*1.25){suppress.current=Date.now()+500;step(x<0?1:-1);}};
 const open=()=>{if(Date.now()<suppress.current)return;dialog.current?.showModal();};
 if(!getPortfolioPrimary(product))return null;
 if(!selected)return <section className="mlz-portfolio" id={embedded?undefined:"produktove-portfolio"} aria-label="Produktová galerie"><p className="mlz-portfolio-eyebrow">Vybrané provedení · {variant}</p><h2>Samostatný pohled připravujeme.</h2><p>Odpovídající snímek zatím není ověřen. Nezobrazujeme za něj jiný model.</p></section>;
 const close=()=>dialog.current?.close();
 const ratio=ratios[selected.url]|| (selected.kind==='studio'?1:1.5);
 const learn=e=>{const img=e.currentTarget;if(img.naturalWidth&&img.naturalHeight){const r=Math.max(.35,Math.min(3.2,img.naturalWidth/img.naturalHeight));setRatios(old=>old[selected.url]===r?old:{...old,[selected.url]:r});}};
 const countLabel=`${String(index+1).padStart(2,'0')} / ${String(count).padStart(2,'0')}`;
 return <section className={"mlz-portfolio"+(embedded?" mlz-portfolio-embedded":"")} id={embedded?undefined:"produktove-portfolio"} aria-labelledby={embedded?undefined:id} aria-label={embedded?"Galerie tvaru produktu "+product.name:undefined} data-no-scroll-motion>
   {!embedded&&<div className="mlz-portfolio-head"><div><p className="mlz-portfolio-eyebrow">Produktové portfolio · {product.name}</p><h2 id={id}>Produkt zblízka.</h2></div><p>{variant?<><strong>Vybrané provedení: {variant}.</strong> Přesný pohled zobrazíme jen je-li přiřazený; ostatní snímky jsou označené jako podklady řady.</>:<>Prohlédněte si vybrané pohledy a dostupné detaily mlžítka. Náhledy nejsou výkresy ani potvrzením výbavy konkrétní varianty.</>}</p></div>}
   <div className="mlz-portfolio-layout">
     {groups.length>2&&<div className="mlz-portfolio-types" role="group" aria-label="Typ pohledu">
      {groups.map(group=><button type="button" key={group} aria-pressed={currentFilter===group} onClick={()=>chooseFilter(group)}>{PORTFOLIO_GROUP_LABELS[group]}</button>)}
     </div>}
     {cropAvailable&&<div className="mlz-portfolio-crop-modes" role="group" aria-label="Zobrazení stejného katalogového snímku"><button type="button" aria-pressed={!crop} onClick={()=>setCrop(false)}>Celý tvar</button><button type="button" aria-pressed={crop} onClick={()=>setCrop(true)}>Výřez ohybu</button></div>}
     <figure className={"mlz-portfolio-stage mlz-stage-"+selected.kind+(cropAvailable&&crop?" is-design-crop":"")}>
      <div className="mlz-portfolio-image-wrap"><button ref={trigger} className="mlz-portfolio-open" style={{'--portfolio-aspect':embedded?1.18:ratio}} type="button" onClick={open} onPointerDown={touchStart} onPointerUp={touchEnd} onPointerCancel={()=>{pointer.current=null}} onKeyDown={key} aria-label={'Zvětšit: '+shortLabel(selected)}>
       <PortfolioImage key={selected.url} item={selected} alt={product.name+' · '+selected.label} className="mlz-portfolio-main-image" sizes="(min-width:1024px) 920px, 100vw" onLoad={learn}/>
       <span className="mlz-portfolio-counter" aria-hidden="true">{countLabel}</span><span className="mlz-portfolio-zoom"><Maximize2 size={18}/><span>Zvětšit</span></span>
      </button>
      {count>1&&<div className="mlz-portfolio-stage-nav" role="group" aria-label="Přímé listování galerií" onKeyDown={key}>
        <button type="button" className="mlz-portfolio-stage-arrow is-prev" aria-label="Předchozí pohled" onClick={()=>step(-1)}><ChevronLeft size={24} aria-hidden="true"/></button>
        <button type="button" className="mlz-portfolio-stage-arrow is-next" aria-label="Další pohled" onClick={()=>step(1)}><ChevronRight size={24} aria-hidden="true"/></button>
      </div>}
      </div>
      <figcaption aria-live="polite"><span className="sr-only">Pohled {index+1} z {count}</span><strong>{shortLabel(selected)}</strong><span className="mlz-portfolio-kind">{PORTFOLIO_GROUP_LABELS[getPortfolioMediaGroup(selected)]}</span>{selected.caption&&<p>{selected.caption}</p>}{cropAvailable&&crop&&<p>Zvětšený výřez stejného katalogového snímku. Nejde o nový pohled ani technický detail trysky.</p>}</figcaption>
     </figure>
     {count>1&&<div className="mlz-portfolio-controls" onKeyDown={key}>
       <button className="mlz-portfolio-arrow" type="button" aria-label="Předchozí náhled" onClick={()=>step(-1)}><ChevronLeft size={20}/></button>
       <div ref={strip} className="mlz-portfolio-thumbs" role="group" aria-label={`Produktové náhledy, celkem ${count}`}>{entries.map((item,i)=><button type="button" key={item.url} className={'mlz-portfolio-thumb is-'+item.kind} aria-pressed={i===index} aria-label={`Pohled ${i+1} z ${count}: ${item.label}`} onClick={()=>setIndex(i)}><PortfolioImage key={item.url} item={item} alt="" className="mlz-portfolio-thumb-image" sizes="80px"/></button>)}</div>
       <button className="mlz-portfolio-arrow" type="button" aria-label="Další náhled" onClick={()=>step(1)}><ChevronRight size={20}/></button>
     </div>}
   </div>
   <dialog ref={dialog} className="mlz-portfolio-dialog" onClose={()=>trigger.current?.focus({preventScroll:true})} onKeyDown={key} aria-label={'Zvětšený náhled '+product.name}>
     <div className="mlz-portfolio-dialog-head"><p>{product.name} · {shortLabel(selected)}</p><button type="button" aria-label="Zavřít" onClick={close}><X size={25}/></button></div><div className="mlz-portfolio-dialog-media" onPointerDown={touchStart} onPointerUp={touchEnd} onPointerCancel={()=>{pointer.current=null}}><PortfolioImage key={selected.url} item={selected} alt={selected.label} className="mlz-portfolio-dialog-image" sizes="100vw"/></div>{selected.caption&&<p>{selected.caption}</p>}{count>1&&<div className="mlz-portfolio-pager"><button type="button" onClick={()=>step(-1)} aria-label="Předchozí"><ChevronLeft size={22}/></button><span>{countLabel}</span><button type="button" onClick={()=>step(1)} aria-label="Další"><ChevronRight size={22}/></button></div>}
   </dialog>
 </section>;
}
