import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { PRODUCT_DESIGN_HERO, getProductDesignHero, isProductDesignPhoto } from '../src/lib/productDesignHero.js';
test('exact product keys, no borrowed fallback, new images stay proposals', ()=>{
 assert.equal(Object.keys(PRODUCT_DESIGN_HERO).length,6);
 assert.equal(getProductDesignHero('bendy-radius-s'),'');
 assert.equal(getProductDesignHero('teepee'),'');
 assert.equal(getProductDesignHero('mlzitko-mrkev'),'');
 assert.equal(getProductDesignHero('mlzitko-kapr'),'');
 for(const url of Object.values(PRODUCT_DESIGN_HERO)) assert.ok(isProductDesignPhoto(url));
 assert.match(readFileSync('src/components/produkt/simple/ProductSceneHero.jsx','utf8'), /isDesign.*Návrhová vizualizace/);
});
test('existing product films AURA and OSTREV present, no media inferred from slug', ()=>{
 assert.ok(existsSync('public/media/optimized/feff82d99_Aura-mlzitko-video-01.webm'));
 assert.ok(existsSync('public/media/optimized/30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webm'));
 const stories=readFileSync('src/components/produkt/cinematic/cinematicStories.js','utf8');
 assert.match(stories, /'aura-mlzitko':/);assert.match(stories, /'ostrev-city':/);
});