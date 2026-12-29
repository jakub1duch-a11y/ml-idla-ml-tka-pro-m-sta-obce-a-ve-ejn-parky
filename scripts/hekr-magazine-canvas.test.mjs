import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MAGAZINE_PROPOSALS,wrap,offset} from '../src/components/blog/magazineProposalData.js';
test('periodic wrapping works repeatedly in two directions',()=>{for(const n of [-99999,-20,0,20,99999]){assert.equal(wrap(n,870),wrap(n+870*500,870));assert.ok(offset(n,870)>=-870&&offset(n,870)<0);}});
test('12 exact product-family proposals only, no duplicate image or slug',()=>{assert.equal(MAGAZINE_PROPOSALS.length,12);assert.equal(new Set(MAGAZINE_PROPOSALS.map(x=>x.slug)).size,12);assert.equal(new Set(MAGAZINE_PROPOSALS.map(x=>x.src)).size,12);assert.ok(MAGAZINE_PROPOSALS.every(x=>x.proof));});
test('actual Blog route renders one canvas after social, not legacy unguarded mirror',()=>{const page=fs.readFileSync('src/pages/Blog.jsx','utf8');assert.equal((page.match(/<MagazineProposalCanvas/g)||[]).length,1);assert.ok(page.indexOf('<MagazineProposalCanvas')>page.indexOf('<BlogSocialSection'));assert.doesNotMatch(page,/BlogVisualInspiration|MediaFile.list/);const comp=fs.readFileSync('src/components/blog/MagazineProposalCanvas.jsx','utf8');assert.match(comp,/length:9/);assert.match(comp,/document.activeElement!==el/);assert.match(comp,/prefers-reduced-motion/);assert.match(comp,/e.key==='Escape'/);});
