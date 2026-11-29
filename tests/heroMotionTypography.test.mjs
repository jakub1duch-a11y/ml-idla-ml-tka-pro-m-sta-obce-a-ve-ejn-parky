import test from 'node:test';
import assert from 'node:assert/strict';
import { HERO_MOTION, splitMotionWords } from '../src/lib/hero-motion-tokens.js';

test('word reveals preserve Czech words and semantic headline', () => {
  const text = 'Mlžítka pro veřejný prostor';
  assert.deepEqual(splitMotionWords(text), ['Mlžítka', 'pro', 'veřejný', 'prostor']);
  assert.equal(splitMotionWords(text).join(' '), text);
});

test('line breaks and repeated whitespace do not generate empty animation spans', () => {
  assert.deepEqual(splitMotionWords('  ZOO Praha\n mlžné   sochy  '), ['ZOO', 'Praha', 'mlžné', 'sochy']);
  assert.deepEqual(splitMotionWords(null), []);
});

test('cinematic motion stays within a readable, short intro', () => {
  assert.ok(HERO_MOTION.wordStaggerSeconds >= 0.04);
  assert.ok(HERO_MOTION.wordStaggerSeconds < 0.2);
  assert.ok(HERO_MOTION.wordDurationSeconds < 1.2);
  assert.ok(HERO_MOTION.scrollRisePx <= 80);
  assert.ok(HERO_MOTION.descriptionDelaySeconds < 1);
});
