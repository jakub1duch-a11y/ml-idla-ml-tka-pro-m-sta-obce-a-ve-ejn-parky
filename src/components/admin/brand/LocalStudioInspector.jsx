import React,{useEffect,useRef,useState} from 'react';
import {download} from '@/lib/studioMediaLocal';
import {textSearch} from '@/lib/studioLocalIndex';
export default function LocalStudioInspector(){
 const [asset,setAsset]=useState(null),[records,setRecords]=useState([]),[query,setQuery]=useState(''),[error,setError]=useState(''),[meta,setMeta]=useState('');
 const video=useRef(null);const url=useRef(null);
 useEffect(()=>()=>{if(url.current)URL.revokeObjectURL(url.current)},[]);
 function select(e){
  const file=e.target.files?.[0];if(!file)return;
  if(url.current)URL.revokeObjectURL(url.current);
  url.current=URL.createObjectURL(file);setAsset({name:file.name,type:file.type,url:url.current,size:file.size});setMeta('');setError('');
 }
 async function index(e){
  const files=Array.from(e.target.files||[]).slice(0,8);const allowed=files.filter(f=>f.size<=1048576&&/\.(txt|md|csv|json)$/i.test(f.name));
  setError(allowed.length<files.length?'Vyřazeny větší nebo nepodporované soubory (max 1 MB).':'');
  try{setRecords(await Promise.all(allowed.map(async f=>({name:f.name,body:await f.text()}))));}catch(err){setError(err.message);}
 }
 function snapshot(){
  const v=video.current;if(!v?.videoWidth||v.readyState<2){setError('Nejprve načti video a vyber snímek.');return;}
  const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;
  const ctx=c.getContext('2d');if(!ctx){setError('Canvas nedostupný.');return;}
  ctx.drawImage(v,0,0);c.toBlob(blob=>blob?download(blob,'frame-'+v.currentTime.toFixed(2)+'s.png'):setError('Snímek nelze exportovat.'),'image/png');
 }
 return <section className="space-y-4 rounded-2xl border border-white/10 p-4"><h3 className="text-xl font-medium">Technické podklady & lokální průzkum</h3><p className="text-sm text-white/70">Lokální náhled a výřez snímků, metadata a hledání klíčových slov. Nejde o OCR, CAD rekonstrukci ani sémantické AI vyhledávání. Žádné soubory se neodesílají.</p>
 <div className="grid gap-5 lg:grid-cols-2"><div className="space-y-3"><label className="block">Výkres, obrázek nebo video<input type="file" accept=".pdf,.dxf,.dwg,.step,.stp,.png,.jpeg,.jpg,.webp,.mp4,.webm,.mov" className="block max-w-full" onChange={select}/></label>
 {asset&&<div className="space-y-2"><p className="break-all text-sm text-white/60">{asset.name} · {(asset.size/1048576).toFixed(2)} MB {meta}</p>{asset.type.startsWith('video/')?<><video ref={video} className="w-full rounded-lg" controls playsInline src={asset.url} onLoadedMetadata={()=>{const v=video.current;setMeta(v.videoWidth+' × '+v.videoHeight+' px · '+v.duration.toFixed(2)+' s')}}/><button className="border border-white/20 rounded-lg p-3" onClick={snapshot}>Stáhnout aktuální snímek PNG</button></>:asset.type.startsWith('image/')?<img className="w-full rounded-lg" src={asset.url} alt="Lokální technický podklad" onLoad={e=>setMeta(e.currentTarget.naturalWidth+' × '+e.currentTarget.naturalHeight+' px')}/>:<a className="inline-block text-cyan underline" href={asset.url} target="_blank" rel="noopener noreferrer">Otevřít lokální soubor / výkres</a>}</div>}</div>
 <div className="space-y-3"><label className="block">Textový index (TXT, MD, CSV, JSON; max 8 × 1 MB)<input type="file" multiple accept=".txt,.md,.csv,.json" className="block max-w-full" onChange={index}/></label><p className="text-sm text-white/60">Načteno {records.length} souborů (pouze v paměti)</p><label className="block">Hledat<input className="w-full bg-ink border border-white/20 rounded-lg p-3" value={query} onChange={e=>setQuery(e.target.value)}/></label>{query&&<div className="space-y-2">{textSearch(records,query).map((r,i)=><div key={i} className="border border-white/10 rounded-lg p-3"><p className="break-all text-cyan">{r.name} · shody {r.matched}</p><p className="text-xs break-words text-white/60">{r.excerpt}</p></div>)}{!textSearch(records,query).length&&<p className="text-sm">Bez shody.</p>}</div>}</div></div>{error&&<p role="alert" className="text-red-300">{error}</p>}</section>;
}
