import { BENDY_VARIANTS } from '@/lib/bendyVariants';
import BendyFamilyChoice from '@/components/produkt/simple/BendyFamilyChoice';
import ProductInspirationGallery from '@/components/produkt/simple/ProductInspirationGallery';
import ProductPortfolio from '@/components/produkt/simple/ProductPortfolio';
import React, { useState } from 'react';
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
import { getProductDesignHero } from '@/lib/productDesignHero';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { getProductPageMedia, getReviewedViewerPhotos } from '@/lib/productPageMedia';
import KruhConfigurator from '@/components/produkt/kruh/KruhConfigurator';
import ProductVariantPreview,{ArmistProfileSwitch} from '@/components/produkt/simple/ProductVariantPreview';
import { getVariantRecords,getVariantMedia,getArmistProfiles } from '@/lib/productVariantMedia.mjs';
import KruhInquiryDialog from '@/components/produkt/kruh/KruhInquiryDialog';

// Produktová stránka podle vzoru KRUHU: scéna, modely, snímky, podrobná konfigurace a jedna cesta k poptávce.
export default function ProductPage({ product }) {
  const reduced = useReducedMotion();
<<<<<<< HEAD
  const variants = product.slug === 'mlzitko-bendy' ? Object.values(BENDY_VARIANTS) : [...new Set((Array.isArray(product.variants) ? product.variants : []).map(v => String(v?.name || '').trim()).filter(Boolean))];
=======
  const variantRecords=getVariantRecords(product);
  const variants=variantRecords.map(v=>v.name);
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
  const [quantity, setQuantity] = useState(1);
  const [control, setControl] = useState('Poradit s výběrem');
  const [variant, setVariant] = useState(variants.length === 1 ? variants[0] : '');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const openInquiry = (selection) => {
    if (typeof selection === 'string') setVariant(selection);
    setInquiryOpen(true);
  };
  const isGate = product.slug === 'mlzna-brana-gate' && (Boolean(product.visual_master_verified && product.visual_master_reference_url) || (Array.isArray(product.variants) && product.variants.some(v => v?.name)));
  const { scene } = getProductPageMedia(product);
  const photos=getReviewedViewerPhotos(product);
  const selectedRecord=variantRecords.find(row=>row.name===variant);
  const selectedMedia=selectedRecord?getVariantMedia(product,selectedRecord):null;
  const armist=getArmistProfiles(product.slug).find(row=>row.current);
  const staticExact=armist?.url || (selectedMedia?.kind==='catalog'?selectedMedia.url:'');
  // Preserve family films as inspiration; the selected SKU's neutral, labelled preview is separate below.
  // A static hero must not show a different variant when a precise selection has no approved image.
  const staticPending=Boolean(selectedRecord&&!staticExact&&variantRecords.length>1);
  const pendingContext=getProductDesignHero(product.slug);
  const safePendingContext=pendingContext&&isProductMediaAllowed(product,pendingContext)?pendingContext:'';
  const toConfigurator = () => document.getElementById('konfigurator-aleje')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

  return (
    <div className="arch-product min-h-screen bg-background text-foreground">
      {isGate
        ? <GateVariantHero product={product} onInquiry={openInquiry} />
        : hasCinematicStory(product.slug)
          ? <ProductCinematicStory product={product} onInquiry={openInquiry} onConfigure={toConfigurator} />
          : <ProductSceneHero key={product.slug+'|'+(staticExact||staticPending&&variant||'family')} product={product} image={staticExact||(staticPending?safePendingContext:scene)} photos={staticExact||staticPending?[]:photos} onInquiry={openInquiry} onConfigure={toConfigurator} />}
      <ArmistProfileSwitch product={product} />
      <BendyFamilyChoice product={product} onInquiry={openInquiry} />
      <KruhModelStrip product={product} />
      <KruhConfigurator product={product} quantity={quantity} onQuantity={setQuantity}
        control={control} onControl={setControl} onInquiry={openInquiry}
        variants={variants} variant={variant} onVariant={setVariant}
        variantPreview={!isGate&&variantRecords.length>0?<ProductVariantPreview product={product} records={variantRecords} variant={variant} onVariant={setVariant}/>:null} />
      {!isGate && !selectedRecord && <ProductViewer key={product.slug} slug={product.slug} name={product.name} photos={photos} autoMist={product.slug === 'linea-mlzitko'} />}
      <ProductPortfolio product={product} />
      <ProductFilmLibrary product={product} />
      <ProductInspirationGallery product={product} />
      <AvenueConfigurator product={product} />

      {product.water_consumption && (
<<<<<<< HEAD
        <section className="mist-operation-band bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10">
=======
        <section className="arch-product-operation bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10">
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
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
      <KruhInquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} product={product}
        quantity={quantity} control={control} variant={variant} variants={[...new Set([...variants, ...(variant ? [variant] : [])])]}
        onQuantity={setQuantity} onControl={setControl} onVariant={setVariant} />
    </div>
  );
}