import { base44 } from '@/api/base44Client';

// Deliberate release switch. Leave false on every preview/checkpoint branch.
const LIVE_PARTNER_INTAKE = false;

export function createPartnerInquiryRequestId() {
  if (typeof globalThis.crypto?.randomUUID !== 'function') {
    throw new Error('secure_request_id_unavailable');
  }
  return globalThis.crypto.randomUUID();
}

const MAX_BYTES = 5 * 1024 * 1024;
const fileTypeByExt = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };

async function serializeAttachment(file) {
  if (!file) return undefined;
  const type = fileTypeByExt[file.name.toLowerCase().split('.').pop()];
  if (!type || (file.type && file.type !== type) || file.size < 1 || file.size > MAX_BYTES) {
    throw Object.assign(new Error('attachment_unavailable'), { code: 'attachment_unavailable' });
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const parts = [];
  for (let i=0; i<bytes.length; i+=0x4000) {
    parts.push(String.fromCharCode(...bytes.subarray(i,i+0x4000)));
  }
  return { name: file.name, type, base64: btoa(parts.join('')) };
}

export function makePartnerInquiryAdapter(client, { allowLive = false } = {}) {
  const request = async body => {
    const response = await client.functions.invoke('submitPartnerInquiry', body);
    return response?.data ?? response;
  };
  return {
    submitPartnerInquiry: !allowLive ? null : async (payload,file,requestId) => {
      if (!requestId || payload.privacy_contact_consent !== true || payload.contact_confirmed_by_user !== true) {
        throw new Error('contact_not_confirmed');
      }
      const attachment = await serializeAttachment(file);
      const data = await request({
        jmeno: payload.jmeno, email: payload.email, firma: payload.firma,
        installation_location: payload.installation_location,
        zprava: [payload.partner_role && ('Typ spolupráce: ' + payload.partner_role),payload.zprava].filter(Boolean).join('\n\n').slice(0,3500),
        privacy_contact_consent: true, contact_confirmed_by_user: true,
        client_request_id: requestId, preview_only: false, ...(attachment ? {attachment} : {}),
      });
      if (data?.ok !== true || data.preview_only !== false || data.accepted !== true || typeof data.reference !== 'string' || !data.reference) {
        throw new Error('inquiry_not_persisted');
      }
      return {accepted:true};
    },
    verifyPartnerInquiryContract: async ({withSyntheticAttachment = false} = {}) => {
      const fixture = withSyntheticAttachment
        ? new File([Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=='), x => x.charCodeAt(0))], 'preview-fixture.png', {type:'image/png'})
        : null;
      const attachment = await serializeAttachment(fixture);
      const data = await request({
        jmeno:'Náhledový test', email:'partner-preview@example.invalid', firma:'Syntetická kontrola',
        installation_location:'Testovací místo', zprava:'Kontrola schématu. Neposílat ani neevidovat.',
        privacy_contact_consent:true,contact_confirmed_by_user:true, client_request_id:createPartnerInquiryRequestId(),
        preview_only:true, ...(attachment ? {attachment} : {}),
      });
      if (data?.ok !== true || data.preview_only !== true || data.accepted !== false || data.internal_notification_sent !== false) {
        throw new Error('unsafe_preview_response');
      }
      return {verified:true, accepted:false, preview_only:true};
    }
  };
}

export const { submitPartnerInquiry, verifyPartnerInquiryContract } = makePartnerInquiryAdapter(base44,{allowLive:LIVE_PARTNER_INTAKE});
