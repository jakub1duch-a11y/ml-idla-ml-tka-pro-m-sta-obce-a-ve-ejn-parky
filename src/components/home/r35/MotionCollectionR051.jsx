import React,{useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {FILM_PRODUCTS} from '@/components/home/r35/homeFilmData';
const TEE='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp';
const garden='/media/optimized/e7593e68f_realizace-IMG_5072.webp';
const safer=FILM_PRODUCTS.map(p=>p.name==='BENDY'?{...p,name:'BENDY Radius',line:'Oblouk pro města i zahrady',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/0266ce8f72acce3e582674b0609b7a0d_MLZ_R051_PUBLIC_JICIN_HERO_POSTER_1920x1080.webp'}:p.name==='TEEPEE'?{...p,name:'TÝPÍ',poster:TEE,origin:'Skutečná realizace · NMNM'}:p.name==='LINEA'?{...p,poster:garden,origin:'Skutečný kontext zahrady · BENDY a LINEA',line:'Sloupkové mlžítko v zahradním prostoru'}:/^(MRAK|STÉBLO|KRUH|GATE|KATALOG)$/.test(p.name)?{...p,poster:null,origin:'Provedení a fotografie v detailu produktu'}:p);
export default function MotionCollectionR051(){
 const [active,setActive]=useState(0);const rail=useRef(null);const product=safer[active];
 const select=(index,focus=false)=>{setActive(index);if(focus)requestAnimationFrame(()=>rail.current?.children[index]?.focus())};
 function keys(e,index){let j;if(['ArrowDown','ArrowRight'].includes(e.key))j=(index+1)%safer.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))j=(index+safer.length-1)%safer.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=safer.length-1;else return;e.preventDefault();select(j,true)}
 return <section id="h35-produkty" className="r051-collection r051-section" aria-labelledby="r051-collection-title" data-no-scroll-motion>
  <div className="r051-wrap"><div className="r051-head"><div><p className="r051-kicker">01 / Produktové kolekce</p><h2 id="r051-collection-title" data-r051-reveal>Každé místo.<br/>Jiný tvar.</h2></div><p>Devět řad pro různá prostředí. Prohlédněte si jednotlivé tvary a vyberte si ten správný pro váš prostor.</p></div>
  <div className="r051-collection-grid"><div ref={rail} role="tablist" aria-label="Produktové řady" className="r051-rail">{safer.map((p,i)=><button type="button" role="tab" id={'r051-product-tab-'+i} aria-controls="r051-product-panel" aria-selected={active===i} tabIndex={active===i?0:-1} key={p.to} onClick={()=>select(i)} onKeyDown={e=>keys(e,i)}><small>{String(i+1).padStart(2,'0')}</small><strong>{p.name==='KATALOG'?'Všechny produkty':p.name}</strong><ArrowRight size={17}/></button>)}</div>
  <article id="r051-product-panel" role="tabpanel" aria-labelledby={'r051-product-tab-'+active} className="r051-panel">
  <div className="r051-panel-image">{product.poster?<img src={product.poster} alt={product.origin} loading="lazy" decoding="async" key={product.poster}/>:<div className="r051-quiet"><span>{product.name==='KATALOG'?'KATALOG':'Detail produktu'}</span><strong>{product.name==='KATALOG'?'Všechny tvary':product.name}</strong></div>}</div><div className="r051-panel-copy"><div><small>{product.origin}</small><h3>{product.name==='KATALOG'?'Všechny produkty':product.name}</h3><p>{product.line}</p></div><Link to={product.to} className="r051-cta">{product.cta||'Prohlédnout produkt'} <ArrowRight size={18}/></Link></div></article></div>
  <div className="r051-extra"><span>Atelier a tvarové prvky</span><Link to="/produkt/ostrev-city">Objevit OSTŘEV <ArrowRight size={17}/></Link></div></div>
 </section>
}
