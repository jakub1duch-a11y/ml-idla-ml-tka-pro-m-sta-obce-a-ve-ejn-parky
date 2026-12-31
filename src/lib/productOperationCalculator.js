import { M2_FLOW_RANGE } from './m2OperatingModel.js';

// Czech labels depend on count; 'pro' uses the accusative singular.
export function nozzleCountLabel(count, accusative = false) {
  const n = Number(count);
  if (!Number.isInteger(n) || n < 1) return '';
  return `${n} ${n === 1 ? (accusative ? 'trysku' : 'tryska') : n <= 4 ? 'trysky' : 'trysek'}`;
}

export function knownNozzleCount(product, variantIndex = 0) {
  const variants = Array.isArray(product?.variants) ? product.variants : [];
  if (variants.length) {
    const value = String(variants[variantIndex]?.nozzles ?? '').trim();
    const m = value.match(/^(\d+)(?:\s*(?:ks|trysek|trysky))?$/i);
    return m && Number(m[1]) > 0 ? Number(m[1]) : null;
  }
  const value = String(product?.water_consumption ?? '');
  const match = value.match(/^(\d+)\s+(?:trysek|trysky|trysek\s*M2)\b/i);
  return match && Number(match[1]) > 0 ? Number(match[1]) : null;
}

export function operatingMinutes({ mode, hours, onMinutes = 5, offMinutes = 2, sessions = 10 }) {
  const minutes = Math.max(0, Math.min(24 * 60, Number(hours) * 60 || 0));
  if (mode === 'continuous') return minutes;
  const on = Math.max(0, Number(onMinutes) || 0);
  if (mode === 'sessions') return Math.min(minutes, Math.max(0, Math.floor(Number(sessions) || 0)) * on);
  const off = Math.max(0, Number(offMinutes) || 0);
  if (on <= 0) return 0;
  if (off <= 0) return minutes;
  const cycle = on + off;
  return Math.floor(minutes / cycle) * on + Math.min(on, minutes % cycle);
}

export function estimateM2Water({ nozzles, units = 1, mode = 'continuous', hours = 8, onMinutes = 5, offMinutes = 2, sessions = 10 }) {
  const n = Number(nozzles);
  const count = Number(units);
  if (!Number.isInteger(n) || n <= 0 || !Number.isInteger(count) || count <= 0) return null;
  const activeMinutes = operatingMinutes({ mode, hours, onMinutes, offMinutes, sessions });
  const litres = M2_FLOW_RANGE.map(rate => Math.round(n * count * rate * activeMinutes / 60 * 100) / 100);
  return {
    activeMinutes,
    dutyCycle: Number(hours) > 0 ? activeMinutes / (Number(hours) * 60) : 0,
    totalNozzles: n * count,
    litres,
    cubicMeters: litres.map(v => v / 1000),
    hourlyRate: M2_FLOW_RANGE.map(v => v * n * count),
  };
}
