import React, { useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { pushSupported, subscribeToPush, hasLocalPushRegistration } from '@/lib/pushNotifications';

const dismissedKey = 'mz_notif_dismissed';
const wasDismissed = () => { try { return localStorage.getItem(dismissedKey) === '1'; } catch { return false; } };
const rememberDismissal = () => { try { localStorage.setItem(dismissedKey, '1'); } catch { /* storage unavailable */ } };

export default function NotificationPrompt({ showPreviouslyDismissed = false }) {
  const { isAuthenticated } = useAuth();
  const [closed, setClosed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const busy = useRef(false);

  const dismiss = () => {
    rememberDismissal();
    setClosed(true);
  };

  const enable = async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError(false);
    try {
      if (await subscribeToPush()) setClosed(true);
      else dismiss();
    } catch {
      setError(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  };

  if (!isAuthenticated || closed || !pushSupported() || hasLocalPushRegistration() ||
      (Notification.permission === 'denied' && !loading) ||
      (!showPreviouslyDismissed && wasDismissed())) return null;

  return (
    <section aria-label="Upozornění na novinky" className="mb-3 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5">
      <div className="flex items-start gap-2.5">
        <Bell size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-cyan" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Upozornění na novinky</p>
          <p className="mt-0.5 text-xs leading-relaxed text-white/80">Volitelné. Nové produkty a realizace na tomto zařízení.</p>
          {error && <p role="status" className="mt-1 text-xs text-amber-200">Povolení se nezdařilo. Zkuste to znovu.</p>}
        </div>
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-3">
        <button type="button" onClick={enable} disabled={loading} className="min-h-11 rounded px-2 text-sm font-bold text-white underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-70">
          {loading ? 'Povoluji…' : error ? 'Zkusit znovu' : 'Povolit upozornění'}
        </button>
        <button type="button" onClick={dismiss} className="min-h-11 rounded px-2 text-sm text-white/85 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Ne, díky</button>
      </div>
    </section>
  );
}
