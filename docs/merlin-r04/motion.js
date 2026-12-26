// R25.1 • adaptation of r25-reference-story.gsap.js. The document owns scroll.
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
export function initR25ReferenceStory(root){
 if(!root || typeof window==="undefined") return ()=>{};
 const items=[...root.querySelectorAll("[data-r25-chapter]")], stage=root.querySelector(".rs-stage");
 const failure=e=>{if(e.target.tagName==="IMG")e.target.closest("figure")?.classList.add("rs-failed")};
 root.addEventListener("error",failure,true);
 root.querySelectorAll("img").forEach(target=>{if(target.complete&&!target.naturalWidth)failure({target})});
 let mm;
 try {
  if(items.length===3 && stage && !navigator.connection?.saveData && !(navigator.deviceMemory<3)){
   gsap.registerPlugin(ScrollTrigger);
   mm=gsap.matchMedia();
   mm.add("(min-width: 1024px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)",()=>{
    let last=-1, shots=items.map(i=>i.querySelector("figure").cloneNode(true)), tweens=[];
    stage.replaceChildren(...shots);
    stage.querySelectorAll("img").forEach(im=>im.loading="eager");
    root.classList.add("rs-motion");
    function select(n){
     if(last===n)return;
     shots.forEach((s,i)=>{s.classList.toggle("rs-show",i===n);s.setAttribute("aria-hidden",String(i!==n))});
     items.forEach((el,i)=>el.classList.toggle("rs-on",i===n));
     root.dataset.step=String(n+1).padStart(2,"0");
     if(last!==-1){
      const c=items[n].querySelector(".rs-copy");
      tweens[n]?.kill();
      tweens[n]=gsap.fromTo(c,{opacity:.6,y:16},{opacity:1,y:0,duration:.42,ease:"power2.out",clearProps:"transform,opacity"});
     }
     last=n;
    }
    function sync(){
     const a=items.map(el=>el.getBoundingClientRect()),h=innerHeight;
     let winner=0,best=Infinity;
     a.forEach((r,i)=>{const score=Math.abs((r.top+r.bottom)*.5-h*.52);if(r.top<h*.75&&r.bottom>h*.45&&score<best){winner=i;best=score}});
     select(a[2].bottom<h*.45?2:winner)
    }
    const focus=e=>{const n=items.findIndex(el=>el.contains(e.target));if(n>=0)select(n)};
    root.addEventListener("focusin",focus);
    const trigger=ScrollTrigger.create({trigger:items[0],endTrigger:items[2],start:"top 75%",end:"bottom 45%",onUpdate:sync,onRefresh:sync});
    sync();
    return ()=>{trigger.kill();root.removeEventListener("focusin",focus);tweens.forEach(t=>t.kill());
     items.forEach(el=>{el.classList.remove("rs-on");el.querySelector(".rs-copy").removeAttribute("style")});
     stage.replaceChildren();root.classList.remove("rs-motion");delete root.dataset.step};
   },root);
  }
 } catch(e){mm?.revert();root.classList.remove("rs-motion");console.warn("R25 • statické zobrazení",e)}
 return ()=>{mm?.revert();root.removeEventListener("error",failure,true)};
}
