// Post-build step: generates a static index.html per route with the correct
// <title>, meta description/keywords, canonical link and Open Graph / Twitter
// tags baked directly into the HTML (not set via client-side JS).
//
// Why: this app is a client-rendered SPA. Before this script ran, every route
// was served the exact same generic index.html — meaning social link
// previews (Facebook, LinkedIn, WhatsApp, Slack, X) and any crawler that
// doesn't execute JS always saw the homepage's title/description/image,
// regardless of which page was actually shared or crawled.
//
// This script writes dist/<route>/index.html for every static page defined
// in SEO_PAGES, with its own baked-in metadata. Static hosts serve an exact
// file match (dist/kontakt/index.html for a request to /kontakt) before
// falling back to the SPA's catch-all index.html, so this works without any
// server-side routing changes.
//
// Published product routes use a metadata snapshot so direct links work on
// static hosts without a SPA rewrite. Product data is still loaded live by
// the application. Blog and reference detail routes need separate snapshots.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mistGuides, guideSEO } from '../src/lib/mistGuides.js';
import { SEO_PAGES } from '../src/lib/seo.js';
import { REFERENCE_ROUTE_PAGES } from '../src/lib/reference-route-meta.js';
import { LOCALIZED_SEO_PAGES } from '../src/lib/localized-content.js';
import { LOCALE_CONFIG, ROUTE_MAP, getLanguageAlternates, getRouteKeyFromPath } from '../src/lib/i18n.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const BASE_URL = 'https://mlzidla.cz';
const SITE_NAME = 'MLŽIDLA.cz';
const DEFAULT_IMAGE = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/84af07a7b_0d4b710a-7605-463b-835a-71e89991f12d.jpg';

// Legacy fallback files are exact, not wildcarded. Base44's separate URL
// redirects API can add HTTP 301 rules on the published domain after approval.
// These files remain a client fallback and must retain campaign query/hash.
const LEGACY_REDIRECTS = {
  '/mlzidla-mlzitka': '/katalog-mlzitek',
  '/katalog': '/katalog-mlzitek',
  '/mlzidla': '/katalog-mlzitek',
  '/product-category/vodni-mlzitka': '/katalog-mlzitek',
  '/ai-vizualizace': '/poptavka',
  '/spoluprace': '/partnerstvi',
  '/mobilni-mlzitka-prodej': '/mobilni-mlzitka',
  '/kategorie/mesta-obce': '/mlzitka-pro-mesta-obce',
  '/parky': '/kategorie/parky-hriste',
  '/parky-a-hriste': '/kategorie/parky-hriste',
  '/gate70': '/produkt/mlzna-brana-gate',
  '/produkt/gate70': '/produkt/mlzna-brana-gate',
  '/produkt/tepee-vodni-mlha': '/produkt/teepee',
  '/produkt/mrak': '/produkt/mlzny-mrak-1414',
  '/produkt/mlzitko-mrak': '/produkt/mlzny-mrak-1414',
  '/produkt/brana-bendy': '/produkt/mlzna-brana-steblo',
  '/produkt/mlzna-spirala': '/produkt/mlzna-spirála',
  '/produkt/spirala': '/produkt/mlzna-spirála',
  '/produkt/linea-solo': '/produkt/Linea-ce',
  '/produkt/linea-ce': '/produkt/Linea-ce',
  '/reference/mlzitka-pro-zoo-praha': '/blog/zoo-praha-mlzitka-sest-nerezovych-soch',
  '/reference/6a42491409abbf575447aaeb': '/blog/zoo-praha-mlzitka-sest-nerezovych-soch',
  '/reference/6a60d9d9702abda4e28159d3': '/blog/zoo-praha-mlzitka-sest-nerezovych-soch',
  '/reference/6a480e05664f948152611f5f': '/reference/mlzitko-mrak-materska-skola-siskova',
  '/reference/6a480c0da87022c6c9559115': '/reference/mlzitko-aura-domov-palata-praha-5',
  '/reference/6a72947ef1579cba611a2f6b': '/reference/mlzitko-mrak-soukroma-zahrada',
  '/reference/6a71d1ff57598752eed27bfb': '/reference/bendy-jicinske-namesti',
  '/reference/6a9fdf2f153be3ee13d70207': '/reference/bendy-linea-rodinna-zahrada',
  '/reference/6a6b8d1d553d8991f46cd6a3': '/reference/mestska-mlzna-brana-gate',
  '/reference/6a450e035aef0b45b2a8728f': '/reference/mesto-polna-mlzitko-mrkev',
  '/reference/6ac7164f1b394c252d836779': '/reference/bendy-nemojov',
  '/reference/6ac7164f1b394c252d83677a': '/reference/teepee-nove-mesto-na-morave',
  '/mlziste': '/mlhoviste',
  '/realizace': '/reference',
  '/domu': '/',
  '/hello-world': '/',
  '/category/uncategorized': '/blog',
  '/mlzici-brany': '/mlzne-brany',
  '/terms-privacy': '/gdpr',
  '/faq': '/podpora',
  '/technologie': '/jak-to-funguje',
  '/chytra-mlzidla': '/smart-ovladani',
  '/manualy': '/ke-stazeni',
  '/kolekce/city': '/mestske-mlzitka',
  '/kolekce/garden': '/zahradni-mlzitka',
  '/kolekce/art': '/zakazkova-mlzitka',
};

const productPages = JSON.parse(readFileSync(join(__dirname, '..', 'src', 'lib', 'product-page-meta.json'), 'utf-8'));

const template = readFileSync(join(distDir, 'index.html'), 'utf-8');

function escapeAttr(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeText(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderPage(page) {
  const fullTitle = `${page.title} | ${SITE_NAME}`;
  const locale = page.locale || 'cs';
  const localeConfig = LOCALE_CONFIG[locale] || LOCALE_CONFIG.cs;
  const imagePath = page.image || DEFAULT_IMAGE;
  const img = imagePath.startsWith('http') ? imagePath : `${BASE_URL}${imagePath}`;
  const url = `${BASE_URL}${page.canonicalPath}`;
  let html = template;

  html = html.replace(/<html lang=".*?">/s, `<html lang="${localeConfig.htmlLang}">`);
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeAttr(fullTitle)}</title>`);
  html = html.replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${escapeAttr(page.description)}" />`);
  if (page.keywords) {
    html = html.replace(/<meta name="keywords" content=".*?" \/>/s, `<meta name="keywords" content="${escapeAttr(page.keywords)}" />`);
  }
  html = html.replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${url}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${url}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${escapeAttr(fullTitle)}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${escapeAttr(page.description)}" />`);
  html = html.replace(/<meta property="og:image" content=".*?" \/>/s, `<meta property="og:image" content="${img}" />`);
  html = html.replace(/<meta property="og:locale" content=".*?" \/>/s, `<meta property="og:locale" content="${localeConfig.ogLocale}" />`);
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${escapeAttr(fullTitle)}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`);
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/s, `<meta name="twitter:image" content="${img}" />`);

  const routeKey = getRouteKeyFromPath(page.canonicalPath);
  const alternates = page.alternates || (routeKey ? getLanguageAlternates(routeKey) : []);
  const alternateTags = alternates.map(({ hreflang, path }) => `    <link rel="alternate" hreflang="${escapeAttr(hreflang)}" href="${BASE_URL}${escapeAttr(path)}" />`).join('\n');
  if (alternateTags) html = html.replace('</head>', `${alternateTags}\n  </head>`);

  // Include verified route-specific JSON-LD in the HTML response so crawlers
  // can parse it without executing JavaScript. Client SEO updates this ID.
  if (page.jsonLd) {
    const structuredData = JSON.stringify(page.jsonLd).replace(/</g, '\\u003c');
    html = html.replace('</head>', `    <script type="application/ld+json" id="json-ld-seo">${structuredData}</script>\n  </head>`);
  }

  // Make the main contact and inquiry copy readable in the initial HTML.
  // React replaces this static content when the interactive page mounts.
  const staticContent = {
    '/produkt/aura-mlzitko': '<main aria-label="Mlžítko AURA"><h1>Mlžítko AURA</h1><p>Designové nerezové mlžítko AURA s kruhovou hlavicí pro zahrady, terasy a wellness. Provedení AURA 700 a AURA 900; konkrétní možnosti umístění a ovládání podle projektu.</p><h2>Provedení a provoz mlžítka</h2><p>Výběr a napojení přizpůsobíme prostoru a provozním podmínkám. Prohlédněte si <a href="/katalog-mlzitek">další mlžítka</a> nebo <a href="/poptavka?produkt=aura-mlzitko">poptat mlžítko AURA</a>.</p></main>',
    '/katalog-mlzitek': '<main aria-label="Katalog MLŽIDLA.cz"><h1>Mlžítka, mlžné brány a mlžné prvky</h1><p>Nerezová mlžítka pro města, parky, školy, hřiště a zahrady. Vyberte vhodné mlžítko podle prostoru a provozu.</p><p><a href="/produkt/aura-mlzitko">Mlžítko AURA</a> · <a href="/produkt/teepee">TEEPEE</a> · <a href="/produkt/mlzitko-bendy">BENDY</a> · <a href="/poptavka">Poptat řešení</a></p></main>',
    '/kontakt': '<main aria-label="Kontakt MLŽIDLA.cz"><h1>Kontakt na výrobce mlžítek a mlžných bran</h1><p>HolmTec v Trutnově připravuje nerezová městská mlžítka, mlhoviště, zahradní mlžítka a mlžné brány pro náměstí, parky, školy, terasy a soukromé zahrady. Konzultujeme rozměry prostoru, přívod vody, umístění, ovládání a servis.</p><p>Telefon: +420 774 700 390. E-mail: obchod1@holmtec.cz.</p></main>',
    '/poptavka': '<main aria-label="Poptávka MLŽIDLA.cz"><h1>Nezávazná poptávka mlžítka, mlhoviště nebo mlžné brány</h1><p>Navrhujeme nerezová městská a zahradní mlžítka, mlhoviště, sestavy mlžítek a průchozí mlžné brány pro obce, parky, školy, veřejná prostranství a zahrady.</p><p>Pro poptávku připravte místo instalace, přibližné rozměry a informace o dostupnosti vody. Podle konkrétního zadání navrhneme technické řešení, řízení provozu a cenu.</p></main>',
    '/navrh-do-prostoru': '<main aria-label="Návrh mlžení pro váš prostor"><h1>Připravíme vám návrh přímo do vašeho prostoru</h1><p>Označte místo, popište jeho využití a přiložte podklady. Tým MLŽIDLA připraví návrh podle konkrétního zadání a domluveného rozsahu, nikoli okamžitou automatickou vizualizaci.</p><p><a href="/poptavka">Základní poptávkový formulář</a></p></main>',
    '/mlhoviste': '<main aria-label="Mlžiště a mlhoviště"><h1>Mlžiště a mlhoviště: venkovní mlžítka pro ochlazení prostoru</h1><p>Mlžiště neboli mlhoviště tvoří jedno nebo více mlžítek, která vytvářejí jemnou vodní mlhu. MLŽIDLA navrhujeme pro náměstí, parky, školy, promenády a další veřejné plochy. Počet mlžítek, rozestupy, přívod vody a způsob řízení závisí na místě instalace.</p><h2>Jak navrhnout mlžiště</h2><p>Pro návrh mlhoviště posuzujeme velikost plochy, pohyb návštěvníků, dostupný tlak a průtok vody, směr větru, kotvení a servisní přístup. Nízkotlaké varianty mohou pracovat bez vysokotlakého čerpadla.</p><p><a href="/poptavka">Poptat mlžiště nebo mlhoviště</a></p></main>',
    '/mlzitka-pro-sportoviste': '<main><h1>Mlžítka pro sportoviště a venkovní sportovní areály</h1><p>Nerezová mlžítka pro venkovní sportoviště, běžecké areály a odpočinkové zóny. Navrhujeme umístění mimo kolizní trasy, přívod vody, provozní režim a údržbu.</p><p><a href="/poptavka">Poptat mlžítko pro sportoviště</a></p></main>',
    '/mlzitka-mestsky-mobiliar': '<main><h1>Mlžítka jako součást městského mobiliáře</h1><p>Designová nerezová mlžítka, mlžné brány a mlžné prvky pro náměstí, parky a promenády. Řešíme tvar, kotvení, vodu a návaznost na veřejný prostor.</p><p><a href="/poptavka">Poptat městský mlžný prvek</a></p></main>',
    '/mestske-mlzitka': '<main aria-label="Městská kolekce mlžítek"><h1>Městská mlžítka pro náměstí, parky a obce</h1><p>Nerezová městská mlžítka MLŽIDLA jsou určena pro návrhy venkovního ochlazování ve veřejném prostoru. Samostatné mlžítko, mlžná brána nebo sestava mlžítek může doplnit park, náměstí, pěší zónu či školní areál.</p><h2>Výběr městského mlžítka</h2><p>Pro městská mlžítka řešíme rozměry, umístění, napojení vody, kotvení, provozní cykly a případné chytré řízení. Konkrétní variantu a technické parametry ověřujeme podle projektu.</p><p><a href="/poptavka">Poptat městská mlžítka</a></p></main>',
    '/rezidencni-mlzeni': '<main aria-label="Zahradní kolekce mlžítek"><h1>Zahradní mlžítka a mlžítko na terasu</h1><p>Zahradní kolekce MLŽIDLA zahrnuje nerezová mlžítka pro soukromé zahrady, terasy, pergoly a venkovní odpočinkové zóny. Zahradní mlžítko vytváří jemnou vodní mlhu a může být součástí výsadby nebo zahradní architektury.</p><h2>Jak vybrat zahradní mlžítko</h2><p>Při návrhu řešíme velikost terasy či zahrady, umístění mlžítka, dostupnost vody, vhodný provozní režim a volitelné ovládání. Výběr konkrétního modelu přizpůsobíme prostoru.</p><p><a href="/poptavka">Poptat zahradní mlžítko</a></p></main>',
    '/zakazkova-mlzitka': '<main aria-label="Zakázková mlžítka"><h1>Zakázková mlžítka a mlžné sochy na míru</h1><p>Zakázková mlžítka MLŽIDLA vznikají podle požadavků konkrétního místa. Navrhujeme nerezové mlžítko, mlžnou sochu nebo sestavu mlžítek pro města, parky, školy, zahrady a architektonické instalace.</p><h2>Návrh mlžítka na míru</h2><p>Z fotografie, skici nebo půdorysu připravíme návrh tvaru a umístění. Před výrobou ověřujeme geometrii, materiál, kotvení, vodní připojení a možnosti údržby.</p><p><a href="/poptavka">Poptat zakázkové mlžítko</a></p></main>',
    '/pronajem': '<main aria-label="Pronájem mlžítek GO"><h1>Pronájem mobilních mlžítek MLŽIDLA GO</h1><p>Mobilní mlžítka a mlžné brány GO lze poptat pro festivaly, firemní akce, sportovní události a letní programy. Pronájem mlžítka zahrnuje návrh vhodného počtu a rozmístění podle místa, termínu a provozních podmínek.</p><h2>Mlžítko na akci: co připravit</h2><p>Pro pronájem mlžítek potřebujeme znát datum akce, místo instalace, předpokládaný počet návštěvníků a dostupnost vody. Podle konkrétního prostoru posoudíme stabilitu mobilní sestavy, vedení hadic a technické zajištění.</p><p><a href="/poptavka">Poptat pronájem mlžítek</a></p></main>',
  }[page.canonicalPath];
  const guide = mistGuides.find(item => '/blog/' + item.slug === page.canonicalPath);
  if (guide) {
    const sections = guide.parts.map(([title, body]) => `<h2>${escapeAttr(title)}</h2><p>${escapeAttr(body)}</p>`).join('');
    const content = `<article><h1>${escapeAttr(guide.title)}</h1><p>${escapeAttr(guide.lead)}</p>${sections}<a href="/aplikace/mlha-ve-vetru.html?ukazka=${guide.slug}#${guide.link}">${escapeAttr(guide.button)}</a></article>`;
    html = html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  }
  if (staticContent) html = html.replace('<div id="root"></div>', `<div id="root">${staticContent}</div>`);

  // Reuse the visible, translated page copy rather than serving an empty root
  // for non-JavaScript clients. Do not generate technical claims or a fake form.
  if (page.locale && page.locale !== 'cs' && page.heading) {
    const inquiry = ROUTE_MAP.inquiry[locale];
    const contact = ROUTE_MAP.contact[locale];
    const primary = page.routeKey === 'inquiry' ? contact : inquiry;
    const sections = page.sections.map(([title, body]) => `<section><h2>${escapeText(title)}</h2><p>${escapeText(body)}</p></section>`).join('');
    const secondary = ROUTE_MAP.references[locale];
    const content = `<main class="mx-auto max-w-7xl px-5 py-16"><h1>${escapeText(page.heading)}</h1><p>${escapeText(page.lead)}</p>${sections}<p><a href="${escapeAttr(primary)}">${escapeText(page.primaryCta)}</a> · <a href="${escapeAttr(secondary)}">${escapeText(page.secondaryCta)}</a></p></main>`;
    html = html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  }

  return html;
}

let count = 0;
const pagesToRender = [...Object.values(SEO_PAGES), ...mistGuides.map(guideSEO), ...LOCALIZED_SEO_PAGES, ...REFERENCE_ROUTE_PAGES, ...productPages.filter(page => /^\/produkt\/[\p{L}\p{N}-]+$/u.test(page.canonicalPath))];
for (const page of pagesToRender) {
  if (!page.canonicalPath) continue;

  const html = renderPage(page);

  if (page.canonicalPath === '/') {
    // Overwrite the root index.html so the homepage itself also gets its
    // (already-correct, but now baked-in) tags.
    writeFileSync(join(distDir, 'index.html'), html);
  } else {
    const outDir = join(distDir, page.canonicalPath.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html);
  }
  // Numeric reference URLs used by older links load the same SPA document
  // with the preferred readable canonical URL.
  for (const alias of page.aliasPaths || []) {
    const outDir = join(distDir, alias.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html);
  }
  count++;
}

let redirectCount = 0;
for (const [fromPath, toPath] of Object.entries(LEGACY_REDIRECTS)) {
  const targetUrl = `${BASE_URL}${toPath === '/' ? '/' : toPath}`;
  const navigationUrl = fromPath === '/faq' ? toPath + '#caste-dotazy' : toPath;
  const outDir = join(distDir, fromPath.replace(/^\//, ''));
  mkdirSync(outDir, { recursive: true });
  const redirectHtml = `<!doctype html>
<html lang="cs">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${escapeAttr(targetUrl)}" />
    <title>Přesměrování | ${SITE_NAME}</title>
    <script>const next = new URL(${JSON.stringify(navigationUrl)}, window.location.origin); next.search = window.location.search; if (window.location.hash) next.hash = window.location.hash; window.location.replace(next.href);</script>
  </head>
  <body>
    <p>Tato adresa byla přesunuta. <a href="${escapeAttr(navigationUrl)}">Pokračovat na MLŽIDLA.cz</a>.</p>
  </body>
</html>`;
  writeFileSync(join(outDir, 'index.html'), redirectHtml);
  redirectCount++;
}

// Keep the sitemap in sync with all statically rendered canonical pages (including products/locales).
// Merge the curated sitemap from public/ so established category/reference URLs are preserved.
const sitemapPath = join(distDir, 'sitemap.xml');
const existingSitemap = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf-8') : '';
const existingUrls = [...existingSitemap.matchAll(/<loc>\s*(https:\/\/mlzidla\.cz[^<]*)\s*<\/loc>/g)].map((match) => {
  try { return new URL(match[1]).pathname; } catch { return null; }
}).filter(Boolean);
const excludedRedirectPaths = new Set(Object.keys(LEGACY_REDIRECTS).map((path) => path.replace(/\/+$/, '') || '/'));
const canonicalPaths = new Set([
  ...existingUrls,
  ...pagesToRender.map((page) => page.canonicalPath).filter(Boolean),
]);
for (const path of excludedRedirectPaths) canonicalPaths.delete(path);
const sitemapEntries = [...canonicalPaths]
  .filter((path) => path.startsWith('/') && !path.includes('?') && !path.includes('#'))
  .map((path) => {
    const loc = new URL(path, BASE_URL).href;
    const priority = path === '/' ? '1.0' : path.startsWith('/produkt/') ? '0.8' : '0.7';
    return `  <url><loc>${loc.replace(/&/g, '&amp;')}</loc><changefreq>weekly</changefreq><priority>${priority}</priority></url>`;
  })
  .join('\n');
writeFileSync(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`);

console.log(`[prerender-seo] wrote ${count} pre-rendered SEO page(s), ${redirectCount} legacy redirect document(s), and ${canonicalPaths.size} sitemap URL(s).`);

