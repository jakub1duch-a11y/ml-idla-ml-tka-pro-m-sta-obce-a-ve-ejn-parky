import React, { useRef, useState } from 'react';

function title(field) {
  const parent = field.labels?.[0] || field.previousElementSibling;
  const label = parent?.tagName === 'LABEL'
    ? Array.from(parent.childNodes).filter(node => node.nodeType === 3).map(node => node.textContent).join(' ').trim()
    : '';
  return (field.getAttribute('aria-label') || label || field.placeholder || field.name || 'Údaj').replace(/\s*\*$/, '');
}

// Native validation precedes review. Uploads and persistence start only on confirmation.
export default function ReviewForm({ onSubmit, children, ...props }) {
  const dialog = useRef(null), lock = useRef(false);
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
    const files = Array.from(form.querySelectorAll('[data-review-file]'), node=>node.textContent);
    setValues([...fields.map(x=>[title(x),x.selectedOptions?.[0]?.textContent || x.value]),
      ['Přílohy ('+files.length+')', files.join('\n') || 'Žádné']]);
    dialog.current.showModal();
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
    <dialog ref={dialog} className="m-auto max-h-[92dvh] w-[min(94vw,32rem)] overflow-auto rounded-3xl bg-white p-4 text-left text-slate-900 backdrop:bg-slate-950/60 sm:p-6" aria-label="Kontrola dotazu">
      <p className="text-sm font-semibold text-cyan-800">2 / 2 · Kontrola údajů</p>
      <h2 className="my-3 text-xl font-bold">Je všechno správně?</h2>
      <dl className="max-h-[42dvh] overflow-auto">
        {values.map(([label,value],i)=><div className="border-b py-2" key={i}>
          <dt className="text-xs font-medium text-slate-600">{label}</dt>
          <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">{value}</dd>
        </div>)}
      </dl>
      <p className="my-4 text-sm">Zkontrolujte prosím kontakt i přiložené soubory. <a href="/gdpr" target="_blank" rel="noreferrer" className="underline">Ochrana údajů</a></p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="button" className="rounded-full border px-5 py-3" onClick={()=>dialog.current.close()}>Upravit</button>
        <button type="button" className="rounded-full bg-cyan-800 px-5 py-3 text-white" onClick={confirm}>Potvrdit a odeslat</button>
      </div>
    </dialog>
  </form>;
}