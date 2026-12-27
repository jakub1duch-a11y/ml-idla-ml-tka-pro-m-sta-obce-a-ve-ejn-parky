'use strict';
const canvas=$('scene'),ctx=canvas.getContext('2d'),cache=document.createElement('canvas'),bg=cache.getContext('2d'),photo=new Image()
photo.src='/aplikace/r11/park.webp'
const PI=Math.PI,rad=PI/180, sin=Math.sin,cos=Math.cos,rand=Math.random
const initial={wind:1.8,bearing:2,weather:0,temp:32,rh:40,counter:false,count:1,view:0,tab:'vitr',on:5,off:2,sensor:false,threshold:25,from:9,to:17,rate:30,theta:-.48,auto:false,sky:0}
// R32 – Auto České léto: ukázkové počasí a demo čidlo (gate). Nejde o data ze skutečných čidel.
const SUMMER=[[0,0,2,2,29,40],[14,0,2.2,2,29,40],[22,0,3.4,3,28,44],[26,1,4.6,3,26,58],[34,2,3.2,4,23,82],[46,1,1.6,4,24,72],[52,0,.4,2,27,55],[58,0,1.4,2,28,46],[64,0,2,2,29,40]]
let gate=true,sunFor=9,autoT=0,autoHudAt=0,dim=0,rain=0
let state={...initial},running=!matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=0,active=true,needsDraw=true,t=0,last=0,carry=0,particles=[],W,H,P,ox,oy,models=[],wind=0,dragX=null
const pad=v=>String(v).padStart(2,'0'),fmt=v=>v.toFixed(1).replace('.',','),smart=()=>['sestava','cyklus'].includes(state.tab),cyc=()=>smart()||state.auto,allowed=()=>(!state.sensor||state.temp>=state.threshold)&&(!state.auto||gate),period=()=>60*(state.on+state.off)
const bearings=['Na sever','Na severovýchod','Na východ','Na jihovýchod','Na jih','Na jihozápad','Na západ','Na severozápad']
const array=(s,T)=>new T(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer)
function rotate([x,y,z],[i,j,k,w]){
 const a=2*(j*z-k*y),b=2*(k*x-i*z),c=2*(i*y-j*x)
 return [x+w*a+j*c-k*b,y+w*b+k*a-i*c,z+w*c+i*b-j*a]
}
// Original STÉBLO mesh and nozzle locations from the R10 viewer.
const mesh=GEO.meshes.map(m=>{
 let pos=array(m.p,Float32Array),normal=array(m.n,Float32Array),idx=array(m.i,Uint16Array),verts=[]
 for(let i=0;i<pos.length;i+=3){
 let p=pos.slice(i,i+3),n=normal.slice(i,i+3)
 if(m.q){p=rotate(p,m.q).map((v,j)=>v+m.t[j]);n=rotate(n,m.q)}
 verts.push({p,n})
 }
 return {verts,idx}
})
const jets=GEO.tips.map((p,i)=>{const a=GEO.meshes[i*2+1].t;let v=p.map((q,j)=>q-a[j]);return v.map(q=>q/Math.hypot(...v))})
function project(x,y,z){
 if(state.view===1)return [ox+x*P,oy+z*P,P]
 if(state.view===2){let u=x*cos(state.theta)-z*sin(state.theta),d=x*sin(state.theta)+z*cos(state.theta)
 let k=P*8/Math.max(1,8-d*.91-(y-1)*.41)
 return [ox+u*k,oy+(.41*d-(y-1)*.91)*k,k]}
 let k=P*4.4/Math.max(1.2,4.4-z)
 return [ox+x*k,oy+(1.46-y)*k,k]
}
function steel([X,Z]){
 const faces=[]
 for(let {verts,idx} of mesh){
 let v=verts.map(({p,n})=>{
 let [x,y,z]=p,a=project(X+x,y,Z+z),A=state.view===2?state.theta:0
 let q=n[0]*cos(A)-n[2]*sin(A),h=n[1]
 let value=105+55*h-44*q+130*Math.exp(-((q+.48)**2)/.03)+108*Math.exp(-((q-.70)**2)/.055)+50*Math.exp(-((q+.96)**2)/.02)
 return [a[0],a[1],state.view===1?y:a[2],Math.max(36,Math.min(251,value))]
 })
 for(let j=0;j<idx.length;j+=3){let a=v[idx[j]],b=v[idx[j+1]],c=v[idx[j+2]];faces.push([a,b,c,a[2]+b[2]+c[2]])}
 }
 faces.sort((a,b)=>a[3]-b[3])
 for(let [a,b,c] of faces){
 let u=(a[3]+b[3]+c[3])/3
 bg.fillStyle=bg.strokeStyle='rgb('+u+','+(u+6)+','+(u+8)+')'
 bg.lineJoin='round';bg.lineWidth=.85;bg.beginPath();bg.moveTo(a[0],a[1]);bg.lineTo(b[0],b[1]);bg.lineTo(c[0],c[1]);bg.closePath();bg.fill();bg.stroke()
 }
}
function line(points,color,width){
 bg.strokeStyle=color;bg.lineWidth=width;bg.beginPath()
 points.forEach(([x,y,z],i)=>{let [a,b]=project(x,y,z);i?bg.lineTo(a,b):bg.moveTo(a,b)});bg.stroke()
}
function build(){
 W=canvas.width;H=canvas.height;cache.width=W;cache.height=H;ox=W*.5;oy=H*.49;P=Math.min(H*.304,W*.32)
 // Alej podél cesty: znatelně větší, pouze názorné rozestupy. V půdorysu a 3D je alej vystředěná.
 const mid=(state.count-1)/2
 models=Array.from({length:state.count},(_,i)=>[(state.view?-.3:-.52)+(i-mid)*1.7,state.view?(mid-i)*1.9:-i*1.9])
 if(!state.view){
 let k=Math.max(W/1536,H/1024);oy=H*.43
 P=Math.min(P,.47*W/Math.max(...models.flatMap(([x,z])=>{let f=4.4/(4.4-z);return [(.25-x)*f,(x+.85)*f]})))
 if(photo.naturalWidth){bg.filter=state.weather===1?'saturate(.75) brightness(.9)':state.weather===2?'saturate(.82) brightness(.83)':'none';bg.drawImage(photo,(W-1536*k)/2,(H-1024*k)/2,1536*k,1024*k);bg.filter='none'}
 else {bg.fillStyle='#24434b';bg.fillRect(0,0,W,H)}
 }else{
 P=state.view===1?Math.min(W,H)/10.7:Math.min(W,H)*[.245,.19,.15][state.count-1];oy=.54*H;ox=W*.5
 let g=bg.createRadialGradient(ox,oy,0,ox,oy,W*.75);g.addColorStop(0,'#235361');g.addColorStop(1,'#081e2f');bg.fillStyle=g;bg.fillRect(0,0,W,H)
 for(let i=-16;i<=16;i++){line([[-16,0,i],[16,0,i]],'#8ac6cc35',1.3);line([[i,0,-16],[i,0,16]],'#8ac6cc35',1.3)}
 if(state.view===1){
 bg.setLineDash([6,9]);for(let r of [1,2,3]){bg.beginPath();bg.arc(ox,oy,r*P,0,2*PI);bg.strokeStyle='#92e5e9a1';bg.lineWidth=1.6;bg.stroke()}bg.setLineDash([])
 bg.textAlign='center';bg.font='bold '+Math.round(H*.032)+'px Inter';bg.fillStyle='white'
 for(let i=0;i<4;i++){let a=i*PI/2;bg.fillText(['S','V','J','Z'][i],ox+3.45*P*sin(a),oy-3.45*P*cos(a)+H*.01)}
 }
 }
 for(let [x,z] of models){
 let [a,b,k]=project(x,0,z)
 bg.save();bg.translate(a,b);bg.scale(1,state.view===1?1:.32);let gr=bg.createRadialGradient(0,0,0,0,0,k*.105);gr.addColorStop(0,'#05141be0');gr.addColorStop(1,'#05141b00');bg.fillStyle=gr;bg.fillRect(-k*.11,-k*.11,k*.22,k*.22);bg.restore()
 if(state.view!==1){bg.save();bg.filter='blur(2px)';line([[x,0,z],...GEO.tips.map(([u,h])=>[x+u+h*.68,0,z+h*.38]),[x+2.32,0,z+.87]],'#06112564',k*.042);bg.restore()}
 }
 for(let m of [...models].reverse())steel(m)
 needsDraw=false
}
function sprite(){
 let c=document.createElement('canvas');c.width=c.height=112;let b=c.getContext('2d')
 for(let j=0;j<46;j++){
 let a=rand()*6.28,d=rand()**.65*30,x=56+d*cos(a),y=56+d*sin(a),r=5+rand()*22
 let g=b.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#f1ffff45');g.addColorStop(.42,'#e1faff20');g.addColorStop(1,'#eefaff00');b.fillStyle=g;b.fillRect(x-r,y-r,2*r,2*r)
 }return c
}
const textures=Array.from({length:9},sprite)
function autoStep(sec){
 autoT=(autoT+sec)%64
 const i=SUMMER.findIndex(k=>k[0]>autoT)-1,a=SUMMER[i],b=SUMMER[i+1],f=(autoT-a[0])/(b[0]-a[0]),mix=j=>a[j]+(b[j]-a[j])*f,before=state.sky+'/'+state.bearing+gate
 state.sky=a[1];state.bearing=a[3];state.wind=Math.round(mix(2)*10)/10;state.temp=Math.round(mix(4));state.rh=Math.round(mix(5))
 // Krátká hystereze: ventil se povolí až po několika sekundách souvislého slunce.
 sunFor=state.sky?0:sunFor+sec
 if(state.sky)gate=false;else if(!gate&&sunFor>=4){gate=true;elapsed=0}
 if(before!==state.sky+'/'+state.bearing+gate||t-autoHudAt>.6){autoHudAt=t;update()}
}
function gateHud(){
 const el=$('gate'),side=$('gateSide');el.hidden=!state.auto;if(!state.auto)return
 const s=!running?['stop','Ukázka zastavena']:state.sky===2?['off','Déšť · vypnuto']:state.sky===1?['hold','Zataženo · pozastaveno']:!gate?['hold','Slunce · ověřuji']:!allowed()?['hold','Pod teplotním limitem']:active?['ok','Slunce · povoleno']:['pause','Pauza cyklu']
 if(el.lastChild.textContent===s[1])return
 el.dataset.s=side.dataset.s=s[0];el.lastChild.textContent=s[1]
 side.textContent=s[1]+(s[0]==='ok'?' · ventil otevřen, mlží se':s[0]==='stop'?'':' · ventil zavřen, nemlží se')
}
function advance(dt){
 t+=dt
 const sky=state.auto?state.sky:0;dim+=((sky?sky===2?.42:.26:0)-dim)*Math.min(1,dt*1.6);rain+=((sky===2?1:0)-rain)*Math.min(1,dt*1.4)
 wind=Math.max(0,state.wind*(state.weather===2?1+.6*sin(2*t)+.18*sin(5*t):1))
 const angle=state.bearing*PI/4+(state.weather===2?.35*sin(t):0),ux=sin(angle),uz=-cos(angle)
 scoreWind={speed:wind,angle:angle/rad,vertical:0,clash:state.counter}
 if(active)carry+=dt*(state.count>1?10:14)
 while(carry>=1){carry--
 for(let [X,Z] of models)GEO.tips.forEach(([x,y,z],i)=>{
 const v=jets[i],s=1.1+rand()*1.85
 particles.push({x:x+X,y,z:z+Z,ox:x+X,oz:z+Z,vx:v[0]*s+(rand()-.5)*.8,vy:v[1]*s+(rand()-.5)*1.1,vz:(rand()-.5)*1.2,age:0,life:(1.3+rand()*2.9)*(.92+state.rh*.007-(state.temp-22)*.018),phase:rand()*6.28,tex:textures[Math.floor(rand()*textures.length)]})
 })}
 for(let p of particles){
 p.age+=dt;let drag=Math.exp(-p.age*3.1),f=1-drag,eddy=sin(t*1.6+p.z*2+p.phase)
 let along=(p.x-p.ox)*ux+(p.z-p.oz)*uz
 let speed=wind*(state.counter?1-1.85/(1+Math.exp(-(along-1.2)*4)):1)
 p.x+=dt*(p.vx*drag+f*(ux*speed+.37*eddy))
 p.z+=dt*(p.vz*drag+f*(uz*speed+.38*cos(p.x*2+t+p.phase)))
 p.y+=dt*(p.vy*drag+f*(.36*sin(t*1.5+p.phase)-.085+.15*eddy))
 }
 particles=particles.filter(p=>p.age<p.life&&p.y>0&&p.z<3.6&&Math.abs(p.x)<12&&p.z>-13)
}
const layer=document.createElement('canvas'),fog=layer.getContext('2d')
function spray(){
 for(let [X,Z] of models)GEO.tips.forEach(([x,y,z],i)=>{
  let [a,b,k]=project(X+x,y,Z+z),v=jets[i],ang=state.bearing*PI/4
  let [u,w]=project(X+x+v[0]*.37+.03*wind*sin(ang),y+v[1]*.37,Z+z-.03*wind*cos(ang))
  let r=.08*k,theta=Math.atan2(w-b,u-a),dx=sin(theta)*r,dy=cos(theta)*r
  let g=ctx.createLinearGradient(a,b,u,w);g.addColorStop(0,'#ffffffbb');g.addColorStop(.33,'#f1ffff34');g.addColorStop(1,'#e1faff00')
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(u+dx,w-dy);ctx.lineTo(u-dx,w+dy);ctx.closePath();ctx.fill()
  ctx.fillStyle='#f9ffffc0'
  for(let n=0;n<54;n++){let f=(n*.37+3*t)%1,d=sin(n*173.7+i)*f;ctx.fillRect(a+f*(u-a)+d*dx,b+f*(w-b)-d*dy,1.15,1.15)}
 })
}
function paint(){
 if(needsDraw)build()
 ctx.drawImage(cache,0,0)
 if(active)spray()
 const scale=Math.min(1,500/W,420/H)
 if(layer.width!==Math.ceil(W*scale)||layer.height!==Math.ceil(H*scale)){layer.width=Math.ceil(W*scale);layer.height=Math.ceil(H*scale)}
 fog.setTransform(scale,0,0,scale,0,0);fog.clearRect(0,0,W+4,H+4)
 ctx.save()
 for(let p of particles){
 let [x,y,k]=project(p.x,p.y,p.z),r=k*(.045+p.age*(.38+.10*sin(p.phase))+.13*(1-Math.exp(-7*p.age)))
 if(x+r<0||x-r>W||y-r>H||y+r<0)continue
 fog.globalAlpha=Math.min(.7,(state.view===1?.39:.35)*(1-p.age/p.life)**1.5/(1+.38*p.age)*(state.view?1:Math.min(1,1.9*P/k)))
 fog.drawImage(p.tex,x-r,y-r*.86,2*r,1.72*r)
 if(p.age<.52){
 ctx.globalAlpha=.6*(1-p.age/.52);ctx.fillStyle='#f7ffff'
 for(let j=0;j<7;j++){let a=p.phase*5+j*7.2,d=r*.6*sin(j*91+p.phase);ctx.fillRect(x+cos(a)*d,y+sin(a)*d,1.6,1.6)}
 }
 }
 ctx.restore();ctx.drawImage(layer,0,0,W,H)
 if(dim>.004){ctx.fillStyle='rgba(12,26,40,'+dim.toFixed(3)+')';ctx.fillRect(0,0,W,H)}
 if(rain>.02&&state.view!==1){
 const slant=Math.min(.5,.12+wind*.07)*(sin(state.bearing*PI/4)<0?-1:1),len=H*.05
 ctx.save();ctx.strokeStyle='rgba(214,236,246,'+(.4*rain).toFixed(3)+')';ctx.lineWidth=Math.max(1,W/900);ctx.beginPath()
 for(let n=0;n<90;n++){let x=(n*137.5+t*W*.3*slant)%W,y=(n*71.3+t*H*(1.2+(n%7)*.08))%H;if(x<0)x+=W;ctx.moveTo(x,y);ctx.lineTo(x+len*slant,y+len)}
 ctx.stroke();ctx.restore()
 }
 if(state.view===1&&wind>.02){
 ctx.save();ctx.translate(ox,oy);ctx.rotate(state.bearing*PI/4);ctx.strokeStyle='#61f9ff';ctx.lineWidth=4
 let len=P*(1.4+Math.min(1.6,wind*.28));ctx.beginPath();ctx.moveTo(0,-P*.35);ctx.lineTo(0,-len);ctx.moveTo(-14,-len+20);ctx.lineTo(0,-len);ctx.lineTo(14,-len+20);ctx.stroke();ctx.restore()
 }
}
function phase(){
 active=!cyc()||(allowed()&&elapsed<state.on*60)
 $('phase').textContent=!running?'Zastaveno':active?'Mlžení':allowed()?'Pauza':state.auto&&!gate?'Ventil zavřen':'Čeká na teplo'
 gateHud()
 $('readSpeed').textContent=fmt(wind)+' m/s'
 if(!smart())return
 let left=Math.ceil((elapsed<state.on*60?state.on*60:period())-elapsed)
 $('clock').textContent=allowed()?(active?'Mlžení':'Pauza')+' · zbývá '+pad(Math.floor(left/60))+':'+pad(left%60):'Pod teplotním limitem'
 $('seek').value=elapsed;$('seek').setAttribute('aria-valuetext',Math.floor(elapsed/60)+' min '+Math.floor(elapsed%60)+' s')
}
function resetMist(){
 particles=[];carry=0;needsDraw=true;build();phase()
 for(let i=0;i<84;i++)advance(1/35)
 paint();phase()
}
function resize(){
 let rect=canvas.getBoundingClientRect();if(!rect.width)return
 let scale=Math.min(2,1360/rect.width,1020/rect.height)
 canvas.width=Math.round(rect.width*scale);canvas.height=Math.round(rect.height*scale);needsDraw=true;paint()
}
new ResizeObserver(resize).observe(canvas)
photo.onload=()=>{needsDraw=true;paint()}
let hudTime=0
function frame(now){
 if(now-last<30){requestAnimationFrame(frame);return}
 const durationSec=Math.min(1,(now-last)/1000),dt=Math.min(.12,durationSec);last=now
 if(running&&!$('sim').hidden&&!document.hidden&&!$('modal').open&&canvas.getBoundingClientRect().bottom>0){
 if(state.auto)autoStep(durationSec)
 if(cyc()&&allowed())elapsed=(elapsed+durationSec*state.rate)%period()
 active=!cyc()||(allowed()&&elapsed<state.on*60)
 advance(dt);paint()
 if(now-hudTime>110){phase();hudTime=now}
 }
 requestAnimationFrame(frame)
}
function spin(angle){state.theta+=angle;needsDraw=true;paint()}
canvas.onpointerdown=e=>{if(state.view===2){dragX=e.clientX;canvas.setPointerCapture(e.pointerId)}}
canvas.onpointermove=e=>{if(dragX!==null){spin((e.clientX-dragX)*.013);dragX=e.clientX}}
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>dragX=null
$('turnL').onclick=()=>spin(-.4);$('turnR').onclick=()=>spin(.4)
