import React, { useState } from 'react';
import { Play } from 'lucide-react';

const clip=(name,title)=>({title,video:'/media/reference-videos/r02/'+name+'.mp4',poster:'/media/reference-stills/r02/'+name+'.webp'});
// Verified references, not a generic gallery of media assets.
export const PRODUCT_FILMS = {
  'aura-mlzitko': [{title:'AURA · detail kruhového mlžení',video:'/media/optimized/feff82d99_Aura-mlzitko-video-01.webm',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/3659b34c251c38ea35dd254bff878177_feff82d99_Aura-mlzitko-video-01.webp'}],
  'ostrev-city': [{title:'OSTREV · ukázka v dílně HolmTec',video:'/media/optimized/30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webm',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/aa333bba433b3ad03e2b349c45330eaa_30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webp'}],
  'mlzna-brana-gate': [{title:'GATE · mlžení v protisvětle',video:'/media/optimized/0d9a4e147_mlznabranaGATE70-video.webm',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1a55cce21f4115664a2b95edb6fefe03_0d9a4e147_mlznabranaGATE70-video.webp'}],
  'linea-mlzitko': [clip('bendy-linea-zahrada','LINEA a BENDY v zahradě')],
  teepee: [
    { title:'Nové Město na Moravě · TEEPEE v provozu',video:'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/3aa81e2b80362e8702136cf2ab847e65_TeePee_Nov_Msto_na_Morav.mp4',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1d68590463f681bd2a7c0db3c07e79f0_teepee-nmnm-mist.webp' },
    { title:'TEEPEE · čelní pohled',video:'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/ed3776b15fe2a555c7a5f6291943409e_teepee-nmnm-front.mp4',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/7ef0ca79c310ae0e3f76413a3fd2ba63_teepee-nmnm-front.webp'},
    { title:'TEEPEE · pohled ze strany',video:'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/a13f227d0e858d62939e465de4c920c8_teepee-nmnm-side.mp4',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/8166931455be092d9c176d38dcfc3884_teepee-nmnm-side.webp'},
  ],
  'mlzitko-bendy': [
    { title:'BENDY · Valdštejnovo náměstí',video:'/media/reference-videos/bendy-jicin-hero.mp4',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/f72bb1c7b22392d49dab2dba486a9282_bendy-jicin-hd.webp' },
    {title:'BENDY · delší záběr z Jičína',video:'/media/reference-videos/bendy-jicin-content.mp4',poster:'/media/reference-stills/r02/jicin-namesti.webp'},
    clip('jicin-namesti','Jičín · celkový pohled'),
    clip('jicin-detail','Jičín · detail mlhy'),
    clip('nemojov-den','Nemojov · denní světlo'),
    clip('nemojov-detail','Nemojov · nerezový detail'),
    clip('nemojov-slunce','Nemojov · slunce a mlha'),
    clip('nemojov-vecer','Nemojov · podvečer'),
    clip('nemojov-vecer-detail','Nemojov · protisvětlo'),
    clip('bendy-linea-zahrada','BENDY + LINEA v zahradě'),
  ],
  'mlzitko-mrak': [clip('siskova-zahrada','MŠ Šiškova · zahrada'),clip('siskova-detail','MŠ Šiškova · detail mlhy'),clip('mrak-1414-celek','MRAK 1414 · v zahradě'),clip('mrak-related-zahrada','MRAK 1414 · proudění mlhy')],
  'mlzny-mrak-1414':[clip('mrak-1414-celek','MRAK 1414 · v zahradě'),clip('mrak-related-zahrada','MRAK 1414 · detail mlhy')],
};

export function getProductFilms(slug) {
  return PRODUCT_FILMS[slug] || [];
}

// One player, no autoplay or unnecessary media network requests before a user activates it.
// Posters remain visible until play; native controls provide accessible pause and scrubbing.
export default function ProductFilmLibrary({ product }) {
  const clips=getProductFilms(product.slug);
  const [selected,setSelected]=useState(0);
  const [playing,setPlaying]=useState(false);
  if(!clips.length)return null;
  const item=clips[selected]||clips[0];
  return <section className="bg-secondary text-secondary-foreground px-5 py-14 sm:px-8 lg:px-10" aria-labelledby="product-films-title">
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-end justify-between gap-3">
        <h2 id="product-films-title" className="text-[clamp(1.6rem,4vw,2.5rem)] font-bold">V pohybu</h2>
        <span className="text-sm text-secondary-foreground/70">{selected+1} / {clips.length}</span>
      </div>
      <figure className="overflow-hidden rounded-2xl bg-[#061d28]">
        <div className="relative aspect-video w-full">
          <img src={item.poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35 blur-xl" aria-hidden="true" />
          {!playing ? <>
            <img src={item.poster} alt={item.title} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            <button type="button" className="absolute inset-0 grid place-items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-5px] focus-visible:outline-white" onClick={()=>setPlaying(true)} aria-label={'Přehrát video: '+item.title}>
              <span className="grid h-16 w-16 place-items-center rounded-full border border-white/70 bg-[#052c39]/80 text-white backdrop-blur-sm transition duration-200 hover:bg-[#007c8c] motion-reduce:transition-none sm:h-20 sm:w-20"><Play size={27} fill="currentColor" aria-hidden="true"/></span>
            </button>
          </> : <video key={item.video} className="absolute inset-0 h-full w-full object-contain" poster={item.poster} autoPlay muted playsInline controls preload="metadata" aria-label={item.title} onError={()=>setPlaying(false)}>
             {item.webm&&<source src={item.webm} type="video/webm"/>}<source src={item.video} type={item.video.split('?')[0].endsWith('.webm')?'video/webm':'video/mp4'}/>
          </video>}
        </div>
        <figcaption className="px-4 py-3 text-sm font-semibold text-white">{item.title}</figcaption>
      </figure>
      {clips.length>1&&<div className="mt-3 flex gap-3 overflow-x-auto py-2 snap-x" aria-label="Další videa">
        {clips.map((c,i)=><button key={c.video} type="button" aria-pressed={i===selected} onClick={()=>{setPlaying(false);setSelected(i)}} className={'group shrink-0 w-[43%] min-w-[140px] sm:w-[22%] snap-start rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white '+(i===selected?'opacity-100':'opacity-75 hover:opacity-100')}>
          <span className={'relative block aspect-video overflow-hidden rounded-lg '+(i===selected?'ring-2 ring-cyan-300':'')}>
            <img src={c.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-[#052c39]/85 text-white"><Play size={13} fill="currentColor" aria-hidden="true"/></span>
          </span><span className="mt-2 block text-xs font-semibold">{c.title}</span>
        </button>)}
      </div>}
    </div>
  </section>
}
