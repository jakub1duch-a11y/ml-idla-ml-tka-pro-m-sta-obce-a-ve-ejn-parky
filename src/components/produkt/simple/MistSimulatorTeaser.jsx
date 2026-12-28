import React from 'react';

export default function MistSimulatorTeaser() {
  return (
    <section className="mist-simulator-teaser px-5 py-14 sm:px-8 lg:px-10">
      <div className="mist-simulator-inner mx-auto max-w-5xl">
        <div>
          <p className="font-mono text-xs uppercase text-cyan-100">// Simulátor</p>
          <h2 className="mt-3 text-[clamp(1.7rem,6vw,2.4rem)] font-bold text-white">Kam vítr odnese mlhu?</h2>
          <p className="mt-3 max-w-xl text-white/90">Nastavte rychlost a směr větru a sledujte, kam se mlha přesune. Simulátor počítá se sestavou mlžítek STÉBLO, chování mlhy ve větru platí obecně.</p>
        </div>
        <a href="/aplikace/mlha-ve-vetru.html" className="mist-config-submit inline-flex items-center">Spustit simulátor</a>
      </div>
    </section>
  );
}