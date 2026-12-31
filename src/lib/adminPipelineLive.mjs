const LIVE_STATUS = {
  draft: 'calculation',
  pending_approval: 'calculation',
  approved: 'offer',
  sent: 'offer',
  accepted: 'order',
  ordered: 'order',
  in_production: 'order',
  completed: 'order',
};
const CLOSED_STATUSES = new Set(['cancelled', 'canceled', 'rejected', 'archived', 'lost', 'completed']);
const isTestOrder = (order) => /\b(test|ghost test|duplicita|nepoužívat)\b/i.test(
  [order.project_name, order.client_company, order.production_notes?.slice(0, 150)].join(' ')
);
const validAmount = (value) => typeof value === 'number' && Number.isFinite(value) && value > 0;
function toLiveCase(order) {
  const state = String(order.status || '').toLowerCase();
  const accepted = ['accepted', 'ordered', 'in_production', 'completed'].includes(state);
  const total = validAmount(order.total_price) ? order.total_price : null;
  return {
    key: 'base44-' + order.id,
    bt: order.quote_number || 'Bez čísla CN',
    quote: order.quote_number || '',
    brand: 'mlzidla',
    customer: order.client_company || order.client_name || 'Neuvedený zákazník',
    project: order.project_name || 'Neupřesněný projekt',
    product: order.product_name || order.description?.slice(0, 90) || 'Mlžítko',
    stage: LIVE_STATUS[state] || 'inquiry',
    date: order.updated_date ? new Date(order.updated_date).toLocaleDateString('cs-CZ') : '—',
    nextStep: accepted ? 'Ověřit výrobní a dodací stav podle zakázky.' : 'Ověřit stav nabídky a další komunikaci.',
    note: 'Živá evidence Base44 (ProjectOrder). Celková hodnota nemá ve schématu jednoznačně doložený režim DPH. Finální smluvní cenu a její DPH potvrďte objednávkou.',
    source: 'live',
    amountUnclassified: total,
    finalPrice: null,
    offerPrice: null,
    basePrice: null,
    priceStatus: total == null ? 'Cena zatím neověřena' : (accepted ? 'Evidovaná částka objednávky – režim DPH ověřit' : 'Evidovaná částka – nepotvrzená finální cena'),
    orderUrl: order.quote_pdf_url || order.quote_drive_file_url || '',
    folderUrl: order.drive_case_folder_url || '',
    gmail: '',
  };
}
export function buildAdminLiveCases(rows) {
  const unique = new Map();
  (Array.isArray(rows) ? rows : []).forEach((order) => {
    if (!order?.id || isTestOrder(order) || CLOSED_STATUSES.has(String(order.status || '').toLowerCase())) return;
    const key = order.quote_number || order.id;
    if (!unique.has(key)) unique.set(key, toLiveCase(order));
  });
  return Array.from(unique.values());
}
