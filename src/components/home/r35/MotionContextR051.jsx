import React,{useState,useRef} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
const data=[
 {name:'Města a náměstí',text:'Architektonické osvěžení na místech, kde se lidé zastavují.',to:'/mlzitka-pro-mesta-obce',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/0266ce8f72acce3e582674b0609b7a0d_MLZ_R051_PUBLIC_JICIN_HERO_POSTER_1920x1080.webp',wide:true},
 {name:'Parky a zahrady',text:'Jemná mlha a zeleň v pobytovém prostoru.',to:'/rezidencni-mlzeni',poster:'/media/optimized/e7593e68f_realizace-IMG_5072.webp'},
 {name:'Náměstí a akce',text:'Samostatně stojící třínohé řešení pro otevřenou plochu.',to:'/produkt/teepee',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp',wide:true},
];
export default function MotionContextR051(){
 const [active,setActive]=useState(0);const rail=useRef(null);const item=data[active];
 function keys(e,i){if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();let j=(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:2))%data.length;setActive(j);requestAnimationFrame(()=>rail.current?.children[j]?.focus())}
 return <section className="r051-context r051-section" aria-labelledby="r051-context-title" data-no-scroll-motion><div className="r051-wrap">
 <div className="r051-head"><div><p className="r051-kicker">03 / Prostor a potřeby</p><h2 id="r051-context-title" data-r051-reveal>Váš prostor.<br/>Vaše léto.</h2></div><p>Jeden výrobek, nebo promyšlená sestava. Začněte charakterem místa a ověřte si, kam se může vodní mlha nést.</p></div>
 <div className="r051-context-media" role="tabpanel" id="r051-context-panel" aria-labelledby={'r051-context-tab-'+active}><img className={item.wide?'wide':''} src={item.poster} alt={'Skutečný záběr pro inspiraci: '+item.name} key={item.poster} loading="lazy"/><div><p className="r051-kicker">Inspirace z reálných záběrů</p><h3>{item.name}</h3><p>{item.text}</p><Link to={item.to} className="r051-cta">Prohlédnout řešení <ArrowRight size={18}/></Link></div></div>
 <div ref={rail} role="tablist" aria-label="Výběr prostoru" className="r051-context-tabs">{data.map((x,i)=><button role="tab" id={'r051-context-tab-'+i} aria-controls="r051-context-panel" aria-selected={i===active} tabIndex={i===active?0:-1} key={x.name} type="button" onClick={()=>setActive(i)} onKeyDown={e=>keys(e,i)}>{x.name}</button>)}</div>
 <div className="r051-bottom"><a className="r051-textlink" href="/aplikace/mlha-ve-vetru.html#vitr">Simulátor mlhy <ArrowRight size={17}/></a><Link to="/poptavka" className="r051-cta">Plánovat projekt <ArrowRight size={18}/></Link></div></div></section>
}
