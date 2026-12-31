import test from 'node:test';
import assert from 'node:assert/strict';
import { getVariantMedia, getVariantRecords, getArmistProfiles } from '../src/lib/productVariantMedia.mjs';
const studio={url:'/media/optimized/generic.webp',kind:'product'};
const bendy={slug:'mlzitko-bendy',variants:[{name:'BENDY_60'},{name:'BENDY_76'}]};
test('BENDY labels are tied to the exact catalog variant and correct media',()=>{
  const rows=getVariantRecords(bendy,['BENDY 60 – zahradní','BENDY 76 – městské']);
  assert.deepEqual(rows.map(x=>x.name),['BENDY_60','BENDY_76']);
  const a=getVariantMedia(bendy,rows[0],studio), b=getVariantMedia(bendy,rows[1],studio);
  assert.match(a.url,/BENDY60\.png/);assert.equal(b.url,'');
  assert.equal(b.kind,'pending');assert.notEqual(a.url,b.url);
});
test('BENDY CTA must require exact catalogue identifiers',()=>{
  const names=new Set(getVariantRecords({slug:'mlzitko-bendy',variants:[{name:'BENDY_60'},{name:'BENDY RADIUS 76'}]}).map(row=>row.name));
  assert.equal(names.has('BENDY_60'),true);assert.equal(names.has('BENDY_76'),false);assert.equal(names.has('BENDY RAMENO'),false);
});
test('LINEA multi-variant cannot fall back to generic studio or gallery',()=>{
  const p={slug:'linea-mlzitko',variants:[{name:'LINEA TR 50'},{name:'LINEA JA 70'}]};
  for(const row of getVariantRecords(p)) assert.equal(getVariantMedia(p,row,studio).kind,'pending');
});
test('AURA700 has exact catalog media; AURA900 is pending without a variant link',()=>{
  const p={slug:'aura-mlzitko',variants:[{name:'AURA 700'},{name:'AURA 900'}]};
  const rows=getVariantRecords(p);assert.match(getVariantMedia(p,rows[0]).url,/AURA700/);assert.equal(getVariantMedia(p,rows[1],studio).url,'');
});
test('explicit variant image is used only if unique, safe and linked to this variant',()=>{
  const p={slug:'linea-mlzitko',variants:[{name:'LINEA Test A',image_url:'/media/optimized/linea-test-a.webp'},{name:'LINEA Test B'}]};
  assert.equal(getVariantMedia(p,p.variants[0]).url,p.variants[0].image_url);
  assert.equal(getVariantMedia(p,p.variants[1],studio).url,'');
  p.variants[1].image_url=p.variants[0].image_url;
  assert.equal(getVariantMedia(p,p.variants[0],studio).url,'');
  p.variants[1].image_url='https://outside.example/linea-ja70.jpg';
  assert.equal(getVariantMedia(p,p.variants[1]).url,'');
});
test('foreign variant names may not obtain a product-level fallback',()=>{
  const p={slug:'linea-mlzitko',variants:[{name:'LINEA TR 50'}]};
  assert.equal(getVariantMedia(p,{name:'UNRELATED'},studio).url,'');
});
test('Y-ARMIST sibling navigation points to independent exact routes and images',()=>{
  const rows=getArmistProfiles('y-armist-j70');assert.deepEqual(rows.map(x=>x.slug),['y-armist-tr60','y-armist-j70']);assert.equal(rows[1].current,true);assert.match(rows[1].url,/J70/);assert.match(rows[0].url,/TR60/);assert.equal(rows[1].kind,'catalog');
  assert.equal(getArmistProfiles('linea-mlzitko').length,0);
});
