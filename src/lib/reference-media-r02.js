// Reviewed, project-specific media; native files are self-hosted to avoid
// Drive authentication prompts and loading unverified database gallery videos.
const clip = (name, title) => ({
  title,
  poster: `/media/reference-stills/r02/${name}.webp`,
  src: `/media/reference-videos/r02/${name}.mp4`,
});
const photo = (poster, title) => ({ poster, title });

export const ZOO_REFERENCE_MEDIA = [
  clip('zoo-mrak', 'Menší mlžná socha mezi stromy'),
  clip('zoo-detail', 'Detail nerezového provedení'),
  clip('zoo-mlha', 'Jemná mlha v provozu'),
  clip('zoo-prostor', 'Mlžné sochy v prostoru'),
];

// Keys are the existing Base44 Realizace IDs, not inferred product names.
export const MRAK_1414_PHOTOS = [
  photo('/media/reference-stills/r02/mrak-related-1.webp', 'Mlžení v podvečerním světle'),
  photo('/media/reference-stills/r02/mrak-related-2.webp', 'Nerezový tvar mezi stromy'),
  photo('/media/reference-stills/r02/mrak-related-3.webp', 'Detail vodní mlhy u trysky'),
];

export const MRAK_1414_MEDIA = [
  clip('mrak-1414-celek', 'MRAK 1414 v soukromé zahradě – celkový pohled'),
  clip('mrak-related-zahrada', 'Detail jemné mlhy v zahradě'),
  ...MRAK_1414_PHOTOS,
];

export const SISKOVA_RELATED_MEDIA = MRAK_1414_MEDIA;

export const REFERENCE_MEDIA = {
  '6a42491409abbf575447aaeb': ZOO_REFERENCE_MEDIA,
  '6a480e05664f948152611f5f': [
    clip('siskova-zahrada', 'Mlžítko MRAK v zahradě školky'),
    photo('/media/reference-stills/r02/siskova-confirmed.webp', 'MRAK u hřiště MŠ Šiškova'),
    clip('siskova-detail', 'Mlžení u herních prvků'),
    photo('/media/optimized/81c84ca33_Mrakmlzitko-skolnizahrada.webp', 'Mlžítko v prostoru školní zahrady'),
  ],
  '6a72947ef1579cba611a2f6b': MRAK_1414_MEDIA,
  '6a480c0da87022c6c9559115': [
    photo('/media/optimized/ad39c3ee1_mlzitkoprodomovsenioru.webp', 'AURA u fasády domova'),
    photo('/media/optimized/3ffb5387e_mlzitkoprodomovsenioru-2.webp', 'Detail mlžítka a výsadby'),
    photo('/media/reference-stills/r02/palata-aura-detail.webp', 'Kruhová hlavice AURA nad záhonem u fasády'),
    {
      poster: '/media/reference-stills/r02/palata-aura-detail.webp',
      title: 'AURA v provozu – detail jemné mlhy v protisvětle',
      src: '/media/optimized/feff82d99_Aura-mlzitko-video-01.webm',
    },
  ],
  '6a71d1ff57598752eed27bfb': [
    clip('jicin-namesti', 'BENDY na Valdštejnově náměstí'),
    clip('jicin-detail', 'Detail mlžení v historickém centru'),
  ],
  '6ac7164f1b394c252d836779': [
    clip('nemojov-den', 'BENDY v denním světle'),
    clip('nemojov-detail', 'Detail mlhy v zeleni'),
    clip('nemojov-slunce', 'Jemná mlha BENDY v plném slunci'),
    clip('nemojov-vecer', 'Večerní atmosféra zahrady'),
    clip('nemojov-vecer-detail', 'Mlžítko v protisvětle'),
    photo('/media/reference-stills/r02/nemojov-zemni-vrut.webp', 'Dočasná instalace BENDY se zemním vrutem'),
  ],
  '6a9fdf2f153be3ee13d70207': [
    clip('bendy-linea-zahrada', 'BENDY + LINEA v zahradní výsadbě'),
  ],
};

// Same verified BENDY clips are inspiration on the combined garden page,
// not presented as footage of that separate installation.
export const BENDY_RELATED_MEDIA = REFERENCE_MEDIA['6ac7164f1b394c252d836779'].filter(scene => scene.src);

export function nextPlayableScene(scenes, current) {
  const offset = scenes.slice(current + 1).findIndex(scene => Boolean(scene.src));
  return offset < 0 ? null : current + offset + 1;
}
