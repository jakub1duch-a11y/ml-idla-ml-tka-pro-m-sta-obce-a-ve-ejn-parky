// Canonical product values for previously sent campaign aliases.
// Explicit product takes precedence, unknown campaign aliases never invent a product.
export const INQUIRY_QUICK_OPTIONS = [
  ['teepee','TEEPEE'], ['mlzna-brana-gate','GATE'], ['linea-mlzitko','LINEA'],
  ['mlzici-tryska','Mlžicí tryska'], ['mlzitko-steblo','STÉBLO'], ['mlzitko-bendy','BENDY'],
];
const aliases={teepee:'teepee',gate:'mlzna-brana-gate',linea:'linea-mlzitko'};
export function resolveInquiryIntent(params){
  const explicit=(params.get('produkt')||'').trim().slice(0,200);
  const alias=(params.get('reseni')||'').trim().toLowerCase();
  const product=explicit || (Object.hasOwn(aliases,alias)?aliases[alias]:'');
  const label=INQUIRY_QUICK_OPTIONS.find(([v])=>v===product)?.[1]||product;
  const message=params.get('zprava')||(!explicit&&product?'Mám zájem o '+label+'. Prosím o návrh řešení.':'');
  return {product,message};
}
