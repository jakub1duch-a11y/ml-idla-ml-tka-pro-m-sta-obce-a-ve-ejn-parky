const root = '/media/editorial';
const asset = (name, width, height, alt) => ({
  src: `${root}/${name}-${width}.webp`,
  srcSet: [640, ...(width > 960 ? [960] : []), width].filter((v, i, a) => a.indexOf(v) === i).map(w => `${root}/${name}-${w}.webp ${w}w`).join(', '),
  width, height, alt, kind: 'visualization',
});
const legacyEditorialMedia = {
  promenade: asset('bendy-promenada-vizualizace', 1672, 941, 'Vizualizace nerezových mlžítek v letní promenádě se stromy a lavičkami'),
  flower: asset('kvet-mestsky-park', 1536, 864, 'Vizualizace mlžítka KVĚT se čtyřmi rameny v pobytové části parku'),
  flowerPortrait: asset('kvet-park-portret', 864, 1536, 'Vizualizace nerezového mlžítka KVĚT v zahradě s místy k posezení'),
  sport: asset('mlzna-alej-sportoviste', 1536, 864, 'Vizualizace mlžné aleje podél sportovní a cyklistické trasy'),
};

// R39.3: source-checked images for editorial journeys, existing product geometry and scene context.
const IMG = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
export const EDITORIAL_MEDIA = {
  ...legacyEditorialMedia,
  park: IMG+'fda772c3c87cfa4dce47fb8401208c58_linea-avenue-v13-navrh-sportovni-park-pohled.webp',
  school: IMG+'7dc33255aee8e4fff84691aa205e18f8_linea-avenue-navrh-skolni-zahrada.webp',
  square: '/media/optimized/aff0ffe26_2026-08-31_Trutnov_Krakonosovo-namesti_04_Vizualizace_3x-LINEA.webp',
  garden: '/media/reference-stills/r02/bendy-linea-zahrada.webp',
  hotel: '/media/editorial/linea-hotel-r25.webp',
  architecture: '/media/products/bendy-family/r388-namesti-soumrak-vizualizace.webp',
  gate: '/media/categories/gates.webp',
  aerial: IMG+'59e4c0ca4314da714003357b5adfb0d1_linea-avenue-v13-navrh-sportovni-park-nadhled.webp',
  teepeeDusk: '/media/editorial/teepee-park-soumrak-r387.webp',
  frost: '/media/editorial/bendy-jinovatka-r393.webp',
};
