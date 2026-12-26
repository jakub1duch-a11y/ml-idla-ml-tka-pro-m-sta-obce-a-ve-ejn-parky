import { base44 } from '@/api/base44Client';
import { configureMetaPixel, trackMetaEvent, updateMetaConsent } from '@/lib/meta';
import { publicAnalyticsUrl, hasPublicAnalyticsConsent, createLeadTracker } from '@/lib/analyticsContract';

const GOOGLE_ADS_ID = 'AW-18276263329';
// Google Ads conversion action label must come from the concrete Google Ads conversion action.
// Keep empty until the real label is available — this prevents false/invalid conversion hits.
const GOOGLE_ADS_CONVERSION_LABEL = 'RcQVCNuc79McEKHL5opE';
const GOOGLE_ADS_PHONE_CONVERSION_LABEL = 'zqF5CKLzmsYcEKHL5opE';
const CONSENT_STORAGE_KEY = 'cookie_consent';

let initPromise = null;
let measurementId = '';
let listenersInstalled = false;
let lastPageView = '';
let routeConsent = null;
const pendingPageViews = new Set();
function canTrack() {
  try { return typeof window !== 'undefined' && hasPublicAnalyticsConsent(window.localStorage, window.location.href); } catch { return false; }
}

function defineGtag() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
  }
}

function safeGtag(...args) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

function consentState(value) {
  const accepted = value === 'accepted';
  return {
    analytics_storage: accepted ? 'granted' : 'denied',
    ad_storage: accepted ? 'granted' : 'denied',
    ad_user_data: accepted ? 'granted' : 'denied',
    ad_personalization: accepted ? 'granted' : 'denied',
  };
}

function setDefaultConsent() {
  if (typeof window === 'undefined') return;
  defineGtag();
  let stored = '';
  try { stored = localStorage.getItem(CONSENT_STORAGE_KEY) || ''; } catch (_) {}
  safeGtag('consent', 'default', {
    ...consentState(stored),
    wait_for_update: 500,
  });
}

export function updateGoogleConsent(value) {
  if (typeof window === 'undefined') return;
  defineGtag();
  safeGtag('consent', 'update', consentState(value));
}

function installGlobalListeners() {
  if (typeof window === 'undefined' || listenersInstalled) return;
  listenersInstalled = true;

  window.addEventListener('mlzidla:cookie-consent', (event) => {
    const consentEvent = /** @type {CustomEvent} */ (event);
    const value = consentEvent.detail?.value || 'essential';
    updateGoogleConsent(value);
    updateMetaConsent(value);
    if (value === 'accepted') {
      // Initial route tracking may have run before consent was granted.
      // Record the current page only after analytics becomes available.
      void initGoogleAnalytics().then((ready) => {
        if (ready) trackPageView(`${window.location.pathname}${window.location.search}`, document.title);
      });
    }
  });

  const startedForms = new WeakSet();
  document.addEventListener('focusin', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const form = target?.closest?.('form');
    if (!form || startedForms.has(form)) return;
    startedForms.add(form);
    void emit('form_start', {
      form_id: form.id || form.getAttribute('name') || 'web_form',
      page_path: window.location.pathname,
    });
  }, { capture: true });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const anchor = target?.closest?.('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (href.startsWith('tel:')) {
      void emit('phone_click', { contact_type: 'phone', page_path: window.location.pathname }).then((sent) => { if (sent && canTrack()) sendToGoogleAdsPhone(); });
      return;
    }
    if (href.startsWith('mailto:')) {
      void emit('email_click', { contact_type: 'email', page_path: window.location.pathname });
      return;
    }

    let externalUrl = null;
    try { externalUrl = new URL(href, window.location.origin); } catch (_) {}
    const socialHost = externalUrl?.hostname?.replace(/^www\./, '').toLowerCase() || '';
    const isInstagram = socialHost === 'instagram.com' || socialHost.endsWith('.instagram.com');
    const isFacebook = socialHost === 'facebook.com' || socialHost.endsWith('.facebook.com') || socialHost === 'fb.com' || socialHost.endsWith('.fb.com') || socialHost === 'm.me';
    if (isInstagram || isFacebook) {
      void emit('social_click', {
        network: isInstagram ? 'instagram' : 'facebook',
        link_url: externalUrl.href,
        link_text: (anchor.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
        page_path: window.location.pathname,
      });
      return;
    }

    if (href.startsWith('/') || href.startsWith(window.location.origin)) {
      let targetPath = href;
      try { targetPath = new URL(href, window.location.origin).pathname; } catch (_) {}
      const importantTargets = ['/poptavka', '/kontakt', '/kalkulacka', '/ai-vizualizace', '/smart-ovladani', '/ke-stazeni', '/katalog-mlzitek', '/mlzidla-mlzitka', '/pronajem', '/reference', '/kategorie'];
      if (importantTargets.some((target) => targetPath.startsWith(target))) {
        void emit('cta_click', {
          cta_target: targetPath,
          cta_text: (anchor.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
          page_path: window.location.pathname,
        });
      }
    }
  }, { capture: true });

  const observedSections = new Set();
  const seenSections = new Set();
  const observeSections = () => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.45) return;
        const section = entry.target;
        const heading = section.querySelector?.('h1,h2,h3');
        const label = section.getAttribute('data-analytics-section') || section.id || heading?.textContent?.trim().replace(/\s+/g, ' ').slice(0, 80) || 'section';
        const key = `${window.location.pathname}:${label}`;
        if (seenSections.has(key)) return;
        seenSections.add(key);
        void emit('section_view', { section_name: label, page_path: window.location.pathname });
        observer.unobserve(section);
      });
    }, { threshold: [0.45] });
    document.querySelectorAll('main section, [data-analytics-section]').forEach((section) => {
      if (observedSections.has(section)) return;
      observedSections.add(section);
      observer.observe(section);
    });
    const mutation = new MutationObserver(() => {
      document.querySelectorAll('main section, [data-analytics-section]').forEach((section) => {
        if (observedSections.has(section)) return;
        observedSections.add(section);
        observer.observe(section);
      });
    });
    mutation.observe(document.body, { childList: true, subtree: true });
  };
  window.setTimeout(observeSections, 0);

  const playedVideos = new WeakSet();
  document.addEventListener('play', (event) => {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement) || playedVideos.has(video)) return;
    playedVideos.add(video);
    void emit('video_start', {
      video_src: (video.currentSrc || video.getAttribute('src') || '').split('/').pop()?.split('?')[0] || 'video',
      page_path: window.location.pathname,
    });
  }, { capture: true });
  const videoMilestones = new WeakMap();
  document.addEventListener('timeupdate', (event) => {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement) || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const progress = Math.floor((video.currentTime / video.duration) * 100);
    let milestones = videoMilestones.get(video);
    if (!milestones) { milestones = new Set(); videoMilestones.set(video, milestones); }
    for (const milestone of [25, 50, 75]) {
      if (progress < milestone || milestones.has(milestone)) continue;
      milestones.add(milestone);
      void emit('video_progress', {
        video_src: (video.currentSrc || video.getAttribute('src') || '').split('/').pop()?.split('?')[0] || 'video',
        video_percent: milestone,
        page_path: window.location.pathname,
      });
    }
  }, { capture: true });
  document.addEventListener('ended', (event) => {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement)) return;
    void emit('video_complete', {
      video_src: (video.currentSrc || video.getAttribute('src') || '').split('/').pop()?.split('?')[0] || 'video',
      page_path: window.location.pathname,
    });
  }, { capture: true });

  const sentDepths = new Set();
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.round((window.scrollY / max) * 100);
      [25, 50, 75, 90].forEach((depth) => {
        if (pct >= depth && !sentDepths.has(`${window.location.pathname}:${depth}`)) {
          sentDepths.add(`${window.location.pathname}:${depth}`);
          void emit('scroll_depth', { percent_scrolled: depth, page_path: window.location.pathname });
        }
      });
      scrollTicking = false;
    });
  }, { passive: true });
}

function loadScript(id) {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById('mlzidla-google-tag');
    if (existing) {
      if (existing.dataset.loaded === 'true') resolve();
      else {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.id = 'mlzidla-google-tag';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.onload = () => { script.dataset.loaded = 'true'; resolve(); };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export function initGoogleAnalytics() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  // Do not request analytics configuration or load third-party scripts before consent.
  if (!canTrack()) {
    installGlobalListeners();
    return Promise.resolve(false);
  }
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      setDefaultConsent();
      installGlobalListeners();

      const response = await base44.functions.invoke('getPublicAnalyticsConfig', {});
      measurementId = response?.data?.measurementId || '';
      if (!measurementId) throw new Error(response?.data?.error || 'Missing GA4 Measurement ID');

      if (!canTrack()) { initPromise = null; return false; }
      await configureMetaPixel(response?.data?.metaPixelId || '');
      if (!canTrack()) { initPromise = null; return false; }
      defineGtag();
      await loadScript(measurementId);
      if (!canTrack()) { initPromise = null; return false; }
      safeGtag('js', new Date());
      safeGtag('config', measurementId, {
        send_page_view: false,
        anonymize_ip: true,
        page_location: publicAnalyticsUrl(window.location.href)?.href,
      });
      safeGtag('config', GOOGLE_ADS_ID, { send_page_view: false, page_location: publicAnalyticsUrl(window.location.href)?.href });
      return true;
    } catch (error) {
      console.warn('GA4 initialization failed:', error);
      initPromise = null;
      return false;
    }
  })();

  return initPromise;
}

async function emit(eventName, properties = {}) {
  if (!canTrack()) return false;
  const ready = await initGoogleAnalytics();
  const page = typeof window !== 'undefined' ? publicAnalyticsUrl(window.location.href) : null;
  if (!ready || !canTrack() || !page) return false;
  const clean = { ...properties, page_location: page.href, page_path: page.path };
  safeGtag('event', eventName, clean);
  void trackMetaEvent(eventName, clean).catch(() => {});
  return true;
}

function sendToGoogleAds({ transactionId = '', value = 1 } = {}) {
  if (!GOOGLE_ADS_CONVERSION_LABEL || !transactionId || !canTrack()) return;
  safeGtag('event', 'conversion', {
    send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
    value,
    currency: 'CZK',
    ...(transactionId ? { transaction_id: transactionId } : {}),
  });
}

function sendToGoogleAdsPhone() {
  if (!GOOGLE_ADS_PHONE_CONVERSION_LABEL || !canTrack()) return;
  safeGtag('event', 'conversion', {
    send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_PHONE_CONVERSION_LABEL}`,
    value: 1,
    currency: 'CZK',
  });
}

const submitLead = createLeadTracker({canTrack,emit,sendAds:sendToGoogleAds,storage:()=>window.localStorage});
function trackLead(leadType, productName, leadScore, leadId = '', extra = {}) {
  const properties = { lead_type: leadType || 'kontakt', product_name: productName || 'nezadáno', ...extra };
  // ID comes only from the successful storage response. Never synthesize one for a click.
  return submitLead({id:leadId,properties,score:leadScore}).catch(() => false);
}

export function trackPageView(path, title) {
  const allowed=canTrack();
  if(routeConsent!==allowed){routeConsent=allowed; if(typeof window!=='undefined' && typeof window.gtag==='function') updateGoogleConsent(allowed?'accepted':'essential'); updateMetaConsent(allowed?'accepted':'essential');}
  if (!allowed) {lastPageView='';return;}
  const page=publicAnalyticsUrl(window.location.href);
  if(!page || lastPageView===page.href || pendingPageViews.has(page.href)) return;
  pendingPageViews.add(page.href);
  void emit('page_view',{page_location:page.href,page_path:page.path,page_title:title||document.title}).then(sent=>{if(sent)lastPageView=page.href;}).finally(()=>pendingPageViews.delete(page.href)).catch(()=>{});
}

export function trackCooperationFormSubmit(leadId = '') {
  return trackLead('spolupráce', '', 60, leadId);
}

export function trackContactFormSubmit(formType, productName, leadId = '') {
  return trackLead(formType || 'kontakt', productName, 75, leadId);
}

export function trackInquirySubmitted(requestType, productInterest, leadId = '') {
  return trackLead(requestType || 'poptávka', productInterest, 100, leadId);
}

export function trackRentalInquiry(productName, eventType, leadId = '') {
  return trackLead('pronájem GO', productName || 'nezvoleno', 85, leadId);
}

const submitDocumentRequest = createLeadTracker({canTrack,emit:(_,p)=>emit('document_request',{request_id:p.lead_id}),sendAds:()=>{},storage:()=>window.localStorage,prefix:'mlz-analytics-document:v1:'});
export function trackDocumentRequest(id) { return submitDocumentRequest({id,properties:{},score:0}).catch(()=>false); }

export function trackThankYouPageView(source) {
  void emit('thank_you_view', { lead_source: source || 'kontakt' });
}

/**
 * Tracks a concrete step in a segment-specific acquisition funnel.
 * Keep step names stable so GA4 Funnel Exploration can compare segments over time.
 */
export function trackFunnelStep(segment, step, detail = '') {
  const safeSegment = String(segment || 'general').toLowerCase().replace(/[^a-z0-9_]+/g, '_').slice(0, 14);
  const safeStep = String(step || 'unknown').toLowerCase().replace(/[^a-z0-9_]+/g, '_').slice(0, 18);
  const properties = {
    segment: safeSegment,
    funnel_step: safeStep,
    detail: detail || '',
    page_path: typeof window !== 'undefined' ? window.location.pathname : '',
  };
  void emit('funnel_step', properties);
  // Named event keeps funnel reporting possible even before custom dimensions are registered in GA4.
  void emit(`funnel_${safeSegment}_${safeStep}`.slice(0, 40), properties);
}

export function trackGateInterest(productName) {
  void emit('product_interest', { product_type: 'brána', product_name: productName || 'obecná brána' });
}

export function trackMistSculptureInterest(productName) {
  void emit('product_interest', { product_type: 'mlžná plastika', product_name: productName || 'obecná plastika' });
}

export function trackProductSectionEngagement(sectionName) {
  void emit('product_section_view', { section_name: sectionName });
}

export function trackProductView(productName, productSlug, category) {
  void emit('view_item', {
    product_name: productName,
    product_slug: productSlug,
    product_category: category || 'neznámá',
  });
}

export function trackProductClick(productName, productSlug, section) {
  void emit('select_item', {
    product_name: productName,
    product_slug: productSlug,
    section_name: section || 'katalog',
  });
}

export function trackQuickInquiryClick(productName, section) {
  void emit('quick_inquiry_click', {
    product_name: productName || 'bez produktu',
    section_name: section || 'produkt',
  });
}

export function trackProductMediaSelect(productName, mediaType, mediaIndex) {
  void emit('product_media_select', {
    product_name: productName || 'bez produktu',
    media_type: mediaType || 'image',
    media_index: Number(mediaIndex || 0),
    page_path: typeof window !== 'undefined' ? window.location.pathname : '',
  });
}

export function trackProductLightboxOpen(productName, mediaType) {
  void emit('product_lightbox_open', {
    product_name: productName || 'bez produktu',
    media_type: mediaType || 'image',
    page_path: typeof window !== 'undefined' ? window.location.pathname : '',
  });
}

export function trackBlogPostView(title, slug, category) {
  void emit('blog_post_view', {
    post_title: title,
    post_slug: slug,
    post_category: category || 'nezadaná',
  });
}

export function trackReferenceView(name, location, category) {
  void emit('reference_view', {
    reference_name: name,
    reference_location: location || 'nezadaná',
    reference_category: category || 'nezadaná',
  });
}

export function trackNewsletterSignup(source) {
  void emit('sign_up', { method: 'newsletter', source: source || 'web' });
}

export function trackVisualizerRegistration(concept) {
  void emit('sign_up', { method: 'ai_visualizer', concept: concept || 'nezadáno' });
}

export function trackVisualizerGenerated(productName, mode = 'standard') {
  void emit('visualization_complete', { product_name: productName || 'zakázkový návrh', visualization_mode: mode });
}

export function trackVisualizerDownload(productName) {
  void emit('file_download', { file_type: 'ai_visualization', product_name: productName || 'zakázkový návrh' });
}

if (typeof window !== 'undefined') {
  window.trackGateInterest = trackGateInterest;
  window.trackMistSculptureInterest = trackMistSculptureInterest;
  window.trackCooperationFormSubmit = trackCooperationFormSubmit;
  window.trackProductSectionEngagement = trackProductSectionEngagement;
  window.trackProductView = trackProductView;
  window.trackProductClick = trackProductClick;
  window.trackQuickInquiryClick = trackQuickInquiryClick;
  window.trackBlogPostView = trackBlogPostView;
  window.trackReferenceView = trackReferenceView;
  window.trackContactFormSubmit = trackContactFormSubmit;
  window.trackInquirySubmitted = trackInquirySubmitted;
  window.trackRentalInquiry = trackRentalInquiry;
  window.trackThankYouPageView = trackThankYouPageView;
  window.trackFunnelStep = trackFunnelStep;
  window.trackNewsletterSignup = trackNewsletterSignup;
  window.trackVisualizerRegistration = trackVisualizerRegistration;
  window.trackVisualizerGenerated = trackVisualizerGenerated;
  window.trackVisualizerDownload = trackVisualizerDownload;
}
