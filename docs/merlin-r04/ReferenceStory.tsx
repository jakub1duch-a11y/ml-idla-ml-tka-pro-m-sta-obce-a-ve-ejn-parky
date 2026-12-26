import * as React from "react";

export interface ReferenceChapter {
  index: string; // "01" | "02" | "03"
  eyebrow: string;
  title: string;
  body: string;
  proofNote: string;
  mediaSrc: string;
  mediaAlt: string;
  mediaBadge: "REALIZACE · DOLOŽENO" | "VÝROBA · DOLOŽENO" | "VIZUALIZACE · NÁVRH";
  sourceRevision: string;
  mediaApproved: boolean;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  targetVerified: boolean;
}

export interface ReferenceStoryProps {
  variant?: "A" | "B";
  headline?: string;
  subtitle?: string;
  chapters: ReferenceChapter[];
  style?: React.CSSProperties;
}

const isSafeHref = (href: string, verified: boolean): boolean => {
  if (!verified || !href) return false;
  return (
    /^\/(?!\/)[^\s]*$/.test(href) ||
    /^https:\/\/mlzidla\.cz\/[^\s]*$/.test(href) ||
    /^#[a-zA-Z0-9_-]+$/.test(href)
  );
};

import {initR25ReferenceStory} from "./motion";
import "./story.css";
export const copy:ReferenceChapter[]=[
 ["Místo","Stín u cesty v Nemojově","Na okraji cesty se mezi travinami sklání mlžítko BENDY. Kolem zůstává místo k průchodu i k zastavení ve stínu.","Nemojov  /  BENDY","Oblouk BENDY v záhonu vedle cesty v Nemojově","Prohlédnout realizace","#realizace","Příběh z Nemojova","/reference/bendy-nemojov"],
 ["Výroba","Od trubky k oblouku","V dílně je dobře vidět, jak ohyb nerezové trubky mění směr jejího konce. Právě ten určuje, kam až oblouk nad cestu zasáhne.","Dílna HolmTec  /  ohyb BENDY","Ohnutá trubka BENDY v dílně před dokončením","Prohlédnout BENDY","/produkt/mlzitko-bendy"],
 ["Nízkotlaké mlžení","Kam vítr nese mlhu","Na zahradě MŠ Šiškova je ve světle vidět, jak se drobné kapky rozptylují. Zkuste v simulátoru změnit směr větru. Pro vlastní návrh nám stačí popsat místo.","Praha  /  MŠ Šiškova  ·  záběr z videa","Vodní mlha u mlžítka na zahradě MŠ Šiškova","Vyzkoušet simulátor","/mlha-ve-vetru","Poptat vlastní řešení","/poptavka"]
].map(([eyebrow,title,body,proofNote,mediaAlt,ctaText,ctaHref,secondaryCtaText,secondaryCtaHref],i)=>({
 index:"0"+(i+1),eyebrow,title,body,proofNote,mediaAlt,ctaText,ctaHref,secondaryCtaText,secondaryCtaHref,
 mediaBadge:i===1?"VÝROBA · DOLOŽENO":"REALIZACE · DOLOŽENO",sourceRevision:"R25",mediaApproved:false,mediaSrc:"",targetVerified:true
}));
export default function ReferenceStory({chapters=copy,headline="Skutečná místa. Skutečné řešení.",variant="A",style,preview=false,subtitle}:Partial<ReferenceStoryProps>&{preview?:boolean}){
 const root=React.useRef<HTMLElement>(null);
 React.useEffect(()=>{if(variant==="A")return initR25ReferenceStory(root.current)},[chapters,variant]);
 const link=(c:ReferenceChapter,t?:string,h?:string,alt=false)=>t&&h&&isSafeHref(h,c.targetVerified)&&<a className={"rs-btn"+(alt?" rs-light":"")} href={h}>{t}<span aria-hidden="true">→</span></a>;
 return <section ref={root} style={style} className="rstory" aria-label="Příběhy mlžítek">
 <header className="rs-intro"><p className="rs-small">Reference &nbsp; / &nbsp; Tři pohledy</p><h2>{headline}</h2>{subtitle&&<p>{subtitle}</p>}</header>
 <div className="rs-flow"><div className="rs-stage"/><div>{chapters.map((c,i)=>
 <article key={c.index} data-r25-chapter={c.index}>
 <figure>{c.mediaSrc&&(c.mediaApproved||preview)?<img src={c.mediaSrc} alt={c.mediaAlt} width="1000" height="1250" loading={i?"lazy":"eager"}/>:null}
 <div className="rs-missing">{c.mediaAlt} · Snímek není k dispozici</div>
 <figcaption><b>{c.index} / 03</b>{c.proofNote}</figcaption></figure>
 <div className="rs-text"><div className="rs-copy"><p className="rs-small">{c.index} &nbsp; / &nbsp; {c.eyebrow}</p><h3>{c.title}</h3><p>{c.body}</p></div>
 <div className="rs-actions">{link(c,c.ctaText,c.ctaHref)}{link(c,c.secondaryCtaText,c.secondaryCtaHref,true)}</div></div>
 </article>)}</div></div></section>
}
