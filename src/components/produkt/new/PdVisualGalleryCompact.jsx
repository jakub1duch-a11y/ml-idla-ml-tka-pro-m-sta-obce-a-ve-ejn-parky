import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X, Droplets } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { productVideoScenes } from '@/components/produkt/ProductMotionSection';
import { getCuratedProductMedia } from '@/lib/curatedProductMedia';
import { getOptimizedMediaUrl } from '@/lib/optimizedMedia';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import './PdVisualGalleryCompact.css';

const VIDEO_RE = /\.(mp4|webm|mov|m4v)([?#]|$)/i;
const TECH_RE = /(technick|schema|schéma|vykres|výkres|montaz|montáž|edraw)/i;
const isImage = (url = '') => typeof url === 'string' && !!url.trim() && !VIDEO_RE.test(url) && !TECH_RE.test(url) && (/\.(avif|gif|jpe?g|png|svg|webp)(\?|#|$)/i.test(url) || /drive\.google\.com\/thumbnail/i.test(url));
const optimize = (url) => isImage(url) ? getOptimizedMediaUrl(url) : url;
const dedupe = (items) => [...new Map(items.filter((item) => item && item.url).map((item) => [optimize(item.url.trim()), item])).values()];
const clampIndex = (value, length) => Math.min(Math.max(value, 0), Math.max(0, length - 1));

// Cache of already decoded images — keeps rendered slides instant, without a loading flash.
const loadedImages = new Set();
const isCached = (url) => Boolean(url) && loadedImages.has(optimize(url));
const isReady = (item) => !item || !isImage(item.url) || isCached(item.url);

function Fullscreen({ items, index, onClose, onChange, productName, reduced }) {
  const item = items[index];
  const touchStart = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus({ preventScroll: true });

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft' && items.length > 1) {
        event.preventDefault();
        onChange((index - 1 + items.length) % items.length);
      }
      if (event.key === 'ArrowRight' && items.length > 1) {
        event.preventDefault();
        onChange((index + 1) % items.length);
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const controls = [...dialogRef.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
        if (!controls.length) {
          event.preventDefault();
          return;
        }
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus({ preventScroll: true });
    };
  }, [index, items.length, onChange, onClose]);

  if (!item) return null;
  return (
    <div ref={dialogRef} className="pdpc-lightbox" role="dialog" aria-modal="true" aria-label={'Galerie produktu ' + productName}
      onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
      onTouchEnd={(event) => {
        if (!touchStart.current || items.length < 2) return;
        const dx = event.changedTouches[0].clientX - touchStart.current.x;
        const dy = event.changedTouches[0].clientY - touchStart.current.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) onChange((index + (dx < 0 ? 1 : -1) + items.length) % items.length);
        touchStart.current = null;
      }}>
      <button type="button" onClick={onClose} aria-label="Zavřít galerii" className="pdpc-lightbox-close"><X size={20} /></button>
      <div className="pdpc-lightbox-stage">
        <AnimatePresence mode="wait" initial={false}>
          {VIDEO_RE.test(item.url) ? <motion.video key={item.url} src={item.url} poster={item.poster} controls muted autoPlay playsInline className="pdpc-lightbox-image" initial={reduced ? false : { opacity: 0, scale: 0.99, x: 10 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.99, x: -10 }} transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }} /> : <motion.img key={item.url} src={optimize(item.url)} alt={item.alt || (productName + ' — ' + (item.title || ('fotografie ' + (index + 1))))} className="pdpc-lightbox-image" initial={reduced ? false : { opacity: 0, scale: 0.99, x: 10 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.99, x: -10 }} transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }} />}
        </AnimatePresence>
        {items.length > 1 && <>
          <button type="button" onClick={() => onChange((index - 1 + items.length) % items.length)} aria-label="Předchozí fotografie" className="pdpc-lightbox-arrow is-left"><ChevronLeft size={22} /></button>
          <button type="button" onClick={() => onChange((index + 1) % items.length)} aria-label="Další fotografie" className="pdpc-lightbox-arrow is-right"><ChevronRight size={22} /></button>
        </>}
        <div className="pdpc-lightbox-caption">
          <span>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <strong>{item.title || productName}</strong>
          {item.caption && <small>{item.caption}</small>}
        </div>
      </div>
    </div>
  );
}

function GalleryImage({ item, index, productName, onOpen, onFailed, playing, onEnded }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    if (playing) node.play().catch(() => {});
    else node.pause();
  }, [playing, item.url]);
  const src = optimize(item.url);
  const cached = loadedImages.has(src);
  const [loaded, setLoaded] = useState(cached);
  const [failed, setFailed] = useState(false);
  useEffect(() => { setLoaded(loadedImages.has(src)); setFailed(false); }, [src]);
  // Never leave the viewer on a spinner: reveal the image progressively after a short wait.
  useEffect(() => {
    if (loaded || failed) return undefined;
    const timer = window.setTimeout(() => setLoaded(true), 5000);
    return () => window.clearTimeout(timer);
  }, [loaded, failed, src]);
  const shown = loaded || cached;
  if (VIDEO_RE.test(item.url)) return <video ref={videoRef} src={item.url} poster={item.poster} controls muted playsInline preload="metadata" aria-label={item.title} onEnded={onEnded} onError={() => onFailed(item.url)} className="pdpc-image is-cover is-loaded" />;
  return (
    <button type="button" className="pdpc-image-open" onClick={onOpen} aria-label={'Zvětšit fotografii ' + (index + 1) + ': ' + productName}>
      {!shown && !failed && !VIDEO_RE.test(item.url) && <span className="pdpc-image-loading" aria-hidden="true"><span className="pdpc-loading-mark"><Droplets size={21} /></span><span className="pdpc-loading-line" /></span>}
      {!failed ? (VIDEO_RE.test(item.url) ? <video src={item.url} poster={item.poster} controls playsInline preload="metadata" className={'pdpc-image ' + (item.fit === 'cover' ? 'is-cover' : 'is-contain') + (shown ? ' is-loaded' : '')} onLoadedData={() => setLoaded(true)} onError={() => { setFailed(true); onFailed(item.url); }} /> : <img src={src} srcSet={responsiveProductSrcSet(src)} sizes="(max-width: 900px) 100vw, 75vw" width={1200} height={900} alt={item.alt || (productName + ' — ' + (item.title || ('fotografie ' + (index + 1))))} className={'pdpc-image ' + (item.fit === 'cover' ? 'is-cover' : 'is-contain') + (shown ? ' is-loaded' : '')} loading="eager" decoding="async" fetchPriority={index === 0 ? 'high' : 'auto'} onLoad={() => { loadedImages.add(src); setLoaded(true); }} onError={() => { setFailed(true); onFailed(item.url); }} />) :
        <span className="pdpc-image-fallback">Tento snímek nyní není dostupný.</span>}
    </button>
  );
}

export default function PdVisualGalleryCompact({ product }) {
  const [mediaFiles, setMediaFiles] = useState([]);
  const [approvedVisuals, setApprovedVisuals] = useState([]);
  const [failedUrls, setFailedUrls] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [autoPlay, setAutoPlay] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const galleryRef = useRef(null);
  const swipe = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let active = true;
    setMediaFiles([]);
    setApprovedVisuals([]);
    setFailedUrls([]);
    setActiveIndex(0);
    setLightbox(null);
    setAutoPlay(!reduced);
    // Public gallery reads only the safe MediaFile mirror from Marketing → Vizualizace produktů.
    // VisualizationAsset itself is admin-only and must never be requested by public visitors.
    base44.entities.MediaFile.filter({ product_slug: product.slug }, '-sort_order', 160)
      .then((media) => {
        if (!active) return;
        const publicMedia = (media || []).filter((item) =>
          item?.product_slug === product.slug && item?.file_url &&
          isProductMediaAllowed(product, item.file_url, item.file_name, item.media_group)
        );
        setMediaFiles(publicMedia);
        setApprovedVisuals(publicMedia.filter((item) => item.media_role === 'render' && isImage(item.file_url))
          .map((item) => ({
            image_url: item.file_url,
            thumbnail_url: item.file_url,
            title: item.file_name || `${product.name} — vizualizace v prostoru`,
            product_slug: item.product_slug,
            product_name: product.name,
            environment: item.visualization_environment || '',
            configuration: item.visualization_configuration || '',
            is_primary_for_variant: Boolean(item.visualization_is_primary),
          })));
      }).catch(() => { if (active) { setMediaFiles([]); setApprovedVisuals([]); } });
    return () => { active = false; };
  }, [product.slug, reduced]);

  const items = useMemo(() => {
    const admin = mediaFiles
      .filter((item) => ['hero', 'gallery', 'detail', 'reference', 'realization', 'render', 'variant', 'video'].includes(item.media_role))
      .filter((item) => (isImage(item.file_url) || VIDEO_RE.test(item.file_url || '')) && isProductMediaAllowed(product, item.file_url, item.file_name, item.media_group))
      .map((item) => {
        const role = item.media_role;
        const label = role === 'realization' ? 'V prostoru' : role === 'render' ? 'Produkt' : role === 'detail' ? 'Detail' : role === 'reference' ? 'Použití' : role === 'variant' ? 'Varianta' : role === 'hero' ? 'Hlavní pohled' : 'Galerie';
        return {
          url: item.file_url,
          title: VIDEO_RE.test(item.file_url || '') ? product.name + ' — video produktu' : label === 'V prostoru' ? product.name + ' — v prostoru' : product.name + ' — ' + label.toLowerCase(),
          caption: VIDEO_RE.test(item.file_url || '') ? 'Video produktu' : role === 'realization' ? 'Pohled na řešení v okolním prostoru' : role === 'render' ? 'Čistý pohled na konstrukci a proporce' : role === 'detail' ? 'Materiál, spoje a drobné konstrukční prvky' : role === 'reference' ? 'Jak produkt působí v prostředí' : 'Fotografie konkrétního produktu',
          badge: VIDEO_RE.test(item.file_url || '') ? 'Video' : label,
          fit: ['realization', 'reference'].includes(role) ? 'cover' : 'contain',
          poster: item.thumbnail_url || item.poster_url || undefined,
          alt: product.name + ' — ' + label.toLowerCase()
        };
      });

    const curated = getCuratedProductMedia(product)
      .filter((item) => isImage(item.url) && isProductMediaAllowed(product, item.url, item.title))
      .map((item) => ({
        url: item.url,
        title: item.title || (product.name + ' — fotografie'),
        caption: item.caption || (item.kind === 'visualization' ? 'Pohled na produkt v prostředí' : 'Produktový detail'),
        badge: item.kind === 'visualization' ? 'V prostoru' : 'Produkt',
        fit: item.kind === 'visualization' ? 'cover' : 'contain',
        alt: item.alt || (product.name + ' — ' + (item.title || 'fotografie produktu'))
      }));

    const productItems = [
      product.hero_visual_verified && isImage(product.hero_product_image_url) && isProductMediaAllowed(product, product.hero_product_image_url, product.name) && {
        url: product.hero_product_image_url,
        title: product.name + ' — produkt',
        caption: 'Referenční pohled na skutečný produkt',
        badge: 'Produkt',
        fit: 'contain',
        alt: product.name + ' — produktový pohled'
      },
      isImage(product.image_url) && isProductMediaAllowed(product, product.image_url, product.name) && {
        url: product.image_url,
        title: product.name + ' — hlavní fotografie',
        caption: 'Hlavní pohled na produkt',
        badge: 'Produkt',
        fit: 'contain',
        alt: product.name + ' — hlavní fotografie'
      },
      ...[...(Array.isArray(product.gallery_urls) ? product.gallery_urls : []), product.video_url].filter((url) => typeof url === 'string' && (isImage(url) || VIDEO_RE.test(url)) && isProductMediaAllowed(product, url)).map((url, index) => ({
        url,
        title: product.name + ' — ' + (VIDEO_RE.test(url) ? 'video produktu' : 'fotografie ' + (index + 1)),
        caption: VIDEO_RE.test(url) ? 'Video produktu' : 'Produkt, detaily a provedení',
        badge: VIDEO_RE.test(url) ? 'Video' : 'Galerie',
        fit: 'contain',
        alt: product.name + ' — ' + (VIDEO_RE.test(url) ? 'video produktu' : 'fotografie ' + (index + 1))
      }))
    ].filter(Boolean);

    const approved = [...approvedVisuals]
      .sort((a, b) => Number(Boolean(b.is_primary_for_variant)) - Number(Boolean(a.is_primary_for_variant)))
      .map((item) => ({
      url: item.thumbnail_url || item.image_url,
      title: item.title || (product.name + ' — pohled v prostoru'),
      caption: [item.environment_label || item.space_name || item.environment, item.configuration].filter(Boolean).join(' · ') || 'Umístění produktu v prostoru',
      badge: 'Vizualizace',
      fit: 'cover',
      alt: product.name + ' — schválená vizualizace v prostoru'
    }));

    const primaryProductItems = productItems.slice(0, 2);
    // Product proposal for Polná/Peklo: show among the first gallery images,
    // distinctly labelled as visualization, never as installed GATE.
    const pekloProposalUrl = product.slug === 'mlzna-brana-gate'
      ? (product.gallery_urls || []).find((url) => url.includes('MLZIDLA_Polna_Peklo_GATE_vizualizace_16x9.webp'))
      : null;
    const additionalProductItems = productItems.slice(2).filter((item) => item.url !== pekloProposalUrl);
    const pekloProposal = pekloProposalUrl && isProductMediaAllowed(product, pekloProposalUrl) ? [{
      url: pekloProposalUrl,
      title: 'BRÁNA GATE — Polná, rybník Peklo',
      caption: 'Vizualizace návrhu umístění. Nejde o fotografii hotové instalace.',
      badge: 'Vizualizace návrhu',
      fit: 'cover',
      alt: 'Vizualizace návrhu mlžné brány GATE pro rybník Peklo v Polné, nikoli hotová realizace'
    }] : [];
    const projectClips = productVideoScenes(product).map(scene => ({ url: scene.src, poster: scene.poster, title: scene.title, badge: 'Video', fit: 'cover' }));
    return dedupe([...primaryProductItems, ...projectClips, ...pekloProposal, ...approved.slice(0, 4), ...admin.slice(0, 3), ...curated, ...additionalProductItems])
      .filter((item) => !failedUrls.includes(item.url))
      .slice(0, 12);
  }, [mediaFiles, approvedVisuals, product, failedUrls]);

  useEffect(() => { setActiveIndex((index) => clampIndex(index, items.length)); }, [items.length]);

  // Preload every gallery image once, so switching slides (or autoplay) never waits on a network request.
  const [cacheVersion, setCacheVersion] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const pending = items.filter((item) => isImage(item.url) && !loadedImages.has(optimize(item.url)));
    if (!pending.length) return undefined;
    pending.forEach((item) => {
      const src = optimize(item.url);
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        loadedImages.add(src);
        if (!cancelled) setCacheVersion((value) => value + 1);
      };
      image.src = src;
    });
    return () => { cancelled = true; };
  }, [items]);

  const goTo = useCallback((index) => {
    setActiveIndex(clampIndex(index, items.length));
  }, [items.length]);

  const move = useCallback((step) => {
    if (items.length < 2) return;
    setActiveIndex((current) => (current + step + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const node = galleryRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => setInView(entry.isIntersecting));
    }, { threshold: 0.18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [product.slug, items.length]);

  useEffect(() => {
    if (!autoPlay || !inView || reduced || hovered || focused || lightbox !== null || items.length < 2 || VIDEO_RE.test(items[activeIndex]?.url || '')) return undefined;
    const timer = window.setInterval(() => setActiveIndex((current) => {
      const next = (current + 1) % items.length;
      return isReady(items[next]) ? next : current;
    }), 3600);
    return () => window.clearInterval(timer);
  }, [autoPlay, inView, reduced, hovered, focused, lightbox, items, activeIndex]);

  useEffect(() => {
    const onVisibility = () => { if (document.hidden) setAutoPlay(false); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (!items.length) return null;
  const index = clampIndex(activeIndex, items.length);
  const item = items[index];

  return (
    <section id="galerie" className="pdpc-section" aria-label={'Fotogalerie produktu ' + product.name}>
      <div className="pdpc-container">
        <motion.div className="pdpc-heading" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduced ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}>
          <div>
            <p className="pdpc-eyebrow">Galerie produktu</p>
            <h2>Tvar. Detail. Reálný prostor.</h2>
          </div>
          <p className="pdpc-intro">Velké fotografie, jemné přechody a rychlý přístup ke každému pohledu na konkrétní produkt.</p>
        </motion.div>

        <motion.div ref={galleryRef} className="pdpc-gallery" data-reduced={reduced ? 'true' : 'false'}
          data-cache-version={cacheVersion}
          data-autoplay={autoPlay && !reduced ? 'true' : 'false'}
          onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
          onTouchStart={(event) => { swipe.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchEnd={(event) => {
            if (!swipe.current || items.length < 2) return;
            const dx = event.changedTouches[0].clientX - swipe.current.x;
            const dy = event.changedTouches[0].clientY - swipe.current.y;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) move(dx < 0 ? 1 : -1);
            swipe.current = null;
          }}>
          <div className="pdpc-main-frame">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={item.url} className="pdpc-slide"
                initial={reduced ? false : { opacity: 0, x: 22, scale: 0.99 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, x: -18, scale: 0.995 }}
                transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
                <GalleryImage item={item} index={index} productName={product.name} playing={inView && lightbox === null && autoPlay && !reduced} onEnded={() => { if (autoPlay && !reduced) move(1); }} onOpen={() => setLightbox(index)} onFailed={(url) => setFailedUrls((current) => current.includes(url) ? current : [...current, url])} />
              </motion.div>
            </AnimatePresence>
            {items.length > 1 && <>
              <button type="button" className="pdpc-arrow pdpc-arrow-left" aria-label="Předchozí fotografie" onClick={() => move(-1)}><ChevronLeft size={20} /></button>
              <button type="button" className="pdpc-arrow pdpc-arrow-right" aria-label="Další fotografie" onClick={() => move(1)}><ChevronRight size={20} /></button>
            </>}
            <div className="pdpc-counter" aria-live="polite" aria-atomic="true">
              {String(index + 1).padStart(2, '0')} <span>/</span> {String(items.length).padStart(2, '0')}
            </div>
            {items.length > 1 && autoPlay && !reduced && !hovered && !focused && !VIDEO_RE.test(item.url) && <div key={item.url} className="pdpc-timer"><span /></div>}
          </div>

          <div className="pdpc-caption-row">
            <div className="pdpc-caption">
              <span>{item.badge || 'Produkt'}</span>
              <strong>{item.title || product.name}</strong>
              {item.caption && <p>{item.caption}</p>}
            </div>
            <div className="pdpc-controls">
              {items.length > 1 && <button type="button" onClick={() => setAutoPlay((value) => !value)} aria-pressed={autoPlay && !reduced}
                aria-label={autoPlay && !reduced ? 'Zastavit automatické přehrávání' : 'Spustit automatické přehrávání'} className="pdpc-play">
                {autoPlay && !reduced ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                <span>{autoPlay && !reduced ? 'Pozastavit' : 'Přehrávat'}</span>
              </button>}
              <button type="button" className="pdpc-expand" onClick={() => setLightbox(index)} aria-label="Otevřít fotografii na celou obrazovku">
                <Maximize2 size={15} aria-hidden="true" /><span>Zvětšit</span>
              </button>
            </div>
          </div>

          {items.length > 1 && <>
            <div className="pdpc-thumbnail-track" role="group" aria-label={'Výběr fotografií produktu ' + product.name}>
              {items.map((thumbnail, thumbIndex) => (
                <button type="button" key={thumbnail.url} className="pdpc-thumbnail"
                  aria-label={'Zobrazit fotografii ' + (thumbIndex + 1) + ': ' + (thumbnail.title || product.name)}
                  aria-pressed={thumbIndex === index} onClick={() => { goTo(thumbIndex); setAutoPlay(false); }}>
                  <span className="pdpc-thumbnail-img">{VIDEO_RE.test(thumbnail.url) ? <video src={thumbnail.url} poster={thumbnail.poster} muted playsInline preload="metadata" aria-hidden="true" /> : <img src={optimize(thumbnail.url)} alt="" loading="lazy" decoding="async" />}</span>
                  <span className="pdpc-thumbnail-label">{thumbnail.badge || ('Pohled ' + (thumbIndex + 1))}</span>
                </button>
              ))}
            </div>
            <div className="pdpc-dots" role="group" aria-label="Rychlý výběr snímku">
              {items.map((thumbnail, thumbIndex) => (
                <button key={thumbnail.url} type="button" onClick={() => { goTo(thumbIndex); setAutoPlay(false); }}
                  aria-label={'Přejít na fotografii ' + (thumbIndex + 1)} aria-pressed={thumbIndex === index} />
              ))}
            </div>
          </>}
        </motion.div>
      </div>
      {lightbox !== null && items[lightbox] && <Fullscreen items={items} index={lightbox} productName={product.name}
        onClose={() => setLightbox(null)} onChange={(nextIndex) => setLightbox(clampIndex(nextIndex, items.length))} reduced={!!reduced} />}
    </section>
  );
}