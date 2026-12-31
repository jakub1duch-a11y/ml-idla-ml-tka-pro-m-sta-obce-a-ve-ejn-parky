import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight,
  MapPin, ClipboardPenLine
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

// Existing first-party reference photograph from the public architectural portfolio.
const REALIZATION_IMAGE = '/media/optimized/5c7fc888a_realizace-IMG_5035.webp';
const CASE_STUDY_URL = '/reference/mesto-polna-mlzitko-mrkev';
const ENQUIRY_URL = '/poptavka?reference=polna&produkt=mrkev';

export default function PolnaCaseStudy() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? {} : {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: .65, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section id="reference-polna" aria-labelledby="polna-case-study"
      className="relative isolate min-w-0 overflow-hidden rounded-[1.5rem] border border-[#B9D8E6] bg-[#061F33] text-white shadow-[0_24px_70px_rgba(6,34,51,.12)] sm:rounded-[2rem]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_12%,rgba(49,174,211,.15),transparent_55%)]"/>
      <div className="relative">
        <div className="grid gap-4 px-5 pb-6 pt-8 sm:px-8 sm:pt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(245px,.7fr)] lg:items-end lg:gap-10 lg:px-12 lg:pb-9 lg:pt-12">
          <motion.div {...reveal} className="min-w-0">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[.16em] text-[#7EE2F8]">
              <MapPin size={14} aria-hidden="true"/> Česká výroba · Město Polná · 2026
            </p>
            <h2 id="polna-case-study" className="mt-4 max-w-3xl font-heading text-[clamp(1.85rem,4.1vw,3.6rem)] font-bold leading-[1.09] tracking-[-.035em] text-white">
              Od prvního návrhu k hotovému mlžítku MRKEV.
            </h2>
            <p className="mt-5 max-w-[690px] text-sm leading-7 text-[#D1E2EB] sm:text-base">
              Pro město Polná jsme připravili zakázkovou nerezovou mlžnou sochu MRKEV.
              Tvar vychází z místní identity a kombinuje přesné ohýbání nerezových trubek
              s jemným mlžením pro veřejný prostor. Podívejte se na fotografii skutečné realizace.
            </p>
          </motion.div>
          <motion.div {...reveal} className="flex flex-wrap gap-2 lg:justify-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[.06] px-3.5 py-2.5 text-xs font-semibold text-white/85">
              <MapPin size={15} className="text-[#6FDBF6]" aria-hidden="true"/> Skutečná realizace
            </span>
            
          </motion.div>
        </div>

        <motion.figure {...reveal} className="relative mx-3 overflow-hidden rounded-[1.15rem] border border-white/10 bg-[#EDF6FA] sm:mx-6 sm:rounded-[1.5rem] lg:mx-10">
          <img src={REALIZATION_IMAGE} alt="Skutečná realizace mlžítka MRKEV v Polné" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
          <figcaption className="sr-only">Fotografie skutečné instalace MRKEV v Polné.</figcaption>
        </motion.figure>

        <div className="grid gap-5 px-5 pb-8 pt-7 sm:px-8 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:px-12 lg:pt-9">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.16em] text-[#80DDF4]">Realizace ve veřejném prostoru</p>
            <h3 className="mt-2 font-heading text-lg font-semibold text-white sm:text-xl">
              MRKEV přináší osvěžení do centra Polné
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#BFD4DF]">
              Jak vypadá zakázkové mlžítko po instalaci? Prohlédněte si detail realizace. O projektu informovala také redakce; video zde nyní nepřehráváme. Web redakce: <a href="https://i-vysocina.cz/" target="_blank" rel="noopener noreferrer"
                className="font-semibold text-[#91E1F7] underline underline-offset-4 hover:text-white">i-vysočina.cz</a>.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:max-w-[500px] lg:justify-end">
            <Link to={CASE_STUDY_URL}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/[.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15">
              Detail realizace <ArrowUpRight size={16} aria-hidden="true"/>
            </Link>
            <Link to={ENQUIRY_URL}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/[.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15">
              Navrhnout pro váš prostor <ClipboardPenLine size={16} aria-hidden="true"/>
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/15 px-5 py-4 text-xs text-white/60 sm:px-8 lg:px-12">
          <p>Návrh a výroba: <span className="font-semibold text-white/85">HolmTec s.r.o. / MLŽIDLA.cz</span></p>
          <Link to={CASE_STUDY_URL} className="inline-flex items-center gap-1.5 font-semibold text-[#8CDFEC] hover:text-white">
            Další fotografie a informace <ArrowRight size={13} aria-hidden="true"/>
          </Link>
        </div>
      </div>
    </section>
  );
}
