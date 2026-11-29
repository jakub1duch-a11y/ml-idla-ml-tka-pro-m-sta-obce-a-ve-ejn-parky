import test from 'node:test';
import assert from 'node:assert/strict';
import { HERO_CANDIDATE_LIMIT, HERO_MIN_SECONDS, HERO_VISIBLE_LIMIT, pickHeroVideoCandidates, shouldSkipMicroHeroClip } from '../src/lib/hero-video-sequences.js';

test('the sequence rejects duplicate, social and non-video links', () => {
  const urls = ['https://example.com/real.mp4', 'https://example.com/real.mp4', 'https://example.com/clip.webm?x=1', 'https://facebook.com/watch/?v=123', 'https://example.com/image.jpg'];
  assert.deepEqual(pickHeroVideoCandidates(urls), urls.slice(0, 1).concat(urls[2]));
});

test('keep meaningful short video shots and exclude only micro-clips', () => {
  assert.equal(shouldSkipMicroHeroClip(0.8), true);
  assert.equal(shouldSkipMicroHeroClip(1.39), true);
  assert.equal(shouldSkipMicroHeroClip(HERO_MIN_SECONDS), false);
  assert.equal(shouldSkipMicroHeroClip(2), false);
  assert.equal(shouldSkipMicroHeroClip(3.5), false);
  assert.equal(shouldSkipMicroHeroClip(NaN), false);
  assert.equal(shouldSkipMicroHeroClip(0), false);
});

test('limit candidate prefetch size while allowing replacement for skipped clips', () => {
  const sources = Array.from({ length: 30 }, (_, i) => `https://example.com/scene-${i}.mp4`);
  assert.equal(pickHeroVideoCandidates(sources).length, HERO_CANDIDATE_LIMIT);
  assert.ok(HERO_CANDIDATE_LIMIT > HERO_VISIBLE_LIMIT);
  assert.equal(pickHeroVideoCandidates(sources, 3).length, 3);
});
