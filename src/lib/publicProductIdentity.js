// Editorial public name only. The underlying SKU, slug, variant names and stored technical record are not changed.
export const AURA_SEO = Object.freeze({
  name:'Mlžítko AURA',
  title:'Mlžítko AURA – osvěžení zahrad a teras',
  description:'Nerezové mlžítko AURA s kruhovou hlavicí. Prohlédněte si provedení AURA 700 a AURA 900, další mlžítka a možnosti řízení mlžení podle prostoru.',
  shortDescription:'Designové mlžítko AURA s kruhovou hlavicí pro zahrady, terasy a wellness.',
  canonicalPath:'/produkt/aura-mlzitko',
});
const clean = value => typeof value === 'string' ? value.replace(/AURA\s+GARDEN(?:\s+SINGLE)?/giu,'AURA') : value;
export function getPublicProductIdentity(product){
  if(!product || product.slug!=='aura-mlzitko') return product;
  return {...product,name:AURA_SEO.name,short_description:AURA_SEO.shortDescription,description:clean(product.description),seo_title:AURA_SEO.title,seo_description:AURA_SEO.description};
}
const PUBLIC_ROUTES = new Set(['/','/katalog-mlzitek','/katalog','/mlzidla','/mlzidla-mlzitka','/kolekce','/mestske-mlzitka','/zahradni-mlzitka','/zakazkova-mlzitka','/rezidencni-mlzeni','/mlzne-brany','/pruvodce-vyberem','/pronajem','/poptavka','/ke-stazeni','/smart-ovladani','/chytra-mlzidla','/reference','/blog']);
export const isPublicProductLocation = (path='') => PUBLIC_ROUTES.has(path.replace(/\/$/,'')||'/') || /^\/(?:produkt|kategorie|kolekce|reference|blog)\//.test(path);
export function publicProductReadResult(value,path){
  if(!isPublicProductLocation(path)) return value;
  return Array.isArray(value)?value.map(getPublicProductIdentity):getPublicProductIdentity(value);
}
