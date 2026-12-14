import {models,clips,intro,guide} from './homeShowcase.js';

// Only immutable editorial constants go into the markup. User selections are plain text.
const card=([name,slug,image,alt],i)=>`<article><button type="button" data-model="${i}" aria-pressed="${!i}" aria-label="Vybrat ${name}"><img width="220" height="180" src="${image}" alt="${alt}" loading="lazy"><b>${name}</b></button><a href="/produkt/${slug}" aria-label="Detail modelu ${name}">Detail</a></article>`;
const player=c=>`<video controls playsinline preload="none" poster="${c.poster}" aria-label="${c.title}" src="${c.src}"></video>`;
export const galleryMarkup=`
<section class="mgHero">
  <div class="mgVisual"><img src="${clips[0].poster}" alt="${clips[0].description}" fetchpriority="high" width="720" height="1280"></div>
  <div class="mgWrap">
   <div class="mgCopy"><h1>Mlžítka, <span>mlžné brány</span> a mlžné sochy</h1><p>${intro}</p>
   <div class="mgActions"><a class="mgPrimary" href="#vyber-mlzitka">Vybrat mlžítko</a><button type="button" data-play>Přehrát video</button></div></div>
   <div class="mgSwitch"><small>BENDY · Nemojov</small><button type="button" data-scene="0" aria-pressed="true">Den</button><button type="button" data-scene="1" aria-pressed="false">Večer</button></div>
  </div>
</section>
<section class="mgWrap mgProducts" id="vyber-mlzitka">
 <div class="mgHeading"><h2>Vybrané modely</h2><a href="/katalog-mlzitek">Celý katalog</a></div>
 <div class="mgRail">${models.map(card).join('')}</div>
 <div class="mgConfig">
 <button class="mgPhoto" type="button" aria-label="Zvětšit produkt"><img width="600" height="600" loading="lazy" src="${models[0][2]}" alt="${models[0][3]}"><span>Zvětšit</span></button>
 <div><h3 data-title>BENDY</h3><p data-info>${models[0][4]}</p>
 <div class="mgFields">
 <label>Provedení<select data-variant></select></label>
 <label>Počet kusů<input type="number" min="1" max="99" value="1" data-count></label>
 <label>Ovládání<select data-mode><option>Ruční</option><option>Časovač</option><option>SMART SUPLA</option><option>Poradit s výběrem</option></select></label>
 </div>
 <output aria-live="polite"></output>
 <small>Modelový rozsah pro trysku M2 je 6,4 až 17,7 l/h podle tlaku vody. Interval střídá 5 minut mlžení a 2 minuty pauzy.</small>
 <div class="mgActions"><button type="button" data-request class="mgPrimary">Připravit poptávku</button><a data-detail href="/produkt/mlzitko-bendy">Technické údaje</a></div>
 </div></div>
</section>
<section class="mgGuide"><div class="mgWrap"><h2>Jak vybrat mlžné prvky pro váš prostor?</h2>
<div class="mgGrid">${guide.map(([t,d,url,label])=>`<div><h3>${t}</h3><p>${d}</p><a href="${url}">${label}</a></div>`).join('')}</div></div></section>
<section class="mgWrap mgFilms" id="videa-mlzitka"><h2>Mlžítka v provozu</h2>
<div class="mgGrid">${[0,2,3].map(i=>{const c=clips[i];return `<article>${player(c)}<h3>${c.title}</h3><p>${c.description}</p><a href="${c.href}">Více o realizaci</a></article>`}).join('')}</div></section>
<dialog aria-label="Galerie mlžítek"><button type="button" data-close>Zavřít</button><div data-content></div><div class="mgActions"><button type="button" data-go="-1">Předchozí</button><span data-index></span><button type="button" data-go="1">Další</button></div></dialog>`;

export function mountGallery(root,request){
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const modal=q('dialog'),stage=q('[data-content]'),variant=q('[data-variant]'),count=q('[data-count]'),mode=q('[data-mode]');
 let model=0,scene=0,slide=0,film=false;
 const signal=new AbortController();
 const listen=(node,event,handler)=>node.addEventListener(event,handler,{signal:signal.signal});
 const pause=()=>all('video').forEach(v=>v.pause());
 const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.pause()})):null;
 all('video').forEach(v=>observer?.observe(v));
 for(const v of all('video'))listen(v,'play',()=>all('video').forEach(o=>{if(o!==v)o.pause()}));
 function selection(){
   const [label,nozzles]=models[model][5][variant.selectedIndex];
   return {label,nozzles,qty:count.valueAsNumber,mode:mode.value};
 }
 function calculate(){
   const {nozzles,qty}=selection();
   if(!count.value||!count.validity.valid){q('output').textContent='Zadejte celý počet od 1 do 99.';return}
   const fmt=minutes=>[6.4,17.7].map(x=>(x*qty*nozzles*minutes/60).toLocaleString('cs-CZ',{maximumFractionDigits:1})).join('–')+' l';
   q('output').textContent='Spotřeba za 8 hodin pro vybraný počet kusů · nepřetržitě '+fmt(480)+' · v intervalu '+fmt(344);
 }
 function choose(i){
   model=i;
   const [name,slug,src,alt,info,variants]=models[i];
   all('[data-model]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   q('[data-title]').textContent=name;q('[data-info]').textContent=info;
   Object.assign(q('.mgPhoto img'),{src,alt});q('[data-detail]').href='/produkt/'+slug;
   variant.replaceChildren(...variants.map(([v])=>new Option(v,v)));calculate();
 }
 function display(i){
   const list=film?clips:models;
   slide=(i+list.length)%list.length;
   pause();
   if(film)stage.innerHTML=player(clips[slide]);
   else{const im=new Image();im.src=models[slide][2];im.alt=models[slide][3];stage.replaceChildren(im)}
   q('[data-index]').textContent=(slide+1)+' / '+list.length+' · '+(film?list[slide].title:list[slide][0]);
   if(!modal.open)modal.showModal();
 }
 all('[data-model]').forEach((b,i)=>listen(b,'click',()=>{choose(i);q('.mgConfig').scrollIntoView({block:'nearest'})}));
 all('[data-scene]').forEach((b,i)=>listen(b,'click',()=>{
   scene=i;Object.assign(q('.mgVisual img'),{src:clips[i].poster,alt:clips[i].description});
   all('[data-scene]').forEach((a,j)=>a.setAttribute('aria-pressed',String(i===j)));
 }));
 listen(q('[data-play]'),'click',()=>{film=true;display(scene);stage.querySelector('video').play().catch(()=>{})});
 listen(q('.mgPhoto'),'click',()=>{film=false;display(model)});
 listen(q('[data-close]'),'click',()=>modal.close());
 listen(modal,'close',()=>stage.replaceChildren());
 listen(modal,'keydown',e=>{if(e.target.tagName!=='VIDEO'&&['ArrowLeft','ArrowRight'].includes(e.key))display(slide+(e.key==='ArrowRight'?1:-1))});
 all('[data-go]').forEach(b=>listen(b,'click',()=>display(slide+Number(b.dataset.go))));
 let x=null;
 listen(stage,'touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null});
 listen(stage,'touchend',e=>{const d=e.changedTouches[0].clientX-x;if(!film&&x!==null&&Math.abs(d)>60)display(slide+(d>0?-1:1));x=null});
 count.required=true;listen(count,'input',calculate);listen(variant,'change',calculate);
 listen(q('[data-request]'),'click',()=>{if(count.reportValidity()){const s=selection();request(s.label+' · '+s.qty+' ks · ovládání – '+s.mode)}});
 choose(0);
 return ()=>{signal.abort();observer?.disconnect();pause();modal.close();stage.replaceChildren()};
}
