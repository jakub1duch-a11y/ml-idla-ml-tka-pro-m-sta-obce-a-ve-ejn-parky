import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PROPOSAL_CHAPTERS,HOME_HERO_SEQUENCE,HOME_HERO_STOPS,getHeroChapter,chapterProgress,chapterJumpProgress,proposalMedia,scrubTarget} from '../src/components/home/r35/homeHeroChapters.js';
import {HOME_FILM} from '../src/components/home/r35/homeFilmData.js';
test('one marked opening, documentary proof, GATE; no duplicate, preserving product family contracts',()=>{
 assert.deepEqual(HOME_HERO_SEQUENCE.map(c=>c.id),['ostrev','real','gate']);
 assert.match(HOME_HERO_SEQUENCE[0].label,/návrhová vizualizace/);
 assert.equal(HOME_HERO_SEQUENCE[1].wide.video,HOME_FILM.wide.video);
 assert.equal(HOME_HERO_SEQUENCE[1].tall.video,HOME_FILM.tall.video);
 assert.match(HOME_HERO_SEQUENCE[1].label,/skutečný záběr/);
 assert.deepEqual(PROPOSAL_CHAPTERS.map(c=>c.id),['ostrev','gate']);
});
test('native OstreV portrait/wide; GATE contains wide on mobile without fake portrait',()=>{
 const [o,g]=PROPOSAL_CHAPTERS;assert.equal(proposalMedia(o,false).width,1080);assert.equal(proposalMedia(o,false).height,1920);
 assert.equal(proposalMedia(o,true).width,1920);assert.equal(proposalMedia(g,false),g.wide);assert.equal(g.contain,true);
 assert.ok(PROPOSAL_CHAPTERS.every(x=>x.label.includes('návrhová vizualizace')));
});
test('chapter math is reversible and bounded; jump targets and scrub deterministic',()=>{
 assert.deepEqual(HOME_HERO_STOPS,[0,.36,.68,1]);
 assert.equal(getHeroChapter(0).index,0);assert.equal(getHeroChapter(.4).index,1);assert.equal(getHeroChapter(.72).index,2);
 assert.equal(getHeroChapter(1).relative,1);
 for(let i=0;i<3;i++){const p=chapterJumpProgress(i);assert.equal(getHeroChapter(p).index,i);assert.ok(Math.abs(chapterProgress(p,i)-.04)<1e-8);}
 const a=getHeroChapter(.52);getHeroChapter(.9);assert.deepEqual(getHeroChapter(.52),a);
 for(const d of [4,6,2.75]){assert.equal(scrubTarget(-1,d),0);assert.ok(scrubTarget(1,d)<d);assert.equal(scrubTarget(.5,d),scrubTarget(.5,d));}
});
test('active home one stage and decoder, accessible chapter jump and skip, no automatic loop or scroll lock',()=>{
 const p=fs.readFileSync('src/pages/Home2026.jsx','utf8'),s=fs.readFileSync('src/components/home/r35/HomeFilmHero.jsx','utf8'),m=fs.readFileSync('src/components/home/r35/HomeHeroProposalScene.jsx','utf8');
 assert.match(p,/<HomeFilmHero/);assert.match(s,/usePresentationStill/);assert.match(s,/IntersectionObserver/);
 assert.equal((s.match(/<HomeHeroProposalScene/g)||[]).length,1);assert.equal((m.match(/<video/g)||[]).length,1);
 assert.match(s,/aria-current=/);assert.match(s,/href="#h35-produkty"/);assert.match(s,/HOME_HERO_SEQUENCE.slice\(1\)/);
 assert.equal((s.match(/to="\/poptavka"/g)||[]).length,1);
 assert.match(m,/v.videoWidth!==media.width/);assert.match(m,/requestAnimationFrame/);assert.match(m,/onSeeked=/);
 assert.doesNotMatch(s+m,/autoPlay|\.play\(\)|<video[^>]*\bloop\b|preventDefault/);
});
