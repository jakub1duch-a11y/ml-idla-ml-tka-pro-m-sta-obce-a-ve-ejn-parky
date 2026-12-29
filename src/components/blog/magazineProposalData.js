// Existing MLŽIDLA public proposal assets only. Proposal labels, not SKU/production geometry.
// Reviewed 2026-12-29: public MediaFile mirror ∩ approved VisualizationAsset, no customer inquiry/offer linkage.
// BENDY first item is the existing reviewed R38.8 design poster (not prior mismatched Y-looking candidate).
export const MAGAZINE_PROPOSALS = Object.freeze([
  {
    "src": "/media/products/bendy-family/r388-park-den-vizualizace.webp",
    "slug": "mlzitko-bendy",
    "name": "BENDY",
    "environment": "Park",
    "proof": "R38.8 – existující ověřený návrhový film/poster"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/bbbef0d26_generated_image.png",
    "slug": "teepee",
    "name": "TEEPEE",
    "environment": "Promenáda",
    "proof": "6af72c4163b4651ca6521bcb"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/522aedc69_generated_image.png",
    "slug": "mlzitko-steblo",
    "name": "STÉBLO",
    "environment": "Městský park",
    "proof": "6af73bea77f0ebbd3f167081"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/c84f50637_generated_image.png",
    "slug": "linea-mlzitko",
    "name": "LINEA",
    "environment": "Městský park",
    "proof": "6af73ba9637ebbbb0b406e3c"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/0831b2659_generated_image.png",
    "slug": "mlzny-mrak-1414",
    "name": "MRAK",
    "environment": "Městský park",
    "proof": "6af73c162c6b479d44e0c05a"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/767ccaa2f_generated_image.png",
    "slug": "mlzitko-kruh",
    "name": "KRUH",
    "environment": "Městský park",
    "proof": "6af73b99cc15aa6b6dd0a832"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/64b0b5076_generated_image.png",
    "slug": "aura-mlzitko",
    "name": "AURA",
    "environment": "Městský park",
    "proof": "6af73be19997e811a33a1167"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/a73c100e9_generated_image.png",
    "slug": "ostrev-city",
    "name": "OSTŘEV",
    "environment": "Městský park",
    "proof": "6af069df50b360ea9e49f47f"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1ba0e89f1_generated_image.png",
    "slug": "mlzitko-lizatko",
    "name": "LÍZÁTKO",
    "environment": "Městský park",
    "proof": "6af73bce07c9840139072dca"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/c919e027b_generated_image.png",
    "slug": "y-armist-tr60",
    "name": "Y-ARMIST",
    "environment": "Městský park",
    "proof": "6af73bf591bb936b019d57e7"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/e02e0d4fc_generated_image.png",
    "slug": "mlzna-spirála",
    "name": "SPIRÁLA",
    "environment": "Městský park",
    "proof": "6af06a69e0811348db826d5c"
  },
  {
    "src": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/c3ef52279_generated_image.png",
    "slug": "mlzna-brana-gate",
    "name": "BRÁNA GATE",
    "environment": "Městský park",
    "proof": "6aede2ed2a682cb43fa4cef4"
  }
]);
export const wrap=(value,size)=>size>0?((value%size)+size)%size:0;
export const offset=(value,size)=>wrap(value,size)-size;
