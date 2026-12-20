import React from 'react';
import { FileText, Minus, Plus } from 'lucide-react';

export const CONTROLS = [
  { label: 'Ruční', note: 'Mlžení spouští a zastavuje obsluha.' },
  { label: 'Časovač', note: 'Mlžení běží v nastavených časech. Časovač je volitelný doplněk.' },
  { label: 'SMART SUPLA', note: 'Ovládání na dálku a podle zvolených podmínek. Rozsah potvrdíme podle technického řešení.' },
  { label: 'Poradit s výběrem', note: 'Vhodné ovládání doporučíme podle místa a provozu.' },
];

const stepButton = 'flex h-11 w-11 items-center justify-center text-foreground disabled:text-muted-foreground/50';

const chip = (active) => `min-h-11 border px-4 text-sm font-medium transition-colors ${active ? 'border-[var(--brand-cyan-dark)] bg-accent/15 text-foreground' : 'border-border text-foreground hover:border-foreground'}`;

export default function KruhConfigurator({ product, quantity, onQuantity, control, onControl, onInquiry, onTechnical, variants = [], variant, onVariant }) {
  const note = CONTROLS.find((item) => item.label === control)?.note;

  return (
    <section id="konfigurace" className="scroll-mt-28 bg-card px-5 pb-12 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold text-[var(--brand-cyan-dark)]">Konfigurace mlžítka</p>
        <h2 className="mt-2 text-[clamp(2.6rem,12vw,4rem)] font-bold text-foreground">{product.name}</h2>
        <p className="mt-3 max-w-xl text-lg text-muted-foreground">
          {product.short_description} Rozměry a kotvení přizpůsobíme místu.
        </p>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
          <div>
            <p id="kruh-pocet" className="text-base font-bold text-foreground">Počet sestav</p>
            <div role="group" aria-labelledby="kruh-pocet" className="mt-3 inline-flex items-center border border-border">
              <button type="button" onClick={() => onQuantity(quantity - 1)} disabled={quantity <= 1} aria-label="Ubrat sestavu" className={stepButton}><Minus size={16} aria-hidden="true" /></button>
              <span aria-live="polite" className="w-10 text-center text-lg font-bold text-foreground">{quantity}</span>
              <button type="button" onClick={() => onQuantity(quantity + 1)} disabled={quantity >= 20} aria-label="Přidat sestavu" className={stepButton}><Plus size={16} aria-hidden="true" /></button>
            </div>
          </div>
          <button type="button" aria-haspopup="dialog" aria-controls="technicke-informace" onClick={onTechnical} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-foreground underline-offset-4 hover:underline">
            <FileText size={18} strokeWidth={1.5} aria-hidden="true" /> Technické informace
          </button>
        </div>

        {variants.length > 0 && (
          <div className="mt-6 border-t border-border pt-6">
            <p id="produkt-varianta" className="text-base font-bold text-foreground">Varianta</p>
            <div role="group" aria-labelledby="produkt-varianta" className="mt-3 flex flex-wrap gap-2">
              {variants.map((name) => (
                <button key={name} type="button" aria-pressed={variant === name} onClick={() => onVariant(name)} className={chip(variant === name)}>{name}</button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-border pt-6">
          <p id="kruh-ovladani" className="text-base font-bold text-foreground">Ovládání</p>
          <div role="group" aria-labelledby="kruh-ovladani" className="mt-3 flex flex-wrap gap-2">
            {CONTROLS.map(({ label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={control === label}
                onClick={() => onControl(label)}
                className={`min-h-11 border px-4 text-sm font-medium transition-colors ${control === label ? 'border-[var(--brand-cyan-dark)] bg-accent/15 text-foreground' : 'border-border text-foreground hover:border-foreground'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">{note}</p>
        </div>

        <button type="button" onClick={onInquiry} className="ds-btn-primary mt-6 w-full">
          Připravit poptávku
        </button>
        <p className="mt-3 text-sm text-muted-foreground">Cena na vyžádání</p>
      </div>
    </section>
  );
}