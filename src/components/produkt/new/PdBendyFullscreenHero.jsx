import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PdBendyFullscreenHero.css';

import { BENDY60_MASTER as MASTER, BENDY60_MEDIA as MEDIA, getBendy60VideoMode } from '@/lib/bendy60Hero';

export default function PdBendyFullscreenHero({ product }) {
  const root = useRef(null);
  const video = useRef(null);
  const [mode, setMode] = useState(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [failedMode, setFailedMode] = useState(null);

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 767px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const update = () => {
      setMode(getBendy60VideoMode({ mobile: narrow.matches, reducedMotion: reduced.matches, saveData: connection?.saveData, effectiveType: connection?.effectiveType }));
    };
    update();
    narrow.addEventListener('change', update);
    reduced.addEventListener('change', update);
    connection?.addEventListener?.('change', update);
    return () => {
      narrow.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
      connection?.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    if (!root.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25), { threshold: [0, 0.25] });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  // Do not fetch video before the hero enters the viewport. Keep the frame after
  // the user scrolls away, but pause playback. Only one resolution is mounted.
  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => { if (visible) setHasEntered(true); }, [visible]);
  const canLoad = hasEntered && mode && failedMode !== mode;
  useEffect(() => {
    setHasFrame(false);
    setPlaying(false);
  }, [mode]);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (canLoad && visible && pageVisible && !paused) {
      node.play().catch(() => setPlaying(false));
    } else node.pause();
  }, [canLoad, mode, visible, pageVisible, paused]);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    if (!node.paused) {
      setPaused(true);
      node.pause();
    } else {
      setPaused(false);
      node.play().catch(() => setPlaying(false));
    }
  };

  return (
    <section ref={root} id="prehled" className="bendy-full-hero" aria-labelledby="bendy-hero-title">
      <picture className="bendy-full-hero__poster" aria-hidden="true">
        <source media="(max-width: 767px)" srcSet={MEDIA.mobile.poster} />
        <img src={MEDIA.desktop.poster} alt="" fetchPriority="high" loading="eager" decoding="async" />
      </picture>
      {canLoad && (
        <video key={mode} ref={video} src={MEDIA[mode].video} poster={MEDIA[mode].poster}
          className={`bendy-full-hero__video${hasFrame ? ' is-ready' : ''}`}
          muted playsInline loop preload="metadata" aria-hidden="true" tabIndex={-1}
          onPlaying={() => { setHasFrame(true); setPlaying(true); }}
          onPause={() => setPlaying(false)}
          onError={() => { setFailedMode(mode); setHasFrame(false); setPlaying(false); }} />
      )}
      <div className="bendy-full-hero__shade" aria-hidden="true" />
      <div className="bendy-full-hero__inner">
        <div className="bendy-full-hero__copy">
          <p className="bendy-full-hero__eyebrow"><span aria-hidden="true" /> Mlžítko · BENDY 60 ve skutečném provozu</p>
          <h1 id="bendy-hero-title">{product.name}</h1>
          <p className="bendy-full-hero__headline">Osvěžení v přirozeném oblouku.</p>
          <p className="bendy-full-hero__intro">Jemná vodní mlha a jednoduchý tvar pro zahrady i pobytové zóny. Zvolte provedení, které odpovídá vašemu prostoru.</p>
          <div className="bendy-full-actions">
            <Link className="bendy-full-cta bendy-full-cta--primary" to={`/poptavka?produkt=${encodeURIComponent(product.slug)}`}>Návrh a cena <ArrowRight size={18} aria-hidden="true" /></Link>
            <a className="bendy-full-cta bendy-full-cta--ghost" href="#parametry">Technické parametry <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      {canLoad && <button type="button" onClick={toggle} className="bendy-full-hero__play" aria-label={playing ? 'Pozastavit video BENDY 60' : 'Přehrát video BENDY 60'}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        <span>{playing ? 'Pozastavit' : 'Přehrát'}</span>
      </button>}
    </section>
  );
}

export function PdBendyFullSections() {
  return (
    <section className="bendy-full-story" aria-labelledby="bendy-shape-title">
      <div className="bendy-full-story__visual">
        <img src={MASTER} alt="Ověřený produktový obraz mlžítka BENDY s obloukovým vyústěním" loading="lazy" decoding="async" />
        <span>Ověřený produktový obraz · BENDY</span>
      </div>
      <div className="bendy-full-story__copy">
        <p className="bendy-full-story__eyebrow">BENDY / tvar a umístění</p>
        <h2 id="bendy-shape-title">Jeden výrazný oblouk. Přirozené místo pro mlhu.</h2>
        <p>Samostatné mlžítko s obloukovým vyústěním lze začlenit do zeleně, podél cesty nebo k místu odpočinku. Konkrétní umístění a připojení vody navrhneme podle podmínek na místě.</p>
        <div className="bendy-full-story__details">
          <div><strong>Zahrady a terasy</strong><span>Osvěžení v blízkosti posezení.</span></div>
          <div><strong>Parky a veřejný prostor</strong><span>Doplňující prvek pobytových zón.</span></div>
        </div>
        <a className="bendy-full-cta bendy-full-cta--blue" href="#instalace">Jak mlžítko připravit k instalaci <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
