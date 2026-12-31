import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {relatedProductSlugs} from '../src/lib/productRelated.mjs';
const read=p=>readFileSync(p,'utf8');
test('T01 navigation reuses current product inquiry and existing anchors on both route components',()=>{
 const nav=read('src/components/produkt/simple/ProductDetailNav.jsx');
 for(const id of ['prehled','mlz-predstaveni','vyroba','vyber-provedeni','produktove-portfolio','parametry','faq','poptat-produkt'])assert.ok(nav.includes(id));
 assert.match(nav,/onClick=\{\(\)=>onInquiry\?\.\(\)\}/);assert.match(nav,/prefers-reduced-motion/);
 for(const p of ['src/components/produkt/simple/ProductPage.jsx','src/components/produkt/kruh/KruhPage.jsx'])assert.match(read(p),/<ProductDetailNav product=\{product\} onInquiry=\{openInquiry\}/);
 assert.match(read('src/components/produkt/simple/ProductNextStep.jsx'),/id="poptat-produkt"/);
});
test('Related products are at most four verified slugs and exclude self, preserving MRAK family priority',()=>{
 for(const id of ['mlzitko-kruh','mlzitko-mrkev','mlzny-mrak-1414','foo','teepee','mlzitko-bendy']){
 const list=relatedProductSlugs(id);assert.ok(list.length<=4);assert.equal(new Set(list).size,list.length);assert.ok(!list.includes(id));}
 assert.deepEqual(relatedProductSlugs('mlzny-mrak-1414').slice(0,3),['mlzny-mrak-1413','mlzny-mrak-1480','mlzny-mrak-2424']);
});
test('Mobile hero preserves full media and no unverified school image/model or live submission',()=>{
 assert.match(read('src/components/produkt/simple/ProductSalesStory.css'),/max-width:850px[^\n]*object-fit:contain/);
 const source=read('src/components/produkt/simple/ProductSalesStory.jsx');
 assert.doesNotMatch(source,/Školka\.webp|MRKEV_STEP_STUDIO_R02/);
});
test('R12 truthful cinematic hero layout and sticky fallback do not mount unverified CAD',()=>{
 const s=read('src/components/produkt/simple/ProductSalesStory.jsx');assert.match(s,/contextHero/);assert.match(s,/mlz-hero-cinematic/);assert.match(s,/mlz-hero-studio/);
 const nav=read('src/components/produkt/simple/ProductDetailNav.jsx');assert.match(nav,/slot.current.getBoundingClientRect/);assert.match(nav,/root.getBoundingClientRect/);assert.match(nav,/header\?\.addEventListener\('transitionend'/);
 assert.match(read('src/components/produkt/simple/ProductDetailNav.css'),/\.mlz-detail-nav\.is-pinned\{position:fixed/);
 const p=read('src/components/produkt/simple/ProductPage.jsx');assert.ok(p.indexOf('<ProductSalesHero')<p.indexOf('<MrakFamilyCarousel'));assert.match(p,/<MrakFamilyCarousel[^>]*embedded/);
});
test('R13 scroll navigation drives the existing Lenis instance, and BENDY documentary story is visible before studio',()=>{
 const nav=read('src/components/produkt/simple/ProductDetailNav.jsx');assert.match(nav,/window\.__lenis\.scrollTo\(y/);
 const p=read('src/components/produkt/simple/ProductPage.jsx');assert.ok(p.indexOf('<BendyScrollFilm')<p.indexOf('<ProductSalesChapters'));assert.equal((p.match(/<BendyScrollFilm/g)||[]).length,1);
});
test('One selected variant controls both operating calculators and quote; disputed nozzles cannot be inferred',()=>{
 const m=read('src/components/produkt/ProductOperatingModes.jsx');assert.match(m,/const known = exactNozzles\(product, chosen\)/);assert.match(m,/onVariantChange\?\.\(name\)/); assert.doesNotMatch(m,/knownNozzleCount/);
 for(const p of ['src/components/produkt/avenue/AvenueConfigurator.jsx','src/components/produkt/avenue/ProductSpaceConfigurator.jsx']){const s=read(p);assert.match(s,/profile.variant===chosen/);assert.match(s,/query.set\('varianta',chosen\)/);assert.match(s,/selectedVariant=\{selectedVariant\} onVariantChange=\{onVariantChange\}/);}
 assert.match(read('src/components/produkt/avenue/ProductSpaceConfigurator.jsx'),/chosen\?\{url:picked\?\.url\|\|''/);
});
test('Portrait MRAK documentary hero is contained, not a cropped wide fake',()=>{
 const s=read('src/components/produkt/simple/ProductSalesStory.jsx');assert.match(s,/mlzny-mrak-1414.*portrait:true/);assert.match(s,/context\?\.portrait\?"mlz-hero-portrait"/);assert.match(read('src/components/produkt/simple/ProductSalesStory.css'),/mlz-hero-portrait[^\n]*object-fit:contain/);
});
test('MRAK1414 photographic story is exact-model only and contains no unverified video/mesh',()=>{
 const s=read('src/components/produkt/simple/ProductMotionScene.jsx');assert.match(s,/product.slug!==\'mlzny-mrak-1414\'/);assert.match(s,/mrak-related-2.webp/);assert.match(s,/mrak-related-3.webp/);assert.doesNotMatch(s,/\.glb|\.mp4|\.webm/);
});
