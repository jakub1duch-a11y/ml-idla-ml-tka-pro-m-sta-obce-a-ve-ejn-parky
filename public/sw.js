// Network-only navigation: never cache public pages or authenticated admin HTML.
// Old code cached any visited URL under /admin and could show the wrong page offline.
const LEGACY_CACHE = 'mlzidla-admin-shell-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await caches.delete(LEGACY_CACHE);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(req).catch(() => new Response(
      '<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MLŽIDLA.cz – připojení není dostupné</title><main style="font:16px system-ui,sans-serif;max-width:35rem;margin:12vh auto;padding:2rem"><h1>Stránka není momentálně dostupná</h1><p>Zkontrolujte připojení a zkuste načíst stránku znovu.</p><button style="padding:.7rem 1.2rem;cursor:pointer" onclick="location.reload()">Zkusit znovu</button></main></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
    ))
  );
});

function localTarget(path) {
  try {
    const target = new URL(typeof path === 'string' ? path : '/', self.location.origin);
    if (target.origin === self.location.origin) return target.href;
  } catch { /* invalid push route */ }
  return self.location.origin + '/';
}

self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data?.json() || {}; } catch { /* use fallback text */ }
  event.waitUntil(self.registration.showNotification(
    typeof payload.title === 'string' && payload.title.trim() ? payload.title.slice(0, 100) : 'MLŽIDLA.cz',
    {
      body: typeof payload.body === 'string' ? payload.body.slice(0, 240) : '',
      data: { url: localTarget(payload.url) },
    }
  ));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = localTarget(event.notification.data?.url);
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const exact = windows.find((client) => client.url === url);
    if (exact) return exact.focus();
    return self.clients.openWindow(url);
  })());
});
