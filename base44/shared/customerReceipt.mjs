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

const HOLMTEC_LOGO_CID='holmtec-r06-logo@mlzidla.cz';
// 500x123 PNG rasterized from the approved original R06 horizontal-light SVG
// (Drive source 1rsIyLOsPqJr4PijKm3fVxqmtZPf0-bo0), never redrawn.
const HOLMTEC_LOGO_PNG_B64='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';
const labels = Object.freeze({
  spaceType:Object.freeze({garden:'Zahrada / terasa',park:'Park / veřejná zeleň',square:'Náměstí / městský prostor',playground:'Hřiště / sportoviště',school:'Škola / školka',restaurant:'Restaurace / hotel',zoo:'Zoo / volnočasový areál',industrial:'Firemní / průmyslový prostor',other:'Jiný prostor',unsure:'Ještě nevím'}),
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
const safePerson=v=>typeof v==='string'&&v.length<=120&&!/[<>@:/\\\r\n]/.test(v)?v.trim():'';
const safePhone=v=>typeof v==='string'&&/^[+\d ()-]{6,30}$/.test(v)&&v.replace(/\D/g,'').length>=6?v.trim():'';
const safeAttachment=v=>typeof v==='string'&&v.length<=90&&/^[\p{L}\p{N}][\p{L}\p{N} ._()–-]*\.(?:png|jpe?g|webp|heic|gif)$/iu.test(v)&&!v.includes('..')?v:'';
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
  add('Typ prostoru',safeLabel(labels.spaceType,fields.spaceType));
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
  const photos=count(fields.photoCount);
  if(photos&&photos<=n&&photos<=3)add('Fotografie',String(photos));
  if(verifiedRecipient===true&&n&&n<=3&&Array.isArray(fields.verifiedAttachmentNames)) {
    const names=fields.verifiedAttachmentNames.slice(0,n).map(safeAttachment).filter(Boolean);
    if(names.length)add('Názvy fotografií',names.join(', '));
  }
  if(verifiedRecipient===true)add('Vaše zadání',cleanVerified(fields.verifiedSummary));
  return rows;
}

const intro='děkujeme za Váš zájem o MLŽIDLA.cz. Vaše zadání jsme v pořádku přijali a nyní jej prověříme.';
const follow='Obvykle se Vám ozveme do 24 hodin s dalším postupem nebo doplňujícími otázkami.';
const disclaimer='Pokud si přejete cokoli doplnit, stačí odpovědět na tento e-mail. Potvrzení přijetí není cenovou nabídkou ani objednávkou.';
const mistaken='Pokud jste poptávku neodeslali, můžete tuto zprávu ignorovat.';

function contactRowsFor(fields,verifiedRecipient,recipient) {
  if(verifiedRecipient!==true)return [];
  const rows=[];
  const add=(a,b)=>{if(b)rows.push([a,b])};
  add('Jméno',safePerson(fields.verifiedName));
  add('Organizace',safePerson(fields.verifiedCompany));
  if(validRecipient(fields.verifiedEmail)&&fields.verifiedEmail.toLowerCase()===recipient)add('E-mail',recipient);
  add('Telefon',safePhone(fields.verifiedPhone));
  return rows;
}
function renderHtml(reference,rows,contactRows) {
  const B=RECEIPT_BRAND;
  const summary=rows.length?rows.map(([k,v],i)=>
    '<tr><td class="rowlabel" style="width:39%;padding:10px 8px 10px 0;'+(i<rows.length-1?'border-bottom:1px solid #dce8e8;':'')+'color:#526b72;vertical-align:top">'+esc(k)+'</td><td style="padding:10px 0;'+(i<rows.length-1?'border-bottom:1px solid #dce8e8;':'')+'font-weight:bold;overflow-wrap:anywhere;word-break:normal">'+esc(v)+'</td></tr>').join(''):
    '<tr><td style="padding:10px 0;color:#526b72">Vaše zadání bylo přijato. Podrobnosti společně upřesníme.</td></tr>';
  const contact=contactRows.length?contactRows.map(([k,v])=>'<div style="font-size:14px;line-height:1.7;color:#19363e;overflow-wrap:anywhere"><strong>'+esc(k)+':</strong> '+esc(v)+'</div>').join(''):'<div style="font-size:14px;color:#526b72">Kontaktní údaje jsou evidované.</div>';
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
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;border:1px solid #dce8e8;background:#f4f8f8;border-radius:12px"><tr><td style="padding:20px"><div style="font-size:11px;letter-spacing:1.4px;font-weight:bold;text-transform:uppercase;color:#006c82;margin-bottom:12px">Kontaktní údaje</div>'+contact+'</td></tr></table>'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border-left:4px solid #2bbfcf;background:#eef7f7"><tr><td style="padding:17px 18px"><div class="label" style="font-size:11px;letter-spacing:1.3px;font-weight:bold;text-transform:uppercase;color:#006c82;margin-bottom:8px">Co bude následovat</div><p style="font-size:15px;line-height:1.6;color:#19363e;margin:0">Obvykle se Vám ozveme <strong>do 24 hodin</strong> s dalším postupem nebo doplňujícími otázkami.</p></td></tr></table>'+
    '<p style="font-size:14px;line-height:1.7;color:#526b72;margin:24px 0 14px">'+disclaimer+'</p><p style="font-size:14px;line-height:1.6;color:#526b72;margin:0 0 28px">'+mistaken+'</p>'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #dfe8e9"><tr><td style="padding-top:22px"><div style="font-size:14px;line-height:1.5;color:#526b72;margin-bottom:10px">S pozdravem</div><div style="color:#0d2d38;font-size:19px;font-weight:bold;line-height:1.4">'+B.name+'</div><div style="font-size:13px;color:#526b72;line-height:1.5;margin:2px 0 10px">MLŽIDLA.cz by HolmTec</div><div style="font-size:14px;line-height:1.8"><a href="tel:'+B.phone.replaceAll(' ','')+'" style="text-decoration:none;color:#006c82">'+B.phone+'</a><br><a href="mailto:'+B.email+'" style="text-decoration:none;color:#006c82">'+B.email+'</a><br><a href="'+B.site+'" style="text-decoration:none;color:#006c82">mlzidla.cz</a></div><div style="font-size:15px;line-height:1.6;margin-top:18px;color:#0d2d38;font-weight:bold">'+B.secondName+'</div><a href="mailto:'+B.secondEmail+'" style="font-size:14px;color:#006c82;text-decoration:none">'+B.secondEmail+'</a></td></tr></table></td></tr>'+
    '<tr><td class="ftr" style="padding:22px 38px;background:#f5f8f8;border-top:1px solid #dfe8e9;color:#526b72;font-size:11px;line-height:1.7"><img src="cid:'+HOLMTEC_LOGO_CID+'" width="150" alt="HolmTec" style="display:block;width:150px;height:auto;margin-bottom:12px;border:0"><strong style="font-size:12px;color:#19363e">'+B.legal+'</strong><br>'+B.address+' · '+B.registration+'<br>'+B.register+'<br><a href="'+B.privacy+'" style="color:#006c82;text-decoration:underline">Ochrana osobních údajů</a> · <a href="mailto:'+B.privacyEmail+'" style="color:#006c82;text-decoration:underline">'+B.privacyEmail+'</a></td></tr></table></td></tr></table></body></html>';
}
function renderText(reference,rows,contactRows) {
  const B=RECEIPT_BRAND;
  return ['Dobrý den,','',intro,'','SOUHRN VAŠÍ POPTÁVKY','Reference: '+reference,...(rows.length?rows.map(([k,v])=>k+': '+v):['Vaše zadání bylo přijato. Podrobnosti společně upřesníme.']),'','KONTAKTNÍ ÚDAJE',...(contactRows.length?contactRows.map(([k,v])=>k+': '+v):['Kontaktní údaje jsou evidované.']),'',follow,'',disclaimer,mistaken,'','S pozdravem',B.name,'MLŽIDLA.cz by HolmTec',B.phone,B.email,B.site,'',B.secondName,B.secondEmail,'',B.legal,B.address,B.registration,B.register,'Ochrana osobních údajů: '+B.privacy,B.privacyEmail].join('\n');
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
  const contactRows=contactRowsFor(fields,verifiedRecipient,recipient);
  const html=renderHtml(reference,rows,contactRows),text=renderText(reference,rows,contactRows);
  const marker=entity+'-'+id;
  const messageId='<web-receipt-'+marker+'@mlzidla.cz>';
  const boundary='mlz-receipt-'+marker;
  const related=boundary+'-related';
  const mime=['From: '+header('MLŽIDLA.cz by HolmTec')+' <'+BUSINESS_EMAIL+'>','Reply-To: '+BUSINESS_EMAIL,'To: '+recipient,'Message-ID: '+messageId,'Subject: '+header(subject),'MIME-Version: 1.0','Content-Type: multipart/alternative; boundary="'+boundary+'"','','--'+boundary,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',wrap(text),'--'+boundary,'Content-Type: multipart/related; boundary="'+related+'"; type="text/html"','','--'+related,'Content-Type: text/html; charset=UTF-8','Content-Transfer-Encoding: base64','',wrap(html),'--'+related,'Content-Type: image/png; name="holmtec-r06.png"','Content-Transfer-Encoding: base64','Content-ID: <'+HOLMTEC_LOGO_CID+'>','Content-Disposition: inline; filename="holmtec-r06.png"','',HOLMTEC_LOGO_PNG_B64.match(/.{1,76}/g).join('\r\n'),'--'+related+'--','--'+boundary+'--',''].join('\r\n');
  const raw=b64(mime).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  return {subject,text,html,messageId,raw};
}
