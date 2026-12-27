export const clampProgress = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
export function filmChapter(progress, count) {
  if (!Number.isInteger(count) || count < 1) return { index: 0, progress: 0 };
  const n = clampProgress(progress) * count;
  const index = Math.min(count - 1, Math.floor(n));
  return { index, progress: clampProgress(n - index) };
}
export function filmTime(progress, duration) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return clampProgress(progress) * Math.max(0, duration - Math.min(0.06, duration / 10));
}

