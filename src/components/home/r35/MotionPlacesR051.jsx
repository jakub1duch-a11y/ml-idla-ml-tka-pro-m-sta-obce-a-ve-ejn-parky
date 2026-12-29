import React,{useState,useRef} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {REAL_PLACES} from '@/components/home/r35/homeFilmData';
const places=REAL_PLACES.filter(p=>p.id!=='siskova').map(p=>p.id==='nemojov'?{...p,poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp'}:p.id==='jicin'?{...p,poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/0266ce8f72acce3e582674b0609b7a0d_MLZ_R051_PUBLIC_JICIN_HERO_POSTER_1920x1080.webp'}:p);
export default function MotionPlacesR051(){
 const [active,setActive]=useState(0);const rail=useRef(null);const place=places[active];const section=useRef(null);
 function choose(i,focus=false){setActive(i);if(focus)requestAnimationFrame(()=>rail.current?.children[i]?.focus())}
 function keys(e,i){let j;if(['ArrowRight','ArrowDown'].includes(e.key))j=(i+1)%places.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))j=(i+places.length-1)%places.length;else return;e.preventDefault();choose(j,true)}
 return <section ref={section} className="r051-places r051-section" id="pribeh-realizaci" aria-labelledby="r051-places-title" data-r051-pointer data-no-scroll-motion>
  <div className="r051-contour" aria-hidden="true" data-r051-contour/>
  <div className="r051-wrap"><div className="r051-head"><div><p className="r051-kicker">02 / Skutečné realizace</p><h2 id="r051-places-title" data-r051-reveal>Místa, kde už<br/>mlha osvěžuje.</h2></div><Link className="r051-textlink" to="/reference">Všechny realizace <ArrowRight size={17}/></Link></div>
  <div className="r051-reference-grid"><figure className="r051-reference-image"><img key={place.poster} src={place.poster} alt={'Skutečná realizace · '+place.place} loading="lazy" decoding="async"/></figure><div><div className="r051-place-list" role="tablist" aria-label="Vybrat realizaci" ref={rail}>{places.map((p,i)=><button key={p.id} type="button" role="tab" id={'r051-place-tab-'+i} aria-selected={active===i} aria-controls="r051-place-detail" tabIndex={active===i?0:-1} onClick={()=>choose(i)} onKeyDown={e=>keys(e,i)}><small>{String(i+1).padStart(2,'0')}</small>{p.place}<ArrowRight size={17}/></button>)}</div><div role="tabpanel" id="r051-place-detail" aria-labelledby={'r051-place-tab-'+active} className="r051-detail"><h3>{place.place}</h3><p>{place.text}</p><Link className="r051-textlink" to={place.to}>Prohlédnout detail <ArrowRight size={17}/></Link></div></div></div>
  <div className="r051-bottom"><p>Máte vlastní místo? Pošlete fotografii a pár slov. Navrhneme tvar i umístění.</p><Link className="r051-cta" to="/poptavka">Navrhnout řešení <ArrowRight size={18}/></Link></div></div>
 </section>
}
