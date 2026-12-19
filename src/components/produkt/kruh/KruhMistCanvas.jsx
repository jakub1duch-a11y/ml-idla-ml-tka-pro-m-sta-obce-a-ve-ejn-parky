import React, { useEffect, useRef } from 'react';

const LIFE = 2.6;

// Pohyblivá mlha nad nehybnou fotografií. Polohy trysek jsou v souřadnicích snímku,
// `fit` popisuje jeho poměr stran a zarovnání (stejné jako object-position fotografie).
export default function KruhMistCanvas({ running, nozzles, target, fit }) {
  const canvasRef = useRef(null);
  const runningRef = useRef(running);
  const startRef = useRef(() => {});

  useEffect(() => {
    runningRef.current = running;
    if (running) startRef.current();
  }, [running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = canvas.parentElement;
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

    let box = { w: 0, h: 0, dw: 0, dh: 0, ox: 0, oy: 0 };
    const resize = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const dw = w / h > fit.aspect ? w : h * fit.aspect;
      const dh = dw / fit.aspect;
      box = { w, h, dw, dh, ox: (w - dw) * fit.x, oy: (h - dh) * fit.y };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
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

    const tick = (now) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      const { w, h, dw, dh, ox, oy } = box;

      if (runningRef.current) {
        spawn += dt * 18;
        while (spawn >= 1) {
          spawn -= 1;
          nozzles.forEach(([nx, ny]) => {
            const angle = Math.atan2((target[1] - ny) * dh, (target[0] - nx) * dw) + (Math.random() - 0.5) * 0.5;
            const speed = dw * (0.07 + Math.random() * 0.04);
            particles.push({ x: ox + nx * dw, y: oy + ny * dh, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: LIFE * (0.75 + Math.random() * 0.5) });
          });
        }
      }

      ctx.clearRect(0, 0, w, h);
      particles = particles.filter((p) => {
        p.age += dt;
        if (p.age >= p.life) return false;
        const k = p.age / p.life;
        const damp = 1 - 1.4 * dt;
        p.vx *= damp;
        p.vy = p.vy * damp + dh * 0.012 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const size = dw * (0.012 + 0.07 * k);
        ctx.globalAlpha = 0.2 * Math.min(1, k * 8) * (1 - k) ** 1.4;
        ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
        return true;
      });
      ctx.globalAlpha = 1;

      if (visible && (runningRef.current || particles.length)) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    startRef.current = start;

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, { threshold: 0.1 });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
    };
  }, [nozzles, target, fit]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}