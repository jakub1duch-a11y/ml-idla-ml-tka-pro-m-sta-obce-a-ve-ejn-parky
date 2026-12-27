import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Na velké obrazovce scroll vede kameru přes kapitoly (přiblížení, prolnutí, text).
// Na mobilu a při omezeném pohybu zůstávají kapitoly pod sebou bez připnutí.
export default function useCinematicScroll(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
      root.classList.add('is-cine');
      const ctx = gsap.context(() => {
        const chapters = gsap.utils.toArray('[data-pcine-ch]');
        const timeline = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, pin: root.firstElementChild, start: 'top top', end: () => '+=' + (chapters.length - 1) * window.innerHeight, scrub: 0.5, invalidateOnRefresh: true, refreshPriority: 1 } });
        chapters.forEach((chapter, index) => {
          const camera = chapter.querySelector('[data-pcine-cam]');
          const start = Math.max(0, index - 0.5);
          const end = Math.min(chapters.length - 1, index + 0.5);
          timeline.fromTo(camera, { scale: Number(camera.dataset.from) }, { scale: Number(camera.dataset.to), duration: end - start }, start);
          if (!index) return;
          gsap.set(chapter, { autoAlpha: 0 });
          timeline
            .to(chapters[index - 1], { autoAlpha: 0, duration: 0.35 }, index - 0.7)
            .to(chapter, { autoAlpha: 1, duration: 0.35 }, index - 0.65)
            .from(chapter.querySelector('[data-pcine-copy]'), { y: 40, duration: 0.4, ease: 'power2.out' }, index - 0.6);
        });
      }, root);
      return () => { ctx.revert(); root.classList.remove('is-cine'); };
    });

    media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('[data-pcine-copy]').slice(1).forEach((node) => gsap.from(node, {
          autoAlpha: 0, y: 24, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        }));
      }, root);
      return () => ctx.revert();
    });

    return () => media.revert();
  }, [rootRef]);
}