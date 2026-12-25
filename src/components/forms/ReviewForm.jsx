import React, { useId, useRef, useState } from 'react';
import './review-form.css';

function title(field) {
  const parent = field.labels?.[0] || field.previousElementSibling;
  const label = parent?.tagName === 'LABEL'
    ? Array.from(parent.childNodes).filter(node => node.nodeType === 3).map(node => node.textContent).join(' ').trim()
    : '';
  return (field.getAttribute('aria-label') || label || field.placeholder || field.name || 'Údaj').replace(/\s*\*$/, '');
}

// Native validation precedes review. Uploads and persistence start only on confirmation.
export default function ReviewForm({ onSubmit, children, ...props }) {
  const dialog = useRef(null), reviewBody = useRef(null), lock = useRef(false);
  const headingId = useId();
  const [values,setValues] = useState([]);
  const [busy,setBusy] = useState(false);
  function review(event) {
    event.preventDefault();
    if (lock.current || dialog.current.open) return;
    const form = event.currentTarget;
    // Validate first, so an incomplete form never opens the review step and silently closes it.
    if (!form.reportValidity()) return;
    const fields = Array.from(form.elements).filter(x =>
      ['INPUT','TEXTAREA','SELECT'].includes(x.tagName) &&
      !['checkbox','hidden','file','password','submit','button'].includes(x.type) &&
      (x.type !== 'radio' || x.checked) && x.value.trim());
    const summaries = Array.from(form.querySelectorAll('[data-review-summary]'), node => [node.dataset.reviewSummary,node.textContent]);
    const files = Array.from(form.querySelectorAll('[data-review-file]'), node=>node.textContent);
    setValues([...fields.map(x=>[title(x),x.type==='radio'?x.parentElement?.textContent?.trim()||x.value:x.selectedOptions?.[0]?.textContent||x.value]),...summaries,
      ['Přílohy ('+files.length+')', files.join('\n') || 'Žádné']]);
    dialog.current.showModal();
    if (reviewBody.current) reviewBody.current.scrollTop = 0;
  }
  async function confirm(e) {
    const form=e.currentTarget.form;
    if (lock.current) return;
    dialog.current.close();
    if (!form.reportValidity()) return;
    lock.current=true;
    setBusy(true);
    try { await onSubmit({currentTarget:form,target:form,preventDefault(){}}); }
    finally { lock.current=false; setBusy(false); }
  }
  return <form {...props} aria-busy={busy || props['aria-busy']} onSubmit={review}>
    <p className="col-span-full text-sm font-medium" role="status">{busy ? 'Ukládáme vaše údaje a přílohy…' : '1 / 2 · Vyplňte údaje. Před odesláním je ještě zkontrolujete.'}</p>
    {children}
    <dialog ref={dialog} role="dialog" className="mlz-review-dialog" aria-labelledby={headingId}>
      <div className="mlz-review-header">
        <p className="mlz-review-step">2 / 2 · Kontrola údajů</p>
        <h2 id={headingId}>Je všechno správně?</h2>
      </div>
      <div className="mlz-review-body" ref={reviewBody} tabIndex={0} role="region" aria-label="Údaje ke kontrole" data-lenis-prevent>
        <dl className="mlz-review-values">
          {values.map(([label,value],i)=><div className="mlz-review-row" key={i}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>)}
        </dl>
      </div>
      <div className="mlz-review-footer">
        <p>Kontaktní údaje a soubory odešleme až po potvrzení. <a href="/gdpr" target="_blank" rel="noreferrer">Ochrana údajů</a></p>
        <div className="mlz-review-actions">
          <button type="button" className="mlz-review-edit" onClick={()=>dialog.current.close()}>Upravit</button>
          <button type="button" className="mlz-review-confirm" onClick={confirm}>Potvrdit a odeslat</button>
        </div>
      </div>
    </dialog>
  </form>;
}