import {AURA_MEDIA,BENDY_NOZZLE} from './productTechnologyMedia.mjs';
import {JICIN_WIDE,GARDEN_WIDE} from './verifiedProductMotion.js';
import {getVariantMedia} from './productVariantMedia.mjs';

// R01: 31 visible catalogue candidates, all individually visually inspected from the existing sources.
// A catalogue illustration is not manufacturing CAD or proof of installation.
export const PORTFOLIO_PRIMARY = Object.freeze({
  "Linea-ce": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b68ca5282_linea-ce-70-studio-5-trysek.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzny-mrak-1413": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1eb08641b_63249829_1792550648424291.jpg",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzny-mrak-1480": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/74108bfea_generated_image.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzny-mrak-2424": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/cf5ed1891_ef3414919_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzny-mrak-1414": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/fa2ac241c_dc68064bf_3ba1e6151_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-kvet-4": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b4e9a1b77_mlzitko-kvet-5-list.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-kruh": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/a9da04783_file_00000000232081f4958d35fbef2a8e2e.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-mrkev": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/7700d7a2f_f1e369ccb_Brouennerezovmrkevvateliru.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "teepee": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b1f25ad63_MlzitkoTeepee-trojnozka-mlzitko.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "bendy-radius-l": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/2c4bb8774_e043e701e_file_00000000564881f49a8785028eed2841.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "bendy-radius-m": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/3a1989c1d_b6fd0b135_file_00000000ede481f4914fb4d80c173604.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "bendy-radius-s": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/cb6c3c0d4_69c22b375_file_00000000fb4c82469c90ac7d4b9f81c9.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-steblo": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/1a97d09ea_486dbd1bb_mlzitko-steblo-katalog2.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "linea-avenue": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/16850234c_e3e9b011c_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "linea-CE-gate": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/39face80d_ab84deeba_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "bendy-alej": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/631427cc4_f948bad15_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "bendy-back-to-back": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/e28858738_8d9115025_BendyBack-to-Back00.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-2-stebla": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/4397e2de4_da36612c4_mlzitko-dve-stebla.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-volavka": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/a3fd9ac17_a65dc2f97_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzna-brana-steblo": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/7bb4ce199_84aad697d_Steblogate03.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzici-tryska": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/36ffba389_a1b1dfcd9_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "aura-mlzitko": {
    "url": AURA_MEDIA.studio,
    "kind": "studio",
    "label": "AURA 700 · ověřený katalogový pohled",
    "caption": "Tento katalogový snímek není AURA 900; závěsné provedení má samostatný snímek."
  },
  "mlzna-brana-gate": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/5000e95c6_generated_image.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-bendy": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/57644f7e8_BENDY60.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "y-armist-tr60": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/7790503b7_3063e3653_MlzitkoY-ARMISTTR60_3.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "y-armist-j70": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/043acf176_93cd8ff63_MlzitkoY-ARMISTJ70_2.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzna-spirála": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/0d5181cae_6ce3864ad_generated_image.webp",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "linea-mlzitko": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/6b2343180_lineasloupovemlzitko.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-lizatko": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef5cbd94_lizatkonahledovyobrazek.png",
    "kind": "studio",
    "label": "Katalogový produktový náhled"
  },
  "mlzitko-kapr": {
    "url": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/188c3e509_generated_image.png",
    "kind": "design",
    "label": "Návrhová vizualizace"
  },
  "ostrev-city": {
    "url": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/2b8874af0_aa648f3c2_ostev_foto_05.webp",
    "kind": "context",
    "label": "Kontextový náhled"
  }
});
export const EXTRA_PRODUCT_PORTFOLIO=Object.freeze({'mlzitko-mrkev':[
{url:'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/9387427a9_596fefdec_MlnsochaMRKEV-mstoPoln.webp',kind:'reviewed',group:'photo',label:'MRKEV · Polná, záběr z dosavadních podkladů',caption:'Fotografie z produktových podkladů. Viditelné příčky se liší od pracovního STEP; nejde o doklad jeho revize.'},
{url:'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/dc31988c8_b18ee5397_mlznesochy---mlzutko---mestsky-vodni-prvek.webp',kind:'reviewed',group:'photo',label:'MRKEV · Polná, celek v prostoru',caption:'Záběr z produktových podkladů; přesnou výrobní revizi nepotvrzuje.'}],'mlzitko-bendy':[{...BENDY_NOZZLE,kind:'reviewed'},{url:JICIN_WIDE.poster,kind:'reviewed',group:'photo',label:'BENDY · Valdštejnovo náměstí',caption:'Skutečný záběr z Jičína, nikoli potvrzení konkrétní průměrové varianty.'},{url:GARDEN_WIDE.poster,kind:'reviewed',group:'photo',label:'BENDY + LINEA · zahrada',caption:'Skutečný záběr společné realizace obou řad.'}],'aura-mlzitko':[{url:AURA_MEDIA.operation,kind:'reviewed',label:AURA_MEDIA.operationLabel,caption:'Provoz závěsného provedení; nejedná se o studiový snímek 700 nebo 900.'}],'mlzitko-kruh':[{url:'/media/portfolio-r01/kruh-namesti-navrh.webp',kind:'design',label:'KRUH v městském prostoru · návrhová vizualizace',caption:'Ilustrační návrh umístění, nikoli dokončená realizace.'}]});
export const getPortfolioPrimary = product => PORTFOLIO_PRIMARY[product?.slug] || null;
export const getPortfolioEntries = (product, reviewed=[], isDesign=()=>false) => {
 const primary=getPortfolioPrimary(product);const extras=product?.slug==='teepee'?[{url:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp',kind:'reviewed',group:'photo',label:'TEEPEE · skutečná realizace v Novém Městě na Moravě',caption:'Čelní pohled ze skutečného provozu; průměrová varianta se tím nepotvrzuje.'},{url:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1d68590463f681bd2a7c0db3c07e79f0_teepee-nmnm-mist.webp',kind:'reviewed',group:'photo',label:'TEEPEE · skutečné mlžení',caption:'Nové Město na Moravě; fotografie provozu řady, nikoli technický doklad konkrétní varianty.'}]:(EXTRA_PRODUCT_PORTFOLIO[product?.slug]||[]);
 const items=[primary,...extras,...reviewed.filter(url=>product?.slug!=='teepee'&&url&&url!==primary?.url&&!/(patka|flange|zemni-vrut|kotvici)/i.test(url)).slice(0,5).map(url=>isDesign(url)?({url,kind:'design',label:'Návrhová vizualizace',caption:'Ilustrační návrh umístění a konfigurace; nejde o doloženou realizaci.'}):({url,kind:'reviewed',label:'Další produktový pohled',caption:'Pohled vybraný z dosavadních produktových podkladů; přesné provedení dle varianty.'}))].filter(Boolean);
 const seen=new Set();return items.filter(item=>{if(seen.has(item.url))return false;seen.add(item.url);return true;});
};

// Only explicitly documented source types may be labelled photographic or 3D evidence.
export const PORTFOLIO_GROUP_LABELS=Object.freeze({all:'Vše',studio:'Studio a 3D',photo:'Fotografie realizace',design:'Návrhové vizualizace',other:'Další pohledy'});
export const getPortfolioMediaGroup=item=>item?.group==='photo'?'photo':item?.kind==='studio'||item?.kind==='render'?'studio':item?.kind==='design'?'design':'other';
export function getPortfolioGroups(entries){return ['all','studio','photo','design','other'].filter(g=>g==='all'||entries.some(item=>getPortfolioMediaGroup(item)===g));}
export function filterPortfolioEntries(entries,group){return group==='all'?entries:entries.filter(item=>getPortfolioMediaGroup(item)===group);}

// Explicitly separate exact-selected variant render from general family evidence.
export function selectedPortfolioEntries(product,variant,entries){
 const rows=Array.isArray(product?.variants)?product.variants.filter(v=>v?.name):[];
 if(!variant||!rows.some(v=>v.name===variant))return entries;
 const exact=getVariantMedia(product,{name:variant});
 const general=entries.filter(item=>item.kind!=='studio'&&item.kind!=='render'&&item.url!==exact?.url)
   .map(item=>({...item,caption:(item.caption||item.label)+' · Podklad produktové řady, nikoli doklad zvolené varianty.'}));
 return exact?.url?[{...exact,kind:exact.kind==='design'?'design':'studio',label:variant+' · '+(exact.kind==='design'?'návrhový pohled':'katalogový pohled vybrané varianty'),caption:'Platí pro vybrané provedení; nejedná se o výrobní MASTER.'},...general]:general;
}
