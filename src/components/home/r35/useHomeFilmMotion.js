import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Jeden řadič pohybu pro HOME R35: připnutý vodorovný pás a přiblížení kamery.
// Na mobilu a při omezeném pohybu se nic nepřipíná; pás se posouvá prstem.
export default function useHomeFilmMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
      const reel = root.querySelector('[data-h35-reel]');
      const track = reel.querySelector('[data-h35-track]');
      reel.classList.add('is-pinned');
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const ctx = gsap.context(() => {
        gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: reel, pin: true, start: 'top top', end: () => '+=' + distance(), scrub: 0.6, invalidateOnRefresh: true } });
        const texture = root.querySelector('.h35-real');
        if(texture) gsap.to(texture, { '--h35-flow-y': '32px', ease: 'none', scrollTrigger: { trigger: texture, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
        gsap.utils.toArray('[data-film-cam]').forEach((node) => gsap.fromTo(node, { scale: 1 }, { scale: 1.16, ease: 'none', scrollTrigger: { trigger: node.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.8 } }));
      }, root);
      return () => { ctx.revert(); reel.classList.remove('is-pinned'); };
    });
    return () => media.revert();
  }, [rootRef]);
}