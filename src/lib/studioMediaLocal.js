export const SIZES = { '1K':[1024,576], '2K':[1920,1080], '4K':[3840,2160] };
export const modes = [
 ['image','Vizuál 1K–4K','Vytvoř architektonický vizuál z ověřeného MASTER. Zachovej přesný tvar, trysky, proporce a broušený nerez.'],
 ['video','Obrázek → AI video','Z referenčního snímku vytvoř plynulý kamerový pohyb; žádné deformace výrobku, žádné nové trysky.'],
 ['research','Deep Research','Proveď výzkum z primárních zdrojů, s odkazy a datem. Odděl důkaz, předpoklad a otevřené otázky.'],
 ['drawing','Analýza výkresu','Identifikuj revizi, čitelné rozměry, materiál a nejistoty. Neodhaduj chybějící údaje; výstup není výrobní schválení.'],
 ['inspect-video','Analýza videa','Přehled časových úseků, pohyb kamery, světlo, materiál, chyby a návrh oprav. Odliš pozorování od domněnek.'],
 ['engineering','Inženýrské posouzení','Navrhni možnosti, kritéria, rizika, ověřovací plán a rozhodnutí. Technická tvrzení dolož platnou revizí.']
];
export function buildBrief(mode,subject,source,resolution,notes) {
 const selected=modes.find(x=>x[0]===mode);
 return ['MLŽIDLA.cz | Interní pracovní zadání – návrh ke schválení', selected?.[1], selected?.[2], 'Produkt / téma: '+(subject.trim()||'DOPLNIT'), 'Ověřený MASTER / revize: '+(source.trim()||'CHYBÍ – STOP produktové generace'), 'Cílový formát: '+resolution+' (16:9)', 'Kontext: '+notes.trim(), 'Vizuální styl: letní slunce, skutečné stíny, architektonická čistota, broušený nerez (nikoli lesk). Logo pouze originál. Nezveřejňovat ani neodesílat bez kontroly.'].join('\n\n');
}
export function frameRect(w,h,iw,ih,progress=0,zoom=0.07) {
 if (![w,h,iw,ih].every(n=>Number.isFinite(n)&&n>0)) throw new Error('Neplatná velikost snímku.');
 const z=1+Math.max(0,Math.min(1,progress))*zoom;
 const scale=Math.min(w/iw,h/ih)*z;
 const dw=iw*scale, dh=ih*scale;
 return [(w-dw)/2,(h-dh)/2,dw,dh];
}
export function drawFrame(canvas,img,progress=0,zoom=0) {
 const ctx=canvas.getContext('2d'); if(!ctx) throw new Error('Canvas není dostupný.');
 ctx.fillStyle='#102B3A'; ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.drawImage(img,...frameRect(canvas.width,canvas.height,img.naturalWidth,img.naturalHeight,progress,zoom));
}
export function download(blob,name) {
 const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export function xmlEscape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);}
export function layerSvg(title,subtitle,accent,showTitle=true,showGraphic=true) {
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="background"><rect width="1920" height="1080" fill="#102B3A"/></g>'+ (showGraphic?'<g id="graphic"><circle cx="1480" cy="500" r="290" fill="none" stroke="'+accent+'" stroke-width="2"/><circle cx="1480" cy="500" r="205" fill="none" stroke="'+accent+'" stroke-opacity=".4" stroke-width="2"/></g>':'')+(showTitle?'<g id="typography" font-family="sans-serif"><text x="120" y="460" fill="white" font-size="74">'+xmlEscape(title)+'</text><text x="120" y="550" fill="'+accent+'" font-size="32">'+xmlEscape(subtitle)+'</text></g>':'')+'</svg>';
}