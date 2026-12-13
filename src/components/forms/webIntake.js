import {base44} from '@/api/base44Client';
import {uploadInquiryAttachments} from './InquiryAttachments';

const pending=new Map();
const recent=new Map();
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
    recent.set(signature,{id,at:now});
    const response=await base44.functions.invoke('submitPoptavka',{...payload,web_id:id});
    const result=response?.data??response;
    if(!result?.ok||!result.inquiry?.id)throw Error('Uložení nebylo potvrzeno.');
    return result.inquiry;
  })();
  pending.set(signature,op);
  try{return await op}finally{pending.delete(signature)}
}
export async function partnerIntake(payload,file){
  const uploaded=await uploadInquiryAttachments(file?[file]:[]);
  const created=await intake('partner',{...payload,...uploaded,zprava:[payload.partner_role,payload.zprava].filter(Boolean).join('\n')});
  return {accepted:true,reference:created.id};
}
