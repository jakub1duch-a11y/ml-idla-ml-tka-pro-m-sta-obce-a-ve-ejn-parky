import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { getProductDesignHero } from '@/lib/productDesignHero';

const HERO_IMAGES = {
  'mlzitko-mrkev': 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/d80c3f786_8522c6430_mlzitko-mrkev-mesto-polna2.webp',
  'teepee': 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/8166931455be092d9c176d38dcfc3884_teepee-nmnm-side.webp',
  'mlzitko-bendy': '/media/reference-stills/r02/jicin-namesti.webp',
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
  'teepee': [
    'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp',
    'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1d68590463f681bd2a7c0db3c07e79f0_teepee-nmnm-mist.webp',
  ],
  'mlzitko-bendy': ['/media/reference-stills/r02/jicin-detail.webp','/media/reference-stills/r02/nemojov-detail.webp','https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp'],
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

// Snímky pro produktovou stránku: scéna do úvodu a zbytek do prohlížeče snímků.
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