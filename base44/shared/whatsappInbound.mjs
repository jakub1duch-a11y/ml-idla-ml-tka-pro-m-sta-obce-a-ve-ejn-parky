// Pure preparation adapter only. No network or entity writes.
// Call only from a future TLS webhook endpoint with approved, secret configuration.
const isId = value => typeof value === 'string' && /^[0-9]{1,32}$/.test(value);
const validMessageId = value => typeof value === 'string' && /^wamid\.[A-Za-z0-9_+=/.-]{1,512}$/.test(value);
const list = value => Array.isArray(value) ? value : [];
export async function parseVerifiedWhatsAppWebhook(raw, signature, config) {
  if (!config?.secret || !isId(config.phoneNumberId) || !isId(config.businessAccountId)) throw new Error('missing_configuration');
  if (!(raw instanceof Uint8Array) || raw.byteLength > 512000) throw new Error('invalid_payload');
  if (typeof signature !== 'string' || !/^sha256=[0-9a-f]{64}$/i.test(signature)) throw new Error('invalid_signature');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(config.secret), {name:'HMAC',hash:'SHA-256'}, false, ['verify']);
  const mac = Uint8Array.from(signature.slice(7).match(/.{2}/g), part => parseInt(part,16));
  if (!await crypto.subtle.verify('HMAC',key,mac,raw)) throw new Error('invalid_signature');
  const body = JSON.parse(new TextDecoder().decode(raw));
  if (body?.object !== 'whatsapp_business_account') return [];
  const rows = new Map();
  for (const entry of list(body.entry)) {
    if (entry?.id !== config.businessAccountId) continue;
    for (const change of list(entry.changes)) {
      const value = change?.value;
      if (change.field !== 'messages' || value?.messaging_product !== 'whatsapp' || value?.metadata?.phone_number_id !== config.phoneNumberId) continue;
      for (const message of list(value.messages)) {
        if (!validMessageId(message?.id) || !isId(message?.from) || !/^\d{1,10}$/.test(String(message.timestamp))) continue;
        const type = ['text','image','document','audio','video','sticker','location','interactive','button','contacts'].includes(message.type) ? message.type : 'unsupported';
        const attachment = ['image','document','audio','video','sticker'].includes(type) ? message[type] : null;
        rows.set(message.id,{
          provider_message_id: message.id,
          source:'whatsapp_inbound',
          business_phone_number_id:config.phoneNumberId,
          sender_wa_id:message.from,
          received_at:new Date(Number(message.timestamp)*1000).toISOString(),
          message_type:type,
          text:String(type==='text' ? message.text?.body || '' : attachment?.caption || '').slice(0,6000),
          ...(attachment && typeof attachment.id==='string' ? {media_id:attachment.id.slice(0,200)} : {}),
          link_status:'unlinked',
        });
      }
    }
  }
  return [...rows.values()];
}
