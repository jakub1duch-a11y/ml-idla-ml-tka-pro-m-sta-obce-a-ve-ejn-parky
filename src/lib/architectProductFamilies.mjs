// Public catalogue identities verified from Product on 2026-12-31.
// Family overview only; catalogue dimensions do not constitute manufacturing CAD.
export const ARCHITECT_PRODUCT_FAMILIES = [
  { title: 'BENDY', desc: 'Ohýbaný solitér BENDY_60 nebo BENDY_76; samostatnou volbu tvoří také řady RADIUS a FIELD.', tag: 'Ohýbání trubek', slugs: ['mlzitko-bendy','bendy-radius-s','bendy-radius-m','bendy-radius-l','mlzitko-bendy-field'] },
  { title: 'AURA', desc: 'Kruhová řada AURA 700 a AURA 900. Provedení a montáž ověříme pro konkrétní místo.', tag: 'Kruhový tvar', slugs: ['aura-mlzitko'] },
  { title: 'GATE', desc: 'Mlžné brány GATE 60, GATE 76 a varianty OBLOUK a RADIUS dle produktového katalogu.', tag: 'Mlžné brány', slugs: ['mlzna-brana-gate'] },
  { title: 'LINEA', desc: 'Liniová řada, LINEA AVENUE a LINEA CE včetně CE GATE pro prostorové sestavy.', tag: 'Modulová řada', slugs: ['linea-mlzitko','linea-avenue','linea-ce','linea-ce-gate'] },
  { title: 'OSTŘEV', desc: 'Samostatný mlžící prvek pro parky a prostorové kompozice.', tag: 'Štíhlý profil', slugs: ['ostrev-city'] },
  { title: 'MRKEV', desc: 'Zakázkový tvar navržený pro Město Polná — ukázka vlastní geometrie.', tag: 'Výroba na míru', slugs: ['mlzitko-mrkev'] },
];
const publicSlugs = new Set(ARCHITECT_PRODUCT_FAMILIES.flatMap(({slugs}) => slugs));
export const isArchitectFamilyProduct = product =>
  typeof product?.slug === 'string' && publicSlugs.has(product.slug.toLowerCase());
