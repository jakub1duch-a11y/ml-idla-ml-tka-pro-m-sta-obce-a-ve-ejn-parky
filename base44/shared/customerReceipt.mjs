// Transactional confirmation only. No transport calls, no database writes.
// The caller must pass a persisted inquiry ID, validated recipient and safe,
// server-approved structured fields. This is not a quote generator.
import { BUSINESS_EMAIL } from './businessWorkflowGuard.mjs';

export const RECEIPT_BRAND = Object.freeze({
  logo: 'https://mlzidla.cz/brand/mlzidla-2026-white.png',
  name: 'Ing. Radek Meduna',
  phone: '+420 774 700 390',
  email: BUSINESS_EMAIL,
  secondName: 'Jakub Duch',
  secondEmail: 'jakub@mlzidla.cz',
  privacyEmail: 'obchod1@holmtec.cz',
  site: 'https://mlzidla.cz',
  privacy: 'https://mlzidla.cz/gdpr',
  legal: 'HolmTec s.r.o.',
  address: 'Horní Staré Město 698, 541 02 Trutnov',
  registration: 'IČO 27486893 · DIČ CZ27486893',
  register: 'Zapsána u Krajského soudu v Hradci Králové, oddíl C, vložka 21897.',
});

const labels = Object.freeze({
  installation: Object.freeze({full_excavation:'Kompletní výkop a instalace',prepared_water:'Připravený přívod vody',temporary_manhole:'Dočasný šachtový prostor',product_only:'Pouze produkt',unsure:'Ještě nevím'}),
  water: Object.freeze({unknown:'Neznámý stav',ready_at_location:'Připraven na místě',in_manhole:'V šachtě',requires_route:'Vyžaduje novou trasu'}),
  surface: Object.freeze({unknown:'Neznámý povrch',paving:'Dlažba',asphalt:'Asfalt',concrete:'Beton',grass:'Trávník',gravel:'Štěrk',other:'Jiný'}),
  scope: Object.freeze({urban:'Veřejný prostor',event:'Akce',private:'Soukromý prostor',industrial:'Průmyslový prostor'}),
  requestType: Object.freeze({standard:'Standardní produktová poptávka',other_product:'Jiný produkt',custom_design:'Vlastní návrh'}),
  control: Object.freeze({manual:'Ruční ovládání',automatic:'Automatické řízení',smart:'Chytré řízení',supla:'SUPLA',button:'Tlačítko',timer:'Časovač',unsure:'Ještě nevím',none:'Bez ovládání'}),
  service: Object.freeze({contact:'Obecný dotaz',category:'Produktový dotaz',cooperation:'Spolupráce',documents:'Technická dokumentace',rental:'Pronájem',smart:'Chytré řízení',project:'Projektová poptávka',product:'Produktová poptávka',home:'Poptávka mlžení',partner:'Partnerství',international:'Poptávka mlžení'}),
});
const safeLabel=(map,v)=>typeof v==='string'&&Object.hasOwn(map,v)?map[v]:'';
const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const validRecipient=v=>typeof v==='string'&&v.length<=254&&/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(v)&&!/[^\x21-\x7e]/.test(v);
const safeProduct=v=>typeof v==='string'&&v.length<=100&&/^[\p{L}\p{N}][\p{L}\p{N} ._®™+×()/–-]*$/u.test(v)&&!/(?:https?|www\.)/i.test(v)?v.trim():'';
const controlNames=new Set(['Ruční ovládání','Automatické řízení','Chytré řízení','SUPLA','Tlačítko','Časovač','Ještě nevím','Bez ovládání','Ruční','Automatické','Smart','SUPLA / Wi-Fi']);
const operationTokens=new Set('intenzita tlak teplota cas doba provoz provozu cyklus cyklu pauza pulz pulzy mlzeni interval davka den denne hodina hodin hodiny h min s sekunda sekundy sekund procent procenta bar litry litr l lmin ml mlmin podil pokryti m m2 m3 rezim manualni automaticky automaticke trvani prestavka prutok spotreba voda vodni jednotka denni casovac'.split(' '));
const safeOperating=v=>{
  if(typeof v!=='string'||v.length>180||!/\d/.test(v)||!/^[\p{L}\d .,;:%°/×–+\-()[\]]+$/u.test(v))return '';
  const ascii=v.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const tokens=ascii.match(/[a-z]+/g)||[];
  return tokens.every(t=>operationTokens.has(t))?v.trim():'';
};
const count=v=>Number.isSafeInteger(v)&&v>0&&v<=100000?v:0;
const cleanVerified=v=>typeof v==='string'?v.replace(/[\x00-\x1f\x7f]/g,' ').replace(/\s+/g,' ').trim().slice(0,600):'';

function rowsFor(fields,verifiedRecipient) {
  // A product name and optional free-form verified summary must come from
  // server-approved input. Unverified addresses never receive raw messages.
  const rows=[];
  const add=(a,b)=>{if(b)rows.push([a,b])};
  add('Produkt',safeProduct(fields.product));
  add('Varianta',safeProduct(fields.variant));
  add('Typ požadavku',safeLabel(labels.requestType,fields.requestType));
  add('Služba',safeLabel(labels.service,fields.service));
  add('Typ projektu',safeLabel(labels.scope,fields.scope));
  const q=count(fields.quantity);
  if(q)add('Počet kusů',String(q)+' ks');
  add('Rozsah instalace',safeLabel(labels.installation,fields.installation));
  add('Přívod vody',safeLabel(labels.water,fields.water));
  add('Povrch',safeLabel(labels.surface,fields.surface));
  add('Ovládání',safeLabel(labels.control,fields.control)||(controlNames.has(fields.control)?fields.control:''));
  add('Provozní preference',safeOperating(fields.operating));
  if(fields.installationQuote===true)add('Nacenění instalace','Požadováno');
  if(fields.visualization===true)add('Vizualizace','Požadována');
  const n=count(fields.attachmentCount);
  if(n&&n<=3)add('Přílohy',String(n));
  if(verifiedRecipient===true)add('Vaše zadání',cleanVerified(fields.verifiedSummary));
  return rows;
}

const intro='děkujeme za Váš zájem o MLŽIDLA.cz. Vaše zadání jsme v pořádku přijali a nyní jej prověříme.';
const follow='Obvykle se Vám ozveme do 24 hodin s dalším postupem nebo doplňujícími otázkami.';
const disclaimer='Pokud si přejete cokoli doplnit, stačí odpovědět na tento e-mail. Potvrzení přijetí není cenovou nabídkou ani objednávkou.';
const mistaken='Pokud jste poptávku neodeslali, můžete tuto zprávu ignorovat.';

function renderHtml(reference,rows) {
  const B=RECEIPT_BRAND;
  const summary=rows.length?rows.map(([k,v],i)=>
    '<tr><td class="rowlabel" style="width:39%;padding:10px 8px 10px 0;'+(i<rows.length-1?'border-bottom:1px solid #dce8e8;':'')+'color:#526b72;vertical-align:top">'+esc(k)+'</td><td style="padding:10px 0;'+(i<rows.length-1?'border-bottom:1px solid #dce8e8;':'')+'font-weight:bold;overflow-wrap:anywhere;word-break:normal">'+esc(v)+'</td></tr>').join(''):
    '<tr><td style="padding:10px 0;color:#526b72">Vaše zadání bylo přijato. Podrobnosti společně upřesníme.</td></tr>';
  return '<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Potvrzení přijetí poptávky '+esc(reference)+'</title>'+
    '<style>@media only screen and (max-width:480px){.shell{padding:10px!important}.inner{padding:24px!important}.hero{font-size:29px!important}.label{font-size:11px!important}.rowlabel{width:44%!important}.brandlogo{width:155px!important}.brandtype{font-size:9px!important}.ftr{padding:24px!important}}a{color:#006c82}</style></head>'+
    '<body style="padding:0;margin:0;background:#eef3f3;color:#19363e;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;">'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3f3"><tr><td class="shell" align="center" style="padding:34px 18px">'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:660px;border:1px solid #dfe8e9;background:#fff"><tr><td style="background:#2bbfcf;height:5px;font-size:0;line-height:0">&nbsp;</td></tr>'+
    '<tr><td class="inner" style="padding:30px 38px 24px;background:#0d2d38"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'+
    '<td valign="middle"><img class="brandlogo" src="'+B.logo+'" alt="MLŽIDLA.cz by HolmTec" width="205" style="display:block;width:205px;max-width:100%;height:auto;border:0"></td>'+
    '<td align="right" valign="middle" class="brandtype" style="font-size:10px;font-weight:bold;letter-spacing:1.2px;color:#d7e9ed;text-transform:uppercase">Potvrzení<br>poptávky</td></tr></table></td></tr>'+
    '<tr><td class="inner" style="padding:30px 38px 35px"><div style="color:#006c82;font-size:11px;letter-spacing:1.6px;font-weight:bold;text-transform:uppercase;margin-bottom:12px">Přijato · '+esc(reference)+'</div>'+
    '<h1 class="hero" style="font-size:38px;line-height:1.14;letter-spacing:-.7px;font-weight:700;color:#0d2d38;margin:0 0 25px">Vaši poptávku<br>jsme přijali.</h1>'+
    '<p style="font-size:16px;line-height:1.65;color:#405961;margin:0 0 12px">Dobrý den,</p><p style="font-size:16px;line-height:1.65;color:#405961;margin:0 0 25px">'+intro+'</p>'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8f8;border:1px solid #dce8e8;border-radius:12px"><tr><td style="padding:20px"><div class="label" style="font-size:11px;letter-spacing:1.4px;font-weight:bold;text-transform:uppercase;color:#006c82;margin-bottom:10px">Souhrn Vaší poptávky</div>'+
    '<table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;line-height:1.4;color:#19363e;table-layout:fixed">'+summary+'</table></td></tr></table>'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border-left:4px solid #2bbfcf;background:#eef7f7"><tr><td style="padding:17px 18px"><div class="label" style="font-size:11px;letter-spacing:1.3px;font-weight:bold;text-transform:uppercase;color:#006c82;margin-bottom:8px">Co bude následovat</div><p style="font-size:15px;line-height:1.6;color:#19363e;margin:0">Obvykle se Vám ozveme <strong>do 24 hodin</strong> s dalším postupem nebo doplňujícími otázkami.</p></td></tr></table>'+
    '<p style="font-size:14px;line-height:1.7;color:#526b72;margin:24px 0 14px">'+disclaimer+'</p><p style="font-size:14px;line-height:1.6;color:#526b72;margin:0 0 28px">'+mistaken+'</p>'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #dfe8e9"><tr><td style="padding-top:22px"><div style="font-size:14px;line-height:1.5;color:#526b72;margin-bottom:10px">S pozdravem</div><div style="color:#0d2d38;font-size:19px;font-weight:bold;line-height:1.4">'+B.name+'</div><div style="font-size:13px;color:#526b72;line-height:1.5;margin:2px 0 10px">MLŽIDLA.cz by HolmTec</div><div style="font-size:14px;line-height:1.8"><a href="tel:'+B.phone.replaceAll(' ','')+'" style="text-decoration:none;color:#006c82">'+B.phone+'</a><br><a href="mailto:'+B.email+'" style="text-decoration:none;color:#006c82">'+B.email+'</a><br><a href="'+B.site+'" style="text-decoration:none;color:#006c82">mlzidla.cz</a></div><div style="font-size:15px;line-height:1.6;margin-top:18px;color:#0d2d38;font-weight:bold">'+B.secondName+'</div><a href="mailto:'+B.secondEmail+'" style="font-size:14px;color:#006c82;text-decoration:none">'+B.secondEmail+'</a></td></tr></table></td></tr>'+
    '<tr><td class="ftr" style="padding:22px 38px;background:#f5f8f8;border-top:1px solid #dfe8e9;color:#526b72;font-size:11px;line-height:1.7"><strong style="font-size:12px;color:#19363e">'+B.legal+'</strong><br>'+B.address+' · '+B.registration+'<br>'+B.register+'<br><a href="'+B.privacy+'" style="color:#006c82;text-decoration:underline">Ochrana osobních údajů</a> · <a href="mailto:'+B.privacyEmail+'" style="color:#006c82;text-decoration:underline">'+B.privacyEmail+'</a></td></tr></table></td></tr></table></body></html>';
}
function renderText(reference,rows) {
  const B=RECEIPT_BRAND;
  return ['Dobrý den,','',intro,'','SOUHRN VAŠÍ POPTÁVKY','Reference: '+reference,...(rows.length?rows.map(([k,v])=>k+': '+v):['Vaše zadání bylo přijato. Podrobnosti společně upřesníme.']),'',follow,'',disclaimer,mistaken,'','S pozdravem',B.name,'MLŽIDLA.cz by HolmTec',B.phone,B.email,B.site,'',B.secondName,B.secondEmail,'',B.legal,B.address,B.registration,B.register,'Ochrana osobních údajů: '+B.privacy,B.privacyEmail].join('\n');
}
function b64(text) {
  const bytes=new TextEncoder().encode(text);
  let binary='';
  for(const byte of bytes)binary+=String.fromCharCode(byte);
  return btoa(binary);
}
const wrap=s=>b64(s).match(/.{1,76}/g).join('\r\n');
const header=s=>'=?UTF-8?B?'+b64(s)+'?=';

// fields: server-approved product; enums installation/water/surface/scope/service;
// positive integer quantity/attachmentCount; strict true visualization/installationQuote;
// verifiedSummary only for a server-verified actual recipient. No arbitrary recipient.
export function buildCustomerReceipt({entity,id,to,fields={},verifiedRecipient=false}={}) {
  if(!['Poptavka','ContactInquiry'].includes(entity)||typeof id!=='string'||!/^[A-Za-z0-9_-]{1,80}$/.test(id))throw Error('invalid_receipt_identity');
  if(!validRecipient(to))throw Error('invalid_receipt_recipient');
  if(!fields||typeof fields!=='object'||Array.isArray(fields))throw Error('invalid_receipt_fields');
  const recipient=to.toLowerCase();
  const reference='P-'+id.replace(/[-_]/g,'').slice(0,8).toUpperCase();
  if(reference==='P-')throw Error('invalid_receipt_reference');
  const subject='MLŽIDLA.cz | Potvrzení přijetí poptávky '+reference;
  const rows=rowsFor(fields,verifiedRecipient);
  const html=renderHtml(reference,rows),text=renderText(reference,rows);
  const marker=entity+'-'+id;
  const messageId='<web-receipt-'+marker+'@mlzidla.cz>';
  const boundary='mlz-receipt-'+marker;
  const mime=['From: '+header('MLŽIDLA.cz by HolmTec')+' <'+BUSINESS_EMAIL+'>','Reply-To: '+BUSINESS_EMAIL,'To: '+recipient,'Message-ID: '+messageId,'Subject: '+header(subject),'MIME-Version: 1.0','Content-Type: multipart/alternative; boundary="'+boundary+'"','','--'+boundary,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',wrap(text),'--'+boundary,'Content-Type: text/html; charset=UTF-8','Content-Transfer-Encoding: base64','',wrap(html),'--'+boundary+'--',''].join('\r\n');
  const raw=b64(mime).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  return {subject,text,html,messageId,raw};
}
