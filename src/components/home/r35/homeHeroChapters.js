import { HOME_FILM } from './homeFilmData.js';

// HEKR R02 — approved user-supplied silent family-level proposal films; no SKU or installation claim.
export const PROPOSAL_CHAPTERS=Object.freeze([
 {id:'ostrev',label:'OSTŘEV · návrhová vizualizace',title:'Mlha pod korunami.',description:'Mlžná socha jako součást městského parku.',wide:{video:"https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/75f7a6e70c8c39444c4e4e0b6e4b6877_MLZ_HERO_WEB_R01_04_OSTREV_Desktop_NAVRH_1920x1080.webm",poster:"https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/e3c42d789ce2bdb1b10bbc42572f92a4_MLZ_OSTREV_NAVRH_POSTER_DESKTOP_1920x1080_R02.webp",width:1920,height:1080,duration:6},tall:{video:"https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/ec7faf2bd0a3677a595b081d3a6c12a9_MLZ_HERO_WEB_R01_05_OSTREV_Mobile_NAVRH_1080x1920.webm",poster:"https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/442b2628e56ece66ad6e0a99d06d371f_MLZ_OSTREV_NAVRH_POSTER_MOBILE_1080x1920_R02.webp",width:1080,height:1920,duration:6}},
 {id:'gate',label:'GATE TUBE U · návrhová vizualizace',title:'Osvěžení v průchodu.',description:'Ilustrační pohled na mlžnou bránu v městském prostoru.',wide:{video:"https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/35a042b746c800672161b936cee9ed3f_MLZ_GATE_TUBE_U_NAVRH_1920x1080_2p75s_WEB_R02.webm",poster:"https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/84c9a3e1ce4b3dc1a6e390c9a531523c_MLZ_GATE_TUBE_U_NAVRH_POSTER_1920x1080_R02.webp",width:1920,height:1080,duration:2.75},contain:true},
]);
// HEKR HOME R03: improve opening composition while preserving real footage as its own chapter.
// Keep PROPOSAL_CHAPTERS stable for product detail consumers.
export const HOME_HERO_OPENING=PROPOSAL_CHAPTERS[0];
export const HOME_HERO_SECONDARY_CHAPTERS=Object.freeze([
 {id:'real',label:'MLŽIDLA · skutečný záběr',title:'Mlha v reálném prostoru.',description:'Mlžítka v provozu – skutečné záběry z realizací.',wide:{...HOME_FILM.wide,width:1920,height:1080},tall:{...HOME_FILM.tall,width:720,height:1280}},
 PROPOSAL_CHAPTERS[1],
]);
export const HOME_HERO_STOPS=Object.freeze([0,.27,.68,1]);
export function getHeroChapter(progress){
 const p=Math.min(1,Math.max(0,Number(progress)||0));
 const index=p<HOME_HERO_STOPS[1]?0:p<HOME_HERO_STOPS[2]?1:2;
 return {index,relative:Math.min(1,Math.max(0,(p-HOME_HERO_STOPS[index])/(HOME_HERO_STOPS[index+1]-HOME_HERO_STOPS[index])))};
}
export function proposalMedia(chapter,wide){return wide?chapter.wide:chapter.tall||chapter.wide;}
export function scrubTarget(progress,duration){return Math.max(0,Math.min(1,Number(progress)||0))*Math.max(0,duration-.05);}
