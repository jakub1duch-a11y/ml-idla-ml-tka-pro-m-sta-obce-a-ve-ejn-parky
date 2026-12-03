// Base44 Product "mlzici-tryska": 1 tryska M2 · 6,4–17,7 l/h.
// Model range, not measured operating performance. Pressure and installation determine actual flow.
export const M2_FLOW_RANGE = [6.4, 17.7];
export function nozzleCountFromProduct(product) {
  const match = String(product?.water_consumption || '').match(/^(\d+)(?:\s*[-–—]\s*(\d+))?\s+trys/i);
  return match ? Number(match[1]) : 1;
}
export function coverageFromProduct(product) {
  const match = String(product?.coverage_area || '').trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:[-–—]\s*(\d+(?:[.,]\d+)?))?\s*m(?:²|2)$/i);
  if (!match) return null;
  return { min:Number(match[1].replace(',','.')), max:Number((match[2]||match[1]).replace(',','.')) };
}
export function m2OperatingRange(count, tariff, hours = 8) {
  const nozzles = Math.max(1, Math.floor(Number(count)||1));
  const hourly = M2_FLOW_RANGE.map(rate => nozzles * rate);
  const litres = hourly.map(rate => rate * hours);
  return {hourly, litres, cost:litres.map(l => l/1000 * tariff)};
}
