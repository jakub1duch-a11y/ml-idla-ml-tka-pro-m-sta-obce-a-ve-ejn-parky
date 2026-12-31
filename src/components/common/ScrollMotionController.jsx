import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersStill } from '@/components/motion/usePresentationStill';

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
  // Hekr · gentle turquoise click feedback inspired by editorial product sites.
  // Never changes the click, focus, history, form or route. One transient node.
  useEffect(() => {
    let glow, animation;
    const clear=()=>{animation?.cancel();glow?.remove();glow=null;animation=null;};
    const feedback=event=>{
      if(event.button!==0 || event.pointerType==='touch'||prefersStill()||!Element.prototype.animate)return;
      const control=event.target instanceof Element?event.target.closest('a[href],button:not([disabled])'):null;
      if(!control||!control.closest('.architecture-site')||control.closest('form,[role="dialog"],[aria-disabled="true"]'))return;
      clear();
      const node=document.createElement('span');
      node.setAttribute('aria-hidden','true');
      node.setAttribute('data-hekr-click-feedback','');
      Object.assign(node.style,{position:'fixed',width:'64px',height:'64px',left:event.clientX+'px',top:event.clientY+'px',zIndex:'90',borderRadius:'50%',pointerEvents:'none',background:'radial-gradient(circle,rgba(34,211,238,.32),rgba(34,211,238,.10) 38%,transparent 73%)'});
      document.body.appendChild(node);glow=node;
      animation=node.animate([{transform:'translate(-50%,-50%) scale(.48)',opacity:.85},{transform:'translate(-50%,-50%) scale(1.28)',opacity:0}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
      animation.finished.catch(()=>{}).finally(()=>{node.remove();if(glow===node){glow=null;animation=null;}});
    };
    document.addEventListener('pointerdown',feedback,{passive:true});
    return()=>{document.removeEventListener('pointerdown',feedback);clear();};
  },[]);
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
