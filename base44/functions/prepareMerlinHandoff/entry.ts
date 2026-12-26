import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { normalizeHandoff, handoffKey, renderHandoff } from '../../shared/merlinHandoff.mjs';
import { BUSINESS_EMAIL, assertBusinessAccount, getVerifiedGoogleAccount } from '../../shared/businessWorkflowGuard.mjs';
import { buildMimeMessage, mimeToBase64Url } from '../../shared/customerEmails.ts';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export default async function(req: Request): Promise<Response> {
 if(req.method!=='POST') return Response.json({error:'method_not_allowed'},{status:405,headers});
 try{
  const b=createClientFromRequest(req);const me=await b.auth.me().catch(()=>null);
  if(!me||me.role!=='admin'||!me.email) return Response.json({error:'Pouze administrátor.'},{status:403,headers});
  const body=await req.json().catch(()=>({}));const taskId=String(body.taskId||'').trim();
  if(!/^[a-zA-Z0-9_-]{1,100}$/.test(taskId)||!['preview','draft'].includes(body.mode)) return Response.json({error:'Neplatný režim nebo ID úkolu.'},{status:400,headers});
  let payload;try{payload=normalizeHandoff(body.input);}catch(e){return Response.json({error:e.message},{status:400,headers})}
  const t=await b.entities.AdminTask.get(taskId).catch(e=>e.status===404?null:Promise.reject(e));
  if(!t||t.status==='cancelled')return Response.json({error:'Úkol nebyl nalezen nebo je zrušený.'},{status:404,headers});
  const key=await handoffKey(taskId,payload);const preview=renderHandoff(payload,key);
  if(body.mode==='preview')return Response.json({ok:true,mode:'preview',...preview,sent:false},{headers});
  // Gmail draft creation is a separate manual admin action: only the exact preview.
  if(body.confirmed!==true||body.previewKey!==key)return Response.json({error:'Změněný nebo nepotvrzený náhled. Vytvořte nový náhled.'},{status:409,headers});
  const conn=await b.asServiceRole.connectors.getConnection('gmail');
  assertBusinessAccount(await getVerifiedGoogleAccount(conn.accessToken,'gmail'),'gmail');
  const auth={Authorization:'Bearer '+conn.accessToken};
  const base='https://gmail.googleapis.com/gmail/v1/users/me/';
  // Check exact unique subject marker in all mail before draft creation. Never automatically retry a timed-out create.
  const search=await fetch(base+'messages?maxResults=2&q='+encodeURIComponent('in:anywhere subject:'+preview.marker),{headers:auth,signal:AbortSignal.timeout(10000)});
  if(!search.ok)return Response.json({error:'Kontrola duplicity Gmail selhala. Nic nevytvořeno.'},{status:409,headers});
  const found=await search.json();
  if(found.messages?.length)return Response.json({ok:true,mode:'existing',marker:preview.marker,gmail_url:'https://mail.google.com/mail/u/?authuser='+encodeURIComponent(BUSINESS_EMAIL)+'#all/'+encodeURIComponent(found.messages[0].id),sent:false,note:'Existuje odpovídající zpráva nebo koncept; stav ověřte v Gmailu.'},{headers});
  const raw=buildMimeMessage({to:preview.to,fromEmail:BUSINESS_EMAIL,subject:preview.subject,text:preview.text,html:'<div style="font-family:Arial,sans-serif;white-space:pre-wrap">'+escapeHtml(preview.text)+'</div>'});
  const resp=await fetch(base+'drafts',{method:'POST',headers:{...auth,'Content-Type':'application/json'},body:JSON.stringify({message:{raw:mimeToBase64Url(raw)}}),signal:AbortSignal.timeout(20000)});
  if(!resp.ok)return Response.json({error:'Gmail koncept nepotvrzen. Před opakováním zkontrolujte poštu.'},{status:409,headers});
  const d=await resp.json();if(!d.id)return Response.json({error:'Chybí doklad o vytvoření konceptu; ověřte ručně.'},{status:409,headers});
  const url='https://mail.google.com/mail/u/?authuser='+encodeURIComponent(BUSINESS_EMAIL)+'#drafts';
  let logged=true;try{await b.entities.AdminTaskComment.create({task_id:taskId,author_email:me.email,author_name:'Base44 · MERLIN',kind:'review',message:'GMAIL DRAFT ONLY · '+preview.marker+' · revize '+payload.revision+' · '+preview.to+' · draft_id='+d.id+' · čeká na samostatné schválení odeslání.',attachment_url:url,attachment_name:'Gmail koncept'})}catch{logged=false}
  return Response.json({ok:true,mode:'draft',draft_id:d.id,marker:preview.marker,gmail_url:url,logged,sent:false},{headers});
 }catch{return Response.json({error:'Koncept nebyl potvrzen. Zkontrolujte Gmail a připojení účtu Meduna, neopakujte automaticky.'},{status:409,headers})}
}
