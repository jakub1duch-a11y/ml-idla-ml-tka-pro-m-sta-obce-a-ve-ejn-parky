import React from 'react';
import { useReducedMotion } from 'framer-motion';
import ProductSceneHero from '@/components/produkt/simple/ProductSceneHero';
import ProductCinematicStory, { hasCinematicStory } from '@/components/produkt/cinematic/ProductCinematicStory';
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
import { getProductPageMedia } from '@/lib/productPageMedia';

// Produktová stránka podle vzoru KRUHU: scéna, modely, snímky, podrobná konfigurace a jedna cesta k poptávce.
export default function ProductPage({ product }) {
  const reduced = useReducedMotion();
  const isGate = product.slug === 'mlzna-brana-gate' && (Boolean(product.visual_master_verified && product.visual_master_reference_url) || (Array.isArray(product.variants) && product.variants.some(v => v?.name)));
  const { scene, photos } = getProductPageMedia(product);
  const toConfigurator = () => document.getElementById('konfigurator-aleje')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isGate
        ? <GateVariantHero product={product} />
        : hasCinematicStory(product.slug)
          ? <ProductCinematicStory product={product} onInquiry={toConfigurator} />
          : <ProductSceneHero product={product} image={scene} photos={photos} onInquiry={toConfigurator} />}
      <KruhModelStrip product={product} />
      {!isGate && <ProductViewer slug={product.slug} name={product.name} photos={photos} autoMist={product.slug === 'linea-mlzitko'} />}
      <ProductFilmLibrary product={product} />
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

      <div className="product-detail-page darwin-product">
        <div id="parametry" className="scroll-mt-28"><PdSpecs product={product} /></div>
        <PdFaq product={product} />
      </div>
      <ProductNextStep product={product} onInquiry={toConfigurator} actionLabel="Pokračovat ke konfiguraci" related={CINEMATIC_RELATED[product.slug]} />
    </div>
  );
}