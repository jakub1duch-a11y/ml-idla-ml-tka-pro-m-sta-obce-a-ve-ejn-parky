import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

const DEG = Math.PI / 180;
const arrow = 'flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground';

// Náhled výrobku: orientační 3D skica (bez trysek, bez automatického otáčení) nebo snímky.
// three.js se načte až ve chvíli, kdy se sekce blíží do obrazu.
export default function KruhViewer({ name, photos }) {
  const cardRef = useRef(null);
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const dragRef = useRef(null);
  const [mode, setMode] = useState('3d');
  const [index, setIndex] = useState(0);
  const [angle, setAngle] = useState(16);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    let disposed = false;
    let cleanup = () => {};
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      import('three').then((THREE) => {
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camera.position.set(0, 0, 5);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb1bf, 1.5));
        const key = new THREE.DirectionalLight(0xffffff, 1.6);
        key.position.set(2, 3, 4);
        scene.add(key);

        const points = [new THREE.Vector3(-0.5, -0.95, 0)];
        for (let a = 240; a >= -60; a -= 7.5) points.push(new THREE.Vector3(Math.cos(a * DEG), Math.sin(a * DEG), 0));
        points.push(new THREE.Vector3(0.5, -0.95, 0));
        const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 160, 0.035, 16, false);
        const foot = new THREE.CylinderGeometry(0.1, 0.1, 0.016, 32);
        const steel = new THREE.MeshStandardMaterial({ color: 0xb8c6ce, metalness: 0.45, roughness: 0.38 });
        const group = new THREE.Group();
        group.add(new THREE.Mesh(tube, steel));
        [-0.5, 0.5].forEach((x) => {
          const mesh = new THREE.Mesh(foot, steel);
          mesh.position.set(x, -0.96, 0);
          group.add(mesh);
        });
        scene.add(group);

        const render = () => renderer.render(scene, camera);
        const resize = () => {
          const { clientWidth: w, clientHeight: h } = wrap;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          render();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);
        sceneRef.current = { group, render };
        setReady(true);
        cleanup = () => {
          ro.disconnect();
          tube.dispose();
          foot.dispose();
          steel.dispose();
          renderer.dispose();
          sceneRef.current = null;
        };
      });
    }, { rootMargin: '200px' });
    io.observe(wrap);
    return () => { disposed = true; io.disconnect(); cleanup(); };
  }, []);

  useEffect(() => {
    const current = sceneRef.current;
    if (!current) return;
    current.group.rotation.y = angle * DEG;
    current.render();
  }, [angle, ready]);

  const clamp = (value) => Math.max(-180, Math.min(180, Math.round(value)));
  const onPointerDown = (event) => {
    if (mode !== '3d') return;
    dragRef.current = { x: event.clientX, angle };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event) => {
    const start = dragRef.current;
    if (start) setAngle(clamp(start.angle + (event.clientX - start.x) * 0.6));
  };
  const onPointerUp = () => { dragRef.current = null; };
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else cardRef.current?.requestFullscreen?.();
  };
  const step = (delta) => setIndex((value) => (value + delta + photos.length) % photos.length);
  const is3d = mode === '3d';

  return (
    <section id="tvar" className="scroll-mt-28 bg-card px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div ref={cardRef} className="relative overflow-hidden rounded-[2rem] border border-border bg-muted">
          {photos.length > 0 && (
            <button
              type="button"
              onClick={() => setMode(is3d ? 'photo' : '3d')}
              className={`absolute left-4 top-4 z-10 inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold ${is3d ? 'bg-secondary text-secondary-foreground' : 'bg-card text-foreground'}`}
            >
              {is3d ? 'Fotografie' : '3D skica'}
            </button>
          )}
          <button type="button" onClick={toggleFullscreen} aria-label="Zobrazit na celou obrazovku" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-card text-foreground">
            <Maximize size={16} aria-hidden="true" />
          </button>

          <div
            ref={wrapRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`relative aspect-[4/5] w-full touch-pan-y select-none sm:aspect-[16/10] ${is3d ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full ${is3d ? '' : 'hidden'}`} role="img" aria-label={`Orientační 3D skica mlžítka ${name}, otočení ${angle} stupňů`} />
            {is3d && !ready && <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">Načítám náhled…</p>}
            {!is3d && <img src={photos[index]} alt={`${name}: snímek ${index + 1} z ${photos.length}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
          </div>

          {is3d && (
            <div className="px-5 pb-6 sm:px-8">
              <label htmlFor="kruh-otoceni" className="flex items-baseline justify-center gap-2 text-sm text-muted-foreground">
                Otočení <strong className="text-base font-bold text-foreground">{angle}°</strong>
              </label>
              <input
                id="kruh-otoceni"
                type="range"
                min={-180}
                max={180}
                step={1}
                value={angle}
                onChange={(event) => setAngle(Number(event.target.value))}
                aria-valuetext={`${angle} stupňů`}
                className="mt-2 block h-11 w-full cursor-pointer accent-[hsl(var(--primary))]"
              />
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {is3d ? `${name} · Orientační 3D skica bez osazení trysek` : `${name} · Studiové snímky a návrhové vizualizace · ${index + 1}/${photos.length}`}
          </p>
          {!is3d && photos.length > 1 && (
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Předchozí snímek" className={arrow}><ChevronLeft size={18} aria-hidden="true" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Další snímek" className={arrow}><ChevronRight size={18} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}