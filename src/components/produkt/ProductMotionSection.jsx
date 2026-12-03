import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { REFERENCE_MEDIA, MRAK_1414_MEDIA } from '@/lib/reference-media-r02';

export const isCinematicProduct = product => ['mlzitko-bendy', 'teepee'].includes(product?.slug);
const TEEPEE_POSTER = '/media/optimized/f0a31cb3f_08_teepee_brno_landscape.webp';
const TEEPEE_VISUAL = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/e0b2c8021_video_6ad2c825f10149d511fb9537.mp4';
function storyScenes(product) {
  if (product.slug === 'teepee') return [
    { src: product.video_url, poster: TEEPEE_POSTER, title: 'Osvěžení, které se přizpůsobí místu.', description: 'Samostojné a přenosné mlžítko TEEPEE. Po odpojení jej lze přesunout podle potřeb prostoru.', label: 'Produktové video' },
    { src: TEEPEE_VISUAL, poster: TEEPEE_POSTER, title: 'Letní akce. Festivaly. Městský život.', description: 'Dočasná mlžná zóna pro návštěvníky. Zatížení či přikotvení volíme podle podmínek místa.', label: 'AI videovizualizace' },
  ].filter(x => x.src);
  if (product.slug === 'mlzitko-bendy') return [
    { ...REFERENCE_MEDIA['6a71d1ff57598752eed27bfb'][0], title: 'Architektura, která osvěžuje.', description: 'BENDY na Valdštejnově náměstí v Jičíně.', label: 'Skutečná realizace · Jičín' },
    { ...REFERENCE_MEDIA['6ac7164f1b394c252d836779'][1], title: 'Jemná mlha v zeleni.', description: 'Charakteristický ohyb a mlha v zahradním prostoru.', label: 'Skutečná realizace · Nemojov' },
    { ...REFERENCE_MEDIA['6ac7164f1b394c252d836779'][3], title: 'Osvěžení až do večera.', description: 'BENDY v atmosféře večerní zahrady.', label: 'Skutečná realizace · Nemojov' },
  ];
  return [];
}
export function productVideoScenes(product) {
  const curated = {
    'mlzitko-bendy': [...REFERENCE_MEDIA['6a71d1ff57598752eed27bfb'], ...REFERENCE_MEDIA['6ac7164f1b394c252d836779']],
    'mlzny-mrak-1414': MRAK_1414_MEDIA,
    'mlzitko-mrak': REFERENCE_MEDIA['6a480e05664f948152611f5f'],
  }[product.slug] || [];
  const own = [product.motion_video_url, product.video_url].map(src => ({ src, title: product.name + ' v pohybu', poster: product.image_url }));
  const seen = new Set();
  return [...own, ...curated].filter(scene => typeof scene.src === 'string' && /\.(mp4|webm|mov|ogg)([?#]|$)/i.test(scene.src) && !seen.has(scene.src) && seen.add(scene.src)).slice(0, 4);
}

function VideoScene({ scene, index, total, product, cinematic }) {
  const root = useRef(null);
  const video = useRef(null);
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(true);
  const paused = useRef(false);
  const autoStarted = useRef(false);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, .5, 1], [20, 0, -20]);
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
      if (!document.hidden && !reduced && !navigator.connection?.saveData && rect && rect.top < innerHeight * .8 && rect.bottom > innerHeight * .2 && node.muted && !paused.current && (cinematic || !autoStarted.current)) { autoStarted.current = true; node.play().catch(() => {}); }
      else if (document.hidden || !rect || rect.top >= innerHeight || rect.bottom <= 0) node.pause();
    };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(play, { threshold: [0, .35, .65] }) : null;
    if (observer) observer.observe(root.current);
    document.addEventListener('visibilitychange', play);
    play();
    return () => { observer?.disconnect(); document.removeEventListener('visibilitychange', play); node.pause(); };
  }, [entered, failed, reduced, cinematic]);
  return <article ref={root} className={'relative isolate overflow-hidden bg-[#071A2A] '+(cinematic ? 'min-h-[65svh] sm:min-h-[82svh]' : 'min-h-[420px] sm:min-h-[560px] lg:min-h-[70svh]')}>
    <motion.div style={reduced ? undefined : { scale }} className="absolute inset-0">{scene.poster && <img src={scene.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
    {entered && !failed && <video ref={video} src={scene.src} poster={scene.poster} muted={muted} playsInline loop controls={!cinematic} preload="metadata" onError={() => setFailed(true)}
      aria-label={scene.title} className="absolute inset-0 h-full w-full object-cover object-center" />}</motion.div>
    <div aria-hidden="true" className={cinematic ? "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071A2A]/65 via-transparent to-[#071A2A]/95" : "hidden"} /><div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A2A]/80 to-transparent px-5 pb-16 pt-16 sm:px-8"><motion.div style={reduced ? undefined : { opacity, y }} className="mx-auto max-w-7xl"><p className="font-mono text-xs font-bold tracking-widest text-cyan-100">{index + 1} / {total}{scene.label ? " · " + scene.label : ""}</p><h3 className="mt-2 max-w-2xl text-2xl font-bold text-white sm:text-4xl">{scene.title}</h3>{scene.description && <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{scene.description}</p>}</motion.div></div>
    {cinematic && entered && !failed && <div className="absolute right-4 top-5 z-10 flex gap-2 sm:right-8"><button type="button" onClick={() => { const node = video.current; if (!node) return; if (node.paused) { paused.current = false; node.play().catch(() => {}); } else { paused.current = true; node.pause(); } }} className="rounded-full border border-white/40 bg-[#071A2A]/80 px-4 py-2 text-sm text-white">Přehrát / pozastavit</button><button type="button" onClick={() => { if (video.current) { video.current.muted = !muted; setMuted(!muted); } }} className="rounded-full border border-white/40 bg-[#071A2A]/80 px-4 py-2 text-sm text-white">{muted ? 'Zapnout zvuk' : 'Vypnout zvuk'}</button></div>}
    {failed && <p className="relative z-10 p-4 text-white">Video nyní není dostupné.</p>}
    <span className="sr-only">{product.name}</span>
  </article>;
}

export default function ProductMotionSection({ product }) {
  const cinematic = isCinematicProduct(product);
  const scenes = cinematic ? storyScenes(product) : productVideoScenes(product);
  if (!scenes.length) return null;
  return <section id="mlzeni-v-pohybu" className="scroll-mt-36 bg-[#071A2A] text-white">
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
      <p className="text-sm font-bold uppercase tracking-widest text-cyan-200">Prohlédněte si produkt</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-5xl">{product.name} v pohybu</h2>
      <p className="mt-3 max-w-2xl text-white/85">{product.slug === 'teepee' ? 'Produktové záběry a označená videovizualizace.' : 'Skutečné záběry a produktové ukázky.'}</p>
    </div>
    {scenes.map((scene, index) => <VideoScene key={scene.src} scene={scene} index={index} total={scenes.length} product={product} cinematic={cinematic} />)}
  </section>;
}
