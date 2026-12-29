import { isApprovedGuideProposal } from './approvedGuideProposals';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';

const norm = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const isImage = (url) => /\.(jpe?g|png|webp)(\?|$)/i.test(String(url || ''));

// Produktová řada: fotografie realizace se přiřadí jen modelům stejné řady.
// „steblo“ a „linea“ jsou před „gate“: STÉBLO GATE a LINEA CE GATE nejsou tvarem BRÁNA GATE.
const FAMILIES = ['kruh', 'steblo', 'linea', 'gate', 'bendy', 'mrak', 'teepee', 'aura', 'mrkev', 'kvet', 'lizatko', 'ostrev', 'armist', 'spirala', 'volavka', 'kapr'];

// Které realizace odpovídají zvolenému typu prostoru (zobrazí se jako první).
const SPACE_REAL = {
  city: (r) => r.category === 'mestsky',
  garden: (r) => r.category === 'soukromy',
  event: (r) => r.category === 'event',
  school: (r) => /skol/.test(norm(`${r.name} ${r.client}`)),
};

const SPACE_ENVIRONMENTS = {
  city: ['namesti', 'promenada', 'mestsky_park', 'maly_mestsky_park'],
  garden: ['rezidencni_zahrada'],
  school: ['skola_skolka', 'hriste'],
  sport: ['sportoviste', 'koupaliste', 'hriste'],
  gastro: ['gastro_terasa', 'hotel_wellness'],
  event: ['event'],
};

const ENVIRONMENT_LABELS = {
  rezidencni_zahrada: 'Zahrada', maly_mestsky_park: 'Menší park', mestsky_park: 'Městský park', namesti: 'Náměstí',
  promenada: 'Promenáda', skola_skolka: 'Škola a školka', sportoviste: 'Sportoviště', hriste: 'Hřiště',
  custom: 'Návrh umístění', gastro_terasa: 'Terasa restaurace', hotel_wellness: 'Hotel a wellness', koupaliste: 'Koupaliště', event: 'Letní akce',
};

const uniqueByUrl = (items) => [...new Map(items.map((item) => [item.url, item])).values()];

// Zveřejněné realizace stejné produktové řady; odpovídající zvolenému prostoru jdou první.
export function getReferences(product, realizace, space) {
  const family = FAMILIES.find((key) => norm(`${product.slug} ${product.name}`).includes(key));
  if (!family) return [];
  const fits = SPACE_REAL[space] || (() => false);
  return realizace.filter((r) => norm(r.product_used).includes(family)).sort((a, b) => fits(b) - fits(a));
}

export function getRealPhotos(references) {
  const photos = references
    .flatMap((r) => [...new Set([r.image_url, ...(r.gallery_urls || [])])].filter(isImage).slice(0, 4)
      .map((url) => ({ url, label: r.location || r.name })));
  return uniqueByUrl(photos).slice(0, 8);
}

export function getVisuals(product, renders, space) {
  const preferred = SPACE_ENVIRONMENTS[space] || [];
  const fits = (item) => preferred.includes(item.visualization_environment);
  const visuals = renders
    .filter((item) => isApprovedGuideProposal(item, product.slug) && isImage(item.file_url)
      && isProductMediaAllowed(product, item.file_url, item.file_name, item.media_group))
    .sort((a, b) => fits(b) - fits(a) || Boolean(b.visualization_is_primary) - Boolean(a.visualization_is_primary))
    .map((item) => ({ url: item.file_url, label: ENVIRONMENT_LABELS[item.visualization_environment] || item.visualization_environment || 'Návrh umístění' }));
  return uniqueByUrl(visuals).slice(0, 4);
}