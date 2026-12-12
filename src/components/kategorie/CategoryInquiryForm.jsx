import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments, attachmentMessage } from '@/components/forms/InquiryAttachments';
import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Loader, CheckCircle, ArrowRight } from 'lucide-react';
import { trackContactFormSubmit, trackFunnelStep } from '@/lib/ga4';

export default function CategoryInquiryForm({ category, projectScope = 'urban', analyticsSegment = projectScope }) {
  const attachments = useInquiryAttachments();
  const [form, setForm] = useState({ name: '', email: '', phone: '', organization: '', location: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await base44.entities.ContactInquiry.create({
        name: form.name,
        email: form.email, phone: form.phone.trim(),
        project_scope: projectScope,
        service_type: `segment:${category}`,
        description: [
        form.organization ? `Organizace: ${form.organization}` : '',
        form.location ? `Lokalita: ${form.location}` : '',
        form.phone ? `Telefon: ${form.phone}` : ''].
        filter(Boolean).join(' | '),
        message: `[${category}] ${form.message}` + attachmentMessage(uploaded),
        status: 'new'
      });
      if (!created?.id) throw new Error('inquiry_unconfirmed');
      try { trackContactFormSubmit(`kategorie:${projectScope}`, category, created?.id || ''); } catch { /* Analytics must not block confirmation. */ }
      try { trackFunnelStep(analyticsSegment, 'lead_submit', category); } catch { /* Analytics must not block confirmation. */ }
      setStatus('sent');
    } catch (_) {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="text-center py-6">
        <CheckCircle size={26} className="text-slate-900 mx-auto mb-3" />
        <p className="text-slate-900 font-medium">Děkujeme za poptávku!</p>
        <p className="text-slate-500 text-sm mt-1">Poptávku jsme přijali. Ozveme se vám s dalším postupem.</p>
      </div>);

  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left" aria-label={`Poptávka — ${category}`}>
      <input required autoComplete="name" aria-label="Jméno a příjmení *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
      placeholder="Jméno a příjmení *" className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 bg-white" />
      <input required type="email" autoComplete="email" aria-label="E-mail *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
      placeholder="E-mail *" className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 bg-white" />
      <input autoComplete="organization" aria-label="Organizace" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })}
      placeholder="Město / obec / firma / ateliér" className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 bg-white" />
      <input aria-label="Lokalita projektu" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
      placeholder="Lokalita projektu" className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 bg-white" />
      <input type="tel" autoComplete="tel" aria-label="Telefon *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
      required placeholder="Telefon *" className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 bg-white sm:col-span-2" />
      <textarea required aria-label="Popis projektu *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
      placeholder="Co řešíte? * Stačí místo a krátký popis." rows={3} className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 bg-white sm:col-span-2 resize-none" />
      {status === 'error' ? <p role="alert" className="sm:col-span-2 text-sm text-red-700">Poptávku se nepodařilo odeslat. Zkuste to prosím znovu nebo nás kontaktujte telefonicky.</p> : null}
      <InquiryAttachments attachments={attachments} disabled={status === 'sending'}/>
          <button type="submit" disabled={status === 'sending'}
      className="btn-inquiry-pulse sm:col-span-2 justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground disabled:opacity-60">
        {status === 'sending' ? <Loader size={16} className="animate-spin" /> : <>Získat návrh a cenu <ArrowRight size={15} className="opacity-100 text-[hsl(var(--background))]" /></>}
      </button>
      <p className="sm:col-span-2 text-[11px] leading-relaxed text-[hsl(var(--card-foreground))]">Odesláním získáme podklady pro první technické doporučení. Nejde o závaznou objednávku.</p>
    </form>);

}