import React from 'react';

export default function SpaceOptionCard({ option, active, onSelect }) {
  const Icon = option.icon;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onSelect(option.value)}
      className={`flex min-h-24 w-full items-start gap-4 border p-5 text-left transition-colors ${active ? 'border-[var(--brand-cyan-dark)] bg-accent/15' : 'border-border bg-card hover:border-primary'}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-muted text-primary">
        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block font-heading text-lg font-semibold text-foreground">{option.title}</span>
        <span className="mt-1 block text-sm text-muted-foreground">{option.text}</span>
      </span>
    </button>
  );
}