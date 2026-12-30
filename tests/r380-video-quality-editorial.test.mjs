import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
test('Cold-start hero retains its sharp poster; offscreen product film does not run',()=>{
 const hero=read('src/components/home/r35/HomeFilmHero.jsx');
 assert.match(hero,/h35-hero-poster/);assert.match(hero,/onCanPlay/);
 assert.match(hero,/fetchPriority="high"/);
 const films=read('src/components/home/r35/HomeFilmProducts.jsx');
 // HEKR R01 replaces the hover/timer carousel with reversible native scroll.
 assert.match(films,/seriesScrollPosition/);assert.match(films,/wide&&!still/);assert.match(films,/IntersectionObserver/);assert.doesNotMatch(films,/setTimeout|autoPlay|onMouseEnter/);assert.match(films,/removeEventListener\('scroll'/);
 const cut=read('src/components/home/r35/HomeCutReel.jsx');
 assert.match(cut,/onTimeUpdate/);assert.doesNotMatch(cut,/setTimeout/);
 const seek=read('src/components/motion/useScrollFilm.js');
 assert.match(seek,/if \(node.seeking\) return;/);assert.match(seek,/--scroll-film-fade/);
});
test('Three audited designs preserve their functional next steps without generic imagery',()=>{
 const school=read('src/components/kategorie/SchoolStory.jsx');
 assert.match(school,/school-hero-editorial/);assert.match(school,/#skolni-pribeh/);assert.match(school,/REFERENCE_MEDIA/);
 const smart=read('src/components/smart-ovladani/AutomationStory.jsx');
 assert.match(smart,/auto-editorial-hero/);assert.match(smart,/BENDY60-NEMOJOV/);assert.match(smart,/auto-princip/);assert.match(smart,/auto-scenare/);
 const aura=read('src/components/produkt/avenue/ProductSpaceConfigurator.jsx');
 assert.match(aura,/APPROVED_INSPIRATION/);assert.match(aura,/rezidencni_zahrada/);assert.match(aura,/Poptat tuto sestavu/);
});
