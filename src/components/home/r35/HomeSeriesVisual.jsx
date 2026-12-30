import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function SeriesImage({media, name, onReady, decorative=false, eager=false}) {
  const [failed,setFailed]=useState(false);
  const [missing,setMissing]=useState(false);
  const selected=failed?media.fallback:media;
  if(missing||!selected?.src) return <div className="h35-series-missing" role={decorative?undefined:'img'} aria-label={decorative?undefined:name+': náhled není dostupný'}>{name}</div>;
  return <img src={selected.src} width={selected.width} height={selected.height}
    alt={decorative?'':name+' – '+selected.origin} loading={eager?'eager':'lazy'} decoding="async"
    onLoad={()=>onReady?.(selected)} onError={()=>{if(!failed&&media.fallback?.src){setFailed(true);}else{setMissing(true);onReady?.({...selected,origin:'Náhled není dostupný'});}}}
    className={'h35-series-photo'+(selected.kind==='studio'?' is-studio':'')}/>;
}

export default function HomeSeriesVisual({items,position,near}) {
  const [ready,setReady]=useState({});
  const {index,next,mix}=position;
  const a=items[index], b=items[next];
  const mark=(src,media)=>setReady(prev=>prev[src]===media.origin?prev:{...prev,[src]:media.origin});
  const visibleMix=ready[b.media.src]?mix:0;
  const caption=visibleMix>=.5?b:a;
  const product=caption;
  const ordinal=String((visibleMix>=.5?next:index)+1).padStart(2,'0');
  return <figure className="h35-series-visual" aria-label="Náhled produktové řady">
    <div className="h35-series-aperture">
      <div className="h35-series-layer" key={a.media.src}><SeriesImage key={a.media.src} media={a.media} name={a.name} decorative eager={near} onReady={m=>mark(a.media.src,m)}/></div>
      {next!==index&&<div className="h35-series-layer h35-series-layer-next" key={b.media.src} style={{clipPath:'inset(0 0 0 '+(100-visibleMix*100)+'%)'}}><SeriesImage key={b.media.src} media={b.media} name={b.name} decorative eager={near} onReady={m=>mark(b.media.src,m)}/></div>}
      {visibleMix>0&&visibleMix<1&&<div className="h35-series-cut" style={{left:(100-visibleMix*100)+'%'}} aria-hidden="true"/>}
    </div>
    <figcaption className="h35-series-caption">
      <div><span className="h35-series-code">{ordinal} / 09</span><strong>{product.name}</strong><small>{ready[caption.media.src]||caption.media.origin}</small></div>
      <Link to={product.to} className="h35-series-open">Detail řady <ArrowUpRight size={18} aria-hidden="true"/></Link>
    </figcaption>
    <div className="h35-series-progress" aria-hidden="true"><i style={{transform:'scaleX('+((index+(next===index?0:mix)+1)/items.length)+')'}}/></div>
  </figure>;
}
