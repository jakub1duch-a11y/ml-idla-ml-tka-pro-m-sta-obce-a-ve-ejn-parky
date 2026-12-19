import React, { useEffect, useRef, useState } from 'react';

const DEG = Math.PI / 180;

// Orientační 3D skica tvaru KRUH. Bez trysek, bez automatického otáčení.
// three.js se načte až ve chvíli, kdy se sekce blíží do obrazu.
export default function PdKruhRotate() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const dragRef = useRef(null);
  const [angle, setAngle] = useState(-30);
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
    dragRef.current = { x: event.clientX, angle };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event) => {
    const start = dragRef.current;
    if (start) setAngle(clamp(start.angle + (event.clientX - start.x) * 0.6));
  };
  const onPointerUp = () => { dragRef.current = null; };

  return (
    <section id="tvar" className="scroll-mt-28 bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-[#0B8EC5]">
          <span className="h-px w-6 bg-[#0B8EC5]" aria-hidden="true" /> Tvar výrobku
        </p>
        <h2 className="mt-3 font-heading text-[clamp(1.8rem,6vw,2.8rem)] font-bold leading-[1.08] tracking-[-.03em] text-[#07131D]">Prohlédněte si KRUH ze všech stran</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#5A6B78]">Otočte náhled tahem nebo posuvníkem.</p>

        <div className="mt-7 overflow-hidden rounded-[1.75rem] border border-[#D8E8ED] bg-[radial-gradient(circle_at_50%_30%,#FFFFFF_0%,#EDF6F9_60%,#DCEBF0_100%)]">
          <div
            ref={wrapRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative aspect-[4/5] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[16/10]"
          >
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" role="img" aria-label={`Orientační 3D skica mlžítka KRUH, otočení ${angle} stupňů`} />
            {!ready && <p className="absolute inset-0 flex items-center justify-center text-sm text-[#5A6B78]">Načítám náhled…</p>}
          </div>
          <div className="px-5 pb-6 sm:px-8">
            <label htmlFor="kruh-otoceni" className="flex items-baseline justify-center gap-2 text-sm text-[#3B5461]">
              Otočení <strong className="font-bold text-[#07131D]">{angle}°</strong>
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
              className="mt-3 block h-11 w-full cursor-pointer accent-[#0B6B7A]"
            />
          </div>
        </div>
        <p className="mt-3 text-xs leading-5 text-[#5A6B78]">KRUH · Orientační 3D skica bez osazení trysek. Rozměry a počet trysek potvrzuje technický list konkrétního provedení.</p>
      </div>
    </section>
  );
}