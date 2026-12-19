import React, { useState } from 'react';
import ProductSceneHero from '@/components/produkt/simple/ProductSceneHero';
import ProductPhotoViewer from '@/components/produkt/simple/ProductPhotoViewer';
import MistSimulatorTeaser from '@/components/produkt/simple/MistSimulatorTeaser';
import GateVariantHero from '@/components/produkt/new/GateVariantHero';
import AvenueConfigurator from '@/components/produkt/avenue/AvenueConfigurator';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import KruhConfigurator from '@/components/produkt/kruh/KruhConfigurator';
import KruhInquiryDialog from '@/components/produkt/kruh/KruhInquiryDialog';
import PdSpecs from '@/components/produkt/new/PdSpecs';
import PdFaq from '@/components/produkt/new/PdFaq';
import { getProductPageMedia } from '@/lib/productPageMedia';

// Produktová stránka podle vzoru KRUHU: scéna, modely, snímky, konfigurace a jedna cesta k poptávce.
export default function ProductPage({ product }) {
  const isGate = product.slug === 'mlzna-brana-gate';
  const variants = !isGate && Array.isArray(product.variants) ? product.variants.map((item) => item.name).filter(Boolean) : [];
  const [quantity, setQuantity] = useState(1);
  const [control, setControl] = useState('Ruční');
  const [variant, setVariant] = useState(variants.length > 1 ? variants[0] : '');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const { scene, photos } = getProductPageMedia(product);
  const openInquiry = () => setInquiryOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isGate
        ? <div className="pt-[var(--site-header-height)]"><GateVariantHero product={product} /></div>
        : <ProductSceneHero product={product} image={scene} onInquiry={openInquiry} />}
      <KruhModelStrip product={product} />
      {!isGate && <ProductPhotoViewer name={product.name} photos={photos} />}
      <KruhConfigurator
        product={product}
        quantity={quantity}
        onQuantity={setQuantity}
        control={control}
        onControl={setControl}
        variants={variants.length > 1 ? variants : []}
        variant={variant}
        onVariant={setVariant}
        onInquiry={openInquiry}
      />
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

      <KruhInquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} product={product} quantity={quantity} control={control} variant={variant} />
    </div>
  );
}