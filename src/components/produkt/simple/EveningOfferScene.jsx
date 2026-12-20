import React from 'react';

// Artwork from CN BT260 912 R01, exp. STÉBLO ALEJ / 3 ks, p. 3.
// Client-supplied background; confirm reuse rights before any public deployment.
export default function EveningOfferScene({ singleProduct = false }) {
  return (
    <section aria-labelledby="evening-offer-title" className="bg-[#092a39] px-5 py-12 text-white sm:px-8 lg:py-18">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[.13em] text-cyan-200">Návrhová vizualizace · 3× STÉBLO</p>
        <h2 id="evening-offer-title" className="mt-3 font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">{singleProduct ? 'STÉBLO večer: inspirace pro sestavu' : 'STÉBLO ALEJ po setmění'}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/85">Večerní návrh pro náměstí Míru ve Vrchlabí. Tři mlžítka vedou podél vodního koryta mimo hlavní trasu chodců.</p>
        <figure className="mt-6 overflow-hidden rounded-2xl border border-white/20">
          <img src="/media/product-scenes/steblo-alej-vrchlabi-soumrak.webp" width="1200" height="716"
            alt="Tři nerezová mlžítka STÉBLO v návrhu pro večerní náměstí Míru ve Vrchlabí" loading="lazy"
            decoding="async" className="block h-auto w-full" />
          <figcaption className="px-4 py-3 text-sm text-white/80">Návrh, nikoli fotografie realizace. Odstín osvětlení a rozmístění jsou ilustrační.</figcaption>
        </figure>
      </div>
    </section>
  );
}
