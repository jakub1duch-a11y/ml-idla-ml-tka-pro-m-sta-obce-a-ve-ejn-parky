import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Images, Play, ImageOff } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import AutoPlayVideoPreview from '@/components/ui/AutoPlayVideoPreview';
import { getStudioMedia } from '@/lib/studioMedia';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { getOptimizedMediaUrl, getOriginalMediaUrl } from '@/lib/optimizedMedia';

const VIDEO_RE = /\.(mp4|webm|mov|m4v)(\?|#|$)/i;
const isDirectVideo = (url) => typeof url === 'string' && VIDEO_RE.test(url);
const isBrokenLocalPath = (url) => typeof url === 'string' && (
  url.startsWith('/media/studio/')
  || url.startsWith('/media/products/')
);
const isUsableImage = (url) => typeof url === 'string' && url.length > 0 && !isBrokenLocalPath(url);

const VIEW_STYLES = {
  studio: 'object-contain p-2.5 sm:p-3',
  product: 'object-contain p-2.5 sm:p-3',
  real: 'object-cover',
  viz: 'object-cover',
  video: '',
};

const VIEW_LABELS = {
  studio: 'Studio',
  product: 'Produkt',
  real: 'Galerie',
  viz: 'Vizualizace',
  video: 'Video',
};

export default function ProductHoverImage({ product, alt = '', className = '', overlay = false, fallback = '', fullBleed = false, cleanPreview = false }) {
  const [activeView, setActiveView] = useState(0);
  const resolvedAlt = alt || product?.image_alt || product?.name || 'Mlžítko MLŽIDLA®';
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  const views = useMemo(() => {
    const studio = getStudioMedia(product);
    const studioMedia = studio && isProductMediaAllowed(product, studio) ? studio : '';
    const productImage = isUsableImage(product?.image_url) && isProductMediaAllowed(product, product.image_url) ? getOptimizedMediaUrl(product.image_url) : '';
    const fallbackImage = isUsableImage(fallback) && isProductMediaAllowed(product, fallback) ? getOptimizedMediaUrl(fallback) : '';
    // Always lead with the approved studio asset when it exists. This keeps every
    // product grid consistent, while the hover gallery still reveals real installations.
    const primary = studioMedia || productImage || fallbackImage;
    const gallery = Array.isArray(product?.gallery_urls) ? product.gallery_urls.filter(url => isProductMediaAllowed(product, url)).map(getOptimizedMediaUrl) : [];
    const videoUrl = isDirectVideo(product?.video_url) && isProductMediaAllowed(product, product.video_url)
      ? product.video_url
      : gallery.find((url) => isDirectVideo(url));

    const list = [];

    // 1. Verified studio image, otherwise the original product image in a studio frame.
    if (primary) {
      const type = studioMedia ? 'studio' : 'product';
      list.push({ type, url: primary, label: VIEW_LABELS[type] });
    }

    if (cleanPreview) return list;

    // 2. Real photos from gallery (distinct from primary, non-video, non-broken)
    const realPhotos = gallery.filter(
      (url) => url && url !== primary && !isBrokenLocalPath(url) && !isDirectVideo(url)
    );
    realPhotos.slice(0, 2).forEach((url) => {
      list.push({ type: 'real', url, label: VIEW_LABELS.real });
    });

    // 3. Visualization (AI hero environment)
    const heroBackground = isProductMediaAllowed(product, product?.hero_background_url) ? getOptimizedMediaUrl(product.hero_background_url) : '';
    if (heroBackground && heroBackground !== primary && !isBrokenLocalPath(heroBackground)) {
      list.push({ type: 'viz', url: heroBackground, label: VIEW_LABELS.viz });
    }

    // 4. Video
    if (videoUrl) {
      list.push({ type: 'video', url: videoUrl, label: VIEW_LABELS.video });
    }

    return list;
  }, [product, fallback, cleanPreview]);

  // Auto-advance on hover (desktop): go to first non-studio view
  const handleMouseEnter = useCallback(() => {
    setHovered(true);
    if (cleanPreview) return;
    if (views.length > 1 && activeView === 0) {
      const nextIdx = views.findIndex((v, i) => i > 0 && v.type !== 'video');
      if (nextIdx !== -1) setActiveView(nextIdx);
    }
  }, [views, activeView, cleanPreview]);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    setActiveView(0);
  }, []);

  const selectView = useCallback((e, idx) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveView(idx);
  }, []);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((e) => {
    if (cleanPreview) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && activeView < views.length - 1) setActiveView((v) => v + 1);
      else if (dx > 0 && activeView > 0) setActiveView((v) => v - 1);
    }
  }, [views.length, activeView, cleanPreview]);

  const containerRef = useRef(null);



  if (views.length === 0) return <div className={`flex items-center justify-center gap-2 bg-slate-100 text-slate-600 ${className}`} role="img" aria-label={`${resolvedAlt} – náhled není k dispozici`}><ImageOff size={20} aria-hidden="true" /><span className="text-xs">Náhled není k dispozici</span></div>;

  const current = views[activeView] || views[0];
  const hasMultiple = views.length > 1;
  const showDots = hasMultiple && !cleanPreview;
  const previewPosition = product?.hero_focal_position || 'center center';
  const hasStudioStage = current.type === 'studio' || current.type === 'product';

  return (
    <div
      ref={containerRef}
      className={`group/product-media relative overflow-hidden ${cleanPreview ? 'bg-[#FAF9F6]' : 'bg-slate-200'} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {hasStudioStage && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(255,255,255,.98)_0%,rgba(250,249,246,.90)_38%,rgba(242,239,233,.96)_100%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(7,94,112,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(7,94,112,.07)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        </>
      )}
      {/* Render all views stacked, toggle opacity for crossfade */}
      {views.map((view, idx) => {
        const isActive = idx === (cleanPreview ? 0 : activeView);
        const styleClass = fullBleed ? 'object-cover object-center' : cleanPreview || view.type === 'studio' || view.type === 'product'
          ? 'object-contain object-center p-[4%] sm:p-[5%]'
          : (VIEW_STYLES[view.type] || 'object-cover');

        if (view.type === 'video') {
          return (
            <div key={`view-${idx}`} className={`absolute inset-0 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
              {isActive && (
                <AutoPlayVideoPreview
                  src={view.url}
                  label={`${product?.name || 'Produkt'} – video náhled`}
                  className="absolute inset-0"
                  videoClassName="object-cover"
                  threshold={0.58}
                  showBadge={false}
                  showLoadingBackground={false}
                />
              )}
            </div>
          );
        }

        return (
          <img
            key={`view-${idx}`}
            src={view.url}
            alt={isActive ? resolvedAlt : ''}
            loading={cleanPreview ? 'lazy' : idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
            className={`absolute inset-0 h-full w-full transition-opacity duration-500 motion-reduce:transition-none ${styleClass} ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.01]'}`}
            style={!cleanPreview && !hasStudioStage && fullBleed ? { objectPosition: previewPosition } : undefined}
            onError={(event) => {
              const original = getOriginalMediaUrl(view.url);
              if (original && original !== view.url && event.currentTarget.src !== original) {
                event.currentTarget.src = original;
              }
            }}
          />
        );
      })}

      {hasStudioStage && !cleanPreview && !reduced && (
        <>
          <img
            aria-hidden="true"
            alt=""
            src="/media/ui/product-studio-motion.gif"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen opacity-35"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 w-[30%] -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent blur-sm"
            initial={false}
            animate={reduced ? undefined : { x: ['-160%', '430%'], opacity: [0, 0.55, 0] }}
            transition={reduced ? undefined : { duration: 3.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2.4 }}
          />

        </>
      )}

      {/* Product-specific caption instead of generic Studio preview; clean catalog cards already show the product title below the image. */}
      {!cleanPreview && product?.name && (
        <span className="pointer-events-none absolute bottom-3 left-3 z-30 max-w-[75%] truncate rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-[#153863] shadow-sm backdrop-blur-md" title={product.name}>
          {product.name}
        </span>
      )}

      {/* View type badge */}
      {!cleanPreview && (hasMultiple || current.type === 'studio') && (
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md transition-opacity duration-300">
          {current.type === 'video' ? <Play size={10} fill="currentColor" /> : <Images size={10} />}
          {current.label}
        </span>
      )}

      {/* Interactive view switcher dots */}
      {showDots && (
        <div className="absolute bottom-1.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5">
          {views.map((view, idx) => (
            <button
              key={`dot-${idx}`}
              type="button"
              aria-label={`Zobrazit: ${view.label}`}
              onClick={(e) => selectView(e, idx)}
              className="flex h-8 items-center justify-center px-1.5 sm:h-5"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${idx === activeView ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`} />
            </button>
          ))}
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover/product-media:translate-x-full motion-reduce:transition-none" />
      {overlay && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent" />}
    </div>
  );
}