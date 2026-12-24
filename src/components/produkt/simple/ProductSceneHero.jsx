import React, { useEffect, useRef, useState } from 'react';
import { CircleCheck, Maximize, Sun, Moon } from 'lucide-react';
import { isAvenueDesignPhoto } from '@/lib/productPageMedia';
import { getLine } from '@/lib/productFamilies';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';

// Úvod produktové stránky podle vzoru KRUHU: velký snímek, název, jedna věta a cesta k poptávce.
export default function ProductSceneHero({ product, image, photos = [], onInquiry }) {
  const features = [product.material, product.pressure, product.micron_size].filter(Boolean);
  const evening = product.slug === 'mlzitko-bendy' ? '/media/reference-stills/r02/nemojov-vecer.webp' : product.slug === 'mlzny-mrak-1414' ? '/media/reference-stills/r02/mrak-related-1.webp' : '';
  const views = [...new Set([image, ...photos.slice(0, 2), evening].filter(Boolean))];
  const eveningIndex = evening ? views.indexOf(evening) : -1;
  const [active, setActive] = useState(0);
  const frame = useRef(null);
  useEffect(() => setActive(0), [product.slug]);
  const shown = views[active] || views[0];

  return (
    <section id="prehled" className="bg-secondary text-secondary-foreground">
      {shown ? (
        <div className="w-full bg-[#FAF9F6] pt-[var(--site-header-height,82px)]">
          <div ref={frame} className="relative flex w-full items-center justify-center overflow-hidden bg-[#FAF9F6] sm:aspect-[16/10] lg:aspect-[16/8]">
            <img
              key={shown}
              src={shown}
              srcSet={responsiveProductSrcSet(shown)}
              sizes="100vw"
              alt={`${product.name}: ${isAvenueDesignPhoto(shown) ? 'návrhová vizualizace sestavy' : 'pohled'} ${active+1}`}
              fetchPriority="high"
              className="block h-auto max-h-[50svh] w-auto max-w-full object-contain sm:absolute sm:inset-0 sm:h-full sm:max-h-none sm:w-full"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 bg-secondary px-5 py-3 text-secondary-foreground sm:px-8">
            <span className="text-xs font-semibold">{isAvenueDesignPhoto(shown) ? 'Návrhová vizualizace sestavy · provedení dle projektu' : shown === evening ? 'Večerní pohled · referenční záběr' : 'Produktový náhled'}</span>
            <div className="flex flex-wrap items-center gap-2">
              {views.length > 1 && <div role="group" aria-label="Přepínání pohledu" className="flex rounded-full border border-white/40 p-1">{views.map((url,i)=><button type="button" key={url} onClick={()=>setActive(i)} aria-pressed={i===active} className={`min-h-11 rounded-full px-3 text-sm font-bold ${i===active?'bg-white text-[#081F32]':'text-white'}`}>{i === eveningIndex ? <><Moon size={14} className="mr-1 inline" /> Večer</> : i === 0 && eveningIndex >= 0 ? <><Sun size={14} className="mr-1 inline" /> Den</> : `Pohled ${i+1}`}</button>)}</div>}
              {typeof document !== 'undefined' && document.fullscreenEnabled && <button type="button" className="rounded-full border border-white/40 p-3" aria-label="Celá obrazovka" onClick={()=>frame.current?.requestFullscreen?.()?.catch(()=>{})}><Maximize size={18}/></button>}
            </div>
          </div>
        </div>
      ) : <div className="h-32" />}

      <div className="mx-auto max-w-5xl px-5 pb-7 pt-4 sm:px-8 lg:px-10">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase text-secondary-foreground">
          <span className="h-0.5 w-8 bg-accent" aria-hidden="true" /> {getLine(product).label}
        </p>
        <h1 className="mt-2 break-words font-bold text-secondary-foreground" style={{ fontSize: 'clamp(2.4rem, 10vw, 5rem)' }}>{product.name}</h1>
        {product.short_description && <p className="mt-3 max-w-xl text-lg text-secondary-foreground/85">{product.short_description}</p>}

        {features.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-secondary-foreground/90">
                <CircleCheck size={18} className="shrink-0 text-accent" aria-hidden="true" /> {feature}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={onInquiry} className="ds-btn-primary-dark">Připravit poptávku</button>
          <a href="#parametry" className="inline-flex min-h-12 items-center justify-center border border-secondary-foreground/35 px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary-foreground/10">
            Technické údaje
          </a>
        </div>
      </div>
    </section>
  );
}