import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Building2, Trees, Waves, Palette, Tent, Factory, Flower2, Sparkles, Baby, HelpCircle, ShieldCheck, Wrench, Download, Calculator, PlayCircle, Droplets, Cpu, Wifi, TrainFront, Landmark, Hotel, Equal, X, FileText, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/components/layout/Logo';
import MobileMenu from '@/components/layout/MobileMenu';
import MegaCatalogMenu from '@/components/layout/MegaCatalogMenu';
import UsageMenu from '@/components/layout/UsageMenu';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import { getLocaleFromPath, ROUTE_MAP } from '@/lib/i18n';
import { mistGuides } from '@/lib/mistGuides';
import { headerScrollState } from '@/lib/headerScrollState';

const PRODUCT_LINKS = [
{ label: 'Všechny produkty', sub: 'Kompletní katalog MLŽIDLA®', path: '/katalog-mlzitek', image: '/media/optimized/cfc837b23_image.webp', featured: true },
{ label: 'Mlžiště a mlhoviště', sub: 'Sestavy a zóny osvěžení', path: '/mlhoviste', image: '/media/categories/zones.webp' },
{ label: 'Městská kolekce', sub: 'Města a veřejný prostor', path: '/mestske-mlzitka', image: '/media/optimized/da0942c09_mlzidla-mlzitka-pro-mesta-obce.webp' },
{ label: 'Zahradní kolekce', sub: 'Zahrady a terasy', path: '/rezidencni-mlzeni', image: '/media/optimized/b94c771e1_a982a794f_mlzitkosteblo.webp', crop: 'garden' },
{ label: 'Zakázková mlžítka', sub: 'Instalace na míru', path: '/zakazkova-mlzitka', image: '/media/optimized/68953132b_IMG_3524.webp' },
{ label: 'Pronájem GO', sub: 'Eventy a festivaly', path: '/pronajem', textOnly: true }];


const CUSTOM_LINK = { label: 'Zakázková výroba', sub: 'Návrh, zpracování a mlžiště na míru', path: '/zakazkova-mlzitka' };


const USAGE_LINKS = [
{ icon: Building2, label: 'Města a obce', path: '/mlzitka-pro-mesta-obce', color: 'text-cyan' },
{ icon: Trees, label: 'Parky a hřiště', path: '/kategorie/parky-hriste', color: 'text-secondary' },
{ icon: Waves, label: 'Koupaliště a aquaparky', path: '/kategorie/koupaliste', color: 'text-secondary' },
{ icon: TrainFront, label: 'Dopravní uzly a nádraží', path: '/kategorie/dopravni-uzly', color: 'text-secondary' },
{ icon: Landmark, label: 'Veřejné instituce', path: '/kategorie/verejne-instituce', color: 'text-secondary' },
{ icon: Flower2, label: 'Rezidenční zahrady a terasy', path: '/rezidencni-mlzeni', color: 'text-accent' },
{ icon: Sparkles, label: 'Autorské instalace', path: '/kategorie/art-instalace', color: 'text-accent' },
{ icon: Baby, label: 'Školy a školky', path: '/kategorie/skoly-skolky-deti', color: 'text-secondary' },
{ icon: Palette, label: 'Pro architekty', path: '/kategorie/architekti', color: 'text-secondary' },
{ icon: Factory, label: 'Gastro, wellness a hotely', path: '/kategorie/komercni', color: 'text-accent' },
{ icon: TrainFront, label: 'Sportoviště', path: '/kategorie/sportoviste', color: 'text-secondary' },
{ icon: Hotel, label: 'Hotely a resorty', path: '/kategorie/hotely-resorty', color: 'text-accent' },
{ icon: Tent, label: 'Eventy a festivaly', path: '/kategorie/eventy', color: 'text-secondary' }];


const TECHNOLOGY_LINKS = [
  { icon: Droplets, label: 'Mlha ve větru', sub: 'Vyzkoušejte proudění mlhy a vliv počasí', path: '/mlha-ve-vetru' },
  { icon: Cpu, label: 'Princip technologie', sub: 'Jak funguje mlžení a evaporace', path: '/jak-to-funguje' },
  { icon: Droplets, label: 'Vodní mlha', sub: 'Princip, použití a návrh systému', path: '/vodni-mlha' },
  { icon: Wifi, label: 'Automatizace', sub: 'Smart řízení a provozní scénáře', path: '/smart-ovladani' },
];

const INTERNATIONAL_NAV = {
  en: { products: 'Products', urban: 'Urban', technology: 'How it works', smart: 'Smart control', references: 'Projects', contact: 'Contact', quote: 'Get a quote' },
  de: { products: 'Produkte', urban: 'Stadt', technology: 'Funktionsweise', smart: 'Smart-Steuerung', references: 'Referenzen', contact: 'Kontakt', quote: 'Angebot' },
  pl: { products: 'Produkty', urban: 'Dla miast', technology: 'Jak to działa', smart: 'Smart sterowanie', references: 'Realizacje', contact: 'Kontakt', quote: 'Wycena' },
  sk: { products: 'Produkty', urban: 'Pre mestá', technology: 'Ako to funguje', smart: 'Smart riadenie', references: 'Realizácie', contact: 'Kontakt', quote: 'Ponuka' },
  it: { products: 'Prodotti', urban: 'Urbano', technology: 'Come funziona', smart: 'Controllo smart', references: 'Progetti', contact: 'Contatti', quote: 'Preventivo' }
};

const INFO_LINKS = [
{ icon: Calculator, label: 'Plánování projektu', path: '/planovani-projektu' },
{ icon: PlayCircle, label: 'Obrazové průvodce', path: '/obrazove-navody' },
{ icon: Building2, label: 'O společnosti', path: '/o-nas' },
{ icon: Landmark, label: 'Spolupráce a partnerství', path: '/partnerstvi' },
{ icon: Calculator, label: 'Kalkulačka provozních nákladů', path: '/kalkulacka' },
{ icon: HelpCircle, label: 'Nejčastější dotazy', path: '/podpora' },
{ icon: ShieldCheck, label: 'Výhody a benefity', path: '/vyhody' },
{ icon: Wrench, label: 'Servis a údržba', path: '/servis-udrzba' },
{ icon: Droplets, label: 'Úprava vody', path: '/uprava-vody' },
{ icon: ShieldCheck, label: 'Ochrana zdraví', path: '/ochrana-zdravi' },
{ icon: Sparkles, label: 'Udržitelnost', path: '/udrzitelnost' },
{ icon: Download, label: 'Ke stažení a manuály', path: '/ke-stazeni' },
{ icon: PlayCircle, label: 'Videa a živé ukázky', path: '/blog?sekce=videa' }];

const LIGHT_TOP_EXACT_PATHS = new Set([
  '/kontakt', '/poptavka', '/zadost-o-podklady', '/podpora', '/blog',
  '/blog/zazimovani-mlzitek', '/mlha-ve-vetru', '/o-nas', '/partnerstvi',
  '/pronajem', '/linea', '/ke-stazeni', '/gdpr', '/obchodni-podminky',
  '/vraceni-zbozi', '/dekujeme', '/poradce', '/connect', '/search-analytics',
  '/obrazove-nabidky',
  ...mistGuides.map((guide) => `/blog/${guide.slug}`),
]);

function hasLightPageTop(pathname = '/') {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (LIGHT_TOP_EXACT_PATHS.has(clean)) return true;
  if (clean.startsWith('/ar/') || clean.startsWith('/p/')) return true;
  if (clean.startsWith('/produkt/') && clean !== '/produkt/mlzitko-kruh') return true;
  return false;
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [inHeroStory, setInHeroStory] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileInquiry, setMobileInquiry] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [usageOpen, setUsageOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [technologyOpen, setTechnologyOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const productDetail = location.pathname.startsWith('/produkt/');
  const anyMenuOpen = mobileOpen || megaOpen || usageOpen || technologyOpen || infoOpen || accountOpen;
  const onHomeStory = location.pathname === '/' && inHeroStory;
  const lightHeader = (scrolled && !onHomeStory) || anyMenuOpen || hasLightPageTop(location.pathname);
  const referenceDetail = location.pathname.startsWith('/reference/');
  const internationalCopy = INTERNATIONAL_NAV[locale];
  const homePath = ROUTE_MAP.home[locale];
  const menuToggleLabel = locale === 'cs' ? (mobileOpen ? 'Zavřít menu' : 'Otevřít menu') : (mobileOpen ? 'Close menu' : 'Open menu');
  const inquiryPath = ROUTE_MAP.inquiry[locale];
  const timeoutRef = useRef(null);
  const headerRef = useRef(null);
  const cancelClose = () => clearTimeout(timeoutRef.current);
  const mobileTriggerRef = useRef(null);
  const productTriggerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    const bar = header?.querySelector('.mlz-header-bar');
    if (!bar) return undefined;
    const root = document.documentElement;
    const reserve = () => {
      const style = window.getComputedStyle(header);
      const px = key => Number.parseFloat(style[key]) || 0;
      // Use layout dimensions, not a rect affected by the hide-on-scroll transform.
      const offset = px('top') + px('borderTopWidth') + bar.offsetHeight + px('borderBottomWidth') + 8;
      root.style.setProperty('--site-header-height', Math.ceil(offset) + 'px');
    };
    reserve();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(reserve) : null;
    observer?.observe(bar);
    window.addEventListener('resize', reserve, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', reserve);
      root.style.removeProperty('--site-header-height');
    };
  }, []);

  useEffect(() => {
    // Main HOME and the future cinematic hero use one shared story boundary.
    const isHome = location.pathname === '/';
    let story = null;
    let previous = { scrollY: Math.max(0, window.scrollY), visible: true, inStory: false };
    let frame = 0;
    const sync = () => {
      frame = 0;
      const nextStory = isHome ? document.querySelector('.h35 > .h35-hero-scroll') : null;
      if (nextStory !== story) {
        if (story) observer?.unobserve(story);
        story = nextStory;
        if (story) observer?.observe(story);
      }
      previous = headerScrollState(previous, {
        scrollY: window.scrollY,
        heroRect: story?.getBoundingClientRect(),
        viewportHeight: window.innerHeight,
      });
      setScrolled(previous.scrolled);
      setHeaderVisible(previous.visible);
      setInHeroStory(previous.inStory);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(sync); };
    const observer = isHome && typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    const page = isHome ? document.querySelector('main.site-footer-page-cover') : null;
    if (page) observer?.observe(page);
    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  useEffect(() => {setMobileOpen(false);setMobileInquiry(false);setMegaOpen(false);setUsageOpen(false);setInfoOpen(false);setTechnologyOpen(false);setAccountOpen(false);}, [location]);
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (document.activeElement?.closest?.('#desktop-products-menu')) productTriggerRef.current?.focus();
      setMegaOpen(false); setUsageOpen(false); setInfoOpen(false); setTechnologyOpen(false); setAccountOpen(false);
    };
    const outside = event => { if (!headerRef.current?.contains(event.target)) { clearTimeout(timeoutRef.current); setMegaOpen(false); setUsageOpen(false); setTechnologyOpen(false); setInfoOpen(false); setAccountOpen(false); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', closeOnEscape); clearTimeout(timeoutRef.current); };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = () => { if (desktop.matches) setMobileOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const openMega = () => {clearTimeout(timeoutRef.current);setMegaOpen(true);setUsageOpen(false);setTechnologyOpen(false);setInfoOpen(false);};
  const openUsage = () => {clearTimeout(timeoutRef.current);setUsageOpen(true);setMegaOpen(false);setTechnologyOpen(false);setInfoOpen(false);};
  const closeUsage = () => {cancelClose(); timeoutRef.current = setTimeout(() => setUsageOpen(false), 240);};
  const closeMega = () => {cancelClose(); timeoutRef.current = setTimeout(() => setMegaOpen(false), 240);};
  const openInfo = () => {clearTimeout(timeoutRef.current);setInfoOpen(true);setMegaOpen(false);setUsageOpen(false);setTechnologyOpen(false);};
  const closeInfo = () => {cancelClose(); timeoutRef.current = setTimeout(() => setInfoOpen(false), 240);};
  const openTechnology = () => {clearTimeout(timeoutRef.current);setTechnologyOpen(true);setMegaOpen(false);setUsageOpen(false);setInfoOpen(false);};
  const closeTechnology = () => {cancelClose(); timeoutRef.current = setTimeout(() => setTechnologyOpen(false), 240);};
  const toggleMobileMenu = () => {setMobileInquiry(false);setMobileOpen((v) => !v);setMegaOpen(false);};
  const canEmbedInquiry = locale === 'cs' && location.pathname !== inquiryPath;
  const openMobileInquiry = (event) => {
    if (!canEmbedInquiry || !window.matchMedia('(max-width: 600px)').matches) return;
    event.preventDefault(); setMobileInquiry(true); setMobileOpen(true); setMegaOpen(false);
  };

  return (
    <>
      {/* Announcement bar */}



      <header ref={headerRef} data-home-story={onHomeStory ? 'true' : undefined} className={`mlz-site-header fixed left-3 right-3 top-3 z-50 mx-auto max-w-[1560px] rounded-[10px] border text-white backdrop-blur-2xl transition-all duration-150 ease-out motion-reduce:transition-none ${lightHeader ? 'mlz-site-header--light' : 'mlz-site-header--hero'} ${headerVisible || anyMenuOpen ? 'translate-y-0' : '-translate-y-[160%]'} ${scrolled ? 'shadow-[0_18px_45px_rgba(7,26,47,.24)]' : 'shadow-none'}`}>
        <div className="mlz-header-bar mx-auto flex h-[60px] max-w-[1560px] xl:h-[68px] items-center justify-between gap-3 px-4 xl:px-6 lg:gap-4">

          {/* Logo */}
          <div className="mlz-brand-pair">
            <Link to={homePath} className="mlz-brand-primary" aria-label="MLŽIDLA.cz">
              <Logo size="sm" variant="header" tone={lightHeader ? 'light' : 'dark'} />
            </Link>
            <a className="mlz-brand-partner" href="https://holm-teccz-novy-web-p0-r03-23d67998.base44.app/" aria-label={locale === 'cs' ? 'HolmTec – výrobce MLŽIDLA' : 'HolmTec – manufacturer of MLŽIDLA'}>
              <img src="/media/brand/holmtec-official.svg" width="283" height="66" alt="HolmTec" decoding="async" />
            </a>
          </div>

          {/* Desktop nav — centered elegant style */}
          {locale === 'cs' ? <nav aria-label="Hlavní navigace" className="mlz-desktop-nav hidden xl:flex min-w-0 items-center gap-0 flex-1 justify-center mx-auto whitespace-nowrap">
            {/* Produkty megamenu */}
            <div className="relative" onMouseEnter={() => megaOpen && cancelClose()} onMouseLeave={() => megaOpen && closeMega()}>
              <button
                type="button"
                onClick={() => { if (megaOpen) setMegaOpen(false); else openMega(); }}
                aria-expanded={megaOpen}
                ref={productTriggerRef}
                aria-controls={megaOpen ? "desktop-products-menu" : undefined}
                className={`flex items-center gap-1 px-3.5 py-2.5 rounded-full text-[14px] font-medium transition-all ${megaOpen || productDetail ? 'bg-cyan-300/15 text-cyan-100 ring-1 ring-cyan-200/30' : 'text-white/85 hover:text-white hover:bg-white/10'}`}>
                
                Produkty
                <ChevronDown size={14} className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            <div className="relative" onMouseEnter={() => usageOpen && cancelClose()} onMouseLeave={() => usageOpen && closeUsage()}>
              <button type="button" onClick={() => { if (usageOpen) setUsageOpen(false); else openUsage(); }} aria-expanded={usageOpen} aria-controls="desktop-usage-menu" className="flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[14px] font-medium text-white/85 hover:bg-white/10 hover:text-white">Použití <ChevronDown size={14} aria-hidden="true" /></button>
              {usageOpen && <UsageMenu links={USAGE_LINKS} onNavigate={() => setUsageOpen(false)} />}
            </div>
            <div className="relative" onMouseEnter={() => technologyOpen && cancelClose()} onMouseLeave={() => technologyOpen && closeTechnology()}>
              <button
                type="button"
                onClick={() => technologyOpen ? setTechnologyOpen(false) : openTechnology()}
                aria-expanded={technologyOpen}
                className={`flex items-center gap-1 px-3.5 py-2.5 rounded-full text-[14px] font-medium transition-all ${technologyOpen ? 'bg-white/15 text-white' : 'text-white/85 hover:text-white hover:bg-white/10'}`}>
                Jak fungují <span className="rounded-full bg-[#C48F56] px-1.5 py-0.5 text-[10px] font-bold text-[#0D2A2A]">SIMULÁTOR</span> <ChevronDown size={14} className={`transition-transform duration-200 ${technologyOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {technologyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 top-full mt-1 w-80 -translate-x-1/2 rounded-2xl border border-white/15 bg-primary/95 p-3 text-white shadow-xl shadow-primary/30 backdrop-blur-2xl">
                    <p className="px-3 pb-2 pt-1 font-mono text-[9px] uppercase tracking-[.16em] text-cyan-200/80">Technologie</p>
                    {TECHNOLOGY_LINKS.map((link) => (
                      <Link key={link.path} to={link.path} onClick={() => setTechnologyOpen(false)} className="group flex items-start gap-3 rounded-xl px-3 py-3 transition hover:bg-white/10">
                        <link.icon size={17} className="mt-0.5 shrink-0 text-cyan-200 transition-colors group-hover:text-white" />
                        <span>
                          <strong className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-white">{link.label}{link.path==='/mlha-ve-vetru'&&<span className="rounded-full bg-[#C48F56] px-2 py-0.5 text-[10px] font-bold text-[#0D2A2A]">INTERAKTIVNÍ SIMULÁTOR</span>}</strong>
                          <span className="mt-0.5 block text-[11px] leading-4 text-white/55">{link.sub}</span>
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link to="/smart-ovladani" className="px-3.5 py-2.5 rounded-full text-[14px] font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">Automatizace</Link>
            <Link to="/reference" aria-current={referenceDetail ? "location" : undefined} className={`px-3.5 py-2.5 rounded-full text-[14px] font-medium transition-all ${referenceDetail ? "bg-cyan-300/15 text-cyan-100 ring-1 ring-cyan-200/30" : "text-white/85 hover:text-white hover:bg-white/10"}`}>Reference</Link>
            <Link to="/blog" className="px-3.5 py-2.5 rounded-full text-[14px] font-medium text-white/85 transition-all hover:text-white hover:bg-white/10">Blog a novinky</Link>
            <div className="relative" onMouseEnter={() => infoOpen && cancelClose()} onMouseLeave={() => infoOpen && closeInfo()}>
              <button type="button" onClick={() => infoOpen ? setInfoOpen(false) : openInfo()} aria-expanded={infoOpen} className={`flex items-center gap-1 px-3.5 py-2.5 rounded-full text-[14px] font-medium transition-all ${
              infoOpen ? 'bg-white/15 text-white' : "text-white/85 hover:text-white hover:bg-white/10"}`
              }>
                Informace a podpora <ChevronDown size={14} className={`transition-transform duration-200 ${infoOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {infoOpen &&
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-72 bg-primary/95 text-white backdrop-blur-2xl border border-white/15 shadow-xl shadow-primary/30 rounded-2xl p-3">
                  {INFO_LINKS.map((link) =>
                  <Link key={link.label} to={link.path} onClick={() => setInfoOpen(false)}
                  className={`group flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-all ${link.featured ? 'my-1 border border-cyan-300/25 bg-cyan-300/10 shadow-sm' : 'hover:bg-white/10'}`}>
                      <link.icon size={16} className={`${link.featured ? 'text-cyan-300' : 'text-accent'} group-hover:text-white transition-colors flex-shrink-0`} />
                      <p className={`text-sm transition-colors ${link.featured ? 'font-semibold text-white' : 'text-white/80 group-hover:text-white'}`}>{link.label}</p>
                      {link.featured && <span className="ml-auto rounded-full border border-cyan-300/25 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[.14em] text-cyan-200">Nové</span>}
                    </Link>
                  )}
                  </motion.div>
                }
              </AnimatePresence>
            </div>
            <Link to="/kontakt" className="px-3.5 py-2.5 rounded-full text-[14px] font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">Kontakt</Link>
          </nav> : <nav aria-label="Main navigation" className="mlz-desktop-nav hidden xl:flex min-w-0 items-center gap-0.5 flex-1 justify-center mx-auto whitespace-nowrap">
            <Link to={ROUTE_MAP.catalog[locale]} className="px-3.5 py-2.5 rounded-full text-sm font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">{internationalCopy.products}</Link>
            <Link to={ROUTE_MAP.city[locale]} className="px-3.5 py-2.5 rounded-full text-sm font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">{internationalCopy.urban}</Link>
            <Link to={ROUTE_MAP.technology[locale]} className="px-3.5 py-2.5 rounded-full text-sm font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">{internationalCopy.technology}</Link>
            <Link to={ROUTE_MAP.smart[locale]} className="px-3.5 py-2.5 rounded-full text-sm font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">{internationalCopy.smart}</Link>
            <Link to={ROUTE_MAP.references[locale]} className="px-3.5 py-2.5 rounded-full text-sm font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">{internationalCopy.references}</Link>
            <Link to={ROUTE_MAP.contact[locale]} className="px-3.5 py-2.5 rounded-full text-sm font-medium transition-all text-white/85 hover:text-white hover:bg-white/10">{internationalCopy.contact}</Link>
          </nav>}

          {/* CTA right + mobile toggle */}
          <div className="flex items-center gap-2 lg:gap-3 ml-auto">
            <div className="hidden xl:flex items-center gap-2"><LanguageSwitcher /></div>
            <Link to={inquiryPath} onClick={openMobileInquiry} aria-label={locale === 'cs' ? 'Poptat mlžítko' : internationalCopy.quote} className="mlz-header-cta ds-btn-secondary inline-flex shrink-0 items-center justify-center max-sm:px-4"><span className="mlz-quote-text">{locale === 'cs' ? 'Poptat mlžítko' : internationalCopy.quote}</span><ArrowUpRight size={19} strokeWidth={1.8} aria-hidden="true" className="mlz-quote-icon" /><span className="mlz-quote-mobile-label" aria-hidden="true">{locale === 'cs' ? 'Poptat' : 'Quote'}</span></Link>
            
            <motion.button
              type="button"
              ref={mobileTriggerRef}
              onClick={toggleMobileMenu}
              aria-label={menuToggleLabel}
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
              aria-controls={mobileOpen ? 'mobile-site-menu' : undefined}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className="group relative xl:hidden flex h-11 w-11 items-center justify-center rounded-full text-white outline-none transition-colors duration-300 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-cyan-200/70">
              
              {mobileOpen ? <X size={24} strokeWidth={1.8} aria-hidden="true" /> : <Equal size={26} strokeWidth={1.8} aria-hidden="true" />}
              
            </motion.button>
          </div>
        </div>

        {locale === 'cs' && <MegaCatalogMenu open={megaOpen} onEnter={cancelClose} onLeave={closeMega} onNavigate={() => setMegaOpen(false)} collections={PRODUCT_LINKS} uses={USAGE_LINKS} customLink={CUSTOM_LINK} />}
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => {setMobileInquiry(false);setMobileOpen(false);}}
        inquiryOpen={mobileInquiry}
        onInquiryOpen={setMobileInquiry}
        canEmbedInquiry={canEmbedInquiry}
        productLinks={PRODUCT_LINKS}
        triggerRef={mobileTriggerRef}
        locale={locale} />
        

    </>);
}