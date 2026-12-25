import { validAddress, syncWeb, reserveWeb } from '../../shared/webIntake.mjs';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const clean = (value: unknown, max: number) => String(value || '').trim().slice(0, max);
const emailValue = (value: unknown) => clean(value, 254).toLowerCase();
const allowedFields = [
  'telefon', 'firma', 'produkt', 'service_type', 'request_type', 'custom_shape',
  'source_project_order_id', 'installation_location', 'installation_option',
  'water_connection_state', 'surface_type', 'trench_length_m', 'needs_installation_quote',
  'quantity', 'attachment_urls', 'attachment_names', 'photo_count', 'requested_visualization',
];

const inFlight = new Set<string>();
Deno.serve(async (req) => {
  let held = '';
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    if (body?.operation==='intake_version') {
      return Response.json({intake_version:2,notification_mode:'internal_email_only',print_mode:'admin_a4'},{headers:{'Cache-Control':'no-store'}});
    }
    const source = clean(body.source, 32);
    const contact = ['contact','category','cooperation','documents','rental','smart'].includes(source);
    if (source && !contact && !['project','product','home','partner','international'].includes(source)) {
      return Response.json({error:'invalid_source'},{status:400});
    }
    const web_id = clean(body.web_id, 64);
    if (source && !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(web_id)) {
      return Response.json({error:'invalid_key'},{status:400});
    }
    if (source) {
      if (inFlight.has(web_id)) return Response.json({error:'already_processing'},{status:409});
      inFlight.add(web_id);
      held = web_id;
    }
    const jmeno = clean(contact ? body.name : body.jmeno, 160);
    const email = emailValue(body.email);
    const zprava = clean(contact ? body.message : body.zprava, 12000);
    const useGoogleContact = body.use_google_contact === true;
    const privacyConsent = body.privacy_contact_consent === true;
    const contactConfirmed = body.contact_confirmed_by_user === true;

    if (!jmeno || !validAddress(email) || !zprava) {
      return Response.json({ error: 'invalid_inquiry' }, { status: 400 });
    }
    if ((!source || ['project','product','partner'].includes(source)) && (!privacyConsent || !contactConfirmed)) {
      return Response.json({ error: 'contact_confirmation_required' }, { status: 400 });
    }

    const user = useGoogleContact ? await base44.auth.me().catch(() => null) : null;
    if (useGoogleContact && !user?.email) {
      return Response.json({ error: 'google_login_required' }, { status: 401 });
    }

    const confirmedAt = new Date().toISOString();
    const entity = contact ? 'ContactInquiry' : 'Poptavka';
    const records = base44.asServiceRole.entities[entity];
    const accepted = (id: string) => Response.json({ok:true,inquiry:{id}}, {headers:{'Cache-Control':'no-store'}});
    if (source) {
      const existing = await records.filter({web_id},'-created_date',1);
      if (existing.length) {
        if(existing[0].email!==email || existing[0].web_source!==source) return Response.json({error:'key_conflict'},{status:409});
        return accepted(existing[0].id);
      }
    }
    if (source === 'project' && body.quantity !== undefined && (!Number.isInteger(body.quantity) || body.quantity < 1 || body.quantity > 100)) {
      return Response.json({error:'invalid_quantity'},{status:400});
    }
    const names = body.attachment_names ?? [];
    const urls = body.attachment_urls ?? [];
    if (!Array.isArray(names)||!Array.isArray(urls)||names.length>3||names.length!==urls.length||
        names.some((n:unknown)=>typeof n!=='string'||n.length>300)||urls.some((u:unknown)=>typeof u!=='string'||!u.startsWith('https://')||u.length>3000)) {
      return Response.json({error:'invalid_files'},{status:400});
    }
    const activity=await records.filter({email},'-created_date',4);
    const recent=activity.filter((r:{created_date:string})=>Date.now()-Date.parse(r.created_date)<3600000);
    if(recent.length>=4)return Response.json({error:'too_many_requests'},{status:429});
    let reservation;
    if(source){
      const available=await reserveWeb(base44,web_id).catch(()=>undefined);
      reservation=available;
      if(available===null)return Response.json({error:'already_processing'},{status:409});
    }
    const meta = {web_sync_state:'pending',web_source:source||'project',...(source?{web_id}:{})};
    const safeExtra: Record<string, unknown> = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) safeExtra[field] = body[field];
    }

    let created;
    try {
      created = await records.create(contact ? {
      ...meta, attachment_names:names, attachment_urls:urls,
      firma:clean(body.firma,200), produkt:clean(body.produkt,200), installation_location:clean(body.installation_location,200),
      name:jmeno, email, phone:clean(body.phone,50), message:zprava, status:'new',
      description:clean(body.description,1000), service_type:clean(body.service_type || source,160),
      ...(body.project_scope ? {project_scope:body.project_scope} : {})
    } : {
      ...meta,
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
      ...(contactConfirmed ? {contact_confirmed_by_user:true,contact_confirmed_at:confirmedAt}:{}),
      ...(privacyConsent ? {privacy_contact_consent:true,privacy_contact_consent_at:confirmedAt}:{}),
    });
      if(!created?.id) throw Error('missing_id');
    } catch (error) {
      // The write may have succeeded even if its acknowledgement was lost.
      if(source){
        const [stored]=await records.filter({web_id},'-created_date',1);
        if(stored?.email===email && stored.web_source===source) return accepted(stored.id);
        if(!stored) await reservation?.release().catch(()=>console.warn('web-reservation-review'));
      }
      throw error;
    }
    try {
      await syncWeb(base44,{...created,attachment_names:names},entity,source||'project',true);
    } catch {
      console.warn('web-intake-reconcile',created.id);
    }
    return accepted(created.id);
  } catch {
    return Response.json({error:'inquiry_failed'},{status:500});
  } finally {
    if(held) inFlight.delete(held);
  }
});
