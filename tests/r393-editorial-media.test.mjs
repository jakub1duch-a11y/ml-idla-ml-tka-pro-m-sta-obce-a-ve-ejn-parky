import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { EDITORIAL_MEDIA as E } from '../src/lib/editorialMedia.js';
const read=p=>fs.readFileSync(p,'utf8');
test('Prepared scenes use distinct relevant assets and winter source is shared',()=>{
 for (const key of ['hotel','frost','teepeeDusk','garden','architecture','gate','square']) assert(fs.existsSync('public'+E[key]),key);
 assert.notEqual(E.hotel,E.park);
 assert.match(read('src/components/guides/guideChapters.js'),/poster: E.frost/);
 assert.match(read('src/styles/guide-story.css'),/gs-chapter.gs-winter/);
 assert.match(read('src/pages/Blog.jsx'),/bendy-jinovatka-r393/);
 assert.match(read('src/pages/ZazimovaniMlzitekClanek.jsx'),/bendy-jinovatka-r393/);
});
test('LINEA choices retain distinct valid product destinations and original movie',()=>{
 const source=read('src/components/produkt/ColumnEditorial.jsx');
 const meta=JSON.parse(read('src/lib/product-page-meta.json'));
 for(const path of ['/produkt/linea-mlzitko','/produkt/Linea-ce','/produkt/linea-avenue']){
  assert(source.includes(path));assert(meta.some(p=>p.canonicalPath===path));
 }
 assert(fs.existsSync('public/media/reference-videos/r02/bendy-linea-zahrada.mp4'));
 const blog=read('src/components/blog/MagazineEditorialOpening.jsx');
 assert.match(blog,/Lidé za designem · HolmTec/);
 assert.doesNotMatch(blog,/Radek Meduna · TÝPÍ/);
 assert.match(blog,/samostojný prvek/);
 assert.match(blog,/kotvení/);
});
