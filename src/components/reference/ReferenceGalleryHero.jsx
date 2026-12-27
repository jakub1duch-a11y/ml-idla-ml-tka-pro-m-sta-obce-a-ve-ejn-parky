import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { nextPlayableScene } from '@/lib/reference-media-r02';

export default function ReferenceGalleryHero({ title, description, location, scenes = [], storyAnchor = 'reference-story', id }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [active, setActive] = useState(0);
  const [autoAllowed, setAutoAllowed] = useState(false);
  const [intent, setIntent] = useState(null);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const scene = scenes[active];
  const canPlay = Boolean(scene?.src);
  const still = usePresentationStill();
  const wantsPlay = !still && autoAllowed;
  const shouldPlay = canPlay && wantsPlay && visible && tabVisible && !error;
  const canLoad = canPlay && wantsPlay && !error;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setAutoAllowed(!preference.matches && !navigator.connection?.saveData);
    const updateTab = () => setTabVisible(!document.hidden);
    updatePreference();
    updateTab();
    preference.addEventListener?.('change', updatePreference);
    navigator.connection?.addEventListener?.('change', updatePreference);
    document.addEventListener('visibilitychange', updateTab);
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 })
      : null;
    if (observer && sectionRef.current) observer.observe(sectionRef.current);
    else setVisible(true);
    return () => {
      observer?.disconnect();
      preference.removeEventListener?.('change', updatePreference);
      navigator.connection?.removeEventListener?.('change', updatePreference);
      document.removeEventListener('visibilitychange', updateTab);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [shouldPlay, scene?.src, canLoad]);

  const select = (index) => {
    if (!scenes.length) return;
    const next = (index + scenes.length) % scenes.length;
    if (next === active) return;
    videoRef.current?.pause();
    setPlaying(false);
    setError(false);
    setActive(next);
  };

  const togglePlayback = () => {
    if (playing) {
      setIntent(false);
      videoRef.current?.pause();
    } else {
      setError(false);
      setIntent(true);
      videoRef.current?.play().catch(() => setPlaying(false));
    }
  };

  const onEnded = () => {
    // Keep motion opt-in for reduced-motion and data-saving visitors.
    if (!autoAllowed) {
      setIntent(false);
      setPlaying(false);
      return;
    }
    const next = nextPlayableScene(scenes, active);
    const first = scenes.findIndex((item) => Boolean(item.src));
    if (next !== null) select(next);
    else if (first >= 0 && first !== active) select(first);
    else if (shouldPlay && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => setPlaying(false));
    }
  };

  return (
    <section ref={sectionRef} id={id} data-no-scroll-motion data-reference-background-hero
      className="relative isolate overflow-hidden bg-[#051f2b] text-white"
      aria-label={'Úvod realizace – ' + title}>
      {scene?.poster && <img src={scene.poster} alt="" fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center" />}
      {canLoad && (
        <video key={scene.src} ref={videoRef} src={scene.src} poster={scene.poster} muted playsInline
          preload="metadata" aria-hidden="true" tabIndex={-1}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={onEnded}
          onError={() => { setError(true); setPlaying(false); }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center" />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03151f]/95 via-[#03151f]/60 to-[#03151f]/25" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03151f]/95 via-transparent to-[#03151f]/55" />

      <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col px-5 pb-7 pt-24 sm:px-8 sm:pb-10 lg:min-h-[86svh] lg:px-10 lg:pt-28">
        <Link to="/reference" className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-white hover:underline">
          <ArrowLeft size={17} aria-hidden="true" /> Všechny realizace
        </Link>
        <header className="mt-auto max-w-4xl pb-6 pt-16 sm:pb-10 lg:pt-24">
          <p className="text-sm font-bold tracking-wide text-cyan-200">{location || 'MLŽIDLA / Realizace'}</p>
          <h1 className="mt-4 break-words font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/95 sm:text-lg sm:leading-8">{description}</p>
          <a href={'#' + storyAnchor} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline underline-offset-4">
            Prozkoumat realizaci <ArrowDown size={17} aria-hidden="true" />
          </a>
        </header>

      </div>
    </section>
  );
}
