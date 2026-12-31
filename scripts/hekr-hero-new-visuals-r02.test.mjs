import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PROPOSAL_CHAPTERS,HOME_HERO_SEQUENCE,HOME_HERO_STOPS,getHeroChapter,chapterProgress,chapterJumpProgress,proposalMedia} from '../src/components/home/r35/homeHeroChapters.js';
import {HOME_FILM} from '../src/components/home/r35/homeFilmData.js';
import {FRAME_CACHE_LIMIT,FRAME_PENDING_LIMIT,frameIndex,frameWindow,validSequence,sequenceFrameUrl} from '../src/components/home/r35/homeHeroFrameCache.js';
test('proposal opening, actual footage, GATE, no duplicate; product detail contract stays unchanged',()=>{
 assert.deepEqual(HOME_HERO_SEQUENCE.map(c=>c.id),['ostrev','real','gate']);
 assert.match(HOME_HERO_SEQUENCE[0].label,/návrhová vizualizace/);
 assert.equal(HOME_HERO_SEQUENCE[1].wide.video,HOME_FILM.wide.video);
 assert.equal(HOME_HERO_SEQUENCE[1].tall.video,HOME_FILM.tall.video);
 assert.match(HOME_HERO_SEQUENCE[1].label,/skutečný záběr/);
 assert.deepEqual(PROPOSAL_CHAPTERS.map(c=>c.id),['ostrev','gate']);
});
test('native OstreV portrait/wide; GATE contains wide on mobile without fake portrait',()=>{
 const [o,g]=PROPOSAL_CHAPTERS;
 assert.equal(proposalMedia(o,false).width,1080);assert.equal(proposalMedia(o,false).height,1920);
 assert.equal(proposalMedia(o,true).width,1920);assert.equal(proposalMedia(g,false),g.wide);assert.equal(g.contain,true);
 assert.ok(PROPOSAL_CHAPTERS.every(x=>x.label.includes('návrhová vizualizace')));
});
test('chapter math and frame index deterministic, including reverse and jumps',()=>{
 assert.deepEqual(HOME_HERO_STOPS,[0,.36,.68,1]);
 assert.equal(getHeroChapter(.4).index,1);assert.equal(getHeroChapter(.72).index,2);
 for(let i=0;i<3;i++){const p=chapterJumpProgress(i);assert.equal(getHeroChapter(p).index,i);assert.ok(Math.abs(chapterProgress(p,i)-.04)<1e-8);}
 assert.equal(frameIndex(-1,144),0);assert.equal(frameIndex(1,144),143);
 const a=frameIndex(chapterProgress(.14,0),144);frameIndex(.9,144);assert.equal(frameIndex(chapterProgress(.14,0),144),a);
});
test('bounded cache window never exceeds eight entries and contains desired frame at edges',()=>{
 assert.equal(FRAME_CACHE_LIMIT,8);assert.equal(FRAME_PENDING_LIMIT,2);
 for(let i=0;i<144;i++)for(const d of [-1,1]){const w=frameWindow(i,d,144);assert.equal(w.length,8);assert.equal(new Set(w).size,8);assert.equal(w[0],i);assert.ok(w.every(n=>n>=0&&n<144));}
});
test('only strict same-origin frame manifest, no external URL or invalid dimensions',()=>{
 const s={basePath:'/media/hekr-r05-qa/ostrev/',count:144,width:960,height:540,format:'webp',digits:3,status:'qa'};
 assert.equal(validSequence(s),true);assert.equal(sequenceFrameUrl(s,5),'/media/hekr-r05-qa/ostrev/005.webp');
 for(const bad of [{...s,basePath:'https://example.com/'},{...s,basePath:'/media/hekr-r05-qa/../'},{...s,count:400},{...s,width:5000}])assert.equal(validSequence(bad),false);
});
test('one stage, no live video seek, opt-in player, QA manifest explicit, accessibility retained',()=>{
 const p=fs.readFileSync('src/pages/Home2026.jsx','utf8'),s=fs.readFileSync('src/components/home/r35/HomeFilmHero.jsx','utf8'),m=fs.readFileSync('src/components/home/r35/HomeHeroProposalScene.jsx','utf8'),f=fs.readFileSync('src/components/home/r35/HomeHeroFrameCanvas.jsx','utf8');
 assert.match(p,/<HomeFilmHero/);assert.match(s,/usePresentationStill/);assert.match(s,/IntersectionObserver/);
 assert.equal((s.match(/<HomeHeroProposalScene/g)||[]).length,1);assert.equal((m.match(/<video/g)||[]).length,1);
 assert.match(s,/hekr-r05-motion-qa/);assert.match(s,/scene.sequence\?\.status==='approved'/);
 assert.match(s,/aria-current=/);assert.match(s,/href="#h35-produkty"/);assert.match(s,/HOME_HERO_SEQUENCE.slice\(1\)/);
 assert.match(s,/posterReady.includes\(targetKey\)/);assert.match(s,/<HomeHeroPosterDeck/);
 assert.equal((s.match(/to="\/poptavka"/g)||[]).length,1);
 assert.match(m,/videoRequested&&!failed&&!sequence/);assert.match(m,/if\(playing\)v.play\(\)/);
 assert.match(f,/createImageBitmap/);assert.match(f,/bitmap.close\(\)/);assert.match(f,/FRAME_PENDING_LIMIT/);
 assert.doesNotMatch(s+m+f,/\.currentTime\s*=|autoPlay|<video[^>]*\bloop\b|preventDefault/);
});
