import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowLeft,MapPin,ImagePlus,Check,Loader,Map} from 'lucide-react';
import {Link} from 'react-router-dom';
import {INQUIRY_QUICK_OPTIONS} from '@/lib/inquiryIntent';
import {PointPicker,SPACE_TYPES} from './ProjectSpaceFields';
import InquiryAttachments from './InquiryAttachments';
import ReviewForm from './ReviewForm';
import {PROPOSAL_CHAPTERS} from '@/components/home/r35/homeHeroChapters';
import '@/styles/space-proposal.css';

// Replaceable visual, explicitly a proposal, never represented as the selected site.
const proposal=PROPOSAL_CHAPTERS[0];
export const STORY_MEDIA={wide:proposal.wide.poster,tall:proposal.tall.poster,label:proposal.label};
const stages=['Označte místo','Upřesněte prostor a zadání','Získejte návrh a nabídku'];
const field='space-input';
export default function SpaceProposalStory({form,change,step,setStep,projectBrief,setProjectBrief,space,setSpace,attachments,sending,error,contactConfirmed,setContactConfirmed,privacyConsent,setPrivacyConsent,onSubmit,initialProduct,lockedProduct}){
 const [mapOpen,setMapOpen]=useState(false),[stepError,setStepError]=useState('');
 const top=useRef(null),heading=useRef(null),description=useRef(null),didNavigate=useRef(false);
 const set=(key,v)=>setSpace(prev=>({...prev,[key]:v}));
 const setBrief=key=>e=>setProjectBrief(prev=>({...prev,[key]:e.target.value}));
 const anyPlace=Boolean(space.type||space.address.trim()||space.point||attachments.files.length||form.zprava.trim()||Object.values(projectBrief).some(v=>v.trim()));
 function go(i){didNavigate.current=true;setStepError('');setStep(i);}
 useEffect(()=>{if(didNavigate.current){heading.current?.focus({preventScroll:true});top.current?.scrollIntoView({block:'start',behavior:'instant'});}},[step]);
 function next(){
  if(step===1&&!anyPlace){setStepError('Připojte prosím alespoň jeden podklad nebo krátce popište prostor.');description.current?.focus();return;}
  go(Math.min(2,step+1));
 }
 return <main className="space-proposal">
 <section className="space-intro" aria-labelledby="space-proposal-title">
   <picture><source media="(max-width: 700px)" srcSet={STORY_MEDIA.tall}/><img src={STORY_MEDIA.wide} alt="" width="1920" height="1080" fetchPriority="high"/></picture>
   <div className="space-intro-shade"/>
   <div className="space-intro-inner"><p className="space-eyebrow">MLŽIDLA® / Váš projekt</p><h1 id="space-proposal-title">Připravíme vám návrh<br/>přímo do vašeho prostoru.</h1><p>Označte místo, popište jeho využití a přiložte podklady. Náš tým podle zadání připraví návrh mlžení pro vaše místo.</p><a href="#navrh-kroky" className="space-primary">Připravit návrh do mého prostoru <ArrowRight size={20}/></a></div>
   <p className="space-credit">{STORY_MEDIA.label} · ukázka, ne váš vybraný prostor</p>
 </section>
 <div id="navrh-kroky" className="space-wizard" ref={top}>
 <nav aria-label="Kroky návrhu"><ol className="space-stepper">{stages.map((label,i)=><li key={label} aria-current={step===i?'step':undefined}><button type="button" disabled={i>step} onClick={()=>go(i)} aria-label={`Krok ${i+1}: ${label}`}><span>{i<step?<Check size={18}/>:String(i+1).padStart(2,'0')}</span><strong>{label}</strong></button></li>)}</ol></nav>
 <ReviewForm onSubmit={onSubmit} className="space-review-form" onSubmitCapture={e=>{if(step<2){e.preventDefault();e.stopPropagation();next()}}} onKeyDown={e=>{if(e.key==='Enter'&&step<2&&e.target.tagName==='INPUT'&&e.target.type!=='file'){e.preventDefault();next()}}}>
 <div className="space-step-heading"><p className="space-eyebrow">Krok 0{step+1} / 03</p><h2 tabIndex="-1" ref={heading}>{stages[step]}</h2></div>
 <section hidden={step!==0} className="space-stage">
 <p className="space-lead">Najděte místo na mapě, napište adresu nebo zvolte typ prostoru. Pokud zatím máte pouze fotografii, pokračujte k podkladům.</p>
 <div className="space-map-stage">
  {mapOpen&&step===0?<><PointPicker point={space.point} onPoint={p=>set('point',p)} immersive/><button type="button" className="space-map-hide" onClick={()=>setMapOpen(false)}>Skrýt mapu</button></>:<div className="space-map-before"><Map size={32} aria-hidden="true"/><h3>Označte místo, které chcete osvěžit.</h3><p>Otevření načte externí mapu OpenStreetMap. Vaši aktuální polohu nezjišťujeme.</p><button className="space-primary" type="button" onClick={()=>setMapOpen(true)}><MapPin size={19}/> Otevřít mapu</button></div>}
 </div>
 {space.point&&<div className="space-point" role="status"><Check size={18}/><label>Zvolený mapový bod GPS<input readOnly aria-label="Zvolený mapový bod GPS" value={space.point.lat.toFixed(5)+', '+space.point.lng.toFixed(5)} className={field}/></label><button type="button" className="space-text-btn" onClick={()=>{set('point',null);setMapOpen(false)}}>Zrušit bod</button></div>}
 <div className="space-fields"><label>Typ prostoru<select aria-label="Typ prostoru" className={field} value={space.type} onChange={e=>set('type',e.target.value)}><option value="">Vyberte typ prostoru</option>{SPACE_TYPES.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><label>Místo / město / adresa<input aria-label="Místo instalace" className={field} value={space.address} onChange={e=>set('address',e.target.value)} maxLength={200} placeholder="Např. školní zahrada v Trutnově"/></label></div>
 <p className="space-privacy">Bod a podklady se použijí pro zpracování zadání, nikoliv jako veřejná galerie. Před odesláním je můžete zkontrolovat. <a href="/gdpr" target="_blank" rel="noreferrer">Ochrana osobních údajů</a>. Rozpracované zadání zůstává při návratu v této otevřené kartě, ale po obnovení stránky se smaže.</p>
 <div className="space-actions"><Link to="/#poptavka-home" className="space-text-btn">Zpět na web</Link><button type="button" className="space-primary" onClick={next}>Pokračovat k podkladům <ArrowRight size={20}/></button></div>
 </section>
 <section hidden={step!==1} className="space-stage">
 <div className="space-scene-panel"><figure><img src={proposal.wide.poster} alt="Ukázka návrhové vizualizace mlžítka OSTŘEV v parku" width="1920" height="1080" loading="lazy"/><figcaption>{proposal.label} · ukázka návrhu</figcaption></figure><div><h3>Nabídka na míru.</h3><ul><li><Check size={19}/> Výběr vhodného produktu a umístění podle prostoru</li><li><Check size={19}/> Návrhový vizuál podle dostupných podkladů a domluveného rozsahu</li><li><Check size={19}/> Kalkulaci, nabídku a dostupné podklady pro instalaci a provoz</li></ul><p>Zde vidíte pouze inspiraci návrhového postupu. Po odeslání zadání připraví řešení tým MLŽIDLA; nejedná se o okamžitý návrh vybraného místa.</p></div></div>
 <div className="space-deliverables" aria-label="Ukázky toho, co připravujeme"><article><div className="space-doc-mini"><span>MLŽIDLA® / NÁVRH</span><div className="space-document-lines"><i/><i/><i/></div><div className="space-map-mini"><MapPin size={23}/></div></div><h3>01 / Návrh umístění</h3><p>Výběr z reálného katalogu; individuální řešení po posouzení vyrobitelnosti.</p></article><article><div className="space-doc-mini"><span>MLŽIDLA® / VIZUALIZACE</span><img src={proposal.wide.poster} alt="" loading="lazy"/></div><h3>02 / Návrhový vizuál</h3><p>Ilustrační pohled do prostoru podle domluveného rozsahu; nejde o hotový projekt.</p></article><article><div className="space-doc-mini"><span>MLŽIDLA® / NABÍDKA</span><div className="space-document-lines"><i/><i/><i/><i/></div><small>Cena a termín – dle projektu</small></div><h3>03 / Nabídka a podklady</h3><p>Kalkulace, vhodný způsob řízení, podmínky montáže a dostupné dokumenty.</p></article></div>
 <p className="space-method">Při přípravě využíváme dostupné podklady a AI jako pomocný nástroj. Ověříme je odbornou technickou kontrolou; posoudíme dostupné údaje o teplotách, oslunění a větru i podmínky konkrétního místa. Nejde o garantovanou predikci místního ochlazení.</p>
 <div className="space-fields"><label>Požadované řešení (nepovinné)<select aria-label="Požadované řešení" className={field} value={form.produkt} onChange={change('produkt')} disabled={lockedProduct}><option value="">Nechat si poradit / jiný projekt</option>{INQUIRY_QUICK_OPTIONS.map(([value,label])=><option key={value} value={value}>{label}</option>)}{initialProduct&&!INQUIRY_QUICK_OPTIONS.some(([v])=>v===initialProduct)&&<option value={initialProduct}>{initialProduct}</option>}</select></label><label>Popis vašeho projektu<textarea ref={description} className={field} value={form.zprava} onChange={change('zprava')} rows={4} placeholder="Co chcete osvěžit? Co je pro vás důležité?" required={step===1&&!anyPlace}/></label></div>
 <div className="space-fields"><label>Účel / způsob využití (nepovinné)<input className={field} maxLength={200} value={projectBrief.purpose} onChange={setBrief('purpose')} placeholder="Např. ochlazení terasy, průchod nebo pobytová zóna"/></label><label>Rozměry prostoru (nepovinné)<input className={field} maxLength={200} value={projectBrief.dimensions} onChange={setBrief('dimensions')} placeholder="Např. 8 × 12 m"/></label><label>Technické podmínky (nepovinné)<textarea className={field} rows={3} maxLength={600} value={projectBrief.constraints} onChange={setBrief('constraints')} placeholder="Přívod vody, elektřina, povrch, umístění, omezení…"/></label><label>Představa termínu (nepovinné)<input className={field} maxLength={200} value={projectBrief.timing} onChange={setBrief('timing')} placeholder="Např. před létem / bez termínu"/></label></div>
 <details className="space-extra"><summary>Další informace pro přesnější návrh (vše nepovinné)</summary><div className="space-fields"><label>Oslunění, horko a vítr<textarea className={field} rows={3} maxLength={400} value={projectBrief.weather} onChange={setBrief('weather')} placeholder="Např. odpolední slunce, závětří, zpevněné náměstí…"/></label><label>Představa řízení mlžení<select aria-label="Představa řízení mlžení" className={field} value={projectBrief.control} onChange={setBrief('control')}><option value="">Nevím / navrhněte vhodné varianty</option><option>Automatické / chytré řízení (posoudit SMART SUPLA)</option><option>Interval nebo časovač – posoudit možnosti</option><option>Ovládání telefonem / Wi-Fi – posoudit možnosti</option><option>Ruční ovládání / bez Wi-Fi – posoudit možnosti</option></select></label><label>Představa rozpočtu<input className={field} maxLength={150} value={projectBrief.budget} onChange={setBrief('budget')} placeholder="Pokud máte rámec, můžete jej uvést"/></label></div><p>V technických podmínkách výše můžete doplnit dostupnost vody, elektřiny a povrch. Neznámé údaje nechte prázdné.</p></details>
 <h3 className="space-attach-title"><ImagePlus size={19}/> Fotografie nebo dokumentace prostoru (nepovinné)</h3><div id="prilohy"><InquiryAttachments attachments={attachments} disabled={sending}/></div>
 {stepError&&<p className="space-error" role="alert">{stepError}</p>}
 <div className="space-actions"><button type="button" className="space-text-btn" onClick={()=>go(0)}><ArrowLeft size={17}/> Zpět k místu</button><button type="button" className="space-primary" onClick={next}>Pokračovat ke kontaktu <ArrowRight size={20}/></button></div>
 </section>
 <section hidden={step!==2} className="space-stage">
 <p className="space-lead">Doplňte kontakt, abychom vám mohli připravené řešení a nabídku poslat. Před odesláním zkontrolujete celé zadání.</p>
 <div className="space-fields"><label>Jméno a příjmení *<input required={step===2} autoComplete="name" className={field} value={form.jmeno} onChange={change('jmeno')}/></label><label>E-mail *<input required={step===2} autoComplete="email" type="email" className={field} value={form.email} onChange={change('email')}/></label><label>Firma / organizace (nepovinná)<input autoComplete="organization" className={field} value={form.firma} onChange={change('firma')}/></label><label>Telefon (nepovinný)<input type="tel" autoComplete="tel" className={field} value={form.telefon} onChange={change('telefon')}/></label></div>
 <div className="space-summary"><h3>Vaše zadání</h3><p>{SPACE_TYPES.find(([k])=>k===space.type)?.[1]||'Typ prostoru dosud neurčen'}{space.address&&' · '+space.address}{space.point&&' · mapový bod vybrán'} · {attachments.files.length} příloh</p>{form.zprava&&<p>{form.zprava}</p>}{Object.values(projectBrief).some(v=>v.trim())&&<dl className="space-brief-review">{[['Účel',projectBrief.purpose],['Rozměry',projectBrief.dimensions],['Podmínky',projectBrief.constraints],['Oslunění / vítr',projectBrief.weather],['Řízení',projectBrief.control],['Rozpočet',projectBrief.budget],['Termín',projectBrief.timing]].filter(([,v])=>v.trim()).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}<button type="button" onClick={()=>go(0)} className="space-text-btn">Upravit místo</button> <button type="button" onClick={()=>go(1)} className="space-text-btn">Upravit podklady</button></div>
 <div className="space-consent"><label><input required={step===2} type="checkbox" checked={contactConfirmed} onChange={e=>setContactConfirmed(e.target.checked)}/> Potvrzuji, že uvedené kontaktní údaje jsou správné.</label><label><input required={step===2} type="checkbox" checked={privacyConsent} onChange={e=>setPrivacyConsent(e.target.checked)}/> Souhlasím, aby MLŽIDLA.cz použila uvedené kontaktní údaje pro zpracování poptávky, přípravu návrhu a zaslání nabídky.</label></div>
 {error&&<p role="alert" className="space-error">{error}</p>}
 <div className="space-actions"><button type="button" onClick={()=>go(1)} className="space-text-btn"><ArrowLeft size={17}/> Zpět k podkladům</button><button type="submit" disabled={sending||!anyPlace} className="space-primary">{sending?<><Loader size={18}/> Ukládám…</>:<>Zkontrolovat a získat návrh <ArrowRight size={20}/></>}</button></div>
 <p className="space-privacy">Odešlete až v následujícím potvrzovacím kroku. <a href="/gdpr" target="_blank" rel="noreferrer">Ochrana údajů</a>.</p>
 </section>
 </ReviewForm></div>
 </main>
}
