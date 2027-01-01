/**
 * HEKR concept-first coordinator. Pure, fixture-only. No production dispatch.
 */
export const PRICE_SOURCE = Object.freeze({sheetId:'1kyxH-ihr6YC5xnu8Ef5X4jbR81VVaJtDO1UVWK5d_S8',title:'Kalkulace mlžítka 2027',tab:'💧 Katalog produktů 2026',policy:'2026 prices carried forward by owner 2027-01-01'});
const roles = ['ATLAS','FORGE','VISION','MERLIN'];
const ledgers = new WeakMap(); // Explicit caller-owned fixture instances only; no global result cache.
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nonempty = s => typeof s==='string' && s.trim().length>0;
const valid = n => Number.isSafeInteger(n) && n>0;
const freeze = x => {if(x && typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x);}return x;};
const canonical = x => x===null || typeof x!=='object' ? x : Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));
const scopedId=(scope,c,role)=>JSON.stringify([scope,c.caseKey,c.revision,role]);
export function createOfferConcept(input) {
  if(!['MLŽIDLA.cz','HolmTec'].includes(input.brand) || !nonempty(input.caseKey) || !nonempty(input.revision) || !nonempty(input.productSlug)) throw new Error('INVALID_CASE');
  if(!nonempty(input.sourceRef) || input.sourceVerified!==true) throw new Error('UNVERIFIED_INTAKE');
  const q = Number(input.quantity);
  const blockers=[];
  if(!valid(q)||q>100||input.quantityConfirmed!==true) blockers.push('QUANTITY_UNCONFIRMED');
  return freeze({
    caseKey:input.caseKey, revision:input.revision, brand:input.brand, productSlug:input.productSlug,
    productName:nonempty(input.productName)?input.productName:input.productSlug, quantity:blockers.length?null:q,
    sourceRef:input.sourceRef, installation:input.installationRequested===true,
    locationRef:input.locationVerified===true&&nonempty(input.locationRef)?input.locationRef:null,
    visualMasterVerified:input.visualMasterVerified===true,
    visualMasterRef:input.visualMasterVerified===true&&nonempty(input.visualMasterRef)?input.visualMasterRef:null,
    technicalConflicts:Array.isArray(input.technicalConflicts)?input.technicalConflicts.map(String):[],
    blockers, owner:'HEKR', sendAllowed:false, status:'CONCEPT',
    template:input.brand==='MLŽIDLA.cz'?'mlzidla_offer_system_v2':'HOLMTEC_TECHNICAL_OFFER_HOLD_UNTIL_MASTER',
  });
}
export function createFixtureLedger(scope) {
  if(!nonempty(scope))throw new Error('SCOPE_REQUIRED');
  const ledger=Object.freeze({scope});
  ledgers.set(ledger,{scope,claims:new Map()});
  return ledger;
}
function payload(c,role,scope,reviewSnapshot) {
  const base={scope,caseKey:c.caseKey,revision:c.revision,role,brand:c.brand,productSlug:c.productSlug,quantity:c.quantity};
  if(role==='ATLAS') return {...base,priceSource:PRICE_SOURCE,installation:c.installation};
  if(role==='FORGE') return {...base,installation:c.installation,technicalConflicts:c.technicalConflicts.slice()};
  if(role==='VISION') return {...base,locationRef:c.locationRef,visualMasterRef:c.visualMasterRef,visualMasterVerified:c.visualMasterVerified,generatedAllowed:false};
  return {...base,template:c.template,reviewSnapshot};
}
function receipt(r,c,role,mode,scope) {
  return r && r.scope===scope && r.caseKey===c.caseKey && r.revision===c.revision && r.role===role &&
    r.brand===c.brand && r.productSlug===c.productSlug && r.result?.brand===c.brand && r.result?.productSlug===c.productSlug &&
    r.mode===mode && nonempty(r.evidenceRef) && nonempty(r.workerIdentity) &&
    Number.isFinite(Date.parse(r.completedAt)) && r.status==='COMPLETE';
}
function hold(c,scope,reason){
  return freeze({scope,caseKey:c.caseKey,revision:c.revision,concept:c,tasks:roles.map(role=>({id:scopedId(scope,c,role),owner:role,status:'HOLD',reason})),outputs:{},blockers:[...new Set([...c.blockers,reason])],status:'HOLD',sendAllowed:false,productionReady:false});
}
async function execute(c,scope,mode,adapters) {
  const tasks=[], outputs={}; const blockers=[...c.blockers];
  for(const role of roles) {
    const task={id:scopedId(scope,c,role),owner:role,status:'HOLD',reason:null};
    tasks.push(task);
    if(c.quantity===null) {task.reason='QUANTITY_UNCONFIRMED';continue;}
    if(role==='VISION' && (!c.visualMasterVerified || !c.visualMasterRef || !c.locationRef)) {task.reason='MASTER_OR_SITE_MISSING';blockers.push(task.reason);continue;}
    if(role==='MERLIN' && (!outputs.ATLAS || !outputs.FORGE || !outputs.VISION)) {task.reason='UPSTREAM_EVIDENCE_MISSING';blockers.push(task.reason);continue;}
    if(mode!=='TEST_FIXTURE' || typeof adapters[role]!=='function'){task.reason='VERIFIED_RUNTIME_UNAVAILABLE';blockers.push(role+':'+task.reason);continue;}
    try{
      const data=await adapters[role](payload(c,role,scope,{atlas:outputs.ATLAS?.result,forge:outputs.FORGE?.result,vision:outputs.VISION?.result}));
      if(!receipt(data,c,role,mode,scope)){task.reason='INVALID_RECEIPT';blockers.push(role+':'+task.reason);continue;}
      const r=data.result||{};
      if(role==='ATLAS' && (r.sheetId!==PRICE_SOURCE.sheetId||r.tab!==PRICE_SOURCE.tab||!['H','J','K'].includes(r.column)||!nonempty(r.cell)||!valid(r.totalNetCZK)||r.quantity!==c.quantity || r.priceVerified!==true || (c.installation && r.installationVerified!==true) ||(["1:H","2:J","3:K"].indexOf(c.quantity+':'+r.column)<0))) throw new Error('PRICE_OR_INSTALLATION_HOLD');
      if(role==='FORGE' && (r.technicalVerified!==true || c.technicalConflicts.length || !nonempty(r.technicalSource))) throw new Error('TECHNICAL_HOLD');
      if(role==='VISION' && (r.geometryVerified!==true || r.siteVerified!==true || r.synthetic!==true || r.paidGeneration!==false || r.masterRef!==c.visualMasterRef || r.siteRef!==c.locationRef || !nonempty(r.visualRef))) throw new Error('VISUAL_HOLD');
      if(role==='MERLIN' && (r.qaPassed!==true || r.template!==c.template || !nonempty(r.pdfFixtureRef) || !nonempty(r.emailDraft) || r.sent!==false || r.totalNetCZK!==outputs.ATLAS.result.totalNetCZK)) throw new Error('DOCUMENT_QA_HOLD');
      outputs[role]=freeze(structuredClone(data));
      task.status='TEST_COMPLETE'; task.evidenceRef=data.evidenceRef; task.reason=null;
    } catch(e){task.reason=['PRICE_OR_INSTALLATION_HOLD','TECHNICAL_HOLD','VISUAL_HOLD','DOCUMENT_QA_HOLD'].includes(e?.message)?e.message:'ADAPTER_FAILED';blockers.push(role+':'+task.reason);}
  }
  return freeze({scope,caseKey:c.caseKey,revision:c.revision,concept:c,tasks,outputs,blockers:[...new Set(blockers)],status:blockers.length||tasks.some(t=>t.status!=='TEST_COMPLETE')?'HOLD':'TEST_COMPLETE',sendAllowed:false,productionReady:false});
}
export async function runOfferConcept(c,{mode='PLAN_ONLY',adapters={},ledger,scope}={}) {
  if(mode!=='PLAN_ONLY' && mode!=='TEST_FIXTURE') throw new Error('LIVE_DISPATCH_DISABLED');
  if(mode==='PLAN_ONLY')return execute(c,'PLAN_ONLY',mode,{});
  const state=ledgers.get(ledger);
  if(!nonempty(scope)||!state||state.scope!==scope)return hold(c,nonempty(scope)?scope:null,'FIXTURE_SCOPE_OR_LEDGER_REQUIRED');
  // Freeze a clone so the caller cannot mutate inputs or receipts during a claim.
  const snapshot=freeze(structuredClone(c));
  const key=JSON.stringify([scope,snapshot.caseKey,snapshot.revision]);
  const manifest=JSON.stringify(canonical(snapshot));
  const old=state.claims.get(key);
  if(old)return old.manifest===manifest?old.promise:hold(snapshot,scope,'MANIFEST_CONFLICT');
  // Claim is synchronous, before any adapter runs. Same-scope concurrent/replay shares result.
  // Reject/retry is not automatic: failed revisions remain HOLD; new explicit revision is needed.
  const adapterSnapshot={...adapters};
  const promise=Promise.resolve().then(()=>execute(snapshot,scope,mode,adapterSnapshot)).catch(()=>hold(snapshot,scope,'FIXTURE_RUN_FAILED'));
  state.claims.set(key,{manifest,promise});
  return promise;
}
export function renderDraftHtml(concept,result) {
  const a=result.outputs.ATLAS?.result;
  return '<!doctype html><html lang="cs"><meta charset="utf-8"><title>TEST / NÁVRH</title><body><h1>TEST / NÁVRH – NEODESÍLAT</h1><h2>'+esc(concept.brand)+' · '+esc(concept.productName)+'</h2><p>'+esc(concept.template)+'</p><p>Osvěžení veřejného prostoru</p><p>Množství: '+esc(concept.quantity ?? 'k upřesnění')+'</p><p>'+ (a?esc(a.totalNetCZK)+' Kč bez DPH':'Cena finálního rozsahu k upřesnění')+'</p><p>Rozsah a termín doplníme po ověření podkladů.</p><p>Dodavatel: HolmTec s.r.o.</p></body></html>';
}

