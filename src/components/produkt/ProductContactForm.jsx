import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader, Paperclip, Trash2, UploadCloud } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackContactFormSubmit } from '@/lib/ga4';
import GoogleContactBox from '@/components/forms/GoogleContactBox';

const MAX_FILES = 3;
const MAX_FILE_SIZE = 12 * 1024 * 1024;

export default function ProductContactForm({ productName, product }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', gdpr: false, contactConfirmed: false });
  const [useGoogleContact, setUseGoogleContact] = useState(false);
  const [googleContact, setGoogleContact] = useState({ email: '', name: '', imageUrl: '' });
  const attachments = useInquiryAttachments();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const applyGoogleContact = (contact) => {
    setGoogleContact(contact);
    setForm((values) => ({ ...values, name: contact.name || values.name, email: contact.email || values.email }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);

      const response = await base44.functions.invoke('submitPoptavka', {
        jmeno: form.name,
        email: form.email,
        telefon: form.phone,
        produkt: productName,
        zprava: form.message || `Mám zájem o návrh a cenovou nabídku pro ${productName}.`,
        request_type: 'standard',
        service_type: 'product_quote',
        use_google_contact: useGoogleContact,
        google_contact_email: googleContact.email,
        google_contact_name: googleContact.name,
        google_profile_image_url: googleContact.imageUrl,
        contact_confirmed_by_user: form.contactConfirmed,
        privacy_contact_consent: form.gdpr,
        ...uploaded,
        requested_visualization: uploaded.photo_count > 0
      });
      const created = response?.data?.inquiry || response?.inquiry;

      trackContactFormSubmit('produkt_zjednodusena', productName, created?.id || '');
      setSent(true);
    } catch (submitError) {
      console.error('Product inquiry failed', submitError);
      setError('Poptávku se nepodařilo uložit. Zkuste to znovu nebo zavolejte na +420 774 700 390.');
    } finally {
      setSending(false);
    }
  };

  if (sent) return (
    <div className="rounded-[22px] border border-emerald-200 bg-white p-7 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50"><CheckCircle2 size={22} className="text-emerald-600" /></div>
      <p className="font-semibold text-slate-950">Děkujeme, poptávku máme.</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">Ozveme se a technické podklady doplníme společně až podle vašeho projektu.</p>
      <Link to="/klientska-sekce" className="mt-5 inline-flex items-center justify-center rounded-full bg-[#0d2d38] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123c49]">Otevřít klientskou sekci</Link>
      <p className="mt-2 text-[11px] leading-5 text-slate-400">Použijte stejný e-mail jako v této poptávce.</p>
    </div>
  );

  return (
    <form id="produkt-poptavka" onSubmit={submit} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_16px_45px_rgba(15,23,42,.06)] sm:p-6">
      <div className="mb-5">
        <p className="font-mono text-[9px] uppercase tracking-[.18em] text-cyan-700">Nezávazná poptávka</p>
        <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-slate-950">Chci návrh a cenovou nabídku</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">Stačí kontakt. Rozměry, instalaci a smart řízení s vámi dořešíme následně.</p>
      </div>

      <GoogleContactBox
        checked={useGoogleContact}
        onCheckedChange={setUseGoogleContact}
        onApply={applyGoogleContact}
        contactFieldsId="product-contact-fields"
      />

      <div id="product-contact-fields" className="grid gap-3 sm:grid-cols-2">
        <label className="text-[11px] font-semibold text-slate-600">Jméno *<input required value={form.name} onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-500" placeholder="Jméno a příjmení" /></label>
        <label className="text-[11px] font-semibold text-slate-600">E-mail *<input required type="email" value={form.email} onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-500" placeholder="jmeno@firma.cz" /></label>
        <label className="text-[11px] font-semibold text-slate-600 sm:col-span-2">Telefon<input value={form.phone} onChange={(e) => setForm((v) => ({ ...v, phone: e.target.value }))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-500" placeholder="+420 000 000 000" /></label>
        <label className="text-[11px] font-semibold text-slate-600 sm:col-span-2">Krátce o projektu<textarea rows={3} value={form.message} onChange={(e) => setForm((v) => ({ ...v, message: e.target.value }))} className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-500" placeholder="Např. náměstí, park, zahrada, počet prvků nebo termín…" /></label>
      </div>

      <InquiryAttachments attachments={attachments} disabled={sending}/>

      <div className="mt-4 space-y-3">
        <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-500"><input required type="checkbox" checked={form.contactConfirmed} onChange={(e) => setForm((v) => ({ ...v, contactConfirmed: e.target.checked }))} className="mt-0.5 h-4 w-4 rounded border-slate-300"/><span>Potvrzuji, že uvedené kontaktní údaje jsou správné.</span></label>
        <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-500"><input required type="checkbox" checked={form.gdpr} onChange={(e) => setForm((v) => ({ ...v, gdpr: e.target.checked }))} className="mt-0.5 h-4 w-4 rounded border-slate-300"/><span>Souhlasím, aby MLŽIDLA.cz použila uvedené kontaktní údaje pro zpracování poptávky, přípravu návrhu a zaslání nabídky.</span></label>
      </div>
      {error && <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>}

      <button type="submit" disabled={sending} className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#86d7f4] px-5 text-sm font-bold text-[#073747] transition hover:bg-[#6ccbed] disabled:opacity-60">
        {sending ? <><Loader size={16} className="animate-spin"/> Odesílám…</> : <>Odeslat poptávku <ArrowRight size={15}/></>}
      </button>
    </form>
  );
}
