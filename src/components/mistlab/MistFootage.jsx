import React from 'react';
import MistClip from '@/components/mistlab/MistClip';

const V = '/media/reference-videos/r02/';
const S = '/media/reference-stills/r02/';
const CLIPS = [
  { key: 'zoo-mlha', alt: 'Vodní mlha z mlžítka v areálu ZOO Praha', caption: 'ZOO Praha' },
  { key: 'jicin-namesti', alt: 'Mlžítko v provozu na náměstí v Jičíně', caption: 'Jičín · náměstí' },
  { key: 'nemojov-slunce', alt: 'Mlžítko v provozu za slunečného dne v Nemojově', caption: 'Nemojov' },
];

export default function MistFootage() {
  return <section className="mist-band mist-band-deep" data-no-scroll-motion aria-labelledby="mist-footage-title">
    <div className="mist-drops" data-mist-drift aria-hidden="true" />
    <div className="mist-shell">
      <p className="mist-kicker" data-mist-reveal>04 / Reálné záběry</p>
      <h2 id="mist-footage-title" data-mist-reveal>Mlha ve skutečném prostoru.</h2>
      <p className="mist-lede" data-mist-reveal>Každé místo má jiné proudění vzduchu. Podívejte se, jak se mlha chová na skutečných realizacích.</p>
      <div className="mist-footage-grid">
        {CLIPS.map((clip) => <MistClip key={clip.key} video={V + clip.key + '.mp4'} still={S + clip.key + '.webp'} alt={clip.alt} caption={clip.caption} />)}
      </div>
    </div>
  </section>;
}