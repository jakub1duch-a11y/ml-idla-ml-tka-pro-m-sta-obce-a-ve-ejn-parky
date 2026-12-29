import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader, Search, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { setSEO, SEO_PAGES } from '@/lib/seo';
import { preparePublicCatalogProducts } from '@/lib/publicCatalogProducts';
import { FAMILIES, getLine, getFamily, getFamilyById, sortByStructure } from '@/lib/productFamilies';
import { SPACE_RECOMMENDATIONS, rankProductsForSpace, isTopSpacePick } from '@/lib/catalogSpaceRecommendations';
import LineChips from '@/components/kolekce/LineChips';
import CatalogCard from '@/components/kolekce/CatalogCard';
import CatalogGuideSection from '@/components/katalog/CatalogGuideSection';

const SPACE_FILTERS = [
  { value: 'all', label: 'Všechny prostory' },
  { value: 'city', label: 'Města a obce' },
  { value: 'garden', label: 'Zahrady' },
  { value: 'sport', label: 'Sportoviště' },
  { value: 'school', label: 'Školy a hřiště' },
  { value: 'gastro', label: 'Gastro a hotel' },
  { value: 'event', label: 'Eventy a letní akce' },
];

const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const chip = (active) => `min-h-11 border px-4 text-sm font-medium transition-colors ${active ? 'border-[var(--brand-cyan-dark)] bg-accent/15 text-foreground' : 'border-border bg-card text-foreground hover:border-foreground'}`;

export default function Kolekce() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = searchParams.get('kategorie');
  const selectedCategory = categories.find((c) => c.slug === categorySlug);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [family, setFamily] = useState(null);
  const [line, setLine] = useState(null);
  const [space, setSpace] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => { setSEO(SEO_PAGES.kolekce); }, []);
  useEffect(() => { base44.entities.ProductCategory.list('order', 100).then(setCategories).catch(() => {}); }, []);
  useEffect(() => { setFamily(null); setLine(null); setSpace('all'); setSearch(''); }, [categorySlug]);
  useEffect(() => {
    base44.entities.Product.list('name', 200)
      .then((list) => setProducts(preparePublicCatalogProducts(list || [])))
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  const familyCounts = useMemo(() => products.reduce((acc, p) => { const id = getFamily(p).id; acc[id] = (acc[id] || 0) + 1; return acc; }, {}), [products]);
  const lineCounts = useMemo(() => products.reduce((acc, p) => { const k = getLine(p).key; acc[k] = (acc[k] || 0) + 1; return acc; }, {}), [products]);

  const displayed = useMemo(() => {
    const query = plain(search.trim());
    return rankProductsForSpace(sortByStructure(products
      .filter((p) => !selectedCategory || p.category_id === selectedCategory.id)
      .filter((p) => !family || getFamily(p).id === family)
      .filter((p) => !line || getLine(p).key === line)
      .filter((p) => !query || plain(`${p.name} ${p.short_description || ''} ${getLine(p).label} ${p.slug === 'y-armist-tr60' ? 'Ypsilon trubka' : p.slug === 'y-armist-j70' ? 'Ypsilon jekl' : ''}`).includes(query))
    ), space);
  }, [products, family, line, space, search, selectedCategory]);

  const activeFamily = family ? getFamilyById(family) : null;
  const hasFilter = selectedCategory || family || line || space !== 'all' || search.trim();
  const clear = () => { setFamily(null); setLine(null); setSpace('all'); setSearch(''); setSearchParams({}); };
  const selectFamily = (id) => { setFamily(family === id ? null : id); setLine(null); };

  return (
    <div className="arch-catalog min-h-screen bg-background text-foreground">
      <section className="arch-catalog-hero bg-secondary px-5 pb-12 pt-32 text-secondary-foreground sm:px-8 lg:px-10 lg:pt-40">
        <div className="arch-catalog-hero-inner mx-auto max-w-6xl">
          <div className="arch-catalog-intro">
          <p className="font-mono text-xs uppercase text-accent">// {selectedCategory ? 'Kategorie produktů' : 'Katalog'}</p>
          <h1 className="mt-3 max-w-3xl font-bold text-secondary-foreground">{selectedCategory ? selectedCategory.name : 'Mlžítka, mlžné brány a mlžné prvky'}</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary-foreground/80">
            {selectedCategory?.description || 'Nerezová mlžítka z vlastní výroby. Vyberte model podle prostoru, cenu připravíme podle konfigurace a rozsahu instalace.'}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/poptavka" className="ds-btn-primary-dark inline-flex">Rychlá poptávka</Link>
            <Link to="/pruvodce-vyberem" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Nevíte si rady? Průvodce výběrem →</Link>
          </div>
          </div>
          <figure className="arch-catalog-visual"><img src="https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b13bbe24033ffb3d422e067bc62e7ff7_MLZ_R053_BENDY_LINEA_REAL_GARDEN_POSTER_1920x1080.webp" alt="BENDY a LINEA v rodinné zahradě" width="1920" height="1080" decoding="async" fetchPriority="high"/><figcaption>BENDY a LINEA · rodinná zahrada</figcaption></figure>
        </div>
      </section>

      <div id="catalog" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:px-8 lg:px-10">
        <div className="mb-10"><CatalogGuideSection /></div>
        <div className="arch-filters border border-border bg-card p-4">
          <p id="katalog-prostor" className="text-sm font-bold text-foreground">Typ prostoru</p>
          <div role="group" aria-labelledby="katalog-prostor" className="mt-3 flex flex-wrap gap-2">
            {SPACE_FILTERS.map(({ value, label }) => (
              <button key={value} type="button" aria-pressed={space === value} onClick={() => setSpace(value)} className={chip(space === value)}>{label}</button>
            ))}
          </div>

          <p id="katalog-kolekce" className="mt-5 text-sm font-bold text-foreground">Kolekce</p>
          <div role="group" aria-labelledby="katalog-kolekce" className="mt-3 flex flex-wrap gap-2">
            {FAMILIES.filter((f) => familyCounts[f.id]).map((f) => (
              <button key={f.id} type="button" aria-pressed={family === f.id} onClick={() => selectFamily(f.id)} className={chip(family === f.id)}>
                {f.label} <span className="ml-1 font-mono text-xs text-muted-foreground">{familyCounts[f.id]}</span>
              </button>
            ))}
            <Link to="/kolekce/mrak" className={`${chip(false)} inline-flex items-center`}>MRAK →</Link>
            <Link to="/kolekce/yarmist" className={`${chip(false)} inline-flex items-center`}>Y-ARMIST →</Link>
          </div>
          {family && <div className="mt-3"><LineChips familyId={family} activeLine={line} onSelect={setLine} counts={lineCounts} /></div>}

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
            <label className="relative min-w-0 flex-1 sm:max-w-xs">
              <Search size={16} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" aria-hidden="true" />
              <input aria-label="Hledat produkt v katalogu" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hledat produkt…" className="h-11 w-full border border-input bg-background pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
            </label>
            {!loading && <span className="ds-badge-secondary">{displayed.length} produktů</span>}
            {hasFilter && <button type="button" onClick={clear} className="ds-link ml-auto inline-flex items-center gap-1"><X size={14} aria-hidden="true" /> Zrušit filtry</button>}
          </div>
        </div>

        {activeFamily && <p className="mt-6 max-w-3xl text-muted-foreground"><strong className="text-foreground">{activeFamily.title}.</strong> {activeFamily.description}</p>}
        {space !== 'all' && (
          <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-foreground" role="status">
            <strong>Doporučené pořadí · {SPACE_RECOMMENDATIONS[space].label}.</strong> {SPACE_RECOMMENDATIONS[space].text} Vhodnost instalace potvrdíme podle místa.
          </p>
        )}

        {loading ? (
          <div className="flex justify-center py-24"><Loader size={24} className="animate-spin text-muted-foreground" aria-label="Načítám produkty" /></div>
        ) : displayed.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground" role="status">{loadError ? 'Produkty se nepodařilo načíst. Obnovte stránku nebo nás kontaktujte s výběrem řešení.' : 'Žádné produkty neodpovídají výběru. Zkuste jiný výraz nebo zrušte filtry.'}</p>
        ) : (
          <ul className="arch-catalog-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((product) => (
              <li key={product.id || product.slug}><CatalogCard product={product} recommended={isTopSpacePick(product, space)} /></li>
            ))}
          </ul>
        )}
      </div>

      <section className="bg-secondary px-5 py-14 text-secondary-foreground sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-bold text-secondary-foreground">Nevíte, který model zvolit?</h2>
            <p className="mt-3 max-w-xl text-secondary-foreground/80">Pošlete nám místo, přibližné rozměry a fotografii. Doporučíme vhodný typ a připravíme nabídku.</p>
          </div>
          <Link to="/poptavka" className="ds-btn-primary-dark inline-flex">Rychlá poptávka</Link>
        </div>
      </section>
    </div>
  );
}