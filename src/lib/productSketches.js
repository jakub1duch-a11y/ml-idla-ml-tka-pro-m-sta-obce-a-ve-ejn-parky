// Orientační 3D skicy výrobků z ohýbané trubky. Rozměry v metrech podle katalogových údajů
// a studiových snímků; trysky slouží jen jako zdroj orientační simulace mlhy.
const DEG = Math.PI / 180;

// Jeden ohnutý sloup: rovná část a oblouk k hlavě. `tipAngle` je úhel konce oblouku.
function stalk({ x = 0, z = 0, dir = 1, straight, reach, top, tipAngle, nozzleAngles }) {
  const rx = reach / (1 - Math.cos(tipAngle * DEG));
  const ry = (top - straight) / Math.sin(tipAngle * DEG);
  const at = (t) => [x + dir * rx * (1 - Math.cos(t * DEG)), straight + ry * Math.sin(t * DEG), z];
  const path = [];
  for (let y = 0; y < straight; y += 0.2) path.push([x, y, z]);
  for (let t = 0; t <= tipAngle; t += 6) path.push(at(t));
  const nozzles = nozzleAngles.map((t) => ({ p: at(t), d: [dir * Math.cos(t * DEG) * 0.7, -Math.sin(t * DEG) - 0.2, 0] }));
  return { path, nozzles };
}

const steblo = (options) => stalk({ straight: 1.05, reach: 1.2, top: 2.3, tipAngle: 84, nozzleAngles: [34, 50, 66, 82], ...options });
const bendy = (options) => stalk({ straight: 1.5, reach: 0.6, top: 2, tipAngle: 80, nozzleAngles: [5, 22, 40, 58, 76], ...options });

const compose = (parts, extra = {}) => ({
  radius: 0.035,
  tubes: parts.map((part) => part.path),
  nozzles: parts.flatMap((part) => part.nozzles),
  ...extra,
});

const ring = [[-0.5, -0.95, 0]];
for (let a = 240; a >= -60; a -= 7.5) ring.push([Math.cos(a * DEG), Math.sin(a * DEG), 0]);
ring.push([0.5, -0.95, 0]);

const pair = [steblo({ x: 0.036 }), steblo({ x: -0.036, dir: -1 })];

const SKETCHES = {
  'mlzitko-kruh': { radius: 0.035, tubes: [ring], footRadius: 0.1, feet: [[-0.5, -0.96, 0], [0.5, -0.96, 0]] },
  'mlzitko-steblo': compose([steblo()]),
  'mlzitko-2-stebla': compose(pair),
  'bendy-back-to-back': compose(pair, { footRadius: 0.16, feet: [[0, 0, 0]] }),
  'mlzna-brana-steblo': compose([steblo({ x: -1.5 }), steblo({ x: 1.5, dir: -1 })]),
  'bendy-alej': compose([-2, 0, 2].map((z) => steblo({ z }))),
  'mlzitko-bendy': compose([bendy()], { radius: 0.03 }),
  'linea-mlzitko': {
    radius: 0.03,
    tubes: [[[0, 0, 0], [0, 2.3, 0]]],
    footRadius: 0.14,
    feet: [[0, 0, 0]],
    nozzles: [2.17, 1.99, 1.8].flatMap((y) => [{ p: [0.03, y, 0], d: [1, -0.15, 0] }, { p: [-0.03, y, 0], d: [-1, -0.15, 0] }]),
  },
};

export const getProductSketch = (slug) => SKETCHES[slug] || null;