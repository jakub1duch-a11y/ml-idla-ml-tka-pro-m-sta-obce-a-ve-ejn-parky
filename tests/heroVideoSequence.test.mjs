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

// The BENDY hero is variant-specific and must not leak into other product details.
import { BENDY60_MASTER, BENDY60_MEDIA, isBendy60HeroEnabled, getBendy60VideoMode } from '../src/lib/bendy60Hero.js';

test('BENDY hero requires the verified product master and exact family slug', () => {
  const approved = { slug: 'mlzitko-bendy', visual_master_verified: true, visual_master_reference_url: BENDY60_MASTER };
  assert.equal(isBendy60HeroEnabled(approved), true);
  assert.equal(isBendy60HeroEnabled({ ...approved, slug: 'bendy-radius-s' }), false);
  assert.equal(isBendy60HeroEnabled({ ...approved, visual_master_verified: false }), false);
  assert.equal(isBendy60HeroEnabled({ ...approved, visual_master_reference_url: '/media/different.webp' }), false);
  assert.equal(isBendy60HeroEnabled(null), false);
});

test('BENDY R04 desktop and R02 mobile select one resolution and a poster with no video on reduced motion or slow connections', () => {
  assert.equal(getBendy60VideoMode({ mobile: false }), 'desktop');
  assert.equal(getBendy60VideoMode({ mobile: true }), 'mobile');
  assert.equal(getBendy60VideoMode({ mobile: false, effectiveType: '3g' }), null);
  assert.equal(getBendy60VideoMode({ mobile: true, effectiveType: '3g' }), 'mobile');
  for (const settings of [{ reducedMotion: true }, { saveData: true }, { effectiveType: 'slow-2g' }, { effectiveType: '2g' }]) {
    assert.equal(getBendy60VideoMode({ mobile: true, ...settings }), null);
  }
  assert.notEqual(BENDY60_MEDIA.desktop.video, BENDY60_MEDIA.mobile.video);
  for (const [mode, media] of Object.entries(BENDY60_MEDIA)) {
    assert.ok(media.video.endsWith(`${mode}_web.mp4`));
    assert.ok(media.poster.endsWith(`${mode}.webp`));
  }
});
