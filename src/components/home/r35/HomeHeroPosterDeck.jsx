import React from 'react';
import {HOME_HERO_SEQUENCE,proposalMedia} from './homeHeroChapters';

// At most three local visual layers: one visible, others loaded only after idle/intent.
// Chapter and label swap only after the actual target <img> has loaded.
export default function HomeHeroPosterDeck({wide,active,target,load,onReady,onFailed}){
 return <div className="h35-r05-poster-deck" aria-hidden="true">
  {HOME_HERO_SEQUENCE.map((chapter,index)=>{
   if(!load.includes(index))return null;
   const media=proposalMedia(chapter,wide),key=String(wide)+chapter.id;
   return <img key={key} src={media.poster} alt="" decoding="async" loading="eager"
    className={chapter.contain?'is-contain':''} data-hero-poster={chapter.id} data-active={index===active?'true':'false'}
    fetchPriority={index===active||index===target?'high':'low'}
    onLoad={event=>event.currentTarget.naturalWidth>0?onReady(key):onFailed(key)} onError={()=>onFailed(key)}/>;
  })}
 </div>;
}
