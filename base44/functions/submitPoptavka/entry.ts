import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const clean = (value: unknown, max: number) => String(value || '').trim().slice(0, max);
const emailValue = (value: unknown) => clean(value, 254).toLowerCase();
const allowedFields = [
  'telefon', 'firma', 'produkt', 'service_type', 'request_type', 'custom_shape',
  'source_project_order_id', 'installation_location', 'installation_option',
  'water_connection_state', 'surface_type', 'trench_length_m', 'needs_installation_quote',
  'quantity', 'attachment_urls', 'attachment_names', 'photo_count', 'requested_visualization',
];

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const jmeno = clean(body.jmeno, 160);
    const email = emailValue(body.email);
    const zprava = clean(body.zprava, 6000);
    const useGoogleContact = body.use_google_contact === true;
    const privacyConsent = body.privacy_contact_consent === true;
    const contactConfirmed = body.contact_confirmed_by_user === true;

    if (!jmeno || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !zprava) {
      return Response.json({ error: 'invalid_inquiry' }, { status: 400 });
    }
    if (!privacyConsent || !contactConfirmed) {
      return Response.json({ error: 'contact_confirmation_required' }, { status: 400 });
    }

    const user = useGoogleContact ? await base44.auth.me().catch(() => null) : null;
    if (useGoogleContact && !user?.email) {
      return Response.json({ error: 'google_login_required' }, { status: 401 });
    }

    const confirmedAt = new Date().toISOString();
    const safeExtra: Record<string, unknown> = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) safeExtra[field] = body[field];
    }

    const created = await base44.asServiceRole.entities.Poptavka.create({
      ...safeExtra,
      jmeno,
      email,
      zprava,
      status: 'nova',
      offer_status: 'nova_poptavka',
      contact_source: useGoogleContact ? 'google_account' : 'manual',
      use_google_contact: useGoogleContact,
      google_contact_email: useGoogleContact ? emailValue(user.email) : '',
      google_contact_name: useGoogleContact ? clean(user.full_name || user.name || user.display_name, 160) : '',
      google_profile_image_url: useGoogleContact ? clean(user.profile_image_url || user.profile_picture || user.avatar_url || user.picture, 1000) : '',
      contact_confirmed_by_user: true,
      contact_confirmed_at: confirmedAt,
      privacy_contact_consent: true,
      privacy_contact_consent_at: confirmedAt,
    });

    // Owner explicitly approved internal notifications after persistence (2026-12-03).
    // No recipient is accepted from a public request; never notify the customer automatically.
    const escape = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] || c));
    const id = encodeURIComponent(String(created.id));
    const detailUrl = `https://mlzidla.cz/admin?tab=poptavky&inquiry=${id}`;
    const printUrl = detailUrl + '&print=1';
    const rows = [
      ['ID poptávky', created.id], ['Datum evidence', confirmedAt], ['Jméno', jmeno], ['E-mail', email],
      ['Telefon', body.telefon], ['Firma / organizace', body.firma], ['Produkt', body.produkt], ['Počet', body.quantity],
      ['Lokalita', body.installation_location], ['Typ požadavku', body.request_type], ['Zdroj', body.service_type],
      ['Zadání a konfigurace', zprava], ['Přílohy', Array.isArray(body.attachment_names) ? body.attachment_names.join(', ') : ''],
    ];
    const html = `<html lang="cs"><body style="font-family:Arial,sans-serif;background:#f1f7f8;margin:0;padding:24px;color:#0d2f4f"><div style="max-width:720px;margin:auto;background:white;border-top:5px solid #23b6c8;padding:26px"><img src="https://mlzidla.cz/brand/mlzidla-2026-petrol.png" width="190" alt="MLŽIDLA.cz by HolmTec"><p style="font-size:12px;color:#087a9b">INTERNÍ · OBCHODNÍ EVIDENCE</p><h1 style="font-size:24px">Nová poptávka z webu MLŽIDLA.cz</h1><table style="width:100%;border-collapse:collapse;font-size:13px">${rows.map(([k,v])=>`<tr><th style="text-align:left;background:#edf6f8;padding:10px;border-bottom:1px solid #dce8ed;vertical-align:top">${escape(k)}</th><td style="padding:10px;border-bottom:1px solid #dce8ed;white-space:pre-wrap">${escape(v || 'Neuvedeno')}</td></tr>`).join('')}</table><p style="margin-top:24px"><a style="color:#087a9b;font-weight:bold" href="${detailUrl}">Otevřít kartu poptávky</a> · <a style="color:#087a9b" href="${printUrl}">Tisk / uložit PDF A4</a></p><p><a href="https://mlzidla.cz/admin?tab=chatgpt">ChatGPT / obchodní nástroje v administraci</a> · <a href="https://chatgpt.com/">ChatGPT</a></p><p style="font-size:12px;color:#60777d">HolmTec s.r.o. · interní zpráva. Podklady jsou dostupné v autorizované administraci.</p></div></body></html>`;
    let notified = false;
    try {
      await base44.asServiceRole.integrations.Core.SendEmail({to:'meduna@holmtec.cz',subject:'Nová poptávka z webu MLŽIDLA.cz',body:html,from_name:'MLŽIDLA.cz poptávky'});
      notified = true;
    } catch (notificationError) {
      // A notification failure must not invalidate an already stored inquiry.
      console.error('Internal inquiry notification failed', created.id, notificationError);
    }

    return Response.json({ ok: true, inquiry: created, internal_notification_sent: notified }, {
      headers: {
        'Cache-Control': 'no-store',
        'Pragma': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
      },
    });
  } catch (error) {
    console.error('submitPoptavka failed', error);
    return Response.json({ error: error?.message || 'inquiry_failed' }, { status: 500 });
  }
});