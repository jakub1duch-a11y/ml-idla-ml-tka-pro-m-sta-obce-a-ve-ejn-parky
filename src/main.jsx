import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import AppErrorBoundary from '@/components/common/AppErrorBoundary'
import '@/index.css'
import '@/styles/architecture-system.css'
import '@/styles/mlzidla-atmosphere.css'
import '@/styles/route-motion.css'
import '@/styles/brand-expressive.css'
import '@/styles/typography-enhanced.css'
import '@/styles/architects-r01.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <AppErrorBoundary><App /></AppErrorBoundary>
)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    if (import.meta.env.DEV) {
      // Dev: never register the SW; unregister any stale worker and clear caches
      // to avoid serving outdated Vite/React chunks that cause React/ReactDOM mismatches.
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => reg.unregister().catch(() => {}));
      }).catch(() => {});
      if (window.caches && caches.keys) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k).catch(() => {}))).catch(() => {});
      }
    } else {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  });
}