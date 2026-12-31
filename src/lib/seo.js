import { getPublicProductIdentity } from './publicProductIdentity.js';
import { getPublicProductFaq } from './publicProductFaq.js';
/**
 * SEO utility — sets <title>, <meta name="description">, <meta name="keywords">,
 * Open Graph and Twitter Card tags dynamically for each page/product.
 */

import { LOCALE_CONFIG, ROUTE_MAP, getLanguageAlternates, getRouteKeyFromPath } from './i18n.js';

import { JOURNEY_SEO } from './editorialJourney.js';

const SITE_NAME = 'MLŽIDLA.cz';
const BASE_URL = 'https://mlzidla.cz';
const DEFAULT_IMAGE = '/media/optimized/84af07a7b_0d4b710a-7605-463b-835a-71e89991f12d.webp';
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Horn%C3%AD+Star%C3%A9+M%C4%9Bsto+698%2C+Trutnov';
export const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps?q=Horn%C3%AD+Star%C3%A9+M%C4%9Bsto+698%2C+Trutnov&output=embed';

function setMeta(name, content) {
  if (!content) return;
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute('name', name); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

function setOg(property, content) {
  if (!content) return;
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

function normalizeCanonicalPath(path) {
  if (!path) return '/';
  const rawPath = path.startsWith('http') ? new URL(path).pathname : path;
  const cleanPath = rawPath.split('?')[0].split('#')[0] || '/';
  return cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');
}

function setCanonical(path) {
  const canonicalPath = normalizeCanonicalPath(path);
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) { el = document.createElement('link'); el.setAttribute('rel', 'canonical'); document.head.appendChild(el); }
  el.setAttribute('href', `${BASE_URL}${canonicalPath}`);
}

function setLanguageAlternates(alternates = []) {
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  alternates.forEach(({ hreflang, path }) => {
    if (!hreflang || !path) return;
    const el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    el.setAttribute('href', `${BASE_URL}${path}`);
    document.head.appendChild(el);
  });
}

function setOgLocale(locale = 'cs') {
  const config = LOCALE_CONFIG[locale] || LOCALE_CONFIG.cs;
  setOg('og:locale', config.ogLocale);
  document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((el) => el.remove());
  Object.values(LOCALE_CONFIG)
    .filter((item) => item.code !== locale)
    .forEach((item) => {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:locale:alternate');
      el.setAttribute('content', item.ogLocale);
      document.head.appendChild(el);
    });
}

function setJsonLd(data) {
  let el = document.getElementById('json-ld-seo');
  if (!el) {
    const script = document.createElement('script');
    script.id = 'json-ld-seo';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
    el = script;
  }
  el.textContent = JSON.stringify(data);
}

function clearJsonLd() {
  document.getElementById('json-ld-seo')?.remove();
}

const BREADCRUMB_HOME = {
  cs: 'Hlavní stránka',
  en: 'Home',
  de: 'Startseite',
  pl: 'Strona główna',
  sk: 'Domov',
  it: 'Home',
};

// Lokalizované drobečkové schéma pro Google.
function generateBreadcrumbsJsonLd(path, title, locale = 'cs') {
  if (!path || path === ROUTE_MAP.home[locale]) return null;
  const homePath = ROUTE_MAP.home[locale] || '/';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: BREADCRUMB_HOME[locale] || BREADCRUMB_HOME.en,
        item: `${BASE_URL}${homePath === '/' ? '' : homePath}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: title || path.split('/').filter(Boolean).at(-1),
        item: BASE_URL + path,
      },
    ],
  };
}

/**
 * @param {{
 *   title?: string,
 *   description?: string,
 *   keywords?: string,
 *   image?: string,
 *   canonicalPath?: string,
 *   type?: string,
 *   jsonLd?: any,
 *   geo?: { placename?: string, region?: string },
 *   robots?: string,
 *   locale?: 'cs'|'en'|'de'|'pl'|'sk'|'it',
 *   alternates?: Array<{hreflang: string, path: string}>
 * }} options
 */
export function setSEO({ title, description, keywords, image, canonicalPath, type = 'website', jsonLd, geo, robots, locale = 'cs', alternates = [] }) {
  // Nezdvojujeme značku v titulku u presetů, které už obsahují „MLŽIDLA.cz“.
  // Je to důležité i pro Google Ads landing-page message match: reklamní a vstupní titulek má zůstat čistý a čitelný.
  const normalizedTitle = String(title || '').trim();
  const fullTitle = normalizedTitle
    ? (normalizedTitle.toLowerCase().includes(SITE_NAME.toLowerCase()) ? normalizedTitle : `${normalizedTitle} | ${SITE_NAME}`)
    : SITE_NAME;
  const imagePath = image || DEFAULT_IMAGE;
  const img = imagePath.startsWith('http') ? imagePath : `${BASE_URL}${imagePath}`;
  const localeConfig = LOCALE_CONFIG[locale] || LOCALE_CONFIG.cs;
  const resolvedCanonicalPath = canonicalPath || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const routeKey = resolvedCanonicalPath ? getRouteKeyFromPath(resolvedCanonicalPath) : null;
  const resolvedAlternates = alternates.length ? alternates : (routeKey ? getLanguageAlternates(routeKey) : []);

  document.documentElement.lang = localeConfig.htmlLang;
  document.title = fullTitle;
  setMeta('description', description);
  setMeta('keywords', keywords || '');
  setMeta('robots', robots || 'index, follow');

  // Open Graph
  setOg('og:title', fullTitle);
  setOg('og:description', description);
  setOg('og:image', img);
  setOg('og:type', type);
  setOg('og:site_name', SITE_NAME);
  setOgLocale(locale);
  setOg('og:url', BASE_URL + normalizeCanonicalPath(resolvedCanonicalPath));

  // Twitter
  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', fullTitle);
  setMeta('twitter:description', description);
  setMeta('twitter:image', img);

  setCanonical(resolvedCanonicalPath);
  setLanguageAlternates(resolvedAlternates);
  
  // Kombinace vlastních a automatických JSON-LD strukturovaných dat.
  // Pokud stránka dodá vlastní @graph, zachováme ho a doplníme BreadcrumbList.
  const breadcrumbs = generateBreadcrumbsJsonLd(resolvedCanonicalPath, title, locale);
  if (jsonLd && breadcrumbs) {
    const graph = jsonLd['@graph']
      ? [...jsonLd['@graph'], breadcrumbs]
      : [jsonLd, breadcrumbs];
    setJsonLd({ '@context': 'https://schema.org', '@graph': graph });
  } else if (jsonLd) {
    setJsonLd(jsonLd);
  } else if (breadcrumbs) {
    setJsonLd(breadcrumbs);
  } else {
    clearJsonLd();
  }

  // Místní SEO značky
  if (geo) {
    setMeta('geo.placename', geo.placename);
    setMeta('geo.region', geo.region || 'CZ');
  }
}

const isPublicImage = (url) => (
  typeof url === 'string'
  && url.length > 0
  && !url.startsWith('/media/studio/')
  && !url.startsWith('/media/products/')
  && !url.startsWith('/media/optimized/')
);

function getProductSearchContext(product) {
  // Include verified usage/location fields so product metadata reflects real project fit,
  // not only the model name. This improves query matching without repeating keyword lists in visible copy.
  const source = [
    product?.slug, product?.name, product?.short_description, product?.description,
    product?.category, product?.category_name, product?.location_context,
    ...(Array.isArray(product?.use_cases) ? product.use_cases : []),
    ...(Array.isArray(product?.target_audiences) ? product.target_audiences : []),
  ].filter(Boolean).join(' ').toLowerCase();

  if (/(škol|skol|školk|skolk|mateřsk|matersk|dětsk|detsk|hřišt|hrist)/.test(source)) {
    return {
      primaryKeyword: 'mlžítko pro školy a školky',
      useCase: 'pro školky, školy a dětská hřiště',
      keywords: 'mlžítka pro školky, mlžítka pro školy, mlhoviště pro děti, mlžítko na dětské hřiště, ochlazení školního areálu, veřejné mlžení',
    };
  }

  if (/(gate|brána|brana)/.test(source)) {
    return {
      primaryKeyword: 'mlžná brána',
      useCase: 'pro města, parky a veřejný prostor',
      keywords: 'mlžná brána, mlžné brány, mlžící brána, ochlazovací brána, veřejný prostor',
    };
  }

  if (/(aura|zahrad|terasa|pergola|rezidenc|garden)/.test(source)) {
    return {
      primaryKeyword: 'zahradní mlžítko',
      useCase: 'pro zahrady, terasy a pergoly',
      keywords: 'zahradní mlžítko, mlžítko na zahradu, mlžítko na terasu, vodní mlha na terasu, mlžení pergoly',
    };
  }

  if (/(mrak|spir|teepee|mrkev|škol|skolk|dět|hřišt)/.test(source)) {
    return {
      primaryKeyword: 'mlhoviště',
      useCase: 'pro parky, školy a dětská hřiště',
      keywords: 'mlhoviště, mlžítko do parku, mlhoviště pro děti, mlžítko na hřiště, veřejné mlžení',
    };
  }

  if (/(náměst|namest|obec|měst|mest|veřej|verej|promen|nádraž|nadraz|urban|city|park|sportovišt|sportovist)/.test(source)) {
    return {
      primaryKeyword: 'městské mlžítko',
      useCase: 'pro města, obce, náměstí a parky',
      keywords: 'mlžítka pro města, mlžítka pro obce, mlžítko na náměstí, městské mlžítko, mlžítka do parků, ochlazování veřejného prostoru',
    };
  }

  return {
    primaryKeyword: 'nerezové mlžítko',
    useCase: 'pro města, parky a veřejný prostor',
    keywords: 'městské mlžítko, mlžítko pro města, nerezové mlžítko, ochlazení města, veřejné mlžení',
  };
}

export function getProductSEO(product, reviewStats) {
  product = getPublicProductIdentity(product);
  const search = getProductSearchContext(product);
  const canonicalPath = '/produkt/' + product.slug;
  const images = [
    product.hero_visual_verified ? product.hero_product_image_url : null,
    product.image_url,
    ...(product.gallery_urls || []),
  ].filter(isPublicImage);

  const additionalProperty = [
    product.material && { '@type': 'PropertyValue', name: 'Materiál', value: product.material },
    product.coverage_area && { '@type': 'PropertyValue', name: 'Rozměr nebo pokrytí', value: product.coverage_area },
    product.pressure && { '@type': 'PropertyValue', name: 'Provozní tlak', value: product.pressure },
    product.water_consumption && { '@type': 'PropertyValue', name: 'Spotřeba vody', value: product.water_consumption },
    product.micron_size && { '@type': 'PropertyValue', name: 'Velikost kapek', value: product.micron_size },
    product.power_supply && { '@type': 'PropertyValue', name: 'Napájení', value: product.power_supply },
  ].filter(Boolean);

  const materialText = product.material ? ' Materiál: ' + product.material + '.' : '';
  const detailText = String(product.short_description || product.description || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const useCase = search.useCase.charAt(0).toLocaleUpperCase('cs-CZ') + search.useCase.slice(1);
  const fallbackDescription = detailText
    ? `${product.name}: ${detailText.slice(0, 105).replace(/\s+\S*$/, '')}. ${useCase}.`
    : `${product.name} – ${search.primaryKeyword} ${search.useCase}. Návrh, technické podklady a servis podle projektu.${materialText}`;
  const description = product.seo_description || fallbackDescription;
  /** @type {Record<string, any>} */
  const productSchema = {
    '@type': 'Product',
    '@id': `${BASE_URL}${canonicalPath}#product`,
    name: product.name,
    description,
    image: images,
    url: BASE_URL + canonicalPath,
    category: search.primaryKeyword,
    brand: { '@type': 'Brand', name: 'MLŽIDLA®' },
    manufacturer: { '@type': 'Organization', name: 'HolmTec s.r.o.', url: 'https://holmtec.cz' },
    ...(product.location_context ? { areaServed: product.location_context } : {}),
    ...(Array.isArray(product.use_cases) && product.use_cases.length ? { audience: product.use_cases.map((name) => ({ '@type': 'Audience', audienceType: name })) } : {}),
    ...(additionalProperty.length ? { additionalProperty } : {}),
  };

  // Ceny se u zakázkových mlžítek nezveřejňují ve veřejných strukturovaných datech.
  // Patří do interních nabídek a klientského portálu, ne do Google indexu.

  if (reviewStats?.count && reviewStats?.average) {
    productSchema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: reviewStats.average,
      reviewCount: reviewStats.count,
    };
  }

  const faqItems = getPublicProductFaq(product);
  const graph = [productSchema];
  if (faqItems.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}${canonicalPath}#faq`,
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  return {
    title: product.seo_title || (product.name + ' – ' + search.primaryKeyword + ' ' + search.useCase),
    description,
    keywords: search.keywords + ', ' + product.name + ', HolmTec, MLŽIDLA.cz',
    image: images[0] || product.image_url,
    canonicalPath,
    type: 'product',
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  };
}

function stripArticleText(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]+\]\([^)]*\)/g, (match) => match.replace(/^\[|\]\([^)]*\)$/g, ''))
    .replace(/[#*_>`|\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getBlogFaqItems(post) {
  const explicit = Array.isArray(post?.faq_items)
    ? post.faq_items.filter((item) => item?.question && item?.answer)
    : [];
  if (explicit.length) return explicit;

  const summary = String(post?.perex || '').trim() || stripArticleText(post?.content || '').slice(0, 320);
  const title = String(post?.title || 'tématu článku').trim();
  const followUpByCategory = {
    novinky: {
      question: 'Kde najdu související produkty nebo další novinky?',
      answer: 'Navazující odkazy a související produkty jsou uvedené pod článkem. Další aktuality najdete v sekci Blog a novinky.',
    },
    technika: {
      question: 'Kde najdu další technické informace k tématu?',
      answer: 'Navazující technické stránky a související produkty jsou uvedené pod článkem podle jeho tématu.',
    },
    realizace: {
      question: 'Kde najdu další realizace a související projekty?',
      answer: 'Další realizace najdete v sekci Reference; související odkazy k tomuto projektu jsou uvedené také pod článkem.',
    },
    inspirace: {
      question: 'Kde najdu další inspiraci pro podobný prostor?',
      answer: 'Další inspiraci najdete v blogu, referencích a v tematických odkazech uvedených pod článkem.',
    },
  };
  return [
    {
      question: `Co je hlavním tématem článku „${title}“?`,
      answer: summary || `Článek shrnuje hlavní souvislosti tématu „${title}“ a navazující možnosti řešení.`,
    },
    followUpByCategory[post?.category] || {
      question: 'Kde najdu další související informace?',
      answer: 'Navazující obsah, produkty a další relevantní stránky jsou uvedené v odkazech pod článkem.',
    },
  ];
}

export function getBlogPostSEO(post) {
  const canonicalPath = `/blog/${post.slug || post.id}`;
  const description = post.seo_description || post.perex;
  const faqItems = getBlogFaqItems(post);
  const contentImages = Array.isArray(post.content_images)
    ? post.content_images.filter((item) => item?.url).map((item) => item.url)
    : [];
  const images = [post.image_url, ...contentImages].filter(Boolean);
  const article = {
    '@type': post.category === 'novinky' ? 'NewsArticle' : 'BlogPosting',
    '@id': `${BASE_URL}${canonicalPath}#article`,
    headline: post.seo_title || post.title,
    description,
    image: images.length ? images : undefined,
    datePublished: post.published_date,
    dateModified: post.updated_date || post.published_date,
    mainEntityOfPage: `${BASE_URL}${canonicalPath}`,
    inLanguage: 'cs-CZ',
    author: { '@type': 'Organization', name: 'HolmTec s.r.o.', url: 'https://holmtec.cz' },
    publisher: { '@type': 'Organization', name: 'MLŽIDLA.cz', url: BASE_URL },
    ...(post.location_context ? { contentLocation: { '@type': 'Place', name: post.location_context } } : {}),
    ...(Array.isArray(post.tags) && post.tags.length ? { keywords: post.tags.join(', ') } : {}),
    ...(Array.isArray(post.related_product_slugs) && post.related_product_slugs.length ? {
      about: post.related_product_slugs.map((slug) => ({ '@type': 'Product', url: `${BASE_URL}/produkt/${slug}` })),
    } : {}),
  };
  const graph = [article];
  if (faqItems.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}${canonicalPath}#faq`,
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return {
    title: post.seo_title || post.title,
    description,
    image: post.image_url,
    canonicalPath,
    type: 'article',
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  };
}

export function getReferenceSEO(project) {
  const isBendyJicin = project.id === '6a71d1ff57598752eed27bfb';
  const isPolnaMrkev = project.id === '6a450e035aef0b45b2a8728f';
  const isBendyLineaGarden = project.id === '6a9fdf2f153be3ee13d70207';
  const title = isBendyJicin
    ? 'Mlžítko BENDY v Jičíně – realizace na Valdštejnově náměstí'
    : isBendyLineaGarden
      ? 'BENDY + LINEA v rodinné zahradě – nízkotlaké mlžení'
      : isPolnaMrkev
        ? 'Mlžítko MRKEV na Husově náměstí v Polné – reference'
        : project.name;
  const description = isBendyJicin
    ? 'Prohlédněte si mlžítko BENDY na Valdštejnově náměstí v Jičíně. Fotografie náměstí, videa mlžení a příběh realizace nerezového mlžítka pro město.'
    : isBendyLineaGarden
      ? 'Reálná realizace nízkotlakého mlžícího prostoru BENDY + LINEA v rodinné zahradě. Nerezová mlžítka, lokální ochlazení a monitoring provozu.'
      : isPolnaMrkev
        ? 'Zakázkové nerezové mlžítko MRKEV na Husově náměstí v Polné. Fotografie realizace a videoreportáž i-vysočina.cz ukazují městskou mlžnou sochu v provozu.'
        : project.description;
  const REFERENCE_CANONICAL_BY_ID = {
    '6a42491409abbf575447aaeb': '/blog/zoo-praha-mlzitka-sest-nerezovych-soch',
    '6a60d9d9702abda4e28159d3': '/blog/zoo-praha-mlzitka-sest-nerezovych-soch',
    '6a480e05664f948152611f5f': '/reference/mlzitko-mrak-materska-skola-siskova',
    '6a480c0da87022c6c9559115': '/reference/mlzitko-aura-domov-palata-praha-5',
    '6a72947ef1579cba611a2f6b': '/reference/mlzitko-mrak-soukroma-zahrada',
    '6a71d1ff57598752eed27bfb': '/reference/bendy-jicinske-namesti',
    '6a9fdf2f153be3ee13d70207': '/reference/bendy-linea-rodinna-zahrada',
    '6a6b8d1d553d8991f46cd6a3': '/reference/mestska-mlzna-brana-gate',
    '6a450e035aef0b45b2a8728f': '/reference/mesto-polna-mlzitko-mrkev',
    '6ac7164f1b394c252d836779': '/reference/bendy-nemojov',
    '6ac7164f1b394c252d83677a': '/reference/teepee-nove-mesto-na-morave',
  };
  const canonicalPath = REFERENCE_CANONICAL_BY_ID[project.id] || `/reference/${project.id}`;
  return {
    title,
    description,
    keywords: isBendyJicin
      ? 'BENDY Jičín, mlžítko Jičín, Valdštejnovo náměstí, městské mlžítko, ochlazení náměstí, MLŽIDLA.cz'
      : isBendyLineaGarden ? 'BENDY, LINEA, zahradní mlžítko, nízkotlaké mlžení, mlžení zahrady, ochlazení zahrady, MLŽIDLA.cz'
      : isPolnaMrkev ? 'mlžítko MRKEV Polná, Husovo náměstí, mlžítka na míru, městská mlžítka, mlžné sochy, MLŽIDLA.cz' : undefined,
    image: project.image_url,
    canonicalPath,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${BASE_URL}${canonicalPath}#realizace`,
      headline: title,
      description,
      image: project.image_url,
      mainEntityOfPage: `${BASE_URL}${canonicalPath}`,
      ...(isPolnaMrkev ? { contentLocation: { '@type': 'Place', name: 'Husovo náměstí, Polná', address: { '@type': 'PostalAddress', streetAddress: 'Husovo náměstí', postalCode: '588 13', addressLocality: 'Polná', addressCountry: 'CZ' } } } : project.location ? { contentLocation: { '@type': 'Place', name: project.location } } : {}),
      ...(isPolnaMrkev ? { video: { '@type': 'VideoObject', name: 'MRKEV přináší osvěžení do centra Polné – i-vysočina.cz', description: 'Reportáž o nerezovém mlžítku MRKEV na Husově náměstí ve městě Polná.', thumbnailUrl: project.image_url, contentUrl: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/6ca807ca4_MLZIDLA_Polna_MRKEV_reportaz_720p_web.mp4', duration: 'PT1M40S', inLanguage: 'cs', isPartOf: { '@id': `${BASE_URL}${canonicalPath}#realizace` } } } : {}),
      ...(project.product_used ? { about: { '@type': 'Product', name: project.product_used } } : {}),
      ...(project.client ? { mentions: { '@type': 'Organization', name: project.client } } : {}),
      author: { '@type': 'Organization', name: 'HolmTec s.r.o.', url: 'https://holmtec.cz' },
      publisher: { '@type': 'Organization', name: 'MLŽIDLA.cz', url: BASE_URL }
    }
  };
}

// ─── Per-page SEO presets ────────────────────────────────────────────────────

export const SEO_PAGES = {
  ...JOURNEY_SEO,
  home: {
    title: 'Designová mlžítka, mlžné brány a mlžné sochy',
    description: 'Ochlazení, které má tvar. Česká výroba nerezových mlžítek od HolmTec. Vyberte mlžítko, mlžnou bránu nebo mlhoviště pro města, parky, školy i zahrady.',
    keywords: 'mlžítka, nerezová mlžítka, mlžítka pro města, mlžítka pro obce, mlhoviště, mlžiště, mlžné brány, městské ochlazování, vodní mlha, MLŽIDLA',
    canonicalPath: '/',
  },
  kolekce: {
    title: 'Mlžítka a mlžné brány – katalog nerezových systémů',
    description: 'Vyberte mlžítko pro město, park, hřiště nebo zahradu. Katalog MLŽIDLA.cz představuje nerezová mlžítka, mlžné brány, provedení a možnosti řízení.',
    keywords: 'katalog mlžítek, nerezová mlžítka, městská mlžítka, mlhoviště, mlžiště, mlžné brány, vodní mlha, mlžicí systémy',
    canonicalPath: '/katalog-mlzitek',
  },
  mestskaKolekce: {
    title: 'Městská mlžítka pro náměstí, parky a obce',
    description: 'Městská mlžítka a mlžné brány pro náměstí, parky, školy a sportoviště. Návrh rozmístění, napojení vody, chytré řízení a sezónní servis.',
    keywords: 'městská mlžítka, mlžítka pro města, mlžítka pro obce, ochlazování veřejného prostoru, městské ochlazování, mlžná zóna, mlžné brány',
    canonicalPath: '/mestske-mlzitka',
  },
  mestskeOchlazovani: {
    title: 'Ochlazování měst a obcí: mlžné zóny a prvky',
    description: 'Jak řešit ochlazování měst a obcí? Mlžné zóny, brány a nerezová mlžítka pro náměstí, parky a sportoviště. Návrh, řízení provozu a servis.',
    keywords: 'městská mlžítka, mlžítka pro města, ochlazování měst, ochlazování veřejného prostoru, mlžné brány, mlžná zóna',
    canonicalPath: '/mestske-ochlazovani-verejneho-prostoru',
  },
  zahradniKolekce: {
    title: 'Zahradní mlžítka na terasu i do zahrady',
    description: 'Designová zahradní mlžítka pro terasy, pergoly, zahrady a venkovní wellness. Vyberte nerezový prvek, ovládání a napojení podle svého prostoru.',
    keywords: 'zahradní mlžítko, mlžítka na zahradu, mlžítko na terasu, zahradní mlžení, vodní mlha na zahradu, vodní mlha na terasu',
    canonicalPath: '/zahradni-mlzitka',
  },
  zakazkovaKolekce: {
    title: 'Zakázková mlžítka a mlžné sochy na míru',
    description: 'Navrhujeme zakázková mlžítka, mlžné sochy a atypické instalace pro města, parky i soukromé zahrady. Tvar a technické řešení přizpůsobíme konkrétnímu místu.',
    keywords: 'zakázkové mlžítko, mlžítko na míru, mlžná socha, designové mlžítko, atypické mlžítko, mlžná instalace',
    canonicalPath: '/zakazkova-mlzitka',
  },
  mlzitko: {
    title: 'Nerezová mlžítka: městská i zahradní',
    description: 'Nerezová mlžítka pro města, obce, parky, hřiště, terasy i zahrady. Porovnejte typy, technické podklady, zakázkovou výrobu, montáž a servis.',
    keywords: 'mlžítko, mlžítka, nerezové mlžítko, městská mlžítka, zahradní mlžítka, mlžítka pro města, mlžítka pro obce, designové mlžítko',
    canonicalPath: '/mlzitko',
  },
  rezidencniMlzeni: {
    title: 'Zahradní mlžítka a rezidenční mlžení pro terasy',
    description: 'Zahradní mlžítka MLŽIDLA pro terasy, pergoly a soukromé zahrady. Nerezové mlžítko, vodní mlha, návrh umístění a ovládání podle prostoru.',
    canonicalPath: '/rezidencni-mlzeni',
  },
  pronajem: {
    title: 'Pronájem mlžítek GO pro festivaly a letní akce',
    description: 'Pronájem mobilních mlžítek, mlžných bran a sestav MLŽIDLA GO pro festivaly, firemní akce a venkovní události. Poptávka podle místa a termínu.',
    canonicalPath: '/pronajem',
  },
  mlhoviste: {
    title: 'Mlhoviště a mlžiště: návrh mlžné zóny',
    description: 'Mlhoviště a mlžiště pro města, parky, dětská hřiště i zahrady. Navrhujeme rozmístění mlžítek, přívod vody, řízení SUPLA a servis.',
    keywords: 'mlhoviště, mlžiště, mlhoviště pro města, mlhoviště pro dětská hřiště, mlžná zóna, mlžítka do parku, mlhoviště na zahradu, návrh mlhoviště',
    canonicalPath: '/mlhoviste',
  },
  vodniMlha: {
    title: 'Vodní mlha a venkovní mlžení: princip a použití',
    description: 'Zjistěte, jak funguje venkovní mlžení, jakou roli hrají trysky, tlak vody, proudění vzduchu a provozní cykly. Praktický přehled pro návrh vodní mlhy na zahradě i při ochlazování městského prostoru.',
    keywords: 'vodní mlha, venkovní mlžení, mlžicí trysky, nízkotlaké mlžení, vodní mlha na zahradu, ochlazování měst, princip mlžení',
    canonicalPath: '/vodni-mlha',
  },
  sloupkovaMlzitka: {
    title: 'Sloupková mlžítka LINEA pro města a parky',
    description: 'Sloupková nerezová mlžítka pro náměstí, promenády, parky a veřejné budovy. Řada LINEA s návrhem, kotvením, napojením vody a údržbou.',
    keywords: 'sloupková mlžítka, sloupkové mlžítko, mlžítko LINEA, nerezové sloupkové mlžítko, mlžítka pro města, mlžítka do parku',
    canonicalPath: '/sloupkova-mlzitka',
  },
  mlzneBrany: {
    title: 'Mlžné brány a mlžicí oblouky pro veřejný prostor',
    description: 'Mlžné brány a oblouky pro náměstí, parky, promenády a sportoviště. Pomůžeme s výběrem tvaru, umístěním, napojením vody a provozem.',
    keywords: 'mlžná brána, mlžné brány, mlžicí oblouk, mlžný oblouk, ochlazovací brána, mlžná brána pro města, mlžné brány do parku',
    canonicalPath: '/mlzne-brany',
  },
  atelierovePrvky: {
    title: 'Zakázková mlžítka a mlžné instalace',
    description: 'Zakázková mlžítka a mlžné instalace pro města, parky, školy a zahrady. Tvar, rozměr a umístění navrhujeme podle konkrétního záměru.',
    keywords: 'zakázková mlžítka, ateliérové prvky, designová mlžítka, mlžná instalace, mlžítko na míru',
    canonicalPath: '/atelierove-prvky',
  },
  jakToFunguje: {
    title: 'Jak funguje vodní mlha a mlžení',
    description: 'Poznejte princip vodní mlhy, nízkotlakého mlžení a mlžicích trysek. Vysvětlujeme vliv tlaku, průtoku, počasí a návrhu na účinek i provoz systému.',
    keywords: 'jak funguje mlžení, vodní mlha, nízkotlaké mlžení, evaporace, mlžicí trysky, ochlazení vodní mlhou',
    canonicalPath: '/jak-to-funguje',
  },
  oNas: {
    title: 'Česká výroba mlžítek a mlžných prvků | HolmTec',
    description: 'Česká výroba nerezových mlžítek, mlžných bran a designových mlžných prvků v Trutnově. Poznejte výrobní zázemí HolmTec, návrh, ohýbání trubek a servis.',
    keywords: 'česká výroba mlžítek, výrobce mlžítek, mlžné prvky česká výroba, HolmTec, nerezová mlžítka, mlžné brány Trutnov',
    canonicalPath: '/o-nas',
  },
  reference: {
    title: 'Realizace mlžítek, mlžných bran a mlhovišť',
    description: 'Prohlédněte si realizace městských mlžítek, mlžných bran a mlhovišť pro města, parky, školy, ZOO, hotely i soukromé zahrady.',
    keywords: 'reference mlžná mlžítka, realizace mlhoviště, projekty mlžení veřejný prostor, instalace mlžných skulptur',
    canonicalPath: '/reference',
  },
  blog: {
    title: 'Blog o mlžítkách, vodní mlze a ochlazování',
    description: 'Články o mlžítkách, mlžných branách, vodní mlze, realizacích a městském ochlazování. Praktické informace pro obce, architekty i majitele zahrad.',
    keywords: 'blog mlžení, městské mikroklíma, evaporace veřejný prostor, chlazení měst, mlžné skulptury technologie',
    canonicalPath: '/blog',
  },
  poptavka: {
    title: 'Poptávka na mlžítko, bránu či mlhoviště',
    description: 'Pošlete nezávaznou poptávku na městské nebo zahradní mlžítko, mlžnou bránu či mlhoviště. Pomůžeme upřesnit vhodné řešení podle místa, rozpočtu a provozu.',
    keywords: 'poptávka mlžná tělesa, nezávazná poptávka mlhoviště, kalkulace mlžení, mlžné skulptury cena',
    canonicalPath: '/poptavka',
  },
  navrhDoProstoru: {
    title: 'Návrh mlžení pro váš prostor',
    description: 'Označte místo, popište jeho využití a přiložte podklady. Tým MLŽIDLA připraví návrh mlžení a nabídku podle konkrétního prostoru a domluveného rozsahu.',
    keywords: 'návrh mlžení do prostoru, mlžítko na míru, umístění mlžítka, poptávka mlžení',
    canonicalPath: '/navrh-do-prostoru',
  },
  kontakt: {
    title: 'Kontakt na výrobce mlžítek',
    description: 'Kontaktujte HolmTec kvůli městskému nebo zahradnímu mlžítku, mlžné bráně či mlhovišti. Domluvíme technické podklady, nabídku a další postup projektu.',
    keywords: 'kontakt HolmTec, mlžítka kontakt, mlhoviště poptávka, HolmTec telefon, technická podpora mlžení',
    canonicalPath: '/kontakt',
  },
  podpora: {
    title: 'FAQ: údržba, instalace a provoz mlžítek',
    description: 'Odpovědi na otázky k instalaci mlžítek, přívodu vody, spotřebě, údržbě, zazimování a chytrému řízení. Praktické podklady pro správce i provozovatele.',
    keywords: 'FAQ mlžná technika, údržba mlžítka, zazimování mlhoviště, instalace vodních prvků, certifikace pitná voda',
    canonicalPath: '/podpora',
  },
  sportoviste: {
    title: 'Mlžítka pro sportoviště a venkovní areály',
    description: 'Nerezová mlžítka pro sportoviště, běžecké areály, hřiště a odpočinkové zóny. Návrh umístění, napojení vody, ovládání a sezónního provozu.',
    canonicalPath: '/mlzitka-pro-sportoviste',
  },
  mestskyMobiliar: {
    title: 'Mlžítka jako součást městského mobiliáře',
    description: 'Designová nerezová mlžítka a mlžné prvky pro městský mobiliář, náměstí, parky a promenády. Návrh tvaru, kotvení, přívodu vody a údržby.',
    canonicalPath: '/mlzitka-mestsky-mobiliar',
  },
  mestOobce: {
    title: 'Mlžítka pro města a obce: návrh a výroba',
    description: 'Městská mlžítka, mlhoviště a mlžné brány pro náměstí, parky, školy a sportoviště. Návrh rozmístění, technické podklady, chytré řízení, instalace a servis.',
    keywords: 'mlžítka pro města, mlžítka pro obce, městská mlžítka, městské mlhoviště, ochlazování měst, ochlazení veřejného prostoru, mlžné brány, zakázková výroba',
    canonicalPath: '/mlzitka-pro-mesta-obce',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Návrh a zakázková výroba mlžítek pro města a obce',
          serviceType: 'Městská mlžítka, mlhoviště a mlžné brány',
          description: 'Návrh, vizualizace, zakázková výroba, instalace, Smart řízení a servis mlžných prvků pro veřejný prostor.',
          provider: { '@type': 'Organization', name: 'HolmTec s.r.o.', url: BASE_URL },
          areaServed: { '@type': 'Country', name: 'Česká republika' },
          audience: { '@type': 'Audience', audienceType: 'Města, obce, architekti a projektanti' },
          url: BASE_URL + '/mlzitka-pro-mesta-obce',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Co potřebujete pro první návrh?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Stačí fotografie nebo situační výkres místa, přibližné rozměry, očekávaný způsob využití a informace o dostupnosti vody a elektřiny.',
              },
            },
            {
              '@type': 'Question',
              name: 'Lze řešení přizpůsobit architektuře města?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ano. Zakázkové zpracování může řešit rozměry, konfiguraci, kotvení, návaznost na mobiliář i barevné a povrchové pojetí. Každé technické rozhodnutí následně potvrzuje projektová dokumentace.',
              },
            },
            {
              '@type': 'Question',
              name: 'Co obdrží obec před rozhodnutím?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Podle fáze projektu připravíme situační doporučení, variantu řešení, vizualizaci, technické požadavky a podklady pro cenovou nabídku.',
              },
            },
            {
              '@type': 'Question',
              name: 'Jak se řeší provoz a údržba?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Součástí návrhu může být Smart řízení, provozní režimy, vzdálená správa a plán servisu včetně přípravy na zimní období.',
              },
            },
          ],
        },
      ],
    },
  },
  parkyHriste: {
    title: 'Mlhoviště pro parky a dětská hřiště',
    description: 'Mlžítka a mlhoviště pro parky, dětská hřiště a veřejná prostranství. Návrh zóny, umístění prvků a provozní řešení podle konkrétního místa.',
    keywords: 'mlhoviště dětské hřiště, parkové mlžení, herní vodní prvky, bezpečné ochlazení dětí',
    canonicalPath: '/kategorie/parky-hriste',
  },
  koupaliste: {
    title: 'Mlžítka a mlhoviště pro koupaliště',
    description: 'Mlžítka a mlhoviště pro koupaliště, aquaparky a venkovní bazénové areály. Návrh mlžicí zóny, přívodu vody a provozu podle konkrétního místa.',
    keywords: 'mlhoviště koupaliště, mlžení aquapark, chladicí zóna bazén, nízkotlaké mlžení koupaliště',
    canonicalPath: '/kategorie/koupaliste',
  },
  architekti: {
    title: 'Mlžítka pro architekty a krajináře',
    description: 'Technické listy, 2D/3D výkresy a BIM dle konkrétního produktu. Podklady pro architekty a krajináře, vizualizace, reference a konzultace k projektu.',
    keywords: 'BIM modely mlžítka, DWG výkresy mlžná brána, podklady pro architekty, technická specifikace HolmTec, mlžítka pro krajináře',
    canonicalPath: '/kategorie/architekti',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Projektová podpora pro architekty a krajináře',
          serviceType: 'Technické podklady a návrh mlžných prvků do veřejného prostoru',
          description: 'Technické listy, 2D/3D podklady, BIM dle konkrétního produktu, vizualizace, reference a konzultace pro začlenění mlžítek do projektu.',
          provider: { '@type': 'Organization', name: 'HolmTec s.r.o.', url: 'https://holmtec.cz' },
          areaServed: { '@type': 'Country', name: 'Česká republika' },
          audience: { '@type': 'Audience', audienceType: 'Architekti, krajinářští architekti a projektanti' },
          url: BASE_URL + '/kategorie/architekti',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Jaké podklady jsou k mlžítkům dostupné pro projekt?',
              acceptedAnswer: { '@type': 'Answer', text: 'Podle konkrétního produktu poskytujeme technické listy, 2D/3D podklady, výkresy a u vybraných produktů BIM podklady. Dostupnost se ověřuje vždy pro zvolený model.' },
            },
            {
              '@type': 'Question',
              name: 'Lze připravit vizualizaci mlžítka přímo do navrhovaného prostoru?',
              acceptedAnswer: { '@type': 'Answer', text: 'Ano. Pro studii lze připravit návrhovou vizualizaci v konkrétním prostředí. Geometrie produktu se ověřuje proti referenčnímu podkladu a technické parametry se potvrzují podle zvoleného modelu.' },
            },
            {
              '@type': 'Question',
              name: 'Kde najdu realizace a lokalitní reference?',
              acceptedAnswer: { '@type': 'Answer', text: 'Realizace jsou propojené z produktových detailů a z referenční sekce webu. U jednotlivých realizací uvádíme lokalitu, použitý produkt a dostupná média.' },
            },
          ],
        },
      ],
    },
  },
  komercni: {
    title: 'Mlžení pro restaurace, hotely a komerční areály',
    description: 'Mlžítka a mlžné systémy pro terasy restaurací, hotely, showroomy a komerční areály. Návrh, nerezové provedení a řízení podle konkrétního provozu.',
    keywords: 'mlžení komerční prostory, mlžítka restaurace, mlžné terasy, ochlazení nákupní centrum, mlžení výrobní haly',
    canonicalPath: '/kategorie/komercni',
  },
  eventy: {
    title: 'Mlžení a mlžítka pro festivaly a eventy',
    description: 'Mlžítka a mlžné brány pro festivaly, sportovní akce a venkovní eventy. Proberte nákup nebo pronájem, rozmístění a podmínky provozu pro vaši akci.',
    keywords: 'mlžení festival, mlžítka na akce, mobilní mlžení, chlazení eventy, pronájem mlžítek',
    canonicalPath: '/kategorie/eventy',
  },
  outdoor: {
    title: 'Zahradní mlžítka pro terasy a wellness',
    description: 'Designová mlžítka pro soukromé zahrady, terasy, pergoly a wellness. Vyberte vhodný tvar, napojení vody a volitelné chytré ovládání podle prostoru.',
    keywords: 'mlžítka zahrada, venkovní mlžení, zahradní mlžná skulptura, ochlazení terasy, outdoor mlžítka',
    canonicalPath: '/kategorie/outdoor-zahrady',
  },
  art: {
    title: 'Zakázkové mlžné instalace a designové sochy',
    description: 'Zakázkové mlžné instalace a designové skulptury pro galerie, výstavy a veřejný prostor. Návrh propojuje architekturu, vodní mlhu a charakter místa.',
    keywords: 'mlžné umělecké instalace, art instalace mlha, site-specific mlžítko, designová skulptura mlha',
    canonicalPath: '/kategorie/art-instalace',
  },
  deti: {
    title: 'Mlžítka pro školky, školy a školní zahrady',
    description: 'Nerezová mlžítka pro mateřské a základní školy, školní zahrady a pobytové zóny. Návrh umístění, přívodu vody, bezpečného provozního režimu a údržby.',
    keywords: 'mlžítka pro školky, mlžítka pro školy, mlhoviště pro děti, ochlazení školní zahrady, mlžné prvky pro školky',
    canonicalPath: '/kategorie/skoly-skolky-deti',
  },
  dopravniUzly: {
    title: 'Mlžítka pro dopravní uzly, nádraží a terminály',
    description: 'Mlžicí prvky pro přednádražní prostory, zastávky, přestupní terminály a pěší přístupové trasy. Návrh zohledňuje pohyb cestujících, průchodnost, přívod vody a údržbu.',
    keywords: 'mlžítka dopravní uzly, ochlazování nádraží, mlžení zastávek, mlžítka pro terminály',
    canonicalPath: '/kategorie/dopravni-uzly',
  },
  sportovisteKategorie: {
    title: 'Sportoviště a rekreační areály: mlžicí zóny',
    description: 'Mlžicí zóny pro sportovní areály, tribuny, venkovní posilovny, běžecké trasy a odpočinková místa. Konfiguraci volíme podle provozu a nároků na odolnost.',
    keywords: 'mlžítka sportoviště, mlžicí zóny pro sport, ochlazování sportovních areálů',
    canonicalPath: '/kategorie/sportoviste',
  },
  hotelyResorty: {
    title: 'Mlžítka pro hotely, resorty a wellness areály',
    description: 'Designová mlžítka pro hotelové vstupy, terasy, zahrady, nádvoří a wellness areály. Návrh propojuje komfort hostů, architekturu a servisní přístup.',
    keywords: 'mlžítka hotely, mlžení teras, mlžítka wellness, ochlazování resortů',
    canonicalPath: '/kategorie/hotely-resorty',
  },
  verejneInstituce: {
    title: 'Mlžítka pro veřejné instituce a budovy',
    description: 'Řešení pro vstupy do veřejných budov, nádvoří, školní areály, úřady a instituce. Pomůžeme určit vhodné umístění, technickou přípravu i návazný servis.',
    keywords: 'mlžítka veřejné budovy, mlžení institucí, ochlazování veřejných areálů',
    canonicalPath: '/kategorie/verejne-instituce',
  },
  smartOvladani: {
    title: 'Řízení mlžítek HolmTec – intervaly a SMART SUPLA',
    description: 'Vlastní řídicí technologie MLŽIDLA od HolmTec. Intervalové mlžení, řídicí jednotka, vodní technologie, volitelná integrace SUPLA a možnosti vzdálené správy.',
    keywords: 'smart cooling, chytré městské ochlazování, automatizace mlžení, SUPLA mlžítka, řízení mlžného systému',
    canonicalPath: '/smart-ovladani',
  },
  vyhody: {
    title: 'Výhody a benefity nerezových mlžítek',
    description: 'Tepelný komfort, nízké nároky na provoz, jednoduchá správa a architektonická hodnota nerezových mlžítek ve veřejném i soukromém prostoru.',
    keywords: 'výhody mlžítek, přínosy vodní mlhy, nerezová mlžítka benefity, městské ochlazování',
    canonicalPath: '/vyhody',
  },
  keStazeni: {
    title: 'Ke stažení: manuály a technické podklady mlžítek',
    description: 'Návody k obsluze, údržbě a zazimování mlžítek. Výkresy, technické listy a projektové podklady pro architekty, obce i správce.',
    keywords: 'manuály mlžítka, technické listy mlžítka, návod k zazimování mlžítek, podklady HolmTec',
    canonicalPath: '/ke-stazeni',
  },
  ochranaZdravi: {
    title: 'Hygiena a ochrana zdraví u veřejných mlžítek',
    description: 'Praktické informace ke zdroji pitné vody, omezení stagnace, proplachu, filtraci a bezpečnému provozu mlžítek ve veřejném prostoru.',
    keywords: 'hygiena mlžítek, pitná voda mlhoviště, bezpečný provoz mlžítek, ochrana zdraví mlžení',
    canonicalPath: '/ochrana-zdravi',
  },
  servisUdrzba: {
    title: 'Servis, údržba a zazimování mlžítek',
    description: 'Předsezónní spuštění, kontrola trysek a filtrace, nastavení řízení a odborné zazimování nerezových mlžítek a mlžných bran HolmTec.',
    keywords: 'servis mlžítek, údržba mlhoviště, zazimování mlžítek, čištění trysek mlžítka',
    canonicalPath: '/servis-udrzba',
  },
  upravaVody: {
    title: 'Úprava a filtrace vody pro mlžítka',
    description: 'Filtrace a volitelné změkčování vody pro ochranu trysek nízkotlakých mlžítek před nečistotami a vodním kamenem.',
    keywords: 'úprava vody mlžítka, filtrace vody mlhoviště, změkčovač vody mlžení, ochrana trysek',
    canonicalPath: '/uprava-vody',
  },
  udrzitelnost: {
    title: 'Udržitelné ochlazení veřejného prostoru vodní mlhou',
    description: 'Řízená spotřeba vody, přirozené odpařování, dlouhá životnost nerezové oceli AISI 316L a udržitelný provoz městských mlžítek.',
    keywords: 'udržitelné ochlazování měst, spotřeba vody mlžítka, nerez AISI 316L životnost, adaptace na horko',
    canonicalPath: '/udrzitelnost',
  },
  partnerstvi: {
    title: 'Spolupráce a partnerství pro architekty, města a realizátory',
    description: 'Spolupráce s MLŽIDLA.cz pro architekty, města a realizační firmy. Technické podklady, návrh mlžné zóny a česká výroba HolmTec v Trutnově.',
    keywords: 'spolupráce mlžítka, partnerství architekti, podklady pro projektanty mlhoviště, výroba HolmTec',
    canonicalPath: '/partnerstvi',
  },
  mobilniMlzitka: {
    title: 'Mobilní mlžítka na míru: výroba i pronájem',
    description: 'Navrhujeme a vyrábíme mobilní nerezová mlžítka s přenosnými zátěžovými podstavci pro festivaly, městské slavnosti, zahrady a terasy.',
    keywords: 'mobilní mlžítka, přenosné mlžítko, mobilní mlžná brána, mlžítka na festivaly',
    canonicalPath: '/mobilni-mlzitka',
  },
  kalkulacka: {
    title: 'Kalkulačka spotřeby vody a provozu mlžítek',
    description: 'Spočítejte si orientační spotřebu vody a náklady na sezónní provoz nerezového mlžítka nebo mlhoviště podle počtu trysek a režimu řízení.',
    keywords: 'kalkulačka spotřeby vody mlžítko, provozní náklady mlhoviště, kolik vody spotřebuje mlžítko',
    canonicalPath: '/kalkulacka',
  },
  poradce: {
    title: 'AI Projektant mlžení: doporučení vhodné sestavy',
    description: 'Popište prostor a AI Projektant MLŽIDLA® doporučí vhodnou kolekci, rozsah sestavy a připraví zadání pro nezávaznou cenovou nabídku.',
    keywords: 'návrh mlžítka, výběr mlhoviště, poradce mlžení, konfigurace mlžítka',
    canonicalPath: '/poradce',
  },
  linea: {
    title: 'Mlžítko LINEA: sloupová kolekce pro města a parky',
    description: 'Minimalistické nerezové sloupové mlžítko LINEA v kulatém i hranatém profilu pro náměstí, promenády a moderní veřejná prostranství.',
    keywords: 'mlžítko LINEA, sloupové mlžítko, nerezový mlžný sloup, LINEA AVENUE',
    canonicalPath: '/linea',
  },
  zazimovaniMlzitek: {
    title: 'Zazimování mlžítek: příprava mlžítka na zimu',
    description: 'Jak správně zazimovat nerezové mlžítko, vodní rozvody, filtraci a armatury před mrazem. Odborný servis HolmTec i postup pro vlastní údržbu.',
    keywords: 'zazimování mlžítka, příprava mlhoviště na zimu, vypuštění mlžítka před mrazem',
    canonicalPath: '/blog/zazimovani-mlzitek',
  },
  obchodniPodminky: {
    title: 'Všeobecné obchodní podmínky a reklamační řád',
    description: 'Všeobecné obchodní podmínky, dodací a záruční podmínky společnosti HolmTec s.r.o. pro zakázkovou výrobu mlžítek MLŽIDLA.cz.',
    canonicalPath: '/obchodni-podminky',
  },
  gdpr: {
    title: 'GDPR a zásady ochrany osobních údajů',
    description: 'Zásady ochrany osobních údajů společnosti HolmTec s.r.o. při zpracování poptávek, objednávek a provozu webu MLŽIDLA.cz.',
    canonicalPath: '/gdpr',
  },
  vraceniZbozi: {
    title: 'Zásady pro vracení zboží a reklamace',
    description: 'Podmínky pro uplatnění reklamace a vracení zakázkově vyráběných nerezových mlžítek MLŽIDLA.cz společnosti HolmTec s.r.o.',
    canonicalPath: '/vraceni-zbozi',
  },
};