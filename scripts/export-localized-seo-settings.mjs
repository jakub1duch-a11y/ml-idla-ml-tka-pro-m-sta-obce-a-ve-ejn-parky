// Produce a review-only partial Base44 SEO settings payload for the 60 exact
// component names recognized by the explicit router. This script performs no
// API calls. Only apply after verifying the published route discovery and
// obtaining separate approval; do not change global SEO/auth settings.
import { ROUTE_MAP, SUPPORTED_LOCALES } from '../src/lib/i18n.js';
import { getLocalizedPage } from '../src/lib/localized-content.js';
const cap = s => s[0].toUpperCase()+s.slice(1);
const pages = {};
for (const routeKey of Object.keys(ROUTE_MAP)) {
  for (const locale of SUPPORTED_LOCALES.filter(x=>x!=='cs')) {
    const page=getLocalizedPage(routeKey,locale);
    const title=page.title.toLowerCase().includes('mlžidla.cz') ? page.title : page.title+' | MLŽIDLA.cz';
    pages['Localized'+cap(locale)+cap(routeKey)]={title,description:page.description};
  }
}
process.stdout.write(JSON.stringify({settings:{pages}},null,2)+'\n');
