import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,ChevronLeft,ChevronRight} from 'lucide-react';
import {useReducedMotion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {setSEO} from '@/lib/seo';
import {JOURNEY_SEO,JOURNEY_LINKS} from '@/lib/editorialJourney';
import ContextLinks from '@/components/common/ContextLinks';
import StoryWaypoints from '@/components/common/StoryWaypoints';
const MIST_CHAPTERS=[{id:'mist-model',label:'Model proudění'},{id:'mist-next',label:'Návrh pro váš prostor'}];
import '@/styles/editorial-journey.css';

const MEDIA='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const IMAGES={gate:MEDIA+'9f27dc9cf_hero_steblo_gate_desktop_20261101.webp',mrak:MEDIA+'e88fa9954_mrak_desktop.webp',circle:MEDIA+'bb98ea004_kruh_gate_hero_desktop.webp'};
const scenarios=[
  {name:'Město a obec',detail:'Náměstí, pěší trasa, pobytové místo',path:'/mlzitka-pro-mesta-obce',image:IMAGES.gate},
  {name:'Zahrada a terasa',detail:'Soukromý prostor, posezení a zeleň',path:'/rezidencni-mlzeni',image:IMAGES.mrak},
  {name:'Architektonický projekt',detail:'Návrh prostoru a technické podklady',path:'/kategorie/architekti',image:IMAGES.circle},
  {name:'Komerční areál',detail:'Hotel, restaurace, sport a návštěvníci',path:'/kategorie/komercni',image:IMAGES.gate}
];
function usePageSEO(key){useEffect(()=>setSEO(JOURNEY_SEO[key]),[key]);}
function Hero({eyebrow,title,description,image,children,preview,photoCaption}){
  const root=useRef(null);const reduced=useReducedMotion();
  useEffect(()=>{
    if(reduced!==false||!root.current)return;
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)',()=>{
      const ctx=gsap.context(()=>{const photo=root.current.querySelector('[data-journey-camera]');if(photo)gsap.fromTo(photo,{scale:1.04,yPercent:0},{scale:1.13,yPercent:2,ease:'none',scrollTrigger:{trigger:root.current,start:'top top',end:'bottom top',scrub:.8}});},root);
      return ()=>ctx.revert();
    });
    return ()=>media.revert();
  },[reduced,image]);
  return <section ref={root} className={'journey-hero '+(image?'journey-hero-photo':'')+(preview?' journey-hero-with-preview':'')} data-no-scroll-motion>
    {image&&<><img data-journey-camera src={image} alt="" decoding="async" fetchPriority="high"/><div className="journey-vignette" aria-hidden="true"/></>}
    <div className="journey-shell journey-hero-copy"><p className="journey-kicker">{eyebrow}</p><h1>{title}</h1><p>{description}</p>{children}</div>
    {preview&&<figure className="journey-hero-preview"><img src={preview.src} alt={preview.alt} loading="eager" decoding="async"/><figcaption>{preview.caption}</figcaption></figure>}
    {image&&<span className="journey-photo-caption">{photoCaption || 'Produktová vizualizace · podobu pro konkrétní projekt ověřuje projektová dokumentace'}</span>}
  </section>;
}
const links=keys=>keys.map(k=>JOURNEY_LINKS[k]);
function Cta({to,children,secondary=false}){return <Link className={'journey-cta '+(secondary?'journey-cta-secondary':'')} to={to}>{children}<ArrowRight size={17} aria-hidden="true"/></Link>}

export function ProjectPlanning(){
  usePageSEO('projectPlanning');
  const [site,setSite]=useState(0),[use,setUse]=useState('Pobytová zóna'),[water,setWater]=useState('Zatím neověřeno'),[control,setControl]=useState('Potřebuji doporučení'),[stage,setStage]=useState('První záměr');
  const scenario=scenarios[site];
  const brief=['Záměr projektu MLŽIDLA','Prostor: '+scenario.name,'Využití: '+use,'Přívod pitné vody: '+water,'Řízení: '+control,'Fáze projektu: '+stage,'Prosím o doporučení modelu a technické řešení.'].join('\n');
  return <div className="journey-page">
    <Hero eyebrow="MLŽIDLA / Projektová cesta" title="Od místa k mlžítku." description="Připravte základní zadání pro návrh. Pomůžeme vám propojit charakter prostoru, tvar mlžítka a požadavky provozu." image={IMAGES.gate}><a className="journey-cta" href="#projektovy-brief">Připravit zadání <ArrowRight size={17}/></a></Hero>
    <section className="journey-shell journey-section" id="projektovy-brief"><p className="journey-kicker">01 / Váš prostor</p><h2>Začněte tím, co má místo umět.</h2><div className="journey-options" role="group" aria-label="Typ projektu">{scenarios.map((s,i)=><button type="button" key={s.name} aria-pressed={i===site} onClick={()=>setSite(i)}><strong>{s.name}</strong><span>{s.detail}</span></button>)}</div>
      <div className="journey-grid"><figure className="journey-figure"><img src={scenario.image} alt="Ilustrační náhled mlžítka v prostoru" loading="lazy"/><figcaption>Inspirace pro typ prostoru, nikoli výběr schváleného modelu.</figcaption><Cta to={scenario.path} secondary>Řešení pro tento prostor</Cta></figure>
      <div className="journey-panel"><h3>02 / Základní požadavky</h3>
      {[
        ['Využití',use,setUse,['Pobytová zóna','Průchod a promenáda','Architektonický prvek','Sezónní akce']],
        ['Přívod pitné vody',water,setWater,['Zatím neověřeno','Dostupný v místě','Vyžaduje projektové řešení']],
        ['Ovládání',control,setControl,['Potřebuji doporučení','Jednoduché intervalové řízení','Vlastní řízení HolmTec s volitelnou SUPLA']],
        ['Fáze projektu',stage,setStage,['První záměr','Architektonická studie','Příprava realizace','Obnova existující instalace']]
      ].map(([label,value,set,options])=><label key={label}>{label}<select value={value} onChange={e=>set(e.target.value)}>{options.map(v=><option key={v}>{v}</option>)}</select></label>)}
      <h3>03 / Přehled zadání</h3><p className="journey-brief" aria-live="polite">{brief}</p><Cta to={'/poptavka?'+new URLSearchParams({zprava:brief}).toString()}>Přejít na poptávku</Cta><small>Nic se automaticky neodesílá. Cena a konkrétní parametry se stanoví po posouzení.</small></div></div>
    </section><ContextLinks title="Co si prohlédnout před rozhodnutím." items={links(['catalog','mist','references'])}/>
  </div>;
}

export function MistLab(){
  usePageSEO('mistLab');
  const reduced=useReducedMotion();
  const [wind,setWind]=useState(1),[direction,setDirection]=useState(0),[humidity,setHumidity]=useState(45),[temp,setTemp]=useState(30),[view,setView]=useState('top');
  const stage=useRef(null),story=useRef(null),sideChapter=useRef(null);
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    if(!stage.current)return;
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.1});
    observer.observe(stage.current);
    return()=>observer.disconnect();
  },[]);
  // Only react when crossing the chapter boundary. A manual view choice remains
  // intact while the visitor scrolls within the same chapter.
  useEffect(()=>{
    if(!story.current||!sideChapter.current)return;
    let lastChapter=null,raf=0;
    const update=()=>{
      raf=0;
      const bounds=story.current?.getBoundingClientRect();
      if(!bounds||bounds.bottom<0||bounds.top>window.innerHeight)return;
      const sideTop=sideChapter.current.getBoundingClientRect().top;
      const next=sideTop <= window.innerHeight*.46 ? 'side':'top';
      if(next!==lastChapter){
        if(lastChapter!==null||next==='side')setView(next);
        lastChapter=next;
      }
    };
    const onScroll=()=>{if(!raf)raf=window.requestAnimationFrame(update)};
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll,{passive:true});
    update();
    return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)window.cancelAnimationFrame(raf)};
  },[]);
  // Arbitrary illustration coordinates, NOT a calibrated physical/CFD model.
  const drift=[0,48,100,152][wind];
  const spread=36+(3-wind)*8;
  const visibility=Math.max(.2,Math.min(.85,.55+(humidity-45)/180-(temp-30)/90));
  const windName=['Bezvětří','Slabý vítr','Mírný vítr','Silnější vítr'][wind];
  const angle=direction*Math.PI/180;
  const active=visible&&!reduced;
  return <div className="journey-page mist-r20">
    <Hero eyebrow="MLŽIDLA / Virtuální laboratoř" title="Vítr mění příběh mlhy." description="Pozorujte, jak se jemná vodní mlha rozptyluje ve větru. Vyzkoušejte proudění na skutečné fotografii nebo v názorném modelu." image="/media/reference-stills/r02/siskova-detail.webp" photoCaption="Skutečný záběr z provozu MRAKU · MŠ Šiškova">
      <div className="mist-r20-actions">
        <a className="journey-cta" href="/aplikace/mlha-ve-vetru.html#vitr">Simulátor na fotografii<ArrowRight size={17} aria-hidden="true"/></a>
        <a className="journey-cta journey-cta-secondary" href="#mist-model">Model proudění níže<ArrowDown size={17} aria-hidden="true"/></a>
      </div>
    </Hero>
    <StoryWaypoints items={MIST_CHAPTERS} label="Cesta od modelu k návrhu"/>
    <section id="mist-model" className="journey-shell journey-section mist-r20-section" data-no-scroll-motion>
      <header className="mist-r20-intro"><p className="journey-kicker">01 / Proudění mlhy</p><h2>Jak se mlha pohybuje?</h2><p>Změňte vítr a podmínky vzduchu. Sledujte mlhu shora i z boku.</p></header>
      <div className="mist-r20-story" ref={story}>
        <figure className="mist-r20-stage" ref={stage} data-view={view} data-motion={active?'active':'static'}>
          <div className="mist-r20-stage-header">
            <span className="mist-r20-view-name" aria-live="polite">{view==='top'?'Pohled shora':'Pohled z boku'}</span>
            <div className="mist-r20-view-buttons" role="group" aria-label="Pohled na proudění">
              <button type="button" aria-pressed={view==='top'} onClick={()=>setView('top')}>Shora</button>
              <button type="button" aria-pressed={view==='side'} onClick={()=>setView('side')}>Z boku</button>
            </div>
          </div>
          <svg className="mist-r20-diagram" viewBox="0 0 480 340" role="img" aria-label={'Schematické proudění mlhy: '+windName+', pohled '+(view==='top'?'shora':'z boku')}>
            <defs>
              <pattern id="mist-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#9ab4b7" opacity=".53"/></pattern>
              <radialGradient id="mist-cloud"><stop offset="0" stopColor="#278b99" stopOpacity=".46"/><stop offset=".58" stopColor="#74bcc1" stopOpacity=".25"/><stop offset="1" stopColor="#d7ece9" stopOpacity="0"/></radialGradient>
              <radialGradient id="mist-field"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#edf3f1"/></radialGradient>
            </defs>
            <rect width="480" height="340" fill="url(#mist-field)"/><rect width="480" height="340" fill="url(#mist-grid)"/>
            {view==='top'?<g stroke="#c3d6d4" fill="none" strokeDasharray="2 7"><circle cx="240" cy="170" r="52"/><circle cx="240" cy="170" r="104"/><path d="M240 24V316M24 170H456"/></g>:<g stroke="#a8bebb" fill="none"><path d="M16 292H464" strokeWidth="1.5"/><path d="M40 315L76 292M112 315L148 292M184 315L220 292M256 315L292 292M328 315L364 292M400 315L436 292" strokeWidth="1"/></g>}
            <g key={view+wind+':'+direction+':'+humidity+':'+temp} transform={view==='top'?'translate(240 170) rotate('+direction+')':'translate(150 145)'} opacity={visibility}>
              {Array.from({length:7},(_,i)=>{const a=(i-3)*.65;const x=view==='top'?Math.cos(a)*spread+drift*.55:(Math.cos(a)*spread+drift*.55*Math.cos(angle));const y=view==='top'?Math.sin(a)*spread:(i-3)*12+35;return <ellipse key={i} cx={x} cy={y} rx={spread+drift*.38} ry={spread*.62} fill="url(#mist-cloud)"/>})}
              {Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2;const x=Math.cos(a)*spread+(view==='top'?drift:drift*Math.cos(angle));const y=view==='top'?Math.sin(a)*spread:(i-9)*5+30;return <path key={i} className={active?'mist-r20-flow':undefined} d={'M0 0 Q'+(x*.42)+' '+(y*.16)+' '+x+' '+y} stroke="#176c78" strokeWidth="1.45" strokeDasharray="1 9" strokeLinecap="round" fill="none"/>})}
            </g>
            {view==='top'?<circle cx="240" cy="170" r="7" stroke="#146575" fill="#fff" strokeWidth="2.5"/>:<g stroke="#146575" strokeWidth="5" strokeLinecap="round"><path d="M150 290V145" fill="none"/><circle cx="150" cy="145" r="5" fill="#fff"/></g>}
            <text x="20" y="27" fill="#34575c" fontSize="12" fontWeight="600">Zdroj mlhy</text>
            {wind>0&&<g transform={'translate(430 48) rotate('+direction+')'} stroke="#176c78" strokeWidth="2.5" strokeLinecap="round" fill="none"><path d="M-23 0H18M7 -9L18 0L7 9"/></g>}
          </svg>
          <figcaption className="mist-r20-caption"><span className="mist-r20-dot" aria-hidden="true"/>Názorné schéma, ne výpočet dosahu ani dimenzování.</figcaption>
        </figure>
        <div className="mist-r20-controls" aria-label="Ovládání modelu proudění">
          <fieldset className="mist-r20-control-group">
            <legend><span>01</span> Vítr</legend>
            <label><span>Síla větru <strong>{windName}</strong></span><input type="range" min="0" max="3" step="1" value={wind} onChange={e=>setWind(+e.target.value)}/></label>
            <label><span>Směr proudění</span><select value={direction} onChange={e=>setDirection(+e.target.value)}><option value="0">Doprava</option><option value="90">Dolů</option><option value="180">Doleva</option><option value="270">Nahoru</option></select></label>
            <p className="mist-r20-observation" aria-live="polite">{wind===0?'Bez větru se mlha rozptyluje kolem zdroje.':'Vítr odnáší mlhu ve směru proudění.'}</p>
          </fieldset>
          <fieldset className="mist-r20-control-group" ref={sideChapter} data-mist-chapter="side">
            <legend><span>02</span> Podmínky vzduchu</legend>
            <label><span>Teplota <strong>{temp} °C</strong></span><input type="range" min="18" max="38" value={temp} onChange={e=>setTemp(+e.target.value)}/></label>
            <label><span>Relativní vlhkost <strong>{humidity} %</strong></span><input type="range" min="20" max="90" value={humidity} onChange={e=>setHumidity(+e.target.value)}/></label>
            <p className="mist-r20-observation" aria-live="polite">{humidity>=65?'Vyšší vlhkost omezuje odpar.':'V sušším vzduchu je větší potenciál odparu.'}</p>
          </fieldset>
          <a className="mist-r20-principle" href="/jak-to-funguje">Princip nízkotlakého mlžení <ArrowRight size={16} aria-hidden="true"/></a>
        </div>
      </div>
      <a className="mist-r20-continue" href="#mist-next">Přejít k návrhu pro vlastní prostor <ArrowDown size={17} aria-hidden="true"/></a>
    </section>
    <section id="mist-next" className="journey-shell journey-section mist-r20-next" aria-labelledby="mist-next-title">
      <p className="journey-kicker">02 / Váš prostor</p><h2 id="mist-next-title">Jak bude mlha fungovat u vás?</h2><p>Pošlete snímek místa. Pomůžeme navrhnout vhodné rozmístění, trysky a režim mlžení.</p>
      <Cta to={'/poptavka?'+new URLSearchParams({zprava:'Mám zájem o návrh mlžení pro konkrétní prostor. Vyzkoušel/a jsem simulátor proudění mlhy.'}).toString()}>Navrhnout řešení pro mé místo</Cta>
    </section><ContextLinks title="Od modelu k reálnému projektu." items={links(['plan','controls','catalog'])}/>
  </div>;
}

const guides=[
  {title:'Vyberte mlžítko podle prostoru',image:IMAGES.gate,copy:'Porovnejte kolekce a odpovídající modely. Ověřené rozměry a varianty hledejte v technickém listu.',path:'/katalog-mlzitek',cta:'Katalog'},
  {title:'Poznejte cestu vody a mlhy',image:IMAGES.mrak,copy:'Voda, filtrace, řízení a trysky tvoří jeden systém. Seznamte se s principem nízkotlakého mlžení.',path:'/jak-to-funguje',cta:'Technologie'},
  {title:'Příprava a kotvení',image:IMAGES.circle,copy:'Podklady pro konkrétní místo a model musí posoudit odborná realizační firma. Obrazový přehled nenahrazuje výrobní ani montážní dokumentaci.',path:'/ke-stazeni',cta:'Technické podklady'},
  {title:'Intervaly a chytré řízení',image:IMAGES.gate,copy:'Porovnejte názorné ukázky časovače a vlastního řízení HolmTec s volitelnou integrací SUPLA.',path:'/smart-ovladani',cta:'Ukázky řízení'},
  {title:'Péče během sezóny a po ní',image:IMAGES.mrak,copy:'Řiďte se schváleným návodem konkrétní sestavy. Podpora zahrnuje dokumenty k provozu, údržbě a zazimování.',path:'/servis-udrzba',cta:'Servis a údržba'}
];
export function VisualGuides(){
  usePageSEO('visualGuides');const [step,setStep]=useState(0);const guide=guides[step];
  return <div className="journey-page"><Hero eyebrow="MLŽIDLA / Obrazový průvodce" title="Technologie názorně." description="Od prvního výběru až po sezónní péči. Projděte témata a otevřete odpovídající technické podklady." image={IMAGES.mrak}/>
    <section className="journey-shell journey-section" data-no-scroll-motion aria-label="Obrazový průvodce"><p className="journey-kicker">Téma {step+1} / {guides.length}</p><div className="journey-grid"><figure className="journey-figure"><img src={guide.image} alt="Ilustrační produktová vizualizace" loading="lazy"/><figcaption>Ilustrační produktové médium, nikoli fotografie montážního kroku.</figcaption></figure><div className="journey-panel"><div aria-live="polite"><h2>{guide.title}</h2><p>{guide.copy}</p></div><div className="journey-toolbar"><button type="button" disabled={step===0} onClick={()=>setStep(s=>s-1)}><ChevronLeft size={17}/> Zpět</button><button type="button" disabled={step===guides.length-1} onClick={()=>setStep(s=>s+1)}>Další <ChevronRight size={17}/></button></div><div className="journey-options" role="group" aria-label="Téma průvodce">{guides.map((g,i)=><button type="button" key={g.path} aria-pressed={step===i} onClick={()=>setStep(i)}>{i+1}. {g.title}</button>)}</div><Cta to={guide.path}>{guide.cta}</Cta><small>Podrobný postup se vždy řídí schváleným manuálem konkrétního výrobku.</small></div></div></section>
    <ContextLinks title="Podklady pro váš projekt." items={links(['downloads','controls','plan'])}/>
  </div>;
}