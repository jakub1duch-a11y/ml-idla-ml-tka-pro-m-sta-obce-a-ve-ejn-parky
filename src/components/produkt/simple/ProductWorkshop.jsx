import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import './ProductSalesStory.css';
const WORKSHOP=Object.freeze([
 {url:'/media/workshop-r01/01_CNC_REAL_1600x900.webp',width:1600,height:900,title:'Tvar vzniká přesností.',label:'01 / OHÝBÁNÍ TRUBEK',text:'Skutečný detail ohýbacího zařízení z dílny HolmTec.',alt:'Upínací a ohýbací zařízení pro výrobu trubkových dílů v dílně HolmTec'},
 {url:'/media/workshop-r01/02_SVAROVANI_REAL_FRAME2-5s_1080x608.webp',width:1080,height:608,title:'Každý spoj má smysl.',label:'02 / SVAŘOVÁNÍ',text:'Záběr svařování nerezového trubkového dílu.',alt:'Svářeč s ochrannou kuklou a rukavicemi při práci na nerezové trubce'},
 {url:'/media/workshop-r01/03_TVAR_NEREZU_REAL_1024x576.webp',width:1024,height:576,title:'Charakter skutečného nerezu.',label:'03 / TVAR A POVRCH',text:'Pohled na ohnutý nerezový prvek v dílně.',alt:'Skutečný ohnutý nerezový díl se saténovým povrchem v dílně'}
]);
export default function ProductWorkshop({product}){
 if(product.slug==='mlzici-tryska')return null;
 return <section className="mlz-sales-workshop" id="vyroba" aria-labelledby="mlz-sales-workshop-title">
 <header><div><span className="mlz-sales-eyebrow"><i/> 04 / VÝROBNÍ ZÁZEMÍ HOLMTEC</span><h2 id="mlz-sales-workshop-title">Od trubky<br/>k vlastnímu tvaru.</h2></div><p>Za designem mlžítek stojí skutečná dílna a práce s kovem. Tři autentické pohledy na naše výrobní zázemí; nejsou záznamem výroby právě této varianty.</p></header>
 <div className="mlz-sales-workshop-strips">{WORKSHOP.map(item=><figure key={item.url} className="mlz-sales-workshop-figure"><div className="mlz-sales-workshop-frame"><img src={item.url} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async"/></div><figcaption><span>{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></figcaption></figure>)}</div>
 <footer><span>Dokumentární podklady · pouze výřez a optimalizace</span><Link to="/blog#jak-pracujeme">Poznat naši práci <ArrowRight size={17}/></Link></footer>
 </section>;
}
