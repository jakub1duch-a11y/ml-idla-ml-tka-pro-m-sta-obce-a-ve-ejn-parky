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
import { getProductPageMedia } from '@/lib/productPageMedia';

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
        : <ProductSceneHero product={product} image={scene} onInquiry={toConfigurator} onTechnical={openTechnical} />}
      <KruhModelStrip product={product} />
      {!isGate && <ProductViewer slug={product.slug} name={product.name} photos={photos} />}
      <AvenueConfigurator product={product} />

      {product.water_consumption && (
        <section className="bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10">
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
      <ProductTechnicalDialog product={product} apiRef={techRef} onInquiry={toConfigurator} />

      <div className="product-detail-page darwin-product">
        <PdFaq product={product} />
      </div>
    </div>
  );
}