const PHOTO = '/media/reference-stills/r02/';
const CDN = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';

export const WORKSHOP_FILM = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/88e61f2bafaec4061641bffacc3cf409_MLZIDLA_O_nas_Od_nerezu_k_jemne_mlze_R02.mp4';
export const WORKSHOP_POSTER = CDN + '779157ad6d47c6dbd3b5f036cb3cb3a7_MLZIDLA_O_nas_Poster_R02.webp';

export const WORK_STEPS = [
  { id: 'misto', label: 'Místo', title: 'Nejdřív prostor. Potom tvar.', text: 'Společně zjistíme, kde se lidé pohybují a zastavují, co má mlžení přinést a jaké jsou možnosti připojení. Pro první konzultaci pomůže fotografie nebo plánek.', image: PHOTO + 'zoo-prostor.webp', alt: 'Prostor v Zoo Praha s realizovanými mlžítky', kind: 'REALIZACE', caption: 'Zoo Praha · prostor jako výchozí bod' },
  { id: 'navrh', label: 'Návrh', title: 'Návrh, který počítá s provozem.', text: 'Vybereme vhodný model nebo navrhneme prvek na míru. Podle místa posuzujeme rozmístění, přívod vody, kotvení a způsob ovládání. Vizualizace je pomůcka k rozhodování, ne hotová realizace.', image: '/media/optimized/ee5759df9_foto-instalace-vyroba.webp', alt: 'Půdorysný návrh s cestami, zelení a zakreslenými body mlžení', kind: 'NÁVRH', caption: 'Schematické řešení umístění · návrhový podklad' },
  { id: 'vyroba', label: 'Výroba', title: 'Nerez dostává tvar.', text: 'V trutnovské dílně HolmTec využíváme vlastní zkušenosti s přesným ohýbáním trubek, svařováním a dokončováním nerezu. Tvar i funkci ověřujeme podle konkrétního návrhu.', image: WORKSHOP_POSTER, alt: 'Titulní snímek dokumentu Od nerezu k jemné mlze', kind: 'DOKUMENT', caption: 'Od nerezu k jemné mlze · HolmTec' },
  { id: 'realizace', label: 'Realizace', title: 'Místo ožívá jemnou mlhou.', text: 'Podle projektu se domluvíme na montáži, nastavení, údržbě a zazimování. Skutečné realizace ukazují, jak se mlžítko stává součástí konkrétního prostoru.', image: PHOTO + 'zoo-mlha.webp', alt: 'Skutečné mlžítko s jemnou mlhou v Zoo Praha', kind: 'REALIZACE', caption: 'Zoo Praha · mlžítka v provozu' },
];
