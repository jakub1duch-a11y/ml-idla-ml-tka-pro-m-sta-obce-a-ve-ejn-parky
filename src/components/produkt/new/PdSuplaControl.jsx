import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wifi, Clock3, Thermometer, Smartphone } from 'lucide-react';

/**
 * Shared, product-specific smart-control presentation.
 * This is an educational interactive demo, not a live SUPLA interface.
 */
export default function PdSuplaControl({ product }) {
  const productName = product?.name || 'mlžítko';
  const productSlug = product?.slug || '';
  const packages = [[Clock3,'BASIC','Časový program','Předem nastavené intervaly a ruční spuštění dle vybavení.'],[Thermometer,'SMART','Čas a teplota','Teplotní podmínka a časový scénář s vhodným čidlem.'],[Smartphone,'SMART PLUS','Vzdálená správa','Více zón a monitoring podle kompatibilního vybavení a připojení.']];



  return (
    <section id="chytre-rizeni" aria-labelledby="pd-supla-title" className="scroll-mt-36 overflow-hidden bg-[#071A2A] py-16 [background-image:radial-gradient(ellipse_at_90%_15%,rgba(32,143,161,.18),transparent_60%)] text-white sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-10">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16">
          <div className="min-w-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#74DAEA]/25 bg-[#74DAEA]/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[.15em] text-[#91E5F1]">
              <Wifi size={15} aria-hidden="true" /> Volitelný doplněk · chytré řízení
            </div>
            <h2 id="pd-supla-title" className="mx-auto mt-6 max-w-xl font-heading lg:mx-0 text-[clamp(2.1rem,5vw,3.7rem)] font-bold leading-[1.04] tracking-[-.045em]">
              SUPLA. Mlžení pod kontrolou.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base lg:mx-0 leading-7 text-white/80">
              Pro {productName} lze podle zvoleného technického řešení navrhnout dálkové a automatické spínání mlžení. Z mobilu nastavíte provozní čas, případně scénář podle údajů z osazených čidel.
            </p>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 text-left">
              <p className="text-sm font-bold text-cyan-100">Příklad intervalového režimu</p>
              <div className="mt-3 flex overflow-hidden rounded-full text-center text-sm font-bold"><span className="flex-[5] bg-cyan-200 px-2 py-3 text-[#071A2A]">5 min mlžení</span><span className="flex-[2] bg-white/15 px-2 py-3">2 min pauza</span></div>
              <p className="mt-3 text-sm text-white/80">Délku intervalů a vybavení upřesníme podle konkrétního projektu.</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={`/poptavka?produkt=${encodeURIComponent(productSlug)}&rizeni=supla`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#8EE7F2] px-5 py-3 text-sm font-bold text-[#071A2A] transition hover:bg-white">
                Poptat s řízením SUPLA <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/smart-ovladani" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#8EE7F2] hover:bg-white/10">
                Jak funguje smart řízení
              </Link>
            </div>
          </div>

          <div className="grid gap-3" data-scroll-style="stagger">
            {packages.map(([Icon,name,label,description], index) => <article key={name} data-motion-reveal="item" className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="rounded-xl bg-cyan-200/10 p-3 text-cyan-200"><Icon size={20}/></span><div><h3 className="font-heading text-xl font-bold">SUPLA {name}</h3><span className="text-xs text-cyan-200">{label}</span></div></div><span className="font-mono text-sm text-cyan-200">0{index + 1}</span></div>
              <p className="mt-2 text-sm text-white/80">{description}</p>
            </article>)}
            <p className="px-1 text-sm leading-6 text-white/80">Možnost řešení v šachtě nebo bez šachty podle stavební připravenosti, ochrany techniky a zvolené sestavy.</p>
          </div>
        </div>
      </div>
    </section>
  );
}