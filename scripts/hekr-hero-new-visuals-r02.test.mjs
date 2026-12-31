import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PROPOSAL_CHAPTERS,getHeroChapter,proposalMedia,scrubTarget} from '../src/components/home/r35/homeHeroChapters.js';
test('first opening real preserved; proposals enter in order and scrub bounded',()=>{assert.equal(getHeroChapter(0).index,0);assert.equal(getHeroChapter(.3).index,1);assert.equal(getHeroChapter(.72).index,2);assert.equal(getHeroChapter(1).relative,1);assert.ok(scrubTarget(1,2.75)<2.75);});
test('native OstreV portrait/wide; GATE contains wide on mobile without fake portrait',()=>{const [o,g]=PROPOSAL_CHAPTERS;assert.equal(proposalMedia(o,false).width,1080);assert.equal(proposalMedia(o,false).height,1920);assert.equal(proposalMedia(o,true).width,1920);assert.equal(proposalMedia(g,false),g.wide);assert.equal(g.contain,true);assert.ok(PROPOSAL_CHAPTERS.every(x=>x.label.includes('návrhová vizualizace')));});
test('active home preserves real opening film and single CTA, static motion fallback',()=>{const p=fs.readFileSync('src/pages/Home2026.jsx','utf8'),s=fs.readFileSync('src/components/home/r35/HomeFilmHero.jsx','utf8');assert.match(p,/<HomeFilmHero/);assert.match(s,/HOME_FILM.wide/);assert.match(s,/usePresentationStill/);assert.match(s,/HomeHeroProposalScene/);assert.equal((s.match(/to="\/poptavka"/g)||[]).length,1);assert.doesNotMatch(s,/preventDefault/);});
