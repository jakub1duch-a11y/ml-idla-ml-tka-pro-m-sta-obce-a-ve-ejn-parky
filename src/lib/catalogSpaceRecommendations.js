// Editorial recommendations, not engineering suitability certification.
// Exact public product slugs; overlapping audiences intentionally supported.
const GATE = ['mlzna-brana-gate', 'mlzna-brana-steblo', 'mlzitko-kruh', 'linea-CE-gate'];
const MRAK = ['mlzny-mrak-1414', 'mlzny-mrak-1413', 'mlzny-mrak-1480', 'mlzny-mrak-2424'];
const BENDY = ['mlzitko-bendy', 'bendy-radius-s', 'bendy-radius-m', 'bendy-radius-l'];
const STEBLO = ['mlzitko-steblo', 'mlzitko-2-stebla', 'bendy-back-to-back', 'bendy-alej'];
const Y = ['y-armist-tr60','y-armist-j70'];
const AURA = ['aura-mlzitko','aura-duo'];
const LINEA = ['linea-mlzitko','Linea-ce','linea-avenue'];
export const SPACE_RECOMMENDATIONS = {
 city: { label: 'Města a obce', text: 'Náměstí, parky a promenády: průchozí brány a výrazné mlžné prvky mají přednost.', slugs: [...GATE.slice(0,3), 'mlzny-mrak-2424', ...MRAK, ...BENDY, 'teepee', ...STEBLO, ...LINEA, ...Y, 'ostrev-city', ...AURA, 'mlzitko-mrkev', 'mlzna-spirála', 'mlzitko-lizatko', ...GATE] },
 garden: { label: 'Zahrady', text: 'Kompaktní prvky pro zahradu, terasu a soukromé pobytové zóny.', slugs: [...BENDY,...AURA,'mlzitko-lizatko',...MRAK,...LINEA,...STEBLO,...Y,'mlzna-spirála','teepee',...GATE,'ostrev-city','mlzitko-mrkev'] },
 sport: { label: 'Sportoviště', text: 'Ochlazovací zóny pro návštěvníky, přestávky a sezónní sportovní akce.', slugs: ['teepee',...GATE,...STEBLO,...BENDY,...LINEA,...MRAK,...Y,...AURA,'ostrev-city','mlzitko-lizatko'] },
 school: { label: 'Školy & hřiště', text: 'Mlžné sochy do pobytových zón. Nejedná se o herní prvky.', slugs: ['mlzny-mrak-1480','mlzny-mrak-1414','mlzitko-lizatko','mlzitko-mrkev',...MRAK,...Y,...BENDY,...STEBLO,...GATE,...AURA,...LINEA,'mlzna-spirála','mlzitko-kapr','mlzitko-volavka','mlzitko-kvet-4','ostrev-city','teepee'] },
 gastro: { label: 'Gastro & hotel', text: 'Vizuálně čisté ochlazení teras, zahrad a zón pro hosty.', slugs: [...AURA,...BENDY,'teepee',...LINEA,...STEBLO,...MRAK,...Y,...GATE,'mlzitko-lizatko','mlzna-spirála','ostrev-city'] },
 event: { label: 'Eventy & letní akce', text: 'Přenosné samostojné TEEPEE doporučujeme jako první. Ostatní modely podle podmínek dočasné instalace.', slugs: ['teepee',...GATE,...BENDY,...STEBLO,...MRAK,...AURA,...LINEA,...Y,'ostrev-city','mlzitko-lizatko'] },
};
export const TEEPEE_DESCRIPTION = 'Přenosné samostojné mlžítko pro festivaly, letní akce a sportoviště. Zatížení nebo přikotvení se volí podle povrchu, stability a podmínek místa.';
const normalized = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function rankProductsForSpace(products, space) {
  const config = SPACE_RECOMMENDATIONS[space];
  if (!config) return products;
  const order = [...new Set(config.slugs.map(normalized))];
  const rank = new Map(order.map((slug, index) => [slug, index]));
  rank.set('mlzitko-kapr', order.length + 1); // KAPR vždy na konci výběru
  // All other public misting products remain visible as alternatives, never accessories.
  return products.filter(p => p.slug !== 'mlzici-tryska').sort((a,b) =>
    (rank.get(normalized(a.slug)) ?? order.length) - (rank.get(normalized(b.slug)) ?? order.length));
}
export function isTopSpacePick(product, space) {
  const slugs = SPACE_RECOMMENDATIONS[space]?.slugs || [];
  return [...new Set(slugs.map(normalized))].slice(0, 3).includes(normalized(product.slug));
}