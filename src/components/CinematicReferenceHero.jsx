import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence, motion, useReducedMotion, useScroll, useTransform,
} from 'framer-motion';
import {
  ArrowDown, ArrowLeft, Pause, Play, Share2, Volume2, VolumeX,
} from 'lucide-react';
import { HERO_VISIBLE_LIMIT, pickHeroVideoCandidates, shouldSkipMicroHeroClip } from '@/lib/hero-video-sequences';
import { HERO_MOTION } from '@/lib/hero-motion-tokens';
import CinematicTextReveal from '@/components/home/new/CinematicTextReveal';

// Keep short but meaningful clips; reject only near-instant video fragments.
const SEQUENCE_MS = 9000;
const DISSOLVE_SECONDS = 0.7;

export default function CinematicReferenceHero({
  project, videos = [], description, isTechnicalVisual = false, title, badge, homeMode = false, homeScenes,
}) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const attemptedRef = useRef(new Set());
  const [excludedClips, setExcludedClips] = useState([]);
  const clips = useMemo(
    () => pickHeroVideoCandidates(videos).filter((url) => !excludedClips.includes(url)).slice(0, HERO_VISIBLE_LIMIT),
    [videos, excludedClips],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [readyClip, setReadyClip] = useState(null);
  const [muted, setMuted] = useState(true);
  const [audioByClip, setAudioByClip] = useState({});
  const [playing, setPlaying] = useState(true);
  const [inViewport, setInViewport] = useState(() => !homeMode || typeof IntersectionObserver === 'undefined');
  const [unavailable, setUnavailable] = useState(false);
  const hasVideo = clips.length > 0 && !reducedMotion && !unavailable;
  const activeClip = clips[activeIndex] || null;
  const shownHomeScene = homeMode ? homeScenes?.[hasVideo ? (readyClip || activeClip) : clips[0]] : null;
  const visibleBadge = shownHomeScene?.label || badge;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollDarkening = useTransform(scrollYProgress, [0, 1], [0, 0.76]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.88, 0.1]);
  const headlineRise = useTransform(scrollYProgress, [0, 1], [0, -HERO_MOTION.scrollRisePx]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting && (!homeMode || entry.intersectionRatio >= 0.08)),
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [homeMode]);

  // Pause decoding when the hero leaves the viewport or the tab is hidden.
  const [tabVisible, setTabVisible] = useState(true);
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    onVisibility();
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!hasVideo || !videoRef.current) return undefined;
    const node = videoRef.current;
    let active = true;
    if (!playing || !inViewport || !tabVisible) {
      node.pause();
    } else {
      node.play().catch((error) => {
        if (active && error?.name !== 'AbortError') setPlaying(false);
      });
    }
    return homeMode ? () => { active = false; node.pause(); } : undefined;
  }, [activeClip, hasVideo, playing, inViewport, tabVisible, homeMode]);

  // A clip can be shorter than the default sequence. onEnded advances early;
  // the timeout bounds longer clips, keeping the storytelling rhythm consistent.
  useEffect(() => {
    if (!hasVideo || clips.length < 2 || !playing || !inViewport || !tabVisible) return undefined;
    const timer = window.setTimeout(
      () => setActiveIndex((i) => (i + 1) % clips.length),
      SEQUENCE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [activeIndex, clips.length, hasVideo, playing, inViewport, tabVisible]);

  const skipMicroClip = (url) => {
    setExcludedClips((previous) => previous.includes(url) ? previous : [...previous, url]);
    // The following clip shifts into the same index after removal.
    setActiveIndex((i) => i >= clips.length - 1 ? 0 : i);
  };

  const nextScene = () => {
    if (clips.length > 1) setActiveIndex((i) => (i + 1) % clips.length);
    else if (videoRef.current) {
      videoRef.current.currentTime = 0;
      if (playing) videoRef.current.play().catch(() => setPlaying(false));
    }
  };

  const togglePlayback = () => {
    if (!hasVideo || (homeMode && (!inViewport || !tabVisible))) return;
    if (playing) {
      videoRef.current?.pause();
      setPlaying(false);
    } else {
      videoRef.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  const shareReference = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: project.name, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).catch(() => {});
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label={homeMode ? 'Úvodní prezentace MLŽIDLA.cz – skutečné realizace' : `Úvod realizace ${project.name}`}
      className={`relative isolate overflow-hidden bg-[#061f2b] text-white ${homeMode ? "mlz-home-cinematic" : "h-[100svh] min-h-[620px] max-h-[1050px]"}`}
      data-reference-cinematic-hero
    >
      {/* A photo is the fallback only. A video-first visit should not flash a
          mismatched still photo before the actual opening scene is decoded. */}
      {project.image_url && (!hasVideo || (homeMode ? readyClip === null : !playing && readyClip !== activeClip)) && (
        <img
          src={project.image_url}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          style={homeMode ? { objectPosition: homeScenes?.[clips[0]]?.position } : undefined}
          className={`absolute inset-0 h-full w-full ${isTechnicalVisual ? 'object-contain' : 'object-cover'}`}
        />
      )}

      {/* Each video is a full-bleed background layer, not an embedded player. */}
      <AnimatePresence initial={false}>
        {hasVideo && activeClip && (
          <motion.video
            key={activeClip}
            ref={videoRef}
            src={activeClip}
            autoPlay={!homeMode}
            muted={muted}
            playsInline
            preload="metadata"
            loop={clips.length === 1}
            initial={{ opacity: 0, scale: 1.025 }}
            animate={{ opacity: readyClip === activeClip ? 1 : 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: DISSOLVE_SECONDS, ease: 'easeInOut' }, scale: { duration: 8, ease: 'linear' } }}
            onPlay={() => { attemptedRef.current.clear(); }}
            onLoadedMetadata={(event) => {
              const media = event.currentTarget;
              if (homeMode) {
                const audio = typeof media.mozHasAudio === 'boolean' ? media.mozHasAudio
                  : media.audioTracks && typeof media.audioTracks.length === 'number' ? media.audioTracks.length > 0
                  : null;
                if (audio !== null) setAudioByClip(previous => ({ ...previous, [activeClip]: audio }));
              }
              if (shouldSkipMicroHeroClip(media.duration)) skipMicroClip(activeClip);
            }}
            onLoadedData={(event) => {
              if (!shouldSkipMicroHeroClip(event.currentTarget.duration)) setReadyClip(activeClip);
            }}
            onEnded={nextScene}
            onError={() => {
              attemptedRef.current.add(activeClip);
              if (attemptedRef.current.size >= clips.length) setUnavailable(true);
              else if (clips.length > 1) nextScene();
              else setUnavailable(true);
            }}
            style={homeMode ? { objectPosition: homeScenes?.[activeClip]?.position } : undefined}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041c28]/90 via-[#041c28]/45 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041c28]/90 via-[#041c28]/10 to-[#041c28]/25" />
      <motion.div
        style={{ opacity: scrollDarkening }}
        className="pointer-events-none absolute inset-0 bg-[#041c28]"
        aria-hidden="true"
      />

      <div className={`relative mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-5 sm:px-8 lg:px-10 ${homeMode ? "mlz-home-cinematic-inner" : "pb-7 pt-24 lg:pb-12 lg:pt-32"}`}>
        {!homeMode && <Link
          to="/reference"
          className="inline-flex w-fit min-h-11 items-center gap-2 text-sm text-white/85 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Všechny realizace
        </Link>}

        <motion.div style={{ opacity: reducedMotion ? 1 : headlineOpacity, y: reducedMotion ? 0 : headlineRise }} className={homeMode ? "max-w-[900px] pb-2" : "max-w-[900px] pb-8"}>
          <div>
          <motion.div className="mb-4 flex flex-wrap items-center gap-3"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-[11px] font-semibold uppercase tracking-[.23em] text-cyan-200 sm:text-xs">
              {homeMode ? 'MLŽIDLA® / REALIZACE / BY HOLMTEC' : 'MLŽIDLA® / REFERENCE / BY HOLMTEC'}
            </p>
            {visibleBadge && (
              <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                {visibleBadge}
              </span>
            )}
          </motion.div>
          <CinematicTextReveal
            text={title || project.name}
            className={`font-heading font-bold leading-[1.06] tracking-tight drop-shadow-lg ${homeMode ? "darwin-cinematic-title text-3xl sm:text-5xl lg:text-6xl" : "text-4xl sm:text-6xl lg:text-[4.75rem]"}`}
          />
          <motion.p
            className={`max-w-2xl leading-relaxed text-white/85 ${homeMode ? "mt-3 text-sm sm:text-base" : "mt-6 text-base sm:text-lg"}`}
            initial={reducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: reducedMotion ? 0 : HERO_MOTION.descriptionDurationSeconds, delay: reducedMotion ? 0 : HERO_MOTION.descriptionDelaySeconds, ease: [0.22, 1, 0.36, 1] }}
          >
            {description}
          </motion.p>
          {homeMode && <div className="darwin-hero-actions"><Link className="darwin-hero-cta" to="/poptavka">Rychlá poptávka <span aria-hidden="true">↗</span></Link><Link className="darwin-hero-cta darwin-hero-cta--outline" to="/katalog-mlzitek">Prohlédnout katalog</Link></div>}
          {isTechnicalVisual && (
            <span className="mt-4 inline-flex bg-black/55 px-4 py-2 text-xs">
              Technický podklad · nejde o fotografii realizace
            </span>
          )}
          </div>
        </motion.div>

        <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-4 text-xs sm:text-sm ${homeMode ? 'mlz-home-cinematic-actions' : ''}`}>
          {homeMode ? <Link to={shownHomeScene?.href || "/blog/zoo-praha-mlzitka-sest-nerezovych-soch"} className="inline-flex min-h-11 items-center gap-3 hover:text-cyan-200"><ArrowDown size={18} aria-hidden="true" /> Prozkoumat realizaci</Link> : <a href="#reference-story" className="inline-flex min-h-11 items-center gap-3 hover:text-cyan-200"><ArrowDown size={18} aria-hidden="true" /> Prozkoumat projekt</a>}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Ovládání videa realizace">
            {hasVideo && (
              <>
                {clips.length > 1 && (
                  <div className="hidden items-center gap-1.5 sm:flex" aria-label={`Záběr ${activeIndex + 1} z ${clips.length}`}>
                    {clips.map((clip, index) => (
                      <span
                        key={clip}
                        className={`h-[3px] rounded-full transition-all duration-500 ${index === activeIndex ? 'w-9 bg-white' : 'w-3 bg-white/40'}`}
                      />
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={togglePlayback}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/35 bg-black/30 backdrop-blur-sm"
                  aria-label={playing ? 'Pozastavit záběry' : 'Přehrát záběry'}
                >
                  {playing ? <Pause size={17} /> : <Play size={17} />}
                </button>
                {(!homeMode || audioByClip[activeClip] !== false) && <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 bg-black/30 px-4 backdrop-blur-sm"
                >
                  {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                  {muted ? 'Zapnout zvuk' : 'Vypnout zvuk'}
                </button>}
                {clips.length > 1 && (
                  <button
                    type="button"
                    onClick={nextScene}
                    className="min-h-11 rounded-full border border-white/35 bg-black/30 px-4 backdrop-blur-sm"
                    aria-label="Zobrazit další záběr"
                  >
                    Další záběr
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              onClick={shareReference}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 bg-black/30 px-4 backdrop-blur-sm"
            >
              <Share2 size={16} aria-hidden="true" /> Sdílet
            </button>
          </div>
        </div>
      </div>
      {homeMode && !reducedMotion && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10" aria-hidden="true">
          <motion.div style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }} className="h-full w-full bg-cyan-300/85" />
        </div>
      )}
    </section>
  );
}