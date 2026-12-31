import test from 'node:test';
import assert from 'node:assert/strict';
import {seriesScrollPosition as S,seriesWipeGeometry as W,seriesRowFocus as F} from '../src/components/home/r35/seriesScrollMath.js';
const c=Array.from({length:9},(_,i)=>200*i+100);
const checks=[
 ['first',()=>S(c,0).active===0],['last',()=>S(c,1900).active===8],
 ['midpoint',()=>S(c,200).mix===.5&&S(c,200).active===1],
 ['first hold',()=>S(c,120).mix===0],['last hold',()=>S(c,290).mix===1],
 ['181 reverse positions',()=>JSON.stringify(Array.from({length:181},(_,i)=>S(c,i*10)))===JSON.stringify(Array.from({length:181},(_,i)=>S(c,(180-i)*10)).reverse())],
 ['wipe start',()=>W(0).clipPath==='polygon(100% 0, 100% 0, 100% 100%, 100% 100%)'],
 ['wipe end',()=>W(1).clipPath==='polygon(0% 0, 100% 0, 100% 100%, 0% 100%)'],
 ['clamp invalid',()=>W(-3).clipPath===W(0).clipPath&&W(7).clipPath===W(1).clipPath&&W(NaN).clipPath===W(0).clipPath],
 ['bevel midpoint',()=>W(.5).clipPath==='polygon(53% 0, 100% 0, 100% 100%, 47% 100%)'],
 ['seam bounds',()=>Array.from({length:101},(_,i)=>W(i/100).seamClip).every(s=>[...s.matchAll(/([0-9.]+)%/g)].every(m=>Number(m[1])>=0&&Number(m[1])<=100))],
 ['focus midpoint',()=>F(S(c,200),0)===.5&&F(S(c,200),1)===.5&&F(S(c,200),2)===0],
 ['focus ends',()=>F(S(c,0),0)===1&&F(S(c,1900),8)===1],
 ['focus weight',()=>Array.from({length:181},(_,i)=>S(c,i*10)).every(p=>Math.abs(Array.from({length:9},(_,i)=>F(p,i)).reduce((a,b)=>a+b,0)-1)<1e-8)]
];
for(const [name,check] of checks)test(name,()=>assert.ok(check()));
