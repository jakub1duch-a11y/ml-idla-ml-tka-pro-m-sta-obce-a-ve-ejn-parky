import { createClientFromRequest } from 'npm:@base44/sdk@0.8.61';
import { assertBusinessAccount, getVerifiedGoogleAccount } from '../../shared/businessWorkflowGuard.mjs';

const SHEET_ID = '1m-NObbjCYDYG6Sg3B-2g-TcLZkkqGzejDFfCKjqQyUE';
const RANGE = "'NEOSLOVOVAT – Ecomail'!A:G";
const HEADERS = { 'Cache-Control':'no-store', 'Referrer-Policy':'no-referrer', 'X-Content-Type-Options':'nosniff', 'X-Robots-Tag':'noindex, nofollow', 'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" };
const normalize = v => String(v ?? '').trim().toLowerCase();
const validEmail = v => v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validToken = v => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
const hex = bytes => Array.from(bytes, b=>b.toString(16).padStart(2,'0')).join('');
const hash = async token => hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))));
const generate = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const lang = value => ['cs','sk','pl'].includes(value) ? value : 'cs';
const copy = {
 cs:{title:'Odhlášení z obchodních sdělení', question:'Přejete si odhlásit odběr obchodních sdělení MLŽIDLA.cz?', button:'Odhlásit odběr', done:'Odhlášení je dokončeno. Další obchodní sdělení Vám nebudeme zasílat.', invalid:'Odkaz není platný. O odhlášení můžete požádat odpovědí na původní zprávu.', fail:'Odhlášení se nyní nepodařilo uložit. Zkuste to prosím znovu nebo odpovězte na původní zprávu.'},
 sk:{title:'Odhlásenie z obchodných oznámení',question:'Želáte si odhlásiť odber obchodných oznámení MLŽIDLA.cz?',button:'Odhlásiť odber',done:'Odhlásenie je dokončené. Ďalšie obchodné oznámenia Vám nebudeme zasielať.',invalid:'Odkaz nie je platný. O odhlásenie môžete požiadať odpoveďou na pôvodnú správu.',fail:'Odhlásenie sa teraz nepodarilo uložiť. Skúste to znova alebo odpovedzte na pôvodnú správu.'},
 pl:{title:'Rezygnacja z wiadomości handlowych',question:'Czy chcesz zrezygnować z wiadomości handlowych MLŽIDLA.cz?',button:'Zrezygnuj z otrzymywania wiadomości',done:'Rezygnacja została zapisana. Nie będziemy wysyłać kolejnych wiadomości handlowych.',invalid:'Link jest nieprawidłowy. Możesz zrezygnować, odpowiadając na pierwotną wiadomość.',fail:'Nie udało się teraz zapisać rezygnacji. Spróbuj ponownie lub odpowiedz na pierwotną wiadomość.'}
};
const json=(body,status=200)=>Response.json(body,{status,headers:HEADERS});
function page(language,mode,token='',status=200){
 const l=lang(language), c=copy[l];
 const form=mode==='confirm'&&validToken(token)?'<form method="post"><input type="hidden" name="token" value="'+token+'"><input type="hidden" name="List-Unsubscribe" value="One-Click"><button type="submit">'+c.button+'</button></form>':'';
 const message=mode==='confirm'?c.question:mode==='done'?c.done:mode==='invalid'?c.invalid:c.fail;
 return new Response('<!doctype html><html lang="'+l+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+c.title+'</title><style>body{margin:0;background:#f8fafc;color:#17394a;font:16px/1.6 Arial,sans-serif}main{max-width:520px;margin:12vh auto 0;padding:24px}h1{font-size:26px;line-height:1.2}small{color:#476775}button{background:#08758a;color:#fff;font:600 16px Arial;border:0;border-radius:6px;padding:14px 20px;cursor:pointer}button:focus-visible{outline:3px solid #17394a;outline-offset:3px}</style><main><small>MLŽIDLA.cz · HolmTec s.r.o.</small><h1>'+c.title+'</h1><p>'+message+'</p>'+form+'</main></html>',{status,headers:{...HEADERS,'Content-Type':'text/html; charset=utf-8'}});
}
async function sheetAccess(base44) {
 const connection=await base44.asServiceRole.connectors.getConnection('googlesheets');
 const token=connection?.accessToken;
 assertBusinessAccount(await getVerifiedGoogleAccount(token,'googlesheets'),'googlesheets');
 return token;
}
async function sheetRequest(token,suffix='',options={}){
 const uri='https://sheets.googleapis.com/v4/spreadsheets/'+SHEET_ID+'/values/'+encodeURIComponent(RANGE)+suffix;
 const res=await fetch(uri,{...options,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},signal:AbortSignal.timeout(12000)});
 if(!res.ok) throw Error('suppression_sheet_unavailable');
 return res.json();
}
async function getSuppressed(token,email){
 const data=await sheetRequest(token,'?majorDimension=ROWS');
 if(!Array.isArray(data.values)||normalize(data.values[0]?.[0])!=='e-mail')throw Error('suppression_schema_invalid');
 return data.values.slice(1).some(row=>normalize(row[0])===email);
}
async function suppress(token,email,now){
 if(!await getSuppressed(token,email)){
  await sheetRequest(token,':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS',{method:'POST',body:JSON.stringify({values:[[email,'','NEOSLOVOVAT',now,'Odhlášení přes individuální odkaz','MLŽIDLA.cz – newsletter','Bez dalších obchodních sdělení']]})});
 }
 if(!await getSuppressed(token,email))throw Error('suppression_not_verified');
}
export default async function(req){
 const url=new URL(req.url);
 const base44=createClientFromRequest(req);
 let language='cs', record=null;
 try{
  if(req.method==='POST' && req.headers.get('content-type')?.includes('application/json')){
   const user=await base44.auth.me().catch(e=>{if(e.status===401)return null;throw e;});
   if(!user||user.role!=='admin')return json({error:'forbidden'},403);
   const body=await req.json().catch(()=>({}));
   const email=normalize(body.email), campaign=String(body.campaign??'').trim();
   if(body.action!=='issue'||body.legal_basis_confirmed!==true||!validEmail(email)||!campaign||campaign.length>100)return json({error:'invalid_or_unapproved'},400);
   const sheetToken=await sheetAccess(base44);
   if(await getSuppressed(sheetToken,email))return json({error:'suppressed'},409);
   const token=generate();
   await base44.asServiceRole.entities.NewsletterUnsubscribeToken.create({email,token_hash:await hash(token),language:lang(body.language),created_for_campaign:campaign});
   const appUrl=req.headers.get('X-Base44-App-Url');
   if(!appUrl || !appUrl.startsWith('https://'))throw Error('app_url_unavailable');
   const endpoint=new URL('/functions/newsletterUnsubscribe',appUrl);
   endpoint.searchParams.set('token',token);
   return json({url:endpoint.toString(),list_unsubscribe:'<'+endpoint.toString()+'>',list_unsubscribe_post:'List-Unsubscribe=One-Click'});
  }
  if(req.method!=='GET'&&req.method!=='POST')return json({error:'method_not_allowed'},405);
  let token=url.searchParams.get('token')||'';
  if(req.method==='POST'){
   const body=await req.formData().catch(()=>null);
   if(!body||body.get('List-Unsubscribe')!=='One-Click')return page(language,'invalid','',400);
   const formToken=body.get('token');
   if(formToken && token && formToken!==token)return page(language,'invalid','',400);
   token=token||formToken||'';
  }
  if(!validToken(token))return page(language,'invalid','',400);
  const rows=await base44.asServiceRole.entities.NewsletterUnsubscribeToken.filter({token_hash:await hash(token)});
  if(rows.length!==1||!validEmail(normalize(rows[0].email)))return page(language,'invalid','',404);
  record=rows[0]; language=lang(record.language);
  // GET never changes data: email security scanners can fetch links.
  if(req.method==='GET')return page(language,record.consumed_at?'done':'confirm',token);
  const email=normalize(record.email), now=record.consumed_at||new Date().toISOString();
  const sheetToken=await sheetAccess(base44);
  await suppress(sheetToken,email,now);
  const leads=await base44.asServiceRole.entities.NewsletterLead.filter({email});
  await Promise.all(leads.map(lead=>base44.asServiceRole.entities.NewsletterLead.update(lead.id,{marketing_consent:false,status:'unsubscribed',topics:[],consent_revoked_at:now,last_preferences_update_at:now})));
  if(!record.consumed_at)await base44.asServiceRole.entities.NewsletterUnsubscribeToken.update(record.id,{consumed_at:now});
  return page(language,'done');
 }catch{
  return req.method==='POST'&&req.headers.get('content-type')?.includes('application/json')?json({error:'temporarily_unavailable'},503):page(language,'fail','',503);
 }
}
