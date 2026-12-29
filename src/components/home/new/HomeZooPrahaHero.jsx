import React from 'react';
import CinematicReferenceHero from '@/components/CinematicReferenceHero';
import { useFilmViewport } from '@/components/produkt/cinematic/ProductFilmLibrary';
import { JICIN_WIDE, TEEPEE_WIDE, GARDEN_WIDE } from '@/lib/verifiedProductMotion';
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
const desktopScenes=[{scene:{src:JICIN_WIDE.video,poster:JICIN_WIDE.poster},label:'BENDY · Jičín',href:'/reference/bendy-jicinske-namesti',position:'50% 50%'},{scene:{src:GARDEN_WIDE.video,poster:GARDEN_WIDE.poster},label:'BENDY a LINEA · zahrada',href:'/reference/bendy-linea-rodinna-zahrada',position:'50% 50%'},{scene:{src:TEEPEE_WIDE.video,poster:TEEPEE_WIDE.poster},label:'TÝPÍ · Nové Město na Moravě',href:'/reference/teepee-nove-mesto-na-morave',position:'50% 50%'}];
const videos = scenes.map(item => item.scene.src);
const homeScenes = Object.fromEntries(scenes.map(({ scene, ...details }) => [scene.src, details]));
const project = { name: 'Realizace MLŽIDLA.cz', image_url: kids.scene.poster };

export default function HomeZooPrahaHero() {
  const desktop=useFilmViewport();
  const wide=desktop===true;
  const activeScenes=wide?desktopScenes:scenes;
  return <CinematicReferenceHero key={wide?'desktop':'mobile'}
    project={wide?{name:project.name,image_url:desktopScenes[0].scene.poster}:project}
    videos={wide?activeScenes.map(item=>item.scene.src):videos}
    homeScenes={wide?Object.fromEntries(activeScenes.map(({scene,...details})=>[scene.src,details])):homeScenes}
    desktopWideOnly={wide}
    title="Ochlazení, které má tvar."
    badge="Skutečná realizace"
    description="Nerezová mlžítka a mlžné sochy z dílny HolmTec. Pro města, parky, školy i zahrady."
    homeMode
  />;
}
