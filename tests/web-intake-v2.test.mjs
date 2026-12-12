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
import {syncWeb,reserveWeb} from '../base44/shared/webIntake.mjs';
test('Workspace routes only to verified business account and applicant, replay key rejected',async()=>{
 const original=globalThis.fetch;
 const client={asServiceRole:{connectors:{getConnection:async()=>({accessToken:'mock'})}}};
 const messages=[],sheets=[],keys=new Set();
 globalThis.fetch=async(url,args)=>{
   if(url.includes('userinfo')||url.endsWith('profile'))return Response.json({email:'meduna@holmtec.cz',emailAddress:'meduna@holmtec.cz'});
   const data=JSON.parse(args.body);
   if(data.raw){messages.push(Buffer.from(data.raw,'base64url').toString());return Response.json({id:'msg'})}
   const name=data.requests[0].addNamedRange.namedRange.name;
   if(keys.has(name))return new Response('already exists',{status:400});
   keys.add(name);sheets.push(data);return Response.json({replies:[]});
 };
 try{
   assert.equal(await reserveWeb(client,'unit'),true);
   assert.equal(await reserveWeb(client,'unit'),false);
   const r=await syncWeb(client,submission,'Poptavka','product',true);
   assert.deepEqual(r,{internal:true,customer:true,sheet:true});
   assert.equal(messages.length,2);
   assert.ok(messages.some(x=>x.includes('To: meduna@holmtec.cz')));
   assert.ok(messages.some(x=>x.includes('To: user@example.org')));
   assert.equal(sheets[1].requests[1].appendCells.rows[0].values[16].userEnteredValue.stringValue,'=123');
 }finally{globalThis.fetch=original}
});
