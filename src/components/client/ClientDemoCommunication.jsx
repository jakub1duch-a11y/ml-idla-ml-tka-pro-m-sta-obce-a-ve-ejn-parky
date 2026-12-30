import React,{useState} from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import {demoMessages} from '@/components/client/demoData';

export default function ClientDemoCommunication({project}){
 const [messages,setMessages]=useState(()=>demoMessages(project));
 const [draft,setDraft]=useState('');
 const add=e=>{e.preventDefault();const text=draft.trim();if(!text)return;setMessages(list=>[...list,{id:'local-'+Date.now(),role:'client',time:'Právě teď · lokální náhled',text}]);setDraft('');};
 return <section id="komunikace" className="mlz-client-card" aria-labelledby="client-message-heading">
  <header className="mlz-client-cardhead"><div><p className="mlz-client-label">03 / Komunikace</p><h2 id="client-message-heading">Vše na jednom místě.</h2></div><MessageSquare size={25} aria-hidden="true"/></header>
  <div className="mlz-client-thread" role="log" aria-live="polite" aria-label="Modelová komunikace">{messages.map(msg=><article key={msg.id} className={'mlz-client-message '+(msg.role==='client'?'is-client':'')}><div><strong>{msg.role==='client'?'Vy · demo':'MLŽIDLA · demo'}</strong><time>{msg.time}</time></div><p>{msg.text}</p></article>)}</div>
  <form onSubmit={add} className="mlz-client-form"><label htmlFor="client-demo-message">Vyzkoušejte koncept odpovědi</label><textarea id="client-demo-message" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1000} rows={3} placeholder="Pište pouze fiktivní text…"/><div className="mlz-client-formfoot"><small>Jen místní ukázka, bez odeslání.</small><button type="submit" className="mlz-client-button" disabled={!draft.trim()}>Přidat do náhledu <ArrowUpRight size={17} aria-hidden="true"/></button></div></form>
 </section>;
}
