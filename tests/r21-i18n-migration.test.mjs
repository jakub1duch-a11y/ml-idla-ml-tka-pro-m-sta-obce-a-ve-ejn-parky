import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROUTE_MAP, SUPPORTED_LOCALES, LOCALE_CONFIG } from '../src/lib/i18n.js';
import { getLocalizedPage } from '../src/lib/localized-content.js';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const titleCase = (s) => s[0].toUpperCase()+s.slice(1);
const routes = Object.entries(ROUTE_MAP).flatMap(([routeKey, paths]) => SUPPORTED_LOCALES.filter(locale => locale !== 'cs').map(locale => ({
  routeKey, locale, path: paths[locale], component: 'Localized'+titleCase(locale)+titleCase(routeKey)
})));

test('all 60 translated pages have explicit literal route paths and distinct SEO scanner names', () => {
  assert.equal(routes.length, 60);
  assert.equal(new Set(routes.map(r=>r.path)).size, 60);
  const app = read('src/App.jsx');
  const missing = routes.filter(({path, component}) => !app.includes('<Route path="'+path+'" element={<'+component+' />} />'));
  assert.deepEqual(missing.map(r=>r.path), []);
  const wrappers = read('src/pages/LocalizedRoutes.jsx');
  for (const {component,routeKey} of routes) {
    assert.ok(wrappers.includes('export const '+component+' = () => <LocalizedLanding routeKey="'+routeKey+'" />;'), component);
  }
});

test('static HTML exposes the same translated heading, content, metadata and real navigation on all 60 pages', () => {
  for (const {locale,path,routeKey} of routes) {
    const page=getLocalizedPage(routeKey,locale);
    const html=read('dist'+path+'/index.html');
    assert.ok(html.includes('<html lang="'+LOCALE_CONFIG[locale].htmlLang+'">'), path+' lang');
    assert.ok(html.includes('<link rel="canonical" href="https://mlzidla.cz'+path+'" />'), path+' canonical');
    assert.ok(html.includes('<h1>'), path+' no-JS heading');
    assert.ok(html.includes(page.heading.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')), path+' heading');
    assert.ok(html.includes('href="'+ROUTE_MAP[routeKey==='inquiry'?'contact':'inquiry'][locale]+'"'), path+' localized project CTA');
    assert.equal((html.match(/<link rel="alternate" hreflang=/g)||[]).length, 7, path+' alternate count');
  }
});

test('working SPIRÁLA slug is preserved and both old ASCII aliases are explicit, not wildcarded', () => {
  const app=read('src/App.jsx');
  for(const alias of ['/produkt/mlzna-spirala','/produkt/spirala']) {
    assert.ok(app.includes('<Route path="'+alias+'" element={<PreserveLegacyRedirect to="/produkt/mlzna-spirála" />} />'), alias);
  }
  assert.ok(app.includes('search: location.search'));
  assert.ok(app.includes('hash: location.hash'));
  assert.ok(app.includes('path="/p/:slug" element={<CustomPageView />}'));
  for(const alias of ['/produkt/mlzna-spirala','/produkt/spirala','/produkt/tepee-vodni-mlha']) {
    const html=read('dist'+alias+'/index.html');
    assert.ok(html.includes('location.search'), alias+' query');
    assert.ok(html.includes('location.hash'), alias+' fragment');
  }
});
