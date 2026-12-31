import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';

const LOCATION_URL = 'https://www.google.com/maps/search/?api=1&query=Mlzitko%20mrkev%20Polna&query_place_id=ChIJQ0UtBgAPDUcRsoknvKmh4T8';
const PHOTOGRAPHY_IN_USE = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/099945d1d_MltkoMRKEV-mestopolna.jpg';

export default function PolnaMrkevStory({ project }) {
  const heroPhoto = project.image_url || PHOTOGRAPHY_IN_USE;
  return (
    <section id="polna-mrkev-realizace" aria-labelledby="polna-mrkev-heading" className="border-y border-[#d9e8ed] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: .75 }}
          className="grid items-center gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-14"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[.19em] text-teal-700">
              Hotová realizace / Polná / 2026
            </p>
            <h2 id="polna-mrkev-heading" className="mt-4 font-heading text-3xl leading-[1.1] tracking-tight text-[#062d3b] sm:text-5xl">
              Mlžítko MRKEV na míru pro město Polná.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              V historickém centru Polné vzniklo nerezové mlžítko ve tvaru mrkve.
              Motiv vychází z místní tradice mrkvanců a mění ji ve funkční vodní prvek,
              který vytváří jemnou vodní mlhu a osvěžení v letních dnech.
              Originální mlžná socha byla navržena a vyrobena společností HolmTec pro konkrétní městský prostor.
            </p>
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#cee4eb] bg-[#f3f9fa] p-5 text-sm leading-6 text-[#204b5b]">
              <MapPin size={20} className="mt-0.5 shrink-0 text-teal-700" />
              <div>
                <p className="font-semibold text-[#062d3b]">Přesné místo: Husovo náměstí, Polná</p>
                <p>588 13 Polná · Kraj Vysočina · Česká republika</p>
                <a href={LOCATION_URL} target="_blank" rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-10 items-center gap-2 font-semibold text-teal-800 underline underline-offset-4">
                  Zobrazit mlžítko na mapě <ExternalLink size={15} />
                </a>
              </div>
            </div>
            <Link to="/poptavka?produkt=mrkev&reference=polna" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#062d3b] px-6 text-sm font-semibold text-white transition hover:bg-teal-700">
              Poptat podobné mlžítko na míru <ArrowRight size={17} />
            </Link>
          </div>
          <figure className="min-w-0 overflow-hidden rounded-[22px] border border-slate-200 bg-slate-100 shadow-[0_20px_60px_rgba(6,31,43,.07)]">
            <img
              src={heroPhoto}
              loading="lazy"
              decoding="async"
              alt="Skutečně realizované nerezové mlžítko MRKEV vytváří jemnou mlhu na Husově náměstí v Polné, v pozadí historické městské domy"
              className="block aspect-[16/10] w-full object-cover"
            />
            <figcaption className="px-5 py-4 text-xs leading-6 text-slate-600 sm:text-sm">
              Mlžná socha MRKEV na Husově náměstí v Polné. Fotografie zachycuje realizaci v provozu v historickém centru města.
            </figcaption>
          </figure>
        </motion.div>

        <aside className="mt-12 border-t border-slate-200 pt-8 lg:mt-16">
          <p className="text-[11px] font-semibold uppercase tracking-[.19em] text-teal-700">Reportáž o realizaci</p>
          <p className="mt-3 leading-7 text-slate-600">O mlžítku MRKEV informovala redakce i-vysočina.cz. Video zde momentálně nepřehráváme; fotografie a popis skutečné realizace zůstávají dostupné.</p>
          <a href="https://i-vysocina.cz/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Web redakce i-vysočina.cz <ExternalLink size={15} /></a>
        </aside>

        <div className="mt-9 grid gap-6 sm:grid-cols-[.75fr_1.25fr] sm:items-center sm:gap-10">
          <img
            src={PHOTOGRAPHY_IN_USE}
            loading="lazy"
            alt="Děti u mlžítka MRKEV na Husově náměstí v Polné během letního dne"
            className="aspect-[4/5] w-full max-w-[450px] rounded-[18px] object-cover"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[.19em] text-teal-700">Detail realizace</p>
            <h3 className="mt-3 font-heading text-2xl text-[#062d3b] sm:text-3xl">Místní motiv, skutečná instalace.</h3>
            <p className="mt-4 leading-7 text-slate-600">
              Fotografie ukazuje měřítko mlžné sochy v prostoru náměstí a její využití za teplého dne.
              Zakázkový tvar a broušené nerezové provedení doplňují charakter veřejného prostranství.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Mlžítko není herní prvek a nesplňuje ČSN EN 1176; konstrukce není určená k lezení.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
