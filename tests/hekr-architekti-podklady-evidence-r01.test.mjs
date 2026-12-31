import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {URL} from 'node:url';
import {ARCHITECT_PRODUCT_FAMILIES,isArchitectFamilyProduct} from '../src/lib/architectProductFamilies.mjs';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('Polná reference remains available without exposing unverified report copies',()=>{
 const premium=read('src/components/premium/PolnaMrkevStory.jsx');
 const support=read('src/components/reviews/PolnaCaseStudy.jsx');
 const detail=read('src/pages/ReferenceDetail.jsx');
 const seo=read('src/lib/seo.js');
 assert.doesNotMatch(premium+support,/drive\.google\.com|<iframe|POLNA_REPORT_VIDEO|DRIVE_PREVIEW|REPORT_ORIGINAL|6ca807ca4/);
 assert.match(premium,/Video zde momentálně nepřehráváme/);
 assert.match(support,/video zde nyní nepřehráváme/);
 assert.match(support,/\/reference\/mesto-polna-mlzitko-mrkev/);
 assert.match(support,/5c7fc888a_realizace-IMG_5035\.webp/);
 assert.ok(existsSync(new URL('../public/media/optimized/5c7fc888a_realizace-IMG_5035.webp',import.meta.url)));
 assert.doesNotMatch(detail,/POLNA_REPORT_VIDEO/);
 assert.doesNotMatch(seo,/6ca807ca4|isPolnaMrkev \? \{ video:/);
});
test('Mistlab explicit view selection coexists with scroll and reduced motion',()=>{
 const stage=read('src/components/mistlab/MistModelStage.jsx');
 const hud=read('src/components/mistlab/MistHud.jsx');
 const css=read('src/styles/mistlab.css');
 assert.match(stage,/viewMode: 'auto'/);
 assert.match(stage,/style.setProperty\('--scroll-mix', value.toFixed\(3\)\)/);
 assert.match(stage,/state.viewMode === 'top' \? 1 : \(state.viewMode === 'side' \|\| reduced \? 0 : undefined\)/);
 assert.match(stage,/style=\{manualMix === undefined \? undefined : \{ '--mix': manualMix \}\}/);
 assert.match(stage,/active: state.play && !reduced/);
 assert.match(stage,/onReset=\{\(\) => setState\(DEFAULTS\)\}/);
 assert.match(hud,/reduced \? \[\['side','Z boku'\],\['top','Shora'\]\] : \[\['auto','Posunem'\],\['side','Z boku'\],\['top','Shora'\]\]/);
 assert.match(hud,/aria-pressed=\{selectedView === mode\}/);
 assert.match(hud,/set\(\{ viewMode: mode \}\)/);
 assert.match(css,/--mix:var\(--scroll-mix,0\)/);
 assert.match(css,/\.mist-hud-views\{display:flex;flex-wrap:wrap/);
});
test('architect family selection accepts exact public catalogue slugs, not names or archived aliases',()=>{
 const slugs=ARCHITECT_PRODUCT_FAMILIES.flatMap(f=>f.slugs);
 assert.equal(new Set(slugs).size,slugs.length);
 for(const slug of slugs) assert.ok(isArchitectFamilyProduct({slug}));
 assert.ok(isArchitectFamilyProduct({slug:'Linea-ce'}));
 assert.ok(isArchitectFamilyProduct({slug:'linea-CE-gate'}));
 assert.ok(isArchitectFamilyProduct({slug:'ostrev-city',name:'OSTŘEV'}));
 for(const slug of ['archived-bendy-radius-m-duplicate','archived-bendy-field-duplicate','bendy-alej','bendy-back-to-back','GATE70','unknown']) assert.equal(isArchitectFamilyProduct({slug,name:'BENDY'}),false);
 assert.equal(isArchitectFamilyProduct({name:'BENDY'}),false);
});
test('architect catalogue variant text matches verified catalogue identifiers',()=>{
 const byName=Object.fromEntries(ARCHITECT_PRODUCT_FAMILIES.map(f=>[f.title,f.desc]));
 assert.match(byName.AURA,/AURA 700 a AURA 900/);
 assert.doesNotMatch(byName.AURA,/120|220 cm|atria|lobby/);
 assert.match(byName.BENDY,/BENDY_60.*BENDY_76/);
 assert.match(byName.GATE,/GATE 60.*GATE 76.*OBLOUK.*RADIUS/);
 assert.equal(byName.GATE70,undefined);
});
test('architect public page uses the exact family selector and does not guarantee delivery or availability',()=>{
 const route=read('src/pages/kategorie/Architekti.jsx');
 assert.match(route,/!isArchived\(product.slug\).*\n\s*isArchitectFamilyProduct\(product\)/);
 assert.match(route,/Domluvíme rozsah a termín vizualizace/);
 assert.match(route,/Návrhový vizuál nenahrazuje schválenou realizační dokumentaci/);
 assert.doesNotMatch(route,/do 48 hodin|DWG · PDF|zemním vrutem i do revizní šachty/);
 assert.match(route,/to="\/ke-stazeni"/);
 assert.match(route,/to="\/poptavka"/);
});
test('two unverified project documents require the existing request flow; public manuals remain direct',()=>{
 const route=read('src/pages/KeStazeni.jsx');
 assert.match(route,/title: 'Přípravné práce pro instalaci mlžítka'.*url: null/);
 assert.match(route,/title: 'Detaily ocelového mlžítka'.*url: null/);
 const staticDocs=route.slice(route.indexOf('const STATIC_DOCS'),route.indexOf('const CATEGORY_COLORS'));
 assert.doesNotMatch(staticDocs,/https:\/\/drive\.google\.com\/file\//);
 assert.match(route,/zadost-o-podklady\?/);
 assert.match(route,/Žádám o dokument/);
 assert.match(route,/media\.base44\.com\/files\/public\/.*\.pdf/);
 for(const file of ['mlz-prot-01.pdf','mlz-tech-02.pdf','mlz-prod-03.pdf','mlz-mont-04.pdf']){
   assert.ok(route.includes('/manualy/'+file));
   assert.ok(existsSync(new URL('../public/manualy/'+file,import.meta.url)),file);
 }
});
