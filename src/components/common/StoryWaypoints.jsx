import React,{useEffect,useState} from 'react';
export default function StoryWaypoints({items,label='Příběh stránky'}){
 const [active,setActive]=useState(items[0]?.id);
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return;
  const nodes=items.map(x=>document.getElementById(x.id)).filter(Boolean);
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
   if(visible[0])setActive(visible[0].target.id);
  },{rootMargin:'-18% 0px -52% 0px',threshold:0});
  nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect();
 },[items]);
 return <nav aria-label={label} className="mx-auto max-w-6xl px-5 pt-4 sm:px-8 lg:px-10"><ol className="flex flex-wrap gap-2 rounded-xl border border-border bg-background p-2">{items.map((item,i)=><li key={item.id} className="min-w-0"><a href={'#'+item.id} aria-current={active===item.id?'location':undefined} onClick={()=>setActive(item.id)} className={'inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 '+(active===item.id?'bg-secondary text-secondary-foreground':'text-foreground hover:bg-muted')}><span aria-hidden="true" className="font-mono text-xs">{String(i+1).padStart(2,'0')}</span>{item.label}</a></li>)}</ol></nav>
}
