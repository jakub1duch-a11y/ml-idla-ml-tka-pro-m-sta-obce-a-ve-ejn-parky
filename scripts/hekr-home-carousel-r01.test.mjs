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
test('active visible motion only, no label overlays, pause and static controls',()=>{
 const layout=fs.readFileSync('src/components/home/r35/HomeFilmProducts.jsx','utf8');
 const media=fs.readFileSync('src/components/home/r35/HomeProductPanelMedia.jsx','utf8');
 assert.match(layout,/allowPhotos = !still && !paused && visible/);
 assert.match(layout,/allowRotate={allowPhotos&&selected}/);
 assert.doesNotMatch(layout,/h35-panel-shade|h35-panel-copy/);
 assert.match(layout,/Pozastavit střídání fotografií/);
 assert.match(media,/if\(!allowRotate\|\|cycle<2\)return/);
 assert.match(media,/img\.onload/);assert.doesNotMatch(media,/Náhled dočasně nedostupný/);
});
