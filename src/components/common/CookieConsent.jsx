import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, Settings } from 'lucide-react';
import { getCookieChoice, saveCookieChoice } from '@/lib/cookieConsent';


const COPY = {
  cs: { text: 'Nezbytné cookies umožňují fungování webu. Analytické a marketingové cookies používáme jen s vaším souhlasem.', details: 'Zásady ochrany osobních údajů a cookies', essential: 'Pouze nezbytné', accept: 'Přijmout vše', close: 'Zavřít' },
  en: { text: 'We use cookies to improve how this website works.', details: 'Privacy and cookie policy', essential: 'Essential only', accept: 'Accept all', close: 'Close' },
  de: { text: 'Wir verwenden Cookies, um die Funktion dieser Website zu verbessern.', details: 'Datenschutz und Cookies', essential: 'Nur notwendige', accept: 'Alle akzeptieren', close: 'Schließen' },
  pl: { text: 'Używamy plików cookie, aby poprawić działanie strony.', details: 'Prywatność i pliki cookie', essential: 'Tylko niezbędne', accept: 'Akceptuj wszystkie', close: 'Zamknij' },
  sk: { text: 'Používame cookies na zlepšenie fungovania webu.', details: 'Ochrana súkromia a cookies', essential: 'Len nevyhnutné', accept: 'Prijať všetko', close: 'Zavrieť' },
  it: { text: 'Utilizziamo cookie per migliorare il funzionamento del sito.', details: 'Privacy e cookie', essential: 'Solo essenziali', accept: 'Accetta tutti', close: 'Chiudi' },
};

export default function CookieConsent({ locale = 'cs' }) {
  const [visible, setVisible] = useState(false);
  const [preferences, setPreferences] = useState(false);

  useEffect(() => {
    if (!getCookieChoice()) setVisible(true);
    const reopen = () => { setPreferences(true); setVisible(true); };
    window.addEventListener('mlzidla:open-cookie-settings', reopen);
    return () => window.removeEventListener('mlzidla:open-cookie-settings', reopen);
  }, []);

  const choose = (value) => {
    const previous = getCookieChoice();
    if (!saveCookieChoice(value)) { setVisible(true); return; }
    if (previous === 'accepted' && value === 'essential') { window.location.reload(); return; }
    window.dispatchEvent(new CustomEvent('mlzidla:cookie-consent', { detail: { value } }));
    setVisible(false);
    setPreferences(false);
  };

  const copy = COPY[locale] || COPY.cs;

  return (
    <AnimatePresence>
      {visible &&
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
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
        {preferences && <p id="mlz-cookie-preferences" className="mb-4 text-xs leading-relaxed text-white/75">Nezbytné ukládání zajišťuje fungování webu. Analytika (Google Analytics) a marketingové měření (Google Ads, Meta) se aktivují pouze po přijetí všech cookies. Volbu lze kdykoliv změnit na stránce GDPR.</p>}
        
        <div className="flex flex-wrap items-stretch gap-2">
          <button onClick={() => choose('essential')}
            type="button" className="flex-[1_1_115px] min-h-11 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold transition-colors">
            {copy.essential}
          </button>
          <button onClick={() => choose('accepted')}
            type="button" className="flex-[1_1_115px] min-h-11 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold transition-colors">
            {copy.accept}
          </button>
        </div>
      </motion.div>
      }
    </AnimatePresence>);

}