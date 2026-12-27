import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import usePresentationStill from './usePresentationStill';
import { clampProgress, filmTime } from './scrollFilmMath';

export function useScrollFilm(root, count) {
  const still = usePresentationStill();
  const [enabled, setEnabled] = useState(false);
  const [index, setIndex] = useState(0);
  const progress = useRef(0);
  const video = useRef(null);
  const update = () => {
    const node = video.current;
    if (!node || node.readyState < 1 || !Number.isFinite(node.duration)) return;
    if (!node.paused) node.pause();
    const target = filmTime(progress.current, node.duration, {start:Number(node.dataset.shotStart),end:Number(node.dataset.shotEnd)});
    if (Math.abs(node.currentTime - target) > 0.035) node.currentTime = target;
  };
  useEffect(() => {
    if (!root.current || still) { setEnabled(false); return; }
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 570px) and (prefers-reduced-motion: no-preference)', () => {
      if (/^(slow-)?[23]g$/.test(navigator.connection?.effectiveType || '')) return;
      setEnabled(true);
      const sync = () => {
        const media = [...root.current.querySelectorAll('[data-scroll-film-chapter]')];
        if (!media.length) return;
        const center = window.innerHeight * 0.53;
        let active = media.findIndex(node => node.getBoundingClientRect().bottom >= center);
        if (active < 0) active = media.length - 1;
        const box = media[active].getBoundingClientRect();
        progress.current = clampProgress((center - box.top) / Math.max(1, box.height));
        setIndex(active);
        if (video.current?.dataset.chapter === String(active)) update();
      };
      const trigger = ScrollTrigger.create({
        trigger: root.current, start: 'top bottom', end: 'bottom top',
        invalidateOnRefresh: true, onUpdate: sync, onRefresh: sync,
      });
      sync();
      return () => { trigger.kill(); setEnabled(false); };
    });
    return () => { mm.revert(); setEnabled(false); };
  }, [root, count, still]);
  useEffect(() => {
    if (!enabled) return;
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [enabled]);
  return { enabled, index, video, update };
}

