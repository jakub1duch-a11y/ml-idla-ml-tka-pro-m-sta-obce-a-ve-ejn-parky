// Public form values are untrusted. Only explicit choice labels and actual catalogue data
// may be returned to an unverified mailbox. Full contact/context is restricted to verified owner.
const spaces=new Set(['garden','park','square','playground','school','restaurant','zoo','industrial','other','unsure']);
const controls=Object.freeze({'Ruční':'manual','Časovač':'timer','SMART SUPLA':'supla','Poradit s výběrem':'unsure'});
const UUID=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export const eligibleReceipt=(x,entity,source,allowed)=>allowed===true&&entity==='Poptavka'&&['project','product','home','partner','international'].includes(source)&&UUID.test(x.web_id||'')&&x.privacy_contact_consent===true;
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const value=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max?v:null;
export function validateReceiptPreferences(body){
 const out={};
 const variant=clean(body.selected_variant,100);
 if(variant)out.selected_variant=variant;
 if(Object.hasOwn(controls,body.control_mode))out.control_mode=body.control_mode;
 if(spaces.has(body.space_type))out.space_type=body.space_type;
 const s=body.operating_request;
 if(s&&typeof s==='object'&&!Array.isArray(s)){
  const hours=value(s.hours,.5,24),on=value(s.onMinutes,1,120),off=value(s.offMinutes,1,120),tariff=value(s.tariff,1,2000);
  if(hours!==null&&on!==null&&off!==null&&tariff!==null&&Number.isInteger(on)&&Number.isInteger(off)){
   out.operating_request={hours,onMinutes:on,offMinutes:off,tariff};
   if(Number.isInteger(s.manualNozzles)&&s.manualNozzles>=1&&s.manualNozzles<=100)out.operating_request.manualNozzles=s.manualNozzles;
  }
 }
 return out;
}
export async function collectReceiptFields(client,x,source){
 const verifiedRecipient=x.use_google_contact===true&&x.contact_source==='google_account'&&typeof x.google_contact_email==='string'&&x.google_contact_email.toLowerCase()===x.email.toLowerCase()&&x.contact_confirmed_by_user===true;
 const p=validateReceiptPreferences(x);
 const raw=clean(x.produkt,160);
 let product=null;
 if(raw&&raw.length<=100){
  const found=await client.asServiceRole.entities.Product.filter({slug:raw},'-created_date',3).catch(()=>[]);
  const arr=Array.isArray(found)?found:found?.items||[];
  if(arr.length===1&&arr[0].slug===raw)product=arr[0];
 }
 const name=product?.slug==='aura-mlzitko'?'Mlžítko AURA':clean(product?.name,100);
 const variants=Array.isArray(product?.variants)?product.variants:[];
 const fromText=String(x.zprava||'').split('\n').find(line=>line.startsWith('Vybraná varianta: '))?.slice(17).trim();
 const variant=variants.find(row=>row?.name===(p.selected_variant||fromText))?.name||'';
 const s=p.operating_request;
 const attachments=Array.isArray(x.attachment_names)?x.attachment_names.slice(0,3):[];
 const fields={
  product:name,variant,quantity:Number.isInteger(x.quantity)&&x.quantity>=1&&x.quantity<=100?x.quantity:undefined,
  installation:x.installation_option,water:x.water_connection_state,surface:x.surface_type,
  spaceType:p.space_type,service:source,requestType:x.request_type,
  control:controls[p.control_mode]||'',operating:s?`Provoz ${s.hours} h; mlžení ${s.onMinutes} min; pauza ${s.offMinutes} min`:'',
  installationQuote:x.needs_installation_quote===true,visualization:x.requested_visualization===true,
  attachmentCount:attachments.length,photoCount:attachments.filter(n=>typeof n==='string'&&/\.(avif|gif|heic|heif|jpe?g|png|webp)$/i.test(n)).length,
 };
 if(verifiedRecipient)Object.assign(fields,{verifiedName:x.jmeno,verifiedCompany:x.firma,verifiedEmail:x.email,verifiedPhone:x.telefon,verifiedAttachmentNames:attachments,verifiedSummary:[x.installation_location,x.zprava].filter(Boolean).join(' · ')});
 return {fields,verifiedRecipient};
}
