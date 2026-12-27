import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import {useReducedMotion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {setSEO} from '@/lib/seo';
import {JOURNEY_SEO,JOURNEY_LINKS} from '@/lib/editorialJourney';
import ContextLinks from '@/components/common/ContextLinks';
import StoryWaypoints from '@/components/common/StoryWaypoints';
import MistHero from '@/components/mistlab/MistHero';
import MistWindStory from '@/components/mistlab/MistWindStory';
import MistBenefits from '@/components/mistlab/MistBenefits';
import MistFootage from '@/components/mistlab/MistFootage';
import useMistMotion from '@/components/mistlab/useMistMotion';
const MIST_CHAPTERS=[{id:'mist-wind',label:'Vítr a rozptyl'},{id:'mist-benefits',label:'Nízkotlaké mlžení'},{id:'mist-model',label:'Model proudění'},{id:'mist-next',label:'Návrh pro vaše místo'}];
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
  const [wind,setWind]=useState(1),[direction,setDirection]=useState(0),[humidity,setHumidity]=useState(45),[temp,setTemp]=useState(30),[view,setView]=useState('top'),[play,setPlay]=useState(false);
  useEffect(()=>{if(reduced)setPlay(false)},[reduced]);
  // Arbitrary illustration coordinates, NOT a calibrated physical/CFD model.
  const drift=[0,48,100,152][wind];
  const spread=36+(3-wind)*8;
  const visibility=Math.max(.2,Math.min(.85,.55+(humidity-45)/180-(temp-30)/90));
  const windName=['Bezvětří','Slabý vítr','Mírný vítr','Silnější vítr'][wind];
  const angle=direction*Math.PI/180;
  const active=play&&!reduced;
  const root=useRef(null);useMistMotion(root);
  return <div className="journey-page mistlab" ref={root}>
    <MistHero/>
    <div className="mist-waypoints"><StoryWaypoints items={MIST_CHAPTERS} label="Cesta od větru k návrhu" /></div>
    <MistWindStory/>
    <MistBenefits/>
    <section id="mist-model" className="journey-shell journey-section scroll-mt-24" data-no-scroll-motion><div className="journey-lab-intro"><p className="journey-kicker">Virtuální laboratoř / interaktivní model</p><h2>Jak číst proudění mlhy v prostoru</h2><p>Jemné kapky vodní mlhy se ve vzduchu částečně odpařují a odebírají z něj teplo. Tečky a světlé proudnice znázorňují pohyb mlhy. Změňte sílu a směr větru, teplotu a vlhkost a sledujte, jak se oblak rozptyluje. Jde o názornou ilustraci, nikoli výpočet ochlazení či dimenzování.</p></div><div className="journey-grid journey-lab">
      <div className="journey-lab-stage"><div className="journey-toolbar"><span>Ilustrační model · bez připojení k zařízení</span><button type="button" aria-pressed={view==='top'} onClick={()=>setView('top')}>Shora</button><button type="button" aria-pressed={view==='side'} onClick={()=>setView('side')}>Z boku</button></div>
      <svg viewBox="0 0 480 340" role="img" aria-label={'Schematické proudění mlhy: '+windName+', pohled '+(view==='top'?'shora':'z boku')}>
        <defs><pattern id="mist-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#7195a0" opacity=".16"/></pattern><radialGradient id="mist-cloud"><stop offset="0" stopColor="#e4fcff" stopOpacity=".55"/><stop offset="1" stopColor="#e4fcff" stopOpacity="0"/></radialGradient></defs>
        <rect width="480" height="340" fill="#0b2936"/><rect width="480" height="340" fill="url(#mist-grid)"/>
        {view==='side'&&<path d="M16 292H464" stroke="#8eb4bb" strokeWidth="2"/>}
        <g transform={view==='top'?'translate(240 170) rotate('+direction+')':'translate(150 145)'} opacity={visibility}>
          {Array.from({length:7},(_,i)=>{const a=(i-3)*.65;const x=view==='top'?Math.cos(a)*spread+drift*.55:(Math.cos(a)*spread+drift*.55*Math.cos(angle));const y=view==='top'?Math.sin(a)*spread:(i-3)*12+35;return <ellipse key={i} cx={x} cy={y} rx={spread+drift*.38} ry={spread*.62} fill="url(#mist-cloud)"/>})}
          {Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2;const x=Math.cos(a)*spread+(view==='top'?drift:drift*Math.cos(angle));const y=view==='top'?Math.sin(a)*spread:(i-9)*5+30;return <path key={i} className={active?'journey-flow-moving':undefined} d={'M0 0 Q'+(x*.42)+' '+(y*.16)+' '+x+' '+y} stroke="#bceff2" strokeWidth="1.3" strokeDasharray="3 8" strokeLinecap="round" fill="none"/>})}
        </g>
        {view==='top'?<circle cx="240" cy="170" r="10" stroke="#92e7e8" fill="#0e5260" strokeWidth="2"/>:<g stroke="#92e7e8" strokeWidth="6" strokeLinecap="round"><path d="M150 290V145" fill="none"/><circle cx="150" cy="145" r="5" fill="#92e7e8"/></g>}
        <text x="20" y="27" fill="#c8e5e9" fontSize="12">Schematický zdroj mlhy</text>
        {wind>0&&<g transform={'translate(430 48) rotate('+direction+')'} stroke="#74dce0" strokeWidth="3" fill="none"><path d="M-23 0H18M7 -9L18 0L7 9"/></g>}
      </svg><div className="journey-toolbar"><span>{view==='top'?'Pohled shora':'Boční schéma'}</span><button type="button" disabled={!!reduced} onClick={()=>setPlay(v=>!v)}>{active?<Pause size={16}/>:<Play size={16}/>} {active?'Pozastavit':'Animovat'}</button></div>
      <p className="journey-lab-caption">Tvar a částice jsou pouze vysvětlující symboly, nikoli geometrie skutečného mlžítka. Model není podkladem pro dimenzování.</p></div>
      <div className="journey-panel"><h2>Podmínky prostředí</h2><label>Vítr: {windName}<input type="range" min="0" max="3" step="1" value={wind} onChange={e=>setWind(+e.target.value)}/></label>
      <label>Směr proudění<select value={direction} onChange={e=>setDirection(+e.target.value)}><option value="0">Doprava</option><option value="90">Dolů</option><option value="180">Doleva</option><option value="270">Nahoru</option></select></label>
      <label>Teplota vzduchu: {temp} °C<input type="range" min="18" max="38" value={temp} onChange={e=>setTemp(+e.target.value)}/></label>
      <label>Relativní vlhkost: {humidity} %<input type="range" min="20" max="90" value={humidity} onChange={e=>setHumidity(+e.target.value)}/></label>
      <p className="journey-brief" aria-live="polite">{wind===0?'Bez větru se mlha rozptyluje kolem zdroje podle místního proudění.':'Vítr odnáší kapky ve směru proudění.'} {humidity>=65?'Vyšší vlhkost omezuje odpar.':'V sušším vzduchu je větší potenciál odparu.'} Výsledek závisí také na tryskách, tlaku a místě.</p>
      <button className="journey-reset" type="button" onClick={()=>{setWind(1);setDirection(0);setHumidity(45);setTemp(30);setView('top');setPlay(false)}}>Obnovit výchozí podmínky</button><Cta to="/jak-to-funguje" secondary>Princip nízkotlakého mlžení</Cta></div></div>
    </section><MistFootage/><section className="journey-section mist-final" aria-labelledby="mist-next" data-no-scroll-motion style={{backgroundImage:"url('/media/reference-stills/r02/zoo-prostor.webp')"}}><div className="mist-shell"><p className="journey-kicker">Od simulace k vašemu prostoru</p><h2 id="mist-next">Jak bude mlha fungovat u vás?</h2><p>Pošlete snímek místa a popis, kde se lidé pohybují nebo odpočívají. Pomůžeme navrhnout vhodné rozmístění, trysky a režim.</p><Cta to={'/poptavka?'+new URLSearchParams({zprava:'Mám zájem o návrh mlžení pro konkrétní prostor. Vyzkoušel/a jsem simulátor proudění mlhy.'}).toString()}>Navrhnout řešení pro mé místo</Cta></div></section><ContextLinks title="Od modelu k reálnému projektu." items={links(['plan','controls','catalog'])}/>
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