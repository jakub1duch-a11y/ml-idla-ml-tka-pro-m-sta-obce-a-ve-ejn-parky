import React, { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { pushSupported, subscribeToPush, hasLocalPushRegistration } from '@/lib/pushNotifications';

const dismissedKey = 'mz_notif_dismissed';
const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const set = (key) => { try { localStorage.setItem(key, '1'); } catch { /* storage unavailable */ } };

export default function NotificationPrompt() {
  const { isAuthenticated } = useAuth();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    let timer;
    function evaluate() {
      clearTimeout(timer);
      if (!isAuthenticated || !pushSupported() || Notification.permission === 'denied' ||
          get(dismissedKey) || hasLocalPushRegistration() ||
          !['accepted', 'essential'].includes(get('cookie_consent'))) {
        setVisible(false);
        return;
      }
      timer = setTimeout(() => setVisible(true), 2500);
    }
    evaluate();
    window.addEventListener('mlzidla:cookie-consent', evaluate);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mlzidla:cookie-consent', evaluate);
    };
  }, [isAuthenticated]);

  const dismiss = () => {
    set(dismissedKey);
    setVisible(false);
  };

  const enable = async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError(false);
    try {
      if (await subscribeToPush()) setVisible(false);
      else dismiss();
    } catch {
      setError(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  };

  if (!visible || !isAuthenticated) return null;
  return (
    <aside aria-label="Upozornění MLŽIDLA.cz" className="mlz-install-notice fixed bottom-5 left-1/2 z-[200] w-[calc(100%-2rem)] max-w-[25rem] -translate-x-1/2 rounded-2xl border border-[#DCE5E9] bg-white p-3.5 text-[#2B3A42] shadow-lg sm:p-4">
      <div className="flex items-start gap-3">
        <Bell size={19} aria-hidden="true" className="mt-1 shrink-0 text-[#006C82]" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Upozornění na novinky</p>
          <p className="mt-0.5 text-xs leading-normal text-[#52636E]">Nové realizace a produkty přímo na tomto zařízení.</p>
          {error && <p role="status" className="mt-1.5 text-xs text-[#8B3020]">Přihlášení k upozorněním se nezdařilo. Zkuste to znovu.</p>}
          <div className="mt-2 flex flex-wrap items-center gap-x-3">
            <button type="button" onClick={enable} disabled={loading} className="min-h-11 rounded-full bg-[#006C82] px-4 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C82] disabled:opacity-60">
              {loading ? 'Povoluji…' : error ? 'Zkusit znovu' : 'Povolit'}
            </button>
            <button type="button" onClick={dismiss} className="min-h-11 rounded px-2 text-sm text-[#52636E] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#006C82]">Ne, díky</button>
          </div>
        </div>
      </div>
    </aside>
  );
}
