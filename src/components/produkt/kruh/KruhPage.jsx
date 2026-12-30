import React, { useState } from 'react';
import {ProductSalesHero,ProductSalesChapters,ProductSupplement} from '@/components/produkt/simple/ProductSalesStory';
import ProductWorkshop from '@/components/produkt/simple/ProductWorkshop';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import ProductViewer from '@/components/produkt/viewer/ProductViewer';
import ProductPortfolio from '@/components/produkt/simple/ProductPortfolio';
import KruhConfigurator from '@/components/produkt/kruh/KruhConfigurator';
import KruhInquiryDialog from '@/components/produkt/kruh/KruhInquiryDialog';
import MistSimulatorTeaser from '@/components/produkt/simple/MistSimulatorTeaser';
import PdSpecs from '@/components/produkt/new/PdSpecs';
import PdFaq from '@/components/produkt/new/PdFaq';
import ProductNextStep from '@/components/produkt/simple/ProductNextStep';

// Zjednodušená produktová stránka KRUH: scéna, modely, náhled, konfigurace a jedna cesta k poptávce.
export default function KruhPage({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [control, setControl] = useState('Poradit s výběrem');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [operatingRequest,setOperatingRequest]=useState(null);

  const gallery = (Array.isArray(product.gallery_urls) ? product.gallery_urls : []).filter(Boolean);
  // Široký záběr brány v parku; podle něj jsou odečtené polohy trysek pro mlhu.
  const scene = gallery.find((url) => /cirsle-mlzitko-4/i.test(url)) || product.image_url;
  const openInquiry = (selection) => {setOperatingRequest(selection?.operatingRequest||null);setInquiryOpen(true);};

  return (
    <div className="arch-product min-h-screen bg-background text-foreground">
      <ProductSalesHero product={product} onInquiry={openInquiry} />
      <ProductSalesChapters product={product} onInquiry={openInquiry} />
      <ProductWorkshop product={product} />
      <div id="vyber-provedeni" className="scroll-mt-28 border-t border-border pt-10"><KruhConfigurator product={product} quantity={quantity} onQuantity={setQuantity} control={control} onControl={setControl} onInquiry={openInquiry} /></div>
      <ProductPortfolio product={product} />
      <ProductSupplement title="Interaktivní pohled" subtitle="Orientační 3D skica a další snímky."><ProductViewer slug={product.slug} name={product.name} photos={gallery.filter((url) => url !== scene && !/(patka|flange|zemni-vrut)/i.test(url))} /></ProductSupplement>

      <section className="arch-product-operation bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="font-semibold text-accent">Provoz a spotřeba</p>
          <h2 className="mt-3 text-[clamp(1.7rem,6vw,2.4rem)] font-bold text-secondary-foreground">Kolik vody spotřebuje {product.name}?</h2>
          <p className="mt-4 max-w-2xl text-secondary-foreground/75">
            Orientačně 6,4 až 17,7 l/h na jednu trysku M2. Počet trysek potvrdíme podle technického listu konkrétního provedení. Skutečná spotřeba závisí na tlaku vody a nastavení provozu.
          </p>
        </div>
      </section>

      <MistSimulatorTeaser />

      <div className="product-detail-page darwin-product">
        <div id="parametry" className="scroll-mt-28">
          <PdSpecs product={{ ...product, water_consumption: '6,4–17,7 l/h na trysku M2 · počet trysek podle provedení' }} />
        </div>
        <PdFaq product={product} />
      </div>

      <ProductNextStep product={product} onInquiry={openInquiry} />
      <KruhModelStrip product={product} />
      <KruhInquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} product={product} quantity={quantity} control={control} onQuantity={setQuantity} onControl={setControl} operatingRequest={operatingRequest} />
    </div>
  );
}