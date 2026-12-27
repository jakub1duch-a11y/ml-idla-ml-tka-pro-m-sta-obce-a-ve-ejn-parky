import React from 'react';
import FilmClip from '@/components/common/FilmClip';
export default function MistClip({ video, still, alt, caption, tall = false }) {
  return <figure className={'mist-clip' + (tall ? ' mist-clip-tall' : '')} data-mist-reveal>
    <div className="mist-clip-frame"><FilmClip video={video} poster={still} alt={alt} caption={caption} className="h-full w-full" /></div>
  </figure>;
}
