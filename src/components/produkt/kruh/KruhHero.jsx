import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CircleCheck, Maximize, Pause, Play } from 'lucide-react';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';
import KruhMistCanvas from '@/components/produkt/kruh/KruhMistCanvas';
import ProductSceneToggle from '@/components/produkt/simple/ProductSceneToggle';

// Polohy trysek odečtené z parkové vizualizace KRUHU (podíl šířky a výšky snímku 1024 × 558).
const NOZZLES = [[0.215, 0.2], [0.265, 0.15], [0.318, 0.115], [0.37, 0.11], [0.42, 0.13], [0.469, 0.18], [0.142, 0.44], [0.137, 0.54], [0.577, 0.42]];
const TARGET = [0.357, 0.5];
const FIT = { aspect: 1024 / 558, x: 0.22, y: 0.5 };

const roundButton = 'flex h-11 w-11 items-center justify-center border border-secondary-foreground/35 bg-secondary/40 text-secondary-foreground backdrop-blur transition-colors hover:bg-secondary/70';

export default function KruhHero(props) {
  return <KruhHeroScene key={props.image} {...props} />;
}

function KruhHeroScene({ product, image, onInquiry, onTechnical }) {
  const stageRef = useRef(null);
  const reduced = useReducedMotion();
  const [running, setRunning] = useState(true);
  const [evening, setEvening] = useState(false);
  const sceneImage = evening ? '/media/gates/kruh-vecer-r02.webp' : image;
  const [imageReady, setImageReady] = useState(false);
  const onImageLoad = ({ currentTarget: img }) => {
    const source = img.currentSrc;
    const decoded = img.decode ? img.decode() : Promise.resolve();
    decoded.then(() => requestAnimationFrame(() => {
      if (img.isConnected && img.currentSrc === source && img.complete && img.naturalWidth > 0) setImageReady(true);
    })).catch(() => setImageReady(false));
  };
  const features = [product.material, product.pressure, product.micron_size].filter(Boolean);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else stageRef.current?.requestFullscreen?.();
  };

  return (
    <section id="prehled" className={`product-sites-hero ${image ? 'has-scene' : ''} bg-secondary text-secondary-foreground`}>
      <div ref={stageRef} className="product-sites-hero-media relative aspect-[9/10] w-full overflow-hidden bg-secondary sm:aspect-[16/10] lg:aspect-[16/8]">
        <img
          src={sceneImage}
          srcSet={responsiveProductSrcSet(sceneImage)}
          sizes="100vw"
          width={1024}
          height={558}
          alt={`${product.name}: ${evening ? 'večerní' : 'denní'} návrhová vizualizace mlžné brány v parku`}
          fetchPriority="high"
          onLoad={onImageLoad}
          onError={() => setImageReady(false)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: evening ? '50% 50%' : '22% 50%' }}
        />
        {imageReady && !reduced && !evening && <KruhMistCanvas running={running} nozzles={NOZZLES} target={TARGET} fit={FIT} />}
        <div className="product-sites-hero-shade pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary to-transparent" />

        <div className="product-sites-hero-controls absolute inset-x-0 bottom-0 flex items-center gap-3 px-5 pb-4 sm:px-8">
          <ProductSceneToggle evening={evening} onChange={setEvening} />
          <span className="product-scene-caption" aria-live="polite">{evening ? 'Večerní vizualizace · osvětlení ilustrační' : 'Denní vizualizace'}</span>
          {imageReady && !reduced && !evening && (
            <button type="button" onClick={() => setRunning((value) => !value)} aria-pressed={!running} aria-label={running ? 'Pozastavit mlhu' : 'Spustit mlhu'} className={roundButton}>
              {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
          )}
          <button type="button" onClick={toggleFullscreen} aria-label="Zobrazit na celou obrazovku" className={`${roundButton} ml-auto`}>
            <Maximize size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="product-sites-hero-copy mx-auto max-w-5xl px-5 pb-10 pt-5 sm:px-8 lg:px-10">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase text-secondary-foreground">
          <span className="h-0.5 w-8 bg-accent" aria-hidden="true" /> Mlžná brána
        </p>
        <h1 className="mt-2 font-bold text-secondary-foreground" style={{ fontSize: 'clamp(3.4rem, 17vw, 6rem)' }}>{product.name}</h1>
        <p className="mt-3 max-w-xl text-lg text-secondary-foreground/85">Průchod jemnou vodní mlhou pro parky, promenády a vstupy do areálů.</p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-secondary-foreground/90">
              <CircleCheck size={18} className="text-accent" aria-hidden="true" /> {feature}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={onInquiry} className="ds-btn-primary-dark">
            Připravit poptávku
          </button>
          <button type="button" aria-haspopup="dialog" aria-controls="technicke-informace" onClick={onTechnical} className="inline-flex min-h-12 items-center justify-center border border-secondary-foreground/35 px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary-foreground/10">
            Technické informace
          </button>
        </div>
      </div>
    </section>
  );
}