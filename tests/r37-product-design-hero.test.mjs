import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { PRODUCT_DESIGN_HERO, getProductDesignHero, isProductDesignPhoto } from '../src/lib/productDesignHero.js';
test('exact product keys, no borrowed fallback, new images stay proposals', ()=>{
 assert.deepEqual(Object.keys(PRODUCT_DESIGN_HERO).sort(),['mlzna-brana-steblo','mlzitko-volavka','mlzitko-kvet-4','mlzitko-lizatko','y-armist-tr60','y-armist-j70','mlzna-spirála'].sort());
 assert.equal(new Set(Object.values(PRODUCT_DESIGN_HERO)).size,7);
 assert.equal(getProductDesignHero('mlzna-spirala'),'');assert.match(getProductDesignHero('mlzna-spirála'),/e02e0d4fc_generated_image\.png$/);
 for(const slug of ['__proto__','constructor','toString','does-not-exist'])assert.equal(getProductDesignHero(slug),'');
 assert.equal(getProductDesignHero('bendy-radius-s'),'');
 assert.equal(getProductDesignHero('teepee'),'');
 assert.equal(getProductDesignHero('mlzitko-mrkev'),'');
 assert.equal(getProductDesignHero('mlzitko-kapr'),'');
 for(const [slug,url] of Object.entries(PRODUCT_DESIGN_HERO)){assert.equal(getProductDesignHero(slug),url);assert.ok(isProductDesignPhoto(url));}
 const sales=readFileSync('src/components/produkt/simple/ProductSalesStory.jsx','utf8');assert.match(sales,/design=getProductDesignHero\(product.slug\)/);assert.match(sales,/if\(design&&isProductMediaAllowed\(product,design\)\)return \{url:design,label:'Návrhová vizualizace · provedení dle projektu'/);
 assert.match(readFileSync('src/components/produkt/simple/ProductSceneHero.jsx','utf8'), /isDesign.*Návrhová vizualizace/);
});
test('existing product films AURA and OSTREV present, no media inferred from slug', ()=>{
 assert.ok(existsSync('public/media/optimized/feff82d99_Aura-mlzitko-video-01.webm'));
 assert.ok(existsSync('public/media/optimized/30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webm'));
 const stories=readFileSync('src/components/produkt/cinematic/cinematicStories.js','utf8');
 assert.match(stories, /'aura-mlzitko':/);assert.match(stories, /'ostrev-city':/);
});