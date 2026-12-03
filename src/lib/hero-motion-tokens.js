// Shared implementation tokens for MLŽIDLA cinematic motion typography.
// Kept independent of React for reliable tests and consistent Figma storyboard hand-off.
export const HERO_MOTION = Object.freeze({
  wordStaggerSeconds: 0.09,
  wordDurationSeconds: 0.68,
  descriptionDelaySeconds: 0.62,
  descriptionDurationSeconds: 0.62,
  wordRisePx: 26,
  wordBlurPx: 10,
  scrollRisePx: 72,
});
export function splitMotionWords(value) {
  return String(value ?? '').trim().split(/\s+/u).filter(Boolean);
}
