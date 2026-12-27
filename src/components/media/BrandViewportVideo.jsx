import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

const focusEvent = 'mlzidla:video-playing';
const frameStyle = { position: 'relative', overflow: 'hidden', borderRadius: 10, background: '#15252E', isolation: 'isolate' };
const videoStyle = { width: '100%', aspectRatio: '16 / 9', height: 'auto', display: 'block', objectFit: 'contain' };
const controlsStyle = { position: 'absolute', top: 8, right: 8, display: 'flex', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 5, maxWidth: 'calc(100% - 16px)' };
const buttonStyle = { minWidth: 44, minHeight: 44, display: 'inline-flex', alignItems: 'center', gap: 6, justifyContent: 'center', padding: '0 10px', borderRadius: 5, background: 'rgba(21,37,46,.92)', border: '1px solid rgba(255,255,255,.62)', color: '#fff', font: '700 .83rem/1.2 var(--font-body, system-ui, sans-serif)', cursor: 'pointer' };

export default function BrandViewportVideo({ src, poster, label = 'Video MLŽIDLA.cz', hasAudio = false, loop = true, descriptionId }) {
  const still = usePresentationStill();
  const box = useRef(null);
  const media = useRef(null);
  const manualPause = useRef(false);
  const cancelledByOther = useRef(false);
  const visible = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  function silence() {
    if (media.current?.muted === false) {
      media.current.muted = true;
      setMuted(true);
    }
  }

  function start(manual = false) {
    const v = media.current;
    if (!v || !src || (!manual && v.ended && !loop)) return;
    if (manual) {
      manualPause.current = false;
      cancelledByOther.current = false;
    }
    if (!v.getAttribute('src')) v.setAttribute('src', src);
    v.play()?.catch(() => { if (v.paused) setPlaying(false); });
  }

  useEffect(() => {
    const node = box.current;
    const v = media.current;
    if (!node || !v) return undefined;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saver = navigator.connection;
    const canPlay = () => !still && visible.current && !document.hidden && !motion.matches
      && !saver?.saveData && !manualPause.current && !cancelledByOther.current;
    const sync = () => {
      if (canPlay()) start();
      else {
        v.pause();
        silence();
      }
    };
    const closeOther = (evt) => {
      if (evt.detail !== v && !v.paused) {
        cancelledByOther.current = true;
        v.pause();
        silence();
      }
    };
    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([entry]) => {
      const now = !!entry?.isIntersecting && entry.intersectionRatio >= .55;
      if (!now) cancelledByOther.current = false;
      visible.current = now;
      sync();
    }, { threshold: [0, .55] }) : null;
    observer?.observe(node);
    window.addEventListener(focusEvent, closeOther);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener?.('change', sync);
    saver?.addEventListener?.('change', sync);
    return () => {
      observer?.disconnect();
      window.removeEventListener(focusEvent, closeOther);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener?.('change', sync);
      saver?.removeEventListener?.('change', sync);
      v.pause();
    };
  }, [src, loop, still]);

  function managePlayback() {
    const v = media.current;
    if (!v) return;
    if (!v.paused) {
      manualPause.current = true;
      v.pause();
      silence();
    } else start(true);
  }

  function manageSound() {
    const v = media.current;
    if (!v || !hasAudio) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) start(true);
  }

  return <div ref={box} style={frameStyle}>
    <video
      ref={media} style={failed ? { ...videoStyle, display: 'none' } : videoStyle} playsInline muted={muted} loop={loop}
      preload="none" poster={poster} aria-label={label} aria-describedby={descriptionId}
      onPlaying={(e) => {
        setPlaying(true);
        window.dispatchEvent(new CustomEvent(focusEvent, { detail: e.currentTarget }));
      }}
      onPause={() => setPlaying(false)}
      onEnded={() => setPlaying(false)}
      onError={() => { setFailed(true); setPlaying(false); }}
    />
    {failed && poster && <img src={poster} alt={label} style={videoStyle}/> }
    {!failed && hasAudio && <div style={{...controlsStyle,position:"static"}} role="group" aria-label="Ovládání videa">
      <button type="button" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={buttonStyle}
        onClick={managePlayback} aria-label={playing ? 'Pozastavit video' : 'Přehrát video'}>
        {playing ? <Pause size={17} aria-hidden="true"/> : <Play size={17} aria-hidden="true"/>}
      </button>
      {hasAudio && <button type="button" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={buttonStyle}
        onClick={manageSound} aria-label={muted ? 'Zapnout zvuk' : 'Ztlumit zvuk'}>
        {muted ? <VolumeX size={17} aria-hidden="true"/> : <Volume2 size={17} aria-hidden="true"/>}
        <span>{muted ? 'Zapnout zvuk' : 'Ztlumit'}</span>
      </button>}
    </div>}
  </div>;
}
