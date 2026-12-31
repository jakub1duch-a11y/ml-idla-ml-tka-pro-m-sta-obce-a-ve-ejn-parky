import usePresentationStill from '@/components/motion/usePresentationStill';
import FramerProductFilm from '@/components/produkt/cinematic/FramerProductFilm';
import FilmClip from '@/components/common/FilmClip';
import React, { useEffect, useState } from 'react';
import { approvedFamilyMotion, familyMotionFrame } from '@/lib/approvedFamilyMotion';
import { JICIN_WIDE, TEEPEE_WIDE, GARDEN_WIDE } from '@/lib/verifiedProductMotion';

const TEEPEE_R03={...TEEPEE_WIDE,video:'https://media.base44.com/videos/public/6b335159cdd4d7d321eaeb67/58467289d3e9f2694c7cfb9165ba40d8_MLZ_TEEPEE_NMNM_2UHLY_1920x1080_WEB_R03.webm'};
const clip=(name,title)=>({title,video:'/media/reference-videos/r02/'+name+'.mp4',poster:'/media/reference-stills/r02/'+name+'.webp'});
// Verified references, not a generic gallery of media assets.
export const PRODUCT_FILMS = {
  'aura-mlzitko': [{title:'AURA · detail kruhového mlžení',video:'/media/optimized/feff82d99_Aura-mlzitko-video-01.webm',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/3659b34c251c38ea35dd254bff878177_feff82d99_Aura-mlzitko-video-01.webp'}],
<<<<<<< HEAD
  'ostrev-city': [{title:'OSTREV · ukázka v dílně HolmTec',video:'/media/optimized/30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webm',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/aa333bba433b3ad03e2b349c45330eaa_30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webp'}],
  'mlzna-brana-gate': [{title:'GATE · mlžení v protisvětle',video:'/media/optimized/0d9a4e147_mlznabranaGATE70-video.webm',poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/1a55cce21f4115664a2b95edb6fefe03_0d9a4e147_mlznabranaGATE70-video.webp'}],
  // LINEA has no verified dedicated film yet. Mixed BENDY/LINEA garden footage is not a LINEA product presentation.
  'linea-mlzitko': [],
=======
  'ostrev-city': [approvedFamilyMotion('ostrev-city',false)].filter(Boolean),
  'mlzna-brana-gate': [approvedFamilyMotion('mlzna-brana-gate',false)].filter(Boolean),
  'linea-mlzitko': [clip('bendy-linea-zahrada','LINEA a BENDY v zahradě')],
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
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

// Desktop films have verified product identity and native 16:9 Full HD; mobile retains separate sources.
const DESKTOP_FILMS = {
  'ostrev-city':[approvedFamilyMotion('ostrev-city',true)].filter(Boolean),
  'mlzna-brana-gate':[approvedFamilyMotion('mlzna-brana-gate',true)].filter(Boolean),
  teepee: [TEEPEE_R03,{...PRODUCT_FILMS.teepee[1],width:1920,height:1080},{...PRODUCT_FILMS.teepee[2],width:1920,height:1080}],
  'mlzitko-bendy': [JICIN_WIDE,{...PRODUCT_FILMS['mlzitko-bendy'][1],title:'BENDY · detail z Valdštejnova náměstí',width:1920,height:1080},GARDEN_WIDE],
  'linea-mlzitko': [GARDEN_WIDE],
};
export function getDesktopProductFilms(slug) {
  return (DESKTOP_FILMS[slug]||[]).filter(item=>item.width>=1920&&item.height>=1080&&Math.abs(item.width/item.height-16/9)<0.02);
}
export function useFilmViewport(){
  const [desktop,setDesktop]=useState(()=>typeof window==='undefined'?null:window.matchMedia('(min-width: 1024px)').matches);
  useEffect(()=>{
    const mq=window.matchMedia('(min-width: 1024px)');
    const update=()=>setDesktop(mq.matches);
    update();
    mq.addEventListener?.('change',update);
    return ()=>mq.removeEventListener?.('change',update);
  },[]);
  return desktop;
}
// One selected film runs only in the viewport. The thumbnail choices sit outside the film.
export default function ProductFilmLibrary({ product }) {
  const desktop=useFilmViewport();
  const still=usePresentationStill();
  const clips=desktop===null?[]:desktop?getDesktopProductFilms(product.slug):getProductFilms(product.slug);
  const [selected,setSelected]=useState('');
  if(!clips.length)return null;
  const item=clips.find(c=>c.video===selected)||clips[0];
  const scrub=desktop && (item.familyOnly || [JICIN_WIDE.video,TEEPEE_R03.video,GARDEN_WIDE.video].includes(item.video));
  const portrait=familyMotionFrame(item)==='portrait';
  return <section className="product-film-editorial bg-secondary text-secondary-foreground px-5 py-14 sm:px-8 lg:px-10" aria-labelledby="product-films-title">
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-end justify-between gap-3">
        <h2 id="product-films-title" className="text-[clamp(1.6rem,4vw,2.5rem)] font-bold">V pohybu</h2>
        
      </div>
      {scrub?<FramerProductFilm key={item.video} item={item}/>:<><div className="overflow-hidden rounded-2xl bg-[#061d28]">
        <div data-family-motion-frame={item.familyOnly?familyMotionFrame(item):undefined} className={'relative mx-auto w-full '+(portrait?'aspect-[9/16] max-w-[460px]':'aspect-video')}>
          <FilmClip key={item.video} video={still?undefined:item.video} poster={item.poster} alt={item.title} contain className="absolute inset-0 h-full w-full" />
        </div>

      </div>
      <p className="mt-3 text-sm text-secondary-foreground/80" aria-live="polite">{item.title}</p></>}
      {clips.length>1&&<div className="mt-3 flex gap-3 overflow-x-auto py-2 snap-x" aria-label="Další videa">
        {clips.map(c=><button key={c.video} type="button" aria-pressed={c.video===item.video} onClick={()=>setSelected(c.video)} className={'group shrink-0 w-[43%] min-w-[140px] sm:w-[22%] snap-start rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white '+(c.video===item.video?'opacity-100':'opacity-75 hover:opacity-100')}>
          <span className={'relative block aspect-video overflow-hidden rounded-lg '+(c.video===item.video?'ring-2 ring-cyan-300':'')}>
            <img src={c.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
            
          </span><span className="sr-only">{c.title}</span>
        </button>)}
      </div>}
    </div>
  </section>
}
