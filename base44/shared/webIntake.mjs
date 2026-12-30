import {buildCustomerReceipt} from './customerReceipt.mjs';
import {eligibleReceipt,collectReceiptFields} from './customerReceiptFields.mjs';
import { BUSINESS_EMAIL, assertBusinessAccount, getVerifiedGoogleAccount } from './businessWorkflowGuard.mjs';

export const book='1HTy5d4oSHsJNrTC2p9gjBwkVPnia4X1VJkcS0ZzFtNM';
const tab=1016092963;
export const validAddress=s=>typeof s==='string' && s.length<=254 && /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(s);
export function sheetRow(x,entity,source,internal,customer){
  const date=new Date(x.created_date || Date.now()).toLocaleString('cs-CZ',{timeZone:'Europe/Prague'});
  return [date,'',x.jmeno||x.name,x.produkt||x.service_type||source,'Nové','Prověřit původní BT',
    x.firma,x.email,x.telefon||x.phone,x.id,source,String(x.attachment_names?.length||0),
    internal,customer,'Čeká na kontrolu',x.installation_location,[x.zprava||x.message,x.description].filter(Boolean).join('\n'),
    x.status,entity,entity+':'+x.id,entity==='Poptavka'?'https://mlzidla.cz/admin?tab=poptavky&inquiry='+encodeURIComponent(x.id):'',x.attachment_names?.join('\n')].map(v=>String(v??''));
}
async function tokenFor(client,type){
  const {accessToken}=await client.asServiceRole.connectors.getConnection(type);
  assertBusinessAccount(await getVerifiedGoogleAccount(accessToken,type),type);
  return accessToken;
}
async function post(url,token,data){
  const res=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    signal:AbortSignal.timeout(8500),body:JSON.stringify(data)});
  if(!res.ok)throw Error('Google HTTP '+res.status);
  return res.json();
}
function encode(text){
  return btoa(Array.from(new TextEncoder().encode(text),n=>String.fromCharCode(n)).join(''));
}
export function buildInternalNotice(x,entity,source){
  const sheetUrl='https://docs.google.com/spreadsheets/d/'+book+'/edit#gid='+tab;
  const adminUrl='https://mlzidla.cz/admin?tab=poptavky&inquiry='+encodeURIComponent(x.id)+'&print=1';
  const date=new Date(x.created_date || Date.now()).toLocaleString('cs-CZ',{timeZone:'Europe/Prague'});
  return {
    subject:'MLŽIDLA.cz | Přijatá webová poptávka | '+x.id,
    text:[
      'NOVÁ WEBOVÁ POPTÁVKA · INTERNÍ AVÍZO', '',
      'Přijato: '+date,'Zdroj: '+source,'ID: '+entity+':'+x.id,'BT: přiřadí evidence po kontrole duplicity.',
      'Jméno: '+(x.jmeno||x.name||'neuvedeno'),'Firma: '+(x.firma||x.company||'neuvedeno'),
      'E-mail: '+(x.email||'neuvedeno'),'Telefon: '+(x.telefon||x.phone||'neuvedeno'),
      'Produkt: '+(x.produkt||x.product||'neuvedeno'),'Lokalita: '+(x.installation_location||x.location||'neuvedeno'),
      '', 'Zadání:', x.zprava||x.message||'neuvedeno',x.description||'',
      'Přílohy: '+(x.attachment_names?.join(', ')||'žádné'), '',
      'Otevřít a vytisknout A4 (vyžaduje přihlášení): '+adminUrl,'Evidence přijatých webových poptávek: '+sheetUrl
    ].join('\n')
  };
}
async function sendInternalNotice(client,x,entity,source){
  const token=await tokenFor(client,'gmail');
  const notice=buildInternalNotice(x,entity,source);
  const marker=(entity+'-'+x.id).replace(/[^a-zA-Z0-9._-]/g,'').slice(0,100);
  const mime=['From: MLZIDLA.cz <'+BUSINESS_EMAIL+'>','To: '+BUSINESS_EMAIL,
    'Message-ID: <web-intake-'+marker+'@mlzidla.cz>',
    'Subject: =?UTF-8?B?'+encode(notice.subject)+'?=',
    'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    encode(notice.text).match(/.{1,76}/g).join('\r\n')].join('\r\n');
  const sent=await post('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',token,
    {raw:encode(mime).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')});
  if(!sent.id) throw Error('Missing internal message ID');
  return sent.id;
}
const sheets='https://sheets.googleapis.com/v4/spreadsheets/'+book;
const marker=name=>({addNamedRange:{namedRange:{name,range:{
  sheetId:tab,startRowIndex:0,endRowIndex:1,startColumnIndex:9,endColumnIndex:10
}}}});
const duplicate=e=>e.status===400 && /already exists|already been used|duplicate/i.test(e.detail);
async function batch(token,requests){
  const res=await fetch(sheets+':batchUpdate',{method:'POST',
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    signal:AbortSignal.timeout(8500),body:JSON.stringify({requests})});
  if(!res.ok){
    const err=Error('Sheets HTTP '+res.status);
    err.status=res.status;
    err.detail=await res.text();
    throw err;
  }
  return res.json();
}
export async function reserveWeb(client,key){
  const token=await tokenFor(client,'googlesheets');
  try{
    const result=await batch(token,[marker('WEB_'+key.replaceAll('-',''))]);
    const id=result.replies?.[0]?.addNamedRange?.namedRange?.namedRangeId;
    return {release: async()=>{
      if(id)await batch(token,[{deleteNamedRange:{namedRangeId:id}}]);
    }};
  }catch(e){if(duplicate(e))return null;throw e}
}

// The Google Sheets batch is atomic. Recovery never creates a new inquiry or draft.
export async function registerWeb(client,x,entity){
  const token=await tokenFor(client,'googlesheets');
  const status=id=>id?'Koncept':'Ověřit';
  const row=sheetRow(x,entity,x.web_source,
    x.web_internal_message_id?'Odesláno interně':status(x.web_internal_draft),
    x.web_customer_receipt_state==='sent'?'Potvrzení odesláno':x.web_customer_receipt_state?'Potvrzení ověřit':x.web_customer_draft?'Koncept':'Bez automatické odpovědi');
  const values=row.map(stringValue=>({userEnteredValue:{stringValue}}));
  try{
    await batch(token,[marker('MLZ_'+entity+'_'+x.id),
      {appendCells:{sheetId:tab,rows:[{values}],fields:'userEnteredValue'}}]);
  }catch(e){
    if(!duplicate(e)) throw e;
    // A previous request may have succeeded while the response timed out.
    const res=await fetch(sheets+'/values/'+encodeURIComponent("'Poptávky'!T2:T"),{
      headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(8000)});
    if(!res.ok || !(await res.json()).values?.some(([key])=>key===row[19])) throw Error('Unconfirmed row');
  }
  await client.asServiceRole.entities[entity].update(x.id,{
    web_sync_state:'synced',web_synced_at:new Date().toISOString()
  });
}

// Called only after the new inquiry is saved. The Sheets repair job calls
// registerWeb, not syncWeb, so an uncertain Gmail result is not retried.
export async function sendCustomerReceiptOnce(client,x,entity,source,allowReceipt){
  if(!eligibleReceipt(x,entity,source,allowReceipt)||!validAddress(x.email)||x.web_customer_receipt_state)return {state:x.web_customer_receipt_state||'',id:x.web_customer_message_id||''};
  const records=client.asServiceRole.entities[entity];
  // Acquire a durable, exclusive named-range marker BEFORE Gmail. Never remove this
  // reservation after a send attempt, even if its acknowledgement is uncertain.
  try{
    const sheetToken=await tokenFor(client,'googlesheets');
    try{await batch(sheetToken,[marker('RECEIPT_'+entity+'_'+x.id)])}
    catch(e){if(duplicate(e))return {state:'review',id:''};throw e;}
    await records.update(x.id,{web_customer_receipt_state:'pending'});
    const {fields,verifiedRecipient}=await collectReceiptFields(client,x,source);
    const mail=buildCustomerReceipt({entity,id:x.id,to:x.email,fields,verifiedRecipient});
    const token=await tokenFor(client,'gmail');
    const sent=await post('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',token,{raw:mail.raw});
    if(!sent.id)throw Error('Missing receipt message ID');
    await records.update(x.id,{web_customer_receipt_state:'sent',web_customer_message_id:sent.id}).catch(()=>console.warn('receipt-marker-review',entity,x.id));
    return {state:'sent',id:sent.id};
  }catch{
    await records.update(x.id,{web_customer_receipt_state:'review'}).catch(()=>{});
    console.warn('web-customer-receipt-review',entity,x.id);
    return {state:'review',id:''};
  }
}
export async function syncWeb(client,x,entity,source,allowReceipt){
  const records=client.asServiceRole.entities[entity];
  let internalId=x.web_internal_message_id||'';
  if(!internalId){
    try{
      internalId=await sendInternalNotice(client,x,entity,source);
    }catch{
      console.warn('web-intake-check-internal-mail',entity,x.id);
    }
    if(internalId) await records.update(x.id,{web_internal_message_id:internalId}).catch(()=>{
      console.warn('web-intake-check-internal-mail-marker',entity,x.id);
    });
  }
  const receipt=await sendCustomerReceiptOnce(client,x,entity,source,allowReceipt);
  try{
    await registerWeb(client,{...x,web_internal_message_id:internalId,web_source:source,web_customer_receipt_state:receipt.state,web_customer_message_id:receipt.id},entity);
  }catch{
    await records.update(x.id,{web_sync_state:'review'});
    console.warn('web-intake-reconcile',entity,x.id);
    return false;
  }
  return true;
}