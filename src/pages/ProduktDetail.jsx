import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Droplets, ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackProductView } from '@/lib/ga4';
import { setSEO, getProductSEO } from '@/lib/seo';
import { isArchived } from '@/lib/newMedia';
import PdCompactHero from '@/components/produkt/new/PdCompactHero';
import PdKruhHero from '@/components/produkt/new/PdKruhHero';
import PdKruhModelGallery from '@/components/produkt/new/PdKruhModelGallery';
import PdKruhRotate from '@/components/produkt/new/PdKruhRotate';
import PdKruhMistDemo from '@/components/produkt/new/PdKruhMistDemo';
import PdBendyFullscreenHero from '@/components/produkt/new/PdBendyFullscreenHero';
import { BENDY60_MASTER, isBendy60HeroEnabled } from '@/lib/bendy60Hero';
import GateVariantHero from '@/components/produkt/new/GateVariantHero';
import PdProductSuggestions from '@/components/produkt/new/PdProductSuggestions';
import PdVisualGalleryCompact from '@/components/produkt/new/PdVisualGalleryCompact';
import PdInSpace from '@/components/produkt/new/PdInSpace';
import PdOstrevSiteComparison from '@/components/produkt/new/PdOstrevSiteComparison';
import PdNozzleAnatomy from '@/components/produkt/new/PdNozzleAnatomy';
import ProductMotionSection, { isCinematicProduct } from '@/components/produkt/ProductMotionSection';
import SpiralEditorialSections from '@/components/produkt/SpiralEditorialSections';
import LizatkoEditorialSections from '@/components/produkt/LizatkoEditorialSections';
import PdBenefits from '@/components/produkt/new/PdBenefits';
import PdSpecs from '@/components/produkt/new/PdSpecs';
import PdInstallationPrep from '@/components/produkt/new/PdInstallationPrep';
import PdSuplaControl from '@/components/produkt/new/PdSuplaControl';
import PdFaq from '@/components/produkt/new/PdFaq';
import PdReferences from '@/components/produkt/new/PdReferences';
import PdClosingCta from '@/components/produkt/new/PdClosingCta';
import AvenueConfigurator from '@/components/produkt/avenue/AvenueConfigurator';
import PdFamilyNav from '@/components/produkt/new/PdFamilyNav';
import PdSectionNav from '@/components/produkt/new/PdSectionNav';
import PdDescription from '@/components/produkt/new/PdDescription';
import '@/styles/darwin-editorial-2027.css';
import BrandLoadingContent from '@/components/common/BrandLoadingContent';

export default function ProduktDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    base44.entities.Product.filter({ slug })
      .then((results) => {
        if (!results || results.length === 0) { setNotFound(true); return; }
        const p = results[0];
        if (isArchived(p.slug)) { setNotFound(true); return; }
        setProduct(p);
        trackProductView(p.name, p.slug, p.category_id);
        setSEO({ ...getProductSEO(p), robots: 'index, follow' });
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="flex min-h-screen items-center justify-center bg-secondary">
      <BrandLoadingContent />
    </div>
  );

  if (notFound || !product) return (
    <section className="flex min-h-[70svh] items-center justify-center bg-[radial-gradient(ellipse_at_top,#E8F8FC_0%,#FFFFFF_58%)] px-5 pb-20 pt-32">
      <div className="w-full max-w-2xl rounded-[2rem] border border-[#DCEEF5] bg-white/90 p-7 text-center shadow-[0_24px_80px_rgba(13,47,79,.08)] sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7F8FC] text-[#0B5EA8]"><Droplets size={26} aria-hidden="true" /></span>
        <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[.18em] text-[#0B5EA8]">Produktový katalog MLŽIDLA®</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0D2F4F] sm:text-4xl">Tento detail se nám nepodařilo načíst.</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#35546B]">Produkt může mít aktualizovaný odkaz nebo právě upravujeme jeho podklady. Prohlédněte si aktuální katalog, případně nám pošlete nezávaznou poptávku — pomůžeme vám najít správnou variantu.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/katalog-mlzitek" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0B5EA8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#084A86] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18B7E6] focus-visible:ring-offset-2">Prohlédnout katalog <ArrowRight size={16} className="ml-2" /></Link>
          <Link to="/poptavka" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#B8D9E8] bg-white px-6 py-3 text-sm font-bold text-[#0D2F4F] transition hover:border-[#0B5EA8] hover:bg-[#F4FBFE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18B7E6] focus-visible:ring-offset-2">Nezávazně poptat řešení</Link>
        </div>
      </div>
    </section>
  );


  const bendyFullscreen = isBendy60HeroEnabled(product);
  const isKruh = product.slug === 'mlzitko-kruh';

  return (
    <div className={`product-detail-page darwin-product min-h-screen bg-background text-foreground pt-[var(--site-header-height)]${bendyFullscreen ? ' product-detail-page--bendy' : ''}`}>
      {bendyFullscreen ? <PdBendyFullscreenHero product={product} /> : product.slug === 'mlzitko-kruh' ? <PdKruhHero product={product} /> : product.slug === 'mlzna-brana-gate' ? <GateVariantHero product={product} /> : <PdCompactHero product={product} />}
      {isKruh && (
        <>
          <div id="parametry" className="scroll-mt-36"><PdSpecs product={{ ...product, water_consumption: '6,4–17,7 l/h na trysku M2 · počet trysek podle provedení' }} /></div>
          <PdKruhRotate />
          <PdKruhMistDemo />
          <PdKruhModelGallery product={product} />
        </>
      )}
      <PdFamilyNav product={product} />
      <PdSectionNav product={product} />
      {isCinematicProduct(product) && <ProductMotionSection key={product.slug} product={product} />}
      <PdDescription product={bendyFullscreen ? { ...product, image_url: BENDY60_MASTER, image_alt: 'Ověřený studiový náhled mlžítka BENDY' } : product} />
      {!isKruh && <div id="parametry" className="scroll-mt-36"><PdSpecs product={product} /></div>}
      {product.slug === 'ostrev-city' && <PdNozzleAnatomy />}
      {product.slug === 'mlzitko-steblo' && (
        <section className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#e7f6f7] p-6 md:p-9">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0b293b]">Kam vítr odnese mlhu ze STÉBLA?</h2>
              <p className="mt-2 text-slate-700">Otočte vítr, porovnejte jedno až tři mlžítka a přehrajte si cyklus mlžení.</p>
            </div>
            <a className="rounded-full bg-[#006878] px-6 py-3 font-semibold text-white" href="/aplikace/mlha-ve-vetru.html">Spustit simulátor</a>
          </div>
        </section>
      )}
      <AvenueConfigurator product={product} />
      {product.slug !== 'mlzitko-kruh' && <div id={bendyFullscreen ? undefined : 'galerie'} className="scroll-mt-36"><PdVisualGalleryCompact product={product} /></div>}
      {product.slug === 'ostrev-city' && <PdOstrevSiteComparison key={product.slug} />}
      {!bendyFullscreen && <PdInSpace product={product} />}
      {product.slug === 'mlzna-spirála' && <SpiralEditorialSections product={product} />}
      {['mlzitko-lizatko', 'lolli'].includes(product.slug) && <LizatkoEditorialSections product={product} />}
      {!isCinematicProduct(product) && <ProductMotionSection key={product.slug} product={product} />}
      <div id="vyhody" className="scroll-mt-24"><PdBenefits product={product} /></div>
      <div id="instalace" className="scroll-mt-24"><PdInstallationPrep product={product} /></div>
      <PdSuplaControl product={product} />
      <PdFaq product={product} />
      <div id="reference" className="scroll-mt-24">
        <PdReferences product={product} />
        {/mrak/i.test(`${product.slug || ''} ${product.name || ''}`) && (
          <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 lg:px-10">
            <Link to="/reference/mlzitko-mrak-soukroma-zahrada" className="inline-flex items-center gap-2 rounded-full border border-[#C9DFD5] bg-[#F3FAF6] px-4 py-2 text-xs font-semibold text-[#236A4E] transition-colors hover:bg-[#E1F3E9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236A4E]">
              Skutečná realizace · MRAK 1414 v soukromé zahradě <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      <section className="mx-auto max-w-7xl px-5 py-10"><div className="rounded-3xl border border-cyan-900/15 bg-[#eef8fb] p-7 md:p-10"><h2 className="text-2xl font-semibold">Filtrace a úprava vody pro mlžítko</h2><p className="mt-3 max-w-3xl text-slate-600">Kvalita vstupní vody ovlivňuje zanášení trysek a nároky na údržbu. Podle tvrdosti vody lze doplnit vhodnou filtraci nebo změkčovač.</p><Link to="/uprava-vody" className="mt-5 inline-flex font-semibold text-[#0b4860] underline underline-offset-4">Jak upravovat vodu pro nízkotlaká mlžítka →</Link></div></section>
      <PdClosingCta product={product} />
      <PdProductSuggestions product={product} />
    </div>
  );
}