import test from 'node:test';
import assert from 'node:assert/strict';
import {getPortfolioEntries} from '../src/lib/productPortfolio.mjs';
test('Verified BENDY nozzle is only mapped to the matching family and responsive copies',()=>{
 const rows=getPortfolioEntries({slug:'mlzitko-bendy'});
 const detail=rows.find(x=>x.label.includes('skutečný detail'));
 assert.ok(detail);assert.equal(detail.kind,'reviewed');assert.match(detail.caption,/Nemojově/);assert.match(detail.caption,/nikoli potvrzení/);
 assert.match(detail.url,/1440x2560\.webp$/);assert.match(detail.srcSet,/720x1280\.webp 720w/);assert.match(detail.srcSet,/1440x2560\.webp 1440w/);
 for(const slug of ['bendy-radius-s','linea-mlzitko','mlzny-mrak-1414','aura-mlzitko'])assert.ok(!getPortfolioEntries({slug}).some(x=>x.url===detail.url));
});
