import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { setSEO } from '@/lib/seo';
import { trackFunnelStep } from '@/lib/ga4';
import { preparePublicCatalogProducts } from '@/lib/publicCatalogProducts';
import { SPACE_RECOMMENDATIONS, rankProductsForSpace } from '@/lib/catalogSpaceRecommendations';
import { GUIDE_SPACES } from '@/components/pruvodce/guideSpaces';
import SpaceOptionCard from '@/components/pruvodce/SpaceOptionCard';
import CatalogCard from '@/components/kolekce/CatalogCard';
import GuideModelGallery from '@/components/pruvodce/GuideModelGallery';
import { useGuideMedia } from '@/components/pruvodce/useGuideMedia';
import { getReferences, getRealPhotos, getVisuals } from '@/components/pruvodce/guideMedia';

export default function PruvodceVyberem() {
  const [searchParams, setSearchParams] = useSearchParams();
  const space = SPACE_RECOMMENDATIONS[searchParams.get('prostor')] ? searchParams.get('prostor') : null;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const resultsRef = useRef(null);
  const deepLinkScrolled = useRef(false);

  useEffect(() => {
    setSEO({
      title: 'Průvodce výběrem mlžítka podle prostoru | MLŽIDLA®',
      description: 'Vyberte typ prostoru a doporučíme tři nejvhodnější modely mlžítek z naší nabídky — pro město, zahradu, školu, sportoviště, gastro i akce.',
      canonicalPath: '/pruvodce-vyberem',
    });
    base44.entities.Product.list('name', 200)
      .then((list) => setProducts(preparePublicCatalogProducts(list || [])))
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  const picks = useMemo(() => (space ? rankProductsForSpace([...products], space).slice(0, 3) : []), [products, space]);
  const selected = GUIDE_SPACES.find((item) => item.value === space);
  const { realizace, renders } = useGuideMedia(picks);
  const galleries = useMemo(() => picks
    .map((product) => {
      const references = getReferences(product, realizace, space);
      return { product, references, photos: getRealPhotos(references), visuals: getVisuals(product, renders, space) };
    })
    .filter((item) => item.photos.length || item.visuals.length), [picks, realizace, renders, space]);

  useEffect(() => {
    if (!space || loading || deepLinkScrolled.current || window.location.hash !== '#doporuceni') return;
    deepLinkScrolled.current = true;
    const frame = requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [space, loading]);

  const select = (value) => {
    setSearchParams({ prostor: value }, { replace: true });
    trackFunnelStep('pruvodce', 'space_selected', value);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const inquiryUrl = selected && `/poptavka?${new URLSearchParams({
    produkt: picks[0]?.slug || '',
    zprava: `Průvodce výběrem · typ prostoru: ${selected.title}. Doporučené modely: ${picks.map((p) => p.name).join(', ')}.`,
  }).toString()}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="bg-secondary px-5 pb-12 pt-32 text-secondary-foreground sm:px-8 lg:px-10 lg:pt-40">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase text-accent">// Průvodce výběrem</p>
          <h1 className="mt-3 max-w-3xl font-bold text-secondary-foreground">Které mlžítko se hodí do vašeho prostoru?</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary-foreground/80">Od vybraného prostoru k vhodnému modelu. Jedna odpověď, až tři doporučené produkty a možnost nezávazně poptat konkrétní řešení.</p>
          <ol className="mt-8 grid max-w-3xl grid-cols-1 gap-2 text-sm sm:grid-cols-3" aria-label="Jak průvodce funguje">
            {['Vyberte typ prostoru', 'Porovnejte doporučené modely', 'Upřesněte svůj projekt'].map((step, index) => <li key={step} className="flex items-center gap-3 rounded-xl border border-white/15 px-4 py-3"><span className="font-mono font-bold text-accent">0{index+1}</span><span>{step}</span></li>)}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        <h2 id="pruvodce-prostor" className="font-bold text-foreground">Kam mlžítko plánujete?</h2>
        <div role="group" aria-labelledby="pruvodce-prostor" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_SPACES.map((option) => (
            <SpaceOptionCard key={option.value} option={option} active={space === option.value} onSelect={select} />
          ))}
        </div>

        <div id="doporuceni" ref={resultsRef} className="scroll-mt-28 pt-12" aria-live="polite">
          {!selected ? (
            <p className="border-l-2 border-accent pl-4 text-sm text-muted-foreground">Vyberte typ prostoru a zobrazíme doporučené modely.</p>
          ) : loading ? (
            <div className="flex justify-center py-16"><Loader size={24} className="animate-spin text-muted-foreground" aria-label="Načítám doporučení" /></div>
          ) : picks.length === 0 ? (
            <p className="text-sm text-muted-foreground" role="status">{loadError ? 'Doporučení se nepodařilo načíst. Obnovte stránku nebo nám napište.' : 'Pro tento prostor teď nemáme doporučení. Napište nám a navrhneme řešení na míru.'}</p>
          ) : (
            <>
              <p className="font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Doporučení · {selected.title}</p>
              <h2 className="mt-3 font-bold text-foreground">Tyto modely doporučujeme jako první</h2>
              <p className="mt-4 max-w-3xl text-muted-foreground">{SPACE_RECOMMENDATIONS[space].text} Vhodnost instalace potvrdíme podle konkrétního místa.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {picks.map((product, index) => <CatalogCard key={product.slug} product={product} recommended={index === 0} />)}
              </div>
              {galleries.length > 0 && (
                <section className="mt-14" aria-labelledby="pruvodce-galerie">
                  <h2 id="pruvodce-galerie" className="font-bold text-foreground">Jak doporučené modely vypadají v prostoru</h2>
                  <p className="mt-4 max-w-3xl text-muted-foreground">U každého modelu nejdřív ukazujeme fotografie skutečných instalací. Vizualizace návrhu jsou označené zvlášť a slouží jako inspirace.</p>
                  <div className="mt-8 space-y-6">
                    {galleries.map((item) => <GuideModelGallery key={item.product.slug} {...item} />)}
                  </div>
                </section>
              )}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link to={inquiryUrl} className="ds-btn-primary inline-flex items-center justify-center">Nezávazně poptat doporučení</Link>
                <Link to="/katalog-mlzitek" className="ds-btn-outline inline-flex items-center justify-center">Zobrazit celý katalog</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}