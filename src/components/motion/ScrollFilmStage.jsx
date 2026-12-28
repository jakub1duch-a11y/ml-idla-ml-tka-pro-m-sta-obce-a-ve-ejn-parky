import React, { useEffect, useRef, useState } from 'react';
import { useScrollFilm } from './useScrollFilm';
import '@/styles/scroll-film-stage.css';

function ScrollFilmViewport({ chapter, index, video, update }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [portrait, setPortrait] = useState(Boolean(chapter.portrait));
  return <figure className={'scroll-film-view'+(portrait?' is-portrait':'')} data-scroll-film-index={index}>
    <img src={chapter.poster} alt={chapter.alt || ''} loading="lazy" decoding="async" onLoad={e=>{if(e.currentTarget.naturalWidth)setPortrait(e.currentTarget.naturalHeight>e.currentTarget.naturalWidth);}} />
    {!failed && <video ref={video} data-chapter={index} data-scroll-film-video data-shot-start={chapter.shot?.start} data-shot-end={chapter.shot?.end}
      src={chapter.video} muted playsInline preload="auto" tabIndex={-1}
      aria-hidden="true" className={ready ? 'scroll-film-ready' : ''}
      onLoadedData={()=>{update();setReady(true);}}
      onLoadedMetadata={e=>{const v=e.currentTarget;if(v.videoWidth)setPortrait(v.videoHeight>v.videoWidth);update();}} onSeeked={update} onError={()=>setFailed(true)} />}
  </figure>;
}

export default function ScrollFilmStage({ chapters, title, id='scroll-film', children }) {
  const root = useRef(null);
  const [near, setNear] = useState(false);
  const { enabled, index, video, update } = useScrollFilm(root, chapters.length);
  useEffect(()=>{
    if (!root.current || !enabled || !('IntersectionObserver' in window)) {setNear(false);return;}
    const io = new IntersectionObserver(([entry])=>setNear(entry.isIntersecting), {rootMargin:'240px 0px'});
    io.observe(root.current);return ()=>io.disconnect();
  },[enabled]);
  const active = chapters[index] || chapters[0];
  return <section ref={root} id={id} className={'scroll-film-stage mist-film-r398'+(enabled?' is-scrub':'')} data-no-scroll-motion aria-labelledby={id+'-heading'}>
    <header className="scroll-film-heading"><h2 id={id+'-heading'}>{title}</h2></header>
    <div className="scroll-film-grid">
      {enabled && <div className="scroll-film-sticky" aria-hidden="true">
        <div className="mist-film-atmosphere" aria-hidden="true">
          {chapters.map((c,i)=><div key={c.id} className={'mist-film-backdrop'+(index===i?' is-active':'')} style={{backgroundImage:'url("'+c.poster+'")'}}/>)}
          <div className="mist-film-air"/>
          <div className="mist-film-particles"/>
        </div>
        {near && active.video ? <ScrollFilmViewport key={active.video} chapter={active} index={index} video={video} update={update} /> : <figure className={'scroll-film-view'+(active.portrait?' is-portrait':'')}><img src={active.poster} alt={active.alt || ''} loading="lazy" decoding="async" /></figure>}
      </div>}
      <div className="scroll-film-chapters">{chapters.map((c,i)=><article key={c.id} className="scroll-film-chapter" data-no-scroll-motion data-scroll-film-chapter={i}>
        <figure className="scroll-film-fallback"><img src={c.poster} alt={c.alt || ''} loading="lazy" decoding="async" /></figure>
        <div className="mist-film-copy"><p className="scroll-film-kicker">{c.kicker}</p><h3>{c.title}</h3><p>{c.text}</p></div>
      </article>)}</div>
    </div>
    {children && <div className="scroll-film-actions">{children}</div>}
  </section>;
}

