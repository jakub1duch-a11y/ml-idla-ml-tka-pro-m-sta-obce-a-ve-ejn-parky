import React, { useEffect, useState } from 'react';
import { isNativeWideFilm } from '@/components/home/r35/homeProductMedia';

export default function HomeProductPanelMedia({ media, allowVideo }) {
  const [failed,setFailed] = useState(false);
  const [fallbackFailed,setFallbackFailed] = useState(false);
  const [videoFailed,setVideoFailed] = useState(false);
  const [playing,setPlaying] = useState(false);
  const image = failed ? media.fallback : media;
  const unavailable = !image || fallbackFailed;
  const play = allowVideo && media.video && !failed && !videoFailed;
  useEffect(() => { if (!play) setPlaying(false); }, [play]);
  const stopVideo = () => { setVideoFailed(true); setPlaying(false); };
  const proposal = !unavailable && (image.kind === 'proposal' || image.kind === 'design' || (playing && /návrh|vizualizace|ilustrace/i.test(media.videoOrigin || '')));
  return <>
    {!unavailable && <div className={'h35-editorial-stage'+(image.kind==='studio'?' is-catalog':'')}>
      <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" decoding="async"
        className={'h35-panel-image'+(image.kind==='studio'?' is-catalog-image':'')}
        onError={() => failed ? setFallbackFailed(true) : setFailed(true)} />
      {play && <video src={media.video} poster={media.videoPoster} autoPlay muted loop playsInline preload="none"
        className={'h35-panel-video'+(playing?' is-ready':'')} aria-hidden="true"
        onPlaying={()=>setPlaying(true)} onError={stopVideo}
        onLoadedMetadata={event=>{const clip=event.currentTarget;if(!isNativeWideFilm(clip.videoWidth,clip.videoHeight)){clip.pause();stopVideo();}}}/>}
    </div>}
    {proposal && <span className="h35-editorial-origin">Návrhová vizualizace</span>}
  </>;
}
