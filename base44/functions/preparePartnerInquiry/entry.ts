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
    if (input?.preview_only !== true) return reply({error:'delivery_not_enabled'}, 409);
    const jmeno = text(input.jmeno, 160), email = text(input.email, 254).toLowerCase();
    const zprava = text(input.zprava, 6000), location = text(input.installation_location, 240);
    if (!jmeno || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !zprava || !location || input.privacy_contact_consent !== true || input.contact_confirmed_by_user !== true) {
      return reply({error:'invalid_inquiry'}, 400);
    }
    let fileName = '';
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
    }
    // Read-only branch validation. Never creates a record, uploads a file, or sends an email.
    const rows = [['Jméno',jmeno],['E-mail',email],['Organizace',text(input.firma,160)],['Místo',location],['Zadání',zprava],['Příloha',fileName]];
    const table = '<table style="width:100%;border-collapse:collapse">' + rows.map(([k,v])=>'<tr><th style="text-align:left;padding:9px;vertical-align:top;background:#e8f4f0;border-bottom:1px solid #d5e0dc">'+escape(k)+'</th><td style="padding:9px;white-space:pre-wrap;overflow-wrap:anywhere;border-bottom:1px solid #d5e0dc">'+escape(v || 'Neuvedeno')+'</td></tr>').join('')+'</table>';
    return reply({ok:true,preview_only:true,accepted:false,internal_notification_sent:false,recipient:'meduna@holmtec.cz',printable_table_html:table});
  } catch {
    return reply({error:'invalid_request'}, 400);
  }
}
