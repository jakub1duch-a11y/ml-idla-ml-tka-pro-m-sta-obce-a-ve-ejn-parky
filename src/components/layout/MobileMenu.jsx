import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Building2, Calculator, ChevronDown, Cpu, Droplets, Grid2X2, Images, LifeBuoy, Newspaper, Trees, Wifi, X } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import ProductMenuGroups from '@/components/layout/ProductMenuGroups';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import { ROUTE_MAP } from '@/lib/i18n';
import '@/styles/contact-and-navigation.css';

const EmbeddedInquiry = lazy(() => import('@/pages/Poptavka'));

const INTERNATIONAL_MOBILE_COPY = {
  en: { products: 'Products', city: 'Urban misting', garden: 'Garden misting', custom: 'Custom solutions', technology: 'How it works', smart: 'Smart control', references: 'Projects', about: 'About HolmTec', faq: 'FAQ', contact: 'Contact', quote: 'Request a quote' },
  de: { products: 'Produkte', city: 'Städtische Nebelanlagen', garden: 'Garten-Nebelanlagen', custom: 'Sonderanfertigung', technology: 'Funktionsweise', smart: 'Smart-Steuerung', references: 'Referenzen', about: 'Über HolmTec', faq: 'FAQ', contact: 'Kontakt', quote: 'Angebot anfragen' },
  pl: { products: 'Produkty', city: 'Systemy dla miast', garden: 'Systemy do ogrodu', custom: 'Na zamówienie', technology: 'Jak to działa', smart: 'Smart sterowanie', references: 'Realizacje', about: 'O HolmTec', faq: 'FAQ', contact: 'Kontakt', quote: 'Poproś o wycenę' },
  sk: { products: 'Produkty', city: 'Systémy pre mestá', garden: 'Systémy do záhrady', custom: 'Na mieru', technology: 'Ako to funguje', smart: 'Smart riadenie', references: 'Realizácie', about: 'O HolmTec', faq: 'FAQ', contact: 'Kontakt', quote: 'Požiadať o ponuku' },
  it: { products: 'Prodotti', city: 'Nebulizzazione urbana', garden: 'Nebulizzazione giardino', custom: 'Soluzioni su misura', technology: 'Come funziona', smart: 'Controllo smart', references: 'Progetti', about: 'Chi siamo', faq: 'FAQ', contact: 'Contatti', quote: 'Richiedi preventivo' },
};

const PRIMARY_LINKS = [
  { label: 'Produkty', sub: 'Kompletní katalog MLŽIDLA®', path: '/katalog-mlzitek', icon: Grid2X2 },
  { label: 'Pro města a obce', sub: 'Návrh, výroba a podklady pro veřejný prostor', path: '/mlzitka-pro-mesta-obce', icon: Building2 },
  { label: 'Plánování projektu', sub: 'Připravte zadání pro poptávku', path: '/planovani-projektu', icon: Calculator },
  { label: 'Obrazové průvodce', sub: 'Technologie a péče o mlžítka', path: '/obrazove-navody', icon: LifeBuoy },
  { label: 'Realizace', sub: 'Hotové projekty a reference', path: '/reference', icon: Images },
  { label: 'Blog a novinky', sub: 'Novinky, realizace, inspirace a video', path: '/blog', icon: Newspaper },
  { label: 'O společnosti', sub: 'Česká výroba HolmTec v Trutnově', path: '/o-nas', icon: Building2 },
  { label: 'Podpora a kontakt', sub: 'FAQ, servis a přímé spojení', path: '/kontakt', icon: LifeBuoy },
];


const TECHNOLOGY_CHILDREN = [
  { label: 'Mlha ve větru', sub: 'Vyzkoušejte proudění mlhy a vliv počasí', path: '/mlha-ve-vetru', icon: Droplets },
  { label: 'Princip technologie', sub: 'Jak funguje mlžení a evaporace', path: '/jak-to-funguje', icon: Cpu },
  { label: 'Vodní mlha', sub: 'Princip, použití a návrh systému', path: '/vodni-mlha', icon: Droplets },
  { label: 'Smart řízení', sub: 'Automatizace a provozní scénáře', path: '/smart-ovladani', icon: Wifi },
];

export default function MobileMenu({ open, onClose, productLinks = [], locale = 'cs', triggerRef, inquiryOpen = false, onInquiryOpen, canEmbedInquiry = false }) {
  const [collectionsOpen, setCollectionsOpen] = useState(true);
  const [technologyOpen, setTechnologyOpen] = useState(true);
  useEffect(() => { if (!open) { setCollectionsOpen(true); setTechnologyOpen(true); } }, [open]);
  const collections = productLinks.filter((item) => !item.featured && !item.textOnly);
  const copy = INTERNATIONAL_MOBILE_COPY[locale] || INTERNATIONAL_MOBILE_COPY.en;
  const links = locale === 'cs' ? PRIMARY_LINKS : [
    { label: copy.products, path: ROUTE_MAP.catalog[locale], icon: Grid2X2 },
    { label: copy.city, path: ROUTE_MAP.city[locale], icon: Building2 },
    { label: copy.garden, path: ROUTE_MAP.garden[locale], icon: Trees },
    { label: copy.custom, path: ROUTE_MAP.custom[locale], icon: Grid2X2 },
    { label: copy.technology, path: ROUTE_MAP.technology[locale], icon: Cpu },
    { label: copy.smart, path: ROUTE_MAP.smart[locale], icon: Cpu },
    { label: copy.references, path: ROUTE_MAP.references[locale], icon: Images },
    { label: copy.about, path: ROUTE_MAP.about[locale], icon: Building2 },
    { label: copy.faq, path: ROUTE_MAP.faq[locale], icon: LifeBuoy },
    { label: copy.contact, path: ROUTE_MAP.contact[locale], icon: ArrowRight },
  ];
  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="mobile-nav-overlay fixed inset-0 z-[70] bg-[#041622]/50 xl:hidden" />
        <Dialog.Content id="mobile-site-menu" aria-modal="true" onCloseAutoFocus={(event) => { event.preventDefault(); triggerRef?.current?.focus(); }}
          className="mobile-nav-panel fixed inset-0 z-[80] flex h-[100dvh] flex-col bg-[#F4F8FA] text-[#16374B] focus:outline-none xl:hidden">
          <Dialog.Title className="sr-only">{locale === 'cs' ? 'Hlavní navigace MLŽIDLA' : 'MLŽIDLA navigation'}</Dialog.Title>
          <Dialog.Description className="sr-only">{locale === 'cs' ? 'Katalog, řešení podle prostoru, reference a kontakt.' : 'Products, projects, technology and contact.'}</Dialog.Description>
          <div className="flex h-[68px] shrink-0 items-center justify-between bg-[#082C3F] px-5 text-white">
            <Link to={ROUTE_MAP.home[locale]} onClick={onClose} aria-label="MLŽIDLA — home"><Logo size="sm" variant="header" /></Link>
            <div className="flex items-center gap-2"><LanguageSwitcher mobile onNavigate={onClose} />
              <Dialog.Close aria-label={locale === 'cs' ? 'Zavřít menu' : 'Close menu'} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-cyan-200"><X size={22} /></Dialog.Close>
            </div>
          </div>
          <div className="shrink-0 border-b border-[#DCE7EA] bg-white px-5 py-3">
            <div className="mx-auto grid max-w-xl grid-cols-[1fr_auto] gap-2">
              {canEmbedInquiry ? (
                <button type="button" onClick={()=>onInquiryOpen(!inquiryOpen)} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#082C3F] px-4 text-sm font-semibold text-white">{inquiryOpen ? 'Zpět do menu' : 'Poptat mlžítko'}<ArrowRight size={15} /></button>
              ) : <Link to={ROUTE_MAP.inquiry[locale]} onClick={onClose} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#082C3F] px-4 text-sm font-semibold text-white">{locale === 'cs' ? 'Poptat mlžítko' : copy.quote}<ArrowRight size={15} /></Link>}
              <Link to={ROUTE_MAP.contact[locale]} onClick={onClose} className="flex min-h-12 items-center justify-center rounded-full bg-[#EDF5F7] px-4 text-sm font-semibold">{locale === 'cs' ? 'Kontakt' : copy.contact}</Link>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
            <div className="mx-auto max-w-xl">
              {inquiryOpen && canEmbedInquiry ? <Suspense fallback={<p role="status">Načítám poptávku…</p>}><EmbeddedInquiry embedded /></Suspense> : <>
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[.18em] text-[#4B6979]">{locale === 'cs' ? 'Najděte své řešení' : copy.products}</p>
              {locale === 'cs' && <section className="mb-5 rounded-lg border border-border bg-card p-4 text-card-foreground">
                <button type="button" onClick={() => setCollectionsOpen((value) => !value)} aria-expanded={collectionsOpen} aria-controls="mobile-product-models" className="flex min-h-11 w-full items-center justify-between text-left font-heading text-lg font-semibold text-primary">Produkty <ChevronDown size={18} aria-hidden="true" /></button>
                {collectionsOpen && <div id="mobile-product-models" className="mt-3"><ProductMenuGroups onNavigate={onClose} /></div>}
              </section>}
              <nav aria-label={locale === 'cs' ? 'Hlavní navigace' : 'Main navigation'} className="grid grid-cols-2 gap-2.5">
                {links.map(({ label, sub, path, icon: Icon }, index) => (
                  <Link key={path} to={path} onClick={onClose} className={`group flex min-h-[96px] flex-col rounded-[1.3rem] p-4 active:scale-[.98] transition-transform ${index === 0 ? 'col-span-2' : ''} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087C91] ${index === 0 ? 'bg-[#082C3F] text-white shadow-lg shadow-slate-900/10' : 'bg-white text-[#16374B] hover:bg-[#E8F3F5]'}`}>
                    <span className="mb-2 flex items-center justify-between"><Icon size={20} aria-hidden="true" /><ArrowRight size={15} aria-hidden="true" className="opacity-60" /></span>
                    <strong className="text-[14px] leading-5">{label}</strong>
                    {sub && <span className={`mt-1 text-[11px] leading-4 ${index === 0 ? 'text-[#C6E1E9]' : 'text-[#557080]'}`}>{sub}</span>}
                  </Link>
                ))}
              </nav>
              {locale === 'cs' && (
                <div className="mt-4 overflow-hidden rounded-[1.3rem] bg-[#E7F2F5]">
                  <button
                    type="button"
                    onClick={() => setTechnologyOpen((value) => !value)}
                    aria-expanded={technologyOpen}
                    aria-controls="mobile-technology-links"
                    className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left text-[15px] font-semibold text-[#16374B]">
                    <span className="flex min-w-0 flex-wrap items-center gap-2"><Cpu size={18} className="shrink-0"/> Jak fungují <span className="rounded-full bg-[#C48F56] px-2 py-0.5 text-[10px] font-bold text-[#0D2A2A]">SIMULÁTOR</span></span>
                    <ChevronDown size={18} className={`shrink-0 transition-transform motion-reduce:transition-none ${technologyOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {technologyOpen && (
                    <div id="mobile-technology-links" className="grid gap-1.5 px-2 pb-2">
                      {TECHNOLOGY_CHILDREN.map(({ label, sub, path, icon: Icon }) => (
                        <Link key={path} to={path} onClick={onClose} className="flex min-h-14 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#235568]">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E7F4F6]"><Icon size={17} /></span>
                          <span className="min-w-0">
                            <strong className="flex flex-wrap items-center gap-1.5 text-[13px] leading-5">{label}{path==='/mlha-ve-vetru'&&<span className="rounded-full bg-[#C48F56] px-2 text-[10px] font-bold text-[#0D2A2A]">INTERAKTIVNÍ SIMULÁTOR</span>}</strong>
                            <span className="block text-[11px] leading-4 text-[#5D7784]">{sub}</span>
                          </span>
                          <ArrowRight size={14} className="ml-auto shrink-0 opacity-60" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {locale === 'cs' && <>
                <div className="mt-4 rounded-[1.3rem] bg-white p-1">
                  <h3 className="px-4 py-3 font-heading text-base">Kolekce podle prostoru</h3>
                  <div className="space-y-1 px-1 pb-1">{collections.map((item) => <Link key={item.path} to={item.path} onClick={onClose} className="flex min-h-11 items-center justify-between rounded-xl bg-[#F0F7FA] px-3 text-[15px] text-[#235568]">{item.label}<ArrowRight size={14} /></Link>)}</div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link to="/pronajem" onClick={onClose} className="flex min-h-12 items-center justify-between rounded-2xl bg-[#DDEFF2] px-4 text-xs font-semibold">Pronájem <Droplets size={15} /></Link>
                  <Link to="/kalkulacka" onClick={onClose} className="flex min-h-12 items-center justify-between rounded-2xl bg-[#DDEFF2] px-4 text-xs font-semibold">Kalkulace provozu <Calculator size={15} /></Link>
                </div>
              </>}
              </>}
            </div>
          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}