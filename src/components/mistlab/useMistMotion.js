import { useEffect } from 'react';
import usePresentationStill from '@/components/motion/usePresentationStill';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Motion stays additive, visible static content and no manual-still bypass.
export default function useMistMotion(rootRef) {
  const still=usePresentationStill({keepLayoutWhenHidden:true});
  useEffect(() => {
    if (!rootRef.current || still) return;
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx=gsap.context(() => {
        gsap.utils.toArray('[data-mist-reveal]').forEach(node => gsap.from(node,{
          y:10,duration:.65,ease:'power2.out',
          scrollTrigger:{trigger:node,start:'top 92%',once:true}
        }));
      },rootRef);
      return ()=>ctx.revert();
    });
    return ()=>media.revert();
  },[rootRef,still]);
}