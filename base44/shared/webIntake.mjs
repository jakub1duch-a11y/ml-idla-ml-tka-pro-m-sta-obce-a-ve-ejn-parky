import { BUSINESS_EMAIL, assertBusinessAccount, getVerifiedGoogleAccount } from './businessWorkflowGuard.mjs';

const book='1HTy5d4oSHsJNrTC2p9gjBwkVPnia4X1VJkcS0ZzFtNM';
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
async function draft(token,to,subject,content){
  if(!validAddress(to)) throw Error('Invalid recipient');
  const raw=['From: MLZIDLA.cz <'+BUSINESS_EMAIL+'>','To: '+to,'Subject: =?UTF-8?B?'+encode(subject)+'?=',
    'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    encode(content).match(/.{1,76}/g).join('\r\n')].join('\r\n');
  const saved=await post('https://gmail.googleapis.com/gmail/v1/users/me/drafts',token,
    {message:{raw:encode(raw).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}});
  if(!saved.id) throw Error('Missing draft ID');
  return saved.id;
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
  const row=sheetRow(x,entity,x.web_source,status(x.web_internal_draft),status(x.web_customer_draft));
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

export async function syncWeb(client,x,entity,source,allowReceipt){
  const gmail=tokenFor(client,'gmail');
  const sheetUrl='https://docs.google.com/spreadsheets/d/'+book+'/edit#gid='+tab;
  const [internal,customer]=await Promise.allSettled([
    gmail.then(token=>draft(token,BUSINESS_EMAIL,'MLŽIDLA.cz | Nová poptávka | '+x.id,
      ['Interní avízo · '+source,'ID '+x.id,x.jmeno||x.name,x.email,x.telefon||x.phone,x.produkt,x.installation_location,
       x.zprava||x.message,x.description,'Přílohy: '+(x.attachment_names?.join(', ')||'žádné'),sheetUrl].filter(Boolean).join('\n'))),
    allowReceipt?gmail.then(token=>draft(token,x.email,'MLŽIDLA.cz | Potvrzení přijetí dotazu',
      'Dobrý den,\n\nděkujeme za zprávu. Váš dotaz jsme přijali pod číslem '+x.id+'. Pokud chcete něco doplnit, odpovězte prosím na tento e-mail.\n\nTým MLŽIDLA.cz · HolmTec\nhttps://mlzidla.cz')):null
  ]);
  const ids={web_internal_draft:internal.value||'',web_customer_draft:customer.value||''};
  const records=client.asServiceRole.entities[entity];
  await records.update(x.id,ids);
  try{
    await registerWeb(client,{...x,...ids,web_source:source},entity);
  }catch{
    await records.update(x.id,{web_sync_state:'review'});
    console.warn('web-intake-reconcile',entity,x.id);
    return false;
  }
  return true;
}
