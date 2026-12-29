import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
test('Katalog vkládá průvodce před stávající filtry', () => {
 const source=fs.readFileSync('src/pages/Katalog.jsx','utf8');
 assert.match(source, /<CatalogGuideSection/);
 assert.ok(source.indexOf('<CatalogGuideSection') < source.indexOf('<FeatureIconRow'));
});
test('Všech šest karet využívá stávající GUIDE_SPACES a předvybere prostor', () => {
 const source=fs.readFileSync('src/components/katalog/CatalogGuideSection.jsx','utf8');
 assert.match(source, /GUIDE_SPACES\.map/);
 assert.match(source, /\/pruvodce-vyberem\?prostor=/);
 assert.match(source, /#doporuceni/);
 assert.match(source, /preload="none"/);
 const spaces=fs.readFileSync('src/components/pruvodce/guideSpaces.js','utf8');
 assert.equal([...spaces.matchAll(/value: '/g)].length,6);
});
test('Hero CTA přesměruje na existujícího průvodce a detail výběru je dostupný', () => {
 const hero=fs.readFileSync('src/components/kolekce/KolekceHero.jsx','utf8');
 const guide=fs.readFileSync('src/pages/PruvodceVyberem.jsx','utf8');
 assert.match(hero, /to="\/pruvodce-vyberem"/);
 assert.match(guide, /id="doporuceni"/);
 assert.match(guide, /rankProductsForSpace/);
 assert.match(guide, /\.slice\(0, 3\)/);
});

