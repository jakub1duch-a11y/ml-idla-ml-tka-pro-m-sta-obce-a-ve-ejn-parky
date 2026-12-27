import React, { useEffect, useRef } from 'react';
import usePresentationStill from '@/components/motion/usePresentationStill';
import './HeroAtmosphere.css';
export default function HeroBackgroundVideo({ src, poster, className = 'absolute inset-0 h-full w-full object-cover' }) {
  const ref = useRef(null);
  const still = usePresentationStill();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (still || !('IntersectionObserver' in window)) {node.pause();return;}
    const io = new IntersectionObserver(([entry]) => {if (entry.isIntersecting) node.play().catch(()=>{}); else node.pause();},{threshold:.2});
    io.observe(node); return () => {io.disconnect();node.pause();};
  }, [src,still]);
  return <video key={src} ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className={className} aria-hidden="true"/>;
}
