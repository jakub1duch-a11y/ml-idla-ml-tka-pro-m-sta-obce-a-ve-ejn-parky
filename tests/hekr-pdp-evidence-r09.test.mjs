import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {getNozzleStory,BENDY_NOZZLE} from '../src/lib/productTechnologyMedia.mjs';
import {PORTFOLIO_PRIMARY,getPortfolioEntries} from '../src/lib/productPortfolio.mjs';
import {getVariantMedia,isMissingExactVariant} from '../src/lib/productVariantMedia.mjs';
import {exactNozzles,operatingVariant,waterComparison} from '../src/lib/productWaterEstimate.js';
const read=p=>readFileSync(p,'utf8');
test('Nozzle chapter uses genuine BENDY family evidence only; no generic replacement or other SKU',()=>{
 assert.deepEqual(getNozzleStory({slug:'mlzitko-bendy'}),BENDY_NOZZLE);assert.match(BENDY_NOZZLE.caption,/nikoli potvrzení/);
 for(const slug of Object.keys(PORTFOLIO_PRIMARY).filter(s=>s!=='mlzitko-bendy'))assert.equal(getNozzleStory({slug}),null,slug);
 assert.equal(getNozzleStory({slug:'mlzitko-bendy-field'}),null);
 assert.ok(getPortfolioEntries({slug:'mlzitko-bendy'}).some(x=>x.url===BENDY_NOZZLE.url));
});
test('MRAK mist photo is not called a nozzle macro; 4 local previews stay independent',()=>{
 for(const id of ['1413','1414','1480','2424'])assert.ok(existsSync('public/media/mrak-family-r03/mlzny-mrak-'+id+'.webp'));
 const s=read('src/components/produkt/simple/MrakFamilyCarousel.jsx');assert.match(s,/Poptat \{product.name\}/);assert.match(s,/\/produkt\/'\+active.slug/);assert.match(s,/Home.*End/);
 assert.equal(getNozzleStory({slug:'mlzny-mrak-1414'}),null);
});
test('TEEPEE verified family real photos take priority, no claim of diameter',()=>{
 const rows=getPortfolioEntries({slug:'teepee'},['/media/random-patka.webp','/media/wrong.png']);
 assert.equal(rows.length,3); assert.ok(rows.slice(1).every(x=>x.kind==='reviewed'));
 assert.match(rows[1].caption,/varianta se tím nepotvrzuje/);
 assert.ok(rows.slice(1).every(x=>/teepee-nmnm/.test(x.url)));
 const page=read('src/components/produkt/simple/ProductPage.jsx');assert.match(page,/<ProductFilmLibrary product=\{product\}/);assert.match(read('src/components/produkt/simple/ProductSalesStory.jsx'),/TEEPEE_WIDE.poster/);
});
test('Missing exact variants never borrow generic or misleading attached URLs',()=>{
 for(const [slug,name] of [['aura-mlzitko','AURA 900'],['teepee','TEEPEE_60'],['mlzitko-bendy','BENDY_76'],['linea-mlzitko','LINEA TR 50'],['linea-mlzitko','LINEA TR 60'],['linea-mlzitko','LINEA TR 76'],['linea-mlzitko','LINEA JA 70'],['mlzitko-volavka','Gigantea']]){
   const variant={name,image_url:'/media/optimized/generic-catalog.webp'};
   assert.equal(isMissingExactVariant(slug,name),true);assert.equal(getVariantMedia({slug,variants:[variant]},variant).kind,'pending');
 }
 const p={slug:'aura-mlzitko',variants:[{name:'AURA 700'},{name:'AURA 900',image_url:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/79ce3655b_AURA700.jpg'}]};
 assert.match(getVariantMedia(p,p.variants[0]).url,/AURA700/);assert.equal(getVariantMedia(p,p.variants[1]).url,'');assert.match(getPortfolioEntries({slug:'aura-mlzitko'})[0].caption,/není AURA 900/);
});
test('Unselected multi-variant or foreign identifier cannot infer a catalogue nozzle count',()=>{
 const p={slug:'aura-mlzitko',variants:[{name:'AURA 700',nozzles:'5'},{name:'AURA 900',nozzles:'6'}]};
 assert.equal(operatingVariant(p,''),'');assert.equal(exactNozzles(p,''),null);assert.equal(waterComparison(p,'',1,{}),null);
 assert.equal(operatingVariant(p,'AURA 900'),'AURA 900');assert.equal(exactNozzles(p,'AURA 900'),6);
 const single={slug:'mlzny-mrak-1414',variants:[{name:'MRAK 10R 1414',nozzles:'5'}]};
 assert.equal(operatingVariant(single,''),'MRAK 10R 1414');assert.equal(exactNozzles(single,'WRONG'),null);
 for(const slug of ['bendy-back-to-back','bendy-alej','linea-avenue','mlzny-mrak-1480'])assert.equal(exactNozzles({slug,variants:[{name:'A',nozzles:'5'}]},'A'),null);
 assert.equal(waterComparison(p,'',1,{manualNozzles:6}).manual,true);
 const component=read('src/components/produkt/simple/ProductWaterEstimate.jsx');assert.match(component,/operatingVariant\(product,variant\)/);assert.doesNotMatch(component,/variant\|\|rows\[0\]/);
});
test('Product pages do not mount unverified 3D sketches or raw legacy gallery',()=>{
 for(const p of ['src/components/produkt/simple/ProductPage.jsx','src/components/produkt/kruh/KruhPage.jsx'])assert.doesNotMatch(read(p),/<ProductViewer|product\.gallery_urls/);
 const route=read('src/pages/ProduktDetail.jsx');assert.match(route,/if \(!active\) return;/);assert.match(route,/return \(\)=>\{active=false;\};/);
});
