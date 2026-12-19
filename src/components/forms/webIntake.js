import {base44} from '@/api/base44Client';
import {uploadInquiryAttachments} from './InquiryAttachments';

const pending=new Map();
const recent=new Map();
// Render and Base44 release separately. A version probe contains no customer data.
// Only the specific v1 validation response permits the original form's storage
// route. A timeout or any ambiguous POST result must never cause a second write.
async function needsPreviousRoute(source){
  if (['project','product','partner'].includes(source)) return false;
  try {
    const probe=await base44.functions.invoke('submitPoptavka',{operation:'intake_version'});
    if ((probe?.data??probe)?.intake_version===2) return false;
    throw Error('Verzi formuláře nelze ověřit.');
  } catch (e) {
    const status=e?.response?.status??e?.status;
    const code=e?.response?.data?.error??e?.data?.error;
    if (status===400 && code==='invalid_inquiry') return true;
    throw e;
  }
}
async function previousRoute(source,x,key){
  const tag='[Web '+source+' / '+key+']';
  if (['home','international'].includes(source)){
    return base44.entities.Poptavka.create({
      jmeno:x.jmeno,email:x.email,telefon:x.telefon,firma:x.firma,produkt:x.produkt,
      service_type:x.service_type,installation_location:x.installation_location,
      privacy_contact_consent:x.privacy_contact_consent,attachment_names:x.attachment_names,
      attachment_urls:x.attachment_urls,photo_count:x.photo_count,zprava:x.zprava+'\n'+tag
    });
  }
  const files=(x.attachment_names||[]).map((name,i)=>name+' · '+x.attachment_urls[i]);
  return base44.entities.ContactInquiry.create({
    name:x.name,email:x.email,phone:x.phone,project_scope:x.project_scope,service_type:x.service_type||source,
    description:x.description,message:[x.message,...files,tag].join('\n'),status:'new'
  });
}
export async function intake(source,data){
  const {attachment_hashes, ...fields}=data;
  const payload={...fields,source};
  // Ignore regenerated upload URLs, retain the file names and metadata for a retry.
  const key=JSON.stringify({...payload,attachment_urls:undefined,attachment_hashes});
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
  const signature=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
  if(pending.has(signature))return pending.get(signature);
  const op=(async()=>{
    const storageKey='mlz-intake:'+signature;
    const now=Date.now();
    for(const [k,v] of recent)if(now-v.at>=1800000) recent.delete(k);
    let id=recent.get(signature)?.id || crypto.randomUUID();
    try{
      const cached=JSON.parse(sessionStorage.getItem(storageKey)||'null');
      if(cached?.id && now-cached.at<1800000)id=cached.id;
      else sessionStorage.setItem(storageKey,JSON.stringify({id,at:Date.now()}));
    }catch{ /* Private browsing can block storage. */ }
    const prior=recent.get(signature);
    if(prior?.accepted) return prior.accepted;
    const entry={id,at:prior?.at??now};
    recent.set(signature,entry);
    if(await needsPreviousRoute(source)){
      const saved=await previousRoute(source,payload,id);
      if(!saved?.id)throw Error('Uložení nebylo potvrzeno.');
      entry.accepted={id:saved.id};
      return entry.accepted;
    }
    const response=await base44.functions.invoke('submitPoptavka',{...payload,web_id:id});
    const result=response?.data??response;
    if(!result?.ok||!result.inquiry?.id)throw Error('Uložení nebylo potvrzeno.');
    entry.accepted={id:result.inquiry.id};
    return entry.accepted;
  })();
  pending.set(signature,op);
  try{return await op}finally{pending.delete(signature)}
}
export async function partnerIntake(payload,file){
  const uploaded=await uploadInquiryAttachments(file?[file]:[]);
  const created=await intake('partner',{...payload,...uploaded,zprava:[payload.partner_role,payload.zprava].filter(Boolean).join('\n')});
  return {accepted:true,reference:created.id};
}