import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { getProductDesignHero } from '@/lib/productDesignHero';
import { JICIN_WIDE, TEEPEE_WIDE, GARDEN_WIDE, LINEA_DETAIL } from '@/lib/verifiedProductMotion';

const HERO_IMAGES = {
  'mlzitko-mrkev': 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/d80c3f786_8522c6430_mlzitko-mrkev-mesto-polna2.webp',
  'teepee': TEEPEE_WIDE.poster,
  'linea-mlzitko': LINEA_DETAIL.wide,
  'mlzitko-bendy': JICIN_WIDE.poster,
  'mlzitko-mrak': '/media/reference-stills/r02/siskova-confirmed.webp',
  'mlzny-mrak-1414': '/media/reference-stills/r02/mrak-related-1.webp',
  'mlzitko-steblo': '/media/optimized/486dbd1bb_mlzitko-steblo-katalog2.webp',
  'aura-mlzitko': '/media/optimized/3bd7f70e9_MlitkoAURA-zahradnimlzidlo.webp',
  'y-armist-tr60': '/media/optimized/3063e3653_MlzitkoY-ARMISTTR60_3.webp',
  'ostrev-city': 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/2b8874af0_aa648f3c2_ostev_foto_05.webp',
  'mlzitko-kapr': 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/41989ec0e_e4bd8d877_kapr-edraw.webp',
};
// Existing offer-derived designs for the family assembly (not SKU masters or installed projects).
const AVENUE_DESIGN_PHOTOS = Object.freeze(["https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7dc33255aee8e4fff84691aa205e18f8_linea-avenue-navrh-skolni-zahrada.webp","https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/59e4c0ca4314da714003357b5adfb0d1_linea-avenue-v13-navrh-sportovni-park-nadhled.webp","https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/fda772c3c87cfa4dce47fb8401208c58_linea-avenue-v13-navrh-sportovni-park-pohled.webp"]);
export function isAvenueDesignPhoto(url) {
  return AVENUE_DESIGN_PHOTOS.includes(url);
}

const REVIEWED_PRODUCT_IMAGES = {
  'mlzitko-mrkev': [
    'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/9387427a9_596fefdec_MlnsochaMRKEV-mstoPoln.webp',
    'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/dc31988c8_b18ee5397_mlznesochy---mlzutko---mestsky-vodni-prvek.webp',
  ],
  'teepee': [TEEPEE_WIDE.poster,
    'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp',
    'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1d68590463f681bd2a7c0db3c07e79f0_teepee-nmnm-mist.webp',
  ],
  'linea-mlzitko': [LINEA_DETAIL.wide, GARDEN_WIDE.poster],
  'mlzitko-bendy': [JICIN_WIDE.poster, GARDEN_WIDE.poster,'/media/reference-stills/r02/jicin-detail.webp','/media/reference-stills/r02/nemojov-detail.webp','https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp'],
  'mlzitko-mrak': ['/media/reference-stills/r02/siskova-zahrada.webp','/media/reference-stills/r02/siskova-detail.webp'],
  'mlzny-mrak-1414': ['/media/reference-stills/r02/mrak-1414-celek.webp','/media/reference-stills/r02/mrak-related-2.webp','/media/reference-stills/r02/mrak-related-3.webp'],
};
const IMAGE = /\.(avif|gif|jpe?g|png|webp)([?#]|$)/i;
const isImageUrl = (url) => typeof url === 'string' && !/^\/media\/(studio|products)\//.test(url) && (IMAGE.test(url) || /drive\.google\.com\/thumbnail/i.test(url));

function usable(product, url) {
  if (!isImageUrl(url) || !isProductMediaAllowed(product, url)) return false;
  // MRKEV: starší generovaný návrh se neukazuje, jen skutečné záběry z Polné.
  if (product.slug === 'mlzitko-mrkev' && /523484f2d/.test(url)) return false;
  if (['mlzitko-kapr', 'mlzitko-volavka'].includes(product.slug) &&
      /7f20e80e-d704|329b2a1b-647c|4cb1155f-000e|d790e0f10|hotel-volavka/i.test(url)) {
    return product.slug === 'mlzitko-volavka' && /hotel-volavka/i.test(url);
  }
  return true;
}

// Studiový náhled produktu pro karty: hlavní snímek, případně první použitelný snímek z galerie.
export function getProductPreview(product) {
  const mapped = HERO_IMAGES[product.slug];
  return (usable(product, mapped) ? mapped : '') || [product.image_url, ...(Array.isArray(product.gallery_urls) ? product.gallery_urls : [])].find(url => usable(product, url)) || '';
}

// R37.3: Jeden vizuálně zkontrolovaný hlavní produktový pohled podle přesného slugu.
// Kontextové hero a filmový příběh mají samostatnou mapu; katalogové karty je nemíchají.
const STUDIO_CARD_IMAGES = Object.freeze({
  "Linea-ce": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b68ca5282_linea-ce-70-studio-5-trysek.webp",
  "mlzny-mrak-1413": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1eb08641b_63249829_1792550648424291.jpg",
  "mlzny-mrak-1480": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/74108bfea_generated_image.png",
  "mlzny-mrak-2424": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/cf5ed1891_ef3414919_generated_image.webp",
  "mlzny-mrak-1414": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/fa2ac241c_dc68064bf_3ba1e6151_generated_image.webp",
  "mlzitko-kvet-4": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b4e9a1b77_mlzitko-kvet-5-list.png",
  "mlzitko-kruh": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/a9da04783_file_00000000232081f4958d35fbef2a8e2e.png",
  "mlzitko-mrkev": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/7700d7a2f_f1e369ccb_Brouennerezovmrkevvateliru.webp",
  "teepee": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/b1f25ad63_MlzitkoTeepee-trojnozka-mlzitko.png",
  "bendy-radius-l": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/2c4bb8774_e043e701e_file_00000000564881f49a8785028eed2841.webp",
  "bendy-radius-m": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/3a1989c1d_b6fd0b135_file_00000000ede481f4914fb4d80c173604.webp",
  "bendy-radius-s": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/cb6c3c0d4_69c22b375_file_00000000fb4c82469c90ac7d4b9f81c9.webp",
  "mlzitko-steblo": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/1a97d09ea_486dbd1bb_mlzitko-steblo-katalog2.webp",
  "ostrev-city": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/a4f3f6b43_generated_image.png",
  "linea-avenue": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/16850234c_e3e9b011c_generated_image.webp",
  "linea-CE-gate": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/39face80d_ab84deeba_generated_image.webp",
  "bendy-alej": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/631427cc4_f948bad15_generated_image.webp",
  "bendy-back-to-back": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/e28858738_8d9115025_BendyBack-to-Back00.webp",
  "mlzitko-2-stebla": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/4397e2de4_da36612c4_mlzitko-dve-stebla.webp",
  "mlzitko-volavka": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/a3fd9ac17_a65dc2f97_generated_image.webp",
  "mlzna-brana-steblo": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/7bb4ce199_84aad697d_Steblogate03.webp",
  "mlzici-tryska": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/36ffba389_a1b1dfcd9_generated_image.webp",
  "aura-mlzitko": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/79ce3655b_AURA700.jpg",
  "mlzna-brana-gate": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/5000e95c6_generated_image.png",
  "mlzitko-bendy": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/57644f7e8_BENDY60.png",
  "y-armist-tr60": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/7790503b7_3063e3653_MlzitkoY-ARMISTTR60_3.webp",
  "y-armist-j70": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/043acf176_93cd8ff63_MlzitkoY-ARMISTJ70_2.webp",
  "mlzna-spirála": "https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/0d5181cae_6ce3864ad_generated_image.webp",
  "linea-mlzitko": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/6b2343180_lineasloupovemlzitko.png",
  "mlzitko-lizatko": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef5cbd94_lizatkonahledovyobrazek.png"
});
const KAPR_DESIGN_CARD = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/188c3e509_generated_image.png';

export function getProductStudioPreview(product) {
  const studio = STUDIO_CARD_IMAGES[product.slug];
  if (usable(product, studio)) return { url: studio, kind: 'product' };
  // KAPR nemá nový ověřený čistý studiový master. Použijeme jen návrh, jasně označený.
  if (product.slug === 'mlzitko-kapr' && usable(product, KAPR_DESIGN_CARD)) {
    return { url: KAPR_DESIGN_CARD, kind: 'design' };
  }
  return { url: getProductPreview(product), kind: 'context' };
}

// Snímky pro produktovou stránku: scéna do úvodu a zbytek do prohlížeče snímků.
// R04.3: technical viewer no longer exposes the entire legacy raw gallery.
// Keep the exact catalog studio view and individually reviewed documentary assets.
export function getReviewedViewerPhotos(product) {
  const studio=getProductStudioPreview(product);
  const exact=studio.kind==='product'?[studio.url]:[];
  const extra=REVIEWED_PRODUCT_IMAGES[product.slug]||[];
  const design=product.slug==='linea-avenue'?AVENUE_DESIGN_PHOTOS:[];
  return [...new Set([...exact,...extra,...design].filter(url=>usable(product,url)))];
}
export function getProductPageMedia(product) {
  const gallery = Array.isArray(product.gallery_urls) ? product.gallery_urls : [];
  const designs = product.slug === 'linea-avenue' ? AVENUE_DESIGN_PHOTOS : [];
  const all = [...new Set([...(REVIEWED_PRODUCT_IMAGES[product.slug] || []), product.image_url, ...designs, ...gallery].filter((url) => usable(product, url)))];
  const design = getProductDesignHero(product.slug);
  const actual = getProductPreview(product) || all[0] || '';
  const scene = usable(product, design) ? design : actual;
  // Původní produktový pohled zachováme jako další snímek, i když má návrhový hero.
  return { scene, photos: [...new Set([actual, ...all].filter(Boolean))].filter((url) => url !== scene) };
}