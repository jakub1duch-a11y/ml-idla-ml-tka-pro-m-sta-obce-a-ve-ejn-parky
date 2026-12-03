import { test } from 'node:test';
import assert from 'node:assert/strict';
import { m2OperatingRange, nozzleCountFromProduct, coverageFromProduct } from '../src/lib/m2OperatingModel.js';
test('M2 range calculates eight continuous hours and model tariff',()=>{let m=m2OperatingRange(5,129.11);assert.deepEqual(m.hourly,[32,88.5]);assert.deepEqual(m.litres,[256,708]);assert.ok(Math.abs(m.cost[0]-33.05216)<.00001);});
test('coverage only accepts explicit square metres, not heights or diameters',()=>{assert.deepEqual(coverageFromProduct({coverage_area:'15-25m2'}),{min:15,max:25});assert.equal(coverageFromProduct({coverage_area:'mlhový oblak ∅1–2 m'}),null);assert.equal(nozzleCountFromProduct({water_consumption:'6–10 trysek M2 · 38,4–177 l/h'}),6);});
