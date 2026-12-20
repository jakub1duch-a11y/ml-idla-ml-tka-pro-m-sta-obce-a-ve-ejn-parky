import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ProductSceneToggle({ evening, onChange }) {
  return (
    <div role="group" aria-label="Denní doba vizualizace" className="product-scene-toggle">
      <button type="button" aria-pressed={!evening} onClick={() => onChange(false)}><Sun size={16} aria-hidden="true" />Den</button>
      <button type="button" aria-pressed={evening} onClick={() => onChange(true)}><Moon size={16} aria-hidden="true" />Večer</button>
    </div>
  );
}