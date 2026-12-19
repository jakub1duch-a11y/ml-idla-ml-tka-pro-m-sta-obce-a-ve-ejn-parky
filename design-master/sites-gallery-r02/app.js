'use strict';
const $=id=>document.getElementById(id);
const all=s=>[...document.querySelectorAll(s)];
const paths={
 pause:'M8 5v14M16 5v14',
 down:'M6 9l6 6 6-6',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',x:'M5 5l14 14M19 5L5 19',menu:'M3 8h18M3 16h18',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 photos:'M5 4h15a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 16l5-5 5 5 3-3 5 5M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 tick:'M5 12l5 5L19 7',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',check:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 12l3 3 5-6',
 list:'M4 3h16v18H4zM8 8h8M8 12h8M8 16h5',play:'M8 5v14l11-7z'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
all('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
const featured=[20,4,0,1,5,2], order=[...new Set([...featured,...models.keys()])];
let id=20,m=models[id],view=0,scene=1,variant=0,qty=1,control=0,filter='Vše',galleryModel=20,photo=0;
const modes=['Ruční','Časovač','SMART SUPLA','Poradit s výběrem'];
const notes=['Mlžení spouští a zastavuje obsluha.','Časovač střídá mlžení a pauzy podle nastaveného intervalu.','Poptat řízení podle času a podmínek v místě. Výbavu a potřebná čidla upřesníme v nabídce.','Způsob ovládání navrhneme podle provozu a dostupných přípojek.'];
const heroIndexes=[5,9,15,20,23,27,30,39,43,46,49,53,55,58,63,66,72,74,77,82,85,88,91,94,97,100,103];
const fmt=v=>v.toLocaleString('cs-CZ',{maximumFractionDigits:1});
const nozzle=n=>n===null?'Podle projektu':n+(n===1?' tryska':n<5?' trysky':' trysek')+' M2';
const unit=()=>id===25?'Počet stébel':m.cat==='Brány a sestavy'?'Počet sestav':'Počet kusů';
const current=()=>m.variants[variant];
const name=()=>m.variants.length>1?current()[0]:m.name;
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const pref=window.matchMedia('(prefers-reduced-motion: reduce)');
function animate(el){if(!pref.matches&&!document.body.classList.contains('still'))el.animate([{opacity:.55},{opacity:1}],{duration:330})}
function hideMenu(){$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
$('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',String($('nav').classList.toggle('open')))};
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))hideMenu()});
function modal(key){hideMenu();all('dialog[open]').forEach(d=>d.close());$(key).showModal();$(key).scrollTop=0}
all('.close').forEach(el=>el.onclick=()=>el.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
function card(i,cover=false){
 const b=document.createElement('button'),x=models[i];
 b.className='card';b.setAttribute('aria-pressed',String(i===id));
 const file=cover?heroIndexes[i]:'t'+x.photos[0][0];
 b.innerHTML='<img loading="lazy" src="'+file+'.webp" alt=""><span>'+x.name+'</span>'+(i===id?'<i>'+icon('tick')+'</i>':'');
 b.onclick=()=>{if($('catalog').open)$('catalog').close();if(id!==i){history.pushState({i},'','?model='+i+'#uvod');select(i)}window.scrollTo({top:0,behavior:pref.matches||document.body.classList.contains('still')?'instant':'smooth'})};
 return b
}
function opts(el,items,sel,cb){
 el.replaceChildren(...items.map((s,i)=>{const b=document.createElement('button');b.innerHTML=s;b.setAttribute('aria-pressed',String(i===sel));b.onclick=()=>{[...el.children].forEach((a,j)=>a.setAttribute('aria-pressed',String(i===j)));cb(i)};return b}))
}
const categories=['Vše',...new Set(models.map(x=>x.cat))];
function grid(){let q=normalize($('search').value.trim());let ids=order.filter(i=>{let x=models[i];return (filter==='Vše'||x.cat===filter)&&normalize([x.name,...x.variants.map(v=>v[0])].join(' ')).includes(q)});
 $('grid').replaceChildren(...ids.map(i=>card(i)));if(!ids.length)$('grid').textContent='Žádný model neodpovídá výběru. Zkuste jiný název nebo kategorii.'}
$('search').oninput=grid;
all('[data-all]').forEach(b=>b.onclick=()=>{filter='Vše';$('search').value='';opts($('filters'),categories,0,i=>{filter=categories[i];grid()});grid();modal('catalog')});
function setScene(i){
 scene=i;
 const g=m.photos[i],src=g[0]+'.webp',alt=m.name+' – '+g[1]+', '+g[2];
 $('caption').textContent=g[1];
 if(window.galleryMotion)window.galleryMotion.scene(src,alt);
 else{$('scene').src=src;$('scene').alt=alt;$('ambience').style.backgroundImage='url('+src+')'}
}
function select(i){
 id=i;m=models[i];variant=0;qty=1;control=0;view=0;
 const title=m.name;
 document.title=title+' | MLŽIDLA.cz';
 $('sort').textContent=[20,21,22,6].includes(i)?'Mlžná brána':i===5?'Mlžný strom':m.cat==='Sochy'?'Mlžná socha':m.cat==='Brány a sestavy'?'Mlžná sestava':'Nerezové mlžítko';
 $('name').textContent=title;$('name').className=title.length>12?'xlong':title.length>6?'long':'';
 $('lead').textContent=i===20?'Průchod jemnou vodní mlhou pro parky, promenády a vstupy do areálů.':m.description;
 const start=m.photos.findIndex(x=>x[0]===heroIndexes[i]);
 setScene(Math.max(start,1));
 if(i===20)opts($('scenes'),[icon('sun')+'Den',icon('moon')+'Večer'],0,j=>setScene(j+1));
 else{let scenes=m.photos.map((g,j)=>[g,j]).filter(([g])=>g[1]==='Vizualizace'||g[1]==='Fotografie').map(a=>a[1]);scenes=[scene,...scenes.filter(j=>j!==scene)].slice(0,3);
 opts($('scenes'),scenes.map((j,k)=>'Pohled '+(k+1)),0,k=>setScene(scenes[k]));if(scenes.length===3)[...$('scenes').children].forEach((b,k)=>{b.setAttribute('aria-label',b.textContent);b.innerHTML='<span>Pohled </span>'+(k+1)})}
 $('rail').replaceChildren(...(featured.includes(i)?featured:[i,...featured.slice(0,5)]).map(i=>card(i,true)));
 $('rail').scrollLeft=0;
 $('model').textContent=title;
 $('about').textContent=i===20?'Dvanáct trysek rozmístěných po obvodu nerezové brány vytváří mlhu nad cestou. Rozměry průchodu a kotvení přizpůsobíme místu.':({0:'Vyberte si nižší oblouk se třemi tryskami nebo vyšší provedení s pěti tryskami.',1:'Kruhová hlavice je k dispozici ve dvou velikostech. Fotografie z Palaty ukazují příbuzné fasádní provedení.',25:'Zadejte počet jednotlivých stébel. Rozteč i způsob spínání doladíme podle délky trasy.',6:'Studiový snímek představuje rovnou bránu. Vyberte si tvar, který odpovídá šířce cesty.',12:'Výšku a osazení trysek potvrdíme podle výkresu vybrané varianty.'}[i]||'Vyberte počet a způsob ovládání. Kotvení a přívod vody navrhneme podle místa instalace.');
 $('variants').innerHTML=m.variants.length>1?'<fieldset><legend>Provedení</legend><div class="options" id="choices"></div></fieldset>':'';
 if(m.variants.length>1)opts($('choices'),m.variants.map(v=>v[0]),0,j=>{variant=j;if(i===6)display(j+3);update()});
 $('amount').textContent=unit();
 opts($('control'),modes,0,j=>{control=j;$('controlNote').textContent=notes[j]});$('controlNote').textContent=notes[0];
 $('thumbs').replaceChildren(...m.photos.map(([file,type,cap],j)=>{let b=document.createElement('button');b.setAttribute('aria-label',type+' – '+cap+' ('+(j+1)+')');b.innerHTML='<img loading="lazy" src="t'+(file==='film'?60:file)+'.webp" alt="">'+(file==='film'?'<i>'+icon('play')+'</i>':'');b.onclick=()=>display(j);return b}));
 display(0,true);update();window.galleryMotion?.model()
}
function update(){
 $('quantity').textContent=qty;$('minus').disabled=qty<=1;$('plus').disabled=qty>=99;
 const n=current()[2];$('facts').innerHTML=[n?nozzle(n)+(id===25?' na prvek':''):'Dvě velikosti','Nerezová ocel'].map(v=>'<span><i>'+icon('check')+'</i>'+v+'</span>').join('');
 $('waterName').textContent=name();$('estimate').hidden=!n;
 $('method').textContent=n?'Orientační výpočet pro '+(n*qty)+' '+(n*qty<5?'trysky':'trysek')+' M2 při průtoku 6,4 až 17,7 l/h na trysku. Skutečná spotřeba závisí na tlaku vody a nastavení provozu.'+(id===26?' Příklad počítá se šesti tryskami v jedné sestavě.':''):'Spotřebu určíme podle počtu trysek v potvrzeném výkresu a tlaku vody.';
 const h=Number($('hours').value), minutes=h*60, active=5*Math.floor(minutes/7)+Math.min(minutes%7,5);
 $('hval').textContent=h+' h';
 const range=t=>[6.4,17.7].map(x=>fmt(n*qty*t*x/60)).join('–')+' l';
 $('flow').innerHTML='<div><span>Nepřetržitě</span><strong>'+range(minutes)+'</strong></div><div><span>Interval 5 / 2 min</span><strong>'+range(active)+'</strong></div>'
}
$('hours').oninput=update;
$('minus').onclick=()=>{qty=Math.max(1,qty-1);update()};$('plus').onclick=()=>{qty=Math.min(99,qty+1);update()};
function renderImage(target,idx,j){
 let [src,type,cap]=models[idx].photos[j];
 const film=src==='film',el=document.createElement(film?'video':'img');
 if(film){el.controls=true;el.playsInline=true;el.src='mrak.mp4';el.setAttribute('aria-label',cap)}
 else{el.src=src+'.webp';el.alt=models[idx].name+' – '+cap;el.draggable=false}
 target.replaceChildren(el);animate(el);return (j+1)+' / '+models[idx].photos.length+' · '+type+' · '+cap
}
function display(j,sketch=false){
 view=j;$('legend').textContent=renderImage($('media'),id,j);
 [...$('thumbs').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));
 window.ringView?.reset(sketch);
 const strip=$('thumbs'),b=strip.children[j];
 if(strip.scrollHeight>strip.clientHeight)strip.scrollTop=b.offsetTop-strip.children[0].offsetTop-(strip.clientHeight-b.offsetHeight)/2;
 if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=b.offsetLeft-strip.children[0].offsetLeft-(strip.clientWidth-b.offsetWidth)/2;
}
function show(idx,j){galleryModel=idx;photo=j;document.querySelector('#media video')?.pause();if(!$('light').open)modal('light');
 $('largeLegend').textContent=models[idx].name+' · '+renderImage($('large'),idx,j)}
$('light').onclose=()=>{$('large').replaceChildren();if(galleryModel===id)display(photo)};
$('see').onclick=()=>show(id,scene);$('expand').onclick=$('see').onclick;
$('zoom').onclick=()=>show(id,view);$('media').onclick=e=>{if(e.target.tagName==='IMG')show(id,view)};
function step(d){const open=$('light').open,len=models[open?galleryModel:id].photos.length;
 if(open)show(galleryModel,(photo+len+d)%len);else display((view+d+len)%len)}
all('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideMenu();if(($('light').open||e.target.closest('.photoCol'))&&!e.target.matches('video,input')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
for(let el of [$('frame'),$('large')]){let start;el.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});el.addEventListener('touchend',e=>{if(!start||e.target.matches('video,input')||e.target.closest('#orbit'))return;let p=e.changedTouches[0],x=p.clientX-start.clientX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(p.clientY-start.clientY)*1.6)step(x<0?1:-1);start=null})}
all('[data-spec]').forEach(b=>b.onclick=()=>{
 const rows=[['Model',name()],['Materiál','Nerezová ocel'],[id===3?'Výška × profil':'Rozměry (v × š)',current()[1]],['Trysky'+(id===25?' na prvek':''),nozzle(current()[2])],['Tlak vody',m.pressure],[unit(),qty],['Ovládání',modes[control]]];
 $('specs').innerHTML=rows.map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('')+'<p>Rozměry pro osazení, průtok, způsob kotvení a přívod vody potvrdíme podle projektu. Snímky představují produktovou řadu. Mlžítko není herní prvek.</p>';modal('spec')
});
all('[data-ask]').forEach(b=>b.onclick=()=>{
 $('summary').textContent=[name(),unit()+' – '+qty,'Ovládání – '+modes[control]].join('\n');
 $('status').textContent='';modal('ask')});
function requestText(){return ['Poptávka MLŽIDLA.cz',$('summary').textContent,$('place').value.trim()?'Místo – '+$('place').value.trim():'',$('message').value.trim()].filter(Boolean).join('\n')}
$('save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',requestText()],{type:'text/plain;charset=utf-8'}));a.download='MLZIDLA_'+normalize(name()).replace(/[^a-z0-9]+/g,'_')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
$('clip').onclick=async()=>{try{await navigator.clipboard.writeText(requestText());$('status').textContent='Zadání je ve schránce.'}catch{$('status').textContent='Kopírování není dostupné. Použijte stažení zadání.'}};
for(let [idx,j,t,label] of [[0,1,'Jičín','BENDY na Valdštejnově náměstí'],[16,1,'Polná','Mlžná socha MRKEV na náměstí'],[0,2,'Nemojov','BENDY v soukromé zahradě']]){
 const b=document.createElement('button');b.innerHTML='<img loading="lazy" src="'+models[idx].photos[j][0]+'.webp" alt="'+label+'"><b>'+t+'</b><span>'+label+'</span>';b.onclick=()=>show(idx,j);$('refs').append(b)
}
function route(){let s=new URL(location.href).searchParams.get('model');let i=s&&/^\d+$/.test(s)&&models[+s]?+s:20;if(id!==i||!$('name').textContent)select(i)}
window.addEventListener('popstate',route);route();
