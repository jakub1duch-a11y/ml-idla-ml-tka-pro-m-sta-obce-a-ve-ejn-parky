import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=(p)=>fs.readFileSync(p,'utf8');
test('presentation scenes have no overlay controls and retain motion preference',()=>{
 for(const path of ['common/FilmClip.jsx','ui/HeroBackgroundVideo.jsx','reference/ReferenceGalleryHero.jsx','home/r35/HomeFilmHero.jsx','home/r35/HomeCutReel.jsx','produkt/cinematic/ProductCinematicStory.jsx','mistlab/MistHero.jsx','mistlab/MistDesignFilm.jsx','mistlab/MistClip.jsx','kolekce/KolekceHero.jsx','motion/ProductMotionShowcase.jsx','motion/DetailPhotoStory.jsx','motion/ProductPhotoSequence.jsx','kategorie/SpaceScrollStory.jsx','produkt/SpiralEditorialSections.jsx','produkt/cinematic/ProductFilmLibrary.jsx']){
  const code=read('src/components/'+path);assert.doesNotMatch(code,/Pozastavit (?:video|záběry|animaci|sestřih)|film-clip-toggle|pcine-pause|product-live-toggle|<figcaption>/,path);
 }
 assert.match(read('src/components/motion/usePresentationStill.js'),/prefers-reduced-motion/);
 assert.match(read('src/components/layout/Footer.jsx'),/PresentationPreference/);
 assert.match(read('src/components/produkt/cinematic/ProductCinematicStory.jsx'),/Poptat cenu mlžítka/);
 assert.match(read('src/components/mistlab/MistHero.jsx'),/MistLaunchButton/);
});
