import React from 'react';
import ScrollFilmStage from '@/components/motion/ScrollFilmStage';

// Inspirace v prostoru: jeden šestisekundový přechod den → soumrak (R38.8, vizualizace návrhu).
// Nejde o záběr realizace; skutečný Jičín a Nemojov jsou v BendyScrollFilm.
const M = '/media/products/bendy-family/';
const video = M + 'r388-den-soumrak-vizualizace.mp4';
export const BENDY_DAY_NIGHT = [
  { id: 'den', kicker: 'Inspirace · vizualizace návrhu', title: 'Den v parku.',
    text: 'Městské provedení BENDY 76 u místa k posezení. Vizualizace ukazuje možné umístění, nejde o fotografii realizace.',
    alt: 'Vizualizace návrhu: BENDY 76 v parku u lavičky za dne', video, poster: M + 'r388-park-den-vizualizace.webp', shot: { start: 0, end: 3 } },
  { id: 'soumrak', kicker: 'Inspirace · vizualizace návrhu', title: 'Soumrak na náměstí.',
    text: 'I po setmění zůstává BENDY klidným nerezovým prvkem prostoru. Umístění a provedení navrhneme podle skutečného místa.',
    alt: 'Vizualizace návrhu: BENDY 76 na náměstí za soumraku', video, poster: M + 'r388-namesti-soumrak-vizualizace.webp', shot: { start: 3, end: 6 } },
];

export default function BendyDayNightFilm({ product }) {
  if (product.slug !== 'mlzitko-bendy') return null;
  return <ScrollFilmStage chapters={BENDY_DAY_NIGHT} title="Od poledne k soumraku." id="bendy-den-soumrak" />;
}