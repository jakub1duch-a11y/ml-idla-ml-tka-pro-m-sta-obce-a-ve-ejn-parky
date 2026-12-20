import { useEffect, useRef, useState } from 'react';

const DEG = Math.PI / 180;
const CAMERA_DISTANCE = 5;
const VIEW_HEIGHT = 2 * CAMERA_DISTANCE * Math.tan(16 * DEG);

// 3D skica výrobku a orientační simulace mlhy. three.js se načte, až se náhled blíží do obrazu;
// mlha se počítá jen ve chvíli, kdy je zapnutá a náhled je vidět.
export default function useSketchScene({ sketch, wrapRef, glRef, mistRef, angle, mist, wind }) {
  const live = useRef({ mist, wind });
  live.current = { mist, wind };
  const api = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!sketch) return undefined;
    const wrap = wrapRef.current;
    let disposed = false;
    let cleanup = () => {};
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      import('three').then((THREE) => {
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({ canvas: glRef.current, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camera.position.set(0, 0, CAMERA_DISTANCE);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb1bf, 1.5));
        const key = new THREE.DirectionalLight(0xffffff, 1.6);
        key.position.set(2, 3, 4);
        scene.add(key);

        const steel = new THREE.MeshStandardMaterial({ color: 0xc3d0d8, metalness: 0.45, roughness: 0.38 });
        const geometries = [];
        const inner = new THREE.Group();
        const addMesh = (geometry, position) => {
          geometries.push(geometry);
          const mesh = new THREE.Mesh(geometry, steel);
          if (position) mesh.position.set(...position);
          inner.add(mesh);
        };
        sketch.tubes.forEach((path) => {
          const curve = new THREE.CatmullRomCurve3(path.map((point) => new THREE.Vector3(...point)));
          addMesh(new THREE.TubeGeometry(curve, 160, sketch.radius, 16, false));
        });
        (sketch.feet || []).forEach((foot) => addMesh(new THREE.CylinderGeometry(sketch.footRadius, sketch.footRadius, sketch.footRadius * 0.16, 32), foot));

        // Model se vycentruje a zmenší tak, aby se vešel do záběru i při otočení.
        const box = new THREE.Box3().setFromObject(inner);
        const size = box.getSize(new THREE.Vector3());
        const scale = Math.min(2 / size.y, 2.1 / Math.hypot(size.x, size.z));
        inner.position.copy(box.getCenter(new THREE.Vector3())).negate();
        const pivot = new THREE.Group();
        pivot.scale.setScalar(scale);
        pivot.add(inner);
        scene.add(pivot);

        const canvas = mistRef.current;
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

        let width = 0;
        let height = 0;
        let modelDrawn = false;
        const render = () => {
          if (!width || !height) return;
          renderer.render(scene, camera);
          modelDrawn = true;
        };
        const resize = () => {
          width = wrap.clientWidth;
          height = wrap.clientHeight;
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          render();
          start();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);

        const nozzles = sketch.nozzles || [];
        const origin = new THREE.Vector3();
        const dir = new THREE.Vector3();
        const point = new THREE.Vector3();
        const jitter = () => (Math.random() - 0.5) * 0.3;
        let particles = [];
        let visible = false;
        let frame = 0;
        let last = 0;
        let spawn = 0;

        const tick = (now) => {
          frame = 0;
          const dt = Math.min((now - last) / 1000 || 0, 0.05);
          last = now;
          if (live.current.mist) {
            spawn += dt * 28;
            while (spawn >= 1) {
              spawn -= 1;
              nozzles.forEach(({ p, d }) => {
                origin.set(...p).applyMatrix4(inner.matrixWorld);
                dir.set(...d).transformDirection(inner.matrixWorld);
                const speed = scale * (1.1 + Math.random() * 0.5);
                particles.push({ x: origin.x, y: origin.y, z: origin.z, vx: (dir.x + jitter()) * speed, vy: (dir.y + jitter()) * speed, vz: (dir.z + jitter()) * speed, age: 0, life: 3 * (0.75 + Math.random() * 0.5) });
              });
            }
          }
          // Kapky rychle přebírají rychlost okolního vzduchu: vítr zleva doprava a pomalé klesání.
          const windSpeed = live.current.wind * scale;
          const follow = Math.min(1, 1.4 * dt);
          ctx.clearRect(0, 0, width, height);
          particles = particles.filter((p) => {
            p.age += dt;
            if (p.age >= p.life) return false;
            p.vx += (windSpeed - p.vx) * follow;
            p.vy += (-0.12 * scale - p.vy) * follow;
            p.vz -= p.vz * follow;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
            const k = p.age / p.life;
            point.set(p.x, p.y, p.z).project(camera);
            const px = (0.04 + 0.42 * k) * scale * height / VIEW_HEIGHT;
            ctx.globalAlpha = 0.15 * Math.min(1, k * 8) * (1 - k) ** 1.4;
            ctx.drawImage(sprite, (point.x + 1) / 2 * width - px / 2, (1 - point.y) / 2 * height - px / 2, px, px);
            return true;
          });
          ctx.globalAlpha = 1;
          if (visible && (live.current.mist || particles.length)) frame = requestAnimationFrame(tick);
        };
        const start = () => {
          if (frame || !visible || !modelDrawn) return;
          last = performance.now();
          frame = requestAnimationFrame(tick);
        };
        const watcher = new IntersectionObserver(([item]) => { visible = item.isIntersecting; start(); }, { threshold: 0.1 });
        watcher.observe(wrap);

        api.current = { pivot, render, start };
        setReady(true);
        cleanup = () => {
          cancelAnimationFrame(frame);
          watcher.disconnect();
          ro.disconnect();
          geometries.forEach((geometry) => geometry.dispose());
          steel.dispose();
          renderer.dispose();
          api.current = null;
        };
      });
    }, { rootMargin: '200px' });
    loader.observe(wrap);
    return () => { disposed = true; loader.disconnect(); cleanup(); };
  }, [sketch, wrapRef, glRef, mistRef]);

  useEffect(() => {
    const current = api.current;
    if (!current) return;
    current.pivot.rotation.y = angle * DEG;
    current.pivot.updateMatrixWorld(true);
    current.render();
  }, [angle, ready]);

  useEffect(() => {
    if (mist) api.current?.start();
  }, [mist, ready]);

  return ready;
}
