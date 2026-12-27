import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Scroll pohyb jen pro Mlhu ve větru. Při omezeném pohybu se nespustí a obsah zůstane viditelný.
export default function useMistMotion(rootRef) {
  useEffect(() => {
    if (!rootRef.current) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const scrub = (node) => ({ trigger: node.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('[data-mist-reveal]').forEach((node) => gsap.from(node, {
          autoAlpha: 0, y: 28, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        }));
        gsap.utils.toArray('[data-mist-drift]').forEach((node) => gsap.fromTo(node, { yPercent: 6 }, { yPercent: -10, ease: 'none', scrollTrigger: scrub(node) }));
        gsap.utils.toArray('[data-mist-fog]').forEach((node, index) => gsap.fromTo(node, { xPercent: index % 2 ? 10 : -10 }, { xPercent: index % 2 ? -12 : 12, ease: 'none', scrollTrigger: scrub(node) }));
      }, rootRef);
      return () => ctx.revert();
    });

    media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.to('[data-mist-parallax]', { yPercent: 4, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.mist-hero', start: 'top top', end: 'bottom top', scrub: 0.8 } });
      }, rootRef);
      return () => ctx.revert();
    });

    return () => media.revert();
  }, [rootRef]);
}