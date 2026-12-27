import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {filmTime} from '../src/components/motion/scrollFilmMath.js';
test('Blender shot timing maps start, middle, end and reverses correctly',()=>{
 assert.equal(filmTime(0,12,{start:2,end:8}),2);
 assert(Math.abs(filmTime(.5,12,{start:2,end:8})-4.97)<1e-8);
 assert(Math.abs(filmTime(1,12,{start:2,end:8})-7.94)<1e-8);
 assert(filmTime(.2,12,{start:2,end:8})<filmTime(.8,12,{start:2,end:8}));
 assert(filmTime(1,3,{start:4,end:8})<=3);
 assert(filmTime(1,12,{start:0,end:Infinity})<=6);
 assert.equal(filmTime(0,0,{start:2,end:8}),0);
});
test('Týpí story uses the existing verified three film pairs, not fictional media',()=>{
 const film=fs.readFileSync('src/components/produkt/cinematic/TeepeeScrollFilm.jsx','utf8');
 const library=fs.readFileSync('src/components/produkt/cinematic/ProductFilmLibrary.jsx','utf8');
 assert.match(film,/getProductFilms\('teepee'\)/);
 assert.match(library,/teepee-nmnm-front\.mp4/);
 assert.match(library,/teepee-nmnm-side\.mp4/);
 assert.match(library,/TeePee_Nov_Msto_na_Morav\.mp4/);
 const page=fs.readFileSync('src/components/produkt/cinematic/ProductCinematicStory.jsx','utf8');
 assert.match(page,/product\.slug === 'teepee'/);
 assert.match(page,/TeepeeScrollFilm.*onInquiry/);
});
