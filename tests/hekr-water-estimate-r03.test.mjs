import test from 'node:test';
import assert from 'node:assert/strict';
import {exactNozzles,waterComparison,operatingSummary} from '../src/lib/productWaterEstimate.js';
const p={slug:'aura-mlzitko',variants:[{name:'AURA 700',nozzles:'5'},{name:'AURA 900',nozzles:'6'}]};
test('no guess for multiple or ambiguous variants',()=>{assert.equal(exactNozzles(p),null);assert.equal(exactNozzles(p,'AURA 900'),6);assert.equal(exactNozzles({slug:'mlzitko-kruh',variants:[{name:'A',nozzles:'12'}]},'A'),null);assert.equal(exactNozzles({slug:'linea-avenue',variants:[{name:'X',nozzles:'4'}]},'X'),null);});
test('8h accurate interval and tariff',()=>{const p={slug:'gate',variants:[{name:'A',nozzles:'4'}]};const c=waterComparison(p,'A',1,{});assert.equal(c.interval.activeMinutes,344);assert.deepEqual(c.continuous.litres,[204.8,566.4]);assert.deepEqual(c.continuous.cost,[26.44,73.13]);assert.deepEqual(c.interval.litres,[146.77,405.92]);assert.deepEqual(c.interval.cost,[18.95,52.41]);});
test('summary recalculates quantity and does not invent nozzle data',()=>{assert.match(operatingSummary(p,'AURA 900',2,{}),/6\/kus, 2 ks/);assert.match(operatingSummary({slug:'mlzitko-kruh'},'',2,{}),/k ověření/);assert.equal(waterComparison({slug:'mlzitko-kruh'},'',1,{manualNozzles:3}).manual,true);});
