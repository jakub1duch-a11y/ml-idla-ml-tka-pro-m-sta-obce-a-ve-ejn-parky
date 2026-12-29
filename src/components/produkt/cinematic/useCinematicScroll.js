import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Na velké obrazovce scroll vede kameru přes kapitoly (přiblížení, prolnutí, text).
// Na mobilu a při omezeném pohybu zůstávají kapitoly pod sebou bez připnutí.
export default function useCinematicScroll(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.querySelectorAll('[data-pcine-ch]').length < 2) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
      root.classList.add('is-cine');
      const ctx = gsap.context(() => {
        const chapters = gsap.utils.toArray('[data-pcine-ch]');
        const flash = root.querySelector('[data-pcine-flash]');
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
          // Jednorázový světelný střih: řídí ho scroll, takže nebliká.
          if (flash && chapter.hasAttribute('data-pcine-cut')) {
            timeline.fromTo(flash, { autoAlpha: 0 }, { autoAlpha: 0.5, duration: 0.14 }, index - 0.74).to(flash, { autoAlpha: 0, duration: 0.3 }, index - 0.6);
          }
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

// Videa hrají jen ve viditelné kapitole, bez omezení pohybu a dokud je návštěvník nezastaví.
export function useCinematicVideos(rootRef, paused, mediaVariant) {
  useEffect(() => {
    const root = rootRef.current;
    const videos = root ? [...root.querySelectorAll('video[data-pcine-video]')] : [];
    if (!videos.length) return undefined;
    const still = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const sync = () => {
      frame = 0;
      videos.forEach((video) => {
        const chapter = video.closest('[data-pcine-ch]');
        const box = chapter.getBoundingClientRect();
        const visible = !still && !document.hidden && window.getComputedStyle(chapter).visibility !== 'hidden' && box.bottom > window.innerHeight * 0.2 && box.top < window.innerHeight * 0.8;
        if (visible) video.play().catch(() => {});
        else video.pause();
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(sync); };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onScroll);
      cancelAnimationFrame(frame);
      videos.forEach((video) => video.pause());
    };
  }, [rootRef, paused, mediaVariant]);
}