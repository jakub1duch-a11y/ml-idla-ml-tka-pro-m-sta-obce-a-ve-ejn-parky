import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(p,'utf8');
test('studio previews and cinematic hero use separate exact slug maps',()=>{
 const src=read('src/lib/productPageMedia.js');
 assert.match(src,/STUDIO_CARD_IMAGES/);assert.match(src,/getProductStudioPreview/);
 assert.match(src,/"mlzitko-bendy":.*BENDY60.png/);
 assert.match(src,/"mlzitko-mrkev":.*Brouennerezovmrkevvateliru/);
 assert.match(src,/mlzitko-mrkev.*d80c3f786/);
 assert.match(src,/KAPR_DESIGN_CARD/);
 for(const p of ['src/components/kolekce/CatalogCard.jsx','src/components/produkt/kruh/KruhModelStrip.jsx']) assert.match(read(p),/getProductStudioPreview/);
 assert.match(read('src/styles/brand-ds.css'),/ds-card-product .media \{[^}]*aspect-ratio: 1 \/ 1/);
});
