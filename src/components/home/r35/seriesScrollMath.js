// Deterministic scroll position from document-space chapter centers.
export function seriesScrollPosition(centers, target) {
  if (!centers.length || !Number.isFinite(target)) return {index:0, next:0, mix:0, active:0};
  const last=centers.length-1;
  if (target<=centers[0]) return {index:0,next:0,mix:0,active:0};
  if (target>=centers[last]) return {index:last,next:last,mix:0,active:last};
  const next=centers.findIndex(c=>c>=target);
  const index=Math.max(0,next-1);
  const raw=(target-centers[index])/Math.max(1,centers[next]-centers[index]);
  // Hold a readable full composition at both ends, smoothly open its successor.
  const blend=Math.max(0,Math.min(1,(raw-.18)/.64));
  const mix=blend*blend*(3-2*blend);
  return {index,next,mix,active:mix>=.5?next:index};
}
