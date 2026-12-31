import React, { useRef, useState } from 'react';
import { UploadCloud, Paperclip, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
const MAX = 3, SIZE = 12 * 1024 * 1024;
const cache = new WeakMap();
const supported = f => /\.(avif|gif|heic|heif|jpe?g|png|webp|pdf)$/i.test(f.name) && f.size > 0 && f.size <= SIZE;
export function useInquiryAttachments(initialFiles=[]) {
  const [files, setFiles] = useState(()=>initialFiles);
  const [error,setError] = useState('');
  // The live list keeps rapid consecutive adds (drop + picker) from overwriting each other.
  const filesRef = useRef(initialFiles);
  const commit = next => {filesRef.current = next;setFiles(next);};
  const add = incoming => {
    const next = [...filesRef.current];
    const skipped = [];
    for (const f of Array.from(incoming)) {
      if (!supported(f) || next.length >= MAX ||
          next.some(c => c.name===f.name && c.size===f.size && c.lastModified===f.lastModified)) {
        skipped.push(f.name);
      } else next.push(f);
    }
    commit(next);
    setError(skipped.length ? 'Nepřidáno: '+skipped.join(', ')+'. Vyberte nejvýše 3 různé fotografie nebo PDF do 12 MB na soubor.' : '');
  };
  return {files,error,add,remove: index => {setError('');commit(filesRef.current.filter((_,i)=>i!==index));}};
}
export async function uploadInquiryAttachments(files) {
  if (files.length > MAX || files.some(f=>!supported(f))) throw Error('Zkontrolujte formát a velikost příloh.');
  const items = await Promise.all(files.map(async file => {
    if (!cache.has(file)) cache.set(file, (async()=>{
      const digest = await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
      const hash = Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
      const result = await base44.integrations.Core.UploadFile({file});
      if (!result?.file_url?.startsWith('https://')) throw Error('Přílohu se nepodařilo uložit. Zkuste to znovu.');
      return {name:file.name,url:result.file_url,hash};
    })().catch(error=>{cache.delete(file);throw error}));
    return cache.get(file);
  }));
  return {attachment_hashes:items.map(x=>x.hash),attachment_names:items.map(x=>x.name),attachment_urls:items.map(x=>x.url),photo_count:items.filter(x=>!/\.pdf$/i.test(x.name)).length};
}
export default function InquiryAttachments({ attachments, disabled=false }) {
  const input = useRef(null);
  return <div className="my-4 min-w-0 rounded-2xl border border-cyan-900/10 bg-[#F0F8FA] p-4 text-[#123748] sm:col-span-2">
    <button type="button" disabled={disabled || attachments.files.length>=MAX} onClick={()=>input.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(!disabled)attachments.add(e.dataTransfer.files);}} className="flex min-h-20 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-cyan-800/25 bg-white/70 px-4 py-3 text-center transition hover:border-cyan-600 focus-visible:outline focus-visible:outline-cyan-600 disabled:opacity-60"><UploadCloud size={24}/><strong className="text-sm">Přiložit fotografie, výkres nebo PDF</strong><span className="text-xs text-slate-600">Vyberte nebo přetáhněte · max. 3 × 12 MB</span></button>
    <input ref={input} type="file" multiple accept=".avif,.gif,.heic,.heif,.jpg,.jpeg,.png,.webp,.pdf" className="sr-only" aria-label="Přidat přílohy" disabled={disabled} onChange={e=>{attachments.add(e.target.files);e.target.value='';}}/>
    {attachments.files.map((file,i)=><div key={file.name+file.size+file.lastModified} className="mt-2 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs"><Paperclip size={14}/><span data-review-file className="min-w-0 flex-1 truncate">{file.name}</span><span>{(file.size/1048576).toFixed(1)} MB</span><button type="button" disabled={disabled} aria-label={'Odebrat '+file.name} onClick={()=>attachments.remove(i)} className="p-2"><X size={15}/></button></div>)}
    {attachments.error && <p role="alert" className="mt-2 break-all text-xs text-red-700">{attachments.error}</p>}
    <p className="mt-2 text-xs text-slate-600">Nepovinné. Nepřikládejte citlivé osobní dokumenty.</p>
  </div>;
}