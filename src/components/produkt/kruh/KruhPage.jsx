import React, { useRef, useState } from 'react';
import KruhHero from '@/components/produkt/kruh/KruhHero';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import ProductViewer from '@/components/produkt/viewer/ProductViewer';
import KruhConfigurator from '@/components/produkt/kruh/KruhConfigurator';
import KruhInquiryDialog from '@/components/produkt/kruh/KruhInquiryDialog';
import MistSimulatorTeaser from '@/components/produkt/simple/MistSimulatorTeaser';
import ProductTechnicalDialog from '@/components/produkt/simple/ProductTechnicalDialog';
import PdFaq from '@/components/produkt/new/PdFaq';

// Zjednodušená produktová stránka KRUH: scéna, modely, náhled, konfigurace a jedna cesta k poptávce.
export default function KruhPage({ product }) {
  const techRef = useRef(null);
  const openTechnical = (event) => techRef.current?.(event.currentTarget);
  const [quantity, setQuantity] = useState(1);
  const [control, setControl] = useState('Ruční');
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const gallery = (Array.isArray(product.gallery_urls) ? product.gallery_urls : []).filter(Boolean);
  // Široký záběr brány v parku; podle něj jsou odečtené polohy trysek pro mlhu.
  const scene = gallery.find((url) => /cirsle-mlzitko-4/i.test(url)) || product.image_url;
  const openInquiry = () => setInquiryOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <KruhHero product={product} image={scene} onInquiry={openInquiry} onTechnical={openTechnical} />
      <KruhModelStrip product={product} />
      <ProductViewer slug={product.slug} name={product.name} photos={gallery.filter((url) => url !== scene)} />
      <KruhConfigurator product={product} quantity={quantity} onQuantity={setQuantity} control={control} onControl={setControl} onInquiry={openInquiry} onTechnical={openTechnical} />

      <MistSimulatorTeaser />

      <div className="product-detail-page darwin-product">
        <PdFaq product={product} />
      </div>

      <ProductTechnicalDialog product={{ ...product, water_consumption: '6,4–17,7 l/h na trysku M2 · počet trysek podle provedení' }} apiRef={techRef} onInquiry={openInquiry} />
      <KruhInquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} product={product} quantity={quantity} control={control} />
    </div>
  );
}