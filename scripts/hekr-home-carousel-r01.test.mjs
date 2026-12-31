import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chooseCarouselMedia} from '../src/components/home/r35/homeCarouselAssets.js';
const source={src:'old',width:608,height:1080,kind:'real',origin:'Skutečný detail'};
test('native GATE family video and separate portrait poster; no unrelated substitution',()=>{
 const mobile=chooseCarouselMedia({name:'GATE'},source,false,true);
 const desk=chooseCarouselMedia({name:'GATE'},source,true,true);
 assert.equal(mobile.width,1080);assert.equal(mobile.height,1920);assert.equal(mobile.video,undefined);
 assert.equal(desk.width,1920);assert.equal(desk.height,1080);assert.match(desk.video,/GATE_TUBE_U_NAVRH/);
 assert.equal(desk.kind,'proposal');
});
test('MRAK and LINEA alternate distinct original approved family images',()=>{
 for(const name of ['MRAK','LINEA']){
  const item=chooseCarouselMedia({name},source,false,true);
  assert.notEqual(item.src,source.src);assert.equal(item.kind,'proposal');
  assert.ok(item.alternates.length>0);assert.ok(item.alternates.every(x=>x.src!==item.src));
 }
});
test('active 9-series uses deterministic scroll, static fallback and visible provenance',()=>{
 const layout=fs.readFileSync('src/components/home/r35/HomeFilmProducts.jsx','utf8');
 const media=fs.readFileSync('src/components/home/r35/HomeSeriesVisual.jsx','utf8');
 assert.match(layout,/cinematic=wide&&!still/); assert.match(layout,/!cinematic&&<InlineSeriesVisual/);
 assert.match(layout,/aria-current=\{active\?'true':undefined\}/);
 assert.doesNotMatch(layout,/setTimeout|autoPlay|onMouseEnter|chooseCarouselMedia/);
 assert.match(media,/clipPath/); assert.match(media,/lastReady/); assert.match(media,/h35-series-caption/);
 assert.doesNotMatch(media,/<video/);
});
