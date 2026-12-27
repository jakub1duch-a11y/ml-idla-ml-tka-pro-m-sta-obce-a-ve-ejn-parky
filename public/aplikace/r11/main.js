'use strict';
const paths={
 mail:'M3 4H21V20H3ZM3 5L12 12 21 5',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8Q12 12 12 14M12 17v.1',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.1',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5L20 20M4 20l1.5-1.5m13-13L20 4',
 cloud:'M6 17a4 4 0 1 1 0-8 6 6 0 0 1 11.6 1A3.5 3.5 0 1 1 18 17ZM7 21h10',
 wind:'M2 8h9a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M4 16h10a3 3 0 1 1-3 3',
 timer:'M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 14V9M9 2h6m2.5 6L20 5',
 shuffle:'M3 6h2q3 0 6 6t6 6h4m-3-3 3 3-3 3M3 18h2q2 0 4-3m4-6q2-3 4-3h4m-3-3 3 3-3 3',
 pointer:'M12 2L19 21 12 17 5 21Z',mute:'M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m0-5-5 5',
 volume:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 pause:'M7 5h3v14H7zM14 5h3v14h-3z',play:'M6 4l13 8-13 8Z',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M5 5l14 14M5 19 19 5'
}
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(['pointer','pause','play'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
const dirs=['S','SV','V','JV','J','JZ','Z','SZ'],ranges=['on','off','speed','rh','temp','threshold'],advice=['Ponechte volný průchod mimo mlhu a zkontrolujte polohu laviček.','Zohledněte koruny stromů, kořeny a trasy chodců.','Prověřte povrch a směr proudění u vstupu a šaten.','Vyberte trasu mimo stoly, vstupní dveře a zázemí obsluhy.','Mlžítko není herní prvek. Vyberte místo mimo herní plochy.']
for(let j=0;j<8;j++){
 let b=document.createElement('button');b.textContent=dirs[j];b.style.left=(50+39*sin(j*PI/4))+'%';b.style.top=(50-39*cos(j*PI/4))+'%';b.setAttribute('aria-label',bearings[j]);b.onclick=()=>chooseDir(j);$('compass').append(b)
}
// Ruční zásah do větru nebo počasí ukončí ukázku České léto.
function manual(){if(state.auto){state.auto=false;state.sky=0;gate=true;elapsed=0}}
function setAuto(on){
 state.auto=on;state.sky=0;gate=true;sunFor=9;autoT=0;elapsed=0
 if(on){state.weather=-1;running=true}
 needsDraw=true;update();resetMist()
}
function chooseDir(i){manual();state.bearing=i;update();if(!running)resetMist()}
function compass(e){let b=$('compass').getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;if(Math.hypot(x,y)>12)chooseDir((Math.round(Math.atan2(x,-y)*4/PI)+8)%8)}
$('compass').onpointerdown=e=>{$('compass').setPointerCapture(e.pointerId);compass(e)}
$('compass').onpointermove=e=>{if($('compass').hasPointerCapture(e.pointerId))compass(e)}
for(let i=0;i<24;i++)for(let id of ['from','to'])$(id).add(new Option(pad(i)+':00',i))
const duration=m=>Math.floor(m/60)+' h '+pad(m%60)+' min'
function estimate(){
 const s=state,total=((s.to-s.from+24)%24||24)*60,len=s.on+s.off
 let minutes=Math.floor(total/len)*s.on+Math.min(total%len,s.on)
 let liters=rate=>(rate*s.count*minutes/60).toLocaleString('cs-CZ',{maximumFractionDigits:1})
 return {total,minutes,liters:liters(32)+'–'+liters(88.5)+' l'}
}
function fillRange(el){el.style.setProperty('--pct',100*(el.value-el.min)/((Number(el.max)||100)-el.min)+'%')}
function pressed(sel,fn){document.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',String(fn(b))))}
function update(){
 const s=state
 for(let id of ranges){$(id).value=s[id==='speed'?'wind':id];fillRange($(id))}
 for(let id of ['from','to'])$(id).value=s[id]
 for(let id of ['sensor','counter'])$(id).checked=s[id]
 $('speedOut').textContent=fmt(s.wind)+' m/s'
 $('toward').textContent=bearings[s.bearing]
 $('readDir').textContent=s.wind?bearings[s.bearing]:'Bezvětří'
 for(let k of ['hand','bearing'])$(k).style.transform='rotate('+s.bearing*45+'deg)'
 $('bearing').style.opacity=s.wind?1:.25
 pressed('#compass button',b=>b.textContent===dirs[s.bearing])
 pressed('[data-w]',b=>+b.dataset.w===s.weather)
 pressed('[data-n]',b=>+b.dataset.n===s.count)
 pressed('[data-view]',b=>+b.dataset.view===s.view)
 pressed('[data-auto]',()=>s.auto)
 $('autoMain').lastChild.textContent=s.auto?'Ukončit ukázku České léto':'Auto · České léto'
 $('gateSide').hidden=$('autoNote').hidden=!s.auto
 $('orbit').hidden=s.view!==2
 canvas.style.cursor=s.view===2?'grab':'auto'
 $('weatherInfo').textContent=s.temp+' °C   ·   '+s.rh+' % vlhkosti'+(s.counter?'   ·   protiproud':'')
 $('tempOut').textContent=s.temp+' °C';$('rhOut').textContent=s.rh+' %'
 $('product').textContent=s.count+'× STÉBLO 42  ·  '+s.count*5+' trysek'
 canvas.setAttribute('aria-label',$('product').textContent+', '+(s.wind?'vítr '+bearings[s.bearing].toLowerCase()+' '+fmt(s.wind)+' m/s':'bezvětří')+', '+['pohled v prostoru','půdorys','3D model'][s.view])
 $('thresholdBox').hidden=!s.sensor
 $('thresholdOut').textContent=s.threshold+' °C'
 $('sensorInfo').innerHTML='V ukázce je '+s.temp+' °C. '+(allowed()?'Podmínka je splněna.':'Ventil čeká na oteplení.')+' <button class="link" id="toggleTemp">Vyzkoušet '+(allowed()?s.threshold-2:s.threshold+2)+' °C</button>'
 $('toggleTemp').onclick=()=>{s.temp=allowed()?s.threshold-2:s.threshold+2;s.weather=-1;elapsed=0;update();resetMist()}
 $('onOut').textContent=s.on+' min';$('offOut').textContent=s.off+' min'
 $('onText').textContent='Mlžení '+s.on+' min';$('offText').textContent='Pauza '+s.off+' min'
 $('seek').max=period()-1;$('seek').style.setProperty('--pct',s.on/(s.on+s.off)*100+'%')
 $('rate').textContent=s.rate===1?'Reálný čas':s.rate+'× rychleji'
 $('advice').textContent=advice[$('place').selectedIndex]
 $('nozzles').textContent=(s.count===1?'Samostatný prvek':'Řada podél cesty')+' · '+s.count*5+' trysek M2'
 const est=estimate()
 $('hours').textContent=est.total/60+' h denně'+(s.to<=s.from?' · přes půlnoc':'')+' · '+duration(est.minutes)+' mlžení bez přerušení čidlem'
 $('est').innerHTML='<p>Orientační spotřeba za den</p><b>'+(allowed()?est.liters:'0 l při '+s.temp+' °C')+'</b><p>'+s.count+'× STÉBLO 42 · 32–88,5 l/h na kus dle tlaku. '+(s.sensor?'Při stejné teplotě po celý provoz.':'Při všech naplánovaných cyklech.')+'</p>'
 $('play').innerHTML=icon(running?'pause':'play');$('play').setAttribute('aria-label',running?'Pozastavit animaci':'Spustit animaci')
 phase()
}
for(let id of ranges)$(id).oninput=()=>{
 if(['speed','temp','rh'].includes(id))manual()
 state[id==='speed'?'wind':id]=+$(id).value
 if(['temp','rh'].includes(id)){state.weather=-1;needsDraw=true}
 if(['on','off','threshold'].includes(id))elapsed=0
 update();if(!running)resetMist()
}
for(let id of ['sensor','counter','from','to','place'])$(id).onchange=()=>{
 if(id!=='place')state[id]=['sensor','counter'].includes(id)?$(id).checked:+$(id).value
 elapsed=0;update();resetMist()
}
function weather(i){manual();state.weather=i;[state.temp,state.rh]=[[32,40],[31,78],[26,61]][i];if(i===2&&!state.wind)state.wind=2.5;needsDraw=true;update();if(!running)resetMist()}
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>weather(+b.dataset.w))
$('shuffle').onclick=()=>{state.wind=Math.round(rand()*65)/10;state.bearing=Math.floor(rand()*8);weather(Math.floor(rand()*3))}
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{state.count=+b.dataset.n;elapsed=0;update();resetMist()})
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{state.view=+b.dataset.view;update();resetMist()})
document.querySelectorAll('[data-auto]').forEach(b=>b.onclick=()=>setAuto(!state.auto))
$('rate').onclick=()=>{state.rate=({1:10,10:30,30:60,60:1})[state.rate];update()}
$('play').onclick=()=>{running=!running;update()}
$('seek').oninput=e=>{elapsed=+e.target.value;resetMist()}
function expand(){let big=$('stage').classList.toggle('big');$('expand').innerHTML=icon(big?'close':'expand');$('expand').setAttribute('aria-label',big?'Zmenšit scénu':'Zvětšit scénu');$('expand').title=$('expand').getAttribute('aria-label');resize()}
$('expand').onclick=expand
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('stage').classList.contains('big'))expand()})
$('soundToggle').addEventListener('click',()=>setTimeout(syncSound,160))
function syncSound(){$('soundToggle').querySelector('i').innerHTML=icon(scoreOn?'volume':'mute');$('soundToggle').setAttribute('aria-label',scoreOn?'Vypnout hudbu':'Zapnout hudbu');fillRange($('soundVolume'))}
$('soundVolume').addEventListener('input',syncSound)
function dialog(title,html){$('modalName').textContent=title;$('body').innerHTML=html;$('modal').showModal()}
$('body').addEventListener('click',e=>{if(e.target.id==='understood')$('modal').close()})
$('close').onclick=()=>$('modal').close()
$('help').onclick=()=>dialog('Jak na to','<h3>Kam poletí mlha?</h3><p>Posuňte rychlost větru. Na kompasu zvolte směr, kam vítr fouká. V půdorysu je sever nahoře. Pro otáčení 3D modelu táhněte do stran.</p><h3>Jak změním počasí?</h3><p>Vyberte slunce, dusno nebo nárazy. Klepnutím na údaj o teplotě otevřete vlastní nastavení vlhkosti a protiproudu. Hudbu zapnete ikonou reproduktoru.</p><h3>Co dělá Auto České léto?</h3><p>Přehraje horký slunečný den s větrem kolem 2 m/s, poryv, mraky a déšť. Ukázka čidla při mracích a dešti mlžení vypne a po návratu slunce znovu povolí interval. Ručním zásahem do větru nebo počasí ukázku ukončíte.</p><h3>Jak vyzkouším interval?</h3><p>V části Chytré mlžení nastavte délku mlžení a pauzy. Čas pod scénou běží zrychleně. Posuvníkem přeskočíte do pauzy. Klepnutím na rychlost přepnete i na reálný čas. Zrychlují se jen hodiny cyklu.</p><h3>Jak získám nabídku?</h3><p>V Sestavě vyberte počet prvků a řízení. Tlačítkem Poptat nabídku otevřete souhrn. Kontakt doplníte až na webu.</p><button class="primary fill" id="understood">Rozumím</button>')
$('explain').onclick=()=>dialog('Co ukazuje animace','<p>Jde o modelovou vizualizaci STÉBLA 42 v ilustračním parku. Sledujte změnu směru oblaku a rozdíl mezi mlžením a pauzou. Rozestupy v aleji jsou pouze názorné, nejde o montážní rozměr.</p><p>Auto České léto přehrává ukázkové počasí a doporučenou konfiguraci s čidlem. Nejde o data ze skutečných čidel ani o ovládání vašeho zařízení.</p><p>Při zkoušce větru mlží trysky nepřetržitě. V konfigurátoru rozhoduje cyklus a případně teplotní limit. Časová osa přehrává jeden cyklus během zvolené provozní doby.</p><p>Skutečný dosah mlhy, ochlazení ani zvlhčení dlažby z ukázky určit nelze. Denní odhad vychází z průtoku při tlaku 2 až 8 bar, včetně posledního neúplného cyklu. Začíná se mlžením.</p><img src="/aplikace/mlha-jicin.webp" style="width:100%;border-radius:12px" alt="Mlžítko v provozu na náměstí v Jičíně"><small>Jičín · skutečný záběr z provozu</small>')
$('reset').onclick=()=>{dialog('Obnovit nastavení?','<p>Obnovíte počasí, cyklus i sestavu s jedním mlžítkem.</p><button id="confirmReset" class="primary fill">Obnovit výchozí hodnoty</button>');$('confirmReset').onclick=()=>{
 $('modal').close();state={...initial,tab:state.tab};gate=true;autoT=0
 $('place').selectedIndex=$('water').selectedIndex=$('location').selectedIndex=0;$('level').selectedIndex=2
 for(let k of ['motion','flow','filter'])$(k).checked=false
 elapsed=0;update();resetMist()
}}
function quote(){
 let s=state
 let extras=['motion','filter','flow'].filter(k=>$(k).checked).map(k=>$(k).parentNode.textContent)
 let data={produkt:'Chytré řízení',sestava:'1',pocet:String(s.count),rozmisteni:s.count===1?'Samostatný prvek':'Řada podél trasy',prostor:$('place').value,supla:$('level').value,voda:$('water').value,trysky_na_kus:'5',trysky_celkem:String(5*s.count)}
 let message=['Prosím o cenovou nabídku na chytré intervalové mlžení.',s.count+'× STÉBLO 42, celkem '+5*s.count+' trysek M2.','Mlžení '+s.on+' min, pauza '+s.off+' min. Denně '+pad(s.from)+':00–'+pad(s.to)+':00'+(s.to<=s.from?' (přes půlnoc)':'')+'.',s.sensor?'Spouštění od '+s.threshold+' °C.':'Bez teplotní podmínky.','Umístění technologie – '+$('location').value+'.',extras.length?'Požadavky k posouzení – '+extras.join(', ')+'.':''].filter(Boolean).join('\n')
 let full=message+'\n'+[data.prostor,data.rozmisteni,'SMART SUPLA · '+data.supla,data.voda].join('\n')
 dialog('Žádost o cenovou nabídku','<p>Zkontrolujte sestavu a intervaly. Simulované počasí ani rychlost přehrávání do poptávky nepřenášíme.</p><pre id="summary"></pre><p>Na MLŽIDLA.cz doplníte kontakt, místo a případné přílohy. Žádost odešlete až po kontrole formuláře.</p><a id="send" class="primary fill" target="_blank" rel="noopener noreferrer">Pokračovat na poptávkový formulář</a><button class="link fill" id="copy">Kopírovat zadání</button><button class="fill" id="edit">Upravit sestavu</button>')
 $('summary').textContent=full
 $('send').href='https://mlzidla.cz/poptavka?'+new URLSearchParams({...data,zprava:message})
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(full);$('copy').textContent='Zkopírováno'}catch{let r=document.createRange();r.selectNodeContents($('summary'));let sel=getSelection();sel.removeAllRanges();sel.addRange(r);$('copy').textContent='Text je vybraný. Použijte Kopírovat.'}}
 $('edit').onclick=()=>{$('modal').close();location.hash='sestava'}
}
document.querySelectorAll('[data-quote]').forEach(b=>b.onclick=quote)
function route(){
 let tab=location.hash.slice(1);if(!['vitr','cyklus','sestava'].includes(tab))tab='vitr'
 if($('stage').classList.contains('big'))expand()
 state.tab=tab
 $('wind').hidden=smart();$('smart').hidden=$('timeline').hidden=!smart()
 $('cycle').hidden=tab!=='cyklus';$('assembly').hidden=tab!=='sestava'
 for(let a of document.querySelectorAll('nav a,.tabs a')){
 let selected=a.hash==='#'+(a.closest('nav')&&smart()?'cyklus':tab)
 if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 $('heading').textContent=smart()?'Chytré mlžení':'Mlha ve větru'
 $('subtitle').textContent=tab==='cyklus'?'Nastavte, kdy voda poteče a jak dlouho budou trvat přestávky.':tab==='sestava'?'Vyberte počet mlžítek a požadavky na řízení SMART SUPLA.':'Změňte rychlost a směr větru. Sledujte, kam se mlha přesune.'
 document.title=$('heading').textContent+' | MLŽIDLA.cz'
 elapsed=0;resize();update();resetMist()
 window.scrollTo(0,0)
}
const presets={
 'mlha-ve-vetru':{view:1,bearing:2,wind:2},
 'intervaly-mlzeni':{on:5,off:2,from:9,to:17,sensor:false},
 'alej-nebo-jeden-prvek':{count:3,view:0},
 'dlazba-a-vlhkost':{weather:1,temp:31,rh:75},
 'teplota-a-cyklus':{sensor:true,threshold:25,temp:22,weather:-1},
 'hotel-a-terasa':{place:3,count:1},
 'ceske-leto':{auto:true,weather:-1,count:3}
}
const slug=new URLSearchParams(location.search).get('ukazka')
if(Object.hasOwn(presets,slug)){
 Object.assign(state,presets[slug])
 if(state.place!==undefined)$('place').selectedIndex=state.place
 if(slug!=='ceske-leto')document.querySelector('footer a[href^="/blog/"]').href='/blog/'+slug
}
window.onhashchange=route;route();requestAnimationFrame(frame)
