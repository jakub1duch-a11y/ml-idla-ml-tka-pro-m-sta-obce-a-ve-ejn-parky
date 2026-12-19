import React, { useEffect, useRef, useState } from 'react';

const PHOTO = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/a9da04783_file_00000000232081f4958d35fbef2a8e2e.png';
// Polohy trysek odečtené ze studiové fotografie (podíl šířky a výšky snímku).
const NOZZLES = [[0.215, 0.25], [0.33, 0.115], [0.5, 0.052], [0.667, 0.115], [0.775, 0.25]];
const TARGET = [0.5, 0.58];
const LIFE = 2.8;

function Toggle({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full border border-[#D3E2E8] bg-white p-1">
      {options.map(([key, text]) => (
        <button
          key={String(key)}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors ${value === key ? 'bg-[#0B2A4A] text-white' : 'text-[#3B5461] hover:text-[#07131D]'}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

// Ilustrace chování mlhy: fotografie, výrobek i pozadí zůstávají nehybné, pohybuje se jen mlha.
export default function PdKruhMistDemo() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const state = useRef({ on: true, wind: false });
  const [on, setOn] = useState(true);
  const [wind, setWind] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => { state.current = { on, wind }; }, [on, wind]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setReduced(true); return undefined; }
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const sctx = sprite.getContext('2d');
    const gradient = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    sctx.fillStyle = gradient;
    sctx.fillRect(0, 0, 64, 64);

    let W = 0;
    let H = 0;
    const resize = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    let particles = [];
    let visible = false;
    let frame = 0;
    let last = 0;
    let spawn = 0;
    let time = 0;

    const tick = (now) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      time += dt;
      const { on: running, wind: breezy } = state.current;

      if (running) {
        spawn += dt * 28;
        while (spawn >= 1) {
          spawn -= 1;
          NOZZLES.forEach(([nx, ny]) => {
            const angle = Math.atan2((TARGET[1] - ny) * H, (TARGET[0] - nx) * W) + (Math.random() - 0.5) * 0.42;
            const speed = W * (0.2 + Math.random() * 0.1);
            particles.push({ x: nx * W, y: ny * H, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: LIFE * (0.75 + Math.random() * 0.5) });
          });
        }
      }

      const gust = breezy ? 1 + 0.3 * Math.sin(time * 0.9) : 0;
      ctx.clearRect(0, 0, W, H);
      particles = particles.filter((p) => {
        p.age += dt;
        if (p.age >= p.life) return false;
        const k = p.age / p.life;
        const damp = 1 - 1.5 * dt;
        p.vx *= damp;
        p.vy = p.vy * damp + H * 0.02 * dt;
        p.x += (p.vx + gust * W * (0.04 + 0.26 * k)) * dt;
        p.y += p.vy * dt;
        const size = W * (0.02 + 0.13 * k);
        ctx.globalAlpha = 0.16 * Math.min(1, k * 8) * (1 - k) ** 1.4;
        ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
        return true;
      });
      ctx.globalAlpha = 1;

      if (visible && (running || particles.length)) frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame && visible) { last = performance.now(); frame = requestAnimationFrame(tick); } };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, { threshold: 0.15 });
    io.observe(wrap);
    wrap.addEventListener('mist-start', start);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener('mist-start', start);
    };
  }, []);

  // Po zapnutí znovu rozběhne smyčku, pokud mezitím doběhla.
  useEffect(() => { if (on) wrapRef.current?.dispatchEvent(new Event('mist-start')); }, [on]);

  return (
    <section id="mlha" className="scroll-mt-28 bg-[#F7FBFD] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-[#0B8EC5]">
          <span className="h-px w-6 bg-[#0B8EC5]" aria-hidden="true" /> Ilustrace
        </p>
        <h2 className="mt-3 font-heading text-[clamp(1.8rem,6vw,2.8rem)] font-bold leading-[1.08] tracking-[-.03em] text-[#07131D]">Jak se mlha z KRUHU chová</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#5A6B78]">Mlha vychází z trysek, postupně se rozptyluje a při vánku uhýbá stranou.</p>

        <div ref={wrapRef} className="relative mt-7 aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-[#D8E8ED] bg-[#E9EDEF]">
          <img src={PHOTO} alt="Studiová fotografie mlžítka KRUH s tryskami v horní části oblouku" width={1024} height={768} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
        </div>

        {reduced ? (
          <p className="mt-4 text-sm text-[#5A6B78]">Pohyb mlhy je vypnutý podle nastavení vašeho zařízení.</p>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <Toggle label="Mlžení" value={on} onChange={setOn} options={[[true, 'Zapnout'], [false, 'Vypnout']]} />
            <Toggle label="Vítr" value={wind} onChange={setWind} options={[[false, 'Bezvětří'], [true, 'Vánek']]} />
          </div>
        )}
        <p className="mt-3 text-xs leading-5 text-[#5A6B78]">Ilustrační ukázka, nikoli záznam skutečného provozu. Skutečný tvar mlhy závisí na tlaku vody, počtu trysek a počasí.</p>
      </div>
    </section>
  );
}