import test from 'node:test';
import assert from 'node:assert/strict';
import { knownNozzleCount, operatingMinutes, estimateM2Water } from '../src/lib/productOperationCalculator.js';

const teepee = {
  slug: 'teepee',
  water_consumption: '6–10 trysek M2 · 38,4–177 l/h',
  variants: [{ name: 'TEEPEE_50', nozzles: '6' }, { name: 'TEEPEE_60', nozzles: '10' }],
};

test('TEEPEE variants use the exact catalog nozzle counts', () => {
  assert.equal(knownNozzleCount(teepee, 0), 6);
  assert.equal(knownNozzleCount(teepee, 1), 10);
  assert.equal(knownNozzleCount({ slug: 'missing' }), null);
  assert.equal(knownNozzleCount({ water_consumption: '6–10 trysek M2' }), null);
});
test('8 hours of continuous misting uses all 480 minutes', () => {
  assert.equal(operatingMinutes({ mode: 'continuous', hours: 8 }), 480);
  assert.deepEqual(estimateM2Water({ nozzles: 6, hours: 8 }).litres, [307.2, 849.6]);
});
test('5 minutes ON and 2 minutes OFF gives 344 minutes in an 8-hour window', () => {
  assert.equal(operatingMinutes({ mode: 'interval', hours: 8, onMinutes: 5, offMinutes: 2 }), 344);
  const x = estimateM2Water({ nozzles: 10, units: 2, mode: 'interval', hours: 8, onMinutes: 5, offMinutes: 2 });
  assert.equal(x.totalNozzles, 20);
  assert.equal(x.activeMinutes, 344);
  assert.deepEqual(x.litres, [733.87, 2029.6]);
});
test('session count never exceeds the selected event duration', () => {
  assert.equal(operatingMinutes({ mode: 'sessions', hours: 8, onMinutes: 4, sessions: 12 }), 48);
  assert.equal(operatingMinutes({ mode: 'sessions', hours: 1, onMinutes: 10, sessions: 12 }), 60);
  assert.equal(estimateM2Water({ nozzles: null, hours: 8 }), null);
  assert.equal(estimateM2Water({ nozzles: 0, hours: 8 }), null);
});

import { nozzleCountLabel } from '../src/lib/productOperationCalculator.js';
test('Czech nozzle labels are grammatical for 1, 2–4 and 5+ and do not invent invalid counts', () => {
  assert.equal(nozzleCountLabel(1), '1 tryska');
  assert.equal(nozzleCountLabel(1, true), '1 trysku');
  assert.equal(nozzleCountLabel(3), '3 trysky');
  assert.equal(nozzleCountLabel(4, true), '4 trysky');
  assert.equal(nozzleCountLabel(10), '10 trysek');
  assert.equal(nozzleCountLabel(null), '');
});
