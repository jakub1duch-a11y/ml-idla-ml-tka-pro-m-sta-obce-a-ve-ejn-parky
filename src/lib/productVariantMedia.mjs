import {AURA_MEDIA} from './productTechnologyMedia.mjs';
import { isProductMediaAllowed } from './productMediaGuard.js';

const CDN='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const exact=Object.freeze({
  'mlzitko-bendy':{
    'BENDY_60':{url:CDN+'57644f7e8_BENDY60.png',kind:'catalog'}
  },
  'aura-mlzitko':{'AURA 700':{url:AURA_MEDIA.studio,kind:'catalog'}},
  'y-armist-tr60':{'Y-ARMIST TR60':{url:'/media/optimized/3063e3653_MlzitkoY-ARMISTTR60_3.webp',kind:'catalog'}},
  'y-armist-j70':{'Y-ARMIST HR70':{url:'/media/optimized/93cd8ff63_MlzitkoY-ARMISTJ70_2.webp',kind:'catalog'}},
});
const labels={
  'BENDY_60':'BENDY 60 – zahradní',
  'BENDY_76':'BENDY 76 – městské'
};
const pending=()=>({url:'',kind:'pending'});
// MASTER audit R01: these variants have no independently proven separate source.
const MISSING_EXACT=Object.freeze({
 'aura-mlzitko':['AURA 900'],'teepee':['TEEPEE_60'],'mlzitko-bendy':['BENDY_76'],
 'linea-mlzitko':['LINEA TR 50','LINEA TR 60','LINEA TR 76','LINEA JA 70'],
 'mlzitko-volavka':['VOLAVKA Gigantea','Gigantea']
});
const variantKey=v=>String(v||'').trim().toUpperCase().replace(/[_-]+/g,' ').replace(/\s+/g,' ');
export function isMissingExactVariant(slug,name){return (MISSING_EXACT[slug]||[]).some(v=>variantKey(v)===variantKey(name));}

const rows=product=>Array.isArray(product?.variants)?product.variants.filter(v=>typeof v?.name==='string'&&v.name.trim()):[];
const safeImage=url=>{
  if(typeof url!=='string'||! /\.(avif|gif|jpe?g|png|webp)(?:[?#].*)?$/i.test(url)) return false;
  if(/^\/media\/[\w./%-]+(?:[?#].*)?$/i.test(url) && !url.includes('..')) return true;
  try {
    const u=new URL(url);
    return u.protocol==='https:' && ((u.hostname==='media.base44.com' && /^\/images\/public\//.test(u.pathname))||(u.hostname==='base44.app' && /^\/api\/apps\/[\w]+\/files\/mp\/public\//.test(u.pathname)));
  } catch{return false}
};

export function getVariantRecords(product,legacyLabels=[]) {
  // Presentation labels can differ; values always remain the actual catalogue names.
  const source=rows(product), seen=new Set();
  return source.filter(v=>{if(seen.has(v.name))return false;seen.add(v.name);return true;}).map(v=>({...v,label:legacyLabels.includes(labels[v.name])?labels[v.name]:(labels[v.name]||v.name)}));
}

export function getVariantMedia(product,variant) {
  const all=rows(product);
  const current=all.find(v=>v.name===variant?.name);
  if(!current)return pending();
  const verified=exact[product.slug]?.[current.name];
  if(verified)return {...verified};
  if(isMissingExactVariant(product.slug,current.name))return pending();
  const url=current.image_url;
  if (typeof url==='string' && /r388|r383|r042|r043|d7aba6ef|d4c0d1f2/i.test(url)) return pending();
  if(safeImage(url)&&all.filter(v=>v.image_url===url).length===1&&isProductMediaAllowed(product,url)){
    // Explicit, unique attachment from the catalogue variant; never use the parent image or family gallery.
    return {url,kind:'catalog'};
  }
  return pending();
}

export function getArmistProfiles(slug) {
  const specs=[
    {slug:'y-armist-tr60',name:'Y-ARMIST TR60',label:'TUBE · kulatá trubka',profile:'TR60x2'},
    {slug:'y-armist-j70',name:'Y-ARMIST HR70',label:'JEKL · hranatý profil',profile:'4HR TR 70x70x3'}
  ];
  if(!specs.some(x=>x.slug===slug))return [];
  return specs.map(x=>({...x,...exact[x.slug][x.name],current:x.slug===slug}));
}
