import React from 'react';

// Vyráběné varianty modelu z produktového katalogu.
export default function GuideVariants({ variants }) {
  return (
    <div>
      <h4 className="text-base font-semibold text-foreground">Možné varianty výroby</h4>
      <p className="mt-1 text-sm text-muted-foreground">Rozměr, profil a osazení tryskami upravíme podle místa instalace.</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {variants.map((variant) => (
          <li key={variant.name} className="border border-border bg-background p-4">
            <p className="font-semibold text-foreground">{variant.name}</p>
            <dl className="mt-2 space-y-1 text-sm text-muted-foreground">
              {variant.dimensions && <div className="flex gap-2"><dt>Rozměr:</dt><dd className="text-foreground">{variant.dimensions} mm</dd></div>}
              {variant.profile && <div className="flex gap-2"><dt>Profil:</dt><dd className="text-foreground">{variant.profile}</dd></div>}
              {variant.nozzles && <div className="flex gap-2"><dt>Trysky:</dt><dd className="text-foreground">{variant.nozzles}</dd></div>}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}