import {estimateM2Water} from './productOperationCalculator.js';
import {WATER_PRICE_CZK_M3} from './waterCost.js';
const disputed = new Set(['mlzitko-kruh','bendy-back-to-back','bendy-alej','mlzny-mrak-1480','steblo-back-to-back','steblo-alej','linea-avenue','mlzitko-steblo-back-to-back','mlzitko-steblo-alej','mlzitko-linea-avenue']);
const int=(v,min,max)=>Math.max(min,Math.min(max,Math.floor(Number(v)||min)));
export function exactNozzles(product, variant='') {
  if (!product || disputed.has(product.slug) || /steblo.*(?:alej|back-to-back)|linea.*avenue/.test(product.slug||'')) return null;
  const rows=Array.isArray(product.variants)?product.variants.filter(v=>v?.name):[];
  const row=rows.find(v=>v.name===variant)||(!variant&&rows.length===1?rows[0]:null);
  if(!row)return null;
  const val=String(row.nozzles??row.nozzle_count??'').trim();
  const plain=val.match(/^(\d+)(?:\s*(?:ks|trysek|trysky))?$/i);
  const expr=val.match(/^(\d+)\s*\(\s*(\d+)\s*[x×]\s*(\d+)\s*\)$/i);
  const count=plain?Number(plain[1]):expr&&Number(expr[1])===Number(expr[2])*Number(expr[3])?Number(expr[1]):null;
  if(!Number.isInteger(count)||count<1||count>100)return null;
  return count;
}
export function operatingVariant(product,selected=''){
 const rows=Array.isArray(product?.variants)?product.variants.filter(v=>v?.name):[];
 return rows.some(v=>v.name===selected)?selected:(!selected&&rows.length===1?rows[0].name:'');
}
export function normalizeOperatingRequest(request={}) {
  return {hours:Math.max(.5,Math.min(24,Number(request.hours)||8)), onMinutes:int(request.onMinutes??5,1,120), offMinutes:int(request.offMinutes??2,1,120), tariff:Math.max(1,Math.min(2000,Number(request.tariff)||WATER_PRICE_CZK_M3)), manualNozzles:request.manualNozzles?int(request.manualNozzles,1,100):null};
}
export function waterComparison(product,variant,quantity,request={}) {
  const settings=normalizeOperatingRequest(request);
  const exact=exactNozzles(product,variant);
  const n=exact??settings.manualNozzles;
  if(!n)return null;
  const params={nozzles:n,units:int(quantity,1,20),hours:settings.hours,onMinutes:settings.onMinutes,offMinutes:settings.offMinutes};
  const priced=mode=>{const e=estimateM2Water({...params,mode});return {...e,cost:e.litres.map(l=>Math.round(l*settings.tariff/10)/100)}};
  return {continuous:priced('continuous'),interval:priced('interval'),settings,nozzles:n,manual:!exact};
}
export const fmtRange=values=>values.map(v=>new Intl.NumberFormat('cs-CZ',{maximumFractionDigits:0}).format(v)).join('–');
export function operatingSummary(product,variant,quantity,request){
  if(!request)return '';
  const c=waterComparison(product,variant,quantity,request);
  if(!c)return 'Provozní kalkulace: počet trysek k ověření.';
  const s=c.settings;
  return `Orientační provozní model M2 (${c.manual?'počet trysek zadaný zákazníkem':'katalogový počet trysek'}: ${c.nozzles}/kus, ${quantity} ks; ${s.hours} h; ${s.tariff.toFixed(2)} Kč/1000 l):\nStálé mlžení: ${fmtRange(c.continuous.litres)} l | ${fmtRange(c.continuous.cost)} Kč\nInterval ${s.onMinutes} min mlžení / ${s.offMinutes} min pauza: ${fmtRange(c.interval.litres)} l | ${fmtRange(c.interval.cost)} Kč\nModel vodného a stočného, nikoli nabídka ani zaručená spotřeba.`;
}
