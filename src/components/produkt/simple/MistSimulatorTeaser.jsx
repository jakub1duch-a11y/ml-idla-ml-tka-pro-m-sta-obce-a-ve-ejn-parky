import React from 'react';

export default function MistSimulatorTeaser() {
  return (
    <section className="border-b border-border bg-background px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase text-[var(--brand-cyan-dark)]">// Simulátor</p>
          <h2 className="mt-3 text-[clamp(1.7rem,6vw,2.4rem)] font-bold text-foreground">Kam vítr odnese mlhu?</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">Nastavte rychlost a směr větru a sledujte, kam se mlha přesune. Simulátor počítá se sestavou mlžítek STÉBLO, chování mlhy ve větru platí obecně.</p>
        </div>
        <a href="/aplikace/mlha-ve-vetru.html" className="ds-btn-secondary inline-flex items-center">Spustit simulátor</a>
      </div>
    </section>
  );
}