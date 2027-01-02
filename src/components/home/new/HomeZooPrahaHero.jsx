import React from 'react';
import CinematicReferenceHero from '@/components/CinematicReferenceHero';
import { MRAK_1414_MEDIA } from '@/lib/reference-media-r02';

const kids = {
  // 10–17 s from the original public MLŽIDLA.cz recording in ZooKidsVideoSection.
  scene: { src: '/media/reference-videos/r02/zoo-deti-hero.mp4', poster: '/media/reference-stills/r02/zoo-deti-hero.webp' },
  label: 'Děti a vodní mlha · Zoo Praha',
  href: '/blog/zoo-praha-mlzitka-sest-nerezovych-soch',
  position: '50% 63%',
};
const scenes = [
  kids,
  { scene: MRAK_1414_MEDIA.find(item => item.src?.endsWith('/mrak-1414-celek.mp4')), label: 'MRAK 1414 · zahrada', href: '/reference/mlzitko-mrak-soukroma-zahrada', position: '50% 55%' },
].filter(item => item.scene);
const videos = scenes.map(item => item.scene.src);
const homeScenes = Object.fromEntries(scenes.map(({ scene, ...details }) => [scene.src, details]));
const project = { name: 'Realizace MLŽIDLA.cz', image_url: kids.scene.poster };

export default function HomeZooPrahaHero() {
  return <CinematicReferenceHero
    project={project}
    videos={videos}
    homeScenes={homeScenes}
    title="Ochlazení, které má tvar."
    badge="Skutečná realizace"
    description="Nerezová mlžítka a mlžné sochy z dílny HolmTec. Pro města, parky, školy i zahrady."
    homeMode
  />;
}
