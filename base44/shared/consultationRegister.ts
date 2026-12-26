// Zápis konzultací do interní evidence (stejný sešit jako přijaté webové poptávky, list „Konzultace“).
// Jeden řádek na konzultaci: opakovaný zápis řádek aktualizuje podle ID konzultace.
import { ensureSheet, ensureHeaders, upsertRowByKey } from './googleSheets.ts';
import { assertBusinessAccount, getVerifiedGoogleAccount } from './businessWorkflowGuard.mjs';
import { book } from './webIntake.mjs';

const SHEET = 'Konzultace';
const HEADERS = [
  'Termín', 'Stav', 'Jméno', 'Firma', 'E-mail', 'Telefon', 'Produkt / téma',
  'Režim', 'Vazba na poptávku', 'ID konzultace', 'Událost v kalendáři', 'Poznámka',
];
const STATUS = { planned: 'Naplánováno', done: 'Proběhlo', cancelled: 'Zrušeno' };
const MODE = { telefon: 'Telefon', online: 'Online', osobne: 'Osobně' };

export async function recordConsultation(base44, item) {
  const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlesheets');
  assertBusinessAccount(await getVerifiedGoogleAccount(accessToken, 'googlesheets'), 'googlesheets');
  await ensureSheet(accessToken, book, SHEET);
  await ensureHeaders(accessToken, book, SHEET, HEADERS);
  const row = [
    new Date(item.starts_at).toLocaleString('cs-CZ', { timeZone: 'Europe/Prague' }),
    STATUS[item.status] || item.status,
    item.jmeno, item.firma, item.email, item.telefon, item.produkt,
    MODE[item.mode] || item.mode,
    item.poptavka_id ? `Poptavka:${item.poptavka_id}` : '',
    item.id, item.google_event_link, item.note,
  ].map((value) => String(value ?? ''));
  await upsertRowByKey(accessToken, book, SHEET, HEADERS.length, row, 'J', item.id);
}