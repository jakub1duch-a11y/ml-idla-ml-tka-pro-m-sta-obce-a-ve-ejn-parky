import React,{useRef,useState} from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

export default function ClientDemoAttachments(){
 const input=useRef(null);const [files,setFiles]=useState([]);const [notice,setNotice]=useState('');
 function add(incoming){const accepted=[];let rejected=false;for(const f of incoming){if(!/\.(pdf|jpg|jpeg|png|webp)$/i.test(f.name)||f.size<=0||f.size>12*1024*1024||files.length+accepted.length>=3||[...files,...accepted].some(x=>x.name===f.name&&x.size===f.size)){rejected=true;continue;}accepted.push({name:f.name,size:f.size});}setFiles([...files,...accepted]);setNotice(rejected?'Některé soubory nebyly přidány (nejvýše 3, 12 MB/soubor, PDF nebo obrázek).':'');}
 return <section id="podklady" className="mlz-client-card" aria-labelledby="client-doc-heading">
  <header className="mlz-client-cardhead"><div><p className="mlz-client-label">04 / Podklady</p><h2 id="client-doc-heading">Doplnění dokumentace.</h2></div><UploadCloud size={24} aria-hidden="true"/></header>
  <p className="mlz-client-muted">Pro ukázku vyberte výhradně nesoukromý testovací soubor. V demu se zobrazí jen jeho název a velikost. Obsah se nečte ani nenahrává.</p>
  <button type="button" className="mlz-client-upload" onClick={()=>input.current?.click()}><UploadCloud size={30} aria-hidden="true"/><strong>Vybrat testovací podklad</strong><small>Fotografie · výkres PDF · max. 3 × 12 MB</small></button>
  <input ref={input} aria-label="Vybrat testovací podklady" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp" className="sr-only" onChange={e=>{add(e.target.files);e.target.value='';}} />
  {notice&&<p role="alert" className="mlz-client-error">{notice}</p>}
  {files.length>0&&<ul className="mlz-client-filelist">{files.map((f,i)=><li key={f.name+f.size}><FileText size={20} aria-hidden="true"/><span>{f.name}<small>{(f.size/1048576).toFixed(2)} MB · lokální výběr</small></span><button aria-label={'Odebrat '+f.name} type="button" onClick={()=>setFiles(x=>x.filter((_,j)=>i!==j))}><X size={18} aria-hidden="true"/></button></li>)}</ul>}
  <p className="mlz-client-muted">Přílohy neodesílá ani neukládá. Po obnovení stránky se výběr ztratí.</p>
 </section>;
}
