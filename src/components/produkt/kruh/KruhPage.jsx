import React, { useState } from 'react';
import KruhHero from '@/components/produkt/kruh/KruhHero';
import KruhModelStrip from '@/components/produkt/kruh/KruhModelStrip';
import KruhViewer from '@/components/produkt/kruh/KruhViewer';
import KruhConfigurator from '@/components/produkt/kruh/KruhConfigurator';
import KruhInquiryDialog from '@/components/produkt/kruh/KruhInquiryDialog';
import PdSpecs from '@/components/produkt/new/PdSpecs';
import PdFaq from '@/components/produkt/new/PdFaq';

// Zjednodušená produktová stránka KRUH: scéna, modely, náhled, konfigurace a jedna cesta k poptávce.
export default function KruhPage({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [control, setControl] = useState('Ruční');
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const gallery = (Array.isArray(product.gallery_urls) ? product.gallery_urls : []).filter(Boolean);
  // Široký záběr brány v parku; podle něj jsou odečtené polohy trysek pro mlhu.
  const scene = gallery.find((url) => /cirsle-mlzitko-4/i.test(url)) || product.image_url;
  const openInquiry = () => setInquiryOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <KruhHero product={product} image={scene} onInquiry={openInquiry} />
      <KruhModelStrip product={product} />
      <KruhViewer name={product.name} photos={gallery.filter((url) => url !== scene)} />
      <KruhConfigurator product={product} quantity={quantity} onQuantity={setQuantity} control={control} onControl={setControl} onInquiry={openInquiry} />

      <section className="bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="font-semibold text-accent">Provoz a spotřeba</p>
          <h2 className="mt-3 text-[clamp(1.7rem,6vw,2.4rem)] font-bold text-secondary-foreground">Kolik vody spotřebuje {product.name}?</h2>
          <p className="mt-4 max-w-2xl text-secondary-foreground/75">
            Orientačně 6,4 až 17,7 l/h na jednu trysku M2. Počet trysek potvrdíme podle technického listu konkrétního provedení. Skutečná spotřeba závisí na tlaku vody a nastavení provozu.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-background px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Simulátor</p>
            <h2 className="mt-3 text-[clamp(1.7rem,6vw,2.4rem)] font-bold text-foreground">Kam vítr odnese mlhu?</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Nastavte rychlost a směr větru a sledujte, kam se mlha přesune. Simulátor počítá se sestavou mlžítek STÉBLO, chování mlhy ve větru platí obecně.</p>
          </div>
          <a href="/aplikace/mlha-ve-vetru.html" className="ds-btn-secondary inline-flex items-center">Spustit simulátor</a>
        </div>
      </section>

      <div className="product-detail-page darwin-product">
        <div id="parametry" className="scroll-mt-28">
          <PdSpecs product={{ ...product, water_consumption: '6,4–17,7 l/h na trysku M2 · počet trysek podle provedení' }} />
        </div>
        <PdFaq product={product} />
      </div>

      <KruhInquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} product={product} quantity={quantity} control={control} />
    </div>
  );
}