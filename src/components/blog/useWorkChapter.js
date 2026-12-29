import { useEffect, useRef, useState } from 'react';

// Native scrolling controls the cinematic chapter. No scroll locking or forced snapping.
export default function useWorkChapter(count) {
  const listRef = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;
    const steps = [...list.querySelectorAll('[data-work-step]')];
    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * .42;
      let next = 0;
      steps.forEach((step, index) => {
        if (step.getBoundingClientRect().top <= readingLine) next = index;
      });
      setActive(Math.min(count - 1, next));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);
  return { listRef, active };
}
