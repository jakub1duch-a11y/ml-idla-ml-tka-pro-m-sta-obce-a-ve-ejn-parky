import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { FILM_PRODUCTS, DESKTOP_REAL_CUTS } from '../src/components/home/r35/homeFilmData.js';
import { resolveHomeProductMedia, isNativeWideFilm } from '../src/components/home/r35/homeProductMedia.js';
const find = (name) => FILM_PRODUCTS.find(p=>p.name===name);
test('9 produktových řad + katalog mají unikátní proklik', () => {
 assert.deepEqual(FILM_PRODUCTS.map(p=>p.name),['BENDY','STÉBLO','TEEPEE','MRAK','LINEA','KRUH','GATE','AURA','LÍZÁTKO','KATALOG']);
 assert.equal(new Set(FILM_PRODUCTS.map(p=>p.to)).size,10);
 assert.ok(FILM_PRODUCTS.every(p=>p.poster&&p.origin&&p.posterSize));
});
test('MRAK odkazuje na správný kanonický model a bezpečný zahradní zdroj',()=>{
 const p=find('MRAK');
 assert.equal(p.to,'/produkt/mlzny-mrak-1414');
 assert.match(p.poster,/mrak-related-1/);
 assert.doesNotMatch(JSON.stringify(p),/siskova|Šiškova|Zoo/i);
});
test('STÉBLO a KRUH používají katalogově přiřazený snímek, ne generický kontext',()=>{
 assert.match(find('STÉBLO').poster,/486dbd1bb_mlzitko-steblo-katalog2/);
 assert.match(find('KRUH').poster,/a9da04783/);
 assert.match(find('KRUH').origin,/Katalogový/);
});
test('LINEA zachovává vlastní detail R053, společný film jasně označí',()=>{
 const p=find('LINEA');
 assert.match(p.desktopPoster,/LINEA_REAL_DETAIL_1920x1080/);
 assert.equal(p.video,DESKTOP_REAL_CUTS[2].video);
 assert.equal(p.videoPoster,DESKTOP_REAL_CUTS[2].poster);
 assert.match(p.videoOrigin,/BENDY a LINEA/);
});
test('LÍZÁTKO nový schválený typ návrhu R042 pouze jako návrh',()=>{
 const p=find('LÍZÁTKO');
 assert.match(p.desktopPoster,/LIZATKO.*R042_NAVRH/);
 assert.match(p.desktopOrigin,/^Ilustrační vizualizace/);assert.equal(p.desktopKind,'proposal');
 assert.match(p.origin,/Katalogový/);
});
test('Registr médií: pouze 3 doložené filmy mají široký zdroj, mobil a neaktivní bez videa',()=>{
 assert.deepEqual(FILM_PRODUCTS.filter(p=>p.video).map(p=>p.name),['BENDY','TEEPEE','LINEA']);
 for(const p of FILM_PRODUCTS){
  const mobile=resolveHomeProductMedia(p,false,true);
  const inactive=resolveHomeProductMedia(p,true,false);
  const active=resolveHomeProductMedia(p,true,true);
  assert.equal(mobile.src,p.poster);
  assert.equal(inactive.src,p.poster);
  assert.equal(mobile.video,null);assert.equal(inactive.video,null);
  assert.equal(active.src,p.desktopPoster||p.poster);
  assert.equal(active.fit,'contain');
  if(p.video) assert.ok(active.video&&isNativeWideFilm(...p.videoSize));
 }
});
test('Native FHD kontrola odmítá portrét, nízké rozlišení i vadné hodnoty',()=>{
 assert.equal(isNativeWideFilm(1920,1080),true);
 assert.equal(isNativeWideFilm(2560,1440),true);
 for(const size of [[1080,1920],[848,478],[1919,1080],[0,0],[1920,1200]]) assert.equal(isNativeWideFilm(...size),false);
});
test('Komponenta zachovává viditelný původ, ovládání a záměrný fallback',()=>{
 const s=fs.readFileSync('src/components/home/r35/HomeFilmProducts.jsx','utf8');
 const panel=fs.readFileSync('src/components/home/r35/HomeSeriesVisual.jsx','utf8');
 assert.match(s,/usePresentationStill/); assert.match(s,/seriesScrollPosition/);
 assert.match(s,/if\(!cinematic\|\|!near\)return/);
 assert.match(s,/addEventListener\('scroll',schedule,\{passive:true\}\)/);
 assert.match(s,/removeEventListener\('scroll',schedule\)/); assert.match(s,/cancelAnimationFrame/);
 assert.match(s,/candidate\.kind==='proposal'\?resolveHomeProductMedia\(p,false,true\):candidate/);
 assert.match(panel,/onLoad=/); assert.match(panel,/onError=/); assert.match(panel,/media\.fallback\?\.src/);
 assert.match(panel,/lastReady/); assert.match(panel,/h35-series-caption/); assert.match(panel,/Náhled není dostupný/);
});
