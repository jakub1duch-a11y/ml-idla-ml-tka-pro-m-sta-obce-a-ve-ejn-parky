import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import useMotionPlayback from './useMotionPlayback';
import MotionHeading from './MotionHeading';
import '@/styles/content-motion.css';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';

export default function ProductPhotoSequence({ product, zoom = false }) {
  const { ref, playing, reduced } = useMotionPlayback();
  const photos = useMemo(() => [...new Set([product?.image_url, ...(Array.isArray(product?.gallery_urls) ? product.gallery_urls.filter((url) => isProductMediaAllowed(product, url)) : [])].filter(url => typeof url === 'string' && url.trim() && !/\.(webm|mp4|mov)([?#]|$)/i.test(url)))].slice(0, 4), [product?.slug, product?.image_url, product?.gallery_urls]);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(new Set());
  const usable = photos.filter(url => !failed.has(url));
  const current = usable[index % Math.max(usable.length, 1)];
  useEffect(() => { setIndex(0); setFailed(new Set()); }, [product?.slug]);
  useEffect(() => {
    if (!playing || usable.length < 2) return undefined;
    const timer = setInterval(() => setIndex(value => (value + 1) % usable.length), 5500);
    return () => clearInterval(timer);
  }, [playing, usable.length]);
  if (!photos.length) return null;
  return <section ref={ref} className="product-photo-sequence" data-zoom={zoom} data-motion={playing ? 'playing' : 'paused'}><div className="product-photo-shell"><div><p className="space-eyebrow">Prohlédněte si zblízka</p><MotionHeading>{product.name}. Tvar, který patří do vašeho prostoru.</MotionHeading><p>Podívejte se na produkt z různých pohledů. Pro váš projekt společně upřesníme umístění, napojení vody a způsob ovládání.</p><Link className="space-quote-link" to={`/poptavka?produkt=${encodeURIComponent(product.name)}`}>Poptat {product.name} <ArrowRight size={17} aria-hidden="true" /></Link></div><div className="product-photo-gallery"><figure><AnimatePresence initial={false}>{current && <motion.img key={current} src={current} alt={`${product.name} — náhled ${index % usable.length + 1}`} loading="lazy" decoding="async" initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduced ? 0 : 0 }} transition={{ duration: reduced ? 0 : .65 }} onError={() => setFailed(value => new Set([...value, current]))} />}</AnimatePresence>{!current && <span className="product-photo-empty">Fotografie nyní není dostupná.</span>}</figure></div></div></section>;
}
