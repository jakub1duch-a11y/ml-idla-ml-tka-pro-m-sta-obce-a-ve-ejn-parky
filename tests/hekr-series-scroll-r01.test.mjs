import test from 'node:test';
import assert from 'node:assert/strict';
import {seriesScrollPosition as pos} from '../src/components/home/r35/seriesScrollMath.js';
import {FILM_PRODUCTS} from '../src/components/home/r35/homeFilmData.js';
import {resolveHomeProductMedia} from '../src/components/home/r35/homeProductMedia.js';
test('all endpoints and reverse deterministically',()=>{
 const centers=[100,300,500,700,900,1100,1300,1500,1700];
 assert.equal(pos(centers,0).active,0);
 assert.equal(pos(centers,1800).active,8);
 for(let i=0;i<centers.length;i++)assert.equal(pos(centers,centers[i]).active,i);
 const samples=[50,150,200,350,500,550,850,1000,1640,1800];
 assert.deepEqual(samples.map(x=>pos(centers,x)),samples.slice().reverse().map(x=>pos(centers,x)).reverse());
 assert.equal(pos(centers,200).mix,.5);
});
test('nine exact existing family destinations and source, not AI carousel overrides',()=>{
 const items=FILM_PRODUCTS.filter(x=>x.name!=='KATALOG');
 assert.equal(items.length,9);assert.equal(new Set(items.map(p=>p.to)).size,9);
 assert.equal(resolveHomeProductMedia(items[0],true,true).kind,'real');
 for(const p of items) { assert(p.to.startsWith('/produkt/'));assert(resolveHomeProductMedia(p,true,true).src);assert(resolveHomeProductMedia(p,false,true).src); }
});
