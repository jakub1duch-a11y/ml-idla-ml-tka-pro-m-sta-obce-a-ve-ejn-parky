import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import HeroAtmosphere from '@/components/ui/HeroAtmosphere';
import HomeHeroMotion from '@/components/home/new/HomeHeroMotion';
import useHeroVisibility from '@/components/home/new/useHeroVisibility';
import { ArrowRight, Wind, Droplets, Gauge, ShieldCheck } from 'lucide-react';

const benefits = [
{ icon: Wind, text: 'Cíleně osvěžuje pobytovou zónu' },
{ icon: Droplets, text: 'Jemná mlha pro příjemnější pobyt' },
{ icon: Gauge, text: 'Úsporný provoz a chytré řízení' },
{ icon: ShieldCheck, text: 'Odolná nerezová konstrukce' }];

// Primární H1 záměrně obsahuje hlavní produktové dotazy a zůstává přirozený pro návštěvníka.
const headlineWords = ['Mlžítka pro', 'města, obce', 'i zahrady.'];

const desktopQuery = '(min-width: 1024px)';
const mediaRoot = '/media/home-ostrev-r052';

export default function HomeVideoHero() {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const videoRef = useRef(null);
  const visible = useHeroVisibility(heroRef);
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia(desktopQuery).matches);
  const format = desktop ? 'desktop' : 'mobile';
  const poster = mediaRoot + '/' + format + '.webp';

  useEffect(() => {
    const query = window.matchMedia(desktopQuery);
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible && !reduced) video.play().catch(() => {});
    else video.pause();
    return () => video.pause();
  }, [format, visible, reduced]);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '8%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.045]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-5%']);

  return (
    <MotionConfig reducedMotion="user">
    <section ref={heroRef} className="hero-motion-surface ref-editorial-surface relative overflow-hidden bg-[#07131D] text-white" aria-label="MLŽIDLA.CZ hero">
      <div className="relative min-h-[82svh] overflow-hidden">
        <HeroAtmosphere />
        <motion.div
            className="absolute inset-0 h-[108%] w-full"
            style={{ y: mediaY, scale: mediaScale }}
            data-home-parallax="7"
            initial={{ scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
          <img
            data-hero-fallback
            src={poster}
            alt="Návrhová vizualizace mlžítka OSTŘEV v parku"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {!reduced && <video
            key={format}
            ref={videoRef}
            src={mediaRoot + '/' + format + '.mp4'}
            poster={poster}
            muted loop playsInline preload="metadata"
            aria-hidden="true"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />}
        </motion.div>

        <div className="hero-home-colorwash absolute inset-0" />
        <HomeHeroMotion />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#07131D] to-transparent" />

        <div className="relative z-10 mx-auto grid min-h-[82svh] max-w-[1540px] items-center gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-12 xl:px-20">
          <motion.div className="max-w-3xl" style={{ y: copyY }} data-home-reveal initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            <div className="hero-brand-kicker"><span className="hero-brand-kicker__icon"><Droplets size={16} aria-hidden="true" /></span><span>OSTŘEV · návrhová vizualizace</span></div>
            <p className="font-mono text-sm font-bold uppercase tracking-[.22em] text-[#A9E6F5]">MLŽENÍ, KTERÉ DÁVÁ SMYSL</p>
            <h1 className="mt-5 max-w-[11ch] font-semibold leading-[.94] tracking-[-.055em] text-white [font-family:'Manrope',_'Inter',_sans-serif] text-[clamp(2.85rem,13vw,4.6rem)] sm:mt-6 sm:max-w-[10ch] sm:text-6xl lg:text-7xl text-left" aria-label={headlineWords.join(' ')}>
              {headlineWords.map((word, index) =>
                <motion.span
                  key={word}
                  className="hero-headline-word"
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : .52, delay: reduced ? 0 : .12 + index * .075, ease: [0.22, 1, 0.36, 1] }}>
                  {word}
                </motion.span>
                )}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-lg">
              Designová městská i zahradní mlžítka, mlžné brány a mlhoviště pro náměstí, parky, hřiště, sportoviště a terasy. Návrh i chytré řízení podle konkrétního místa.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/poptavka" className="inline-flex min-h-14 items-center gap-3 rounded-2xl bg-[#18B7E6] px-6 py-4 text-sm font-extrabold uppercase tracking-[.04em] text-[#06283A] shadow-[0_22px_60px_rgba(24,183,230,.32)] transition hover:-translate-y-0.5 hover:bg-[#69DDF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07131D]">
                Navrhnout řešení <ArrowRight size={17} />
              </Link>
              <Link to="/katalog-mlzitek" className="inline-flex min-h-14 items-center gap-3 rounded-2xl border border-white/35 bg-white/[.10] px-6 py-4 text-sm font-extrabold uppercase tracking-[.04em] text-white backdrop-blur-md transition hover:border-white/60 hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C6E9]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35"><ArrowRight size={15} /></span>
                Prohlédnout produkty
              </Link>
            </div>
          </motion.div>

          <motion.aside data-home-pointer="10" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }} className="ref-cursor-glow hidden rounded-[2rem] border p-5 lg:block border-white/0 bg-[#000000]/[0.0] backdrop-blur-x0" aria-label="Hlavní přínosy mlžítek">
            <div className="space-y-4">
              {benefits.map(({ icon: Icon, text }) =>
                <div key={text} className="grid grid-cols-[54px_1fr] items-center gap-4 rounded-3xl border p-4 bg-white/[.0] border-white/0">
                  <div className="flex h-11 w-11 items-center justify-center">
                    <Icon size={20} className="text-[hsl(var(--foreground))]" />
                  </div>
                  <p className="text-xl leading-6 text-slate-200 [font-family:'Manrope',_'Inter',_sans-serif] font-bold">{text}</p>
                </div>
                )}
            </div>
          </motion.aside>
        </div>
      </div>

    </section>
    </MotionConfig>);
}