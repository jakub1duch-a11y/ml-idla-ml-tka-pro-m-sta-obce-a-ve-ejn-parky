// Offline, ASCII-safe PDF generator (PDF 1.4); no dependencies or API calls.
// Czech PDF text uses transliteration because no embedded licensed font is needed.
const plain=str=>String(str).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,'-').replace(/([\\()])/g,'\\$1');
const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kc';
export function makeDemoPdf(project){
 const t=(x,y,n,value)=>'BT /F1 '+n+' Tf 1 0 0 1 '+x+' '+y+' Tm ('+plain(value)+') Tj ET\n';
 let stream='0.06 0.19 0.29 rg 0 670 595 172 re f\n1 1 1 rg\n'+t(42,798,14,'MLZIDLA.CZ | HolmTec')+t(42,751,30,'UKAZKOVA NABIDKA')+t(42,708,13,project.offer+' | POUZE DEMO')+'0.06 0.19 0.29 rg\n'+t(42,632,19,project.title)+t(42,606,11,'Projekt: '+project.id+' / '+project.place)+t(42,581,10,'VYSLovne fiktivni ceny. Nejde o zavaznou nabidku.');
 let y=530;project.items.forEach(([label,value])=>{stream+='0.89 0.94 0.95 rg 40 '+(y-12)+' 515 30 re f\n0.06 0.19 0.29 rg\n'+t(49,y,12,label)+t(453,y,12,money(value));y-=42;});
 stream+='0.06 0.19 0.29 rg 40 '+(y-28)+' 515 50 re f\n1 1 1 rg\n'+t(50,y-10,15,'Celkem bez DPH: '+money(project.amount))+'0.06 0.19 0.29 rg\n'+t(42,110,11,'Ukazka designove struktury. Ceny a termin jsou fiktivni.')+t(42,85,11,'Tento dokument nelze pouzit jako objednavku ani cenovy doklad.');
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'];
 let pdf='%PDF-1.4\n',offsets=[0];objects.forEach((obj,i)=>{offsets.push(pdf.length);pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';});
 const xref=pdf.length;pdf+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return new Blob([pdf],{type:'application/pdf'});
}
export function downloadDemoPdf(project){const url=URL.createObjectURL(makeDemoPdf(project));const a=document.createElement('a');a.href=url;a.download=project.id+'-NABIDKA-DEMO.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
