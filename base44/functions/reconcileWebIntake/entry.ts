import {createClientFromRequest} from 'npm:@base44/sdk@0.8.40';
import {registerWeb} from '../../shared/webIntake.mjs';

// Run manually as admin. Only repair the register, never replay email or assign BT.
Deno.serve(async req=>{
  if(req.method!=='POST')return new Response(null,{status:405});
  const client=createClientFromRequest(req);
  const user=await client.auth.me().catch(()=>null);
  if(user?.role!=='admin')return new Response(null,{status:403});
  const options=await req.json().catch(()=>({}));
  const apply=options?.apply===true;
  const results=[];
  for(const name of ['Poptavka','ContactInquiry']){
    for(const state of ['review','pending']){
      const rows=await client.asServiceRole.entities[name].filter({web_sync_state:state},'created_date',25);
      for(const row of rows){
        if(state==='pending' && !(Date.parse(row.created_date)<Date.now()-300000)) continue;
        const item={key:name+':'+row.id,status:state};
        if(apply){
          try{await registerWeb(client,row,name);item.status='synced'}
          catch{item.status='review'}
        }
        results.push(item);
      }
    }
  }
  return Response.json({apply,results},{headers:{'Cache-Control':'no-store'}});
});
