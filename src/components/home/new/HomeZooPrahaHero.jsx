import React from 'react';
import CinematicReferenceHero from '@/components/CinematicReferenceHero';
import { ZOO_REFERENCE_MEDIA } from '@/lib/reference-media-r02';

const scenes = ['zoo-prostor', 'zoo-mrak', 'zoo-detail', 'zoo-mlha']
  .map(slug => ZOO_REFERENCE_MEDIA.find(scene => scene.src.endsWith(`/${slug}.mp4`)))
  .filter(Boolean);
const videos = scenes.map(scene => scene.src);
const project = { name: 'Zoo Praha', image_url: scenes[0]?.poster };

export default function HomeZooPrahaHero() {
  return <CinematicReferenceHero
    project={project}
    videos={videos}
    title="Ochlazení, které má tvar."
    badge="Skutečná realizace · Zoo Praha"
    description="Nerezová mlžítka a mlžné sochy z dílny HolmTec. Takhle osvěžují Zoo Praha. Navrhujeme je také pro města, parky, školy a zahrady."
    homeMode
  />;
}
