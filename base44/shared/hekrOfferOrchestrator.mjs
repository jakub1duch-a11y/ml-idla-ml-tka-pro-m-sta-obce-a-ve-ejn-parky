/**
 * HEKR concept-first draft coordinator. Pure, side-effect-free.
 * Never call an external agent or produce real approval without a verified adapter.
 * No contact details are forwarded; task payload is intentionally minimal.
 */
export const PRICE_SOURCE = Object.freeze({sheetId:'1kyxH-ihr6YC5xnu8Ef5X4jbR81VVaJtDO1UVWK5d_S8',title:'Kalkulace mlžítka 2027',tab:'💧 Katalog produktů 2026',policy:'2026 prices carried forward by owner 2027-01-01'});
const roles = ['ATLAS','FORGE','VISION','MERLIN'];
const exact = (a,b) => a===b;
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nonempty = s => typeof s==='string' && s.trim().length>0;
const valid = n => Number.isSafeInteger(n) && n>0;
export function createOfferConcept(input) {
  if(!['MLŽIDLA.cz','HolmTec'].includes(input.brand) || !nonempty(input.caseKey) || !nonempty(input.revision) || !nonempty(input.productSlug)) throw new Error('INVALID_CASE');
  if(!input.sourceRef || input.sourceVerified!==true) throw new Error('UNVERIFIED_INTAKE');
  const q = Number(input.quantity);
  const blockers=[];
  if(!valid(q)||q>100||input.quantityConfirmed!==true) blockers.push('QUANTITY_UNCONFIRMED');
  const concept = {
    caseKey:input.caseKey, revision:input.revision, brand:input.brand, productSlug:input.productSlug,
    productName:input.productName || input.productSlug, quantity:blockers.length?null:q,
    sourceRef:input.sourceRef, installation:input.installationRequested===true,
    locationRef:input.locationVerified===true?input.locationRef:null,
    visualMasterVerified:input.visualMasterVerified===true,
    technicalConflicts:Array.isArray(input.technicalConflicts)?input.technicalConflicts:[],
    blockers, owner:'HEKR', sendAllowed:false, status:'CONCEPT',
    template: input.brand==='MLŽIDLA.cz'?'mlzidla_offer_system_v2':'HOLMTEC_TECHNICAL_OFFER_HOLD_UNTIL_MASTER',
  };
  return Object.freeze(concept);
}
function payload(c,role,reviewSnapshot) {
  const base={caseKey:c.caseKey,revision:c.revision,role,brand:c.brand,productSlug:c.productSlug,quantity:c.quantity};
  if(role==='ATLAS') return {...base,priceSource:PRICE_SOURCE,installation:c.installation};
  if(role==='FORGE') return {...base,installation:c.installation,technicalConflicts:c.technicalConflicts.slice()};
  if(role==='VISION') return {...base,locationRef:c.locationRef,visualMasterVerified:c.visualMasterVerified,generatedAllowed:false};
  return {...base,template:c.template,reviewSnapshot};
}
function receipt(r,c,role,mode) {
  return r && r.caseKey===c.caseKey && r.revision===c.revision && r.role===role &&
    r.mode===mode && nonempty(r.evidenceRef) && nonempty(r.workerIdentity) &&
    Number.isFinite(Date.parse(r.completedAt)) && r.status==='COMPLETE';
}
export async function runOfferConcept(c,{mode='PLAN_ONLY',adapters={}}={}) {
  if(mode!=='PLAN_ONLY' && mode!=='TEST_FIXTURE') throw new Error('LIVE_DISPATCH_DISABLED');
  const tasks=[], outputs={}; const blockers=[...c.blockers];
  for(const role of roles) {
    const task={id:c.caseKey+':'+c.revision+':'+role,owner:role,status:'HOLD',reason:null};
    tasks.push(task);
    if(c.quantity===null) {task.reason='QUANTITY_UNCONFIRMED';continue;}
    if(role==='VISION' && (!c.visualMasterVerified || !c.locationRef)) {task.reason='MASTER_OR_SITE_MISSING';blockers.push(task.reason);continue;}
    if(role==='MERLIN' && (!outputs.ATLAS || !outputs.FORGE || !outputs.VISION)) {task.reason='UPSTREAM_EVIDENCE_MISSING';blockers.push(task.reason);continue;}
    if(mode!=='TEST_FIXTURE' || typeof adapters[role]!=='function'){task.reason='VERIFIED_RUNTIME_UNAVAILABLE';blockers.push(role+':'+task.reason);continue;}
    // Only injected synthetic fixtures; forbidden to connect network/production.
    try{
      const data=await adapters[role](payload(c,role,{atlas:outputs.ATLAS?.result,forge:outputs.FORGE?.result,vision:outputs.VISION?.result}));
      if(!receipt(data,c,role,mode)){task.reason='INVALID_RECEIPT';blockers.push(role+':'+task.reason);continue;}
      const r=data.result||{};
      if(role==='ATLAS' && (!exact(r.sheetId,PRICE_SOURCE.sheetId)||r.tab!==PRICE_SOURCE.tab||!['H','J','K'].includes(r.column)||!nonempty(r.cell)||!valid(r.totalNetCZK)||r.quantity!==c.quantity || r.priceVerified!==true || (c.installation && r.installationVerified!==true) ||(["1:H","2:J","3:K"].indexOf(c.quantity+':'+r.column)<0))) throw new Error('PRICE_OR_INSTALLATION_HOLD');
      if(role==='FORGE' && (r.technicalVerified!==true || c.technicalConflicts.length || !nonempty(r.technicalSource))) throw new Error('TECHNICAL_HOLD');
      if(role==='VISION' && (r.geometryVerified!==true || r.siteVerified!==true || r.synthetic!==true || r.paidGeneration===true || r.productSlug!==c.productSlug || !nonempty(r.visualRef))) throw new Error('VISUAL_HOLD');
      if(role==='MERLIN' && (r.qaPassed!==true || r.template!==c.template || !nonempty(r.pdfFixtureRef) || !nonempty(r.emailDraft) || r.sent===true || r.totalNetCZK!==outputs.ATLAS.result.totalNetCZK)) throw new Error('DOCUMENT_QA_HOLD');
      outputs[role]=data;
      task.status='TEST_COMPLETE'; task.evidenceRef=data.evidenceRef; task.reason=null;
    } catch(e){task.reason=e.message||'ADAPTER_FAILED';blockers.push(role+':'+task.reason);}
  }
  return {caseKey:c.caseKey,revision:c.revision,concept:c,tasks,outputs,blockers:[...new Set(blockers)],status:blockers.length||tasks.some(t=>t.status!=='TEST_COMPLETE')?'HOLD':'TEST_COMPLETE',sendAllowed:false,productionReady:false};
}
export function renderDraftHtml(concept,result) {
  const a=result.outputs.ATLAS?.result;
  return '<!doctype html><html lang="cs"><meta charset="utf-8"><title>TEST / NÁVRH</title><body><h1>TEST / NÁVRH – NEODESÍLAT</h1><h2>'+esc(concept.brand)+' · '+esc(concept.productName)+'</h2><p>'+esc(concept.template)+'</p><p>Osvěžení veřejného prostoru</p><p>Množství: '+esc(concept.quantity ?? 'k upřesnění')+'</p><p>'+ (a?esc(a.totalNetCZK)+' Kč bez DPH':'Cena finálního rozsahu k upřesnění')+'</p><p>Rozsah a termín doplníme po ověření podkladů.</p><p>Dodavatel: HolmTec s.r.o.</p></body></html>';
}

