import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
// Review build: no runtime path can create a live case or mail anyone.
const DELIVERY_ENABLED = false;
const RECIPIENT = 'meduna@holmtec.cz';
const MAX_FILE = 5 * 1024 * 1024;
const MAX_REQUEST = Math.ceil(MAX_FILE / 3) * 4 + 16384;
const text = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const escape = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch] || ch));
const reply = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' } });

export default async function(req: Request): Promise<Response> {
  if (req.method !== 'POST') return reply({error:'method_not_allowed'}, 405);
  const length = Number(req.headers.get('content-length') || '0');
  if (length > MAX_REQUEST) return reply({error:'attachment_too_large'}, 413);
  const reader = req.body?.getReader();
  if (!reader) return reply({error:'missing_body'}, 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const item = await reader.read();
      if (item.done) break;
      size += item.value.byteLength;
      if (size > MAX_REQUEST) {
        await reader.cancel();
        return reply({error:'attachment_too_large'}, 413);
      }
      chunks.push(item.value);
    }
    const buf = new Uint8Array(size);
    let at = 0;
    for (const chunk of chunks) {buf.set(chunk, at);at += chunk.byteLength;}
    const input = JSON.parse(new TextDecoder().decode(buf));
    const preview = input?.preview_only === true;
    if (!preview && !DELIVERY_ENABLED) return reply({error:'delivery_not_enabled'}, 409);
    const jmeno = text(input.jmeno, 160), email = text(input.email, 254).toLowerCase();
    const zprava = text(input.zprava, 6000), location = text(input.installation_location, 240);
    if (!jmeno || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !zprava || !location || input.privacy_contact_consent !== true || input.contact_confirmed_by_user !== true) {
      return reply({error:'invalid_inquiry'}, 400);
    }
    let fileName = '';
    let privateFile: File | undefined;
    if (input.attachment != null) {
      fileName = text(input.attachment.name, 145);
      const encoded = input.attachment.base64;
      if (!fileName || /[\/\\\x00-\x1f]/.test(fileName) || typeof encoded !== 'string' || encoded.length > Math.ceil(MAX_FILE / 3) * 4) return reply({error:'invalid_attachment'}, 400);
      const binary = atob(encoded);
      if (!binary.length || binary.length > MAX_FILE) return reply({error:'attachment_too_large'}, 413);
      const pdf = /\.pdf$/i.test(fileName) && binary.startsWith('%PDF-');
      const jpg = /\.jpe?g$/i.test(fileName) && binary.charCodeAt(0) === 255 && binary.charCodeAt(1) === 216 && binary.charCodeAt(2) === 255;
      const png = /\.png$/i.test(fileName) && binary.startsWith('\x89PNG\r\n\x1a\n');
      if (!(pdf || jpg || png)) return reply({error:'unsupported_attachment'}, 415);
      if (!preview) privateFile = new File([Uint8Array.from(binary, code => code.charCodeAt(0))], fileName, {type: pdf ? 'application/pdf' : jpg ? 'image/jpeg' : 'image/png'});

    }
    // Read-only branch validation. Never creates a record, uploads a file, or sends an email.
    const rows = [['Jméno',jmeno],['E-mail',email],['Organizace',text(input.firma,160)],['Místo',location],['Zadání',zprava],['Příloha',fileName]];
    const table = '<table style="width:100%;border-collapse:collapse">' + rows.map(([k,v])=>'<tr><th style="text-align:left;padding:9px;vertical-align:top;background:#e8f4f0;border-bottom:1px solid #d5e0dc">'+escape(k)+'</th><td style="padding:9px;white-space:pre-wrap;overflow-wrap:anywhere;border-bottom:1px solid #d5e0dc">'+escape(v || 'Neuvedeno')+'</td></tr>').join('')+'</table>';
    if (preview) {
      if (!/@example\.(com|org|net)$/.test(email) && !/@[^@]+\.example$/.test(email)) return reply({error:'synthetic_preview_only'}, 400);
      return reply({ok:true,preview_only:true,accepted:false,internal_notification_sent:false,recipient:RECIPIENT,printable_table_html:table});
    }
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user || user.role !== 'admin') return reply({error:'forbidden'}, 403);
    const firma = text(input.firma,160);
    const match = { jmeno,email,firma,zprava,installation_location:location,service_type:'partnerstvi' };
    // Existing evidence table, not a second intake table or a second registration button.
    const recent = await base44.entities.Poptavka.filter(match,'-created_date',5);
    const old = (Array.isArray(recent) ? recent : (recent?.items || [])).find(row =>
      (row.attachment_names?.[0] || '') === fileName &&
      Date.now() - Date.parse(row.created_date) < 15 * 60 * 1000
    );
    if (old) return reply({ok:true,preview_only:false,accepted:true,reference:old.id,duplicate:true});
    const stamp = new Date().toISOString();
    const privateHandle = privateFile ? (await base44.integrations.Core.UploadPrivateFile({file:privateFile})).file_uri : '';
    if (privateFile && !privateHandle) return reply({error:'private_upload_failed'}, 502);
    const record = await base44.entities.Poptavka.create({
      ...match,attachment_urls:privateHandle ? [privateHandle] : [],attachment_names:fileName ? [fileName] : [],
      status:'nova',offer_status:'nova_poptavka',request_type:'standard',contact_source:'manual',
      privacy_contact_consent:true,privacy_contact_consent_at:stamp,contact_confirmed_by_user:true,contact_confirmed_at:stamp
    });
    if (!record?.id) return reply({error:'persistence_unconfirmed'}, 502);
    const url = 'https://mlzidla.cz/admin?tab=poptavky&amp;inquiry='+encodeURIComponent(record.id);
    const emailHtml = '<html lang="cs"><body style="font:14px Arial,sans-serif;color:#153630"><main style="max-width:660px;margin:auto;padding:20px"><p>MLŽIDLA.CZ / INTERNÍ EVIDENCE</p><h1>Poptávka na spolupráci</h1>'+table+'<p><a href="'+url+'">Otevřít kartu v evidenci</a> · <a href="'+url+'&amp;print=1">Tisk / uložit PDF</a></p><p>Příloha je dostupná jen v přihlášené administraci.</p></main></body></html>';
    let sent = false;
    try {
      await base44.asServiceRole.integrations.Core.SendEmail({to:RECIPIENT,subject:'Poptávka na spolupráci | MLŽIDLA.cz',html:emailHtml,from_name:'MLŽIDLA.cz',category:'transactional'});
      sent=true;
    } catch { /* The saved case remains the system of record even if mail is unavailable. */ }
    return reply({ok:true,preview_only:false,accepted:true,reference:record.id,internal_notification_sent:sent});
  } catch {
    return reply({error:'invalid_request'}, 400);
  }
}
