import React from 'react';
import ReferenceVideoGallery from '@/components/reference/ReferenceVideoGallery';

const media = [
  { title: 'Celá brána během zkoušky', poster: '/media/gates/gate-zkouska-celek.webp' },
  { title: 'Celkový záběr zkoušky', poster: '/media/gates/gate-zkouska-pruchod.webp', src: '/media/reference-videos/gate-mesto-hero.mp4' },
  { title: 'Jemná mlha v protisvětle', poster: '/media/gates/gate-zkouska-protisvetlo.webp', src: '/media/optimized/42cf4b972_Efektmlhy-mlznabrana-zivynahled.webm' },
  { title: 'Detail trysek při mlžení', poster: '/media/gates/gate-zkouska-trysky.webp', src: '/media/optimized/aa11e932c_mlnbrnaGATE70.webm' },
];

export default function GateWorkshopGallery() {
  return (
    <section id="gate-zkouska" aria-labelledby="gate-zkouska-title" className="bg-[#092a39] py-12 text-white sm:py-18 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[.13em] text-cyan-200">Skutečná zkouška · HolmTec</p>
          <h2 id="gate-zkouska-title" className="mt-4 font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">GATE po výrobě: první mlžení</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/85">Prohlédněte si celou nerezovou konstrukci, proud mlhy v protisvětle i detail trysek v provozu.</p>
          <p className="mt-5 max-w-md border-l-2 border-cyan-300 pl-4 text-sm leading-6 text-white/75">Brána je při zkoušce dočasně postavená na paletách. Nejde o finální instalaci ani o snímek konkrétní katalogové varianty.</p>
        </div>
        <ReferenceVideoGallery allowLargeVideo scenes={media} label="Fotografie a videa ze skutečné zkoušky GATE" />
      </div>
    </section>
  );
}
