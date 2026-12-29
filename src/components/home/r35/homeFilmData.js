// R35: pouze hotová média z briefu a z webu. Nic se negeneruje; návrhy jsou označené jako návrhy.
const IMG = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const VID = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/';
const r02 = (name) => ({ video: `/media/reference-videos/r02/${name}.mp4`, poster: `/media/reference-stills/r02/${name}.webp` });

export const HOME_FILM = {
  wide: { video: VID + 'ed1288c0990cf390d439c7a908c01eff_MLZ_R051_PUBLIC_JICIN_HERO_1920x1080_4s.webm', poster: IMG + '0266ce8f72acce3e582674b0609b7a0d_MLZ_R051_PUBLIC_JICIN_HERO_POSTER_1920x1080.webp' },
  tall: { video: VID + '19ef568577e80f221c43f664cf7948fd_MLZ_R052_PUBLIC_HERO_MOBILE_720x1280.webm', poster: '/media/optimized/e7593e68f_realizace-IMG_5072.webp' },
};

// R36.1: rychlý sestřih skutečných záběrů hned pod úvodním filmem.
export const REAL_CUTS = [
  { place: 'Rodinná zahrada', line: 'BENDY a LINEA vedle sebe', ...r02('bendy-linea-zahrada') },
  
  { place: 'Nemojov', line: 'BENDY za slunečného dne', ...r02('nemojov-slunce') },
  { place: 'Nové Město na Moravě', line: 'TEEPEE v provozu', video: VID + 'ed3776b15fe2a555c7a5f6291943409e_teepee-nmnm-front.mp4', poster: IMG + '7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp' },
];

// Verified native 16:9 desktop documentary cuts; no small portrait sources.
export const DESKTOP_REAL_CUTS = [
  { place: 'Jičín', line: 'BENDY v historickém centru', video: VID + 'ed1288c0990cf390d439c7a908c01eff_MLZ_R051_PUBLIC_JICIN_HERO_1920x1080_4s.webm', poster: IMG + '0266ce8f72acce3e582674b0609b7a0d_MLZ_R051_PUBLIC_JICIN_HERO_POSTER_1920x1080.webp' },
  { place: 'Nové Město na Moravě', line: 'TEEPEE na náměstí', video: 'https://media.base44.com/videos/public/6b335159cdd4d7d321eaeb67/58467289d3e9f2694c7cfb9165ba40d8_MLZ_TEEPEE_NMNM_2UHLY_1920x1080_WEB_R03.webm', poster: IMG + '4c70d7e5579aa9e8479ed3db61ff2901_MLZ_R052_PUBLIC_TEEPEE_POSTER_1920x1080.webp' },
  { place: 'Rodinná zahrada', line: 'BENDY a LINEA vedle sebe', video: VID + '9c28ab18e66296c16721a184eb722415_MLZ_R053_BENDY_LINEA_REAL_GARDEN_1920x1080_WEB.webm', poster: IMG + 'b13bbe24033ffb3d422e067bc62e7ff7_MLZ_R053_BENDY_LINEA_REAL_GARDEN_POSTER_1920x1080.webp' },
];

// R36.1: kolekce podle místa. Nové obrazy z knihovny jsou návrhy, ne realizace.
export const PLACE_CHAPTERS = [
  { label: 'Města a náměstí', title: 'Náměstí, kde se dá v létě zastavit.', text: 'Mlžítka u cesty, lavičky a stromu.', to: '/mlzitka-pro-mesta-obce', cta: 'Mlžítka pro města', image: IMG + '7bae15ddd995b22a037992ce1c237052_MLZIDLA_WEB_R05_Hero_01_Mesta_Namesti_16x9_FHD_1920x1080_NAVRH.jpg', alt: 'Návrh mlžítek na městském náměstí' },
  { label: 'Parky a školy', title: 'Mlha tam, kde si děti hrají.', text: 'Školní zahrady, hřiště a parkové cesty.', to: '/kategorie/skoly-skolky-deti', cta: 'Školy a školky', more: ['/kategorie/parky-hriste', 'Parky a hřiště'], image: IMG + '637f954ba138d54e3f5ff565556f6fda_MLZIDLA_WEB_R05_Hero_04_Parky_Skoly_GDPR_16x9_FHD_1920x1080_NAVRH_2_.jpg', alt: 'Návrh mlžítek v parku u školy' },
  { label: 'Hotely a zahrady', title: 'Osvěžení k terase i do zahrady.', text: 'Klidný tvar, který patří k místu.', to: '/kategorie/hotely-resorty', cta: 'Hotely a resorty', more: ['/rezidencni-mlzeni', 'Zahrady'], image: IMG + 'f8e94391eddad11eb1f45f963b03bc05_MLZIDLA_WEB_R05_Hero_06_Hotely_Zahrady_16x9_FHD_1920x1080_NAVRH_2_.jpg', alt: 'Návrh mlžítek v hotelové zahradě' },
];

// HEKR R01: 9+1 canonical cards, using existing reviewed public media only.
// Desktop films are the three documented 16:9 sources. Separate art direction
// for portrait cards and a visibly named editorial proposal, not new generation.
export const FILM_PRODUCTS = [
  { name: 'BENDY', line: 'Oblouk k cestě i na náměstí', to: '/produkt/mlzitko-bendy',
    origin: 'Skutečný záběr · Nemojov', kind: 'real',
    poster: IMG + 'eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp', posterSize: [1080,1350],
    desktopPoster: DESKTOP_REAL_CUTS[0].poster, desktopSize: [1920,1080], desktopOrigin: 'Skutečný záběr · Jičín',
    video: DESKTOP_REAL_CUTS[0].video, videoPoster: DESKTOP_REAL_CUTS[0].poster, videoSize: [1920,1080], videoOrigin: 'Skutečný film · Jičín',
    fallbackPoster: '/media/reference-stills/r02/jicin-namesti.webp', fallbackSize: [832,464], fallbackOrigin: 'Skutečný záběr · Jičín' },
  { name: 'STÉBLO', line: 'Štíhlá nerezová linie v parku', to: '/produkt/mlzitko-steblo',
    origin: 'Katalogový produktový náhled', kind: 'studio', poster: '/media/optimized/486dbd1bb_mlzitko-steblo-katalog2.webp', posterSize: [1254,1254] },
  { name: 'TEEPEE', line: 'Trojnožka uprostřed plochy', to: '/produkt/teepee',
    origin: 'Skutečný záběr · Nové Město na Moravě', kind: 'real', poster: IMG + 'c7d00d643039c1927ab31e2f67d3ef00_MLZ_R052_PUBLIC_TEEPEE_MOBILE_608x1080.webp', posterSize: [608,1080],
    desktopPoster: DESKTOP_REAL_CUTS[1].poster, desktopSize: [1920,1080], video: DESKTOP_REAL_CUTS[1].video, videoPoster: DESKTOP_REAL_CUTS[1].poster, videoSize: [1920,1080], videoOrigin: 'Skutečný film · Nové Město na Moravě',
    fallbackPoster: '/media/optimized/ebbd577b1_07_teepee_brno_portrait.webp', fallbackSize: [819,1024], fallbackOrigin: 'Produktový náhled · TEEPEE', fallbackKind: 'studio' },
  { name: 'MRAK', line: 'Mlžná socha MRAK 1414 v zahradě', to: '/produkt/mlzny-mrak-1414',
    origin: 'Skutečný záběr · zahrada MRAK 1414', kind: 'real', poster: '/media/reference-stills/r02/mrak-related-1.webp', posterSize: [787,1400],
    fallbackPoster: '/media/reference-stills/r02/mrak-related-2.webp', fallbackSize: [787,1400], fallbackOrigin: 'Skutečný záběr · zahrada MRAK 1414' },
  { name: 'LINEA', line: 'Rovný sloup pro zahradu a alej', to: '/produkt/linea-mlzitko',
    origin: 'Skutečný detail · LINEA v zahradě', kind: 'real', poster: IMG + '54e30966e1d242a67b53d835624e8f60_MLZ_R053_LINEA_REAL_DETAIL_MOBILE_608x1080.webp', posterSize: [608,1080],
    desktopPoster: IMG + 'c4e256eb3161397cf33ef5c1ab214cca_MLZ_R053_LINEA_REAL_DETAIL_1920x1080.webp', desktopSize: [1920,1080],
    video: DESKTOP_REAL_CUTS[2].video, videoPoster: DESKTOP_REAL_CUTS[2].poster, videoSize: [1920,1080], videoOrigin: 'Skutečný film · BENDY a LINEA v zahradě',
    fallbackPoster: IMG + '6b2343180_lineasloupovemlzitko.png', fallbackSize: [1024,1024], fallbackOrigin: 'Katalogový produktový náhled', fallbackKind: 'studio' },
  { name: 'KRUH', line: 'Průchozí kruhová mlžná brána', to: '/produkt/mlzitko-kruh',
    origin: 'Katalogový produktový náhled', kind: 'studio', poster: IMG + 'a9da04783_file_00000000232081f4958d35fbef2a8e2e.png', posterSize: [1536,1152] },
  { name: 'GATE', line: 'Průchod jemnou vodní mlhou', to: '/produkt/mlzna-brana-gate',
    origin: 'Katalogový produktový náhled', kind: 'studio', poster: IMG + '5000e95c6_generated_image.png', posterSize: [1024,1024] },
  { name: 'AURA', line: 'Kruhová koruna pro venkovní prostor', to: '/produkt/aura-mlzitko',
    origin: 'Katalogový náhled · AURA 700', kind: 'studio', poster: IMG + '79ce3655b_AURA700.jpg', posterSize: [683,1024] },
  { name: 'LÍZÁTKO', line: 'Samostatný kruhový prvek', to: '/produkt/mlzitko-lizatko',
    origin: 'Katalogový produktový náhled', kind: 'studio', poster: IMG + '7ef5cbd94_lizatkonahledovyobrazek.png', posterSize: [1254,1254],
    desktopPoster: IMG + '2b28c3e80a4798de4a314116fe1ad8db_MLZ_LIZATKO_Park_Promenada_FHD_R042_NAVRH.webp', desktopSize: [1920,1080], desktopOrigin: 'Ilustrační vizualizace · konfigurace dle technických údajů', desktopKind: 'proposal',
    fallbackPoster: IMG + '7ef5cbd94_lizatkonahledovyobrazek.png', fallbackSize: [1254,1254], fallbackOrigin: 'Katalogový produktový náhled', fallbackKind: 'studio' },
  { name: 'KATALOG', line: 'Všechny produkty a varianty', to: '/katalog-mlzitek',
    origin: 'Návrhová scéna · náměstí', kind: 'proposal', cta: 'Otevřít katalog', poster: IMG + '7bae15ddd995b22a037992ce1c237052_MLZIDLA_WEB_R05_Hero_01_Mesta_Namesti_16x9_FHD_1920x1080_NAVRH.jpg', posterSize: [1920,1080],
    fallbackPoster: DESKTOP_REAL_CUTS[2].poster, fallbackSize: [1920,1080], fallbackOrigin: 'Skutečný záběr · BENDY a LINEA', fallbackKind: 'real' },
];

export const SPACE_SLIDES = [
  { title: 'Školní dvůr', text: 'Místo, kde se děti v horku na chvíli osvěží.', to: '/kategorie/skoly-skolky-deti', cta: 'Školy a školky', poster: IMG + '1d3fc970cee61fa4d528f5356c81e247_school-courtyard-design.webp', alt: 'Návrh mlžítek na školním dvoře' },
  { title: 'Školní zahrada', text: 'Alej sloupů LINEA podél cesty.', to: '/produkt/linea-mlzitko', cta: 'Sloup LINEA', poster: IMG + '7dc33255aee8e4fff84691aa205e18f8_linea-avenue-navrh-skolni-zahrada.webp', alt: 'Návrh aleje LINEA ve školní zahradě' },
  { title: 'Mlhoviště v parku', text: 'Více prvků v jedné zóně osvěžení.', to: '/mlhoviste', cta: 'Mlhoviště', poster: IMG + '59e4c0ca4314da714003357b5adfb0d1_linea-avenue-v13-navrh-sportovni-park-nadhled.webp', alt: 'Návrh mlhoviště ve sportovním parku, pohled shora' },
  { title: 'Sportovní park', text: 'Osvěžení u hřiště a pěší trasy.', to: '/kategorie/parky-hriste', cta: 'Parky a hřiště', poster: IMG + 'fda772c3c87cfa4dce47fb8401208c58_linea-avenue-v13-navrh-sportovni-park-pohled.webp', alt: 'Návrh mlžítek ve sportovním parku, pohled z úrovně chodce' },
  { title: 'Zahrada', text: 'BENDY a LINEA spolu v jedné zahradě.', to: '/reference/bendy-linea-rodinna-zahrada', cta: 'Detail realizace', real: true, ...r02('bendy-linea-zahrada'), desktopVideo: VID + '9c28ab18e66296c16721a184eb722415_MLZ_R053_BENDY_LINEA_REAL_GARDEN_1920x1080_WEB.webm', desktopPoster: IMG + 'b13bbe24033ffb3d422e067bc62e7ff7_MLZ_R053_BENDY_LINEA_REAL_GARDEN_POSTER_1920x1080.webp', alt: 'Mlžítka BENDY a LINEA v rodinné zahradě' },
  { title: 'Průchod', text: 'Mlžná brána STÉBLO GATE nad cestou.', to: '/produkt/mlzna-brana-steblo', cta: 'STÉBLO GATE', poster: '/media/gates/steblo-gate-1.webp', alt: 'Mlžná brána STÉBLO GATE' },
];

export const HOW_FILM = { ...r02('nemojov-detail'), alt: 'Detail trysek mlžítka BENDY v provozu v Nemojově' };

export const REAL_PLACES = [
  { id: 'jicin', place: 'Jičín', text: 'BENDY v historickém centru, u cesty a ne na ní.', to: '/reference/bendy-jicinske-namesti', ...r02('jicin-namesti') , desktopVideo: DESKTOP_REAL_CUTS[0].video, desktopPoster: DESKTOP_REAL_CUTS[0].poster },
  { id: 'siskova', place: 'MŠ Šiškova', text: 'Mlžný MRAK na zahradě mateřské školy.', to: '/reference/mlzitko-mrak-materska-skola-siskova', poster: '/media/reference-stills/r02/siskova-confirmed.webp' },
  { id: 'nemojov', place: 'Nemojov', text: 'BENDY mezi zelení soukromé zahrady.', to: '/reference/bendy-nemojov', ...r02('nemojov-den') },
  { id: 'teepee-nmnm', place: 'Nové Město na Moravě', text: 'Samostatně stojící TEEPEE na náměstí.', to: '/produkt/teepee', video: DESKTOP_REAL_CUTS[1].video, poster: DESKTOP_REAL_CUTS[1].poster, desktopVideo: DESKTOP_REAL_CUTS[1].video, desktopPoster: DESKTOP_REAL_CUTS[1].poster },
];