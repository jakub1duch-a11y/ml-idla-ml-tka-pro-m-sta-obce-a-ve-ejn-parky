import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { intake } from '@/components/forms/webIntake';
import ProjectSpaceFields,{spaceDescription} from '@/components/forms/ProjectSpaceFields';
import { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import { trackInquirySubmitted } from '@/lib/ga4';
import {operatingSummary} from '@/lib/productWaterEstimate';
import { CONTROLS } from '@/components/produkt/kruh/KruhConfigurator';

const field = 'mt-2 block w-full border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none';
const label = 'mt-4 block text-sm font-bold text-foreground';

export default function KruhInquiryDialog({ open, onOpenChange, product, quantity, control, variant = '', variants = [], onQuantity, onControl, onVariant, operatingRequest }) {
  const navigate = useNavigate();
  const controlInfo = CONTROLS.find(item => item.label === control);
  const controlDisplay = controlInfo?.displayLabel || control;
  const summary=operatingSummary(product,variant,quantity,operatingRequest);
  const attachments=useInquiryAttachments();
  const [space,setSpace]=useState({type:'',address:'',point:null});
  const [form, setForm] = useState({ poznamka: '', jmeno: '', email: '', telefon: '', firma:'' });
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const change = (name) => (event) => setForm((values) => ({ ...values, [name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await intake('project', {
        ...uploaded,
        jmeno: form.jmeno,
        email: form.email,
        telefon: form.telefon,
        firma: form.firma,
        produkt: product.slug,
        quantity,
        installation_location: space.address.slice(0,200),
        space_type:space.type,
        selected_variant:variant,
        control_mode:control,
        operating_request:operatingRequest,
        request_type: 'standard',
        use_google_contact: false,
        google_contact_email: '',
        google_contact_name: '',
        google_profile_image_url: '',
        contact_confirmed_by_user: consent,
        privacy_contact_consent: consent,
        service_type: product.slug,
        zprava: [
          `${product.name} · Počet sestav: ${quantity} · Ovládání: ${controlDisplay}`,
          variant ? `Vybraná varianta: ${variant}` : '',
          spaceDescription(space),
          summary,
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
      <DialogContent className="max-h-[92svh] w-[calc(100%-2rem)] max-w-md gap-0 overflow-y-auto rounded-none border-0 bg-card p-6 sm:rounded-none">
        <DialogTitle className="text-3xl font-bold text-foreground">{onQuantity ? 'Poptat cenu mlžítka' : 'Vaše poptávka'}</DialogTitle>
        <DialogDescription className="sr-only">Shrnutí vybrané sestavy a kontaktní údaje pro zaslání nabídky.</DialogDescription>

        <div className="mt-5 bg-muted px-5 py-4 text-base text-foreground">
          <p>{product.name}</p>
          {variant && <p>Varianta – {variant}</p>}
          <p>Počet kusů – {quantity}</p>
          <p>Ovládání – {controlDisplay}</p>
          {summary&&<p className="mt-3 whitespace-pre-line border-t border-border pt-3 text-sm">{summary}</p>}
        </div>

        <form onSubmit={submit}>
          {onQuantity && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="block text-sm font-bold text-foreground">Počet kusů
                <select value={quantity} onChange={(e) => onQuantity(Number(e.target.value))} className={field}>
                  {Array.from({ length: 20 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
              <label className="block text-sm font-bold text-foreground">Ovládání
                <select value={control} onChange={(e) => onControl(e.target.value)} className={field}>
                  {CONTROLS.map(({ label, displayLabel }) => <option key={label} value={label}>{displayLabel || label}</option>)}
                </select>
              </label>
              {controlInfo?.note && <p className="col-span-2 text-sm text-muted-foreground" aria-live="polite">{controlInfo.note}</p>}
              {variants.length > 0 && <label className="col-span-2 block text-sm font-bold text-foreground">Varianta
                <select value={variant} onChange={(e) => onVariant(e.target.value)} className={field}>
                  <option value="">Poradit s výběrem</option>
                  {variants.map(name => <option key={name} value={name}>{name}</option>)}
                </select>
              </label>}
            </div>
          )}
          <ProjectSpaceFields value={space} onChange={setSpace} attachments={attachments} disabled={sending}/>
          <label className={label}>Poznámka k projektu
            <textarea rows={3} value={form.poznamka} onChange={change('poznamka')} placeholder="Přívod vody, typ povrchu, plánovaný termín…" className={field} />
          </label>
          <label className={label}>Jméno a příjmení
            <input required autoComplete="name" value={form.jmeno} onChange={change('jmeno')} className={field} />
          </label>
          <label className={label}>Firma / organizace (nepovinná)
            <input autoComplete="organization" value={form.firma} onChange={change('firma')} className={field}/>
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

          {error && <p role="alert" className="mt-4 border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

          <button disabled={sending} className="ds-btn-secondary mt-5 inline-flex items-center gap-2 disabled:opacity-60">
            {sending ? <><Loader size={17} className="animate-spin" aria-hidden="true" /> Odesílám…</> : 'Odeslat poptávku'}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}