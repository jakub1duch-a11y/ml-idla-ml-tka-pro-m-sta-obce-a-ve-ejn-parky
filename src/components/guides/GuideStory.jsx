import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FilmClip from '@/components/common/FilmClip';
import { GUIDE_CHAPTERS, GUIDE_HERO } from '@/components/guides/guideChapters';
import '@/styles/guide-story.css';

function GuideLink({ link }) {
  const content = <>{link.label} <ArrowRight size={16} aria-hidden="true" /></>;
  return link.to ? <Link className="gs-link" to={link.to}>{content}</Link> : <a className="gs-link" href={link.href}>{content}</a>;
}

// Příběhový obrazový průvodce: pět kapitol se skutečnými záběry, jeden řadič pohybu.
export default function GuideStory() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('[data-film-cam]').forEach((node) => gsap.fromTo(node, { scale: 1 }, { scale: 1.14, ease: 'none', scrollTrigger: { trigger: node.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.8 } }));
        gsap.utils.toArray('[data-gs-drift]').forEach((node) => gsap.fromTo(node, { yPercent: 14 }, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: node.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.8 } }));
        gsap.utils.toArray('[data-gs-copy]').forEach((node) => gsap.from(node, { autoAlpha: 0, y: 36, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: node, start: 'top 82%', once: true } }));
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="gs" data-no-scroll-motion>
      <section className="gs-hero" aria-labelledby="gs-title">
        <FilmClip className="gs-hero-film" cam eager video={GUIDE_HERO.video} poster={GUIDE_HERO.poster} alt={GUIDE_HERO.alt} caption={GUIDE_HERO.caption} />
        <div className="gs-hero-shade" aria-hidden="true" />
        <div className="gs-hero-copy">
          <p className="gs-kicker">Obrazový průvodce</p>
          <h1 id="gs-title">Od tvaru po zimu. Názorně.</h1>
          <p>Pět krátkých kapitol o tom, jak mlžítko vybrat, jak funguje a co potřebuje.</p>
          <nav className="gs-nav" aria-label="Kapitoly průvodce">
            {GUIDE_CHAPTERS.map((chapter, index) => <a key={chapter.id} href={'#' + chapter.id}><span>0{index + 1}</span>{chapter.label}</a>)}
          </nav>
        </div>
      </section>

      {GUIDE_CHAPTERS.map((chapter, index) => (
        <section key={chapter.id} id={chapter.id} className={'gs-chapter' + (index % 2 ? ' gs-flip' : '') + (chapter.id === 'zima' ? ' gs-winter' : '')} aria-labelledby={'gs-' + chapter.id}>
          <div className="gs-media">
            <FilmClip className="gs-main" cam {...chapter.media[0]} />
            {chapter.media[1] && <div className="gs-second" data-gs-drift><FilmClip {...chapter.media[1]} /></div>}
          </div>
          <div className="gs-copy" data-gs-copy>
            <p className="gs-kicker">Kapitola 0{index + 1}</p>
            <h2 id={'gs-' + chapter.id}>{chapter.title}</h2>
            <p>{chapter.text}</p>
            <div className="gs-links">{chapter.links.map((link) => <GuideLink key={link.label} link={link} />)}</div>
          </div>
        </section>
      ))}

      <section className="gs-end" aria-labelledby="gs-end-title">
        <p className="gs-kicker">Další krok</p>
        <h2 id="gs-end-title">Teď vaše místo.</h2>
        <p>Připravte krátké zadání nebo rovnou pošlete poptávku s fotografií.</p>
        <div className="gs-links">
          <Link className="ds-btn-primary-dark gs-cta" to="/poptavka">Navrhnout řešení pro mé místo <ArrowRight size={18} aria-hidden="true" /></Link>
          <GuideLink link={{ to: '/planovani-projektu', label: 'Plán projektu' }} />
        </div>
      </section>
    </div>
  );
}