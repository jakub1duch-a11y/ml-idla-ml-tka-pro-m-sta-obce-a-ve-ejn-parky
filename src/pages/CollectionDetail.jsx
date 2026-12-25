import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { setSEO, SEO_PAGES } from '@/lib/seo';
import CollectionProductGrid from '@/components/kolekce/CollectionProductGrid';
import BenefitCard from '@/components/kolekce/BenefitCard';
import { COLLECTIONS } from '@/components/kolekce/collectionData';
import StoryWaypoints from '@/components/common/StoryWaypoints';
import { COLLECTION_JOURNEYS, collectionInquiry } from '@/lib/collectionJourney.mjs';
const CHAPTERS = [{id:'kolekce-uvod',label:'Záměr'},{id:'produkty',label:'Výběr modelu'},{id:'kolekce-pribeh',label:'Jak postupovat'},{id:'kolekce-poptavka',label:'Poptávka'}];

const CITY_STEPS = [
  { title: 'Prostor a provoz', text: 'Vyhodnotíme místo, pohyb lidí, charakter veřejného prostoru a možnosti napojení.' },
  { title: 'Návrh řešení', text: 'Doporučíme vhodný typ mlžítka, rozměry, rozmístění a způsob instalace.' },
  { title: 'Realizace a servis', text: 'Dodáme hotové řešení a navazující podporu pro bezproblémový provoz.' },
];

const GARDEN_STEPS = [
  { title: 'Vybereme místo', text: 'Zohledníme velikost terasy či zahrady, proudění vzduchu, pohyb lidí a zdroj vody.' },
  { title: 'Doporučíme model', text: 'Vybereme tvar, počet prvků a typ instalace tak, aby mlžítko fungovalo i vizuálně zapadlo.' },
  { title: 'Připravíme instalaci', text: 'Navrhneme napojení a potřebné příslušenství pro co nejjednodušší používání během sezóny.' },
];

const code = (index) => String(index + 1).padStart(2, '0');

export default function CollectionDetail({ forcedCollection, canonicalPath }) {
  const { collection: routeSlug } = useParams();
  const slug = forcedCollection || routeSlug;
  const collection = COLLECTIONS[slug] || COLLECTIONS.city;
  const isCity = slug === 'city';
  const isGarden = slug === 'garden';
  const steps = (COLLECTION_JOURNEYS[slug] || COLLECTION_JOURNEYS.city).map(([title,text])=>({title,text}));
  const inquiry = collectionInquiry(slug,collection.name);

  useEffect(() => {
    if (isCity) setSEO(SEO_PAGES.mestskaKolekce);
    else if (isGarden) setSEO(SEO_PAGES.zahradniKolekce);
    else if (slug === 'art') setSEO(SEO_PAGES.zakazkovaKolekce);
    else setSEO({
      title: collection.name,
      description: collection.text,
      canonicalPath: canonicalPath || `/kolekce/${slug}`,
    });
  }, [collection, slug, canonicalPath, isCity, isGarden]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section id="kolekce-uvod" className="scroll-mt-24 bg-secondary text-secondary-foreground">
        <div className="relative aspect-[9/10] w-full overflow-hidden bg-secondary sm:aspect-[16/10] lg:aspect-[16/7]">
          <img src={collection.image} alt={collection.name} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#041624]/70 via-[#041624]/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary to-transparent" />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-5 sm:px-8 lg:px-10">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase text-secondary-foreground">
            <span className="h-0.5 w-8 bg-accent" aria-hidden="true" /> {collection.label}
          </p>
          <h1 className="mt-3 max-w-4xl font-bold text-secondary-foreground">{collection.headline}</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary-foreground/85">{collection.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={inquiry} className="ds-btn-primary-dark inline-flex">Poptat řešení kolekce</Link>
            <a href="#produkty" className="inline-flex min-h-12 items-center justify-center border border-secondary-foreground/35 px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary-foreground/10">Produkty kolekce</a>
          </div>
        </div>
      </section>

      <StoryWaypoints items={CHAPTERS} label="Příběh kolekce" />
      <CollectionProductGrid collection={collection} />

      <section className="border-t border-border px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Navrženo pro vaše místo</p>
          <h2 className="mt-3 max-w-3xl font-bold text-foreground">{collection.sectionHeading}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {collection.features.map((feature, index) => <li key={feature}><BenefitCard code={code(index)} text={feature} /></li>)}
          </ul>
        </div>
      </section>

      {steps.length > 0 && (
        <section id="kolekce-pribeh" className="scroll-mt-24 border-t border-border px-5 py-12 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Od záměru k realizaci</p>
            <h2 className="mt-3 max-w-3xl font-bold text-foreground">{isCity ? 'Jasný proces pro město, projektanta i realizační firmu.' : 'Jednoduchý proces od výběru místa po první spuštění.'}</h2>
            <ol className="mt-8 grid gap-5 sm:grid-cols-3">
              {steps.map((step, index) => <li key={step.title}><BenefitCard code={code(index)} title={step.title} text={step.text} /></li>)}
            </ol>
            <div className="mt-6 flex flex-wrap gap-x-2">
              <Link to="/reference" className="ds-link-accent">Prohlédnout realizace →</Link>
              <Link to="/mlha-ve-vetru" className="ds-link-accent">Vyzkoušet proudění mlhy →</Link>
              <Link to={isGarden ? '/podpora' : '/ke-stazeni'} className="ds-link-accent">{isGarden ? 'Časté dotazy' : 'Technické podklady'} →</Link>
            </div>
          </div>
        </section>
      )}

      <section id="kolekce-poptavka" className="scroll-mt-24 bg-secondary px-5 py-14 text-secondary-foreground sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-2xl font-bold text-secondary-foreground">{isCity ? 'Připravíme městské mlžítko pro konkrétní prostor a způsob provozu.' : isGarden ? 'Vybereme zahradní mlžítko, které bude fungovat technicky i vizuálně.' : 'Společně vybereme správný model, rozměr i způsob instalace.'}</h2>
            <p className="mt-3 max-w-xl text-secondary-foreground/80">{isGarden ? 'Stačí fotografie nebo rozměry prostoru a informace o přívodu vody. Navrhneme vhodný model a způsob instalace.' : 'Pošlete nám základní informace o místě. Doporučíme vhodné řešení a další postup.'}</p>
          </div>
          <Link to={inquiry} className="ds-btn-primary-dark inline-flex">Poptat řešení kolekce</Link>
        </div>
      </section>
    </div>
  );
}