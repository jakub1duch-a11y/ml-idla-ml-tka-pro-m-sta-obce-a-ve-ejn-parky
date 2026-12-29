// Pure presentation choice. A product-specific portrait or studio image is not
// promoted to a full-width generated substitute. Only known FHD desktop motion.
export function isNativeWideFilm(width, height) {
  return Number.isFinite(width) && Number.isFinite(height) && width >= 1920
    && height >= 1080 && Math.abs(width / height - 16 / 9) < .025;
}

export function resolveHomeProductMedia(product, desktop, active) {
  const wide = desktop && active && product.desktopPoster;
  const [width,height] = (wide ? product.desktopSize : product.posterSize) || [];
  const video = wide && product.video && isNativeWideFilm(...(product.videoSize || [])) ? product.video : null;
  const src = wide ? product.desktopPoster : product.poster;
  return {
    src, width, height, fit:'contain',
    origin: wide ? product.desktopOrigin || product.origin : product.origin,
    kind: wide ? product.desktopKind || product.kind : product.kind,
    fallback: product.fallbackPoster && product.fallbackPoster !== src ? {
      src:product.fallbackPoster, width:product.fallbackSize?.[0], height:product.fallbackSize?.[1],
      origin:product.fallbackOrigin || product.origin, kind:product.fallbackKind || product.kind,
    } : null,
    video, videoPoster:video ? product.videoPoster || src : null,
    videoOrigin:video ? product.videoOrigin || product.origin : null,
  };
}

