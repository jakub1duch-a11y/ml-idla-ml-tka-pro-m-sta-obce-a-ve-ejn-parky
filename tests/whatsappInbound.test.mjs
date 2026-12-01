import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { parseVerifiedWhatsAppWebhook } from '../base44/shared/whatsappInbound.mjs';
const config = {secret:'synthetic-test-secret', phoneNumberId:'12345', businessAccountId:'54321'};
const message = {id:'wamid.synthetic',from:'420000000000',timestamp:'1730000000',type:'text',text:{body:'Dotaz na více kusů'}};
const envelope = (messages, metadata={phone_number_id:'12345'}, id='54321') => ({object:'whatsapp_business_account',entry:[{id,changes:[{field:'messages',value:{messaging_product:'whatsapp',metadata,messages,statuses:[{id:'status-only',status:'delivered'}]}}]}]});
const sign = body => 'sha256='+createHmac('sha256',config.secret).update(body).digest('hex');
const parse = (payload, override={}) => {
  const body=JSON.stringify(payload);
  return parseVerifiedWhatsAppWebhook(new TextEncoder().encode(body),sign(body),{...config,...override});
};
test('signed received message only; stable key, no BT or pricing',async()=>{
  const rows=await parse(envelope([message,message]));
  assert.equal(rows.length,1);
  assert.equal(rows[0].provider_message_id,message.id);
  assert.equal(rows[0].source,'whatsapp_inbound');
  assert.equal(rows[0].text,message.text.body);
  assert.equal(rows[0].link_status,'unlinked');
  assert.equal('bt' in rows[0],false);
  assert.equal('price' in rows[0],false);
});
test('status event and foreign phone/account produce no commercial records',async()=>{
  assert.deepEqual(await parse(envelope(undefined)),[]);
  assert.deepEqual(await parse(envelope([message],{phone_number_id:'999'})),[]);
  assert.deepEqual(await parse(envelope([message],undefined,'99999')),[]);
});
test('forged signature and missing config fail closed',async()=>{
  await assert.rejects(parseVerifiedWhatsAppWebhook(new TextEncoder().encode('{}'),'sha256='+'0'.repeat(64),config),/signature/);
  await assert.rejects(parse(envelope([message]),{secret:''}),/configuration/);
});
test('media event stores type and id only; no automatic fetching',async()=>{
  const rows=await parse(envelope([{...message,type:'image',image:{id:'synthetic-image-id',caption:'test'}}]));
  assert.equal(rows[0].message_type,'image');
  assert.equal(rows[0].media_id,'synthetic-image-id');
  assert.equal(rows[0].text,'test');
  assert.equal('attachment_url' in rows[0],false);
});
