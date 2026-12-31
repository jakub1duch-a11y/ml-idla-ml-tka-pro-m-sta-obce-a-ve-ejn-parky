import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MistDesignFilm from '@/components/mistlab/MistDesignFilm';
import MistModelScene from '@/components/mistlab/MistModelScene';
import MistHud from '@/components/mistlab/MistHud';
import MistLaunchButton from '@/components/mistlab/MistLaunchButton';

const DEFAULTS = { wind: 1, direction: 0, humidity: 45, temp: 30, play: false, viewMode: 'auto' };
const WIND_NAMES = ['Bezvětří', 'Slabý vítr', 'Mírný vítr', 'Silnější vítr'];

// Jeden model přes celou šířku: začíná z boku a scroll plynule přechází do pohledu shora.
export default function MistModelStage() {
  const reduced = useReducedMotion();
  const [state, setState] = useState(DEFAULTS);
  const set = (patch) => setState((current) => ({ ...current, ...patch }));
  const pin = useRef(null);
  const view = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mix = (value) => view.current?.style.setProperty('--scroll-mix', value.toFixed(3));
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
      pin.current.classList.add('is-pinned');
      const trigger = ScrollTrigger.create({ trigger: pin.current, pin: pin.current.firstElementChild, start: 'top top', end: '+=110%', refreshPriority: 1, onUpdate: (self) => mix(gsap.utils.clamp(0, 1, (self.progress - 0.12) / 0.7)) });
      return () => { trigger.kill(); pin.current?.classList.remove('is-pinned'); mix(0); };
    });
    media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({ trigger: view.current, start: 'top 45%', end: 'top 8%', onUpdate: (self) => mix(self.progress) });
      return () => { trigger.kill(); mix(0); };
    });
    return () => media.revert();
  }, []);

  // Ilustrační souřadnice, NE kalibrovaný fyzikální model.
  const { wind, direction, humidity, temp } = state;
  const scene = {
    wind, direction,
    drift: [0, 48, 100, 152][wind],
    spread: 36 + (3 - wind) * 8,
    visibility: Math.max(.2, Math.min(.85, .55 + (humidity - 45) / 180 - (temp - 30) / 90)),
    active: state.play && !reduced,
  };
  const windName = WIND_NAMES[wind];
  const manualMix = state.viewMode === 'top' ? 1 : (state.viewMode === 'side' || reduced ? 0 : undefined);
  const viewLabel = manualMix === 1 ? 'Pohled shora.' : manualMix === 0 ? 'Pohled z boku.' : 'Pohled se při posouvání mění z bočního na horní.';

  return <section id="mist-model" className="mist-model" data-no-scroll-motion aria-labelledby="mist-model-title">
    <MistDesignFilm>
      <p className="mist-kicker">03 / Model proudění</p>
      <h2 id="mist-model-title">Jak číst proudění mlhy v prostoru</h2>
      <p className="mist-lede">Tečky a světlé proudnice znázorňují pohyb mlhy. Změňte sílu a směr větru, teplotu a vlhkost a sledujte, jak se oblak rozptyluje. Jde o názornou ilustraci, nikoli výpočet ochlazení či dimenzování.</p>
    </MistDesignFilm>
    <div className="mist-model-pin" ref={pin}>
      <div className="mist-model-stage">
        <div>
          <div className="mist-view" ref={view} style={manualMix === undefined ? undefined : { '--mix': manualMix }} role="img" aria-label={'Schematické proudění mlhy: ' + windName + '. ' + viewLabel}>
            <MistModelScene view="side" {...scene} />
            <MistModelScene view="top" {...scene} />
            <p className="mist-view-tag" aria-hidden="true"><span>Pohled z boku</span><span>Pohled shora</span></p>
          </div>
          <p className="mist-model-note">Ilustrační model bez připojení k zařízení. Tvar a částice jsou pouze vysvětlující symboly, nikoli geometrie skutečného mlžítka. Model není podkladem pro dimenzování.</p>
        </div>
        <MistHud state={state} set={set} windName={windName} active={scene.active} reduced={reduced} onReset={() => setState(DEFAULTS)} />
      </div>
    </div>
    <div className="mist-launch-zone">
      <p>V simulátoru nastavíte rychlost a směr větru a uvidíte, kam se mlha přesune.</p>
      <MistLaunchButton />
      <Link className="mist-ghost" to="/jak-to-funguje">Princip nízkotlakého mlžení <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  </section>;
}