export const REQUEST_TYPES = [
  { id: 'general', label: 'Obecná poptávka' },
  { id: 'tryska', label: 'Tryska' },
  { id: 'rozptylovac', label: 'Rozptylovač' },
  { id: 'mlzna-brana', label: 'Mlžná brána' },
];
export const validQuantity = value => /^\d+$/.test(String(value)) && Number(value) >= 1 && Number(value) <= 100;
export const requestLabel = id => REQUEST_TYPES.find(x => x.id === id)?.label || REQUEST_TYPES[0].label;
export const requestType = id => REQUEST_TYPES.some(x => x.id === id) ? id : 'general';
const safe = (value, max = 200) => String(value ?? '').replace(/[\r\n\t]/g, ' ').trim().slice(0, max);
export function quickMetadata({type, count, location, product, assembly, variant, description, operating}) {
  type = requestType(type);
  if ((assembly || type !== 'general') && !validQuantity(count)) throw Error('invalid_quantity');
  const chosen = type !== 'general';
  const lines = [
    chosen ? 'Požadovaný typ: ' + requestLabel(type) : '',
    chosen && !assembly ? 'Požadovaný počet: ' + Number(count) : '',
    location ? 'Lokalita: ' + safe(location) : '',
    variant ? 'Vybraná varianta: ' + safe(variant) : '',
    assembly || '', operating || '',
  ].filter(Boolean);
  if (!String(description ?? '').trim() && !chosen && !assembly) throw Error('invalid_description');
  const productValue = safe(product) || (chosen ? requestLabel(type) : '');
  return {
    produkt: productValue,
    service_type: productValue || 'general_inquiry',
    ...(assembly || chosen ? {quantity:Number(count),request_type:'standard'} : {}),
    ...(location ? {installation_location:safe(location)} : {}),
    zprava:[String(description ?? '').trim(), ...lines, ...(chosen || assembly ? ['Nízkotlaké řešení; konečné parametry ověříme podle místa.'] : [])].filter(Boolean).join('\n\n'),
  };
}
export function operatingDescription(params) {
  const keys = [
    ['rezim','Režim'],['doba_h','Provozní okno (h)'],['mlzeni_min','Mlžení (min)'],
    ['pauza_min','Pauza (min)'],['pocet_spusteni','Počet spuštění'],['spotreba_model_l','Model spotřeby (l)']
  ];
  const entries = keys.map(([k,label]) => [label,safe(params.get(k),80)]).filter(([,v])=>v);
  return entries.length ? 'Orientační vstupy z kalkulátoru (k ověření):\n'+entries.map(([k,v])=>k+': '+v).join('\n') : '';
}

