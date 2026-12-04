
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { BENDY60_MASTER, BENDY60_MEDIA } from '@/lib/bendy60Hero';
import './MlzidlaMotionCards.css';

const assets = {
  "bendy-jicin": {
    "video": "https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/dfa821513ac5011bfc300f714f39ed56_bendy-jicin.mp4",
    "poster": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1d959eab8d30ee3de375a76ebfcb5d45_bendy-jicin.webp"
  },
  "zoo-praha": {
    "video": "https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/30f0f0486b2cc11d067c0368368971e4_zoo-praha.mp4",
    "poster": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/f9e941ba524b11912428aac2ff96ab1b_zoo-praha.webp"
  },
  "mrak-vyroba": {
    "video": "https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/7341dc295a5d43b782bf07b285cbc568_mrak-vyroba.mp4",
    "poster": "https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/4fa75fe85950b0e74f8f4404e314e821_mrak-vyroba.webp"
  }
};
const bendy = {
  key: 'bendy-jicin', badge: '01 / JIČÍN', name: 'BENDY v provozu',
  heading: 'Jeden oblouk. Jemná mlha.',
  copy: 'Čistá nerezová křivka, která vynikne i bez mlhy. Podívejte se, jak BENDY 76 vypadá v provozu na jičínském náměstí.',
  href: '/produkt/mlzitko-bendy', link: 'Detail BENDY', alt: 'Mlžítko BENDY 76 v provozu na náměstí v Jičíně'
};
const zoo = {
  key: 'zoo-praha', badge: '02 / ZOO PRAHA', name: 'ZOO Praha',
  heading: 'Osvěžení uprostřed zeleně.',
  copy: 'Nerezová mlžítka v pražské zoo. V originálním záběru uvidíte, jak se jemná mlha rozptyluje v návštěvnickém prostoru.',
  href: '/reference/6a42491409abbf575447aaeb', link: 'Realizace ZOO Praha', alt: 'Nerezové mlžítko a skutečná mlha v areálu ZOO Praha', portrait: true
};
const workshop = {
  key: 'mrak-vyroba', badge: '03 / HOLMTEC', name: 'MRAK ve výrobě',
  heading: 'Tvar vzniká v naší dílně.',
  copy: 'Krátký pohled na výrobu MRAKU. Nerezová silueta se skládá a svařuje ve vlastní dílně HolmTec.',
  href: '/produkt/mlzitko-mrak', link: 'Detail MRAKU', alt: 'Pracovník při svařování nerezového mlžítka MRAK v dílně HolmTec', portrait: true
};
const homeCards = [bendy, zoo, workshop];
const bendyGallery = {
  ...bendy, badge: '01 / DESIGN', name: 'Tvar BENDY',
  heading: 'Jeden čistý oblouk.',
  copy: 'Prohlédněte si tvar mlžítka ve studiu. V dalším kroku uvidíte stejnou produktovou řadu v reálném veřejném prostoru.',
  still: true, poster: BENDY60_MASTER, alt: 'Studiový náhled BENDY s charakteristickým obloukem',
  href: '/poptavka', link: 'Nezávazná poptávka', portrait: true
};
const bendyCards = [bendyGallery, {
  ...bendyGallery, key: 'bendy60', badge: '02 / BENDY 60', name: 'BENDY 60 v provozu',
  heading: 'Jemná mlha v pohybu.', copy: 'Podívejte se na ověřený provozní záběr BENDY 60, bez digitálně přidané mlhy.',
  still: false, poster: BENDY60_MEDIA.desktop.poster, portrait: false, alt: 'Ověřené video BENDY 60 v provozu'
}, {
  ...bendy, badge: '03 / BENDY 76 V JIČÍNĚ', name: 'Reference v Jičíně', href: '/poptavka', link: 'Nezávazná poptávka'
}];

export default function MlzidlaMotionCards({ mode = 'home' }) {
  const product = mode === 'bendy';
  const cards = product ? bendyCards : homeCards;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef(null);
  const video = useRef(null);
  const current = cards[index] || cards[0];
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, .45, 1], [10, 0, -10]);
  const [smallScreen, setSmallScreen] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const q = window.matchMedia('(max-width: 680px)');
    const update = () => setSmallScreen(q.matches);
    update();
    q.addEventListener?.('change', update);
    return () => q.removeEventListener?.('change', update);
  }, []);
  const media = current.key === 'bendy60' ? BENDY60_MEDIA[smallScreen ? 'mobile' : 'desktop'] : assets[current.key];
  const titleId = product ? 'bendy-motion-title' : 'mlz-motion-title';
  const panelId = product ? 'bendy-motion-panel' : 'mlz-motion-panel';
  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: '0px 0px -24px 0px', threshold: .12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (playing && video.current) video.current.play().catch(() => {});
  }, [playing, index]);

  function select(next) {
    if (next === index) return;
    if (video.current) video.current.pause();
    setDirection(next > index ? 'next' : 'previous');
    setPlaying(false); setFailed(false); setIndex(next);
  }
  return (
    <section className="mlz-motion" ref={root} aria-labelledby={titleId} data-enter={visible ? 'yes' : 'pending'}>
      <div className="mlz-motion__inner">
        <header className="mlz-motion__heading">
          <span className="mlz-motion__eyebrow">{product ? 'Detail produktu / BENDY' : 'Design / realizace / výroba'}</span>
          <h2 id={titleId}>{product ? 'BENDY zblízka i v provozu' : 'Jak mlžítka vypadají naživo'}</h2>
          <p>{product ? 'Studiový náhled BENDY 60, ukázka v provozu a skutečná realizace BENDY 76 v Jičíně.' : 'Podívejte se na jeden detail, jednu realizaci nebo krátký záběr z vlastní dílny.'}</p>
        </header>
        <div className="mlz-motion__steps" role="group" aria-label="Vybrat záběr">
          {cards.map((entry, n) => <button key={entry.name} type="button" aria-controls={panelId} aria-pressed={n === index} onClick={() => select(n)}>
            <span aria-hidden="true">0{n + 1}</span> {entry.name}
          </button>)}
        </div>
        <div id={panelId} className="mlz-motion__viewport">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.article key={current.name} className="mlz-motion__card"
            custom={direction}
            variants={reduce ? {} : {
              from: dir => ({ x: dir === 'next' ? 45 : -45, opacity: .35 }),
              active: { x: 0, opacity: 1 },
              out: dir => ({ x: dir === 'next' ? -40 : 40, opacity: 0 })
            }}
            initial="from" animate="active" exit="out" transition={{ duration: reduce ? 0 : .23, ease: [.22,.74,.27,.99] }}>
            <div className="mlz-motion__copy">
              <span className="mlz-motion__badge">{current.badge}</span>
              <h3>{current.heading}</h3>
              <p>{current.copy}</p>
              <a href={current.href}>{current.link}<span aria-hidden="true"> ↗</span></a>
            </div>
            <motion.div className="mlz-motion__media" data-format={current.portrait || (current.key === 'bendy60' && smallScreen) ? 'portrait' : 'landscape'} style={!reduce && visible && !playing ? { y: drift } : undefined}>
              {playing && !failed ? <video key={current.key} ref={video} src={media.video} poster={media.poster} muted playsInline controls preload="metadata" aria-label={current.alt} onError={() => setFailed(true)} /> : <>
                <img src={current.key === 'bendy60' ? media.poster : current.poster || media.poster} alt={current.alt} decoding="async" loading="lazy" />
                {!current.still && !failed && <button type="button" className="mlz-motion__play" onClick={() => setPlaying(true)}><span aria-hidden="true">▶</span> Přehrát video</button>}
                {failed && <a className="mlz-motion__play" href={media.video}>Otevřít video</a>}
              </>}
            </motion.div>
          </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
