// R02: only inspected documentary sources. These are not generated images or model masters.
const IMG='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const VID='https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/';
export const JICIN_WIDE=Object.freeze({title:'BENDY · Valdštejnovo náměstí',video:VID+'ed1288c0990cf390d439c7a908c01eff_MLZ_R051_PUBLIC_JICIN_HERO_1920x1080_4s.webm',poster:IMG+'0266ce8f72acce3e582674b0609b7a0d_MLZ_R051_PUBLIC_JICIN_HERO_POSTER_1920x1080.webp',width:1920,height:1080});
export const TEEPEE_WIDE=Object.freeze({title:'TÝPÍ · Nové Město na Moravě',video:'https://media.base44.com/videos/public/6b335159cdd4d7d321eaeb67/58467289d3e9f2694c7cfb9165ba40d8_MLZ_TEEPEE_NMNM_2UHLY_1920x1080_WEB_R03.webm',poster:IMG+'4c70d7e5579aa9e8479ed3db61ff2901_MLZ_R052_PUBLIC_TEEPEE_POSTER_1920x1080.webp',width:1920,height:1080});
export const GARDEN_WIDE=Object.freeze({title:'BENDY a LINEA · rodinná zahrada',video:VID+'9c28ab18e66296c16721a184eb722415_MLZ_R053_BENDY_LINEA_REAL_GARDEN_1920x1080_WEB.webm',poster:IMG+'b13bbe24033ffb3d422e067bc62e7ff7_MLZ_R053_BENDY_LINEA_REAL_GARDEN_POSTER_1920x1080.webp',width:1920,height:1080});
export const LINEA_DETAIL=Object.freeze({wide:IMG+'c4e256eb3161397cf33ef5c1ab214cca_MLZ_R053_LINEA_REAL_DETAIL_1920x1080.webp',mobile:IMG+'54e30966e1d242a67b53d835624e8f60_MLZ_R053_LINEA_REAL_DETAIL_MOBILE_608x1080.webp'});
// Approved supplied product-design films. Exact family, not interchangeable SKU masters.
export const PRODUCT_DESIGN_FILMS=Object.freeze({
  'aura-mlzitko':Object.freeze({video:"https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/a39cb1a9bda082226b8718cef7461802_MLZ_R383_SCROLL_HERO_AURA_700_KOLMA_5trysek_16x9_30fps_VIZUALIZACE_NAVRH.mp4",poster:"https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/d32021d58f7bc7e5b7b12723bc61f010_MLZ_R383_AURA_700_KOLMA_5trysek_GastroTerasa_16x9_VIZUALIZACE_NAVRH.webp",width:1280,height:720,label:'AURA 700 · návrhová vizualizace gastro terasy'}),
  'mlzitko-bendy':Object.freeze({video:'/media/products/bendy-family/r388-den-soumrak-vizualizace.mp4',poster:'/media/products/bendy-family/r388-park-den-vizualizace.webp',width:1920,height:1080,label:'BENDY 76 · návrhová vizualizace den–soumrak'}),
  'mlzitko-steblo':Object.freeze({video:VID+'d7aba6ef718d90a865ef7ac3ad0ead0b_MLZIDLA_WEB_Hero_Loop_Desktop_16x9_10s_Tichy_R04_NAVRH.webm',poster:IMG+'d4c0d1f2ec7980787f1752b89275e627_MLZIDLA_WEB_Clanek_Animace_Smer_Vetru_16x9_R04_NAVRH_1_.jpg',width:1536,height:864,label:'STÉBLO 42 · filmová ilustrace principu mlžení, nikoli výrobní provedení'}),
});
export const getProductDesignFilm=slug=>PRODUCT_DESIGN_FILMS[slug]||null;
export const TEEPEE_PORTRAIT=IMG+'c7d00d643039c1927ab31e2f67d3ef00_MLZ_R052_PUBLIC_TEEPEE_MOBILE_608x1080.webp';
