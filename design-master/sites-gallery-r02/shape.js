'use strict';
// An illustrative centreline based on the studio view. No construction dimensions.
(()=>{
 const canvas=$('ring'),ctx=canvas.getContext('2d'),panel=$('orbit'),button=$('shape'),slider=$('angle');
 if(!ctx)return;
 let manual=false,scrollAngle=26,angle=0;
 const arc=5*Math.PI/6, endY=Math.cos(arc);
 const bands=['#697880','#273841','#8d999e','#eaeff0','#fff','#fff','#c8d1d2','#95a3a6','#707e84','#475258','#1c323e','#4d616e','#9eadae','#c3cbca','#f4f3ea','#bac0bb','#716f65','#505552'];
 function draw(value){
  if(panel.hidden)return;
  angle=Math.round(value);
  slider.value=angle;
  $('degrees').value=angle+'°';
  const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(devicePixelRatio||1,2);
  if(!w||!h)return;
  if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){
   canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)
  }
  ctx.setTransform(r,0,0,r,0,0);
  ctx.clearRect(0,0,w,h);
  const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),size=Math.min(w*.415,h*.448);
  // Orbit the camera about the vertical axis, with a slight downward pitch.
  function project(x,y,z=0){
   const depth=x*s+z*c,scale=size*5.8/(5.8-depth);
   return [w*.5+(x*c-z*s)*scale,h*.52-(y*.991-depth*.133)*scale,scale]
  }
  for(const sign of [-1,1]){
   const [x,y,radius]=project(.50*sign,endY-.028);
   ctx.save();ctx.translate(x,y);ctx.scale(1,.123);
   const sh=ctx.createRadialGradient(0,0,0,0,0,radius*.42);
   sh.addColorStop(0,'#1c313d68');sh.addColorStop(1,'#32475300');
   ctx.fillStyle=sh;ctx.fillRect(-radius/2,-radius/2,radius,radius);ctx.restore();
   const base=ctx.createLinearGradient(x-radius*.095,y,x+radius*.095,y);
   ['#243844','#edf2f2','#707677','#fdfdfd','#4b5559'].forEach((col,i)=>base.addColorStop(i/4,col));
   ctx.fillStyle=base;ctx.strokeStyle='#4d5a5f';ctx.lineWidth=1;
   ctx.beginPath();ctx.ellipse(x,y,radius*.097,radius*.016,0,0,Math.PI*2);ctx.stroke();ctx.fill()
  }
  const path=[];
  for(let k=0;k<=180;k++){
   const t=arc*(k/90-1);
   path.push(project(Math.sin(t),Math.cos(t)))
  }
  for(let j=0;j<bands.length;j++){
   const offset=(j/(bands.length-1)-.5)*.056;
   ctx.beginPath();
   path.forEach(([x,y,radius],i)=>{
    const p=path[Math.max(0,i-1)],q=path[Math.min(180,i+1)],dx=q[0]-p[0],dy=q[1]-p[1];
    const factor=offset*radius/Math.hypot(dx,dy);
    ctx.lineTo(x-dy*factor,y+dx*factor)
   });
   ctx.lineWidth=size*.005+1/r;ctx.lineCap='round';ctx.strokeStyle=bands[j];ctx.stroke()
  }
 }
 function toggle(on){
  panel.hidden=!on;$('media').hidden=on;$('zoom').hidden=on;
  button.setAttribute('aria-pressed',String(on));
  button.textContent=on?'Fotografie':'3D skica';
  [...$('thumbs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(!on&&i===view)));
  $('legend').textContent=on?'KRUH · Orientační 3D skica bez osazení trysek':(view+1)+' / '+m.photos.length+' · '+m.photos[view].slice(1).join(' · ');
  manual=false;
  if(on)draw(scrollAngle)
 }
 button.onclick=()=>toggle(panel.hidden);
 slider.oninput=()=>{manual=true;draw(+slider.value)};
 let grab;
 canvas.onpointerdown=e=>{grab=[e.clientX,angle];canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>grab=null;
 canvas.onpointermove=e=>{
  if(!grab)return;
  manual=true;draw(Math.min(78,Math.max(-78,grab[1]+(e.clientX-grab[0])*180/canvas.clientWidth)))
 };
 new ResizeObserver(()=>draw(angle)).observe(canvas);
 window.ringView={
  reset(sketch=true){button.hidden=id!==20;toggle(id===20&&sketch)},
  orbit(yaw){scrollAngle=yaw;if(!manual&&Math.round(yaw)!==angle)draw(yaw)}
 };
 window.ringView.reset()
})();
