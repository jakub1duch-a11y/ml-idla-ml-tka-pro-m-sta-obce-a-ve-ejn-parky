import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {filmChapter,filmTime} from '../src/components/motion/scrollFilmMath.js';
test('scroll scrub supports endpoints, chapters and reverse without autoplay',()=>{
 assert.deepEqual(filmChapter(0,3),{index:0,progress:0});
 assert.deepEqual(filmChapter(1,3),{index:2,progress:1});
 assert.equal(filmChapter(.5,3).index,1);
 assert.equal(filmChapter(.1,3).index,0);
 assert(filmTime(.9,10)>filmTime(.1,10));
 assert.equal(filmTime(.5,Infinity),0);
});
test('BENDY uses existing actual reference sources and routes only exact product',()=>{
 for (const clip of ['jicin-namesti','nemojov-detail','nemojov-slunce']) {
  assert(fs.existsSync('public/media/reference-videos/r02/'+clip+'.mp4'));
  assert(fs.existsSync('public/media/reference-stills/r02/'+clip+'.webp'));
 }
 const page=fs.readFileSync('src/components/produkt/cinematic/ProductCinematicStory.jsx','utf8');
 assert.match(page,/product\.slug === 'mlzitko-bendy'/);
 assert.match(page,/BendyScrollFilm.*onInquiry/);
 const stage=fs.readFileSync('src/components/motion/ScrollFilmStage.jsx','utf8');
 assert.doesNotMatch(stage,/autoPlay|\.play\(/);
 assert.match(stage,/onSeeked/);
 assert.match(stage,/scroll-film-fallback/);
});

