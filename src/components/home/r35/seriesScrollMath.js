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

// R02: a reversible interface wipe; no scaling or compositing of source photos.
export function seriesWipeGeometry(mix) {
  const p=Number.isFinite(mix)?Math.max(0,Math.min(1,mix)):0;
  const edge=(1-p)*100;
  const bevel=(p===0||p===1)?0:3*Math.sin(Math.PI*p);
  const clamp=value=>Math.round(Math.max(0,Math.min(100,value))*10000)/10000;
  const top=clamp(edge+bevel), bottom=clamp(edge-bevel);
  return {
    clipPath:`polygon(${top}% 0, 100% 0, 100% 100%, ${bottom}% 100%)`,
    seamClip:`polygon(${clamp(top-.12)}% 0, ${clamp(top+.12)}% 0, ${clamp(bottom+.12)}% 100%, ${clamp(bottom-.12)}% 100%)`,
  };
}
export function seriesRowFocus(position, rowIndex) {
  const cursor=position.index+(position.next===position.index?0:position.mix);
  return Math.max(0,1-Math.abs(rowIndex-cursor));
}
