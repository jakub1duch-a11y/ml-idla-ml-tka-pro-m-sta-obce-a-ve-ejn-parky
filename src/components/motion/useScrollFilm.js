import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import usePresentationStill from './usePresentationStill';
import { filmChapter, filmTime } from './scrollFilmMath';

export function useScrollFilm(root, count) {
  const still = usePresentationStill();
  const [enabled, setEnabled] = useState(false);
  const [index, setIndex] = useState(0);
  const progress = useRef(0);
  const video = useRef(null);
  const update = () => {
    const node = video.current;
    if (!node || node.seeking || node.readyState < 1 || !Number.isFinite(node.duration)) return;
    if (!node.paused) node.pause();
    const target = filmTime(progress.current, node.duration);
    if (Math.abs(node.currentTime - target) > 0.035) node.currentTime = target;
  };
  useEffect(() => {
    if (!root.current || still) { setEnabled(false); return; }
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 570px) and (prefers-reduced-motion: no-preference)', () => {
      if (/^(slow-)?[23]g$/.test(navigator.connection?.effectiveType || '')) return;
      setEnabled(true);
      const sync = ({ progress: p }) => {
        const c = filmChapter(p, count);
        progress.current = c.progress;
        setIndex(c.index);
        if (video.current?.dataset.chapter === String(c.index)) update();
      };
      const trigger = ScrollTrigger.create({
        trigger: root.current, start: 'top 18%', end: 'bottom 82%',
        invalidateOnRefresh: true, onUpdate: sync, onRefresh: sync,
      });
      sync(trigger);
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

