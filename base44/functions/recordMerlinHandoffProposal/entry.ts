import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { normalizeHandoff, handoffKey, proposalComment } from '../../shared/merlinHandoff.mjs';
export default async function(req: Request): Promise<Response> {
 if(req.method!=='POST') return Response.json({error:'method_not_allowed'},{status:405});
 try{
  const b=createClientFromRequest(req); const me=await b.auth.me().catch(()=>null);
  if(!me||me.role!=='admin'||!me.email) return Response.json({error:'Pouze administrátor.'},{status:403});
  const body=await req.json().catch(()=>({})); const taskId=String(body.taskId||'').trim();
  if(!/^[a-zA-Z0-9_-]{1,100}$/.test(taskId)) return Response.json({error:'Vyžadováno existující ID úkolu.'},{status:400});
  let payload;try{payload=normalizeHandoff(body.input,{proposal:true});}catch(e){return Response.json({error:e.message},{status:400})}
  const task=await b.entities.AdminTask.get(taskId).catch(e=>e.status===404?null:Promise.reject(e));
  if(!task||['cancelled','completed'].includes(task.status)) return Response.json({error:'Aktivní úkol nebyl nalezen.'},{status:404});
  const key=await handoffKey(taskId,payload); const prefix='[MERLIN_PROPOSAL_R02 '+key+']';
  const comments=await b.entities.AdminTaskComment.filter({task_id:taskId},'-created_date',250);
  if(!Array.isArray(comments)||comments.length>=250) return Response.json({error:'Kontrola duplicity neúplná; zkontrolujte historii ručně.'},{status:409});
  const same=comments.find(c=>String(c.message||'').startsWith(prefix));
  if(same) return Response.json({ok:true,duplicate:true,comment_id:same.id,status:'proposed',sent:false});
  const c=await b.entities.AdminTaskComment.create({task_id:taskId,author_email:me.email,author_name:'Base44 · '+payload.role,kind:'review',message:proposalComment(payload,key)});
  return Response.json({ok:Boolean(c?.id),comment_id:c?.id,status:'proposed',sent:false});
 }catch{return Response.json({error:'Návrh nebyl ověřen; před opakováním zkontrolujte historii úkolu.'},{status:409})}
}
