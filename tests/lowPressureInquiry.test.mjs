import test from 'node:test';
import assert from 'node:assert/strict';
import {validQuantity,quickMetadata,operatingDescription,requestType} from '../src/lib/lowPressureInquiry.mjs';
test('standard without selected product',()=>assert.equal(quickMetadata({type:'general',description:'Park'}).zprava,'Park'));
test('standard blank blocked',()=>assert.throws(()=>quickMetadata({type:'general',description:'  '}),/invalid_description/));
for(const [type,label] of [['tryska','Tryska'],['rozptylovac','Rozptylovač'],['mlzna-brana','Mlžná brána']])test('quick '+type,()=>{const x=quickMetadata({type,count:'3',location:'Park'});assert.equal(x.produkt,label);assert.equal(x.quantity,3);assert.match(x.zprava,/Nízkotlaké/);assert.equal(x.installation_location,'Park')});
test('existing SKU preserved',()=>assert.equal(quickMetadata({type:'general',product:'bendy-alej',count:'5',assembly:'Sestava'}).produkt,'bendy-alej'));
test('invalid count rejected',()=>{for(const n of ['',0,-1,'1.2','2e1',101,'NaN'])assert.equal(validQuantity(n),false);assert.throws(()=>quickMetadata({type:'tryska',count:'1.2'}),/invalid_quantity/)});
test('valid bounds',()=>{assert.equal(validQuantity('1'),true);assert.equal(validQuantity('100'),true)});
test('unknown category falls back',()=>assert.equal(requestType('unknown'),'general'));
test('operating data is preserved, flagged as estimate',()=>assert.match(operatingDescription(new URLSearchParams('rezim=interval&doba_h=8&mlzeni_min=3')),/Orientační vstupy.*\nRežim: interval\nProvozní okno \(h\): 8\nMlžení \(min\): 3/));
test('location bounded',()=>assert.equal(quickMetadata({type:'tryska',count:1,location:'x'.repeat(300)}).installation_location.length,200));

