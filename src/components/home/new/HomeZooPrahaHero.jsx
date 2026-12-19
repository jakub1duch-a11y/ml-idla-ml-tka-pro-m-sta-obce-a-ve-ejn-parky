import React from 'react';
import CinematicReferenceHero from '@/components/CinematicReferenceHero';
import { MRAK_1414_MEDIA, ZOO_REFERENCE_MEDIA } from '@/lib/reference-media-r02';

const scenes = [
  { scene: MRAK_1414_MEDIA.find(item => item.src?.endsWith('/mrak-1414-celek.mp4')), label: 'MRAK 1414 · zahrada', href: '/reference/mlzitko-mrak-soukroma-zahrada', position: '50% 55%' },
  ...['zoo-detail', 'zoo-prostor', 'zoo-mrak'].map(slug => ({
    scene: ZOO_REFERENCE_MEDIA.find(item => item.src.endsWith(`/${slug}.mp4`)),
    label: 'Zoo Praha · mlžné sochy',
    href: '/reference/mlzitka-pro-zoo-praha',
  })),
].filter(item => item.scene);
const videos = scenes.map(item => item.scene.src);
const homeScenes = Object.fromEntries(scenes.map(({ scene, ...details }) => [scene.src, details]));
const project = { name: 'Realizace MLŽIDLA.cz', image_url: scenes[0]?.scene.poster };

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
