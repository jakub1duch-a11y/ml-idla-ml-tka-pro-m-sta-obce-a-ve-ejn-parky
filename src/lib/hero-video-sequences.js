// No browser APIs: this is also exercised by the GitHub Actions unit tests.
// Original video references are preserved; only duplicate URLs and non-playable links are excluded.
export const HERO_VISIBLE_LIMIT = 5;
export const HERO_CANDIDATE_LIMIT = 12;
export const HERO_MIN_SECONDS = 1.4;

export function pickHeroVideoCandidates(sources, limit = HERO_CANDIDATE_LIMIT) {
  if (!Array.isArray(sources)) return [];
  return [...new Set(sources.filter((src) => typeof src === 'string'
    && (/^https?:\/\//i.test(src) || /^\/media\/reference-videos\/r02\/[a-z\d-]+\.mp4$/i.test(src))
    && /\.(?:mp4|webm)(?:\?.*)?$/i.test(src)))].slice(0, limit);
}

export function shouldSkipMicroHeroClip(duration) {
  return Number.isFinite(duration) && duration > 0 && duration < HERO_MIN_SECONDS;
}
