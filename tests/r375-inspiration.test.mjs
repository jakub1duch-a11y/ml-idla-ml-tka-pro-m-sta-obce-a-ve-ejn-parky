import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {APPROVED_INSPIRATION} from '../src/lib/productInspirationCatalog.mjs';
import {getProductInspirations} from '../src/lib/productInspiration.mjs';
test('approved admin snapshot is exact, unique and public; rejected MRKEV and mislabeled PAV excluded',()=>{
 assert.equal(APPROVED_INSPIRATION.length,236);
 assert.equal(new Set(APPROVED_INSPIRATION.map(x=>x.slug+'|'+x.url)).size,236);
 assert.ok(APPROVED_INSPIRATION.every(x=>x.url.startsWith('https://media.base44.com/')&&x.url.includes('/public/')&&!x.url.includes('523484f2d')&&!x.url.includes('eaae72e48')));
 assert.ok(APPROVED_INSPIRATION.every(x=>!('source_inquiry_id' in x)));
});
test('TEEPEE has 20 stills and one early film; unmatched and revoked rows are excluded',()=>{
 const rows=APPROVED_INSPIRATION.filter(x=>x.slug==='teepee');
 const publicRows=rows.map(x=>({product_slug:x.slug,file_url:x.url}));
 const all=getProductInspirations('teepee',[...publicRows,{product_slug:'teepee',file_url:'https://example.com/unapproved.png'}]);
 assert.equal(all.length,21);assert.equal(all.filter(x=>x.kind==='video').length,1);assert.equal(all[1].kind,'video');assert.ok(all[1].poster);
 assert.equal(getProductInspirations('teepee',publicRows.slice(1)).length,20);assert.equal(getProductInspirations('mlzitko-bendy',publicRows).length,0);
});
test('large presentation gallery is integrated without admin-only reads or overlay UI',()=>{
 const component=fs.readFileSync('src/components/produkt/simple/ProductInspirationGallery.jsx','utf8');
 assert.match(component,/MediaFile.filter/);assert.doesNotMatch(component,/entities.VisualizationAsset|<figcaption>|Pozastavit video/);
 assert.match(fs.readFileSync('src/components/produkt/simple/ProductPage.jsx','utf8'),/<ProductInspirationGallery product={product}/);
 assert.match(fs.readFileSync('src/pages/SmartOvladani.jsx','utf8'),/<SmartInspirationGallery/);
});
