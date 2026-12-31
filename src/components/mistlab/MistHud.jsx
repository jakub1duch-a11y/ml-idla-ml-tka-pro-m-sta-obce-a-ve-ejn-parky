import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';

const DIRECTIONS = [[0, 'Doprava', ArrowRight], [90, 'Dolů', ArrowDown], [180, 'Doleva', ArrowLeft], [270, 'Nahoru', ArrowUp]];

// Ovládání podmínek prostředí jako kompaktní HUD nad modelem.
export default function MistHud({ state, set, windName, active, reduced, onReset }) {
  const { wind, direction, temp, humidity, viewMode } = state;
  const selectedView = reduced && viewMode === 'auto' ? 'side' : viewMode;
  const viewModes = reduced ? [['side','Z boku'],['top','Shora']] : [['auto','Posunem'],['side','Z boku'],['top','Shora']];
  return <div className="mist-hud">
    <p className="mist-hud-title"><span>Podmínky prostředí</span><span aria-hidden="true">HUD</span></p>
    <label><span className="mist-hud-row">Vítr <b>{windName}</b></span>
      <input type="range" min="0" max="3" step="1" value={wind} onChange={(e) => set({ wind: +e.target.value })} aria-valuetext={windName} /></label>
    <div><span className="mist-hud-row" id="mist-hud-dir">Směr proudění <b>{DIRECTIONS.find(([value]) => value === direction)[1]}</b></span>
      <div className="mist-hud-dirs" role="group" aria-labelledby="mist-hud-dir">
        {DIRECTIONS.map(([value, label, Icon]) => <button type="button" key={value} aria-pressed={direction === value} aria-label={label} onClick={() => set({ direction: value })}><Icon size={18} aria-hidden="true" /></button>)}
      </div></div>
    <label><span className="mist-hud-row">Teplota vzduchu <b>{temp} °C</b></span>
      <input type="range" min="18" max="38" value={temp} onChange={(e) => set({ temp: +e.target.value })} /></label>
    <label><span className="mist-hud-row">Relativní vlhkost <b>{humidity} %</b></span>
      <input type="range" min="20" max="90" value={humidity} onChange={(e) => set({ humidity: +e.target.value })} /></label>
    <p className="mist-hud-brief" aria-live="polite">{wind === 0 ? 'Bez větru se mlha rozptyluje kolem zdroje podle místního proudění.' : 'Vítr odnáší kapky ve směru proudění.'} {humidity >= 65 ? 'Vyšší vlhkost omezuje odpar.' : 'V sušším vzduchu je větší potenciál odparu.'} Výsledek závisí také na tryskách, tlaku a místě.</p>
    <div><span className="mist-hud-row" id="mist-hud-view">Pohled na proudění</span>
      <div className="mist-hud-views" role="group" aria-labelledby="mist-hud-view">
        {viewModes.map(([mode,label]) => <button type="button" key={mode} aria-pressed={selectedView === mode} onClick={() => set({ viewMode: mode })}>{label}</button>)}
      </div>
    </div>
    <div className="mist-hud-actions">
      {!reduced && <button type="button" onClick={() => set({ play: !state.play })}>{active ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} {active ? 'Pozastavit' : 'Animovat'}</button>}
      <button type="button" onClick={onReset}><RotateCcw size={16} aria-hidden="true" /> Výchozí</button>
    </div>
  </div>;
}