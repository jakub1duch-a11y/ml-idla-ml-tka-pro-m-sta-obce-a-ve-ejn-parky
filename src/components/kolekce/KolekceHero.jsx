import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import '@/styles/catalog-video-hero.css';

const VIDEO = '/media/reference-videos/mrak-zahrada-hero.mp4';
const VIDEO_WEBM = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/c41b027eeb8240c87d7df0fa81ad858b_mrak-zahrada-hero.webm';
const POSTER = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/bfa8ae002_mlznymrak.jpg';

export default function KolekceHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [autoAllowed, setAutoAllowed] = useState(false);
  const [intent, setIntent] = useState('auto');
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  const wanted = intent === 'play' || (intent === 'auto' && autoAllowed);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const updateAuto = () => setAutoAllowed('IntersectionObserver' in window && !reduced.matches && !connection?.saveData &&
      !/^(slow-)?2g$/.test(connection?.effectiveType || ''));
    const onVisibility = () => setTabVisible(!document.hidden);
    updateAuto();
    reduced.addEventListener('change', updateAuto);
    connection?.addEventListener?.('change', updateAuto);
    document.addEventListener('visibilitychange', onVisibility);
    // Without an observer, keep a poster until the visitor chooses playback.
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.28), { threshold: [0, 0.28] }) : null;
    if (sectionRef.current) observer?.observe(sectionRef.current);
    const onPagePosition = () => {
      const r = sectionRef.current?.getBoundingClientRect();
      if (r) setVisible(r.bottom > 0 && r.top < window.innerHeight);
    };
    if (!observer) {
      window.addEventListener('scroll', onPagePosition, { passive: true });
      window.addEventListener('resize', onPagePosition);
      onPagePosition();
    }
    return () => {
      observer?.disconnect();
      reduced.removeEventListener('change', updateAuto);
      connection?.removeEventListener?.('change', updateAuto);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onPagePosition);
      window.removeEventListener('resize', onPagePosition);
    };
  }, []);

  useEffect(() => {
    if (visible && tabVisible && wanted && !failed) setArmed(true);
  }, [visible, tabVisible, wanted, failed]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (wanted && visible && tabVisible && !failed) video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [wanted, visible, tabVisible, failed, armed]);

  const toggle = () => {
    if (playing) { setIntent('pause'); return; }
    setIntent('play');
    if (visible && tabVisible && videoRef.current) videoRef.current.play().catch(() => setPlaying(false));
  };

  return <section ref={sectionRef} className="catalog-video-hero" aria-labelledby="catalog-hero-title">
    <div className="catalog-video-hero-media">
      <picture><source media="(max-width: 767px)" srcSet={POSTER} />
        <img src={POSTER} alt="Nerezový tvarový mlžicí prvek v zahradě s jemnou vodní mlhou" width="1280" height="720" fetchpriority="high" decoding="async" />
      </picture>
      {armed && !failed && <video ref={videoRef} poster={POSTER} muted loop playsInline preload="none"
        className={playing ? 'is-playing' : ''} aria-label="Ukázka mlžení v zahradním prostoru"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false); }}><source src={VIDEO_WEBM} type="video/webm"/><source src={VIDEO} type="video/mp4"/></video>}
      <div className="catalog-video-hero-shade" />
      {!failed && <button type="button" className="catalog-video-toggle" aria-label={playing ? 'Pozastavit video' : 'Přehrát video mlžení'} onClick={toggle}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}<span>{playing ? 'Pozastavit video' : 'Přehrát video'}</span>
      </button>}
    </div>
    <div className="catalog-video-hero-copy">
      <p className="catalog-video-hero-eyebrow">Katalog / MLŽIDLA®</p>
      <h1 id="catalog-hero-title">Katalog mlžítek, mlžných bran a mlhovišť</h1>
      <p className="catalog-video-hero-description">Prohlédněte si nerezová mlžítka pro města, obce, parky, hřiště, sportoviště i zahrady. Vyberte produktovou řadu nebo filtrujte podle prostoru a záměru.</p>
      <div className="catalog-video-hero-actions"><a href="#catalog">Přehled všech produktů <ArrowRight size={18} aria-hidden="true" /></a><Link to="/poptavka">Poradit s výběrem <ArrowRight size={18} aria-hidden="true" /></Link></div>
      <p className="catalog-video-hero-caption">Vodní mlha v pohybu · ukázka zahradní instalace</p>
    </div>
  </section>;
}