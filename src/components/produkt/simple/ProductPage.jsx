import React, { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import ProductSceneHero from '@/components/produkt/simple/ProductSceneHero';
import ProductViewer from '@/components/produkt/viewer/ProductViewer';
import MistSimulatorTeaser from '@/components/produkt/simple/MistSimulatorTeaser';
import GateVariantHero from '@/components/produkt/new/GateVariantHero';
import AvenueConfigurator from '@/components/produkt/avenue/AvenueConfigurator';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import ProductTechnicalDialog from '@/components/produkt/simple/ProductTechnicalDialog';
import PdFaq from '@/components/produkt/new/PdFaq';
import { getProductPageMedia, getProductEveningScene } from '@/lib/productPageMedia';

// Produktová stránka podle vzoru KRUHU: scéna, modely, snímky, podrobná konfigurace a jedna cesta k poptávce.
export default function ProductPage({ product }) {
  const techRef = useRef(null);
  const openTechnical = (event) => techRef.current?.(event.currentTarget);
  const reduced = useReducedMotion();
  const isGate = product.slug === 'mlzna-brana-gate';
  const { scene, photos } = getProductPageMedia(product);
  const toConfigurator = () => document.getElementById('konfigurator-aleje')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isGate
        ? <div className="pt-[var(--site-header-height)]"><GateVariantHero product={product} onTechnical={openTechnical} /></div>
        : <ProductSceneHero product={product} image={scene} eveningImage={getProductEveningScene(product.slug)} onInquiry={toConfigurator} onTechnical={openTechnical} />}
      <KruhModelStrip product={product} />
      {!isGate && <ProductViewer slug={product.slug} name={product.name} photos={photos} />}
      <AvenueConfigurator product={product} />

      <MistSimulatorTeaser />
      <ProductTechnicalDialog product={product} apiRef={techRef} onInquiry={toConfigurator} />

      <div className="product-detail-page darwin-product">
        <PdFaq product={product} />
      </div>
    </div>
  );
}