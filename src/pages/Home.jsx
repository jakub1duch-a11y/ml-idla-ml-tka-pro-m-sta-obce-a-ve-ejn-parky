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
const MlzidlaMotionCards = lazy(() => import('@/components/home/new/MlzidlaMotionCards'));
const HomeOverview = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeOverview })));
const HomeTechnology = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeTechnology })));
const HomeHolmTec = lazy(() => import('@/components/home/new/HomeEditorialSections').then(m => ({ default: m.HomeHolmTec })));
const ProductPhotoGallery = lazy(() => import('@/components/home/new/ProductPhotoGallery'));
const ReferencesStrip = lazy(() => import('@/components/home/new/ReferencesStrip'));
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
    <div className="home-atmosphere home-clean">
      <MotionConfig reducedMotion="user">
        <HomeGsapMotion />
        <HomeZooPrahaHero />
        <Suspense fallback={<div className="min-h-[60vh] bg-[#07131D]" />}>
          <HomeOverview />
          <ProductPhotoGallery />
          <MlzidlaMotionCards />
          <HomeTechnology />
          <ReferencesStrip />
          <HomeHolmTec />
          <HomeInquiryForm />
          <HomeFaqTeaser />
        </Suspense>
        <MobileStickyBar />
      </MotionConfig>
    </div>
  );
}