import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { recordConsultation } from '../../shared/consultationRegister.ts';

// Evidence nesmí zablokovat už vytvořenou událost v kalendáři: chybu jen vrátíme jako příznak.
async function writeRegister(base44, consultation) {
  try {
    await recordConsultation(base44, consultation);
    return true;
  } catch (error) {
    console.warn('consultation-register-failed', consultation.id, error.message);
    return false;
  }
}

const CALENDAR_ID = 'holmtec.cz_ta80p6kfdl9ne1hhh163j6gqv4@group.calendar.google.com';
const TIME_ZONE = 'Europe/Prague';
const MODE_LABELS = {
  telefon: 'Telefonická konzultace',
  online: 'Online konzultace',
  osobne: 'Osobní jednání',
};

function buildEvent(data, start, end) {
  const description = [
    `Poptávka: ${data.produkt || 'obecná konzultace'}`,
    data.firma ? `Organizace: ${data.firma}` : '',
    data.email ? `E-mail: ${data.email}` : '',
    data.telefon ? `Telefon: ${data.telefon}` : '',
    data.note ? `Poznámka: ${data.note}` : '',
    `Režim: ${MODE_LABELS[data.mode] || MODE_LABELS.telefon}`,
    'Přehled konzultací: https://mlzidla.cz/admin?tab=consultations',
  ].filter(Boolean);

  return {
    summary: `Konzultace – ${data.jmeno}${data.produkt ? ` · ${data.produkt}` : ''}`,
    description: description.join('\n'),
    location: data.location || undefined,
    start: { dateTime: start.toISOString(), timeZone: TIME_ZONE },
    end: { dateTime: end.toISOString(), timeZone: TIME_ZONE },
    attendees: data.email ? [{ email: data.email, displayName: data.jmeno }] : [],
    reminders: { useDefault: true },
  };
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const action = body.action === 'cancel' ? 'cancel' : 'create';
    const conn = await base44.asServiceRole.connectors.getConnection('googlecalendar');
    const authHeaders = { Authorization: `Bearer ${conn.accessToken}` };

    if (action === 'cancel') {
      if (!body.id) return Response.json({ error: 'Chybí ID konzultace' }, { status: 400 });
      const record = await base44.entities.Consultation.get(body.id)
        .catch((e) => (e.status === 404 ? null : Promise.reject(e)));
      if (!record) return Response.json({ error: 'Konzultace nenalezena' }, { status: 404 });

      if (record.google_event_id) {
        const calendarId = record.calendar_id || CALENDAR_ID;
        const res = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(record.google_event_id)}?sendUpdates=all`,
          { method: 'DELETE', headers: authHeaders, signal: AbortSignal.timeout(15000) },
        );
        if (!res.ok && res.status !== 404 && res.status !== 410) {
          const detail = await res.text();
          return Response.json({ error: `Kalendář událost nezrušil: ${detail.slice(0, 200)}` }, { status: 502 });
        }
      }

      const updated = await base44.entities.Consultation.update(record.id, { status: 'cancelled' });
      if (record.crm_activity_id) {
        await base44.entities.CrmActivity.update(record.crm_activity_id, { status: 'cancelled' })
          .catch(() => null);
      }
      const registered = await writeRegister(base44, { ...record, status: 'cancelled' });
      return Response.json({ consultation: updated, registered });
    }

    const data = {
      poptavka_id: body.poptavka_id || '',
      jmeno: (body.jmeno || '').trim(),
      email: (body.email || '').trim(),
      telefon: (body.telefon || '').trim(),
      firma: (body.firma || '').trim(),
      produkt: (body.produkt || '').trim(),
      mode: body.mode || 'telefon',
      location: (body.location || '').trim(),
      note: (body.note || '').trim(),
    };
    if (!data.jmeno) return Response.json({ error: 'Chybí jméno' }, { status: 400 });
    if (!body.starts_at) return Response.json({ error: 'Chybí termín' }, { status: 400 });

    const start = new Date(body.starts_at);
    if (Number.isNaN(start.getTime())) return Response.json({ error: 'Neplatný termín' }, { status: 400 });
    const duration = Number(body.duration_min) > 0 ? Number(body.duration_min) : 30;
    const end = new Date(start.getTime() + duration * 60000);

    const eventRes = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?sendUpdates=${data.email ? 'all' : 'none'}`,
      {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify(buildEvent(data, start, end)),
        signal: AbortSignal.timeout(20000),
      },
    );
    const event = await eventRes.json().catch(() => ({}));
    if (!eventRes.ok) {
      return Response.json(
        { error: `Kalendář událost nevytvořil: ${event?.error?.message || eventRes.status}` },
        { status: 502 },
      );
    }

    const activity = await base44.entities.CrmActivity.create({
      contact_email: data.email || user.email,
      contact_name: data.jmeno,
      contact_company: data.firma || '',
      type: 'meeting',
      subject: `Konzultace – ${data.jmeno}`,
      description: [data.produkt, data.note].filter(Boolean).join(' · ').slice(0, 3000),
      status: 'planned',
      due_date: start.toISOString(),
      assigned_to: user.email,
      related_inquiry_id: data.poptavka_id || undefined,
      related_inquiry_type: data.poptavka_id ? 'poptavka' : undefined,
    });

    const consultation = await base44.entities.Consultation.create({
      ...data,
      starts_at: start.toISOString(),
      duration_min: duration,
      status: 'planned',
      calendar_id: CALENDAR_ID,
      google_event_id: event.id,
      google_event_link: event.htmlLink || '',
      crm_activity_id: activity?.id || '',
      created_by_name: user.full_name || user.email,
    });

    const registered = await writeRegister(base44, consultation);
    return Response.json({ consultation, eventLink: event.htmlLink || '', registered });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}