import React, { useEffect, useId, useRef, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { intake } from './webIntake';
import { trackInquirySubmitted } from '@/lib/ga4';
import './quickInquiry.css';

const QUOTE_OPTIONS = [
  { id: 'misting-only', label: 'Samotné mlžítko' },
  { id: 'interval', label: 'Mlžítko s intervalovým časovačem' },
  { id: 'supla', label: 'Mlžítko s SUPLA, intervaly a senzory' },
];

export function QuickInquiryButton({ children, className, product, variant }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>{children}</button>
    <QuickInquiryDialog open={open} onOpenChange={setOpen} product={product} variant={variant} />
  </>;
}

export default function QuickInquiryDialog({ open, onOpenChange, product, quantity, control, variant }) {
  const dialog = useRef(null);
  const submitLock = useRef(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [quoteOptions, setQuoteOptions] = useState([]);
  const hasSupla = quoteOptions.includes('supla');
  const title = useId();
  const description = useId();
  const navigate = useNavigate();
  const name = product?.name || '';
  const slug = product?.slug || '';

  useEffect(() => {
    const node = dialog.current;
    if (open && !node.open) node.showModal();
    else if (!open && node.open) node.close();
  }, [open]);

  async function submit(event) {
    event.preventDefault();
    if (submitLock.current) return;
    const values = new FormData(event.currentTarget);
    const get = (key) => String(values.get(key) || '').trim();
    const [misto, jmeno, email, poznamka] = ['misto', 'jmeno', 'email', 'poznamka'].map(get);
    if (!misto || !jmeno || !email || !values.has('souhlas')) {
      setError('Vyplňte prosím místo, jméno, e-mail a potvrďte kontaktní údaje.');
      return;
    }
    const requested = QUOTE_OPTIONS.filter(({ id }) => quoteOptions.includes(id)).map(({ label }) => label);
    const temperature = hasSupla ? get('teplota') : '';
    submitLock.current = true;
    setSending(true);
    setError('');
    try {
      const created = await intake(slug ? 'product' : 'project', {
        jmeno, email, produkt: slug, service_type: slug,
        ...(quantity != null ? { quantity } : {}),
        request_type: 'standard', installation_location: misto,
        contact_confirmed_by_user: true, privacy_contact_consent: true,
        zprava: [name && ('Mlžítko: ' + name), variant && ('Varianta: ' + variant),
          quantity != null && ('Počet sestav: ' + quantity),
          requested.length > 0 && ('Nacenit k porovnání: ' + requested.join('; ')),
          !requested.length && control && ('Ovládání z konfigurátoru: ' + control),
          temperature && ('SUPLA: požadované spouštění pouze při teplotě nad ' + temperature.replace('.', ',') + ' °C.'),
          'Místo instalace: ' + misto, poznamka].filter(Boolean).join('\n'),
      });
      try { trackInquirySubmitted('poptavka', slug || 'projekt', created.id); } catch { /* Analytics does not decide intake status. */ }
      dialog.current?.close();
      navigate('/dekujeme?zdroj=poptavka');
    } catch (reason) {
      const code = reason?.response?.data?.error || reason?.data?.error || '';
      setError(code === 'too_many_requests'
        ? 'Z tohoto e-mailu přišlo více poptávek. Zkuste to za hodinu nebo nám zavolejte.'
        : 'Přijetí poptávky se nepodařilo potvrdit. Údaje zůstaly vyplněné, můžete to zkusit znovu.');
    } finally {
      submitLock.current = false;
      setSending(false);
    }
  }

  return <dialog ref={dialog} className="quick-inquiry" aria-labelledby={title} aria-describedby={description}
    onClose={() => onOpenChange(false)} onCancel={(event) => { if (submitLock.current) event.preventDefault(); }}
    onClick={(event) => { if (event.target === event.currentTarget && !submitLock.current) dialog.current.close(); }}>
    <div className="quick-inquiry-inner">
      <header className="quick-inquiry-heading">
        <div><p className="quick-inquiry-brand">MLŽIDLA.cz</p><h2 id={title}>Vaše poptávka</h2></div>
        <button type="button" className="quick-inquiry-close" aria-label="Zavřít poptávku" disabled={sending} onClick={() => dialog.current.close()}><X size={20} aria-hidden="true" /></button>
      </header>
      <p className="quick-inquiry-intro" id={description}>Napište nám, kam chcete mlžítko umístit. Ozveme se s návrhem pro vaše místo.</p>
      {name && <div className="quick-inquiry-summary">
        <strong>{name}</strong>
        {(variant || quantity != null || (control && !quoteOptions.length)) && <span>{[variant, quantity != null ? quantity + ' ks' : null, control && !quoteOptions.length ? 'Předvolba: ' + control : null].filter(Boolean).join(' · ')}</span>}
      </div>}
      <form className="quick-inquiry-form" onSubmit={submit} aria-busy={sending}>
        <fieldset disabled={sending} className="quick-inquiry-fields">
          <label>Místo instalace<input name="misto" required maxLength={200} placeholder="Např. městský park v Trutnově" /></label>
          <div className="quick-inquiry-contact">
            <label>Jméno<input name="jmeno" required maxLength={160} autoComplete="name" /></label>
            <label>E-mail<input name="email" required type="email" maxLength={254} autoComplete="email" /></label>
          </div>
          <fieldset className="quick-inquiry-options">
            <legend>Co chcete nacenit?</legend>
            <p>Můžete zaškrtnout více variant k porovnání.</p>
            {QUOTE_OPTIONS.map(({ id, label }) => (
              <label key={id} className="quick-inquiry-option">
                <input type="checkbox" checked={quoteOptions.includes(id)} onChange={(event) => {
                  const checked = event.target.checked;
                  setQuoteOptions((selected) => checked ? [...selected, id] : selected.filter((item) => item !== id));
                }} />
                <span>{label}</span>
              </label>
            ))}
            {hasSupla && <label className="quick-inquiry-temperature">Spouštět až při teplotě nad <span className="quick-inquiry-optional">(nepovinné)</span>
              <span className="quick-inquiry-temperature-value"><input type="number" step="any" name="teplota" placeholder="např. 26" /><span>°C</span></span>
            </label>}
          </fieldset>
          <label>Poznámka k projektu <span className="quick-inquiry-optional">(nepovinné)</span>
            <textarea name="poznamka" rows={2} maxLength={2000} placeholder="Např. přívod vody nebo termín instalace" /></label>
          <label className="quick-inquiry-consent"><input name="souhlas" type="checkbox" required />
            <span>Potvrzuji správnost kontaktních údajů a souhlasím s jejich použitím pro vyřízení poptávky.</span></label>
        </fieldset>
        {error && <p className="quick-inquiry-error" role="alert">{error}</p>}
        <button type="submit" className="quick-inquiry-submit" disabled={sending}>
          {sending ? 'Odesílám…' : 'Odeslat nezávaznou poptávku'} <ArrowRight size={17} aria-hidden="true" />
        </button>
      </form>
    </div>
  </dialog>;
}

