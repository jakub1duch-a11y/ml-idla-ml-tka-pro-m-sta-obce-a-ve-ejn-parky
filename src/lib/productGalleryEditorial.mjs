import { getProductInspirations } from './productInspiration.mjs';
import { JICIN_WIDE, TEEPEE_WIDE, GARDEN_WIDE, LINEA_DETAIL, TEEPEE_PORTRAIT } from './verifiedProductMotion.js';

// R04.3: exact product assignment only. New scenes checked against catalogue;
// a proposal scene must not be used as evidence of a completed installation.
const photo=(url,label,extra={})=>({kind:'image',url,label,...extra});
const film=(clip,label,extra={})=>({kind:'video',url:clip.video,poster:clip.poster,label,width:1920,height:1080,...extra});
const NEW = Object.freeze({
  'mlzitko-lizatko':[photo('https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/2b28c3e80a4798de4a314116fe1ad8db_MLZ_LIZATKO_Park_Promenada_FHD_R042_NAVRH.webp','LÍZÁTKO · ilustrační vizualizace, konfigurace dle technických údajů',{environment:'promenada',width:1920,height:1080,source:'Gemini R03, ilustrační vizualizace – konfigurace dle technických údajů'})],
  'y-armist-tr60':[photo('https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/653a0f0c39904aac7aa4072efd65dc9f_MLZ_Y_ARMIST_TR60_Namesti_FHD_R043_NAVRH.webp','Y-ARMIST TR60 · ilustrační vizualizace, konfigurace dle technických údajů',{environment:'namesti',width:1920,height:1080,source:'Gemini R04, ilustrační vizualizace – konfigurace dle technických údajů'})],
});
const REAL=Object.freeze({
  'mlzitko-bendy':[film(JICIN_WIDE,'BENDY · Valdštejnovo náměstí'),photo(GARDEN_WIDE.poster,'BENDY + LINEA · zahrada',{environment:'rezidencni_zahrada',width:1920,height:1080})],
  'linea-mlzitko':[film(GARDEN_WIDE,'BENDY + LINEA · zahrada'),photo(LINEA_DETAIL.wide,'LINEA · skutečný detail řady, varianta nepotvrzena',{mobileUrl:LINEA_DETAIL.mobile,width:1920,height:1080})],
  'teepee':[film(TEEPEE_WIDE,'TEEPEE · Nové Město na Moravě',{mobilePoster:TEEPEE_PORTRAIT})],
  'mlzny-mrak-1414':[photo('/media/reference-stills/r02/mrak-related-1.webp','MRAK 1414 · zahradní realizace'),photo('/media/reference-stills/r02/mrak-related-2.webp','MRAK 1414 · tvar mezi stromy'),photo('/media/reference-stills/r02/mrak-related-3.webp','MRAK 1414 · detail mlhy')],
});
const urlKey=u=>String(u||'').replace(/[?#].*$/,'');
export function getUnifiedProductGallery(slug, mediaFiles, verifiedStudio) {
  const prior=getProductInspirations(slug,mediaFiles);
  const primary=[...(NEW[slug]||[]),...(REAL[slug]||[])];
  const seen=new Set(), items=[];
  for(const entry of [...primary,...prior]){
    if(!entry?.url || seen.has(urlKey(entry.url)) || /patka|patek|flange|zemni[-_ ]vrut|kotvicich[-_ ]patek/i.test([entry.url,entry.label,entry.title].filter(Boolean).join(' ')))continue;
    seen.add(urlKey(entry.url));items.push(entry);
  }
  // Existing studio source is a safe fallback only when it is marked as a studio
  // image of this exact SKU; not a different member of the family.
  if(!items.length && verifiedStudio?.url && verifiedStudio.kind==='product') {
    items.push(photo(verifiedStudio.url,'Studiový pohled na produkt',{detail:true}));
  }
  return items;
}
export { NEW as NEW_GALLERY_SCENES };
