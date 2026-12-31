import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CircleCheck, Maximize } from 'lucide-react';
import { isAvenueDesignPhoto } from '@/lib/productPageMedia';
import { isProductDesignPhoto } from '@/lib/productDesignHero';
import { getLine } from '@/lib/productFamilies';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';

// Úvod produktové stránky podle vzoru KRUHU: velký snímek, název, jedna věta a cesta k poptávce.
export default function ProductSceneHero({ product, image, photos = [], onInquiry, onConfigure }) {
  const reduced=useReducedMotion();
  const features = [product.material, product.pressure, product.micron_size].filter(Boolean);
  const views = [...new Set([image, ...photos].filter(Boolean))].slice(0, 3);
  const [active, setActive] = useState(0);
  const frame = useRef(null);
  useEffect(() => setActive(0), [product.slug]);
  const shown = views[active] || views[0];
  const isDesign = isAvenueDesignPhoto(shown) || isProductDesignPhoto(shown);
  const nativeWideDesign = isDesign && /_FHD_R04[23]_NAVRH/.test(shown||'');

  return (
    <section id="prehled" className="bg-secondary text-secondary-foreground">
      {shown ? (
        <div className="w-full bg-[#EDF5F7] pt-[var(--site-header-height,82px)]">
          <div ref={frame} className={`relative w-full overflow-hidden bg-[#FAF9F6] ${nativeWideDesign ? 'aspect-video' : 'aspect-[4/5] min-h-[300px] sm:aspect-[16/10] lg:aspect-[16/8]'}`}>
            {isDesign && !nativeWideDesign && <img src={shown} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl opacity-40" />}
            <img
              key={shown}
              src={shown}
              srcSet={responsiveProductSrcSet(shown)}
              sizes="100vw"
              alt={`${product.name}: ${isDesign ? 'návrhová vizualizace' : 'pohled'} ${active+1}`}
              fetchPriority="high"
              className={`absolute inset-0 h-full w-full ${nativeWideDesign ? 'object-cover object-center' : isDesign ? 'object-contain object-center' : 'object-contain p-3 sm:p-5'}`}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 bg-secondary px-5 py-3 text-secondary-foreground sm:px-8">
            <span className="text-xs font-semibold">{isDesign ? 'Návrhová vizualizace · provedení dle projektu' : product.slug === 'mlzitko-kapr' ? 'Technický náhled · studiový snímek připravujeme' : 'Produktový náhled'}</span>
            <div className="flex flex-wrap items-center gap-2">
              {views.length > 1 && <div role="group" aria-label="Přepínání pohledu" className="flex rounded-full border border-white/40 p-1">{views.map((url,i)=><button type="button" key={url} onClick={()=>setActive(i)} aria-pressed={i===active} className={`min-h-11 rounded-full px-3 text-sm font-bold ${i===active?'bg-white text-[#081F32]':'text-white'}`}>Pohled {i+1}</button>)}</div>}
              {typeof document !== 'undefined' && document.fullscreenEnabled && <button type="button" className="rounded-full border border-white/40 p-3" aria-label="Celá obrazovka" onClick={()=>frame.current?.requestFullscreen?.()?.catch(()=>{})}><Maximize size={18}/></button>}
            </div>
          </div>
        </div>
      ) : <div className="pt-[var(--site-header-height,82px)]" />}

      <motion.div initial={reduced?false:{y:12}} whileInView={{y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.45,ease:"easeOut"}} className="mx-auto max-w-5xl px-5 pb-10 pt-5 sm:px-8 lg:px-10">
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

        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={onInquiry} className="ds-btn-primary-dark">Poptat cenu mlžítka</button>
          {onConfigure && <button type="button" onClick={onConfigure} className="inline-flex min-h-12 items-center justify-center px-3 text-sm font-semibold text-secondary-foreground underline-offset-4 hover:underline">Podrobná konfigurace</button>}
          <a href="#parametry" className="inline-flex min-h-12 items-center justify-center border border-secondary-foreground/35 px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary-foreground/10">
            Technické údaje
          </a>
        </div>
      </motion.div>
    </section>
  );
}