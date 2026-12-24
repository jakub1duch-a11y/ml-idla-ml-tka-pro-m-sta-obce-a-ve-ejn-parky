import React, { Suspense, lazy, useEffect } from 'react';
import HomeSimpleHero from '@/components/home/new/HomeSimpleHero';
import MotionHeading from '@/components/MotionHeading';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import { setSEO } from '@/lib/seo';
import '@/styles/home-2026-redesign.css';
import HomeGsapMotion from '@/components/home/new/HomeGsapMotion';
import '@/styles/darwin-editorial-2027.css';

const ReferencesStrip = lazy(() => import('@/components/home/new/ReferencesStrip'));
const HomeInquiryForm = lazy(() => import('@/components/home/new/HomeInquiryForm'));

const MEDIA = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const collections = [
  { index: '01', kicker: 'MLŽNÉ BRÁNY', name: 'STÉBLO GATE®', description: 'Vzdušná mlžná brána, která promění průchod v příjemný zážitek.', image: MEDIA + '9f27dc9cf_hero_steblo_gate_desktop_20261101.webp', path: '/produkt/mlzna-brana-steblo', className: 'gate' },
  { index: '02', kicker: 'MLŽNÉ SOCHY', name: 'MRAK 1414', description: 'Výrazná nerezová plastika pro osvěžení a atmosféru veřejného prostoru.', image: MEDIA + 'e88fa9954_mrak_desktop.webp', path: '/produkt/mlzny-mrak-1414', className: 'mrak' },
  { index: '03', kicker: 'ARCHITEKTONICKÉ PRVKY', name: 'KRUH', description: 'Čistá geometrie a jemná vodní mlha pro náměstí i zahrady.', image: MEDIA + 'bb98ea004_kruh_gate_hero_desktop.webp', path: '/produkt/mlzitko-kruh', className: 'kruh' },
];

export function HomeProjectStudio() {
  const [selected, setSelected] = React.useState(0);
  const model = collections[selected];
  return <section className="darwin-project-studio" id="projektove-studio" aria-labelledby="darwin-studio-title">
    <div className="darwin-studio-head" data-home-reveal data-no-scroll-motion>
      <div><p className="darwin-studio-label">01 / Projektové studio</p><h2 id="darwin-studio-title">Vyberte tvar.<br />Navrhněte prostor.</h2></div>
      <p>Začněte výběrem modelu. V jeho detailu upřesníte sestavu, podmínky místa a požadovaný režim mlžení.</p>
    </div>
    <div className="darwin-studio-grid">
      <figure className="darwin-studio-visual" data-no-scroll-motion><img key={model.image} src={model.image} alt={model.name + ' — produktový náhled'} loading="lazy" decoding="async" /><figcaption>Produktový náhled · provedení dle konkrétního projektu</figcaption></figure>
      <div className="darwin-studio-panel">
        <p className="darwin-studio-label">Model / {model.index}</p>
        <div className="darwin-studio-choices" role="group" aria-label="Vybrat model">
          {collections.map((item, index) => <button key={item.path} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.name}</button>)}
        </div>
        <div aria-live="polite"><h3>{model.name}</h3><p>{model.description}</p></div>
        <ol className="darwin-studio-steps"><li>Model a provedení</li><li>Počet prvků a umístění</li><li>Provoz a spotřeba</li><li>Poptávka projektu</li></ol>
        <Link className="darwin-studio-primary" to={model.path}>Otevřít produkt a konfiguraci <ArrowRight size={18} aria-hidden="true" /></Link>
        <Link className="darwin-studio-secondary" to="/kalkulacka">Kalkulátor provozních nákladů <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </section>;
}

function HomeCollections() {
  const featured = [
    {name:'BRÁNA GATE',path:'/produkt/mlzna-brana-gate',image:'/media/gates/gate-u.webp',description:'Průchozí mlžná brána',label:'Návrhová vizualizace',fit:'cover'},
    {name:'KRUH',path:'/produkt/mlzitko-kruh',image:MEDIA+'bb98ea004_kruh_gate_hero_desktop.webp',description:'Kruhová mlžná brána',label:'Produktový náhled',fit:'contain'},
    {name:'STÉBLO',path:'/produkt/mlzitko-steblo',image:'/media/optimized/486dbd1bb_mlzitko-steblo-katalog2.webp',description:'Subtilní mlžný prvek',label:'Studiový náhled',fit:'contain'},
    {name:'BENDY',path:'/produkt/mlzitko-bendy',image:'/media/studio/bendy-studio.webp',description:'Zahnuté mlžítko',label:'Studiový náhled',fit:'contain'},
  ];
  return <section id="ml-home26-products" aria-labelledby="selected-models-title" className="bg-[#FAF9F6] px-4 py-8 sm:px-8 lg:px-12 lg:py-14">
    <div className="mx-auto max-w-[1480px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-xs font-semibold tracking-widest text-[#53676a]">ARCHITEKTONICKÉ MLŽNÉ SYSTÉMY</p><h2 id="selected-models-title" className="mt-2 text-3xl font-bold text-[#123748] sm:text-5xl">Vybrané modely</h2><p className="mt-2 max-w-xl text-[#486477]">Nerezové mlžné prvky pro veřejný prostor, parky a zahrady.</p></div>
        <Link to="/katalog-mlzitek" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#123748]">Zobrazit všechny modely <ArrowRight size={17} /></Link>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {featured.map(m=><Link className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dedbd3] bg-white text-[#123748] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087DA5]" key={m.path} to={m.path}>
          <div className="aspect-square overflow-hidden bg-[#F2EFE9]"><img src={m.image} alt={m.name+' – '+m.label} loading="lazy" decoding="async" className={'h-full w-full '+(m.fit==='cover'?'object-cover object-top':'object-contain')} /></div>
          <div className="flex flex-1 flex-col p-3 sm:p-4"><h3 className="text-lg font-bold">{m.name}</h3><p className="mt-1 text-sm">{m.description}</p><small className="mt-2 text-[#486477]">{m.label}</small><span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-2 text-sm font-bold">Detail modelu <ArrowRight size={14}/></span></div>
        </Link>)}
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-[#123748]"><Link to="/produkt/mlzna-brana-steblo">STÉBLO GATE® →</Link><Link to="/produkt/mlzny-mrak-1414">MRAK 1414 →</Link><Link to="/produkt/teepee">TEEPEE →</Link></div>
    </div>
  </section>;
}

function HomeLinkSection({ label, title, text, links }) {
  return (
    <section className="darwin-home-journal">
      <div><p className="darwin-studio-label">{label}</p><h2>{title}</h2><p>{text}</p></div>
      <div className="darwin-journal-links">{links.map(([to, name]) => <Link key={to} to={to}>{name} →</Link>)}</div>
    </section>
  );
}

export default function Home2026() {
  useEffect(() => {
    setSEO({
      title: 'Designová mlžítka, mlžné brány a mlžné sochy | MLŽIDLA.cz',
      description: 'Ochlazení, které má tvar. Česká výroba nerezových mlžítek, mlžných bran a mlžných soch od HolmTec. Pro města, parky, školy i zahrady.',
      keywords: 'mlžítka, mlžné brány, mlžné sochy, městské ochlazování, vodní mlha, česká výroba mlžítek, SUPLA',
      canonicalPath: '/', robots: 'index, follow',
    });
  }, []);

  return <div className="ml-home26 darwin-home"><MotionConfig reducedMotion="user">
    <HomeGsapMotion />
    <HomeSimpleHero />
    <Suspense fallback={null}><ReferencesStrip /></Suspense>
    <HomeCollections />
    <HomeLinkSection
      label="Magazín MLŽIDLA"
      title="Novinky a inspirace"
      text="Realizace, produkty, vlastní technologie a péče o mlžítka."
      links={[['/blog', 'Číst magazín'], ['/reference', 'Skutečné realizace']]}
    />
    <HomeLinkSection
      label="Podpora"
      title="Poradíme s výběrem i provozem"
      text="Časté dotazy, servis, zazimování a podklady ke stažení."
      links={[['/podpora', 'Centrum podpory'], ['/servis-udrzba', 'Servis a údržba'], ['/ke-stazeni', 'Ke stažení']]}
    />
    <Suspense fallback={null}><HomeInquiryForm /></Suspense>
  </MotionConfig></div>;
}