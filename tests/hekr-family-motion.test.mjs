import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {approvedFamilyMotion,familyMotionFrame} from '../src/lib/approvedFamilyMotion.js';
test('exact canonical GATE and OSTREV approved family motion is responsive and illustrative',()=>{
 const gate=approvedFamilyMotion('mlzna-brana-gate',true),gmobile=approvedFamilyMotion('mlzna-brana-gate',false);
 const ostrev=approvedFamilyMotion('ostrev-city',true),mobile=approvedFamilyMotion('ostrev-city',false);
 assert.deepEqual([gate.width,gate.height],[1920,1080]);
 assert.deepEqual([ostrev.width,ostrev.height],[1920,1080]);
 assert.deepEqual([mobile.width,mobile.height],[1080,1920]);
 assert.equal(familyMotionFrame(mobile),'portrait');
 assert.equal(familyMotionFrame(gmobile),'wide');
 for(const item of [gate,gmobile,ostrev,mobile]){assert.match(item.title,/ilustrační vizualizace.*konfigurace dle technických údajů/);assert.equal(item.familyOnly,true);}
});
test('unverified or sibling SKU slugs cannot obtain new family motion',()=>{
 for(const s of ['mlzny-mrak-1414','mlzitko-mrak','mlzna-brana-steblo','linea-CE-gate','y-armist-tr60','ostrev-mlzitko','aura-mlzitko','bendy-radius-m'])assert.equal(approvedFamilyMotion(s),null);
});
test('product library and existing usage story reuse canonical mapping, no legacy wrong source or blur frame',()=>{
 const lib=fs.readFileSync('src/components/produkt/cinematic/ProductFilmLibrary.jsx','utf8');
 const parks=fs.readFileSync('src/components/kategorie/SpaceScrollStory.jsx','utf8');
 const usage=fs.readFileSync('src/components/kategorie/UsagePackages.jsx','utf8');
 assert.match(lib,/approvedFamilyMotion\('ostrev-city',true\)/);
 assert.match(lib,/approvedFamilyMotion\('mlzna-brana-gate',true\)/);
 assert.doesNotMatch(lib,/0d9a4e147|e489c1e62|blur-xl/);
 assert.match(parks,/approvedFamilyMotion\('ostrev-city',desktop\)/);
 assert.match(parks,/motionEnabled&&!reduced&&!failed/);
 assert.match(usage,/gardenPair.*?\?/s);
 assert.match(usage,/FilmClip video=\{still\?undefined:GARDEN_WIDE.video\}/);
 assert.match(lib,/video=\{still\?undefined:item.video\}/);
});
