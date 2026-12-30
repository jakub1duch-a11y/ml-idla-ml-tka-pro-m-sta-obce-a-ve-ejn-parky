// Synthetic reference implementation. NOT wired into live app.
const clean = (obj,keys) => Object.fromEntries(keys.filter(k=>Object.hasOwn(obj,k)).map(k=>[k,obj[k]]));
export const owns = (identity,record) => !!identity?.verified && typeof identity.id==='string' && identity.id.length>0 && Array.isArray(record?.owner_ids) && record.owner_ids.includes(identity.id);
const projectFields=['id','name','status','customer_summary','created_at','production_start_date','completion_date'];
const offerFields=['id','revision','issued_at','valid_until','total_czk','status'];
const assetFields=['id','name','mime','size'];
export function portalProjection(identity,project,snapshots,assets,messages) {
 if(!owns(identity,project)) return null;
 const published=snapshots.find(s=>owns(identity,s)&&s.project_id===project.id&&s.id===project.published_offer_id&&s.released===true&&s.sent_at&&s.pdf_private===true);
 const safeAssets=assets.filter(a=>owns(identity,a)&&a.project_id===project.id&&a.storage==='private'&&a.customer_visible===true&&(!a.offer_id||a.offer_id===published?.id));
 return {...clean(project,projectFields),offer:published?clean(published,offerFields):null,documents:safeAssets.map(a=>clean(a,assetFields)),messages:messages.filter(m=>owns(identity,m)&&m.project_id===project.id&&m.customer_visible===true).map(m=>clean(m,['id','sender','text','created_at']))};
}
export function authorizeDownload(identity,project,snapshots,assets,fileId){
 const result=portalProjection(identity,project,snapshots,assets,[]);
 return !!result?.documents.some(d=>d.id===fileId);
}
