// Evidence MERLIN a BT: čtení a zápis listu „Poptávky“ a přenos provozních dat
// (zakázky, výroba) do stejného sešitu. Jediný zdroj pravdy pro administraci i pro Merlina.
import { ensureSheet, ensureHeaders, upsertRowByKey } from './googleSheets.ts';
import { assertBusinessAccount, getVerifiedGoogleAccount } from './businessWorkflowGuard.mjs';
import { book } from './webIntake.mjs';

const API = `https://sheets.googleapis.com/v4/spreadsheets/${book}`;
const INQUIRIES = 'Poptávky';
// Sloupce, které smí evidence přepisovat. Ostatní zapisuje jen příjem poptávky.
const EDITABLE = { bt: 'B', processing: 'E', next_step: 'F', merlin: 'O' };
const LIMITS = { bt: 20, processing: 200, next_step: 1000, merlin: 100 };

const prague = (value) => (value ? new Date(value).toLocaleString('cs-CZ', { timeZone: 'Europe/Prague' }) : '');
const day = (value) => (value ? new Date(value).toLocaleDateString('cs-CZ', { timeZone: 'Europe/Prague' }) : '');

export const OPERATIONS = {
  ProjectOrder: {
    sheet: 'Zakázky',
    headers: ['Vytvořeno', 'Nabídka / BT', 'Stav', 'Projekt', 'Klient', 'Organizace', 'E-mail', 'Produkt',
      'Cena celkem', 'Vazba na poptávku', 'ID zakázky', 'Aktualizováno'],
    row: (o) => [prague(o.created_date), o.quote_number, o.status, o.project_name, o.client_name, o.client_company,
      o.client_email, o.product_name, o.total_price, o.inquiry_id ? `${o.inquiry_type === 'contact' ? 'ContactInquiry' : 'Poptavka'}:${o.inquiry_id}` : '',
      o.id, prague(o.updated_date)],
  },
  ProductionOrder: {
    sheet: 'Výroba',
    headers: ['Vytvořeno', 'Nabídka / BT', 'Stav', 'Klient', 'Produkt', 'Cena bez DPH', 'Zahájení výroby',
      'Plánované předání', 'Skutečné předání', 'ID zakázky', 'ID výroby', 'Aktualizováno'],
    row: (p) => [prague(p.created_date), p.quote_number, p.status, p.client_name, p.product_name, p.total_price_ex_vat,
      day(p.production_start_date), day(p.planned_handover_date), day(p.actual_handover_date),
      p.project_order_id, p.id, prague(p.updated_date)],
  },
};

export async function registerToken(base44) {
  const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlesheets');
  assertBusinessAccount(await getVerifiedGoogleAccount(accessToken, 'googlesheets'), 'googlesheets');
  return accessToken;
}

async function sheets(token, path, init = {}) {
  const res = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(`Google Tabulky: HTTP ${res.status}`);
  return res.json();
}

export async function readRegister(token) {
  const data = await sheets(token, `/values/${encodeURIComponent(`'${INQUIRIES}'!A2:T`)}`);
  return (data.values || [])
    .map((r, index) => ({
      row: index + 2,
      received: r[0] || '', bt: r[1] || '', name: r[2] || '', subject: r[3] || '',
      processing: r[4] || '', next_step: r[5] || '', organization: r[6] || '', email: r[7] || '',
      phone: r[8] || '', merlin: r[14] || '', location: r[15] || '', source: r[18] || '', key: r[19] || '',
    }))
    .filter((item) => item.key);
}

// Zapíše jen předaná pole. BT nesmí být přiděleno dvěma podáním zároveň.
export async function writeRegister(token, key, patch) {
  const rows = await readRegister(token);
  const target = rows.find((item) => item.key === key);
  if (!target) return { error: 'Podání v evidenci nenalezeno', status: 404 };
  const data = [];
  for (const field of Object.keys(EDITABLE)) {
    if (typeof patch[field] !== 'string') continue;
    const value = patch[field].trim().slice(0, LIMITS[field]);
    if (value === target[field]) continue;
    // Stávající duplicitní podání se stejným BT zůstávají; hlídá se jen nové přidělení.
    if (field === 'bt' && value && rows.some((item) => item.key !== key && item.bt === value)) {
      return { error: `Číslo ${value} už má jiné podání`, status: 409 };
    }
    data.push({ range: `'${INQUIRIES}'!${EDITABLE[field]}${target.row}`, values: [[value]] });
    target[field] = value;
  }
  if (!data.length) return { item: target };
  await sheets(token, '/values:batchUpdate', {
    method: 'POST',
    body: JSON.stringify({ valueInputOption: 'RAW', data }),
  });
  return { item: target };
}

const cells = (row) => row.map((value) => String(value ?? ''));

export async function recordOperation(token, entity, record) {
  const tab = OPERATIONS[entity];
  await ensureSheet(token, book, tab.sheet);
  await ensureHeaders(token, book, tab.sheet, tab.headers);
  await upsertRowByKey(token, book, tab.sheet, tab.headers.length, cells(tab.row(record)), 'K', record.id);
}

// Jednorázové doplnění celé záložky ze stávajících záznamů.
export async function rebuildOperations(token, entity, records) {
  const tab = OPERATIONS[entity];
  await ensureSheet(token, book, tab.sheet);
  const values = [tab.headers, ...records.map((record) => cells(tab.row(record)))];
  await sheets(token, `/values/${encodeURIComponent(`'${tab.sheet}'!A1`)}?valueInputOption=RAW`, {
    method: 'PUT',
    body: JSON.stringify({ values }),
  });
  return records.length;
}