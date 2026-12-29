import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import usePresentationStill from '@/components/motion/usePresentationStill';
export default function useMotionR051(rootRef){
 const still=usePresentationStill();
 useEffect(()=>{const root=rootRef.current;if(!root||still)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 mm.add('(min-width:1024px) and (prefers-reduced-motion:no-preference)',()=>{
  const title=root.querySelector('[data-r051-title]');
  if(title)gsap.fromTo(title,{y:18,opacity:.75},{y:0,opacity:1,duration:.85,ease:'power2.out'});
  root.querySelectorAll('[data-r051-reveal]').forEach(n=>gsap.fromTo(n,{y:18,opacity:.75},{y:0,opacity:1,scrollTrigger:{trigger:n,start:'top 92%',end:'top 60%',scrub:.6}}));
  const el=root.querySelector('[data-r051-pointer]'),c=root.querySelector('[data-r051-contour]');
  if(c&&el)gsap.fromTo(c,{yPercent:-3},{yPercent:3,scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.8}});
  if(!el||!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const move=e=>{const r=el.getBoundingClientRect();el.style.setProperty('--r051-x',Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))+'%');el.style.setProperty('--r051-y',Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100))+'%')};
  const reset=()=>{el.style.removeProperty('--r051-x');el.style.removeProperty('--r051-y')};el.addEventListener('pointermove',move,{passive:true});el.addEventListener('pointerleave',reset);
  return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);reset()};
 });
 mm.add('(max-width:1023px) and (prefers-reduced-motion:no-preference)',()=>{let n=root.querySelector('[data-r051-reveal]');if(n)gsap.fromTo(n,{y:8,opacity:.8},{y:0,opacity:1,scrollTrigger:{trigger:n,start:'top 95%',end:'top 65%',scrub:.3}})});
 return()=>mm.revert()
 },[rootRef,still])
}
