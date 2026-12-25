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
const HomeProofStory = lazy(() => import('@/components/home/new/HomeProofStory'));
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
  return (
    <section className="ml-home26-products" id="ml-home26-products" aria-labelledby="ml-home26-products-title">
      <div className="ml-home26-container">
        <div className="ml-home26-section-header"><div><p className="ml-home26-eyebrow">PRODUKTY</p><MotionHeading id="ml-home26-products-title" className="ml-home26-heading">Mlžítka, mlžné brány<br /><span>a mlžné sochy.</span></MotionHeading></div><p>Vyberte tvar, který se hodí k vašemu místu.</p></div>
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
    <Suspense fallback={null}><HomeProofStory /></Suspense>
    <HomeLinkSection
      label="Jak fungují"
      title="Vítr mění příběh mlhy."
      text="Prozkoumejte vliv počasí a vyberte způsob řízení mlžení podle skutečných podmínek vašeho místa."
      links={[[ '/mlha-ve-vetru', 'Vyzkoušet simulátor mlhy' ], [ '/smart-ovladani', 'Prozkoumat chytré ovládání SUPLA' ]]}
    />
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