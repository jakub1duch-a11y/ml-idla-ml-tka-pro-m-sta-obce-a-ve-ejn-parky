import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { REFERENCE_MEDIA, MRAK_1414_MEDIA } from '@/lib/reference-media-r02';

export function productVideoScenes(product) {
  const curated = {
    'mlzitko-bendy': [...REFERENCE_MEDIA['6a71d1ff57598752eed27bfb'], ...REFERENCE_MEDIA['6ac7164f1b394c252d836779']],
    'mlzny-mrak-1414': MRAK_1414_MEDIA,
    'mlzitko-mrak': REFERENCE_MEDIA['6a480e05664f948152611f5f'],
  }[product.slug] || [];
  const own = [product.motion_video_url, product.video_url].map(src => ({ src, title: product.name + ' v pohybu', poster: product.image_url }));
  const seen = new Set();
  return [...own, ...curated].filter(scene => typeof scene.src === 'string' && /\\.(mp4|webm|mov|ogg)([?#]|$)/i.test(scene.src) && !seen.has(scene.src) && seen.add(scene.src)).slice(0, 4);
}

function VideoScene({ scene, index, total, product }) {
  const root = useRef(null);
  const video = useRef(null);
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [failed, setFailed] = useState(false);
  const autoStarted = useRef(false);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -24]);
  const opacity = useTransform(scrollYProgress, [0, .22, .78, 1], [.72, 1, 1, .72]);
  const scale = useTransform(scrollYProgress, [0, .5, 1], [1.035, 1, 1.035]);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { setEntered(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setEntered(true);
      else video.current?.pause();
    }, { threshold: .12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!entered || failed || !video.current) return;
    const node = video.current;
    const play = () => {
      const rect = root.current?.getBoundingClientRect();
      if (!document.hidden && !reduced && !navigator.connection?.saveData && rect && rect.top < innerHeight * .8 && rect.bottom > innerHeight * .2 && node.muted && !autoStarted.current) { autoStarted.current = true; node.play().catch(() => {}); }
      else if (document.hidden || !rect || rect.top >= innerHeight || rect.bottom <= 0) node.pause();
    };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(play, { threshold: [0, .35, .65] }) : null;
    if (observer) observer.observe(root.current);
    document.addEventListener('visibilitychange', play);
    play();
    return () => { observer?.disconnect(); document.removeEventListener('visibilitychange', play); node.pause(); };
  }, [entered, failed, reduced]);
  return <article ref={root} className="relative isolate min-h-[420px] overflow-hidden bg-[#071A2A] sm:min-h-[560px] lg:min-h-[70svh]">
    <motion.div style={reduced ? undefined : { scale }} className="absolute inset-0">{scene.poster && <img src={scene.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
    {entered && !failed && <video ref={video} src={scene.src} poster={scene.poster} muted playsInline loop controls preload="metadata" onError={() => setFailed(true)}
      aria-label={scene.title} className="absolute inset-0 h-full w-full object-cover object-center" />}</motion.div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2A]/95 via-[#071A2A]/25 to-transparent" />
    <motion.div style={reduced ? undefined : { y, opacity }} className="pointer-events-none relative z-10 mx-auto flex min-h-[420px] max-w-7xl flex-col justify-end px-5 pb-20 pt-24 sm:min-h-[560px] sm:px-8 lg:min-h-[70svh] lg:px-10">
      <p className="font-mono text-sm font-bold tracking-widest text-cyan-200">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
      <h3 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">{scene.title}</h3>
      <p className="mt-3 max-w-xl text-white/90">Prohlédněte si tvar a vodní mlhu produktu {product.name}.</p>
      {failed && <p className="mt-2 text-sm text-white">Video nyní není dostupné.</p>}
    </motion.div>
  </article>;
}

export default function ProductMotionSection({ product }) {
  const scenes = productVideoScenes(product);
  if (!scenes.length) return null;
  return <section id="mlzeni-v-pohybu" className="scroll-mt-36 bg-[#071A2A] text-white">
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
      <p className="text-sm font-bold uppercase tracking-widest text-cyan-200">Prohlédněte si produkt</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-5xl">{product.name} v pohybu</h2>
      <p className="mt-3 max-w-2xl text-white/85">Posouvejte stránku a objevujte jednotlivé záběry. Video lze pozastavit nebo přehrát se zvukem.</p>
    </div>
    {scenes.map((scene, index) => <VideoScene key={scene.src} scene={scene} index={index} total={scenes.length} product={product} />)}
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10"><Link to={`/poptavka?produkt=${encodeURIComponent(product.slug)}`} className="inline-flex min-h-12 items-center rounded-full bg-cyan-100 px-6 py-3 font-bold text-[#071A2A]">Poptat tento produkt</Link></div>
  </section>;
}
