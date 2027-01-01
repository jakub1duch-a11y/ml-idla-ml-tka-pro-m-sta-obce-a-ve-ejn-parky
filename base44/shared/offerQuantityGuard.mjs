// Quantities originate only from the customer's explicitly confirmed input, never a model label or AI output.
const numberWords = {jeden:1,jedno:1,jednu:1,dva:2,dvě:2,tři:3,čtyři:4,pět:5};
export function resolveOfferQuantities({text='', structuredQuantity=null, structuredConfirmed=false}={}) {
  const raw=String(text ?? '').normalize('NFC');
  const counts=[];
  const fractional=/(?:^|[^\d])\d+[,.]\d+\s*(?:ks|kus(?:y|ů|u)?)(?=$|[\s,.;:()/+×-])/iu.test(raw);
  for(const m of raw.matchAll(/(?:^|[^\d.,-])(\d+)\s*(?:ks|kus(?:y|ů|u)?)(?=$|[\s,.;:()/+×-])/giu)) counts.push(Number(m[1]));
  for(const m of raw.matchAll(/(?:^|\s)(jeden|jedno|jednu|dva|dvě|tři|čtyři|pět)\s+kus(?:y|ů|u)?(?=$|[\s,.;:()/+×-])/giu)) counts.push(numberWords[m[1].toLowerCase()]);
  for(const m of raw.matchAll(/(?:^|[\s,;])(\d+)\s*[×x]\s*(?=MRAK|TEEPEE|LINEA|AURA|BENDY|GATE|KRUH|ST[ÉE]BLO|OST[ŘR]EV)/giu)) counts.push(Number(m[1]));
  const explicit=[...new Set(counts)];
  const invalid= fractional || /(?:^|\s)-\d+\s*(?:ks|kus)/iu.test(raw) || explicit.some(n=>!Number.isInteger(n)||n<1||n>100);
  const supplied=Number(structuredQuantity);
  if(invalid || (structuredConfirmed && (!Number.isInteger(supplied)||supplied<1||supplied>100)) ||
    (structuredConfirmed && explicit.length && (explicit.length!==1 || explicit[0]!==supplied))) {
    return {ok:false,quantity:null,quantities:[],reason:'QUANTITY_REVIEW_REQUIRED'};
  }
  const quantities=structuredConfirmed?[supplied]:explicit.length?explicit:[1];
  if(quantities.length>4) return {ok:false,quantity:null,quantities:[],reason:'TOO_MANY_VARIANTS'};
  return {ok:true,quantity:quantities[0],quantities,source:structuredConfirmed?'confirmed_form':explicit.length?'customer_text':'default_one'};
}
// The automatic draft flow can never authorize paid visuals or e-mail by itself.
export function automaticOfferVisualGate(product) {
  return {allowed:false,reason:product?.visual_master_verified===true?'SEPARATE_APPROVAL_REQUIRED':'MASTER_NOT_VERIFIED'};
}
