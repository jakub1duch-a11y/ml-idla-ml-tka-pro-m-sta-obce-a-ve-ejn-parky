// Characterization only: documents behavior already introduced by 25f99d88.
// This does not approve automatic internal e-mail. The owner preference to disable
// unnecessary internal mail needs its own explicitly approved backend change.
// All Gmail and Sheets calls in these tests are mocked; no messages or data are sent.
import test from 'node:test';
import assert from 'node:assert/strict';
import {sheetRow,validAddress,registerWeb,syncWeb,reserveWeb} from '../base44/shared/webIntake.mjs';
const submission={id:'123abc',email:'user@example.org',jmeno:'Test',zprava:'=123',attachment_names:['test.pdf']};
test('BT is reserved for Merlin and the sheet key is stable',()=>{
 const row=sheetRow(submission,'Poptavka','product','sent','sent');
 assert.equal(row.length,22); assert.equal(row[1],'');assert.equal(row[19],'Poptavka:123abc');
 assert.equal(row[11],'1'); assert.equal(row[16],'=123');
});
test('rejects multiple recipients and header injection',()=>{
 for(const bad of ['a@example.org,b@x.cz','a@example.org\r\nBcc:spam@example.org','x@a.cz;'])assert.equal(validAddress(bad),false);
});
function workspace(t,{offline=false,wrong=false,failNotice=false}={}){
 const notices=[],rows=[],keys=new Set(),record={...submission};
 const client={asServiceRole:{connectors:{getConnection:async()=>({accessToken:'mock'})},
   entities:{Poptavka:{update:async(id,patch)=>{assert.equal(id,submission.id);Object.assign(record,patch)}}}}};
 const email=wrong?'other@example.org':'meduna@holmtec.cz';
 t.mock.method(globalThis,'fetch',async(url,args)=>{
   if(url.includes('userinfo')||url.endsWith('profile'))return Response.json({email,emailAddress:email});
   if(url.includes('/values/'))return Response.json({values:rows.map(row=>[row[19]])});
   const data=JSON.parse(args.body);
   if(url.includes('/gmail/')){
     assert.ok(url.endsWith('/messages/send'),'existing contract sends only the internal notice');
     if(failNotice)return new Response('unavailable',{status:503});
     notices.push(Buffer.from(data.raw,'base64url').toString());
     return Response.json({id:'internal'+notices.length});
   }
   if(offline)return new Response('unavailable',{status:503});
   const first=data.requests[0];
   if(first.deleteNamedRange){keys.delete(first.deleteNamedRange.namedRangeId);return Response.json({})}
   const name=first.addNamedRange.namedRange.name;
   if(keys.has(name))return new Response('already exists',{status:400});
   keys.add(name);
   if(data.requests[1])rows.push(data.requests[1].appendCells.rows[0].values.map(x=>x.userEnteredValue.stringValue));
   return Response.json({replies:[{addNamedRange:{namedRange:{namedRangeId:name}}}]});
 });
 return {client,notices,rows,record,restore:()=>{offline=false}};
}
test('retry reservation is exclusive and can be released after a failed write',async t=>{
 const {client}=workspace(t);
 const reservation=await reserveWeb(client,'abc');
 assert.equal(await reserveWeb(client,'abc'),null);
 await reservation.release();
 assert.ok(await reserveWeb(client,'abc'));
});
test('internal notice only, literal text and exactly one row even after repeated reconciliation',async t=>{
 const {client,notices,rows,record}=workspace(t);
 assert.equal(await syncWeb(client,submission,'Poptavka','product',true),true);
 await registerWeb(client,record,'Poptavka');
 assert.equal(notices.length,1);
 assert.ok(notices.every(x=>x.includes('To: meduna@holmtec.cz')));
 assert.ok(notices.every(x=>!x.includes('To: user@example.org')));
 assert.equal(rows.length,1);assert.equal(rows[0][16],'=123');
 assert.deepEqual(rows[0].slice(12,14),['Odesláno interně','Bez automatické odpovědi']);
 assert.equal(record.web_sync_state,'synced');
});
test('Sheets downtime can be repaired without replaying Gmail',async t=>{
 const {client,notices,record,rows,restore}=workspace(t,{offline:true});
 assert.equal(await syncWeb(client,submission,'Poptavka','home',true),false);
 assert.equal(record.web_sync_state,'review');restore();
 await registerWeb(client,record,'Poptavka');
 assert.equal(rows.length,1);assert.equal(notices.length,1);assert.equal(record.web_sync_state,'synced');
});
test('Gmail outage does not block the Merlin row',async t=>{
 const {client,rows}=workspace(t,{failNotice:true});
 assert.equal(await syncWeb(client,submission,'Poptavka','project',true),true);
 assert.deepEqual(rows[0].slice(12,14),['Ověřit','Bez automatické odpovědi']);
});
test('wrong accounts cannot receive either data or internal notices',async t=>{
 const {client,rows,notices}=workspace(t,{wrong:true});
 assert.equal(await syncWeb(client,submission,'Poptavka','project',true),false);
 assert.equal(rows.length+notices.length,0);
});
