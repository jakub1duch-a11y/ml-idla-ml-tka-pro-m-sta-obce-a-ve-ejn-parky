import React from 'react';

// Schéma proudění mlhy pro jeden pohled. Souřadnice jsou ilustrační, nejde o kalibrovaný fyzikální model.
export default function MistModelScene({ view, wind, direction, drift, spread, visibility, active }) {
  const top = view === 'top';
  const angle = direction * Math.PI / 180;
  return <svg viewBox="0 0 480 340" className={'mist-view-layer mist-view-' + view} aria-hidden="true">
    <defs>
      <pattern id={'mist-grid-' + view} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#7195a0" opacity=".16" /></pattern>
      <radialGradient id={'mist-cloud-' + view}><stop offset="0" stopColor="#e4fcff" stopOpacity=".55" /><stop offset="1" stopColor="#e4fcff" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="480" height="340" fill={'url(#mist-grid-' + view + ')'} />
    {!top && <path d="M16 292H464" stroke="#8eb4bb" strokeWidth="2" />}
    <g transform={top ? 'translate(240 170) rotate(' + direction + ')' : 'translate(150 145)'} opacity={visibility}>
      {Array.from({ length: 7 }, (_, i) => { const a = (i - 3) * .65; const x = top ? Math.cos(a) * spread + drift * .55 : (Math.cos(a) * spread + drift * .55 * Math.cos(angle)); const y = top ? Math.sin(a) * spread : (i - 3) * 12 + 35; return <ellipse key={i} cx={x} cy={y} rx={spread + drift * .38} ry={spread * .62} fill={'url(#mist-cloud-' + view + ')'} />; })}
      {Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; const x = Math.cos(a) * spread + (top ? drift : drift * Math.cos(angle)); const y = top ? Math.sin(a) * spread : (i - 9) * 5 + 30; return <path key={i} className={active ? 'journey-flow-moving' : undefined} d={'M0 0 Q' + (x * .42) + ' ' + (y * .16) + ' ' + x + ' ' + y} stroke="#bceff2" strokeWidth="1.3" strokeDasharray="3 8" strokeLinecap="round" fill="none" />; })}
    </g>
    {top ? <circle cx="240" cy="170" r="10" stroke="#92e7e8" fill="#0e5260" strokeWidth="2" /> : <g stroke="#92e7e8" strokeWidth="6" strokeLinecap="round"><path d="M150 290V145" fill="none" /><circle cx="150" cy="145" r="5" fill="#92e7e8" /></g>}
    <text x="20" y="27" fill="#c8e5e9" fontSize="12">Schematický zdroj mlhy</text>
    {wind > 0 && <g transform={'translate(430 48) rotate(' + direction + ')'} stroke="#74dce0" strokeWidth="3" fill="none"><path d="M-23 0H18M7 -9L18 0L7 9" /></g>}
  </svg>;
}