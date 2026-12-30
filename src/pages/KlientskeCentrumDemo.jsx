import React,{useEffect,useState} from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Layers3, MessageSquare } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import {PROJECTS,STEPS} from '@/components/client/demoData';
import ClientDemoOffer from '@/components/client/ClientDemoOffer';
import ClientDemoCommunication from '@/components/client/ClientDemoCommunication';
import ClientDemoAttachments from '@/components/client/ClientDemoAttachments';
import '@/styles/client-demo.css';

function Timeline({project}){
 return <section className="mlz-client-card mlz-client-progress" aria-labelledby="client-progress-heading"><header className="mlz-client-cardhead"><div><p className="mlz-client-label">01 / Průběh projektu</p><h2 id="client-progress-heading">Od poptávky k realizaci.</h2></div><span className="mlz-client-badge">{project.stage+1} / 5 · {STEPS[project.stage][0]}</span></header>
  <ol className="mlz-client-steps">{STEPS.map(([title,subtitle],i)=><li className={i<project.stage?'is-done':i===project.stage?'is-active':'is-next'} key={title} aria-current={i===project.stage?'step':undefined}><div className="mlz-client-stepnum">{i<project.stage?<CheckCircle2 size={20} aria-hidden="true"/>:String(i+1).padStart(2,'0')}</div><div><strong>{title}</strong><small>{subtitle}</small></div></li>)}</ol>
  <div className="mlz-client-nextstep"><strong>Další krok</strong><span>{project.need}</span><a href={project.stage===3?'#komunikace':'#podklady'}>{project.stage===3?'Komunikace':'Doplnit podklady'} <ArrowRight size={17} aria-hidden="true"/></a></div>
 </section>;
}
export default function KlientskeCentrumDemo(){
 const [active,setActive]=useState(PROJECTS[0].id);const project=PROJECTS.find(row=>row.id===active)||PROJECTS[0];
 useEffect(()=>{const original=document.title;document.title='Klientské centrum · neveřejné demo | MLŽIDLA.cz';let meta=document.querySelector('meta[name="robots"]');const previous=meta?.getAttribute('content');const created=!meta;if(!meta){meta=document.createElement('meta');meta.name='robots';document.head.append(meta);}meta.content='noindex, nofollow';return()=>{document.title=original;if(created)meta.remove();else if(previous!==null)meta.content=previous;else meta.removeAttribute('content');};},[]);
 return <main className="mlz-client-demo" data-no-scroll-motion>
  <header className="mlz-client-top"><Link to="/" className="mlz-client-brand"><Logo size="md" tone="dark"/></Link><div><span className="mlz-client-demo-badge">NEVEŘEJNÝ NÁVRH · DEMO</span><Link to="/" className="mlz-client-back"><ArrowLeft size={16} aria-hidden="true"/> Zpět na web</Link></div></header>
  <div className="mlz-client-hero"><div className="mlz-client-hero-inner"><p className="mlz-client-kicker">MLŽIDLA® / VAŠE PROJEKTY</p><h1>Klientské<br/>centrum.</h1><p>Poptávka, nabídka, komunikace a stav realizace. V jednom přehledném prostoru.</p><div className="mlz-client-hero-note"><span>DEMO · pouze fiktivní data</span><small>Návrh rozhraní před zavedením ověřeného přihlášení. Bez účtu, kontaktování, odeslání nebo uložení skutečných údajů.</small></div></div></div>
  <div className="mlz-client-shell">
   <nav className="mlz-client-nav" aria-label="Části klientského centra"><a href="#prehled">Přehled</a><a href="#nabidka">Nabídka</a><a href="#komunikace">Komunikace</a><a href="#podklady">Podklady</a></nav>
   <div className="mlz-client-layout" id="prehled">
    <aside className="mlz-client-side"><p className="mlz-client-label">VAŠE PROJEKTY · 02</p><h2>Moje projekty.</h2><div className="mlz-client-projects" role="group" aria-label="Vybrat modelový projekt">{PROJECTS.map(p=><button type="button" key={p.id} aria-pressed={p.id===active} onClick={()=>setActive(p.id)}><span className="mlz-client-project-status">{STEPS[p.stage][0]} · DEMO</span><strong>{p.title}</strong><small>{p.id} / {p.place}</small><ArrowRight aria-hidden="true" size={18}/></button>)}</div><div className="mlz-client-side-note"><Layers3 size={22} aria-hidden="true"/><p>V reálném centru budou po ověření identity viditelné výhradně projekty náležející konkrétnímu klientovi. Tato ukázka tento bezpečnostní režim nezavádí.</p></div></aside>
    <div className="mlz-client-main" key={project.id}>
     <section className="mlz-client-projecthead" aria-labelledby="client-project-title"><div><p className="mlz-client-label">PROJEKT / {project.id} · UKÁZKA</p><h2 id="client-project-title">{project.title}</h2><p>{project.summary}</p></div><div className="mlz-client-projectmeta"><ClipboardList size={23} aria-hidden="true"/><span>{project.type}</span><small>Vzorové podání {project.created}</small></div></section>
     <Timeline project={project}/>
     <ClientDemoOffer project={project}/>
     <div className="mlz-client-lower"><ClientDemoCommunication project={project}/><ClientDemoAttachments/></div>
    </div>
   </div>
  </div>
  <footer className="mlz-client-footer"><Logo size="sm" tone="dark"/><span>Návrh klientského centra · žádné skutečné přihlášení, obchodní dokumenty ani výměna dat.</span><MessageSquare size={20} aria-hidden="true"/></footer>
 </main>;
}
