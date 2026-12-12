import test from 'node:test';
import assert from 'node:assert/strict';
import {sheetRow,deliver,validAddress} from '../base44/shared/webIntake.mjs';
const submission={id:'123abc',email:'user@example.org',jmeno:'Test',zprava:'=123',attachment_names:['test.pdf']};
test('BT is reserved for Merlin and the sheet key is stable',()=>{
 const row=sheetRow(submission,'Poptavka','product','sent','sent');
 assert.equal(row.length,22); assert.equal(row[1],'');assert.equal(row[19],'Poptavka:123abc');
 assert.equal(row[11],'1'); assert.equal(row[16],'=123');
});
test('rejects multiple recipients and header injection',()=>{
 for(const bad of ['a@example.org,b@x.cz','a@example.org\r\nBcc:spam@example.org','x@a.cz;'])assert.equal(validAddress(bad),false);
});
test('one failure does not stop other channels',async()=>{
 const log=[];const result=await deliver(async()=>{throw Error()},async()=>log.push('customer'),async(a,b)=>log.push(a,b));
 assert.deepEqual(log,['customer','Ověřit','Odesláno']);assert.equal(result.sheet,true);assert.equal(result.internal,false);
});
test('unavailable sheet does not re-send either message',async()=>{
 let count=0;const r=await deliver(async()=>count++,async()=>count++,async()=>{throw Error()});
 assert.equal(count,2);assert.equal(r.sheet,false);
});
