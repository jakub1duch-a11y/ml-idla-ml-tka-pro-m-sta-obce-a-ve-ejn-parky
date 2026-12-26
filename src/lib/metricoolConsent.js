// Metricool is a non-essential analytics vendor. Never load its pixel in raw HTML.
import {publicAnalyticsUrl} from '@/lib/analyticsContract';
const CONSENT_STORAGE_KEY = 'cookie_consent';
const SCOPE_STORAGE_KEY = 'metricool_consent_v1';
const PIXEL_ID = 'mlzidla-metricool-pixel';
const PIXEL_URL = 'https://tracker.metricool.com/c3po.jpg?hash=bb945e426b43441b63eec58a1eb36328';
let sentForDocument = false;

export function hasMetricoolConsent() {
  try {
    return !!publicAnalyticsUrl(window.location.href) && window.localStorage.getItem(CONSENT_STORAGE_KEY) === 'accepted'
      && window.localStorage.getItem(SCOPE_STORAGE_KEY) === 'accepted';
  } catch {
    return false;
  }
}

// Set the new scope only from the actual cookie UI where Metricool is disclosed.
// Legacy GA4/Meta consent remains untouched until the visitor chooses again.
export function storeMetricoolConsent(value) {
  try {
    if (value === 'accepted') window.localStorage.setItem(SCOPE_STORAGE_KEY, 'accepted');
    else window.localStorage.removeItem(SCOPE_STORAGE_KEY);
  } catch { /* No storage means no new analytics permission. */ }
}

function updatePixel() {
  if (!hasMetricoolConsent()) {
    const existing = document.getElementById(PIXEL_ID);
    if (existing) { existing.removeAttribute('src'); existing.remove(); }
    return;
  }
  if (sentForDocument || document.getElementById(PIXEL_ID)) return;
  const image = document.createElement('img');
  image.id = PIXEL_ID;
  image.alt = '';
  image.width = 1;
  image.height = 1;
  image.hidden = true;
  image.setAttribute('aria-hidden', 'true');
  sentForDocument = true;
  image.src = PIXEL_URL;
  document.body.appendChild(image);
}

export function startMetricoolConsentTracking() {
  if (typeof window === 'undefined') return () => {};
  updatePixel();
  const storageChanged = (event) => {
    if (event.key === CONSENT_STORAGE_KEY || event.key === SCOPE_STORAGE_KEY || event.key === null) updatePixel();
  };
  window.addEventListener('mlzidla:cookie-consent', updatePixel);
  window.addEventListener('storage', storageChanged);
  return () => {
    window.removeEventListener('mlzidla:cookie-consent', updatePixel);
    window.removeEventListener('storage', storageChanged);
    const existing = document.getElementById(PIXEL_ID);
    if (existing) { existing.removeAttribute('src'); existing.remove(); }
  };
}
