import TeepeeScrollFilm from '@/components/produkt/cinematic/TeepeeScrollFilm';
import BendyScrollFilm from '@/components/produkt/cinematic/BendyScrollFilm';
import usePresentationStill from '@/components/motion/usePresentationStill';
import {useFilmViewport} from './ProductFilmLibrary';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, CircleCheck } from 'lucide-react';
import { getLine } from '@/lib/productFamilies';
import { getProductDesignFilm } from '@/lib/verifiedProductMotion';
import { CINEMATIC_STORIES } from '@/components/produkt/cinematic/cinematicStories';
import useCinematicScroll, { useCinematicVideos } from '@/components/produkt/cinematic/useCinematicScroll';
import '@/styles/product-cinematic.css';

export const hasCinematicStory = (slug) => Boolean(CINEMATIC_STORIES[slug]);

// Filmový úvod produktu: úvodní záběr s názvem a poptávkou, pak kapitoly řízené scrollem.
export default function ProductCinematicStory({ product, onInquiry, onConfigure }) {
  const root = useRef(null);
  const [failedFilms,setFailedFilms]=useState({});
  const isBendy = product.slug === 'mlzitko-bendy';
  const isTeepee = product.slug === 'teepee';
  const desktop=useFilmViewport();
  const story = (isBendy || isTeepee) ? CINEMATIC_STORIES[product.slug].slice(0, 1) : CINEMATIC_STORIES[product.slug];
  const designFilm=getProductDesignFilm(product.slug);
  const chapters=story.map((c,index)=>index===0 && designFilm?{...c,layout:'split',tone:'steel',image:designFilm.poster,ratio:'16/9',video:desktop===null?undefined:designFilm.video,origin:'center',from:1,to:1,alt:designFilm.label,caption:designFilm.label,designFilm:true}:({ ...c, image:desktop===true?(c.desktopImage||c.image):(c.mobileImage||c.image), ratio:desktop===false?(c.mobileRatio||c.ratio):c.ratio, video:desktop===null?undefined:desktop===true?(c.desktopVideo||((c.ratio==='9/16'||c.ratio==='4/5'||c.ratio==='3/4')?undefined:c.video)):c.video }));
  const features = [product.material, product.pressure, product.micron_size].filter(Boolean);
  const paused = usePresentationStill();
  useCinematicScroll(root);
  useCinematicVideos(root, paused, desktop);
  // Skutečný záběr se přehrává jen ve viditelné kapitole; jinak zůstává poster.
  const media = (chapter, index, props) => chapter.video && !failedFilms[chapter.video]
    ? <video key={chapter.video} data-pcine-video src={chapter.video} poster={chapter.image} aria-label={chapter.alt || chapter.caption} muted loop playsInline preload="none" onError={()=>setFailedFilms(previous=>({...previous,[chapter.video]:true}))} {...props} />
    : <img src={chapter.image} alt={chapter.alt || ''} loading={index ? 'lazy' : 'eager'} decoding="async" {...props} />;

  return (
    <>
    <section id="prehled" ref={root} className="pcine" style={{ '--pc-n': chapters.length }}>
      <div className="pcine-stage">
        {chapters.map((chapter, index) => {
          const split = chapter.layout === 'split';
          const camera = { 'data-pcine-cam': true, 'data-from': chapter.from, 'data-to': chapter.to, style: { transformOrigin: chapter.origin } };
          return (
            <div key={index} data-pcine-ch data-pcine-cut={chapter.cut ? '' : undefined} data-pcine-mobile-contain={chapter.mobileContain ? '' : undefined} data-no-scroll-motion className={`pcine-ch pcine-ch-${chapter.layout} pcine-tone-${chapter.tone || 'full'}${index % 2 ? '' : ' pcine-flip'}${chapter.designFilm?' pcine-design-film':''}${chapter.mrakHero?' pcine-mrak-hero':''}`}>
              {split
                ? <img className="pcine-bg" src={chapter.image} alt="" loading={index ? 'lazy' : 'eager'} decoding="async" />
                : media({ ...chapter, alt: '' }, index, { className: 'pcine-bg', fetchPriority: index || chapter.video ? undefined : 'high', ...camera })}
              <div className="pcine-shade" aria-hidden="true" />
              <div className="pcine-shell">
                {split && (
                  <figure className="pcine-frame">
                    <div style={{ '--pc-ratio': chapter.ratio }}>{media(chapter, index, camera)}</div>
                    {(chapter.designFilm||chapter.mrakHero)&&<figcaption>{chapter.caption}</figcaption>}
                  </figure>
                )}
                <div className="pcine-copy" data-pcine-copy>
                  {index === 0 ? (
                    <>
                      {!chapter.mrakHero&&<p className="pcine-kicker">{getLine(product).label}</p>}
                      <h1>{product.name}</h1>
                      {chapter.mrakHero?<p>Chládek, který mění prostor. Kompaktní nerezová mlžná skulptura s jemným vodním oparem.</p>:product.short_description && <p>{product.short_description}</p>}
                      {!chapter.mrakHero&&features.length > 0 && <ul className="pcine-features">{features.map((feature) => <li key={feature}><CircleCheck size={18} aria-hidden="true" /> {feature}</li>)}</ul>}
                      <div className="pcine-actions">
                        <button type="button" onClick={onInquiry} className="ds-btn-primary-dark">{chapter.mrakHero?'Zjistit cenu':'Poptat cenu mlžítka'}</button>
                        {!chapter.mrakHero&&onConfigure && <button type="button" onClick={onConfigure} className="pcine-link">Podrobná konfigurace</button>}
                        {!chapter.mrakHero&&<a href="#parametry" className="pcine-link">Parametry</a>}
                      </div>
                      {!chapter.mrakHero&&<p className="pcine-scroll" aria-hidden="true"><ArrowDown size={16} /> Posouvejte a prohlédněte si tvar</p>}
                    </>
                  ) : (
                    <>
                      <p className="pcine-kicker">{String(index + 1).padStart(2, '0')} / {chapter.kicker}</p>
                      <h2>{chapter.title}</h2>
                      <p>{chapter.text}{chapter.caption?.toLowerCase().includes("návrh") && !chapter.text?.toLowerCase().includes("návrh") ? " Jde o návrhové řešení." : ""}</p>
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
              
            </div>
          );
        })}
        <div className="pcine-flash" data-pcine-flash aria-hidden="true" />
      </div>
    </section>
    {isBendy && <BendyScrollFilm onInquiry={onInquiry} />}
    {isTeepee && <TeepeeScrollFilm onInquiry={onInquiry} onConfigure={onConfigure} />}
    </>
  );
}
