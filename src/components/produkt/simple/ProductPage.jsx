import BendyFamilyChoice from '@/components/produkt/simple/BendyFamilyChoice';
import ProductInspirationGallery from '@/components/produkt/simple/ProductInspirationGallery';
import ProductPortfolio from '@/components/produkt/simple/ProductPortfolio';
import React, { useState } from 'react';
import {Link} from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import {ProductSalesHero,ProductSalesChapters,ProductSupplement} from '@/components/produkt/simple/ProductSalesStory';
import MrakFamilyCarousel,{isMrakFamily} from '@/components/produkt/simple/MrakFamilyCarousel';
import ProductWorkshop from '@/components/produkt/simple/ProductWorkshop';
import BendyScrollFilm from '@/components/produkt/cinematic/BendyScrollFilm';
import { CINEMATIC_RELATED } from '@/components/produkt/cinematic/cinematicStories';
import ProductFilmLibrary from '@/components/produkt/cinematic/ProductFilmLibrary';
import ProductViewer from '@/components/produkt/viewer/ProductViewer';
import MistSimulatorTeaser from '@/components/produkt/simple/MistSimulatorTeaser';
import GateVariantHero from '@/components/produkt/new/GateVariantHero';
import AvenueConfigurator from '@/components/produkt/avenue/AvenueConfigurator';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import PdSpecs from '@/components/produkt/new/PdSpecs';
import PdFaq from '@/components/produkt/new/PdFaq';
import ProductNextStep from '@/components/produkt/simple/ProductNextStep';
import { getPortfolioPrimary } from '@/lib/productPortfolio.mjs';
import { getReviewedViewerPhotos } from '@/lib/productPageMedia';
import KruhConfigurator from '@/components/produkt/kruh/KruhConfigurator';
import ProductVariantPreview,{ArmistProfileSwitch} from '@/components/produkt/simple/ProductVariantPreview';
import { getVariantRecords } from '@/lib/productVariantMedia.mjs';
import KruhInquiryDialog from '@/components/produkt/kruh/KruhInquiryDialog';

// Prodejní produktová stránka: představení a důkazy před variantami; poptávka a technická data zachovány.
export default function ProductPage({ product }) {
  const reduced = useReducedMotion();
  const variantRecords=getVariantRecords(product);
  const variants=variantRecords.map(v=>v.name);
  const [quantity, setQuantity] = useState(1);
  const [control, setControl] = useState('Poradit s výběrem');
  const [variant, setVariant] = useState(variants.length === 1 ? variants[0] : '');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [operatingRequest,setOperatingRequest]=useState(null);
  const openInquiry = (selection) => {
    if (typeof selection === 'string') setVariant(selection);
    if(selection?.operatingRequest){if(variants.includes(selection.variantName))setVariant(selection.variantName);setOperatingRequest(selection.operatingRequest);}else setOperatingRequest(null);
    setInquiryOpen(true);
  };
  const isGate = product.slug === 'mlzna-brana-gate' && (Boolean(product.visual_master_verified && product.visual_master_reference_url) || (Array.isArray(product.variants) && product.variants.some(v => v?.name)));
  const photos=product.slug==='teepee'?[getPortfolioPrimary(product)?.url].filter(Boolean):getReviewedViewerPhotos(product).filter(url=>!/(patka|flange|zemni-vrut)/i.test(url));
  const selectedRecord=variantRecords.find(row=>row.name===variant);
  const toConfigurator = () => document.getElementById('vyber-provedeni')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

  return (
    <div className="arch-product min-h-screen bg-background text-foreground">
      {isMrakFamily(product.slug)?<MrakFamilyCarousel product={product} onInquiry={openInquiry}/>:<ProductSalesHero product={product} onInquiry={openInquiry} onConfigure={toConfigurator} />}
      <ProductSalesChapters product={product} onInquiry={openInquiry} />
      <ProductWorkshop product={product} />

      <section id="vyber-provedeni" className="scroll-mt-28 border-t border-border pt-10" aria-label="Výběr a konfigurace produktu">
        <ArmistProfileSwitch product={product} />
        <BendyFamilyChoice product={product} onInquiry={openInquiry} />
        {isGate && <GateVariantHero product={product} onInquiry={openInquiry} embedded onVariantChange={setVariant} />}
        <KruhConfigurator product={product} quantity={quantity} onQuantity={setQuantity}
          control={control} onControl={setControl} onInquiry={openInquiry}
          variants={variants} variant={variant} onVariant={setVariant}
          variantPreview={!isGate&&variantRecords.length>0?<ProductVariantPreview product={product} records={variantRecords} variant={variant} onVariant={setVariant}/>:null} />
        <AvenueConfigurator product={product} />
      </section>
      <ProductPortfolio product={product} />
      {product.slug==='aura-mlzitko' && <section className="mx-auto max-w-6xl px-5 py-5"><Link to="/reference/mlzitko-aura-domov-palata-praha-5" className="mlz-sales-inline">Reference AURA · Domov Palata, Praha 5 →</Link></section>}
      {product.slug === 'teepee' && <section className="mx-auto max-w-6xl px-5 py-5"><Link to="/reference/teepee-nove-mesto-na-morave" className="mlz-sales-inline">Doložená realizace TEEPEE v Novém Městě na Moravě →</Link></section>}
      {product.slug !== 'aura-mlzitko' && <ProductSupplement title="Galerie, filmy a interaktivní pohled" subtitle="Další snímky a názorné ukázky podle konkrétního produktu.">
        {product.slug === 'mlzitko-bendy' && <BendyScrollFilm onInquiry={openInquiry} />}
        {product.slug !== 'teepee' && product.slug !== 'aura-mlzitko' && <><ProductFilmLibrary product={product} /><ProductInspirationGallery product={product} /></>}
        {!isGate && !selectedRecord && product.slug !== 'aura-mlzitko' && <ProductViewer key={product.slug} slug={product.slug} name={product.name} photos={photos} autoMist={false} />}
      </ProductSupplement>}

      {product.water_consumption && (
        <section className="arch-product-operation bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10">
          <div className="mx-auto max-w-5xl">
            <p className="font-semibold text-accent">Provoz a spotřeba</p>
            <h2 className="mt-3 text-[clamp(1.7rem,6vw,2.4rem)] font-bold text-secondary-foreground">Kolik vody spotřebuje {product.name}?</h2>
            <p className="mt-4 max-w-2xl text-secondary-foreground/75">
              {product.water_consumption}. Skutečná spotřeba závisí na tlaku vody a nastavení provozu.
            </p>
          </div>
        </section>
      )}

      <MistSimulatorTeaser />

      <div className="product-detail-page darwin-product">
        <div id="parametry" className="scroll-mt-28"><PdSpecs product={product} /></div>
        <PdFaq product={product} />
      </div>
      <ProductNextStep product={product} onInquiry={openInquiry} actionLabel="Poptat cenu mlžítka" related={CINEMATIC_RELATED[product.slug]} />
      <KruhModelStrip product={product} />
      <KruhInquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} product={product}
        quantity={quantity} control={control} variant={variant} variants={[...new Set([...variants, ...(variant ? [variant] : [])])]}
        onQuantity={setQuantity} onControl={setControl} onVariant={setVariant} operatingRequest={operatingRequest} />
    </div>
  );
}