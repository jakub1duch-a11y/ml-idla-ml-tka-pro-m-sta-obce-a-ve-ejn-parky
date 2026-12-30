import React,{useEffect,useRef,useState} from 'react';
import {SIZES,drawFrame,download} from '@/lib/studioMediaLocal';
const btn='rounded-lg border border-white/20 px-4 py-3 text-sm disabled:opacity-40';
export default function LocalStudioMedia(){
 const canvas=useRef(null), image=useRef(null), current=useRef(null), recording=useRef(null);
 const [file,setFile]=useState(null), [size,setSize]=useState('2K'), [ready,setReady]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [progress,setProgress]=useState(0),[meta,setMeta]=useState('');
 useEffect(()=>()=>{if(current.current) URL.revokeObjectURL(current.current); if(recording.current){recording.current.cancelled=true; if(recording.current.recorder.state!=='inactive') recording.current.recorder.stop(); recording.current.stream.getTracks().forEach(t=>t.stop());}},[]);
 function load(e){
 const f=e.target.files?.[0]; if(!f)return;setReady(false);setError('');setFile(f);
 if(current.current) URL.revokeObjectURL(current.current);
 current.current=URL.createObjectURL(f);const url=current.current;
 const img=new Image(); img.onload=()=>{if(current.current!==url)return;image.current=img;setMeta(img.naturalWidth+' × '+img.naturalHeight+' px');setReady(true);};img.onerror=()=>setError('Obrázek nelze načíst. Použij PNG, JPEG nebo WebP.');img.src=url;
 }
 useEffect(()=>{if(ready&&!busy&&canvas.current)drawFrame(canvas.current,image.current,0);},[ready,size,busy]);
 function still(){canvas.current.toBlob(blob=>blob?download(blob,'mlzidla-'+size+'-navrh.png'):setError('Export se nepodařil.'),'image/png');}
 function video(){
 if(!canvas.current.captureStream||typeof MediaRecorder==='undefined'){setError('Tento prohlížeč neumí lokální záznam videa. Zkus Chrome nebo Edge.');return;}
 setError('');setBusy(true);setProgress(0);
 let stream,rec;
 try{stream=canvas.current.captureStream(24);const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:size==='4K'?12000000:6000000}:{});}
 catch(e){stream?.getTracks().forEach(t=>t.stop());setBusy(false);setError(e.message);return;}
 const data=[];const job={recorder:rec,stream,cancelled:false};recording.current=job;
 rec.ondataavailable=e=>{if(e.data.size)data.push(e.data);};
 rec.onerror=()=>{job.cancelled=true;setError('Záznam selhal. Zkus nižší rozlišení.');if(rec.state!=='inactive')rec.stop();};
 rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());recording.current=null;setBusy(false);if(!job.cancelled&&data.length)download(new Blob(data,{type:rec.mimeType}),'mlzidla-motion-navrh.'+(rec.mimeType.includes('mp4')?'mp4':'webm'));};
 rec.start();const start=performance.now();const tick=now=>{if(job.cancelled||rec.state==='inactive')return; const p=Math.min(1,(now-start)/5000);drawFrame(canvas.current,image.current,p*p*(3-2*p),0.035);setProgress(Math.round(p*100));if(p<1)requestAnimationFrame(tick);else rec.stop();};requestAnimationFrame(tick);
 }
 return <section className="space-y-4 rounded-2xl border border-white/10 p-4"><h3 className="text-xl font-medium">Lokální motion & export</h3><p className="text-sm text-white/70">Pohyb kamery z fotografie, bez AI a bez nahrávání na server. Výstupní rozlišení není nové fotografické rozlišení; menší zdroj se pouze zvětší.</p><label className="block text-sm">Zdrojový obrázek <input className="block max-w-full mt-2" type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={load}/></label>
 <div className="flex flex-wrap gap-2 items-center"><label>Velikost <select className="bg-ink rounded-lg p-2" value={size} disabled={busy} onChange={e=>setSize(e.target.value)}>{Object.entries(SIZES).map(([k,v])=><option key={k} value={k}>{k} · {v.join(' × ')}</option>)}</select></label><span className="text-sm text-white/60 break-all">{file?.name} {meta}</span></div>
 <canvas ref={canvas} width={SIZES[size][0]} height={SIZES[size][1]} className={'w-full rounded-xl bg-ink '+(!ready?'hidden':'')}/>
 <div className="flex flex-wrap gap-2"><button className={btn} disabled={!ready||busy} onClick={still}>Stáhnout PNG</button><button className={btn} disabled={!ready||busy} onClick={video}>{busy?'Export '+progress+' %':'Vytvořit 5s video'}</button>{busy&&<button className={btn} onClick={()=>{const j=recording.current;if(j){j.cancelled=true;j.recorder.stop();}}}>Zrušit</button>}</div>{error&&<p role="alert" className="text-red-300">{error}</p>}</section>;
}