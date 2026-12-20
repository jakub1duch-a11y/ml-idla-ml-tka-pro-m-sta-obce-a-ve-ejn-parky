import React, { useRef, useState } from 'react';
import QuickInquiryDialog from '@/components/forms/QuickInquiryDialog';
import ProductSceneHero from '@/components/produkt/simple/ProductSceneHero';
import ProductViewer from '@/components/produkt/viewer/ProductViewer';
import MistSimulatorTeaser from '@/components/produkt/simple/MistSimulatorTeaser';
import GateVariantHero from '@/components/produkt/new/GateVariantHero';
import GateWorkshopGallery from '@/components/produkt/new/GateWorkshopGallery';
import EveningOfferScene from '@/components/produkt/simple/EveningOfferScene';
import AvenueConfigurator from '@/components/produkt/avenue/AvenueConfigurator';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import ProductTechnicalDialog from '@/components/produkt/simple/ProductTechnicalDialog';
import PdFaq from '@/components/produkt/new/PdFaq';
import { getProductPageMedia, getProductEveningScene } from '@/lib/productPageMedia';

// Produktová stránka podle vzoru KRUHU: scéna, modely, snímky, podrobná konfigurace a jedna cesta k poptávce.
export default function ProductPage({ product }) {
  const techRef = useRef(null);
  const openTechnical = (event) => techRef.current?.(event.currentTarget);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const isGate = product.slug === 'mlzna-brana-gate';
  const { scene, photos } = getProductPageMedia(product);
  const eveningScene = getProductEveningScene(product.slug);
  const openInquiry = () => setInquiryOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isGate
        ? <div className="pt-[var(--site-header-height)]"><GateVariantHero product={product} onTechnical={openTechnical} /></div>
        : <ProductSceneHero key={product.slug} product={product} image={scene} eveningImage={eveningScene?.url} eveningLabel={eveningScene?.label} onInquiry={openInquiry} onTechnical={openTechnical} />}
      <KruhModelStrip product={product} />
      {!isGate && <ProductViewer slug={product.slug} name={product.name} photos={photos} />}
      {isGate && <GateWorkshopGallery />}
      {['bendy-alej', 'mlzitko-steblo'].includes(product.slug) && <EveningOfferScene singleProduct={product.slug === 'mlzitko-steblo'} />}
      <AvenueConfigurator product={product} />

      <MistSimulatorTeaser />
      <ProductTechnicalDialog product={product} apiRef={techRef} onInquiry={openInquiry} />
      <QuickInquiryDialog key={product.slug} open={inquiryOpen} onOpenChange={setInquiryOpen} product={product} />

      <div className="product-detail-page darwin-product">
        <PdFaq product={product} />
      </div>
    </div>
  );
}