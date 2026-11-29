export { priceQuestion, safeAdvisorReply, PRICE_POLICY, MULTI_UNIT_POLICY } from '../../base44/shared/inquiryPolicy.mjs';
export const WATER_OPTIONS = {
  unknown: 'Zatím nevím',
  ready_at_location: 'Přívod vody je připraven',
  in_manhole: 'Přívod vody v šachtě',
  requires_route: 'Přívod vody je potřeba vyřešit',
};
export function normalizeQuantity(value) {
  const normalized = String(value ?? '').trim();
  if (!/^\d+$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isSafeInteger(number) && number >= 1 && number <= 10000 ? number : null;
}
export function getInquiryChannel(value) {
  return value === 'whatsapp' ? 'whatsapp_link' : value === 'poradce' ? 'advisor_form' : 'website_form';
}
export function inquiryHref(pathname, source) {
  const params = new URLSearchParams();
  if (source === 'whatsapp' || source === 'poradce') params.set('zdroj', source);
  const match = String(pathname || '').match(/^\/produkt2?\/([a-zA-Z0-9_-]+)\/?$/);
  if (match) params.set('produkt', match[1]);
  return '/poptavka' + (params.size ? '?' + params : '');
}
export function buildInquiryDetails({quantity, location, space, water, assembly = false}) {
  const count = normalizeQuantity(quantity);
  const place = String(location || '').trim().slice(0, 200);
  const usage = String(space || '').trim().slice(0, 150);
  const waterLabel = Object.prototype.hasOwnProperty.call(WATER_OPTIONS,water) ? WATER_OPTIONS[water] : '';
  const fields = {};
  if (count !== null && !assembly) fields.quantity = count;
  if (place) fields.installation_location = place;
  if (waterLabel) fields.water_connection_state = water;
  const summary = ['Upřesnění poptávky:',
    assembly ? '' : 'Počet kusů: ' + (count ?? 'zatím neurčen'),
    place ? 'Místo instalace: ' + place : '',
    usage ? 'Typ prostoru: ' + usage : '',
    waterLabel ? 'Přívod vody: ' + waterLabel : '',
  ].filter(Boolean).join('\n');
  return {summary, fields};
}
export function mergeInquirySummary(current, previous, next) {
  let original = String(current || '').trim();
  if (previous && original === previous) original = '';
  else if (previous && original.endsWith('\n\n'+previous)) original = original.slice(0,-(previous.length+2)).trimEnd();
  return [original, next].filter(Boolean).join('\n\n');
}
