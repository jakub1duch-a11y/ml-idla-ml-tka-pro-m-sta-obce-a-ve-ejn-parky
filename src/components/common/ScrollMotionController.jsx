import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Animate content, never the full-width section background or sticky navigation.
export function scrollProfile(path) {
  if (/^\/(produkt2?|ar)\//.test(path)) return 'detail';
  if (/^\/(reference|blog)(\/|$)/.test(path)) return 'story';
  if (/^\/(smart-ovladani|jak-to-funguje|vodni-mlha|uprava-vody|servis-udrzba|chytre-reseni-pro-prostor)/.test(path)) return 'technical';
  if (/^\/(mestske-mlzitka|mlzitka-pro-mesta-obce|kategorie\/|kolekce\/|katalog-mlzitek|mlzne-brany|mlhoviste)/.test(path)) return 'stagger';
  if (/^\/(zahradni-mlzitka|rezidencni-mlzeni|zakazkova-mlzitka)/.test(path)) return 'soft';
  return 'subtle';
}

const PROFILES = {
  detail: { y: 12, duration: 420, opacity: .8 },
  story: { y: 18, duration: 560, opacity: .72 },
  technical: { y: 8, duration: 330, opacity: .85 },
  stagger: { y: 16, duration: 460, opacity: .72 },
  soft: { y: 12, duration: 590, opacity: .78 },
  subtle: { y: 10, duration: 380, opacity: .86 },
};

export default function ScrollMotionController() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
    if (/^\/(klient|obchodni-nabidky|obrazove-nabidky|poptavka|kontakt|kalkulacka|poradce|zadost-o-podklady|gdpr)/.test(pathname)) return;
    const main = document.querySelector('.site-footer-page-cover');
    if (!main) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const profile = PROFILES[scrollProfile(pathname)];
    const seen = new WeakSet();
    const animations = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (preference.matches) return;
        const animation = entry.target.animate([
          { opacity: profile.opacity, transform: 'translateY(' + profile.y + 'px)' },
          { opacity: 1, transform: 'none' }
        ], { duration: profile.duration, delay: Math.min(index, 3) * 55, easing: 'cubic-bezier(.22,1,.36,1)' });
        animations.add(animation);
        animation.finished.catch(() => {}).finally(() => animations.delete(animation));
      });
    }, { threshold: .12 });
    function scan() {
      if (preference.matches) return;
      const firstSection = main.querySelector('section');
      main.querySelectorAll('h2, [data-motion-reveal="item"], .product-card, .gate-product-card, .space-event-card').forEach(element => {
        if (seen.has(element) || firstSection?.contains(element) || element.closest('[data-no-scroll-motion], [aria-hidden="true"], [data-product-section-nav], nav, form, [role="dialog"], [style*="transform"], #mlzeni-v-pohybu, .pdpc-gallery')) return;
        if (element.parentElement?.closest('[data-motion-reveal="item"], .product-card, .gate-product-card, .space-event-card')) return;
        seen.add(element);
        if (element.getBoundingClientRect().top > window.innerHeight * .85) observer.observe(element);
      });
    }
    let frame = 0;
    const mutation = new MutationObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(scan); });
    mutation.observe(main, { childList: true, subtree: true });
    const onPreference = () => { if (preference.matches) { observer.disconnect(); animations.forEach(a => a.cancel()); } else scan(); };
    preference.addEventListener('change', onPreference);
    scan();
    return () => { observer.disconnect(); mutation.disconnect(); cancelAnimationFrame(frame); animations.forEach(a => a.cancel()); preference.removeEventListener('change', onPreference); };
  }, [pathname]);
  return null;
}
