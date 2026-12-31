import React,{useEffect,useRef,useState} from 'react';
import {MapPin,ImagePlus,Landmark} from 'lucide-react';
import InquiryAttachments from './InquiryAttachments';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
export const SPACE_TYPES=[
 ['garden','Zahrada / terasa'],['park','Park / veřejná zeleň'],['square','Náměstí / městský prostor'],['playground','Hřiště / sportoviště'],['school','Škola / školka'],['restaurant','Restaurace / hotel'],['zoo','Zoo / volnočasový areál'],['industrial','Firemní / průmyslový prostor'],['other','Jiný prostor'],['unsure','Ještě nevím']
];
export function spaceDescription({type='',address='',point=null}={}){
 const label=SPACE_TYPES.find(([key])=>key===type)?.[1];
 return [label?'Typ prostoru: '+label:'',address?'Místo instalace: '+address.trim().slice(0,200):'',point?'Mapový bod (GPS): '+point.lat.toFixed(5)+', '+point.lng.toFixed(5):''].filter(Boolean).join('\n');
}
export function PointPicker({point,onPoint,immersive=false}){
 const host=useRef(null),map=useRef(null),marker=useRef(null),[err,setErr]=useState(false);
 const onChange=useRef(onPoint);onChange.current=onPoint;
 useEffect(()=>{
  let stopped=false;
  try{
   if(stopped||!host.current)return;
   const start=point?[point.lat,point.lng]:[49.82,15.46];
   const m=L.map(host.current,{scrollWheelZoom:false,keyboard:true,attributionControl:true}).setView(start,point?15:7);
   map.current=m;
   const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',referrerPolicy:'strict-origin-when-cross-origin'}).addTo(m);
   tiles.on('tileerror',()=>setErr(true));
   const pin=(latlng)=>{if(marker.current)marker.current.setLatLng(latlng);else marker.current=L.circleMarker(latlng,{radius:9,color:'#fff',weight:3,fillColor:'#0E4D57',fillOpacity:1}).addTo(m)};
   if(point)pin(start);
   const choose=(latlng)=>{pin(latlng);onChange.current({lat:latlng.lat,lng:latlng.lng})};
   m.on('click',e=>choose(e.latlng));
   m.on('keypress',e=>{if(immersive&&e.originalEvent?.key==='Enter')choose(m.getCenter())});
   m.invalidateSize();
  }catch{setErr(true)}
  return()=>{stopped=true;if(map.current){map.current.remove();map.current=null;marker.current=null}};
 },[]);
 return <div><p className="mb-2 text-xs text-[#49636A]">Klikněte na místo v mapě. Přibližte podle potřeby; nepovolujeme automatické zjišťování polohy.</p><div ref={host} role="region" aria-label="Mapa pro výběr umístění projektu" className={immersive?'space-map-canvas':'h-60 w-full overflow-hidden rounded-xl border border-[#CBDDDE] bg-[#EAF4F3]'}/>{immersive&&<button type="button" className="space-center-pin" onClick={()=>{const m=map.current;if(m&&!err)m.fire('click',{latlng:m.getCenter()})}} disabled={err}>Označit střed mapy</button>}{err&&<p role="status" className="mt-2 text-sm">Mapa není dostupná. Místo zadejte textem nebo přiložte snímek.</p>}<a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noreferrer" className="mt-2 block text-xs text-[#0E4D57] underline">Nahlásit chybu mapy</a></div>
}
export default function ProjectSpaceFields({value,onChange,attachments,disabled=false}){
 const [showMap,setShowMap]=useState(false);
 const update=(key,v)=>onChange({...value,[key]:v});
 const info=spaceDescription(value);
 return <fieldset className="mt-6 min-w-0 rounded-2xl border border-[#CEE2E2] bg-[#F8FBFA] p-4 sm:p-5" disabled={disabled}>
 <legend className="px-2 text-base font-bold text-[#102B3A]">Kde chcete mlžit?</legend>
 <p className="mb-4 text-sm text-[#49636A]">Stačí jeden způsob nebo je zkombinujte. Podrobnosti doladíme společně.</p>
 <label className="block text-sm font-semibold text-[#102B3A]"><Landmark size={17} className="mr-2 inline text-[#0E4D57]"/> Typ prostoru
 <select value={value.type} onChange={(e)=>update('type',e.target.value)} className="mt-2 w-full min-h-11 rounded-lg border border-[#CBDDDE] bg-white px-3 text-sm text-[#102B3A]">
 <option value="">Vyberte typ prostoru</option>{SPACE_TYPES.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
 <div className="mt-4"><label className="block text-sm font-semibold text-[#102B3A]"><MapPin size={17} className="mr-2 inline text-[#0E4D57]"/> Místo / město / adresa
 <input aria-label="Místo instalace" value={value.address} onChange={e=>update('address',e.target.value)} maxLength={200} placeholder="Např. park v Trutnově" className="mt-2 w-full min-h-11 rounded-lg border border-[#CBDDDE] bg-white px-3 text-sm"/></label>
 <button type="button" onClick={()=>setShowMap(v=>!v)} className="mt-2 min-h-11 text-sm font-semibold underline underline-offset-4 text-[#0E4D57]">{showMap?'Skrýt mapu':'Vybrat místo na mapě'}</button>
 {!showMap&&<p className="text-xs text-[#49636A]">Otevřením se načte externí mapa OpenStreetMap.</p>}
 {showMap&&<PointPicker point={value.point} onPoint={p=>update('point',p)}/>}
 {value.point&&<div className="mt-2 flex flex-wrap items-center justify-between gap-2"><label className="text-xs text-[#49636A]">Zvolený mapový bod<input readOnly aria-label="Zvolený mapový bod GPS" value={value.point.lat.toFixed(5)+', '+value.point.lng.toFixed(5)} className="mt-1 block w-full min-h-11 rounded border px-2 bg-white"/></label><button type="button" onClick={()=>update('point',null)} className="text-xs font-semibold underline">Zrušit bod</button></div>}</div>
 <div className="mt-5 text-sm font-semibold text-[#102B3A]"><ImagePlus size={17} className="mr-2 inline text-[#0E4D57]"/> Fotografie nebo dokumentace prostoru</div>
 <div id="prilohy" className="scroll-mt-24"><InquiryAttachments attachments={attachments} disabled={disabled}/></div>
 </fieldset>;
}
