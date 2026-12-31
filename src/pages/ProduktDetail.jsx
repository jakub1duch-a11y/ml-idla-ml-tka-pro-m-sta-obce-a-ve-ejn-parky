import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Droplets, ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackProductView } from '@/lib/ga4';
import { setSEO, getProductSEO } from '@/lib/seo';
import { isArchived } from '@/lib/newMedia';
import { getPublicProductIdentity } from '@/lib/publicProductIdentity';
import { getPublicProductMaterial } from '@/lib/publicProductFaq';
import KruhPage from '@/components/produkt/kruh/KruhPage';
import ProductPage from '@/components/produkt/simple/ProductPage';
import '@/styles/darwin-editorial-2027.css';
import BrandLoadingContent from '@/components/common/BrandLoadingContent';

export default function ProduktDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  useEffect(() => {
    let active=true;
    setLoading(true);
    setNotFound(false);
    base44.entities.Product.filter({ slug })
      .then((results) => {
        if (!active) return;
        if (!results || results.length === 0) { setNotFound(true); return; }
        const p = getPublicProductIdentity({ ...results[0], material: getPublicProductMaterial(results[0]) });
        if (isArchived(p.slug)) { setNotFound(true); return; }
        setProduct(p);
        trackProductView(p.name, p.slug, p.category_id);
        setSEO({ ...getProductSEO(p), robots: 'index, follow' });
      })
      .catch(() => {if(active)setNotFound(true);})
      .finally(() => {if(active)setLoading(false);});
    return ()=>{active=false;};
  }, [slug]);

  if (loading) return (
    <div className="flex min-h-screen items-center justify-center bg-secondary">
      <BrandLoadingContent />
    </div>
  );

  if (notFound || !product) return (
    <section className="flex min-h-[70svh] items-center justify-center bg-background px-5 pb-20 pt-32">
      <div className="w-full max-w-2xl border border-border bg-card p-7 text-center sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center bg-muted text-primary"><Droplets size={26} strokeWidth={1.5} aria-hidden="true" /></span>
        <p className="mt-6 font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Produktový katalog</p>
        <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Tento detail se nám nepodařilo načíst.</h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">Produkt může mít aktualizovaný odkaz nebo právě upravujeme jeho podklady. Prohlédněte si aktuální katalog, případně nám pošlete nezávaznou poptávku — pomůžeme vám najít správnou variantu.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/katalog-mlzitek" className="ds-btn-secondary inline-flex items-center justify-center gap-2">Prohlédnout katalog <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link to="/poptavka" className="ds-btn-outline inline-flex items-center justify-center">Nezávazně poptat řešení</Link>
        </div>
      </div>
    </section>
  );

  if (product.slug === 'mlzitko-kruh') return <KruhPage key={product.slug} product={product} />;
  return <ProductPage key={product.slug} product={product} />;
}