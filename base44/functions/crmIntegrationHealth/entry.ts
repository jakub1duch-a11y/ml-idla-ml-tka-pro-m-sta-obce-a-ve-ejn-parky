import { createClientFromRequest } from 'npm:@base44/sdk@0.8.61';
import { getBusinessConnectorStatus } from '../../shared/businessWorkflowGuard.mjs';

// Admin-only, read-only health probe. No customer data, tokens or prices are returned.
const PORTAL_ID = 149778217;
const SHEET_ID = '1m-NObbjCYDYG6Sg3B-2g-TcLZkkqGzejDFfCKjqQyUE';
const BT_MASTER_ID = '1zDl-j3xjKmAIvY3UmMq5D-SF2IkMUJznnuQhvgLRS_s';
const BT_MASTER_TAB = 'BT_AKTUALNI_PREHLED';
const PRICING_SHEET_ID = '1kyxH-ihr6YC5xnu8Ef5X4jbR81VVaJtDO1UVWK5d_S8';
const SAFE_HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

async function checkHubSpot(base44) {
  try {
    const connection = await base44.asServiceRole.connectors.getConnection('hubspot');
    if (!connection?.accessToken) return { ready: false, reason: 'oauth_missing' };
    const request = (path) => fetch('https://api.hubapi.com' + path, {
      headers: { Authorization: 'Bearer ' + connection.accessToken, Accept: 'application/json' },
      signal: AbortSignal.timeout(12000)
    });
    const identityResponse = await request('/integrations/v1/me');
    if (!identityResponse.ok) return { ready: false, reason: 'oauth_http_' + identityResponse.status };
    const identity = await identityResponse.json();
    const connectedPortal = Number(identity.portalId || identity.hubId || 0);
    if (connectedPortal !== PORTAL_ID) {
      return { ready: false, reason: 'wrong_portal', connected_portal: connectedPortal || null };
    }
    const stagesResponse = await request('/crm/v3/pipelines/deals');
    if (!stagesResponse.ok) return { ready: true, portal: PORTAL_ID, pipeline_verified: false, reason: 'pipelines_http_' + stagesResponse.status };
    const pipelines = await stagesResponse.json();
    const businessPipeline = (pipelines.results || []).find(p => p.id === '4351532258');
    return {
      ready: true, portal: PORTAL_ID,
      pipeline_verified: Boolean(businessPipeline),
      pipeline_id: businessPipeline?.id || null,
      stages: businessPipeline?.stages?.length || 0,
      stage_target: 8,
      pipeline_needs_review: !businessPipeline || businessPipeline.stages.length !== 8,
      reason: null
    };
  } catch {
    return { ready: false, reason: 'oauth_or_api_unavailable' };
  }
}

async function verifySheets(base44) {
  const check = await getBusinessConnectorStatus(base44, 'googlesheets');
  if (!check.ready) return { ...check, source_access: false };
  try {
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlesheets');
    const url = 'https://sheets.googleapis.com/v4/spreadsheets/' + SHEET_ID + '?fields=spreadsheetId,sheets.properties.title';
    const response = await fetch(url, { headers: { Authorization: 'Bearer ' + accessToken }, signal: AbortSignal.timeout(12000) });
    if (!response.ok) return { ...check, source_access: false, reason: 'sheets_http_' + response.status };
    const value = await response.json();
    const tabs = (value.sheets || []).map(s => s.properties?.title);
    return { ...check, source_access: tabs.includes('KONTAKTY – VŠE') && tabs.includes('CRM – Příležitosti'),
      main_sheet_verified: tabs.includes('KONTAKTY – VŠE'), offers_sheet_verified: tabs.includes('CRM – Cenové nabídky'),
      source_id: SHEET_ID, pricing_source_id: PRICING_SHEET_ID };
  } catch { return { ...check, source_access: false, reason: 'sheets_api_unavailable' }; }
}

// Master BT is separate from the marketing contacts register. Read only column A and J,
// with boundary/header checks; never return customer identifiers or individual records.
async function verifyBtMaster(base44) {
  const check = await getBusinessConnectorStatus(base44, 'googlesheets');
  const base = { source_id: BT_MASTER_ID, tab: BT_MASTER_TAB, gid: 2026121301, ready: false };
  if (!check.ready) return { ...base, reason: check.error || 'sheets_auth_unavailable' };
  try {
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlesheets');
    const root = 'https://sheets.googleapis.com/v4/spreadsheets/' + BT_MASTER_ID;
    const options = { headers: { Authorization: 'Bearer ' + accessToken }, signal: AbortSignal.timeout(12000) };
    const meta = await fetch(root + '?fields=spreadsheetId,sheets.properties(title,sheetId,gridProperties(rowCount))', options);
    if (!meta.ok) return { ...base, reason: 'bt_master_http_' + meta.status };
    const metaData = await meta.json();
    const props = (metaData.sheets || []).find(x => x.properties?.title === BT_MASTER_TAB)?.properties;
    const rowCount = Number(props?.gridProperties?.rowCount || 0);
    if (props?.sheetId !== 2026121301 || rowCount < 4) return { ...base, reason: 'bt_master_tab_unverified' };
    const end = Math.min(rowCount, 5000);
    const query = new URLSearchParams();
    query.append('ranges', "'" + BT_MASTER_TAB + "'!A4:A" + end);
    query.append('ranges', "'" + BT_MASTER_TAB + "'!J4:J" + end);
    const result = await fetch(root + '/values:batchGet?' + query.toString(), { headers: options.headers, signal: AbortSignal.timeout(12000) });
    if (!result.ok) return { ...base, reason: 'bt_master_http_' + result.status };
    const data = await result.json();
    const [ids, statuses] = (data.valueRanges || []).map(x => x.values || []);
    if (!ids || !statuses || ids[0]?.[0] !== 'BT číslo' || statuses[0]?.[0] !== 'Stav') return { ...base, reason: 'bt_master_header_changed' };
    const found = new Set(); let valid = 0, duplicates = 0, unverified = 0;
    for (let i = 1; i < ids.length; i++) {
      const key = String(ids[i]?.[0] || '').trim().toUpperCase();
      if (!/^(BT|CMJ|TOOL)/.test(key)) continue;
      valid++;
      if (found.has(key)) duplicates++;
      found.add(key);
      const status = String(statuses[i]?.[0] || '');
      if (!status || /nedoložen|kolize/i.test(status)) unverified++;
    }
    const bounded = rowCount > 5000;
    return { ...base, ready: !bounded && duplicates === 0, source_access: true, checked_rows: valid, unique_keys: found.size, duplicate_keys: duplicates, unverified_status_rows: unverified, bounded, reason: bounded ? 'bt_master_range_limit' : duplicates ? 'bt_master_duplicate_keys' : null };
  } catch { return { ...base, reason: 'bt_master_api_unavailable' }; }
}

export default async function(req) {
  const base44 = createClientFromRequest(req);
  const user = await base44.auth.me().catch(() => null);
  if (!user) return Response.json({ ok: false, error: 'unauthorized' }, { status: 401, headers: SAFE_HEADERS });
  if (user.role !== 'admin') return Response.json({ ok: false, error: 'forbidden' }, { status: 403, headers: SAFE_HEADERS });
  if (req.method !== 'POST') return Response.json({ ok: false, error: 'method_not_allowed' }, { status: 405, headers: SAFE_HEADERS });
  const [hubspot, sheets, gmail, drive, bt_master] = await Promise.all([
    checkHubSpot(base44),
    verifySheets(base44),
    getBusinessConnectorStatus(base44, 'gmail'),
    getBusinessConnectorStatus(base44, 'googledrive'),
    verifyBtMaster(base44),
  ]);
  return Response.json({
    ok: true, mode: 'read_only', checked_at: new Date().toISOString(),
    expected_hubspot_portal: PORTAL_ID,
    hubspot, sheets, gmail, drive, bt_master,
    severity: !hubspot.ready || !sheets.source_access || !bt_master.source_access || !gmail.ready || !drive.ready ? 'error' : hubspot.pipeline_needs_review || !bt_master.ready ? 'warning' : 'ok',
    can_auto_sync: false,
    can_send_mail: false,
    requires_product_master_approval: true,
    requires_live_pricing: true,
    canva: { integration: 'external_mcp', automatic_export_verified: false },
    note: 'Běh neprovádí importy, neodesílá e-maily, neprovádí změny v HubSpotu ani Google Workspace.'
  }, { headers: SAFE_HEADERS });
}
