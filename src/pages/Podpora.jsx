import React, { useState, useEffect } from 'react';
import { setSEO, SEO_PAGES } from '@/lib/seo';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Wrench, Droplets, Package, Phone, Mail, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import '@/styles/darwin-editorial-2027.css';
import ReviewsSection from '@/components/reviews/ReviewsSection';
import PolnaCaseStudy from '@/components/reviews/PolnaCaseStudy';

const FAQ_SECTIONS = [
{
  id: 'vyroba',
  icon: Package,
  title: 'Česká výroba mlžítek a mlžných prvků',
  navTitle: 'Výroba a řešení na míru',
  items: [
    { q: 'Kdo vyrábí mlžítka MLŽIDLA.cz?', a: 'Za značkou MLŽIDLA.cz stojí česká firma HolmTec s výrobním zázemím v Trutnově. Vyrábíme nerezové konstrukce mlžítek a mlžných prvků a připravujeme jejich technické řešení podle konkrétního projektu.' },
    { q: 'Vyrábíte mlžítka a mlžné prvky v České republice?', a: 'Ano, nerezové konstrukce mlžítek vyrábíme v Trutnově. Jednotlivé součásti, například trysky nebo ovládací technika, mohou pocházet od specializovaných dodavatelů.' },
    { q: 'Lze objednat mlžítko nebo mlžnou sochu na míru?', a: 'Ano. Podle prostoru navrhneme tvar, rozměry, kotvení, napojení vody a vhodný způsob řízení. Před výrobou ověřujeme technické možnosti konkrétního návrhu.' },
  ],
},

{
  id: 'instalace',
  icon: Package,
  title: 'Instalace mlžítek',
  navTitle: 'Instalace a příprava místa',
  items: [
  {
    q: 'Jak dlouho trvá instalace mlžítka?',
    a: 'Standardní instalace mlžítek trvá zpravidla jeden pracovní den. Závisí to na typu mlžítka, způsobu ukotvení (zemní patka nebo příruba) a přípravě místa. U větších instalací s více prvky počítejte s 2–3 dny.'
  },
  {
    q: 'Co je potřeba připravit před instalací mlžítek?',
    a: 'Základem je přívod pitné vody v místě instalace a připravenost kotvení podle zvoleného řešení. Většina našich nízkotlakých mlžítek pracuje přímo z vodovodního řadu bez samostatného vysokotlakého čerpadla. Elektrické napájení je potřeba jen pro zvolené chytré ovládání nebo další aktivní prvky.'
  },
  {
    q: 'Mohu si mlžítka nainstalovat sám?',
    a: 'U jednodušších typových prvků lze instalaci provést podle dodané technické dokumentace zkušenou realizační firmou. U městských, dětských a atypických instalací doporučujeme naši montáž nebo technický dohled — ověříme kotvení, přívod vody, trysky i nastavení chytrého řízení.'
  },
  {
    q: 'Na jaký typ povrchu lze mlžítka instalovat?',
    a: 'Mlžítka lze kotvit do betonu, asfaltu, dlažby i přírodního povrchu. Dodáváme různé typy patek a přírub. Pro instalaci do stávající dlažby nabízíme minimálně invazivní řešení s vrtanou kotvou.'
  },
  {
    q: 'Lze mlžítka přemístit na jiné místo?',
    a: 'Ano. Produkty s přírubovým uchycením lze demontovat a přemístit relativně snadno. Zemní patky jsou trvalejší instalací, ale i ty lze s odbornou pomocí přemístit. Kontaktujte nás pro posouzení konkrétního případu.'
  }
  ]

},
{
  id: 'udrzba',
  icon: Wrench,
  title: 'Údržba a servis mlžidel',
  navTitle: 'Údržba a servis',
  items: [
  {
    q: 'Jak předcházet vodnímu kameni v tryskách?',
    a: 'Mechanická filtrace zachycuje částice, zatímco změkčovač omezuje tvrdost vody. Vhodnost úpravy posuzujeme podle zdroje vody, tvrdosti a konkrétní instalace. Podrobnosti najdete na stránce Úprava vody.'
  },
  {
    q: 'Jak často je potřeba mlžítka servisovat?',
    a: 'Doporučujeme základní kontrolu minimálně jednou ročně, ideálně před hlavní sezónou. Servis zahrnuje kontrolu a čištění trysek, filtrů, přívodu vody, ventilů a případného chytrého řízení. U veřejných instalací lze nastavit pravidelný servisní režim.'
  },
  {
    q: 'Jak čistit trysky mlžítek?',
    a: 'Řiďte se manuálem konkrétního modelu. Najdete v něm, jak trysku bezpečně demontovat, vyčistit a znovu osadit. Při opakovaném zanášení zkontrolujte také filtraci a tvrdost vody.'
  },
  {
    q: 'Co dělat, když mlžítko přestane mlžit?',
    a: 'Nejprve zkontrolujte přívod vody, uzavírací nebo chytrý ventil a filtr. Poté ověřte, zda nejsou zanesené jednotlivé trysky. Pokud používáte SUPLA nebo TUYA, zkontrolujte také stav ovládání a nastavený scénář. Pokud problém přetrvává, kontaktujte servis.'
  },
  {
    q: 'Jak připravit mlžítko na zimu?',
    a: 'Před zimním obdobím je nutné odvodnit celý systém — vypustit vodu z trubek, čerpadla i filtrů, aby nedošlo k poškození mrazem. Podrobný postup zimování je součástí manuálu. Nabízíme také službu zimování v rámci servisní smlouvy.'
  },
  {
    q: 'Je nerezová konstrukce mlžítek odolná vůči vandalismu?',
    a: 'Ano. Materiál AISI 316L je velmi odolný vůči mechanickému poškození, UV záření i chemikáliím. Trysky jsou zapuštěny do trubkového systému. Na konstrukci poskytujeme záruku 5 let. V případě poškození vandaly lze většinou vyměnit pouze poškozený díl.'
  }]

},
{
  id: 'spotrebaVody',
  icon: Droplets,
  title: 'Spotřeba vody a provoz mlžítek',
  navTitle: 'Voda, tlak a spotřeba',
  items: [
  {
    q: 'Jaká je spotřeba vody mlžítka za hodinu?',
    a: 'Spotřeba závisí na počtu trysek mlžítka a provozním tlaku. Orientačně: malé mlžítko (2–4 trysky) spotřebuje cca 20–60 l/hod. Středně velká instalace (8–12 trysek) cca 80–150 l/hod. Velká mlžná socha s 20+ tryskami může spotřebovat 200–400 l/hod. Přesné údaje jsou v technickém listu každého produktu.'
  },
  {
    q: 'Padá voda na zem a tvoří se louže?',
    a: 'Správně navržené mlžení vytváří velmi jemné kapky přibližně 50–100 μm a je nastavené tak, aby se velká část vody odpařila ve vzduchu. Výsledný efekt závisí na teplotě, vlhkosti, větru, počtu trysek a jejich umístění. Návrh proto vždy přizpůsobujeme konkrétnímu prostoru.'
  },
  {
    q: 'Jaký tlak vody je potřeba pro mlžítka?',
    a: 'Naše hlavní produktové řady jsou navržené jako nízkotlaké řešení napojené přímo na vodovodní síť bez vysokotlakého čerpadla. Konkrétní požadovaný tlak ověřujeme podle počtu trysek, délky rozvodů a místních podmínek. Před realizací doporučujeme změřit dostupný tlak a průtok.'
  },
  {
    q: 'Lze použít dešťovou nebo recyklovanou vodu?',
    a: 'Pro běžnou instalaci počítejte s přívodem pitné vody. Jiný zdroj nepoužívejte bez předchozího posouzení kvality vody, způsobu úpravy a konkrétního provozu.'
  },
  {
    q: 'Jaká je spotřeba elektrické energie?',
    a: 'Samotné nízkotlaké mlžítko nevyžaduje elektrický příkon čerpadla. Elektřina je potřeba pouze pro zvolené ovládání, například Wi‑Fi ventil SUPLA nebo TUYA a případné doplňkové prvky. Díky tomu zůstává provoz technicky jednoduchý a energeticky úsporný.'
  }]

},
{
  id: 'rizeni',
  icon: Droplets,
  title: 'Řízení mlžení',
  navTitle: 'Intervaly a chytré ovládání',
  items: [
    { q: 'Musí mlžítko běžet nepřetržitě?', a: 'Nemusí. U sestavy s časovým řízením lze střídat mlžení a pauzu. Vhodné nastavení závisí na místě, počtu trysek a požadovaném způsobu provozu.' },
    { q: 'Co mám uvést do rychlé poptávky?', a: 'Popište místo a co od mlžení čekáte. Pokud už víte, jaký máte přívod vody nebo kde má mlžítko stát, připište to. Konkrétní model můžete vybrat až společně s námi.' },
  ],
}];


function FaqItem({ item, id, isOpen, onToggle }) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${isOpen ? 'bg-white border-slate-300' : 'bg-slate-50 border-slate-200 hover:bg-slate-100/60'}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-offset-[-4px]">
        
        <span className={`text-sm font-medium leading-snug transition-colors ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>
          {item.q}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-slate-900' : ''}`} />
        
      </button>
      <div id={id}>
      <AnimatePresence initial={false}>
        {isOpen &&
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}>
          
            <div className="px-6 pb-5 text-sm text-slate-500 leading-relaxed font-light border-t border-slate-200 pt-4">
              {item.a}
            </div>
          </motion.div>
        }
      </AnimatePresence>
      </div>
    </div>);

}

export default function Podpora() {
  const [openItems, setOpenItems] = useState({});
  useEffect(() => {
    const faqJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_SECTIONS.flatMap((s) => s.items).map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    };
    setSEO({ ...SEO_PAGES.podpora, jsonLd: faqJsonLd });
  }, []);

  const toggle = (sectionId, idx) => {
    const key = `${sectionId}-${idx}`;
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="support-page darwin-support min-h-screen bg-white">

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="darwin-support-hero grid gap-8 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/50 p-7 shadow-sm lg:grid-cols-[1.3fr_.7fr] lg:p-10">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-cyan-700 mb-4">Podpora MLŽIDLA.cz</p>
            <h1 className="font-heading font-light text-4xl lg:text-6xl text-slate-900 tracking-tight mb-4" style={{ letterSpacing: '-0.03em' }}>
              Odpovědi, servis a technická pomoc na jednom místě.
            </h1>
            <p className="text-slate-500 max-w-2xl leading-relaxed font-light">
              Rychlá orientace pro investory, správce, architekty i realizační firmy. Instalace, údržba, spotřeba vody, chytré ovládání i příprava místa.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <Link to="/servis-udrzba" className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"><Wrench size={19} className="mb-3 text-cyan-700" /><p className="font-semibold text-slate-900">Servis a údržba</p><p className="mt-1 text-xs leading-relaxed text-slate-500">Sezónní kontrola, čištění a řešení provozních stavů.</p></Link>
            <Link to="/ke-stazeni" className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"><Package size={19} className="mb-3 text-cyan-700" /><p className="font-semibold text-slate-900">Dokumentace</p><p className="mt-1 text-xs leading-relaxed text-slate-500">Manuály, podklady a technické informace pro projekt.</p></Link>
            <Link to="/smart-ovladani" className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"><Droplets size={19} className="mb-3 text-cyan-700" /><p className="font-semibold text-slate-900">Chytré ovládání</p><p className="mt-1 text-xs leading-relaxed text-slate-500">SUPLA / TUYA, časové scénáře a řízení provozu.</p></Link>
          </div>
        </motion.div>

        <nav className="darwin-resource-list" aria-label="Témata podpory"><a href="#caste-dotazy">Časté dotazy <ArrowRight size={17} aria-hidden="true"/></a>{FAQ_SECTIONS.map(section => <a key={section.id} href={'#'+section.id}>{section.navTitle ?? section.title} <ArrowRight size={17} aria-hidden="true"/></a>)}<Link to="/blog/zazimovani-mlzitek">Zazimování mlžítek <ArrowRight size={17} aria-hidden="true"/></Link><Link to="/kontakt">Kontaktovat technickou podporu <ArrowRight size={17} aria-hidden="true"/></Link></nav>

      </div>

      {/* FAQ Sections */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 space-y-16">
        <section id="caste-dotazy" className="darwin-support-topic" aria-labelledby="faq-title">
          <h2 id="faq-title" className="font-heading text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Časté dotazy</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">Co připravit před instalací, jak nastavit mlžení a jak se o mlžítko starat.</p>
        </section>
        <div className="mx-auto mb-8 max-w-5xl rounded-2xl border border-cyan-900/15 bg-[#eef8fb] p-6"><h2 className="text-xl font-semibold">Úprava vody a ochrana trysek</h2><p className="mt-2 text-slate-600">Filtrace a změkčování vody pomáhají omezit zanášení nízkotlakých mlžítek.</p><Link to="/uprava-vody" className="mt-3 inline-block font-semibold text-[#0b4860] underline underline-offset-4">Přejít na průvodce úpravou vody →</Link></div>
        {FAQ_SECTIONS.map((section, si) =>
        <motion.section
          key={section.id}
          id={section.id}
          className="darwin-support-topic"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: si * 0.05 }}>
          
            {/* Section header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                <section.icon size={20} className="text-slate-700" />
              </div>
              <div>
                <h3 className="font-heading font-medium text-xl text-slate-900 tracking-tight">{section.title}</h3>
                <p className="text-xs font-mono mt-0.5 text-[#131c28]">{section.items.length} otázek</p>
              </div>
            </div>

            {/* FAQ items */}
            <div className="space-y-2">
              {section.items.map((item, idx) =>
            <FaqItem
              key={idx}
              id={`${section.id}-odpoved-${idx}`}
              item={item}
              isOpen={!!openItems[`${section.id}-${idx}`]}
              onToggle={() => toggle(section.id, idx)} />

            )}
            </div>
          </motion.section>
        )}

        {/* WhatsApp Business AI support */}
        <motion.section
          id="whatsapp-ai"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[2rem] border border-cyan-200 bg-gradient-to-br from-cyan-950 via-slate-900 to-slate-950 p-8 text-white lg:p-10">
          
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.18em] text-cyan-300"><MessageCircle size={14} /> WhatsApp Business podpora</p>
              <h2 className="mt-4 max-w-2xl font-heading text-3xl font-light tracking-tight lg:text-4xl">Dotaz k mlžítku přes WhatsApp.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70">Napište nám, s čím potřebujete poradit. Připravte název modelu a popis problému; technické řešení posoudíme podle dokumentace konkrétní instalace.</p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/75">
                <span className="flex items-center gap-2"><Sparkles size={14} className="text-cyan-300" /> Popis problému</span>
                <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-cyan-300" /> technické posouzení</span>
              </div>
              <a href="https://wa.me/420774700390?text=Dobr%C3%BD%20den%2C%20pot%C5%99ebuji%20poradit%20s%20ml%C5%BE%C3%ADtkem." target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">Otevřít WhatsApp Business <ArrowRight size={15} /></a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {['Instalace a příprava místa', 'Čištění trysek a filtrů', 'SUPLA / TUYA a scénáře', 'Zimování a servis'].map((label) => <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">{label}</div>)}
            </div>
          </div>
        </motion.section>

        <PolnaCaseStudy />

        <ReviewsSection />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div>
            <h3 className="font-heading font-light text-xl text-slate-900 tracking-tight mb-2">Nenašli jste odpověď?</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">Obraťte se přímo na náš tým — rádi zodpovíme jakýkoliv dotaz.</p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm font-mono text-slate-500">
              <a href="tel:+420774700390" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                <Phone size={13} /> +420 774 700 390
              </a>
              <a href="mailto:obchod1@holmtec.cz" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                <Mail size={13} /> obchod1@holmtec.cz
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link to="/kontakt" className="btn-metallic-mist shrink-0 px-7 py-3.5 text-sm font-bold">
              Kontaktovat podporu <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/poptavka" className="inline-flex min-h-11 items-center gap-2 font-semibold text-cyan-800 underline-offset-4 hover:underline">
              Rychlá poptávka nového projektu <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>);

}