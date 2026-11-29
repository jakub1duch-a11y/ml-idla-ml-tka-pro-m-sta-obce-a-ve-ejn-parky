import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Draft, deliberately not mounted. Adapter must validate product MASTER and exact variant.
function VideoScene({ scene, reduced }) {
  const root = useRef(null);
  const video = useRef(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [saveData] = useState(() => typeof navigator !== 'undefined' && !!navigator.connection?.saveData);
  useEffect(() => {
    if (!root.current || typeof IntersectionObserver === 'undefined') return;
    const preload = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setNear(true); }, { rootMargin: '200px' });
    const active = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    preload.observe(root.current);
    active.observe(root.current);
    return () => { preload.disconnect(); active.disconnect(); };
  }, []);
  const canPlay = near && !reduced && !saveData && !failed;
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (visible && !paused && canPlay) node.play().catch(() => {});
    else node.pause();
  }, [visible, paused, canPlay]);
  return (
    <section ref={root} className="grid min-h-[65svh] items-center gap-8 py-12 md:grid-cols-2 md:gap-16 md:py-24">
      <div className="relative overflow-hidden rounded-2xl bg-slate-950">
        {canPlay ? <video ref={video} src={scene.src} poster={scene.poster} muted playsInline loop preload="none" onError={() => setFailed(true)} className="block max-h-[75svh] w-full object-contain" /> : <img src={scene.poster} alt="" loading="lazy" className="block max-h-[75svh] w-full object-contain" />}
        {!reduced && !saveData && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 10% 90%, rgba(231,248,252,.85), transparent 70%)' }} initial={{ opacity: 0.65, x: -18 }} whileInView={{ opacity: 0, x: 18 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.85, ease: 'easeOut' }} />}
        {canPlay && <button type="button" onClick={() => setPaused(p => !p)} className="absolute bottom-3 right-3 min-h-11 rounded-full bg-slate-950/90 px-4 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{paused ? 'Přehrát video' : 'Pozastavit video'}</button>}
      </div>
      <motion.div initial={reduced ? false : { opacity: 0, y: 20, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduced ? 0 : 0.55 }} className="max-w-xl">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">{scene.title}</h2>
        {scene.text && <p className="mt-5 text-base leading-relaxed text-slate-700 md:text-lg">{scene.text}</p>}
      </motion.div>
    </section>
  );
}
export default function PdVideoStory({ scenes = [] }) {
  const reduced = useReducedMotion();
  const verified = scenes.filter(s => s.approved === true && s.id && s.title && s.src && s.poster);
  if (!verified.length) return null;
  return <div className="mx-auto max-w-7xl px-6">{verified.map(scene => <VideoScene key={scene.id} scene={scene} reduced={reduced} />)}</div>;
}
