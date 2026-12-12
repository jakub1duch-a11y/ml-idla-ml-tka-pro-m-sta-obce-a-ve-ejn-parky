import { BUSINESS_EMAIL, assertBusinessAccount, getVerifiedGoogleAccount } from './businessWorkflowGuard.mjs';

const book='1HTy5d4oSHsJNrTC2p9gjBwkVPnia4X1VJkcS0ZzFtNM';
const tab=1016092963;
export const validAddress=s=>typeof s==='string' && s.length<=254 && /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(s);
export function sheetRow(x,entity,source,internal,customer){
  const date=new Date(x.created_date || Date.now()).toLocaleString('cs-CZ',{timeZone:'Europe/Prague'});
  return [date,'',x.jmeno||x.name,x.produkt||x.service_type||source,'Nové','Prověřit původní BT',
    x.firma,x.email,x.telefon||x.phone,x.id,source,String(x.attachment_names?.length||0),
    internal,customer,'Čeká na kontrolu',x.installation_location,[x.zprava||x.message,x.description].filter(Boolean).join('\n'),
    x.status,entity,entity+':'+x.id,'',x.attachment_names?.join('\n')].map(v=>String(v??''));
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
async function send(token,to,subject,content){
  if(!validAddress(to))throw Error('Invalid recipient');
  const raw=['From: MLZIDLA.cz <'+BUSINESS_EMAIL+'>','To: '+to,'Subject: =?UTF-8?B?'+encode(subject)+'?=',
    'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    encode(content).match(/.{1,76}/g).join('\r\n')].join('\r\n');
  const sent=await post('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',token,
    {raw:encode(raw).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')});
  if(!sent.id)throw Error('Missing Gmail ID');
}
export async function deliver(owner,receipt,save){
  const [a,b]=await Promise.allSettled([Promise.resolve().then(owner),receipt?Promise.resolve().then(receipt):null]);
  const internal=a.status==='fulfilled',customer=!!receipt&&b.status==='fulfilled';
  let sheet=false;
  try {await save(internal?'Odesláno':'Ověřit',!receipt?'Bez potvrzení':customer?'Odesláno':'Ověřit');sheet=true}
  catch { /* Merlin reconciles against the durable Base44 record. */ }
  return {internal,customer,sheet};
}
export async function syncWeb(client,x,entity,source,allowReceipt){
  const gmail=tokenFor(client,'gmail');
  const sheetUrl='https://docs.google.com/spreadsheets/d/'+book+'/edit#gid='+tab;
  const result=await deliver(
    async()=>send(await gmail,BUSINESS_EMAIL,'MLŽIDLA.cz | Nová poptávka | '+x.id,
      ['Interní avízo · '+source,'ID '+x.id,x.jmeno||x.name,x.email,x.telefon||x.phone,x.produkt,x.installation_location,
       x.zprava||x.message,x.description,'Přílohy: '+(x.attachment_names?.join(', ')||'žádné'),sheetUrl].filter(Boolean).join('\n')),
    allowReceipt?async()=>send(await gmail,x.email,'MLŽIDLA.cz | Potvrzení přijetí dotazu',
      'Dobrý den,\n\nděkujeme za zprávu. Váš dotaz jsme přijali pod číslem '+x.id+'. Pokud chcete něco doplnit, odpovězte prosím na tento e-mail.\n\nToto potvrzení není objednávkou ani cenovou nabídkou.\n\nTým Mlžidla · HolmTec\nhttps://mlzidla.cz'):null,
    async(a,b)=>{
      const token=await tokenFor(client,'googlesheets');
      const values=sheetRow(x,entity,source,a,b).map(stringValue=>({userEnteredValue:{stringValue}}));
      // Unique named range ID and append in one atomic operation. Never use a row number as identity.
      await post('https://sheets.googleapis.com/v4/spreadsheets/'+book+':batchUpdate',token,{requests:[
        {addNamedRange:{namedRange:{name:'MLZ_'+entity+'_'+x.id,range:{sheetId:tab,startRowIndex:0,endRowIndex:1,startColumnIndex:9,endColumnIndex:10}}}},
        {appendCells:{sheetId:tab,rows:[{values}],fields:'userEnteredValue'}}
      ]});
    });
  if(!result.sheet||!result.internal||!result.customer)console.warn('web-intake-reconcile',x.id,result);
  return result;
}

// Reserve a browser retry key atomically before creating a record. If the
// registry is unreachable, keep accepting leads and reconcile by web_id.
export async function reserveWeb(client,key){
  const token=await tokenFor(client,'googlesheets');
  const res=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+book+':batchUpdate',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    signal:AbortSignal.timeout(6000),
    body:JSON.stringify({requests:[{addNamedRange:{namedRange:{name:'WEB_'+key.replaceAll('-',''),
      range:{sheetId:tab,startColumnIndex:9,endColumnIndex:10,startRowIndex:0,endRowIndex:1}}}}]})
  });
  if(res.ok)return true;
  if(res.status===400 && /already exists|already been used|duplicate/i.test(await res.text()))return false;
  throw Error('Registry unavailable');
}
