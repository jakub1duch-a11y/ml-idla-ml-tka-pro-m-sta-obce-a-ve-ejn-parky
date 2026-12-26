import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import {
  OPERATIONS, registerToken, readRegister, writeRegister, recordOperation, rebuildOperations,
} from '../../shared/merlinRegister.ts';

// Evidence MERLIN a BT. Akce: read (přehled), write (BT, zpracování, další krok),
// sync (jeden provozní záznam z automatizace), backfill (doplnění záložek ze stávajících dat).
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const action = body.action || 'read';
    if (!['read', 'write', 'sync', 'backfill'].includes(action)) {
      return Response.json({ error: 'Neznámá akce' }, { status: 400 });
    }
    if (action === 'write' && !body.key) return Response.json({ error: 'Chybí klíč podání' }, { status: 400 });
    if (action === 'sync' && !(OPERATIONS[body.entity_name] && body.entity_id)) {
      return Response.json({ error: 'Chybí entity_name nebo entity_id' }, { status: 400 });
    }

    const token = await registerToken(base44);

    if (action === 'read') {
      const items = await readRegister(token);
      return Response.json({
        items,
        overview: { total: items.length, with_bt: items.filter((item) => item.bt).length },
      }, { headers: { 'Cache-Control': 'no-store' } });
    }

    if (action === 'write') {
      const result = await writeRegister(token, String(body.key), body);
      if (result.error) return Response.json({ error: result.error }, { status: result.status });
      return Response.json(result);
    }

    if (action === 'sync') {
      const record = await base44.asServiceRole.entities[body.entity_name].get(body.entity_id)
        .catch((e) => (e.status === 404 ? null : Promise.reject(e)));
      if (!record) return Response.json({ error: 'Záznam nenalezen' }, { status: 404 });
      await recordOperation(token, body.entity_name, record);
      return Response.json({ synced: `${body.entity_name}:${record.id}` });
    }

    const written = {};
    for (const entity of Object.keys(OPERATIONS)) {
      const page = await base44.asServiceRole.entities[entity].filter({}, { sort: 'created_date', limit: 500 });
      written[entity] = await rebuildOperations(token, entity, page.items || []);
    }
    return Response.json({ written });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}