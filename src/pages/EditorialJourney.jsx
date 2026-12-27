import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ChevronLeft,ChevronRight} from 'lucide-react';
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
import MistModelStage from '@/components/mistlab/MistModelStage';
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
  const root=useRef(null);useMistMotion(root);
  return <div className="journey-page mistlab" ref={root}>
    <MistHero/>
    <div className="mist-waypoints"><StoryWaypoints items={MIST_CHAPTERS} label="Cesta od větru k návrhu" /></div>
    <MistWindStory/>
    <MistBenefits/>
    <MistModelStage/>
    <MistFootage/><section className="journey-section mist-final" aria-labelledby="mist-next" data-no-scroll-motion style={{backgroundImage:"url('/media/reference-stills/r02/zoo-prostor.webp')"}}><div className="mist-shell"><p className="journey-kicker">Od simulace k vašemu prostoru</p><h2 id="mist-next">Jak bude mlha fungovat u vás?</h2><p>Pošlete snímek místa a popis, kde se lidé pohybují nebo odpočívají. Pomůžeme navrhnout vhodné rozmístění, trysky a režim.</p><Cta to={'/poptavka?'+new URLSearchParams({zprava:'Mám zájem o návrh mlžení pro konkrétní prostor. Vyzkoušel/a jsem simulátor proudění mlhy.'}).toString()}>Navrhnout řešení pro mé místo</Cta></div></section><ContextLinks title="Od modelu k reálnému projektu." items={links(['plan','controls','catalog'])}/>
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