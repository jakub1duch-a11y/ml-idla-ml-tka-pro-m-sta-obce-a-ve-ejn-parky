import React from 'react';

// Existing MLŽIDLA.cz video from the ZOO Praha installation. Both cards
// are excerpts of this same previously public, branded recording.
const SOURCE = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/ac8584da1_MLZIDLA_ZOO_Praha_REALNE_ZABERY_DETI_IG.mp4';
const CLIPS = [
  { title: 'Osvěžení u mlžné sochy', time: '4,10', poster: '/media/reference-stills/r02/zoo-prostor.webp' },
  { title: 'Děti objevují jemnou vodní mlhu', time: '10,17', poster: '/media/reference-stills/r02/zoo-mlha.webp' },
];

export default function ZooKidsVideoSection() {
  const sectionRef = React.useRef(null);
  const pauseOtherVideos = (event) => {
    sectionRef.current?.querySelectorAll('video').forEach(video => {
      if (video !== event.currentTarget) video.pause();
    });
  };

  return (
    <section ref={sectionRef} id="zoo-deti-v-provozu" aria-labelledby="zoo-deti-title"
      className="scroll-mt-24 border-b border-teal-100 bg-[#f0f8f8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <header className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-800">ZOO Praha / skutečný provoz</p>
          <h2 id="zoo-deti-title" className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-[#082e41] sm:text-4xl lg:text-5xl">
            Děti a vodní mlha
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">Podívejte se, jak děti objevují mlžné sochy v návštěvnickém areálu pražské zoologické zahrady a užívají si osvěžení jemnou vodní mlhou.</p>
          <p className="mt-5 text-sm leading-6 text-slate-600">Dva výřezy z původního videa MLŽIDLA.cz ze skutečné realizace. Přehrávání spustíte sami.</p>
        </header>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {CLIPS.map((clip, index) => (
            <figure key={clip.time} className="mx-auto w-full max-w-[330px] overflow-hidden rounded-2xl bg-white shadow-[0_8px_36px_rgba(5,31,42,.10)]">
              <video src={SOURCE + '#t=' + clip.time} poster={clip.poster} controls muted playsInline preload="none"
                aria-label={clip.title} onPlay={pauseOtherVideos}
                className="block aspect-[9/16] w-full bg-[#061f2b] object-cover" />
              <figcaption className="px-4 py-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">Záběr {String(index + 1).padStart(2, '0')}</p>
                <p className="mt-1 text-sm font-semibold leading-5 text-[#082e41]">{clip.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
