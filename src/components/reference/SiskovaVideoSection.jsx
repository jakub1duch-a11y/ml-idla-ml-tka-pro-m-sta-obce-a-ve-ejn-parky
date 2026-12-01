import React from 'react';
import { REFERENCE_MEDIA } from '@/lib/reference-media-r02';

// Only the verified, local clips from this school are shown here.
// The separate private-garden inspiration gallery must remain separate.
const SCHOOL_VIDEOS = REFERENCE_MEDIA['6a480e05664f948152611f5f'].filter(scene => scene.src);

export default function SiskovaVideoSection() {
  const sectionRef = React.useRef(null);
  const pauseOtherVideos = (event) => {
    sectionRef.current?.querySelectorAll('video').forEach(video => {
      if (video !== event.currentTarget) video.pause();
    });
  };

  return (
    <section ref={sectionRef} id="siskova-v-provozu" aria-labelledby="siskova-videa-title"
      className="scroll-mt-24 border-b border-teal-100 bg-[#f0f8f8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="grid items-end gap-4 lg:grid-cols-[1fr_.85fr] lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-800">MŠ Šiškova / Praha 8 – Kobylisy</p>
            <h2 id="siskova-videa-title" className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-[#082e41] sm:text-4xl lg:text-5xl">
              Mlžítko MRAK v provozu
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-700 sm:text-lg">Dva skutečné videozáběry ze zahrady mateřské školy: umístění nerezového mlžítka a rozptyl jemné vodní mlhy v okolní zeleni.</p>
        </header>
        <div className="mt-8 grid gap-5 md:grid-cols-2 sm:gap-6">
          {SCHOOL_VIDEOS.map((scene, index) => (
            <figure key={scene.src} className="min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_8px_36px_rgba(5,31,42,.10)]">
              <video src={scene.src} poster={scene.poster} controls muted playsInline preload="none"
                aria-label={scene.title} onPlay={pauseOtherVideos}
                className="block aspect-video w-full bg-[#061f2b] object-contain" />
              <figcaption className="px-5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">Video {String(index + 1).padStart(2, '0')} · skutečná realizace</p>
                <p className="mt-1 text-base font-semibold leading-6 text-[#082e41]">{scene.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
