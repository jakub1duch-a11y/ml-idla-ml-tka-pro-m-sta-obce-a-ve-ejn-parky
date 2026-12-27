import React from 'react';
import { getOptimizedMediaUrl } from '@/lib/optimizedMedia';

// Řada náhledů jedné skupiny snímků (fotografie realizací nebo vizualizace).
export default function GuideGalleryStrip({ title, note, items, badge, altPrefix, onOpen }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h4 className="text-base font-semibold text-foreground">{title}</h4>
        {badge && <span className="ds-badge-accent">{badge}</span>}
      </div>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.url}>
            <button type="button" onClick={() => onOpen(index)} aria-label={`Zvětšit: ${altPrefix} – ${item.label}`} className="group block w-full text-left">
              <span className="block aspect-[4/3] overflow-hidden border border-border bg-muted">
                <img
                  src={getOptimizedMediaUrl(item.url)}
                  onError={(event) => { if (event.currentTarget.src !== item.url) event.currentTarget.src = item.url; }}
                  alt={`${altPrefix} – ${item.label}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block text-sm text-muted-foreground">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}