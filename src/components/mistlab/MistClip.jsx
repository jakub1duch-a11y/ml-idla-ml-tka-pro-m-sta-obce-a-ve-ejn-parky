import React, { useState } from 'react';
import { Play } from 'lucide-react';

// Reálný záběr: nejdřív jen snímek, video se načte až po kliknutí.
export default function MistClip({ video, still, alt, caption, tall = false }) {
  const [playing, setPlaying] = useState(false);
  return <figure className={'mist-clip' + (tall ? ' mist-clip-tall' : '')} data-mist-reveal>
    <div className="mist-clip-frame">
      {playing
        ? <video src={video} poster={still} autoPlay muted loop playsInline controls />
        : <>
          <img src={still} alt={alt} loading="lazy" decoding="async" />
          <button type="button" onClick={() => setPlaying(true)} aria-label={'Přehrát záběr: ' + caption}><Play size={18} aria-hidden="true" /> Přehrát záběr</button>
        </>}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>;
}