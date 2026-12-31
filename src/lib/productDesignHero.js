// R37 – po vizuálním porovnání s hlavním katalogovým snímkem. Návrhové prostředí, nikdy MASTER ani realizace.
export const PRODUCT_DESIGN_HERO = Object.freeze({
  "mlzna-brana-steblo": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/900c9a30a88cb01936fc6841bf0ff2bd_STBLO_GATE.jpg",
  "mlzitko-volavka": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/09799a377_generated_image.png",
  "mlzitko-kvet-4": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/955d77db1_generated_image.png",
  "mlzitko-lizatko": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/2b28c3e80a4798de4a314116fe1ad8db_MLZ_LIZATKO_Park_Promenada_FHD_R042_NAVRH.webp",
  "y-armist-tr60": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/653a0f0c39904aac7aa4072efd65dc9f_MLZ_Y_ARMIST_TR60_Namesti_FHD_R043_NAVRH.webp",
  "y-armist-j70": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/9ebfecc07_generated_image.png",
  "mlzna-spirála": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/e02e0d4fc_generated_image.png"
});
export const getProductDesignHero = slug => Object.prototype.hasOwnProperty.call(PRODUCT_DESIGN_HERO,slug) ? PRODUCT_DESIGN_HERO[slug] : '';
export const isProductDesignPhoto = url => Object.values(PRODUCT_DESIGN_HERO).includes(url);