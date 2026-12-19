import React, { Suspense, lazy, useEffect } from 'react';
import HomeFaqTeaser from '@/components/home/HomeFaqTeaser';
import HomeZooPrahaHero from '@/components/home/new/HomeZooPrahaHero';
import MotionHeading from '@/components/MotionHeading';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, School, Trees, Wifi, Waves, Check, Droplets, Wrench, Clock3, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import { setSEO } from '@/lib/seo';
import '@/styles/home-2026-redesign.css';
import HomeGsapMotion from '@/components/home/new/HomeGsapMotion';
import '@/styles/darwin-editorial-2027.css';

const ProductPhotoGallery = lazy(() => import('@/components/home/new/ProductPhotoGallery'));
const ReferencesStrip = lazy(() => import('@/components/home/new/ReferencesStrip'));
const HomeInquiryForm = lazy(() => import('@/components/home/new/HomeInquiryForm'));
const HomeHolmTec = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeHolmTec })));
const MobileStickyBar = lazy(() => import('@/components/home/new/MobileStickyBar'));
const MistSceneSelector = lazy(() => import('@/components/home/new/MistSceneSelector'));

const MEDIA = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const collections = [
  { index: '01', kicker: 'MLŽNÉ BRÁNY', name: 'STÉBLO GATE®', description: 'Vzdušná mlžná brána, která promění průchod v příjemný zážitek.', image: MEDIA + '9f27dc9cf_hero_steblo_gate_desktop_20261101.webp', path: '/produkt/mlzna-brana-steblo', className: 'gate' },
  { index: '02', kicker: 'MLŽNÉ SOCHY', name: 'MRAK 1414', description: 'Výrazná nerezová plastika pro osvěžení a atmosféru veřejného prostoru.', image: MEDIA + 'e88fa9954_mrak_desktop.webp', path: '/produkt/mlzny-mrak-1414', className: 'mrak' },
  { index: '03', kicker: 'ARCHITEKTONICKÉ PRVKY', name: 'KRUH', description: 'Čistá geometrie a jemná vodní mlha pro náměstí i zahrady.', image: MEDIA + 'bb98ea004_kruh_gate_hero_desktop.webp', path: '/produkt/mlzitko-kruh', className: 'kruh' },
];
const spaces = [
  { number: '01', icon: Building2, title: 'Města a náměstí', subtitle: 'Osvěžení veřejného prostoru', path: '/mestske-mlzitka' },
  { number: '02', icon: Trees, title: 'Parky a zahrady', subtitle: 'Příjemné zastavení v zeleni', path: '/zahradni-mlzitka' },
  { number: '03', icon: School, title: 'Školy a školky', subtitle: 'Pobytové zóny pro horké dny', path: '/kategorie/skoly-skolky-deti' },
  { number: '04', icon: Sparkles, title: 'Eventy a areály', subtitle: 'Výrazný zážitek pro návštěvníky', path: '/pronajem' },
];

const PRODUCTION_VIDEO = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/88e61f2bafaec4061641bffacc3cf409_MLZIDLA_O_nas_Od_nerezu_k_jemne_mlze_R02.mp4';
const PRODUCTION_POSTER = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/779157ad6d47c6dbd3b5f036cb3cb3a7_MLZIDLA_O_nas_Poster_R02.webp';
const BrandViewportVideo = lazy(() => import('@/components/media/BrandViewportVideo'));

function HomeProductionFilm() {
  return (
    <section className="darwin-home-journal darwin-home-film" aria-labelledby="home-production-film">
      <div>
        <p className="darwin-studio-label">Z dílny HolmTec · skutečné záběry</p>
        <h2 id="home-production-film">Od nerezu k jemné mlze.</h2>
        <p>Podívejte se, jak mlžítka vznikají v dílně a jak vypadají po instalaci v Zoo Praha.</p>
        <Link className="darwin-studio-secondary" to="/reference">Další realizace <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <figure className="min-w-0 overflow-hidden rounded-lg border border-white/20">
        <Suspense fallback={<img src={PRODUCTION_POSTER} alt="" loading="lazy" decoding="async" className="aspect-video w-full object-cover" />}>
          <BrandViewportVideo src={PRODUCTION_VIDEO} poster={PRODUCTION_POSTER} label="Výroba mlžítek HolmTec a jejich provoz v Zoo Praha" loop={false} />
        </Suspense>
      </figure>
    </section>
  );
}

function HomeStartHere() {
  const links = [
    { path: '#ml-home26-spaces', title: 'Řešení podle místa', detail: 'Náměstí, park, školka nebo zahrada.', icon: MapPin },
    { path: '#projektove-studio', title: 'Najít správný tvar', detail: 'Porovnejte bránu, mlžnou sochu a kruh.', icon: Waves },
    { path: '/reference', title: 'Podívat se na realizace', detail: 'Jak mlžítka vypadají na skutečných místech.', icon: Building2 },
  ];
  return (
    <nav className="darwin-home-start" aria-labelledby="darwin-home-start-title">
      <div className="ml-home26-container">
        <p className="darwin-studio-label">Nerezové mlžení · Česká výroba HolmTec</p>
        <h2 id="darwin-home-start-title">Kde chcete vytvořit příjemnější léto?</h2>
        <ul>{links.map(({ path, title, detail, icon: Icon }) => {
          const label = <><Icon size={20} aria-hidden="true" /><span><strong>{title}</strong><small>{detail}</small></span><ArrowRight size={17} aria-hidden="true" /></>;
          return <li key={path}>{path.startsWith('#') ? <a href={path}>{label}</a> : <Link to={path}>{label}</Link>}</li>;
        })}</ul>
      </div>
    </nav>
  );
}

function HomeIntro() {
  return (
    <section className="ml-home26-intro" id="ml-home26-intro" aria-labelledby="ml-home26-intro-title">
      <div className="ml-home26-container ml-home26-intro-grid">
        <div><p className="ml-home26-eyebrow">MLŽIDLA × HOLMTEC</p><MotionHeading id="ml-home26-intro-title" className="ml-home26-heading">Funkční prvek.<br /><span>Silný vizuální zážitek.</span></MotionHeading></div>
        <div className="ml-home26-intro-info"><p>Propojujeme přesnou nerezovou výrobu s lehkostí vodní mlhy. Navrhujeme řešení pro městská náměstí, parky, školy, zahrady i architektonické projekty — od jediného mlžítka po celé ochlazovací zóny.</p><Link className="ml-home26-textlink" to="/katalog-mlzitek">Prozkoumat celý katalog <ArrowRight size={19} aria-hidden="true" /></Link></div>
      </div>
      <div className="ml-home26-container ml-home26-proof-grid">
        <div><Factory size={28} aria-hidden="true" /><span>01</span><strong>Vlastní návrh a výroba</strong><p>Česká kovovýroba HolmTec v Trutnově.</p></div>
        <div><Wrench size={28} aria-hidden="true" /><span>02</span><strong>Nerezové provedení</strong><p>Materiál a konstrukce podle zvolené sestavy.</p></div>
        <div><Wifi size={28} aria-hidden="true" /><span>03</span><strong>Řízení provozu</strong><p>Manuální nebo automatické ovládání.</p></div>
      </div>
    </section>
  );
}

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
  return (
    <section className="ml-home26-products" id="ml-home26-products" aria-labelledby="ml-home26-products-title">
      <div className="ml-home26-container">
        <div className="ml-home26-section-header"><div><p className="ml-home26-eyebrow">OBJEVTE KOLEKCE</p><MotionHeading id="ml-home26-products-title" className="ml-home26-heading">Mlha, která mění<br /><span>charakter prostoru.</span></MotionHeading></div><p>Každý prostor si zaslouží vlastní řešení. Vyberte si tvar, který bude fungovat i vizuálně.</p></div>
        <div className="ml-home26-product-grid">
          {collections.map((p) => <Link key={p.index} to={p.path} className={`ml-home26-product-card ml-home26-product-card-${p.className}`} aria-label={`Prohlédnout produkt ${p.name}`}>
            <img src={p.image} alt="" loading="lazy" decoding="async" /><span className="ml-home26-product-vignette" aria-hidden="true" />
            <span className="ml-home26-product-index">{p.index} / {p.kicker}</span>
            <span className="ml-home26-product-copy"><strong>{p.name}</strong><span>{p.description}</span></span>
            <span className="ml-home26-product-arrow" aria-hidden="true"><ArrowRight size={24} /></span>
          </Link>)}
        </div>
        <div className="ml-home26-center-link"><Link className="ml-home26-btn ml-home26-btn-dark" to="/katalog-mlzitek">Všechny produkty <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}

function HomeSpaces() {
  return <section className="ml-home26-spaces" id="ml-home26-spaces" aria-labelledby="ml-home26-spaces-title"><div className="ml-home26-container">
    <div className="ml-home26-section-header"><div><p className="ml-home26-eyebrow">PRO KAŽDÝ TYP PROSTORU</p><MotionHeading id="ml-home26-spaces-title" className="ml-home26-heading">Jeden princip.<br /><span>Mnoho možností.</span></MotionHeading></div><Link className="ml-home26-textlink" to="/poptavka">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link></div>
    <div className="ml-home26-spaces-grid">{spaces.map(({number,icon:Icon,title,subtitle,path})=><Link to={path} className="ml-home26-space" key={number}><span className="ml-home26-space-top"><span>{number}</span><Icon size={27} strokeWidth={1.6} aria-hidden="true" /></span><strong>{title}</strong><span>{subtitle}</span><ArrowRight size={20} aria-hidden="true" /></Link>)}</div>
  </div></section>;
}

function HomeSmart() {
  return <section className="ml-home26-smart" id="ml-home26-smart" aria-labelledby="ml-home26-smart-title"><div className="ml-home26-container ml-home26-smart-grid">
    <div><p className="ml-home26-eyebrow ml-home26-eyebrow-light">INTELIGENTNÍ AUTOMATIZACE</p><MotionHeading id="ml-home26-smart-title" className="ml-home26-heading">Design je vidět.<br /><span>Technologie pracuje v pozadí.</span></MotionHeading><p>Provoz mlžítka může řídit časový režim, teplota či další zvolené podmínky. Systém SUPLA umožňuje chytré ovládání podle konkrétních komponent a možností instalace.</p><Link className="ml-home26-btn ml-home26-btn-primary" to="/smart-ovladani">Poznat chytré řízení <ArrowRight size={18} aria-hidden="true" /></Link></div>
    <div className="ml-home26-smart-panel" aria-label="Princip chytrého řízení mlžení"><span className="ml-home26-smart-panel-kicker">JAK TO FUNGUJE</span><div className="ml-home26-smart-track"><span><Droplets size={26} aria-hidden="true" /> Přívod vody</span><i>→</i><span><ShieldCheck size={26} aria-hidden="true" /> Filtrace a ventil</span><i>→</i><span><Waves size={26} aria-hidden="true" /> Jemná mlha</span></div><div className="ml-home26-smart-feature"><Clock3 size={19} aria-hidden="true" /><span>Časový režim</span><Check size={17} aria-hidden="true" /></div><div className="ml-home26-smart-feature"><Wifi size={19} aria-hidden="true" /><span>Vzdálené ovládání*</span><Check size={17} aria-hidden="true" /></div><div className="ml-home26-smart-feature"><MapPin size={19} aria-hidden="true" /><span>Konfigurace pro konkrétní místo</span><Check size={17} aria-hidden="true" /></div><small>* Dostupné funkce závisí na zvolených zařízeních, připojení a konfiguraci.</small></div>
  </div></section>;
}

function HomeFinalCTA() {
 return <section className="ml-home26-finalcta"><div className="ml-home26-container ml-home26-finalcta-row"><div><p className="ml-home26-eyebrow">PŘIPRAVME PROSTOR NA LÉTO</p><MotionHeading className="ml-home26-heading">Máte místo.<br /><span>My máme nápad.</span></MotionHeading><p>Pošlete nám fotografii místa nebo krátký popis. Doporučíme vhodné mlžítko, umístění i technologii.</p></div><Link className="ml-home26-btn ml-home26-btn-dark" to="/poptavka">Rychlá poptávka <ArrowRight size={18} aria-hidden="true" /></Link></div></section>;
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
    <HomeZooPrahaHero />
    <HomeStartHere />
    <HomeSpaces />
    <HomeProjectStudio />
    <Suspense fallback={null}><MistSceneSelector /></Suspense>
    <HomeCollections />
    <HomeIntro />
    <Suspense fallback={<div className="ml-home26-loading" aria-hidden="true" />}><ProductPhotoGallery /></Suspense>
    <HomeSmart />
    <HomeProductionFilm />
    <Suspense fallback={null}><ReferencesStrip /><HomeHolmTec /></Suspense>
    <HomeFinalCTA />
    <HomeFaqTeaser />
    <section className="darwin-home-journal"><div><p className="darwin-studio-label">Magazín MLŽIDLA</p><h2>Novinky a inspirace</h2><p>Realizace, produkty, vlastní technologie a péče o mlžítka.</p></div><div className="darwin-journal-links"><Link to="/blog">Číst magazín →</Link><Link to="/reference">Skutečné realizace →</Link><Link to="/blog?sekce=videa">Videa a inspirace →</Link></div></section>
    <Suspense fallback={null}><HomeInquiryForm /><MobileStickyBar /></Suspense>
  </MotionConfig></div>;
}
