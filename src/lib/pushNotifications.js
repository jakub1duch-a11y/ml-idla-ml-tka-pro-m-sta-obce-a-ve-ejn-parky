import { base44 } from '@/api/base44Client';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((c) => c.charCodeAt(0)));
}

export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

const registrationKey = 'mz_push_registered_v1';
let registered = false;

export function hasLocalPushRegistration() {
  if (Notification.permission !== 'granted') return false;
  try { return registered || localStorage.getItem(registrationKey) === '1'; }
  catch { return registered; }
}

function within(promise, ms = 10000) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Push unavailable')), ms);
  });
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
}

export function pushSupported() {
  return typeof window !== 'undefined' && window.isSecureContext && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

export async function subscribeToPush() {
  if (!pushSupported()) return false;

  const permission = Notification.permission === 'default'
    ? await Notification.requestPermission()
    : Notification.permission;
  if (permission !== 'granted') return false;

  if (hasLocalPushRegistration()) return true;
  const reg = await within(navigator.serviceWorker.ready);
  const existing = await reg.pushManager.getSubscription();

  let sub = existing;
  if (!sub) {
    const res = await within(base44.functions.invoke('getVapidPublicKey', {}));
    if (!res.data?.publicKey) throw new Error('Push key unavailable');
    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(res.data.publicKey),
    });
  }

  const json = sub.toJSON();
  await base44.entities.PushSubscription.create({
    endpoint: json.endpoint,
    p256dh: json.keys.p256dh,
    auth: json.keys.auth,
    user_agent: navigator.userAgent,
  });

  registered = true;
  try { localStorage.setItem(registrationKey, '1'); } catch { /* storage unavailable */ }
  return true;
}