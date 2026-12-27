import React, { useState } from 'react';
import { manualStill, setManualStill } from './usePresentationStill';

// Single, separate accessibility preference. Never placed over a film.
export default function PresentationPreference({ className = '' }) {
  const [still, setStill] = useState(manualStill);
  return <button type="button" className={className} aria-pressed={still} onClick={() => {
    setManualStill(!still); setStill(!still);
  }}>{still ? 'Povolit automatický pohyb' : 'Omezit automatický pohyb'}</button>;
}
