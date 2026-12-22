// Canonical static snapshots for the verified reference details. The SPA
// still loads the live Realizace records; the snapshots make direct links
// work on hosts without a catch-all rewrite.
import { REFERENCE_MEDIA, ZOO_REFERENCE_MEDIA } from './reference-media-r02.js';

const reference = (id, slug, title, description) => ({
  title, description,
  canonicalPath: '/reference/' + slug,
  aliasPaths: ['/reference/' + id],
  image: REFERENCE_MEDIA[id][0].poster,
});

export const REFERENCE_ROUTE_PAGES = [
  {
    title: 'Mlžítka pro ZOO Praha – šest nerezových mlžných soch',
    description: 'Skutečné záběry mlžných soch v areálu pražské zoologické zahrady, jejich tvaru a provozu.',
    canonicalPath: '/reference/mlzitka-pro-zoo-praha',
    image: ZOO_REFERENCE_MEDIA[0].poster,
  },
  {
    title: 'Ochlazování areálu Zoo Praha',
    description: 'Ukázka provozu nerezových mlžítek ve venkovním areálu Zoo Praha.',
    canonicalPath: '/reference/ochlazovani-v-zoo-praha',
    image: ZOO_REFERENCE_MEDIA[0].poster,
  },
  reference('6a480e05664f948152611f5f', 'mlzitko-mrak-materska-skola-siskova',
    'Mlžítko MRAK v zahradě MŠ Šiškova', 'Fotografie a videa mlžítka MRAK ve školní zahradě v Praze 8 – Kobylisích.'),
  reference('6a480c0da87022c6c9559115', 'mlzitko-aura-domov-palata-praha-5',
    'Mlžítko AURA v domově Palata', 'Fotografie nerezového mlžítka AURA u fasády domova Palata v Praze 5.'),
  reference('6a72947ef1579cba611a2f6b', 'mlzitko-mrak-soukroma-zahrada',
    'MRAK 1414 v soukromé zahradě', 'Skutečná zahradní realizace nerezového mlžítka MRAK 1414. Fotografie a videa jemné vodní mlhy v zeleni.'),
  reference('6a71d1ff57598752eed27bfb', 'bendy-jicinske-namesti',
    'Mlžítko BENDY v Jičíně – realizace na Valdštejnově náměstí', 'Fotografie náměstí a videa nerezového mlžítka BENDY v provozu.'),
  reference('6ac7164f1b394c252d836779', 'bendy-nemojov',
    'BENDY v Nemojově – reálná instalace', 'Denní a večerní záběry zahradního mlžítka BENDY v Nemojově, včetně detailu dočasného kotvení.'),
  reference('6a9fdf2f153be3ee13d70207', 'bendy-linea-rodinna-zahrada',
    'BENDY + LINEA v rodinné zahradě', 'Skutečná instalace mlžítek BENDY a LINEA v rodinné zahradě s doplňujícími ukázkami BENDY.'),
];
