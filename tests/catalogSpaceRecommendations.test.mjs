import test from 'node:test';
import assert from 'node:assert/strict';
import {rankProductsForSpace,isTopSpacePick} from '../src/lib/catalogSpaceRecommendations.js';
const items=['teepee','mlzitko-bendy','mlzitko-kruh','mlzna-brana-steblo','mlzna-brana-gate','mlzny-mrak-2424','mlzici-tryska','mlzitko-kapr'].map(slug=>({slug}));
test('city ranks real gates then circle and cloud',()=> assert.deepEqual(rankProductsForSpace(items,'city').slice(0,4).map(p=>p.slug),['mlzna-brana-gate','mlzna-brana-steblo','mlzitko-kruh','mlzny-mrak-2424']));
test('event and sport put TEEPEE first, keep alternatives, exclude nozzle',()=>{for(const space of ['event','sport']) {const ranked=rankProductsForSpace(items,space);assert.equal(ranked[0].slug,'teepee');assert.ok(ranked.some(p=>p.slug==='mlzitko-kapr'));assert.ok(!ranked.some(p=>p.slug==='mlzici-tryska'));assert.ok(isTopSpacePick(items[0],space));}});
test('all preserves original list',()=>assert.equal(rankProductsForSpace(items,'all'),items));
