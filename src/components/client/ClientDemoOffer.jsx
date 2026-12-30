import React from 'react';
import { Download, FileText } from 'lucide-react';
import {czk} from '@/components/client/demoData';
import {downloadDemoPdf} from '@/components/client/demoPdf';

export default function ClientDemoOffer({project}){
 return <section id="nabidka" className="mlz-client-card mlz-client-offer" aria-labelledby="client-offer-heading">
  <header className="mlz-client-cardhead"><div><p className="mlz-client-label">02 / Nabídka</p><h2 id="client-offer-heading">Přehled nabídky</h2></div><span className="mlz-client-badge">UKÁZKA · R01/R02</span></header>
  <div className="mlz-client-offerpaper"><div className="mlz-client-paperhead"><FileText size={23} aria-hidden="true"/><div><strong>{project.offer}</strong><small>Modelová schválená nabídka • PDF</small></div></div>
  <ul className="mlz-client-offeritems">{project.items.map(([label,price])=><li key={label}><span>{label}</span><strong>{czk(price)}</strong></li>)}</ul>
  <div className="mlz-client-offertotal"><span>Celkem bez DPH · fiktivní cena</span><strong>{czk(project.amount)}</strong></div>
  </div>
  <p className="mlz-client-muted">Položky a částky jsou demonstrační, nikoli nabídka MLŽIDLA.cz pro skutečného zákazníka.</p>
  <button type="button" className="mlz-client-button" onClick={()=>downloadDemoPdf(project)}>Stáhnout ukázku PDF <Download size={19} aria-hidden="true"/></button>
 </section>;
}
