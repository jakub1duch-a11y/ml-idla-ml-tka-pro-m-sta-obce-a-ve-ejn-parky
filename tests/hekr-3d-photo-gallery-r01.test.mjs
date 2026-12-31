import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getPortfolioEntries,getPortfolioGroups,filterPortfolioEntries,getPortfolioMediaGroup} from '../src/lib/productPortfolio.mjs';
test('MRKEV has separate catalog and real Polna evidence; no unapproved new R02 asset',()=>{
 const rows=getPortfolioEntries({slug:'mlzitko-mrkev'});
 assert.deepEqual(getPortfolioGroups(rows),['all','studio','photo']);
 assert.equal(filterPortfolioEntries(rows,'studio').length,1);
 const photos=filterPortfolioEntries(rows,'photo');assert.equal(photos.length,2); assert.ok(photos.every(x=>x.kind==='reviewed'&&x.caption));
 assert.ok(!rows.some(x=>/R02_STUDIO_KANDIDAT|drive.google|libfile|523484f2d|d80c3f786/i.test(x.url)));
});
test('reviewed image is not automatically a photo or exact 3D source',()=>{
 assert.equal(getPortfolioMediaGroup({kind:'reviewed'}),'other');
 assert.equal(getPortfolioMediaGroup({kind:'design'}),'design');
 const rows=getPortfolioEntries({slug:'teepee'});assert.equal(filterPortfolioEntries(rows,'photo').length,2);
});
test('direct stage arrows are sibling controls of the zoom button; existing swipe and keyboard remain',()=>{
 const s=readFileSync('src/components/produkt/simple/ProductPortfolio.jsx','utf8');
 assert.match(s,/<div className="mlz-portfolio-image-wrap"><button/);
 assert.match(s,/<\/button>\s*\{count>1&&<div className="mlz-portfolio-stage-nav"/);
 assert.match(s,/aria-label="Předchozí pohled".*step\(-1\)/);
 assert.match(s,/aria-label="Další pohled".*step\(1\)/);
 assert.match(s,/ArrowLeft.*ArrowRight/);assert.match(s,/onPointerUp=\{touchEnd\}/);
 assert.doesNotMatch(s,/setInterval|autoPlay/);
});
test('Variant selection never borrows BENDY60 or AURA700 studio when exact view is missing',async()=>{
 const {selectedPortfolioEntries}=await import('../src/lib/productPortfolio.mjs');
 for(const [slug,selected,other] of [['mlzitko-bendy','BENDY_76','BENDY_60'],['aura-mlzitko','AURA 900','AURA 700']]){
 const p={slug,variants:[{name:other},{name:selected}]};
 const rows=getPortfolioEntries(p);const selectedRows=selectedPortfolioEntries(p,selected,rows);
 assert.ok(!selectedRows.some(r=>r.kind==='studio'||r.kind==='render'));
 assert.ok(selectedRows.every(r=>/nikoli doklad zvolené varianty/.test(r.caption)));
 const exact=selectedPortfolioEntries(p,other,rows);
 assert.equal(exact[0].kind,'studio');assert.match(exact[0].label,/vybrané varianty/);
 }
});
