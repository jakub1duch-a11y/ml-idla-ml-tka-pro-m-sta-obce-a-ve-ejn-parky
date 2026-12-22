// A missing, old, malformed or expired choice never authorizes tracking.
const KEY = 'mlzidla_cookie_choice_v2';
const TTL = 180 * 24 * 60 * 60 * 1000;
export function getCookieChoice(now = Date.now()) {
  try {
    const record = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!record || record.version !== 2 || !['accepted', 'essential'].includes(record.value) ||
        !Number.isFinite(record.at) || record.at > now || now - record.at >= TTL) return '';
    return record.value;
  } catch { return ''; }
}
export function saveCookieChoice(value, now = Date.now()) {
  if (!['accepted', 'essential'].includes(value)) return false;
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: 2, value, at: now }));
    localStorage.removeItem('cookie_consent');
    return true;
  } catch { return false; }
}
export const trackingAllowed = () => getCookieChoice() === 'accepted';
