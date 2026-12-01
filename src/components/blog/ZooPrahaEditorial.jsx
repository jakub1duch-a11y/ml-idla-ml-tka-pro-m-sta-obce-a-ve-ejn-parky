import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { sanitizeHtml } from '@/lib/sanitizeHtml';
import BlogArticleEngagement from '@/components/blog/BlogArticleEngagement';
import BlogCommentsSection from '@/components/blog/BlogCommentsSection';
import ReferenceGalleryHero from '@/components/reference/ReferenceGalleryHero';
import ZooKidsVideoSection from '@/components/reference/ZooKidsVideoSection';
import { ZOO_REFERENCE_MEDIA } from '@/lib/reference-media-r02';

const PLACE = 'ZOO Praha · Praha-Troja';
const CREDITS = [
  ['Autorský koncept a design', 'SKULL studio · Matěj Hájek a Pavel Krajčík'],
  ['Projektová dokumentace', 'Atelier Apris'],
  ['Zahradní realizace', 'Zahrady Ing. Jana Švejkovského'],
  ['Nerezové konstrukce a mlžný systém', 'HolmTec s.r.o.'],
];

export default function ZooPrahaEditorial({ post }) {
  return <article className="min-h-screen bg-white">
    <ReferenceGalleryHero id="zoo-videa" title={post.title} description={post.perex} location={PLACE} scenes={ZOO_REFERENCE_MEDIA} storyAnchor="zoo-deti-v-provozu" />
    <ZooKidsVideoSection />
    <div className="border-b border-slate-200 bg-[#f5f8f8]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-10">
        <div><p className="text-[10px] uppercase tracking-widest text-slate-500">Realizace</p><p className="mt-2 text-lg font-semibold text-[#0a3141]">2024</p></div>
        <div><p className="text-[10px] uppercase tracking-widest text-slate-500">Počet mlžných soch</p><p className="mt-2 text-lg font-semibold text-[#0a3141]">6</p></div>
        <div><p className="text-[10px] uppercase tracking-widest text-slate-500">Umístění</p><p className="mt-2 inline-flex items-center gap-1.5 text-base font-semibold text-[#0a3141]"><MapPin size={16} /> {PLACE}</p></div>
      </div>
    </div>
    <section id="zoo-editorial-text" className="bg-[#f7fafb] py-16 sm:py-24" aria-label="Redakční reportáž ZOO Praha">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-8 lg:grid-cols-[270px_1fr] lg:gap-16 lg:px-10">
        <aside className="order-2 lg:order-1 lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] uppercase tracking-[.2em] text-teal-700">Projektový tým</p>
          <div className="mt-7 space-y-6">
            {CREDITS.map(([label, value]) => <div key={label} className="border-t border-slate-300 pt-4"><p className="text-xs uppercase tracking-wider text-slate-500">{label}</p><p className="mt-2 text-sm font-semibold leading-6 text-[#153744]">{value}</p></div>)}
          </div>
          <Link to="/mlzitka-pro-mesta-obce" className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Mlžítka pro veřejný prostor <ArrowUpRight size={15}/></Link>
        </aside>
        <div className="order-1 min-w-0 lg:order-2">
          <div className="zoo-editorial-prose prose prose-slate max-w-none text-[17px] leading-[1.85] prose-headings:font-heading prose-headings:tracking-tight prose-headings:text-[#082e41] prose-p:text-slate-650 prose-a:text-teal-800 prose-strong:text-[#0a3141] [&_h2]:mt-14 [&_h2]:mb-6 [&_h2]:text-3xl [&_h2]:font-semibold sm:[&_h2]:text-4xl [&_figure]:my-11 [&_figure]:overflow-hidden [&_figure]:rounded-[18px] [&_figure]:bg-white [&_figure]:shadow-[0_18px_60px_rgba(5,31,42,.08)] [&_img]:block [&_img]:w-full [&_img]:max-h-[670px] [&_img]:object-cover [&_figcaption]:px-5 [&_figcaption]:py-4 [&_figcaption]:text-sm [&_figcaption]:leading-6 [&_figcaption]:text-slate-500" dangerouslySetInnerHTML={{__html:sanitizeHtml(post.content || '')}} />
          <div className="mt-12 border-t border-slate-300 pt-8"><p className="text-sm font-semibold text-slate-700">Redakční návrh pro Jakuba Ducha · MLŽIDLA.cz / HolmTec</p><p className="mt-2 text-sm text-slate-500">Materiály: fotografie a video skutečné instalace, projektové podklady a informace výrobce.</p></div>
          <div className="mt-8"><BlogArticleEngagement postId={post.id} title={post.title}/></div>
        </div>
      </div>
    </section>
    <section className="bg-[#061f2b] px-5 py-16 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div><p className="text-xs font-semibold uppercase tracking-[.22em] text-cyan-200">MLŽIDLA.cz / BY HOLMTEC</p><h2 className="mt-4 max-w-3xl font-heading text-3xl leading-tight sm:text-5xl">Přemýšlíte o mlžné zóně pro svůj park nebo návštěvnický areál?</h2><p className="mt-5 max-w-2xl leading-7 text-white/75">Navrhneme vhodnou podobu nerezových mlžítek, technické napojení a řešení podle podmínek vašeho prostoru.</p></div>
        <Link to="/poptavka" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-7 py-3 font-semibold text-[#061f2b] hover:bg-cyan-100">Poptat podobné řešení <ArrowRight size={17}/></Link>
      </div>
    </section>
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10"><BlogCommentsSection postId={post.id}/></div>
  </article>;
}
