import SchoolStory, { SchoolHero } from '@/components/kategorie/SchoolStory';
import SchoolSolutions from '@/components/kategorie/SchoolSolutions';
import AllProductsCatalog from '@/components/kategorie/AllProductsCatalog';
import ProductExperience from '@/components/ui/ProductExperience';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight, Loader, ShieldCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { sortByStructure } from '@/lib/productFamilies';
import { setSEO, SEO_PAGES } from '@/lib/seo';
import CategoryInquiryForm from '@/components/kategorie/CategoryInquiryForm';
import B2BPortfolioNavigation from '@/components/kategorie/B2BPortfolioNavigation';
import ProductHoverImage from '@/components/ui/ProductHoverImage';

const USE_CASES = [
  { emoji: '🏫', title: 'Základní školy', desc: 'Osvěžení školních dvorů a venkovních areálů. Provozní režim a dohled stanovíme podle konkrétní školy.' },
  { emoji: '🧸', title: 'Mateřské školky', desc: 'Jemná vodní mlha pro školní zahrady. Materiál, tlak vody a hygienické podmínky ověřujeme podle konkrétní sestavy.' },
  { emoji: '🛝', title: 'Dětská hřiště', desc: 'Mlžné prvky pro pobytové zóny u hřišť. Umístění navrhujeme s ohledem na dohled, povrchy a pohyb dětí.' },
  { emoji: '🎠', title: 'Zábavní centra', desc: 'Mlžné instalace jako atrakce v dětských zábavních a volnočasových centrech.' },
];

const SAFETY = [
  'Prémiové nerezové materiály s ověřenou specifikací podle konkrétního výrobku',
  'Odolné antivandal konstrukční řešení a kotvení navržené podle podkladu a místa',
  'Možnost filtrace, úpravy vody a nastavení hygienického provozního režimu',
  'Mlžítko není herní prvek a nesplňuje ČSN EN 1176',
];

export default function Deti() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSEO(SEO_PAGES.deti);
    base44.entities.Product.list().catch(() => []).then(p => {
      setProducts(sortByStructure(p || []).filter(product => product.slug === 'mlzitko-mrak').slice(0, 1));
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <MotionConfig reducedMotion="user">
<SchoolHero />
</MotionConfig>

      <SchoolStory />
      <SchoolSolutions />

      <section id="podminky-instalace" className="bg-slate-50 border-y border-slate-200 py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-slate-500 mb-4">Podmínky návrhu</p>
              <h2 className="text-slate-900 text-3xl mb-6" style={{ fontWeight: 700, letterSpacing: '-0.04em' }}>
                Co potřebujeme ověřit před instalací.
              </h2>
              <ul className="space-y-3">
                {SAFETY.map(s => (
                  <li key={s} className="flex items-start gap-3 text-sm text-slate-600 font-light">
                    <ShieldCheck size={15} className="text-slate-900 shrink-0 mt-0.5" />{s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {USE_CASES.map((u, i) => (
                <motion.div key={u.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="p-5 rounded-2xl bg-white border border-slate-200 sm:col-span-1 lg:col-span-2">
                  <span className="mb-2 block font-mono text-xs font-semibold tracking-widest text-slate-500">0{i + 1}</span>
                  <h3 className="text-slate-900 font-medium text-sm mb-1.5">{u.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">{u.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-xs font-mono tracking-widest uppercase text-slate-400 mb-3">Produkt v realizaci</p>
        <h2 className="text-slate-900 text-3xl mb-8" style={{ fontWeight: 700, letterSpacing: '-0.04em' }}>Mlžítko MRAK.</h2>
        {loading ? (
          <div className="flex justify-center py-12"><Loader size={24} className="animate-spin text-slate-300" /></div>
        ) : (
          <ProductExperience products={products}>
<div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Link to={`/produkt/${p.slug}`} className="group block bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-slate-300 shadow-sm transition-all">
                  <ProductHoverImage product={p} alt={p.name} className="aspect-[4/3] bg-slate-100" fullBleed cleanPreview />
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <p className="text-slate-900 font-medium">{p.name}</p>
                      {p.short_description && <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{p.short_description}</p>}
                    </div>
                    <ArrowRight size={15} className="text-slate-300 group-hover:text-slate-900 transition-colors shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
</ProductExperience>
        )}
      </section>

      <section id="poptavka" className="max-w-7xl mx-auto px-6 lg:px-10 pb-20 scroll-mt-24">
        <div className="p-10 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h3 className="text-slate-900 text-2xl mb-2" style={{ fontWeight: 700, letterSpacing: '-0.03em' }}>Připravíme řešení pro vaši školu či hřiště.</h3>
            <p className="text-slate-500 text-sm mb-6">Popište místo instalace, požadovaný termín a možnosti napojení vody. Navrhneme další postup.</p>
            <Link to="/reference" className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-900 text-sm rounded-full hover:bg-slate-100 transition-all">
              Reference realizací <ArrowRight size={14} />
            </Link>
          </div>
          <CategoryInquiryForm category="Školy, školky a děti" projectScope="urban" />
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20" aria-labelledby="skoly-faq-title">
        <p className="text-xs font-mono tracking-widest uppercase text-slate-500 mb-3">Provoz a údržba</p>
        <h2 id="skoly-faq-title" className="text-3xl font-bold text-slate-900 mb-6">Časté dotazy k mlžítkům pro školy a školky</h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {[
            ['Co je potřeba připravit před instalací?', 'Prověříme přívod vody, vhodné umístění, kotvení, odvodnění okolí a přístup pro servis. Konkrétní řešení závisí na zvoleném modelu a místě.'],
            ['Jak se řeší hygiena a bezpečnost?', 'Nabízíme filtraci a úpravu vody podle rozboru a provozních podmínek, včetně návrhu údržby a hygienického režimu. Konstrukci a kotvení lze řešit v odolném antivandal provedení. Mlžítko není herní prvek a nesplňuje ČSN EN 1176.'],
            ['Jak probíhá údržba a zazimování?', 'Rozsah údržby závisí na filtraci, kvalitě vody a provozu. Před mrazy je nutné systém odstavit a zazimovat podle pokynů pro konkrétní instalaci.'],
            ['Lze mlžení automaticky ovládat?', 'Podle konfigurace lze doplnit časové řízení nebo chytré ovládání SUPLA. Vhodné nastavení stanovíme s provozovatelem školy.']
          ].map(([question, answer]) => <details key={question} className="py-5 group"><summary className="cursor-pointer font-semibold text-slate-900">{question}</summary><p className="mt-3 text-slate-600 leading-relaxed max-w-3xl">{answer}</p></details>)}
        </div>
        <Link to="/podpora" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-slate-900 underline underline-offset-4">Další informace o provozu a údržbě <ArrowRight size={15} /></Link>
      </section>
      <AllProductsCatalog categoryTitle="školy, školky a dětská hřiště" />
      <B2BPortfolioNavigation current="Školy a školky" />
    </div>
  );
}