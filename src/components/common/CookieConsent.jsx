import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Cookie, Settings } from 'lucide-react';
import NotificationPrompt from './NotificationPrompt';
import { hasMetricoolConsent, storeMetricoolConsent, startMetricoolConsentTracking } from '@/lib/metricoolConsent';

const STORAGE_KEY = 'cookie_consent';

const COPY = {
  cs: { text: 'Používáme cookies pro zlepšení webu. Analytiku včetně Metricool zapneme jen s vaším souhlasem.', details: 'Zásady ochrany osobních údajů a cookies', essential: 'Pouze nezbytné', accept: 'Přijmout vše', close: 'Zavřít' },
  en: { text: 'We use cookies to improve this website. Analytics, including Metricool, runs only with your consent.', details: 'Privacy and cookie policy', essential: 'Essential only', accept: 'Accept all', close: 'Close' },
  de: { text: 'Wir verwenden Cookies zur Verbesserung der Website. Analysen einschließlich Metricool starten nur mit Ihrer Einwilligung.', details: 'Datenschutz und Cookies', essential: 'Nur notwendige', accept: 'Alle akzeptieren', close: 'Schließen' },
  pl: { text: 'Używamy plików cookie w celu ulepszania witryny. Analitykę, w tym Metricool, uruchamiamy tylko za Twoją zgodą.', details: 'Prywatność i pliki cookie', essential: 'Tylko niezbędne', accept: 'Akceptuj wszystkie', close: 'Zamknij' },
  sk: { text: 'Používame cookies na zlepšenie webu. Analytiku vrátane Metricool spustíme len s vaším súhlasom.', details: 'Ochrana súkromia a cookies', essential: 'Len nevyhnutné', accept: 'Prijať všetko', close: 'Zavrieť' },
  it: { text: 'Utilizziamo cookie per migliorare il sito. Le analisi, incluso Metricool, si attivano solo con il tuo consenso.', details: 'Privacy e cookie', essential: 'Solo essenziali', accept: 'Accetta tutti', close: 'Chiudi' },
};

export default function CookieConsent({ locale = 'cs' }) {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const [preferences, setPreferences] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!['accepted', 'essential'].includes(stored) || (stored === 'accepted' && !hasMetricoolConsent())) setVisible(true);
    const stopMetricool = startMetricoolConsentTracking();
    const reopen = () => { setPreferences(true); setVisible(true); };
    window.addEventListener('mlzidla:open-cookie-settings', reopen);
    return () => {
      window.removeEventListener('mlzidla:open-cookie-settings', reopen);
      stopMetricool();
    };
  }, []);

  const choose = (value) => {
    localStorage.setItem(STORAGE_KEY, value);
    storeMetricoolConsent(value);
    window.dispatchEvent(new CustomEvent('mlzidla:cookie-consent', { detail: { value } }));
    setVisible(false);
    setPreferences(false);
  };

  const copy = COPY[locale] || COPY.cs;

  return (
    <AnimatePresence>
      {visible &&
      <motion.div
        role="region" aria-label={copy.details}
        initial={reducedMotion ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
        className="mlz-cookie-notice fixed bottom-4 max-h-[calc(100dvh-2rem)] overflow-y-auto inset-x-4 sm:inset-x-auto sm:right-4 sm:max-w-sm z-[60] bg-slate-900/95 backdrop-blur-xl text-white rounded-2xl border border-white/10 shadow-2xl shadow-black/30 p-5">
        <button onClick={() => setPreferences((v) => !v)} aria-label={copy.details} aria-expanded={preferences} aria-controls={preferences ? 'mlz-cookie-preferences' : undefined} type="button" className="absolute top-2 right-2 grid h-11 w-11 place-items-center rounded-lg text-white/85 hover:bg-white/10 hover:text-white transition-colors">
          <Settings size={16} />
        </button>
        <div className="flex items-start gap-3 mb-4 pr-12">
          <div className="w-9 h-9 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center shrink-0">
            <Cookie size={16} className="text-cyan" />
          </div>
          <p className="text-sm text-white/90 leading-relaxed">
            {copy.text}{' '}
            <Link to="/gdpr" className="text-cyan hover:underline">{copy.details}</Link>.
          </p>
        </div>
        {preferences && <p id="mlz-cookie-preferences" className="mb-4 text-xs leading-relaxed text-white/75">Nezbytné ukládání zajišťuje fungování webu. Analytika (Google Analytics, Metricool) a marketingové měření (Google Ads, Meta) se aktivují pouze po přijetí všech cookies. Volbu lze kdykoliv změnit na stránce GDPR.</p>}
        {locale === 'cs' && <NotificationPrompt showPreviouslyDismissed={preferences} />}
        <div className="flex flex-wrap items-stretch gap-2">
          <button onClick={() => choose('essential')}
            type="button" className="flex-[1_1_115px] min-h-11 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium transition-colors">
            {copy.essential}
          </button>
          <button onClick={() => choose('accepted')}
            type="button" className="flex-[1_1_115px] min-h-11 px-2.5 py-2 rounded-xl bg-[#006C82] text-white hover:bg-[#005468] text-sm font-bold transition-colors">
            {copy.accept}
          </button>
        </div>
      </motion.div>
      }
    </AnimatePresence>);

}