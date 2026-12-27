import React, { useState, useEffect } from 'react';
import { manualStill, setManualStill } from './usePresentationStill';

// Single, separate accessibility preference. Never placed over a film.
export default function PresentationPreference({ className = '' }) {
  const [still, setStill] = useState(manualStill);
  useEffect(() => {
    const sync = () => setStill(manualStill());
    window.addEventListener("mlzidla:presentation-preference", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("mlzidla:presentation-preference", sync); window.removeEventListener("storage", sync); };
  }, []);
  return <button type="button" className={className} aria-pressed={still} onClick={() => {
    setManualStill(!still); setStill(!still);
  }}>{still ? 'Povolit automatický pohyb' : 'Omezit automatický pohyb'}</button>;
}
