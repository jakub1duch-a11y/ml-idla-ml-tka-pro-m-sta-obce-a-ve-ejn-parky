import ReviewForm from '@/components/forms/ReviewForm';
import {intake} from '@/components/forms/webIntake';
import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import React, { useState } from 'react';
import { ArrowRight, Loader } from 'lucide-react';

import { trackContactFormSubmit, trackQuickInquiryClick } from '@/lib/ga4';

export default function SpecialistContactForm() {
  const attachments = useInquiryAttachments();
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.phone.trim()) {
      setError('Vyplňte prosím telefonní číslo.');
      return;
    }
    setError('');
    setSending(true);
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await intake('smart', { ...uploaded,
        name: form.name || 'Neuvedeno',
        email: form.email, phone: form.phone.trim(),
        message: `[Smart systém — poptávka kontaktu] Telefon: ${form.phone || 'neuvedeno'}`
      });
      try { trackQuickInquiryClick('Smart systém — specialista', 'smart_savings_form'); } catch { /* Analytics must not invalidate an accepted inquiry. */ }
      try { trackContactFormSubmit('smart-specialista', 'Smart systém', created?.id || ''); } catch { /* Analytics must not invalidate an accepted inquiry. */ }
      setSent(true);
    } catch (_) {
      setError('Kontakt se nepodařilo odeslat. Zkuste to prosím znovu.');
    } finally {
      setSending(false);
    }
  };

  if (sent) return (
    <div className="text-center py-6">
      <p className="text-slate-900 font-medium">Děkujeme, ozveme se vám co nejdříve.</p>
    </div>);


  return (
    <ReviewForm onSubmit={submit} className="space-y-4">
      <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        placeholder="Jméno nebo firma"
        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input required type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          placeholder="Telefon *"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors" />
        <input required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="E-mail *"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors" />
      </div>
      <p className="text-xs text-slate-400">Telefonní kontakt je povinný.</p>
      {error && <p className="text-xs text-red-500">{error}</p>}
      <InquiryAttachments attachments={attachments} disabled={sending}/>
          <button type="submit" disabled={sending}
        className="w-full py-4 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-slate-800 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
        {sending ? <Loader size={16} className="animate-spin" /> : <>Zanechte nám kontakt <ArrowRight size={16} /></>}
      </button>
    </ReviewForm>);

}
