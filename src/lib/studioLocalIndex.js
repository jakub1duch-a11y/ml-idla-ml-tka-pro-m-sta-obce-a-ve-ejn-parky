export function normalizeSearch(text){return String(text??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
export function textSearch(records,query){
 const words=[...new Set(normalizeSearch(query).match(/[\p{L}\p{N}]+/gu)||[])];
 if(!words.length) return [];
 return records.map(r=>{
  const name=normalizeSearch(r.name),body=normalizeSearch(r.body);
  const hits=words.filter(w=>name.includes(w)||body.includes(w));
  const score=hits.length+words.filter(w=>name.includes(w)).length*2;
  return {name:r.name,score,matched:hits.length,excerpt:(r.body||'').slice(0,240)};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name)).slice(0,20);
}
