export const clampProgress = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
export function filmChapter(progress, count) {
  if (!Number.isInteger(count) || count < 1) return { index: 0, progress: 0 };
  const n = clampProgress(progress) * count;
  const index = Math.min(count - 1, Math.floor(n));
  return { index, progress: clampProgress(n - index) };
}
// A Blender shot can provide source-time boundaries in seconds; invalid or missing
// ranges retain the original six-second presentation window.
export function filmTime(progress, duration, range) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  let start = 0, end = Math.min(duration, 6);
  if (Number.isFinite(range?.start) && Number.isFinite(range?.end) &&
      range.start >= 0 && range.end > range.start && range.start < duration) {
    start = range.start;
    end = Math.min(range.end, duration);
  }
  const span = end - start;
  return start + clampProgress(progress) * Math.max(0, span - Math.min(0.06, span / 10));
}
