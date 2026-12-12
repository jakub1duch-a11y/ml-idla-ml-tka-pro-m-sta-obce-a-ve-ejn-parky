import {partnerIntake} from '@/components/forms/webIntake';
import React, { useEffect, useRef, useState } from 'react';

const inputBase = { jmeno: '', email: '', firma: '', installation_location: '', zprava: '' };
const fileTypes = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
const maxBytes = 5 * 1024 * 1024;
const fileAccept = '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png';
const fields = [
  ['jmeno', 'Jméno a příjmení', 'text', 'name', true, 120],
  ['email', 'Kontaktní e-mail', 'email', 'email', true, 254],
  ['firma', 'Organizace / firma', 'text', 'organization', false, 150],
  ['installation_location', 'Místo realizace', 'text', 'address-level2', true, 200],
];

function safeFile(file) {
  if (!file) return '';
  const expected = fileTypes[file.name.toLowerCase().split('.').pop()];
  if (!expected || (file.type && file.type !== expected)) return 'Vyberte soubor ve formátu PDF, JPG nebo PNG.';
  if (!file.size || file.size > maxBytes) return 'Příloha musí mít velikost nejvýše 5 MB a nesmí být prázdná.';
  return '';
}

function printSummary(rows) {
  // Render into a separate same-origin blank document. User input is assigned as
  // textContent only; no uploaded bytes or customer data leave the browser.
  const iframe = document.createElement('iframe');
  iframe.title = 'Tisk souhrnu poptávky';
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;opacity:0;border:0;pointer-events:none';
  document.body.appendChild(iframe);
  const win = iframe.contentWindow;
  const doc = iframe.contentDocument;
  if (!doc || !win) { iframe.remove(); return false; }
  doc.documentElement.lang = 'cs';
  doc.title = 'Souhrn zadání · MLŽIDLA.cz';
  const style = doc.createElement('style');
  style.textContent = '@page{margin:18mm}body{font:14px/1.6 system-ui,sans-serif;color:#2B3A42}h1{font-size:30px;line-height:1.15;margin:8px 0 25px}.tag{font-weight:750;color:#006C82}dl{margin:0}dt{font-weight:700;margin:14px 0 2px;break-after:avoid}dd{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;border-bottom:1px solid #dedede;padding-bottom:8px}';
  doc.head.appendChild(style);
  const heading = doc.createElement('h1');
  heading.textContent = 'Souhrn zadání spolupráce';
  const brand = doc.createElement('p');
  brand.className = 'tag';
  brand.textContent = 'MLŽIDLA.cz · HolmTec';
  const summary = doc.createElement('dl');
  for (const [label, value] of rows) {
    const dt = doc.createElement('dt'); dt.textContent = label;
    const dd = doc.createElement('dd'); dd.textContent = value || 'Neuvedeno';
    summary.append(dt,dd);
  }
  doc.body.append(brand,heading,summary);
  const cleanup = () => iframe.remove();
  win.addEventListener('afterprint', cleanup, {once:true});
  window.setTimeout(cleanup,120000);
  window.requestAnimationFrame(() => { win.focus(); win.print(); });
  return true;
}

/**
 * submitInquiry(payload, optionalFile) must resolve {accepted:true, reference?:string}.
 * Never report accepted based on a client preview or an opaque transport response.
 * No storage or network calls are made here except via the configured adapter.
 */
export default function PartnerInquiryForm({role = '', submitInquiry = partnerIntake}) {
  const [values,setValues] = useState(inputBase);
  const [file,setFile] = useState(null);
  const [fileError,setFileError] = useState('');
  const [consent,setConsent] = useState(false);
  const [confirmContact,setConfirmContact] = useState(false);
  const [stage,setStage] = useState('idle');
  const [error,setError] = useState('');
  const [printIssue,setPrintIssue] = useState('');
  const [reference,setReference] = useState('');
  const [review,setReview] = useState(false);
  const sendingRef = useRef(false);
  const requestId = useRef('');
  const fileInput = useRef(null);
  const summary = useRef(null);
  const canSend = typeof submitInquiry === 'function';
  const sending = stage === 'sending';
  const sent = stage === 'accepted';
  const payload = {
    ...Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v.trim()])),
    produkt: 'Partnerská spolupráce',
    service_type: 'partnerstvi',
    partner_role: role,
    request_type: 'standard',
    privacy_contact_consent: consent,
    contact_confirmed_by_user: confirmContact,
  };
  const rows = [
    ['Stav', sent ? 'Poptávka přijata' : 'Pracovní souhrn, neodesláno'],
    ...(reference ? [['Potvrzení',reference]] : []),
    ['Typ spolupráce', role || 'Dosud neurčeno'],
    ...fields.map(([name,label]) => [label,payload[name]]),
    ['Popis projektu', payload.zprava],
    ['Příloha', file ? file.name : 'Bez přílohy'],
  ];
  useEffect(()=>{
    if (review && summary.current) summary.current.focus({preventScroll:true});
  },[review]);
  const change = name => event => setValues(prev=>({...prev,[name]:event.target.value}));
  const chooseFile = event => {
    const next = event.target.files?.[0] || null;
    const problem = safeFile(next);
    setFileError(problem);
    setFile(problem ? null : next);
    if (problem) event.target.value = '';
  };
  const removeFile = () => {
    if (fileInput.current) fileInput.current.value = '';
    setFile(null);
    setFileError('');
    fileInput.current?.focus();
  };
  const submit = async event => {
    event.preventDefault();
    if (sendingRef.current || sent) return;
    if (!payload.jmeno || !payload.installation_location || !payload.zprava) {
      setError('Vyplňte jméno, místo realizace a popis projektu.');
      return;
    }
    const attachmentError = safeFile(file);
    if (attachmentError || fileError) { setFileError(attachmentError || fileError); return; }
    setError('');
    if (!canSend) { setReview(true); return; }
    if (!consent || !confirmContact) return;
    if (!requestId.current) {
      try { requestId.current = crypto.randomUUID(); }
      catch { setError('Pro bezpečné odeslání otevřete stránku přes HTTPS v současném prohlížeči.'); return; }
    }
    sendingRef.current = true;
    setStage('sending');
    try {
      const result = await submitInquiry(payload,file,requestId.current);
      if (result?.accepted !== true) throw new Error('inquiry_not_confirmed');
      setReference(typeof result.reference === 'string' ? result.reference : '');
      setStage('accepted');
      setReview(true);
    } catch (problem) {
      const message = problem?.code === 'attachment_unavailable'
        ? 'Přílohu teď nelze bezpečně uložit. Poptávka nebyla potvrzena. Zkuste to později, případně použijte kontaktní e-mail.'
        : 'Přijetí poptávky se nepodařilo ověřit. Vaše údaje ve formuláři zůstaly. Před opakováním můžete ověřit přijetí u obchodního týmu.';
      setError(message);
      setStage('error');
    } finally { sendingRef.current = false; }
  };
  const print = () => {
    setPrintIssue('');
    if (!printSummary(rows)) setPrintIssue('Tisk se nepodařilo otevřít. Zkuste to v samostatném prohlížeči.');
  };
  return <div className="partner-inquiry">
    <h3 id="mlz-partner-form-title">Zadání projektu</h3>
    {role && <p className="partner-role">Typ spolupráce: <strong>{role}</strong></p>}
    {!canSend && <p className="partner-form-notice">Pracovní náhled: údaje ani příloha se neodesílají. Můžete si připravit a vytisknout souhrn.</p>}
    {sent && <p role="status" className="partner-form-ok">Děkujeme. Poptávku jsme přijali.</p>}
    {review ? <div ref={summary} tabIndex={-1} aria-labelledby="mlz-partner-summary-title" className="partner-summary">
      <h4 id="mlz-partner-summary-title">Souhrn poptávky</h4>
      <dl>{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value || 'Neuvedeno'}</dd></div>)}</dl>
      <div className="partner-form-buttons">
        <button type="button" className="btn btn-main" onClick={print}>Vytisknout / uložit do PDF</button>
        {!sent && <button type="button" className="btn btn-alt" onClick={()=>setReview(false)}>Upravit zadání</button>}
      </div>
      {printIssue && <p className="partner-form-error" role="alert">{printIssue}</p>}
    </div> : <form onSubmit={submit} aria-labelledby="mlz-partner-form-title" aria-busy={sending}>
      <div className="partner-fields">
        {fields.map(([name,label,type,auto,required,max])=><label key={name}>
          <span>{label}{required ? ' *' : ' (nepovinné)'}</span>
          <input name={name} type={type} autoComplete={auto} maxLength={max} required={required} value={values[name]} onChange={change(name)} disabled={sending}/>
        </label>)}
      </div>
      <label className="partner-message">
        <span>Co chcete řešit? *</span>
        <textarea name="zprava" value={values.zprava} onChange={change('zprava')} rows={4} maxLength={3500} required disabled={sending} placeholder="Například náměstí, přibližné rozměry a dostupnost přívodu vody."/>
      </label>
      <div className="partner-attachment">
        <label htmlFor="mlz-partner-attachment">Fotografie nebo situační výkres (nepovinné)</label>
        <input id="mlz-partner-attachment" ref={fileInput} name="attachment" type="file" accept={fileAccept} onChange={chooseFile} aria-invalid={Boolean(fileError)} aria-describedby="mlz-partner-attachment-help" disabled={sending}/>
        <small id="mlz-partner-attachment-help">Jeden soubor PDF, JPG nebo PNG do 5 MB. Pro posouzení neposílejte citlivé údaje.</small>
        {fileError && <p className="partner-form-error" role="alert">{fileError}</p>}
        {file && <div className="partner-file-row"><span>{file.name} ({Math.max(1,Math.round(file.size/1024))} kB)</span><button type="button" className="partner-delete-file" onClick={removeFile} disabled={sending}>Odebrat přílohu</button></div>}
      </div>
      {canSend && <div className="partner-privacy">
        <label className="partner-consent"><input type="checkbox" name="contact_confirmed_by_user" checked={confirmContact} onChange={e=>setConfirmContact(e.target.checked)} required disabled={sending}/><span>Potvrzuji, že zadaný kontaktní e-mail je správný.</span></label>
        <label className="partner-consent"><input type="checkbox" name="privacy_contact_consent" checked={consent} onChange={e=>setConsent(e.target.checked)} required disabled={sending}/><span>Souhlasím se zpracováním kontaktních údajů pro vyřízení poptávky.</span></label><a href="/gdpr">Zásady ochrany osobních údajů</a></div>}
      {error && <p className="partner-form-error" role="alert">{error}</p>}
      <div className="partner-form-buttons"><button type="submit" className="btn btn-main" disabled={sending}>{sending ? 'Ukládám poptávku…' : canSend ? 'Odeslat poptávku' : 'Zkontrolovat zadání'}</button>
      {canSend && <button type="button" className="btn btn-alt" disabled={sending} onClick={()=>setReview(true)}>Zobrazit souhrn</button>}</div>
      <p className="partner-required">* Povinné údaje</p>
    </form>}
  </div>;
}
