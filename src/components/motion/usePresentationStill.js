import { useEffect, useState } from 'react';
const KEY = 'mlzidla-presentation-still';
const EVENT = 'mlzidla:presentation-preference';
let memoryStill = false;
export function manualStill() {
  try { return window.localStorage.getItem(KEY) === '1'; } catch { return memoryStill; }
}
export function setManualStill(value) {
  memoryStill = value;
  try { window.localStorage.setItem(KEY, value ? '1' : '0'); } catch {}
  window.dispatchEvent(new Event(EVENT));
}
export function prefersStill({includeHidden=true}={}) {
  return typeof window === 'undefined' || manualStill() || window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData) || (includeHidden && document.hidden);
}
export default function usePresentationStill({keepLayoutWhenHidden=false}={}) {
  const [still, setStill] = useState(()=>prefersStill({includeHidden:!keepLayoutWhenHidden}));
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const sync = () => setStill(prefersStill({includeHidden:!keepLayoutWhenHidden}));
    sync();
    query.addEventListener?.('change', sync);
    connection?.addEventListener?.('change', sync);
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      query.removeEventListener?.('change', sync);
      connection?.removeEventListener?.('change', sync);
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [keepLayoutWhenHidden]);
  return still;
}
