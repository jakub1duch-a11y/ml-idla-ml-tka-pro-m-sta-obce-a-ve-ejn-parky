const text = (value) => typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';
export function guideVariants(variants) {
  return (Array.isArray(variants) ? variants : []).filter(v => text(v?.name)).map((v, i) => ({
    label: i < 26 ? String.fromCharCode(65+i) : String(i+1),
    name: text(v.name),
    dimensions: text(v.dimensions),
    profile: text(v.profile),
    nozzles: text(v.nozzles),
  }));
}
