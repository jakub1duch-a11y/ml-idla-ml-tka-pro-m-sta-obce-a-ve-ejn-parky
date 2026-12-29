import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ContextLinks({ eyebrow = 'Související obsah', title = 'Pokračujte podle toho, co právě řešíte.', items = [] }) {
  if (!items.length) return null;
  return (
    <section className="hekr-context-links py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[.18em] text-secondary">{eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl tracking-[-.02em] text-foreground sm:text-4xl">{title}</h2>
        </div>
        <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link key={item.path} to={item.path} className="group flex min-w-0 flex-col gap-3 border-t border-border py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
              <div>
                {item.kicker && <p className="text-xs text-secondary">{item.kicker}</p>}
                <h3 className="mt-2 flex items-start justify-between gap-4 font-heading text-2xl text-foreground">{item.title}<ArrowRight size={19} aria-hidden="true" className="mt-1 shrink-0 text-secondary transition-transform group-hover:translate-x-1" /></h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
              {item.cta && <span className="text-sm font-semibold text-foreground">{item.cta}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}