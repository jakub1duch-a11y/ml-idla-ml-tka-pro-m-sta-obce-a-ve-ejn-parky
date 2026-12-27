import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('News home and magazine share one editorial module, VIVA is forthcoming only',()=>{
  const read=p=>fs.readFileSync(p,'utf8');
  assert.match(read('src/pages/Home2026.jsx'),/<ExploreNews compact/);
  assert.match(read('src/pages/Blog.jsx'),/<ExploreNews\s*\//);
  const c=read('src/components/blog/ExploreNews.jsx');
  assert.match(c,/Připravujeme · léto 2027/);assert.match(c,/Vývoj nyní pokračuje/);assert.match(c,/SMART SUPLA/);assert.match(c,/GARDENA/);
  assert.doesNotMatch(c,/\/produkt\/.*viva/i);
  assert(fs.existsSync('public/media/editorial/viva-zahrada-r06.webp'));assert(fs.existsSync('public/media/editorial/viva-detail-r06.webp'));
  assert(!fs.existsSync('public/media/editorial/akatovy-kmen-studie-bt836.webp'));
});
