import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight} from 'lucide-react';
import {getProductDetailConfig} from '@/lib/productDetailConfig';
import {getLine} from '@/lib/productFamilies';
import {getPortfolioPrimary} from '@/lib/productPortfolio.mjs';
import {AURA_MEDIA,SMART_STORY,getNozzleStory} from '@/lib/productTechnologyMedia.mjs';
import {getProductPageMedia} from '@/lib/productPageMedia';
import {getProductDesignHero} from '@/lib/productDesignHero';
import {isProductMediaAllowed} from '@/lib/productMediaGuard';
import {responsiveProductSrcSet} from '@/lib/responsiveProductMedia';
import {JICIN_WIDE,GARDEN_WIDE,LINEA_DETAIL,TEEPEE_WIDE} from '@/lib/verifiedProductMotion';
import ProductPortfolio from './ProductPortfolio';
import './ProductSalesStory.css';

// Revised product page: the visitor sees the purpose and the form first. The exact
// selected SKU remains in the configuration area; no family asset is a SKU proof.
const CONTEXT={
  teepee:{url:TEEPEE_WIDE.poster,label:'Realizace · Nové Město na Moravě; rodina TEEPEE, varianta nepotvrzena',title:'Osvěžení uprostřed letního dění.',text:'Trojnožka přirozeně vymezuje prostor, kam se mohou návštěvníci přijít osvěžit. Hodí se pro letní akce, náměstí i pobytové zóny. Umístění a stabilitu navrhneme podle konkrétního povrchu.'},
  'mlzitko-bendy':{url:JICIN_WIDE.poster,label:'Realizace · Valdštejnovo náměstí, Jičín',title:'Svěžest, která ladí s městem.',text:'Jeden plynulý ohyb, výrazný tvar a jemná vodní mlha. BENDY lze navrhnout pro různé pěší a pobytové prostory.'},
  'linea-mlzitko':{url:LINEA_DETAIL.wide,label:'Skutečný detail v rodinné zahradě',title:'Čistá linie mezi zelení.',text:'Štíhlý sloup doplňuje architekturu i zeleň. Volbu provedení, rozmístění a nastavení mlžení řešíme pro dané místo.'},
  'mlzny-mrak-1414':{url:'/media/reference-stills/r02/mrak-related-1.webp',portrait:true,label:'Zahradní realizace · MRAK 1414, celý dokumentární pohled',title:'Jemný oblak v zahradě.',text:'Organická silueta se stává součástí pobytového prostoru. Provoz mlžení přizpůsobíme podmínkám lokality.'},
  'mlzitko-kruh':{url:'/media/portfolio-r01/kruh-namesti-navrh.webp',label:'Návrhová vizualizace · nikoli realizace',title:'Průchod, který osvěží.',text:'Kruhová forma může vytvořit přirozený mlžný bod na pěší trase nebo v pobytové zóně. Přesné provedení stanovíme podle projektu.'},
};
const DESIGN_WORDS={
  teepee:['Tři nohy. Jedna lehká silueta.','Samostatně stojící nerezová trojnožka s rameny rozevřenými nad prostorem. Dvě katalogová provedení umožňují zvolit vhodný tvar a osazení trysek.'],
  bendy:['Jeden souvislý ohyb.','Charakteristická oblouková geometrie vynikne samostatně i v promyšleném rozmístění více prvků.'],
  steblo:['Tvar inspirovaný přírodou.','Organická nerezová linie doplňuje zeleni i architekturu bez rušivých technických prvků.'],
  mrak:['Organický tvar. Vodní opar.','Mlžná skulptura spojuje prostorový charakter s jemným vodním mlžením. Přesný tvar se řídí konkrétním provedením.'],
  linea:['Méně prvků. Čistší prostor.','Vertikální forma doplňuje architekturu, aniž by dominovala okolí.'],
  kruh:['Kruh jako orientační bod.','Výrazná geometrie označuje průchod a propojuje funkci s architektonickým detailem.'],
  gate:['Architektura ve tvaru průchodu.','Tvar brány volíme podle šířky trasy a prostoru pro návštěvníky.'],
  aura:['Čistý kruh. Lehká linie.','Mlžítko AURA spojuje štíhlou nerezovou konstrukci s kruhovou hlavicí. Vybírejte mezi provedeními AURA 700 a AURA 900; skutečný tvar a osazení potvrzuje konkrétní varianta.'],
  lizatko:['Hravá silueta.','Kruhový motiv je výrazným orientačním prvkem v návrhu pobytové zóny.'],
  yarmist:['Výrazná silueta Y.','Dvě provedení profilu umožňují přizpůsobit tvar architektonickému zadání.'],
};
const verifiedContext=product=>{
 const known=CONTEXT[product.slug];if(known)return known;
 const design=getProductDesignHero(product.slug);
 if(design&&isProductMediaAllowed(product,design))return {url:design,label:'Návrhová vizualizace · provedení dle projektu',title:getProductDetailConfig(product).tagline,text:getProductDetailConfig(product).intro};
 return null;
};
function SalesImage({url,alt,label,priority=false,contain=false,ringCrop=false,srcSet}){
 const [failed,setFailed]=useState(false);
 return <figure className={'mlz-sales-image '+(contain?'is-contained':'is-context')+(ringCrop?' is-aura-ring':'')}>
  <div className="mlz-sales-image-frame">{url&&!failed?<img src={url} alt={alt} srcSet={srcSet||responsiveProductSrcSet(url)} sizes="(min-width:1000px) 65vw,100vw" loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async" onError={()=>setFailed(true)}/>:<div className="mlz-sales-image-missing">Produktový náhled připravujeme.</div>}</div>
  {label&&<figcaption>{label}</figcaption>}
 </figure>;
}
export function ProductSalesHero({product,onInquiry,onConfigure}) {
 const studio=getPortfolioPrimary(product),context=verifiedContext(product),cfg=getProductDetailConfig(product),line=getLine(product);
 const source=product.slug==='aura-mlzitko'?{url:AURA_MEDIA.studio,label:'AURA 700 · ověřený katalogový pohled'}:(context||studio||{url:getProductPageMedia(product).scene,label:'Produktový náhled'});
 const lead=product.short_description||cfg.intro;
 const tagline=product.slug==='mlzici-tryska'?'Jemná mlha začíná u trysky.':context?.title||cfg.tagline;
 const contextHero=Boolean(context&&product.slug!=='aura-mlzitko');
 return <section id="prehled" className={"mlz-sales-hero mlz-hero-r17 "+(contextHero?(context?.portrait?"mlz-hero-portrait":"mlz-hero-cinematic"):"mlz-hero-studio")} aria-labelledby="mlz-sales-title">
  <div className="mlz-sales-hero-copy"><span className="mlz-sales-eyebrow"><i/> MLŽIDLA / {line.label}</span><h1 id="mlz-sales-title">{product.name}</h1><p className="mlz-sales-tagline">{tagline}</p>{lead&&<p className="mlz-sales-lead">{lead}</p>}
   <div className="mlz-sales-actions"><button className="mlz-sales-button" onClick={onInquiry} type="button">Poptat řešení <ArrowRight size={19}/></button><a href="#mlz-predstaveni" className="mlz-sales-textlink">Poznat produkt <ArrowDown size={17}/></a>{onConfigure&&<button type="button" className="mlz-sales-textlink" onClick={onConfigure}>Vybrat provedení</button>}</div>
   <p className="mlz-sales-small">Provedení a způsob řízení zvolíme podle projektu.</p>
  </div>
  <SalesImage key={source?.url} priority url={source?.url} alt={product.name+' · '+(source?.label||'produktový náhled')} label={source?.label} contain={Boolean(context?.portrait)||((product.slug==='aura-mlzitko'||!context)&&studio?.kind!=='context')}/>
 </section>;
}
export function ProductSalesChapters({product,onInquiry}) {
 const studio=getPortfolioPrimary(product),cfg=getProductDetailConfig(product),line=getLine(product),isNozzle=product.slug==='mlzici-tryska';
 const design=DESIGN_WORDS[product.slug==='teepee'?'teepee':line.key]||[line.tagline||'Tvar a účel.',product.short_description||cfg.intro];
 const features=[['Materiál',product.material],['Provozní tlak',product.pressure],['Velikost kapek',product.micron_size]].filter(([,v])=>v);
 // Only the explicit exact-product context or approved studio source drives this story.
 const extra=product.slug==='aura-mlzitko'?{url:AURA_MEDIA.operation,label:AURA_MEDIA.operationLabel,contain:true}:product.slug==='mlzitko-bendy'?{url:GARDEN_WIDE.poster,label:'Skutečný záběr · BENDY a LINEA v zahradě'}:product.slug==='teepee'?{url:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1d68590463f681bd2a7c0db3c07e79f0_teepee-nmnm-mist.webp',label:'Skutečné mlžení · Nové Město na Moravě, bez určení varianty'}:null;
 return <div id="mlz-predstaveni" className="mlz-sales-chapters">
  <article className="mlz-sales-chapter mlz-sales-shape" data-sales-chapter="design">
   <div className="mlz-sales-copy"><span className="mlz-sales-eyebrow"><i/> 01 / DESIGN A TVAR</span><h2>{design[0]}</h2><p>{design[1]}</p>{features.length>0&&<dl className="mlz-sales-facts">{features.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div>
   <div className="mlz-sales-design-gallery">{studio?<ProductPortfolio key={product.slug} product={product} embedded/>:<SalesImage key={studio?.url} url={studio?.url||getProductPageMedia(product).scene} alt={product.name+' · celý tvar'} label={studio?.label||'Produktový náhled'} contain/>}<a href="#produktove-portfolio" className="mlz-sales-inline">Zobrazit portfolio a vybrané provedení <ArrowRight size={17}/></a></div>
  </article>
  {!isNozzle&&<article className={'mlz-sales-chapter mlz-sales-use'+(product.slug==='aura-mlzitko'?' mlz-sales-dark':'')} data-sales-chapter="use">
   {extra?<SalesImage key={extra.url} url={extra.url} alt={product.name+' · v prostoru'} label={extra.label} contain={extra.contain}/>:<div className="mlz-sales-graphic"><span className="mlz-sales-graphic-mist" aria-hidden="true"/><span className="mlz-sales-graphic-lines" aria-hidden="true"/><span className="mlz-sales-graphic-caption">PRINCIP MLŽENÍ / NÁZORNÉ SCHÉMA</span><dl className="mlz-sales-diagram"><div><dt>01 / Voda</dt><dd>Přívod podle konfigurace.</dd></div><div><dt>02 / Trysky</dt><dd>Rozptyl jemných kapek.</dd></div><div><dt>03 / Vzduch</dt><dd>Proudění, teplota a vlhkost.</dd></div></dl></div>}
   <div className="mlz-sales-copy"><span className="mlz-sales-eyebrow"><i/> 02 / ZÁŽITEK A PROVOZ</span><h2>{product.slug==='aura-mlzitko'?<>Kruh ve skutečném<br/>provozu.</>:<>Jemná mlha.<br/>Příjemnější místo.</>}</h2><p>{product.slug==='aura-mlzitko'?'Skutečný záběr závěsné AURY ukazuje jemné mlžení v konkrétním prostoru. Nejde o potvrzení varianty 700 nebo 900. Pro stojanové provedení zůstává samostatný katalogový pohled.':product.slug==='teepee'? 'V horkém letním dni může jemný vodní aerosol zpříjemnit pobyt návštěvníků. Jak se rozptyluje, závisí na větru, teplotě, vlhkosti a nastavení provozu.': 'Jemný vodní aerosol se rozptyluje v okolním vzduchu. Vhodné umístění a nastavení pomáhají vytvořit příjemnější pobytovou zónu podle skutečných podmínek.'}</p><div className="mlz-sales-usecases">{cfg.useCases.slice(0,4).map(s=><span key={s}>{s}</span>)}</div><Link to="/mlha-ve-vetru" className="mlz-sales-inline">Jak se chová mlha ve větru <ArrowRight size={17}/></Link></div>
  </article>}
  {!isNozzle&&<ProductNozzleStory product={product}/>}
  {!isNozzle&&<ProductSmartStory product={product}/>}
  {!isNozzle&&<article className="mlz-sales-control" data-sales-chapter="planning"><div><span className="mlz-sales-eyebrow"><i/> 05 / NÁVRH PRO VAŠE MÍSTO</span><h2>Vy rozhodnete, kde.<br/>My pomůžeme s řešením.</h2></div><div><p>Fotografie místa, dostupný přívod vody a plánovaný způsob využití nám pomohou doporučit vhodné provedení i způsob řízení. Volitelné chytré ovládání lze zvolit podle konkrétního projektu.</p><button className="mlz-sales-outline" type="button" onClick={onInquiry}>Probrat můj projekt <ArrowRight size={18}/></button></div></article>}
 </div>;
}

// Supplementary content mounts only after a visitor chooses to inspect it.
export function ProductSupplement({title,subtitle,children}){
 const [open,setOpen]=useState(false);
 return <details className="mlz-sales-supplement" onToggle={e=>setOpen(e.currentTarget.open)}><summary><span><strong>{title}</strong><small>{subtitle}</small></span><span className="mlz-sales-supplement-icon" aria-hidden="true">{open?'−':'+'}</span></summary>{open&&<div>{children}</div>}</details>;
}

function ProductNozzleStory({product}){
 const detail=getNozzleStory(product);
 if(!detail)return <article className="mlz-sales-control" data-sales-chapter="nozzle-info"><div><span className="mlz-sales-eyebrow"><i/> 03 / TECHNOLOGIE MLŽENÍ</span><h2>Trysky podle provedení.</h2></div><div><p>Detail trysky tohoto modelu zatím nemáme samostatně doložený. Typ, počet a polohu trysek upřesníme při výběru provedení.</p><Link to="/produkt/mlzici-tryska" className="mlz-sales-inline">Jak funguje mlžicí tryska <ArrowRight size={17}/></Link></div></article>;
 return <article className="mlz-sales-chapter mlz-sales-nozzle" data-sales-chapter="nozzle"><div className="mlz-sales-copy"><span className="mlz-sales-eyebrow"><i/> 03 / TECHNOLOGIE MLŽENÍ</span><h2>Malá tryska.<br/>Jemná vodní mlha.</h2><p>{detail.caption} Typ, počet a poloha trysek se řídí zvoleným provedením a technickými podklady.</p><Link to="/produkt/mlzici-tryska" className="mlz-sales-inline">Prohlédnout mlžicí trysku <ArrowRight size={17}/></Link></div><SalesImage key={detail.url} url={detail.url} srcSet={detail.srcSet} alt={detail.label} label={detail.label} contain/></article>;
}
function ProductSmartStory({product}){return <article className="mlz-sales-chapter mlz-sales-use mlz-sales-dark mlz-sales-smart" data-sales-chapter="smart"><SalesImage url={SMART_STORY.url} alt="Ilustrační scéna: mobil v ruce a aktivní vodní mlha v zahradě" label={SMART_STORY.label}/><div className="mlz-sales-copy"><span className="mlz-sales-eyebrow"><i/> 04 / VOLITELNÉ SMART ŘÍZENÍ</span><h2>Ovládání v ruce.<br/>Mlha podle potřeby.</h2><p>Podle vhodné konfigurace lze mlžení doplnit o chytré řízení, například časové intervaly nebo vzdálené ovládání. Konkrétní jednotku a funkce zvolíme podle provozu a místa.</p><Link to="/smart-ovladani" className="mlz-sales-inline">Poznat možnosti SMART <ArrowRight size={17}/></Link></div></article>}
