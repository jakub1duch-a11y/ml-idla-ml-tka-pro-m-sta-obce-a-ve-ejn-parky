import { isProductMediaAllowed } from '@/lib/productMediaGuard';

const HERO_IMAGES = {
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

const IMAGE = /\.(avif|gif|jpe?g|png|webp)([?#]|$)/i;
// This Drive thumbnail has been verified to return a document instead of an image.
const brokenThumbnail = 'drive.google.com/thumbnail?id=1cJun_BHkZitfbOZjIdHxxRpnmovTDO0G';
const isImageUrl = (url) => typeof url === 'string' && !url.includes(brokenThumbnail) && !/^\/media\/(studio|products)\//.test(url) && (IMAGE.test(url) || /drive\.google\.com\/thumbnail/i.test(url));

function usable(product, url) {
  if (!isImageUrl(url) || !isProductMediaAllowed(product, url)) return false;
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
  const all = [...new Set([product.image_url, ...designs, ...gallery].filter((url) => usable(product, url)))];
  const scene = getProductPreview(product) || all[0] || '';
  return { scene, photos: all.filter((url) => url !== scene) };
}
// Společná atmosférická scéna pro řadu MRAK; nejde o technické zobrazení konkrétní varianty.
const MRAK_EVENING = Object.freeze({
  url: '/media/product-scenes/mrak-rodina-vecer-r02.webp',
  label: 'Řada MRAK za podvečerního světla · ilustrační vizualizace',
});
const APPROVED_EVENING_SCENES = Object.freeze({
  'mlzny-mrak-1414': MRAK_EVENING,
  'mlzny-mrak-1413': MRAK_EVENING,
  'mlzny-mrak-1480': MRAK_EVENING,
  'mlzny-mrak-2424': MRAK_EVENING,
});
export const getProductEveningScene = (slug) => APPROVED_EVENING_SCENES[slug] || null;
