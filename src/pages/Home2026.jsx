import React, { Suspense, lazy, useEffect, useRef } from 'react';
import HomeFaqTeaser from '@/components/home/HomeFaqTeaser';
import CalmHomeHero from '@/components/home/new/CalmHomeHero';
import MistComparison from '@/components/home/new/MistComparison';
import MotionHeading from '@/components/MotionHeading';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, School, Trees, Wifi, Waves, Check, Droplets, Clock3, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import { setSEO } from '@/lib/seo';
import '@/styles/home-2026-redesign.css';

const ProductPhotoGallery = lazy(() => import('@/components/home/new/ProductPhotoGallery'));
const ReferencesStrip = lazy(() => import('@/components/home/new/ReferencesStrip'));
const HomeInquiryForm = lazy(() => import('@/components/home/new/HomeInquiryForm'));
const HomeHolmTec = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeHolmTec })));
const MobileStickyBar = lazy(() => import('@/components/home/new/MobileStickyBar'));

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
  const marker = useRef(null);
  useEffect(() => {
    if (!marker.current || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = marker.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        node.dataset.visible = 'true';
        observer.disconnect();
      }
    }, { threshold: 1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <section className="ml-home26-spaces" id="ml-home26-spaces" aria-labelledby="ml-home26-spaces-title"><div className="ml-home26-container">
    <div className="ml-home26-section-header"><div><div ref={marker} className="mist-choice-line" aria-hidden="true" /><p className="ml-home26-eyebrow">VYBERTE PROSTOR</p><h2 id="ml-home26-spaces-title" className="ml-home26-heading">Kam chcete mlžítko <span>umístit?</span></h2></div><Link className="ml-home26-textlink" to="/poptavka">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link></div>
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
 return <section className="ml-home26-finalcta"><div className="ml-home26-container ml-home26-finalcta-row"><div><p className="ml-home26-eyebrow">PŘIPRAVME PROSTOR NA LÉTO</p><MotionHeading className="ml-home26-heading">Máte místo.<br /><span>My máme nápad.</span></MotionHeading><p>Pošlete nám fotografii místa nebo krátký popis. Doporučíme vhodné mlžítko, umístění i technologii.</p></div><Link className="ml-home26-btn ml-home26-btn-dark" to="/poptavka">Nezávazně poptat projekt <ArrowRight size={18} aria-hidden="true" /></Link></div></section>;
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

  return <div className="ml-home26"><MotionConfig reducedMotion="user">
    <CalmHomeHero />
    <HomeSpaces />
    <MistComparison />
    <HomeCollections />
    <Suspense fallback={<div className="ml-home26-loading" aria-hidden="true" />}><ProductPhotoGallery /></Suspense>
    <HomeSmart />
    <Suspense fallback={null}><ReferencesStrip /><HomeHolmTec /></Suspense>
    <HomeFinalCTA />
    <HomeFaqTeaser />
    <Suspense fallback={null}><HomeInquiryForm /><MobileStickyBar /></Suspense>
  </MotionConfig></div>;
}
