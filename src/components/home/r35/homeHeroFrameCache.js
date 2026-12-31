// HEKR R05 — own implementation of the MotionSites cinematic-scroll bounded-frame principle.
// No copied external code, network provider or runtime video seek.
const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number(v)||0));
export const FRAME_CACHE_LIMIT=8;
export const FRAME_PENDING_LIMIT=2;
export function frameIndex(relative,count){return Math.round(clamp(relative,0,1)*Math.max(0,count-1));}
export function frameWindow(index,direction,count,max=FRAME_CACHE_LIMIT){
 const want=clamp(index,0,count-1),dir=direction<0?-1:1,items=[];
 const add=n=>{if(n>=0&&n<count&&!items.includes(n)&&items.length<max)items.push(n);};
 add(want);
 for(let offset=1;offset<=5;offset++)add(want+offset*dir);
 for(let offset=1;offset<=2;offset++)add(want-offset*dir);
 // At either end, fill the remaining slots on the available side.
 for(let offset=1;items.length<Math.min(max,count)&&offset<count;offset++){
  add(want+offset*dir);add(want-offset*dir);
 }
 return items;
}
export function validSequence(value){
 return !!value&&typeof value==='object'&&typeof value.basePath==='string'&&
  /^\/media\/(?:hekr-r05-qa|home-frames)\/[a-z0-9-]+\/$/.test(value.basePath)&&
  Number.isInteger(value.count)&&value.count>=2&&value.count<=240&&
  Number.isInteger(value.width)&&Number.isInteger(value.height)&&
  value.width>=320&&value.width<=2560&&value.height>=180&&value.height<=2560&&
  value.format==='webp'&&value.digits===3;
}
export function sequenceFrameUrl(sequence,index){return sequence.basePath+String(index).padStart(sequence.digits,'0')+'.webp';}
