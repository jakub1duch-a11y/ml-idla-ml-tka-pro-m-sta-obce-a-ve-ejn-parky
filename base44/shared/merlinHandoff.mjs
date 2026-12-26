// Private MLŽIDLA handoff contract R02. Pure module: no connector and no live writes.
export const RECIPIENTS = Object.freeze(['meduna@holmtec.cz','jakub@mlzidla.cz','jakub-mlzidla@muse.ai']);
export const ROLES = Object.freeze(['MERLIN','ATLAS','AURA','NEXUS','FORGE','MOTION','PULSE','VISION','Gemini Work','Muse']);
export const STATES = Object.freeze(['NÁVRH','OVĚŘENO STATICKY','OVĚŘENO RUNTIME','BLOKACE','KE SCHVÁLENÍ']);
const single=(v,n)=>String(v??'').trim().replace(/[\r\n\x00-\x1f]/g,' ').slice(0,n);
const multi=(v,n)=>String(v??'').trim().replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').slice(0,n);
export function normalizeHandoff(input={}, {proposal=false}={}) {
  const role=single(input.role,40), state=single(input.state,40), revision=single(input.revision,60);
  const title=single(input.title,120), summary=multi(input.summary,1800), checks=multi(input.checks,1400), next=multi(input.next,1000), source=multi(input.source,1000), output=multi(input.output,1000);
  const recipients=[...new Set((Array.isArray(input.recipients)?input.recipients:[]).map(x=>String(x).trim().toLowerCase()))].sort();
  if(!ROLES.includes(role)||!STATES.includes(state)||!revision||!title||!summary||!checks||!next) throw new Error('Doplňte roli, revizi, stav, název, shrnutí, kontrolu a další krok.');
  if(!proposal && (!recipients.length||recipients.some(x=>!RECIPIENTS.includes(x)))) throw new Error('Vyberte výhradně schválené příjemce.');
  if (proposal && recipients.length) throw new Error('Agent smí evidovat pouze návrh bez příjemců.');
  if (!proposal && input.disclosureConfirmed!==true) throw new Error('Potvrďte kontrolu obsahu, oprávnění příjemců a odkazů.');
  // Source/output may contain only explicitly selected HTTPS links, one per line. No credentials or local paths.
  for(const field of [source,output]) for(const line of field.split('\n').filter(Boolean)) {
    let u; try{u=new URL(line)}catch{throw new Error('Zdroje a výstupy musí být HTTPS odkazy (každý samostatně).')}
    if(u.protocol!=='https:'||u.username||u.password||!['drive.google.com','docs.google.com','github.com','mlzidla.cz','www.mlzidla.cz','app.base44.com','www.figma.com','figma.com','framer.com','www.framer.com','www.canva.com'].includes(u.hostname)) throw new Error('Nepovolený odkaz; vyberte ověřený firemní zdroj.');
    if([...u.searchParams.keys()].some(k=>/token|secret|signature|key|auth|code/i.test(k))) throw new Error('Odkaz nesmí obsahovat přístupové údaje.');
  }
  return {role,state,revision,title,summary,checks,next,source,output,recipients};
}
export async function handoffKey(taskId, payload) {
  const bytes=new TextEncoder().encode(JSON.stringify({taskId,payload}));
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,32);
}
export function renderHandoff(payload,key){
 const marker='MERLINH'+key;
 const subject='MLŽIDLA | '+payload.revision+' | '+payload.title+' | '+payload.state+' | '+marker;
 const text=['Dobrý den,','Tuto předávací zprávu připravil Base44 v koordinaci MERLIN. Zpracovatelská role: '+payload.role+'.','Značka: MLŽIDLA.cz | Revize: '+payload.revision+' | Stav: '+payload.state,'Výsledek / návrh:\n'+payload.summary,'Zdroj (ověřený rozsah):\n'+(payload.source||'Neuveden – k doplnění.'),'Výstup:\n'+(payload.output||'Zatím bez odkazu.'),'Kontrola / blokace:\n'+payload.checks,'Další krok / rozhodnutí:\n'+payload.next,'Prosím potvrďte přijetí, co jste skutečně provedli, odkaz na důkaz a případnou blokaci. Schválení příjemcem není souhlas s publikací nebo zákaznickým odesláním. Neposílejte přístupy ani interní osobní či obchodní údaje.','MERLIN / Base44 · předávací protokol R02'].join('\n\n');
 return {marker,subject,text,to:payload.recipients.join(', '),key};
}
export function proposalComment(payload,key) {
 return '[MERLIN_PROPOSAL_R02 '+key+']\n'+JSON.stringify(payload)+'\nNÁVRH pouze v interním úkolu. Čeká na lidský výběr příjemců a kontrolu rozsahu.';
}
export function parseProposal(message){
 const lines=String(message||'').split('\n'); if(!/^\[MERLIN_PROPOSAL_R02 [a-f0-9]{32}\]$/.test(lines[0])) return null;
 try{return normalizeHandoff(JSON.parse(lines[1]),{proposal:true})}catch{return null}
}
