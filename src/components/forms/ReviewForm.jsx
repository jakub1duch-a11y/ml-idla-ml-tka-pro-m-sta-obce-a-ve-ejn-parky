import React,{useRef,useState} from 'react';

// Native validation runs before the review. No network request or upload before confirmation.
export default function ReviewForm({onSubmit,children,...props}){
  const dialog=useRef(null),lock=useRef(false);
  const [values,setValues]=useState([]);
  function review(event){
    event.preventDefault();
    if(lock.current)return;
    const fields=Array.from(event.currentTarget.elements).filter(x=>['INPUT','TEXTAREA','SELECT'].includes(x.tagName)&&
      !['checkbox','radio','hidden','file','password'].includes(x.type)&&x.value);
    const files=Array.from(event.currentTarget.querySelectorAll('[data-review-file]'),node=>node.textContent);
    setValues([...fields.map(x=>x.selectedOptions?.[0]?.textContent||x.value),'Přílohy ('+files.length+'): '+(files.join(', ')||'žádné')]);
    dialog.current.showModal();
  }
  async function confirm(e){
    const form=e.currentTarget.form;
    if(lock.current||!form.reportValidity())return;
    dialog.current.close();
    lock.current=true;
    try{await onSubmit({currentTarget:form,target:form,preventDefault(){}})}finally{lock.current=false}
  }
  return <form {...props} onSubmit={review}>
    <p className="col-span-full text-sm font-medium">1 / 2 · Vyplňte údaje. Před odesláním je ještě zkontrolujete.</p>
    {children}
    <dialog ref={dialog} className="m-auto w-[min(92vw,32rem)] rounded-3xl bg-white p-6 text-left text-slate-900 backdrop:bg-slate-950/50" aria-label="Kontrola dotazu">
      <p className="text-sm text-cyan-800">2 / 2 · Kontrola</p>
      <h2 className="my-3 text-xl font-bold">Je všechno správně?</h2>
      <ul className="max-h-[42vh] overflow-auto break-words">{values.map((v,i)=><li className="border-b py-2" key={i}>{v}</li>)}</ul>
      <p className="my-4 text-sm">Potvrzení přijetí pošleme na zadaný e-mail. <a href="/gdpr" target="_blank" rel="noreferrer" className="underline">Ochrana údajů</a></p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="rounded-full border px-5 py-3" onClick={()=>dialog.current.close()}>Upravit</button>
        <button type="button" className="rounded-full bg-cyan-800 px-5 py-3 text-white" onClick={confirm}>Potvrdit a odeslat</button>
      </div>
    </dialog>
  </form>
}
