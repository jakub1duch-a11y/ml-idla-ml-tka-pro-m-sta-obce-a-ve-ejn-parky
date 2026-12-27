import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, CircleCheck, Pause, Play } from 'lucide-react';
import { getLine } from '@/lib/productFamilies';
import { CINEMATIC_STORIES } from '@/components/produkt/cinematic/cinematicStories';
import useCinematicScroll, { useCinematicVideos } from '@/components/produkt/cinematic/useCinematicScroll';
import '@/styles/product-cinematic.css';

export const hasCinematicStory = (slug) => Boolean(CINEMATIC_STORIES[slug]);

// Filmový úvod produktu: úvodní záběr s názvem a poptávkou, pak kapitoly řízené scrollem.
export default function ProductCinematicStory({ product, onInquiry, onConfigure }) {
  const root = useRef(null);
  const chapters = CINEMATIC_STORIES[product.slug];
  const features = [product.material, product.pressure, product.micron_size].filter(Boolean);
  const [paused, setPaused] = useState(false);
  const hasVideo = chapters.some((chapter) => chapter.video);
  useCinematicScroll(root);
  useCinematicVideos(root, paused);
  // Skutečný záběr se přehrává jen ve viditelné kapitole; jinak zůstává poster.
  const media = (chapter, index, props) => chapter.video
    ? <video data-pcine-video src={chapter.video} poster={chapter.image} aria-label={chapter.alt} muted loop playsInline preload="none" {...props} />
    : <img src={chapter.image} alt={chapter.alt || ''} loading={index ? 'lazy' : 'eager'} decoding="async" {...props} />;

  return (
    <section id="prehled" ref={root} className="pcine" style={{ '--pc-n': chapters.length }}>
      <div className="pcine-stage">
        {chapters.map((chapter, index) => {
          const split = chapter.layout === 'split';
          const camera = { 'data-pcine-cam': true, 'data-from': chapter.from, 'data-to': chapter.to, style: { transformOrigin: chapter.origin } };
          return (
            <div key={index} data-pcine-ch data-pcine-cut={chapter.cut ? '' : undefined} data-pcine-mobile-contain={chapter.mobileContain ? '' : undefined} data-no-scroll-motion className={`pcine-ch pcine-ch-${chapter.layout} pcine-tone-${chapter.tone || 'full'}${index % 2 ? '' : ' pcine-flip'}`}>
              {split
                ? <img className="pcine-bg" src={chapter.image} alt="" loading={index ? 'lazy' : 'eager'} decoding="async" />
                : media({ ...chapter, alt: '' }, index, { className: 'pcine-bg', fetchPriority: index || chapter.video ? undefined : 'high', ...camera })}
              <div className="pcine-shade" aria-hidden="true" />
              <div className="pcine-shell">
                {split && (
                  <figure className="pcine-frame">
                    <div style={{ '--pc-ratio': chapter.ratio }}>{media(chapter, index, camera)}</div>
                    <figcaption>{chapter.caption}</figcaption>
                  </figure>
                )}
                <div className="pcine-copy" data-pcine-copy>
                  {index === 0 ? (
                    <>
                      <p className="pcine-kicker">{getLine(product).label}</p>
                      <h1>{product.name}</h1>
                      {product.short_description && <p>{product.short_description}</p>}
                      {features.length > 0 && <ul className="pcine-features">{features.map((feature) => <li key={feature}><CircleCheck size={18} aria-hidden="true" /> {feature}</li>)}</ul>}
                      <div className="pcine-actions">
                        <button type="button" onClick={onInquiry} className="ds-btn-primary-dark">Poptat cenu mlžítka</button>
                        {onConfigure && <button type="button" onClick={onConfigure} className="pcine-link">Podrobná konfigurace</button>}
                        <a href="#parametry" className="pcine-link">Parametry</a>
                      </div>
                      <p className="pcine-scroll" aria-hidden="true"><ArrowDown size={16} /> Posouvejte a prohlédněte si tvar</p>
                    </>
                  ) : (
                    <>
                      <p className="pcine-kicker">{String(index + 1).padStart(2, '0')} / {chapter.kicker}</p>
                      <h2>{chapter.title}</h2>
                      <p>{chapter.text}</p>
                      {(chapter.cta || chapter.link) && (
                        <div className="pcine-actions">
                          {chapter.cta && <button type="button" onClick={onConfigure || onInquiry} className="ds-btn-primary-dark">{chapter.cta}</button>}
                          {chapter.link && <Link to={chapter.link.to} className="pcine-link">{chapter.link.label} <ArrowRight size={16} aria-hidden="true" /></Link>}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
              {!split && <span className="pcine-caption">{chapter.caption}</span>}
            </div>
          );
        })}
        <div className="pcine-flash" data-pcine-flash aria-hidden="true" />
        {hasVideo && (
          <button type="button" className="pcine-pause" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />} {paused ? 'Přehrát záběry' : 'Zastavit záběry'}
          </button>
        )}
      </div>
    </section>
  );
}