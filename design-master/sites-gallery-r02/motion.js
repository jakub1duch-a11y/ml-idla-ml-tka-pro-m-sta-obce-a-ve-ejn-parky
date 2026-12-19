'use strict';
(()=>{
 const hero=$('uvod'),preview=$('preview'),movie=$('fullFilm'),film=$('film'),video=$('scrub');
 const toggle=$('motion'),canvas=$('mist'),ctx=canvas.getContext('2d'),camera=$('camera');
 const chapters=all('[data-chapter]'),back=film.querySelector('.backdrop'),progress=film.querySelector('.timeline');
 const stills=['svar.webp','tvar.webp','mist.webp'],cues=[.08,.56,.83];
 const canAnimate=!!(window.gsap&&window.ScrollTrigger),limited=navigator.connection?.saveData;
 if(canAnimate)gsap.registerPlugin(ScrollTrigger);
 let paused=pref.matches||limited||!canAnimate,heroVisible=false,filmNear=false,active=-1,request=0;
 let filmTrigger,animations,railAnimation,arrival,sceneId=0,frame=0,lastPaint=0,clock=0,goal=0;
 const tall=matchMedia('(min-height:651px)'),mobile=matchMedia('(max-width:760px)');
 const clamp=x=>Math.min(1,Math.max(0,x));
 function animateIn(){
  if(paused)return;
  arrival?.progress(1).kill();
  arrival=gsap.timeline({defaults:{ease:'power3.out'}})
   .fromTo(['#sort','#name','#lead','#facts','.hero .act'],{y:26,opacity:0,rotationX:-10,transformPerspective:800},
    {y:0,opacity:1,rotationX:0,duration:.72,stagger:.065,clearProps:'transform,opacity'})
   .fromTo('.trailer,.imageTools',{opacity:0,y:12},{opacity:1,y:0,duration:.54,clearProps:'transform,opacity'},.33);
 }
 function changeScene(src,alt){
  const key=++sceneId,img=new Image();
  img.src=src;
  img.decode().then(()=>{
   if(key!==sceneId)return;
   const node=$('scene');
   if(node.getAttribute('src')===src)return;
   camera.querySelector('.outgoing')?.remove();
   if(!paused){
    const old=node.cloneNode();
    old.removeAttribute('id');old.alt='';old.className='outgoing';
    old.style.objectPosition=getComputedStyle(node).objectPosition;
    camera.append(old);
    gsap.to(old,{opacity:0,scale:1.04,duration:.85,ease:'power2.inOut',onComplete:()=>old.remove()})
   }
   node.src=src;node.alt=alt;
   $('ambience').style.backgroundImage='url('+src+')';syncMedia()
  }).catch(()=>{if(key===sceneId){$('scene').alt=alt;$('scene').src=src;syncMedia()}});
 }
 // Soft vapour is confined to the spray visible in each KRUH visualisation.
 const puff=document.createElement('canvas');puff.width=puff.height=96;
 const brush=puff.getContext('2d');
 for(let i=0;i<38;i++){
  const x=48+(Math.random()-.5)*35,y=48+(Math.random()-.5)*35;
  const g=brush.createRadialGradient(x,y,0,x,y,12+Math.random()*17);
  g.addColorStop(0,'rgba(250,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');
  brush.fillStyle=g;brush.fillRect(0,0,96,96)
 }
 const particles=Array.from({length:105},(_,i)=>({phase:Math.random(),drift:Math.random()-.5,speed:.21+Math.random()*.18,sector:i%7}));
 function paint(t){
  frame=requestAnimationFrame(paint);
  if(t-lastPaint<40)return;
  clock+=Math.min(.06,(t-lastPaint)/1000);lastPaint=t;
  const w=canvas.width,h=canvas.height,side=Math.max(w,h),day=scene===1;
  ctx.clearRect(0,0,w,h);ctx.save();
  ctx.translate((w-side)/2,0);ctx.scale(side,side);
  for(const p of particles){
   const f=(clock*p.speed+p.phase)%1,a=(p.sector-3)*.255;
   const d=f*.39,spread=(.02+.18*f);
   const x=(day?.49:.443)+Math.sin(a)*((day?.295:.194)-d*.48)+d*(.09+.18*Math.sin(clock*.85))+p.drift*spread;
   const y=.18+(1-Math.cos(a))*.34+d*(.89+.08*Math.sin(p.sector*2+clock))+.045*f*p.drift;
   const r=.022+f*.245;
   ctx.globalAlpha=Math.sin(f*Math.PI)*.088;
   ctx.drawImage(puff,x-r/2,y-r*.56,r,r*1.12)
  }
  ctx.restore()
 }
 new ResizeObserver(()=>{
  const scale=Math.min(1,900/Math.max(1,camera.clientWidth));
  canvas.width=Math.round(camera.clientWidth*scale);canvas.height=Math.round(camera.clientHeight*scale)
 }).observe(camera);
 function syncMedia(){
  const moving=!paused&&heroVisible&&!document.hidden&&!document.querySelector('dialog[open]');
  if(moving){
   if(!preview.hasAttribute('src'))preview.src='clip.mp4';
   preview.muted=true;preview.play().catch(()=>{})
  }else preview.pause();
  const mist=moving&&id===20&&ctx;
  if(mist&&!frame)frame=requestAnimationFrame(paint);
  if(!mist&&frame){cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,canvas.width,canvas.height)}
  if(document.hidden)movie.pause()
 }
 new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;syncMedia()}).observe(hero);
 const overlays=new MutationObserver(syncMedia);
 all('dialog').forEach(el=>overlays.observe(el,{attributes:true,attributeFilter:['open']}));
 document.addEventListener('visibilitychange',syncMedia);
 all('[data-film]').forEach(b=>b.onclick=()=>{
  document.querySelector('#media video')?.pause();
  modal('movie');movie.currentTime=0;movie.play().catch(()=>{})
 });
 $('movie').onclose=()=>movie.pause();
 function chapter(index){
  if(active===index)return;
  active=index;
  chapters.forEach((b,j)=>b.setAttribute('aria-current',String(j===index)));
  back.style.backgroundImage='url('+stills[index]+')';
  video.poster=stills[index];
  if(video.hidden)video.parentElement.style.backgroundImage=back.style.backgroundImage
 }
 function seek(){
  if(!video.seeking&&video.readyState>=1&&Number.isFinite(video.duration)){
   const time=goal*(video.duration-.06);
   if(Math.abs(time-video.currentTime)>.034)video.currentTime=time
  }
 }
 function renderFilm(ratio){
  goal=clamp(ratio);
  chapter(goal<.46?0:goal<.686?1:2);
  progress.style.transform='scaleX('+goal+')';
  seek()
 }
 function loadFilm(){
  if(!filmNear||paused||video.hasAttribute('src'))return;
  video.src='story.mp4';video.load()
 }
 video.onloadedmetadata=video.onseeked=seek;
 video.onerror=()=>{video.hidden=true;video.parentElement.style.backgroundImage=back.style.backgroundImage};
 new IntersectionObserver(([entry])=>{filmNear=entry.isIntersecting;loadFilm()},{rootMargin:'500px'}).observe(film);
 chapters.forEach((b,i)=>b.onclick=()=>{
  if(filmTrigger){
   window.scrollTo({top:filmTrigger.start+(filmTrigger.end-filmTrigger.start)*cues[i],behavior:'smooth'})
  }else renderFilm(cues[i])
 });
 function rail(){
  railAnimation?.scrollTrigger?.kill();railAnimation?.kill();railAnimation=null;
  if(paused)return;
  railAnimation=gsap.fromTo('#rail .card',{y:22,rotationX:-24,scale:.94,opacity:.45},
   {y:0,rotationX:0,scale:1,opacity:1,duration:.7,stagger:.065,ease:'power3.out',clearProps:'transform,opacity',
    scrollTrigger:{trigger:'#rail',start:'top 98%',once:true}})
 }
 function setup(){
  const currentY=filmTrigger?.isActive?film.getBoundingClientRect().top:null;
  animations?.revert();filmTrigger=null;
  arrival?.progress(1).kill();
  railAnimation?.progress(1);
  film.classList.toggle('scrolling',!paused&&tall.matches);
  if(currentY!==null&&!film.classList.contains('scrolling'))window.scrollBy({top:currentY,behavior:'instant'});
  document.body.classList.toggle('still',paused);
  toggle.hidden=!canAnimate;
  toggle.title=paused?'Spustit animace':'Pozastavit animace';
  toggle.setAttribute('aria-label',toggle.title);toggle.innerHTML=icon(paused?'play':'pause');
  syncMedia();loadFilm();rail();
  if(paused||!tall.matches)renderFilm(cues[Math.max(active,0)]);
  if(paused){window.ringView?.orbit(26);return}
  animations=gsap.context(()=>{
   const scroll=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.48}});
   scroll.to(camera,{yPercent:mobile.matches?8:15,scale:1.135,duration:1},0)
    .to('.copy',{yPercent:mobile.matches?-6:-23,opacity:.08,duration:.96},.04)
    .to('.imageTools,.trailer',{y:-18,opacity:0,duration:.26},.56);
   gsap.to('header',{y:mobile.matches?-3:-9,scale:mobile.matches?1:.976,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'+=170',scrub:.32}});
   const orbit={yaw:50};
   gsap.to(orbit,{yaw:-47,ease:'none',onUpdate:()=>window.ringView?.orbit(orbit.yaw),
    scrollTrigger:{trigger:'#galerie',start:'top 90%',end:'bottom 22%',scrub:.55}});
   gsap.from('.viewer',{y:45,rotationY:-9,transformPerspective:1050,ease:'none',scrollTrigger:{trigger:'#galerie',start:'top 95%',end:'top 25%',scrub:.5}});
   for(const selector of ['.config > *','.water .split > div','#refs button']){
    const items=all(selector);
    gsap.from(items,{y:32,opacity:0,duration:.76,stagger:.075,ease:'power3.out',clearProps:'transform,opacity',
     scrollTrigger:{trigger:items[0],start:'top 94%',once:true}})
   }
   all('#refs img').forEach((el,i)=>gsap.from(el,{rotationX:10,rotationY:(1-i)*8,scale:.94,ease:'none',
    scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'center 72%',scrub:.42}}));
   if(tall.matches){
    const state={p:0};
    const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:film,start:'top top',end:'bottom bottom',scrub:.31,invalidateOnRefresh:true}});
    filmTrigger=tl.scrollTrigger;
    tl.to(state,{p:1,duration:1,onUpdate:()=>renderFilm(state.p)},0)
     .fromTo('.screen',{rotationY:-17,rotationX:4,scale:.91},{rotationY:0,rotationX:0,scale:1,duration:.45},0)
     .to('.screen',{rotationY:8,scale:1.045,duration:.4},.6)
     .fromTo(back,{scale:1.08,yPercent:4},{scale:1.25,yPercent:-4,duration:1},0);
    renderFilm(filmTrigger.progress)
   }
  });
  ScrollTrigger.refresh()
 }
 toggle.onclick=()=>{paused=!paused;setup()};
 pref.addEventListener('change',()=>{paused=pref.matches||!canAnimate;setup()});
 tall.addEventListener('change',setup);mobile.addEventListener('change',setup);
 window.galleryMotion={scene:changeScene,model(){
  animateIn();rail();syncMedia();
  cancelAnimationFrame(request);
  request=requestAnimationFrame(()=>{if(!paused)ScrollTrigger.refresh()})
 }};
 setup();animateIn();
 if(!paused)document.fonts.ready.then(()=>ScrollTrigger.refresh())
})();
