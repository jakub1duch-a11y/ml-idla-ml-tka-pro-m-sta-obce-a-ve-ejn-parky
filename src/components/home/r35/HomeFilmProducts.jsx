import usePresentationStill from '@/components/motion/usePresentationStill';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import './home-carousel-editorial.css';
import { FILM_PRODUCTS } from '@/components/home/r35/homeFilmData';
import { resolveHomeProductMedia } from '@/components/home/r35/homeProductMedia';
import HomeProductPanelMedia from '@/components/home/r35/HomeProductPanelMedia';
import { chooseCarouselMedia } from '@/components/home/r35/homeCarouselAssets';

// HEKR R01: one film at a time; the portrait thumbnails and exact catalog
// illustrations remain intact without filling a wider frame artificially.
export default function HomeFilmProducts() {
  const [active,setActive] = useState(0);
  const [paused,setPaused] = useState(false);
  const root=useRef(null),strip=useRef(null),frame=useRef(null);
  const [visible,setVisible]=useState(false);
  const still = usePresentationStill();
  const [desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches);
  const [hover,setHover]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(hover: hover)').matches);
  useEffect(()=>{
    if(!root.current||!('IntersectionObserver' in window))return;
    const io=new IntersectionObserver(([event])=>setVisible(event.isIntersecting),{threshold:.35});
    io.observe(root.current);return ()=>io.disconnect();
  },[]);
  useEffect(()=>{
    const wide=window.matchMedia('(min-width:1024px)'), pointer=window.matchMedia('(hover: hover)');
    const sync=()=>{setDesktop(wide.matches);setHover(pointer.matches);};
    sync();wide.addEventListener?.('change',sync);pointer.addEventListener?.('change',sync);
    return()=>{wide.removeEventListener?.('change',sync);pointer.removeEventListener?.('change',sync);};
  },[]);
  useEffect(()=>()=>{if(frame.current)cancelAnimationFrame(frame.current);},[]);
  const allowMotion = !still && !paused && visible && desktop && hover;
  const allowPhotos = !still && !paused && visible;
  const move = (delta) => {
    const next = (active + delta + FILM_PRODUCTS.length) % FILM_PRODUCTS.length;
    setActive(next);
    requestAnimationFrame(() => {const track=strip.current, panel=track?.children[next];if(track&&panel)track.scrollTo({left:track.scrollLeft+panel.getBoundingClientRect().left-track.getBoundingClientRect().left-(track.clientWidth-panel.clientWidth)/2,behavior:still?'auto':'smooth'});});
  };
  const syncMobileScroll = () => {
    if(desktop||!strip.current)return;
    if(frame.current)cancelAnimationFrame(frame.current);
    frame.current=requestAnimationFrame(()=>{
      const track=strip.current;if(!track)return;
      const center=track.getBoundingClientRect().left+track.clientWidth/2;
      let nearest=0,min=Infinity;
      Array.from(track.children).forEach((panel,index)=>{const box=panel.getBoundingClientRect();const distance=Math.abs(box.left+box.width/2-center);if(distance<min){min=distance;nearest=index;}});
      setActive(nearest);frame.current=null;
    });
  };

  return (
    <section ref={root} className="h35-products" id="h35-produkty" aria-labelledby="h35-products-title" data-no-scroll-motion>
      <div className="h35-head h35-editorial-head">
        <motion.h2 id="h35-products-title" initial={still?false:{y:22,opacity:.35}} whileInView={{y:0,opacity:1}} viewport={{once:true,amount:.5}} transition={{duration:still?0:.72,ease:[.22,1,.36,1]}}>Devět řad. <span>Jedna myšlenka.</span></motion.h2>
        <div className="h35-carousel-actions"><button type="button" onClick={()=>move(-1)} aria-label="Předchozí produkt"><ArrowLeft size={20} aria-hidden="true"/></button><button type="button" onClick={()=>move(1)} aria-label="Další produkt"><ArrowRight size={20} aria-hidden="true"/></button>{!still&&<button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Přehrát střídání fotografií':'Pozastavit střídání fotografií'}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>}<Link className="h35-link" to="/katalog-mlzitek">Všechny produkty <ArrowRight size={16} aria-hidden="true" /></Link></div>
        <motion.div className="h35-editorial-light" initial={still?false:{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true,amount:.5}} transition={{duration:still?0:1.05,ease:[.22,1,.36,1]}} aria-hidden="true"/>
      </div>
      <div ref={strip} className="h35-strip h35-strip--expanded h35-editorial-strip" onScroll={syncMobileScroll}>
        {FILM_PRODUCTS.map((product,index)=>{
          const selected=index===active;
          const media=chooseCarouselMedia(product,resolveHomeProductMedia(product,desktop,selected),desktop,selected);
          return <Link key={product.to} to={product.to} className={'h35-panel'+(selected?' is-active':'')+(media.kind==='studio'?' is-studio':'')+(desktop&&selected&&media.width/media.height>1.5?' is-wide':'')}
            data-product-name={product.name} data-product-media={media.kind}
            onMouseEnter={()=>{if(desktop&&hover)setActive(index);}} onFocus={()=>setActive(index)}
            aria-label={product.name + ': ' + product.line + '. ' + media.origin}>
            <HomeProductPanelMedia key={media.src} media={media} allowVideo={allowMotion&&selected} allowRotate={allowPhotos&&selected}/>
            <span className="h35-editorial-name">{product.name}</span>
          </Link>;
        })}
      </div>
    </section>
  );
}

