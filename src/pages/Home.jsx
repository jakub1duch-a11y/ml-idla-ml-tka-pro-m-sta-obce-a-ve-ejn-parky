import React, { Suspense, lazy, useEffect } from 'react';
import HomeFaqTeaser from '@/components/home/HomeFaqTeaser';
import { MotionConfig } from 'framer-motion';
import { setSEO } from '@/lib/seo';
import HomeZooPrahaHero from '@/components/home/new/HomeZooPrahaHero';
import MobileStickyBar from '@/components/home/new/MobileStickyBar';
import HomeGsapMotion from '@/components/home/new/HomeGsapMotion';
import '@/styles/reference-motion.css';
import '@/styles/home-clean-layout.css';

// Sekce pod hero se načítají až po prvním vykreslení → rychlejší první zobrazení.
const HomeProjectStudio = lazy(() => import('@/pages/Home2026').then(m => ({ default: m.HomeProjectStudio })));
const HomeOverview = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeOverview })));
const HomeTechnology = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeTechnology })));
const HomeHolmTec = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeHolmTec })));
const ProductPhotoGallery = lazy(() => import('@/components/home/new/ProductPhotoGallery'));
const ReferencesStrip = lazy(() => import('@/components/home/new/ReferencesStrip'));
const HomeMotionChapter = lazy(() => import('@/components/home/new/HomeMotionChapter'));
const HomeProofStory = lazy(() => import('@/components/home/new/HomeProofStory'));
const HomeInquiryForm = lazy(() => import('@/components/home/new/HomeInquiryForm'));

export default function Home() {
  useEffect(() => {
    setSEO({
      title: 'Mlžítka pro města, obce i zahrady | MLŽIDLA.cz',
      description: 'Nerezová mlžítka, mlžné brány a mlhoviště pro města, obce, parky i zahrady. Návrh, technické podklady a chytré řízení pro venkovní prostory.',
      keywords: 'mlžítka, mlžítka pro města, městská mlžítka, mlžítka pro obce, zahradní mlžítka, mlžné brány, mlhoviště, vodní mlha, ochlazování měst, mlžení veřejného prostoru',
      canonicalPath: '/',
      robots: 'index, follow',
    });
  }, []);

  return (
    <div className="home-atmosphere home-clean darwin-home">
      <MotionConfig reducedMotion="user">
        <HomeGsapMotion />
        <HomeZooPrahaHero />
        <Suspense fallback={<div className="min-h-[60vh] bg-[#07131D]" />}>
          <HomeOverview />
          <HomeProjectStudio />
          <HomeMotionChapter />
          <ProductPhotoGallery />
          <HomeProofStory />
          <HomeTechnology />
          <ReferencesStrip />
          <HomeHolmTec />
          <HomeInquiryForm />
          <HomeFaqTeaser />
          <section className="darwin-home-journal" aria-labelledby="home-journal-title">
            <div><p className="darwin-studio-label">Magazín MLŽIDLA</p><h2 id="home-journal-title">Novinky a inspirace</h2><p>Skutečné realizace, nové modely, technologie a praktické informace pro váš projekt.</p></div>
            <div className="darwin-journal-links"><a href="/blog">Číst magazín →</a><a href="/blog?sekce=realizace">Příběhy realizací →</a><a href="/blog?sekce=inspirace">Inspirace pro váš prostor →</a></div>
          </section>
        </Suspense>
        <MobileStickyBar />
      </MotionConfig>
    </div>
  );
}