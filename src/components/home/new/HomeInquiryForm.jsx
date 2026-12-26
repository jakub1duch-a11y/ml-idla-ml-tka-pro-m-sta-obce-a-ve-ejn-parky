import ReviewForm from '@/components/forms/ReviewForm';
import {intake} from '@/components/forms/webIntake';
import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { trackFunnelStep, trackInquirySubmitted } from '@/lib/ga4';
import { Loader2, CheckCircle2 } from 'lucide-react';

export default function HomeInquiryForm() {
  const attachments = useInquiryAttachments();
  const [form, setForm] = useState({ jmeno: '', email: '', telefon: '', zprava: '' });
  const [reference,setReference]=useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await intake('home', {
        ...uploaded,
        jmeno: form.jmeno,
        email: form.email,
        telefon: form.telefon,
        service_type: 'Návrh řešení',
        produkt: 'Návrh řešení',
        privacy_contact_consent:true,
        installation_location: '',
        zprava: form.zprava
      });
      setReference(created.id);
      try { trackInquirySubmitted('home', 'Návrh řešení', created?.id || ''); trackFunnelStep('home', 'inquiry_submit', 'Homepage form'); } catch { /* Analytics must not invalidate an accepted inquiry. */ }
      setSent(true);
    } catch (err) {
      setError(err?.response?.status===429 ? 'Přijali jsme několik požadavků. Zkuste to prosím později.' : 'Uložení se nepodařilo potvrdit. Údaje zůstaly ve formuláři. Zkuste to prosím znovu.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-10">
          <CheckCircle2 size={40} className="mx-auto text-[#0B5EA8]" />
          <h2 className="mt-5 font-heading text-2xl text-[#0D2F4F] lg:text-3xl">Děkujeme za poptávku.</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#0D2F4F]/75">
            Poptávku jsme uložili. Číslo podání si prosím uschovejte.
            <strong className="mt-2 block break-all text-[#0D2F4F]">{reference}</strong>
          </p>
          <Link to="/katalog-mlzitek" className="mt-6 inline-flex rounded-full bg-[#0D2F4F] px-6 py-3 text-sm font-semibold text-white">Zpět do katalogu</Link>
        </div>
      </section>);

  }

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <p className="font-mono text-[11px] tracking-[.18em] uppercase text-[#0B5EA8]">Poptat řešení</p>
        <h2 className="mt-4 font-heading text-3xl leading-tight text-[#0D2F4F] lg:text-4xl">
          Napište nám, co chcete osvěžit.
        </h2>
        <ReviewForm onSubmit={submit} className="mt-10 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wide text-[#0D2F4F]/75">Jméno *</label>
              <input
                required autoComplete="name" aria-label="Jméno" value={form.jmeno} onChange={(e) => setForm({ ...form, jmeno: e.target.value })}
                className="w-full border border-[#EAF5FB] bg-white px-4 py-3 text-sm text-[#0D2F4F] outline-none focus:border-[#0B5EA8]" />
              
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wide text-[#0D2F4F]/75">E-mail *</label>
              <input
                required aria-label="E-mail" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-[#EAF5FB] bg-white px-4 py-3 text-sm text-[#0D2F4F] outline-none focus:border-[#0B5EA8]" />
              
            </div>
          </div>
          <label className="block text-sm">Telefon pro upřesnění (nepovinný)
            <input type="tel" autoComplete="tel" className="mt-2 block w-full rounded-xl border p-3" value={form.telefon} onChange={e=>setForm({...form,telefon:e.target.value})}/>
          </label>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wide text-[#0D2F4F]/75">Popis poptávky *</label>
            <textarea
              required aria-label="Popis poptávky" value={form.zprava} onChange={(e) => setForm({ ...form, zprava: e.target.value })}
              rows={4}
              placeholder="Stačí pár slov o tom, co byste chtěli. Fotku místa můžete přiložit."
              className="w-full border border-[#EAF5FB] bg-white px-4 py-3 text-sm text-[#0D2F4F] outline-none focus:border-[#0B5EA8]" />
            
          </div>
          <InquiryAttachments attachments={attachments} disabled={sending}/>
          <label className="flex items-start gap-2.5 text-xs text-[#0D2F4F]/75">
            <input type="checkbox" required className="mt-0.5 accent-[#0B5EA8]" />
            <span>Souhlasím se zpracováním osobních údajů dle GDPR pro účely odpovědi na tuto poptávku.</span>
          </label>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <button
            type="submit" disabled={sending}
            className="inline-flex items-center gap-2 bg-[#0B5EA8] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#094d8a] disabled:opacity-50">
            
            {sending ? <Loader2 size={16} className="animate-spin" /> : null}
            Zkontrolovat poptávku
          </button>
        </ReviewForm>
      </div>
    </section>);

}
