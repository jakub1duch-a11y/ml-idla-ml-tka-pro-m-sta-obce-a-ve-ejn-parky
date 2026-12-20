import { isProductMediaAllowed } from '@/lib/productMediaGuard';

const IMAGE = /\.(avif|gif|jpe?g|png|webp)([?#]|$)/i;
// This Drive thumbnail has been verified to return a document instead of an image.
const brokenThumbnail = 'drive.google.com/thumbnail?id=1cJun_BHkZitfbOZjIdHxxRpnmovTDO0G';
const isImageUrl = (url) => typeof url === 'string' && !url.includes(brokenThumbnail) && !/^\/media\/(studio|products)\//.test(url) && (IMAGE.test(url) || /drive\.google\.com\/thumbnail/i.test(url));

// Studiový náhled produktu pro karty: hlavní snímek, případně první použitelný snímek z galerie.
export function getProductPreview(product) {
  return [product.image_url, ...(Array.isArray(product.gallery_urls) ? product.gallery_urls : [])].find(isImageUrl) || '';
}

// Snímky pro produktovou stránku: scéna do úvodu a zbytek do prohlížeče snímků.
export function getProductPageMedia(product) {
  const gallery = Array.isArray(product.gallery_urls) ? product.gallery_urls : [];
  const all = [...new Set([product.image_url, ...gallery].filter((url) => isImageUrl(url) && isProductMediaAllowed(product, url, product.name)))];
  const scene = isImageUrl(product.hero_background_url)
    ? product.hero_background_url
    : all.find((url) => url !== product.image_url) || all[0] || '';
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
