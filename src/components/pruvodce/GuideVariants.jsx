import React from 'react';
import { guideVariants } from './guideVariantData';

export default function GuideVariants({ variants }) {
  const rows=guideVariants(variants);
  return (
    <div className="mt-5">
      <h4 className="text-sm font-semibold text-foreground">Varianty z katalogu</h4>
      {!rows.length ? <p className="mt-2 text-sm text-muted-foreground">Varianty upřesníme při konzultaci.</p> :
      <ol className="mt-3 space-y-3">
        {rows.map(v => (
          <li key={v.label} className="rounded-sm border border-border bg-background p-3">
            <div className="flex items-start gap-2"><span className="shrink-0 rounded-sm bg-secondary px-2 py-1 font-mono text-xs font-bold text-secondary-foreground">{v.label}</span><p className="break-all font-semibold text-foreground">{v.name}</p></div>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt className="text-muted-foreground">Rozměr (mm)</dt><dd className="break-words text-foreground">{v.dimensions || 'Neuvedeno'}</dd>
              <dt className="text-muted-foreground">Profil</dt><dd className="break-words text-foreground">{v.profile || 'Neuvedeno'}</dd>
              <dt className="text-muted-foreground">Trysky</dt><dd className="break-words text-foreground">{v.nozzles || 'Neuvedeno'}</dd>
            </dl>
          </li>
        ))}
      </ol>}
    </div>
  );
}
