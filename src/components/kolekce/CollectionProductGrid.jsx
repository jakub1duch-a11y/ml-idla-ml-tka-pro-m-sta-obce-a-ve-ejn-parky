import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { normalizeProductMedia } from '@/lib/optimizedMedia';
import { isPublicCatalogProduct } from '@/lib/publicCatalogProducts';
import CatalogCard from '@/components/kolekce/CatalogCard';

// Zachovává pořadí kolekce přesně podle productSlugs.
const orderProducts = (items, collection) => {
  if (collection.includeAll) return [...items].sort((a, b) => a.slug === collection.lastSlug ? 1 : b.slug === collection.lastSlug ? -1 : a.name.localeCompare(b.name, 'cs'));
  return (collection.productSlugs || []).map((slug) => items.find((item) => item.slug === slug)).filter(Boolean);
};

export default function CollectionProductGrid({ collection }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    setProducts([]);
    base44.entities.Product.list().then((items) => setProducts(orderProducts((items || []).filter(isPublicCatalogProduct).map(normalizeProductMedia), collection))).catch(() => setProducts([]));
  }, [collection]);

  if (!products.length) return <section id="produkty" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 lg:px-10"><h2 className="font-bold text-foreground">Produkty kolekce</h2><p className="mt-3 text-muted-foreground">Pokud se produkty nezobrazí, otevřete aktuální katalog nebo nám pošlete poptávku.</p><Link to="/katalog-mlzitek" className="mt-4 inline-flex ds-btn-secondary">Otevřít katalog</Link></section>;

  return (
    <section id="produkty" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Produkty kolekce</p>
          <h2 className="mt-3 font-bold text-foreground">{collection.name}</h2>
        </div>
        <Link to="/katalog-mlzitek" className="ds-link-accent">Celý katalog →</Link>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => <li key={product.id || product.slug}><CatalogCard product={product} /></li>)}
      </ul>
    </section>
  );
}