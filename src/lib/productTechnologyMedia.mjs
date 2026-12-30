// Evidence-locked public media. A macro is not automatically an exact nozzle of a particular manufactured SKU.
export const GENERAL_NOZZLE = Object.freeze({url:'/media/optimized/7750acf57_mlzna-tryska-mlzidla.webp',label:'Ilustrační pohled na princip mlžení · konkrétní tryska dle provedení',kind:'principle',width:1024,height:1024});
export const NOZZLE_DETAILS = Object.freeze({'mlzny-mrak-1414':{url:'/media/reference-stills/r02/mrak-related-3.webp',label:'MRAK 1414 · skutečný záběr mlhy v zahradě; nejde o makro trysky',kind:'operation',width:1050,height:1400}});
export function getNozzleStory(product){if(product?.slug==='mlzici-tryska')return null;return NOZZLE_DETAILS[product?.slug]||GENERAL_NOZZLE;}
export const SMART_STORY = Object.freeze({url:'/media/optimized/f80b74fc4_ovladani_mlzitek_z_mobilu.webp',label:'Ilustrační ukázka SMART na jiném modelu · obrazovka nenahrazuje skutečné rozhraní',width:1448,height:1086});
export const AURA_MEDIA = Object.freeze({studio:'/media/aura-r03/AURA700_STUDIO_ORIGINAL_1024x1536.webp',operation:'/media/optimized/442982da0_mlzitkoaura-vysic.webp',operationLabel:'AURA · skutečný záběr závěsného provedení, bez přiřazení k AURA 700/900'});
