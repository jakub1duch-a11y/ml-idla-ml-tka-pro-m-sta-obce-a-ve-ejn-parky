import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Maximize2, Moon, Pause, Play, Sun } from 'lucide-react';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';

// Reference layout for mist gates: full-bleed photo with overlay controls,
// followed by a dark product panel (kicker, name, claim, feature checks, CTA).
export default function PdKruhHero({ product }) {
  const [mode, setMode] = useState('den');
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);

  const gallery = (Array.isArray(product.gallery_urls) ? product.gallery_urls : [])
    .filter((url) => typeof url === 'string' && url.length > 0);
  const dayImage = product.image_url || gallery[0] || '';
  const eveningImage = gallery[1] || dayImage;
  const image = mode === 'vec' ? eveningImage : dayImage;

  const nozzles = String(product.water_consumption || '').split('·')[0].trim();
  const features = [nozzles || 'Nízkotlaké trysky M2', 'Nerezová ocel', product.micron_size || '50–100 µm'];

  const goFullscreen = () => {
    const node = stageRef.current;
    if (!node) return;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else node.requestFullscreen?.();
  };

  return (
    <section id="prehled" className="bg-[#0B1A20] text-white">
      <div className="relative">
        <div
          ref={stageRef}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B1A20] sm:aspect-[16/11] lg:aspect-[16/8]"
        >
          {image ? (
            <img
              src={image}
              srcSet={responsiveProductSrcSet(image)}
              sizes="100vw"
              width={1600}
              height={1200}
              alt={product.image_alt || `${product.name} — mlžná brána v prostoru`}
              fetchPriority="high"
              className={`absolute inset-0 h-full w-full object-cover transition-[filter,opacity] duration-700 ${mode === 'vec' ? 'brightness-[.62] saturate-[1.05]' : ''} ${paused ? 'opacity-95' : ''}`}
            />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,#16404A_0%,#0B1A20_70%)]" />
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0B1A20] via-[#0B1A20]/70 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-7">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[.2em] text-white/75">Vizualizace</span>
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? 'Přehrát vizualizaci' : 'Pozastavit vizualizaci'}
                aria-pressed={paused}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
              >
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-full bg-white/15 p-1 backdrop-blur" role="group" aria-label="Denní nebo večerní vizualizace">
                <button
                  type="button"
                  onClick={() => setMode('den')}
                  aria-pressed={mode === 'den'}
                  className={`flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${mode === 'den' ? 'bg-white text-[#0B1A20]' : 'text-white/80 hover:text-white'}`}
                >
                  <Sun size={13} aria-hidden="true" /> Den
                </button>
                <button
                  type="button"
                  onClick={() => setMode('vec')}
                  aria-pressed={mode === 'vec'}
                  className={`flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${mode === 'vec' ? 'bg-white text-[#0B1A20]' : 'text-white/80 hover:text-white'}`}
                >
                  <Moon size={13} aria-hidden="true" /> Večer
                </button>
              </div>
              <button
                type="button"
                onClick={goFullscreen}
                aria-label="Zobrazit na celou obrazovku"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
              >
                <Maximize2 size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 pb-9 pt-6 sm:px-8 sm:pb-12 lg:mx-auto lg:max-w-5xl lg:px-10">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.22em] text-[#29C5B7]">
            <span className="h-px w-6 bg-[#29C5B7]" aria-hidden="true" /> Mlžná brána
          </p>
          <h1 className="mt-3 font-heading text-[clamp(2.6rem,11vw,4.5rem)] font-black leading-[.95] tracking-[-.04em]">{product.name}</h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-white/80">
            {product.short_description || 'Průchod jemnou vodní mlhou pro parky, promenády a vstupy do areálů.'}
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-white/90">
                <Check size={15} className="text-[#29C5B7]" aria-hidden="true" /> {feature}
              </li>
            ))}
          </ul>

        </div>
      </div>

      <div className="bg-white px-5 py-9 text-[#0B1A20] sm:px-8 sm:py-12 lg:mx-auto lg:max-w-5xl lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#5A6B78]">Ovládání</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Ruční', 'Časovač', 'SMART SUPLA'].map((option, index) => (
            <span
              key={option}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold ${index === 0 ? 'border-[#29C5B7] text-[#0B1A20]' : 'border-[#D3E2E8] text-[#3B5461]'}`}
            >
              {option}
            </span>
          ))}
          <Link to="/smart-ovladani" className="inline-flex min-h-10 items-center rounded-full border border-dashed border-[#9FC4CE] px-4 text-sm font-semibold text-[#0B6B7A]">
            Poradit s výběrem
          </Link>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-6 text-[#5A6B78]">
          Mlžení spouští a zastavuje obsluha. Časovač i SMART SUPLA jsou volitelné doplňky podle technického řešení.
        </p>

        <div className="mt-6">
          <Link
            to={`/poptavka?produkt=${encodeURIComponent(product.slug)}`}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#29C5B7] px-6 text-base font-bold text-[#0B1A20] transition hover:bg-[#4BE0DD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4BE0DD]"
          >
            Připravit poptávku <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <p className="mt-2.5 text-center text-xs text-[#5A6B78]">Cena na vyžádání</p>
        </div>
      </div>

      <div className="bg-[#05191F] px-5 py-10 sm:px-8 sm:py-14 lg:mx-auto lg:max-w-5xl lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-white/60">Provoz a spotřeba</p>
        <h2 className="mt-3 font-heading text-[clamp(1.8rem,7vw,2.6rem)] font-bold leading-[1.1] tracking-[-.03em] text-white">
          Kolik vody spotřebuje {product.name}?
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
          Orientační výpočet pro {nozzles || '12 trysek M2'} při průtoku 6,4 až 17,7 l/h na trysku. Skutečná spotřeba závisí na tlaku vody a nastavení provozu.
        </p>
      </div>
    </section>
  );
}