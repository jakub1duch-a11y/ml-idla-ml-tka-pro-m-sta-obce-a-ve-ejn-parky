import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { intake } from '@/components/forms/webIntake';
import { uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import { trackInquirySubmitted } from '@/lib/ga4';

const field = 'mt-2 block w-full rounded-2xl border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none';
const label = 'mt-4 block text-sm font-bold text-foreground';

export default function KruhInquiryDialog({ open, onOpenChange, product, quantity, control }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ misto: '', poznamka: '', jmeno: '', email: '', telefon: '' });
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const change = (name) => (event) => setForm((values) => ({ ...values, [name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments([]);
      const created = await intake('project', {
        ...uploaded,
        jmeno: form.jmeno,
        email: form.email,
        telefon: form.telefon,
        firma: '',
        produkt: product.slug,
        quantity,
        installation_location: form.misto.slice(0, 200),
        request_type: 'standard',
        use_google_contact: false,
        google_contact_email: '',
        google_contact_name: '',
        google_profile_image_url: '',
        contact_confirmed_by_user: consent,
        privacy_contact_consent: consent,
        service_type: product.slug,
        zprava: [
          `${product.name} · Počet sestav: ${quantity} · Ovládání: ${control}`,
          `Místo instalace: ${form.misto}`,
          form.poznamka,
        ].filter(Boolean).join('\n'),
      });
      try { trackInquirySubmitted('poptavka', product.slug, created?.id || ''); } catch { /* Měření nesmí zneplatnit přijatou poptávku. */ }
      navigate('/dekujeme?zdroj=poptavka');
    } catch (submitError) {
      const code = submitError?.response?.data?.error || submitError?.data?.error || '';
      setError(code === 'too_many_requests'
        ? 'Z tohoto e-mailu přišlo v krátké době více poptávek. Zkuste to prosím za hodinu, nebo nám zavolejte.'
        : 'Poptávku se nepodařilo odeslat. Zkontrolujte kontaktní údaje a zkuste to znovu.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] w-[calc(100%-2rem)] max-w-md gap-0 overflow-y-auto rounded-[2rem] border-0 bg-card p-6 sm:rounded-[2rem]">
        <DialogTitle className="text-3xl font-bold text-foreground">Vaše poptávka</DialogTitle>
        <DialogDescription className="sr-only">Shrnutí vybrané sestavy a kontaktní údaje pro zaslání nabídky.</DialogDescription>

        <div className="mt-5 rounded-2xl bg-muted px-5 py-4 text-base text-foreground">
          <p>{product.name}</p>
          <p>Počet sestav – {quantity}</p>
          <p>Ovládání – {control}</p>
        </div>

        <form onSubmit={submit}>
          <label className={label}>Místo instalace
            <input required value={form.misto} onChange={change('misto')} placeholder="Např. městský park v Trutnově" className={field} />
          </label>
          <label className={label}>Poznámka k projektu
            <textarea rows={3} value={form.poznamka} onChange={change('poznamka')} placeholder="Přívod vody, typ povrchu, plánovaný termín…" className={field} />
          </label>
          <label className={label}>Jméno a příjmení
            <input required autoComplete="name" value={form.jmeno} onChange={change('jmeno')} className={field} />
          </label>
          <label className={label}>E-mail
            <input required type="email" autoComplete="email" value={form.email} onChange={change('email')} className={field} />
          </label>
          <label className={label}>Telefon
            <input required type="tel" autoComplete="tel" value={form.telefon} onChange={change('telefon')} className={field} />
          </label>

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
            <input required type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
            <span>Potvrzuji, že kontaktní údaje jsou správné, a souhlasím s jejich použitím pro zpracování poptávky a zaslání nabídky.</span>
          </label>

          {error && <p role="alert" className="mt-4 rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

          <button disabled={sending} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-7 text-base font-bold text-secondary-foreground transition-opacity hover:opacity-90 disabled:opacity-60">
            {sending ? <><Loader size={17} className="animate-spin" aria-hidden="true" /> Odesílám…</> : 'Odeslat poptávku'}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}