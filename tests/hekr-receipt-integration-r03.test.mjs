import test from 'node:test';
import assert from 'node:assert/strict';
import {sendCustomerReceiptOnce} from '../base44/shared/webIntake.mjs';
import {collectReceiptFields,validateReceiptPreferences} from '../base44/shared/customerReceiptFields.mjs';
const submission={id:'123abc',web_id:'1aaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',email:'test@example.invalid',jmeno:'PRIVATE SECRET',telefon:'PRIVATE PHONE',zprava:'PRIVATE TEXT',privacy_contact_consent:true,quantity:2,produkt:'aura-mlzitko',selected_variant:'AURA 700',space_type:'garden',control_mode:'SMART SUPLA',operating_request:{hours:8,onMinutes:5,offMinutes:2,tariff:129.11},attachment_names:['private.png']};
function mock(t,{fail=false,wrong=false}={}){
 const sends=[],keys=new Set(),record={...submission};
 const client={asServiceRole:{connectors:{getConnection:async()=>({accessToken:'mock'})},entities:{Poptavka:{update:async(id,patch)=>Object.assign(record,patch)},Product:{filter:async()=>[{slug:'aura-mlzitko',name:'AURA GARDEN',variants:[{name:'AURA 700'}]}]}}}};
 const identity=wrong?'wrong@example.invalid':'meduna@holmtec.cz';
 t.mock.method(globalThis,'fetch',async(url,args)=>{
  if(url.includes('userinfo')||url.endsWith('profile'))return Response.json({email:identity,emailAddress:identity});
  const data=JSON.parse(args.body);
  if(url.includes('/gmail/')){sends.push(Buffer.from(data.raw,'base64url').toString());return fail?new Response('unknown',{status:503}):Response.json({id:'m-1'});}
  const key=data.requests[0].addNamedRange.namedRange.name;
  if(keys.has(key))return new Response('already exists',{status:400});keys.add(key);return Response.json({replies:[]});
 });
 return {client,sends,record,keys};
}
test('only permitted persisted form; anonymous email receives no private details',async t=>{
 const {client,sends,record}=mock(t);
 assert.equal((await sendCustomerReceiptOnce(client,{...submission,web_id:''},'Poptavka','project',true)).state,'');
 assert.equal((await sendCustomerReceiptOnce(client,submission,'Poptavka','project',false)).state,'');
 assert.equal((await sendCustomerReceiptOnce(client,submission,'Poptavka','project',true)).state,'sent');
 assert.equal(record.web_customer_message_id,'m-1');
 assert.equal(sends.length,1);assert.match(sends[0],/To: test@example.invalid/);
 await sendCustomerReceiptOnce(client,submission,'Poptavka','project',true);assert.equal(sends.length,1);
 const {fields,verifiedRecipient}=await collectReceiptFields(client,submission,'project');assert.equal(verifiedRecipient,false);assert.equal(fields.product,'Mlžítko AURA');assert.equal(fields.variant,'AURA 700');assert.equal(fields.spaceType,'garden');assert.equal(fields.verifiedName,undefined);assert.equal(fields.verifiedSummary,undefined);assert.equal(fields.photoCount,1);
});
test('uncertain Gmail result cannot replay, wrong sender blocked',async t=>{
 const {client,sends,record}=mock(t,{fail:true});assert.equal((await sendCustomerReceiptOnce(client,submission,'Poptavka','project',true)).state,'review');
 await sendCustomerReceiptOnce(client,submission,'Poptavka','project',true);assert.equal(sends.length,1);assert.equal(record.web_customer_receipt_state,'review');
});
test('strict validation and verified address only',async t=>{
 const {client}=mock(t,{wrong:true});const result=await sendCustomerReceiptOnce(client,submission,'Poptavka','project',true);assert.equal(result.state,'review');
 const x={...submission,use_google_contact:true,contact_source:'google_account',contact_confirmed_by_user:true,google_contact_email:'different@example.invalid'};
 assert.equal((await collectReceiptFields(client,x,'project')).verifiedRecipient,false);
 assert.equal((await collectReceiptFields(client,{...x,google_contact_email:x.email},'project')).fields.verifiedName,'PRIVATE SECRET');
 assert.deepEqual(validateReceiptPreferences({space_type:'evil',control_mode:'junk',operating_request:{hours:999}}),{});
});
