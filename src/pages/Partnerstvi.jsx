import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { setSEO } from '@/lib/seo';
import PartnerInquiryForm from '@/components/partnerstviR01/PartnerInquiryForm';
import { submitPartnerInquiry } from '@/components/partnerstviR01/partnerInquiryAdapter';
import { PARTNER_MEDIA } from '@/components/partnerstviR01/media';
import '@/components/partnerstviR01/partner.css';

const email = 'obchod1@holmtec.cz';
const title = 'Spolupráce a partnerství | MLŽIDLA.cz';
const description = 'Spolupráce s MLŽIDLA.cz pro architekty, města a realizační firmy. Technické podklady, návrh mlžné zóny a výroba HolmTec.';

export default function Partnerstvi() {
  const [requestType, setRequestType] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = React.useRef(null);
  useEffect(() => {
    if (!showVideo || !videoRef.current) return;
    videoRef.current.focus();
    videoRef.current.play().catch(() => {});
  }, [showVideo]);
  useEffect(() => {
    setSEO({ title, description, canonicalPath: '/partnerstvi' });
  }, []);
  const subject = 'Spolupráce MLŽIDLA.cz' + (requestType ? ' | ' + requestType : '');
  const body = 'Dobrý den,\n\n' + (requestType ? 'Typ poptávky: ' + requestType + '\n' : '') + 'Místo realizace: \nFáze projektu: \nCo potřebujeme: \n\nS pozdravem\n';
  const mailHref = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  return <div className="mlz-partner-r01"><div className="wrap">

<div className="hero"><div><p className="flag">Spolupráce a partnerství</p><h1>Navrhneme mlžení <em>pro vaše místo.</em></h1><p className="lede">Pro architekty, města i realizační firmy. Pomůžeme vybrat mlžítko, ověřit umístění a připravit technické podklady pro návrh i montáž. Nerezová mlžítka vyrábíme v HolmTec.</p><div className="actions"><a className="btn btn-main" href="#mlz-partner-kontakt">Probrat projekt</a><a className="btn btn-alt" href="#mlz-partner-podklady">Technické podklady</a></div></div><figure><img src={PARTNER_MEDIA.zoo} alt="Návštěvníci se osvěžují u skutečného nerezového mlžítka v Zoo Praha" width="1000" height="740" fetchPriority="high" /><figcaption>Skutečná realizace · Zoo Praha</figcaption></figure></div>
{PARTNER_MEDIA.video && (
<section className="partner-film" aria-labelledby="mlz-partner-film-title">
  <div><p className="flag">Krátké představení</p><h2 id="mlz-partner-film-title">Od vlastní výroby k osvěžení na místě.</h2><p className="sub">Ukázky z výroby HolmTec a skutečných realizací v Praze a Jičíně.</p></div>
  <div className="partner-player">
    {showVideo ? <video ref={videoRef} tabIndex={0} controls playsInline preload="none" poster={PARTNER_MEDIA.poster || PARTNER_MEDIA.zoo} aria-label="Představení spolupráce MLŽIDLA.cz">
      <source src={PARTNER_MEDIA.video} type="video/mp4" />
      <a href={PARTNER_MEDIA.video}>Otevřít video MP4</a>
    </video> : <button type="button" className="partner-play" onClick={()=>setShowVideo(true)}>
      <img src={PARTNER_MEDIA.poster || PARTNER_MEDIA.zoo} alt="" loading="lazy" />
      <span>Přehrát krátké video</span>
    </button>}
  </div>
</section>
)}
<div className="proof" aria-label="Od návrhu k instalaci"><div><strong>Návrh pro váš prostor</strong><span>Umístění, měřítko a způsob použití</span></div><div><strong>Vlastní výroba HolmTec</strong><span>V Trutnově</span></div><div><strong>Technické podklady</strong><span>Pro projekt i přípravu montáže</span></div></div>
<section id="mlz-partner-role"><p className="flag">01 / Pro koho je spolupráce</p><h2>V jaké roli projekt řešíte?</h2><p className="sub">Ať začínáte skicou nebo už máte místo připravené, domluvíme se na výstupu, který vám pomůže posunout projekt dál.</p>
<div className="roles">
<article className="card"><span className="flag">Architekti a projektanti</span><h3>Mlžítko jako součást návrhu</h3><p>Pomůžeme najít tvar a měřítko, které do prostoru zapadnou.</p><ul><li>Rozměry, výkres nebo dostupný model pro studii</li><li>Náhled osazení podle podkladů k místu</li><li>Požadavky na přívod vody, řízení a kotvení</li></ul><a href="#mlz-partner-podklady">Zjistit, jaké podklady dostanu →</a></article>
<article className="card"><span className="flag">Města, obce a správci areálů</span><h3>Řešení, které lze projednat</h3><p>Porovnáme varianty pro náměstí, park, školu nebo sportoviště.</p><ul><li>Doporučené umístění a orientační varianty</li><li>Podklady k rozpočtu a běžnému provozu</li><li>Ovládání pohybem, časem nebo teplotou podle zvolené výbavy</li></ul><a href="#mlz-partner-kontakt" onClick={()=>setRequestType("Město, obec nebo správce areálu")}>Probrat veřejný prostor →</a></article>
<article className="card"><span className="flag">Realizační firmy a zahradní studia</span><h3>Jasné rozhraní pro montáž</h3><p>Domluvíme, co dodá HolmTec a co připraví váš tým na stavbě.</p><ul><li>Příprava přívodů, podkladu a kotvení</li><li>Rozsah dodávky, montáže a uvedení do provozu</li><li>Individuální podmínky pro opakovanou spolupráci</li></ul><a href="#mlz-partner-kontakt" onClick={()=>setRequestType("Realizační firma nebo zahradní studio")}>Probrat montáž nebo partnerství →</a></article>
</div></section>
<section><p className="flag">02 / Jak to probíhá</p><h2>Od místa k montáži</h2><div className="steps"><div className="step"><span className="flag">01</span><h3>Pošlete nám místo</h3><p>Stačí adresa, fotka nebo půdorys a co chcete osvěžit. Pokud už víte o přívodu vody, doplňte ho.</p></div><div className="step"><span className="flag">02</span><h3>Projdeme varianty</h3><p>Upřesníme umístění, model, způsob ovládání a rozsah dodávky. Podle zadání doplníme vizualizaci a nabídku.</p></div><div className="step"><span className="flag">03</span><h3>Domluvíme realizaci</h3><p>Odsouhlasíme technickou připravenost, kdo zajistí montáž, a termín podle rozsahu a výrobní kapacity.</p></div></div></section>
<section className="band" id="mlz-partner-podklady"><div><p className="flag">03 / Technické podklady</p><h2>Co potřebujete k&nbsp;projektu?</h2><p className="sub">Rozsah připravíme podle modelu a fáze projektu. Předem si ujasníme, které formáty jsou k dispozici.</p></div><div><ul><li>Rozměry, výkres a podle dostupnosti 3D model.</li><li>Způsob kotvení, přívod vody, požadavky na elektro a volba řízení.</li><li>Spotřeba pro zvolenou sestavu, podle trysek, tlaku a skutečné doby mlžení.</li><li>Požadavky na provoz, údržbu a zazimování.</li></ul><a className="arrow" href="#mlz-partner-kontakt" onClick={()=>setRequestType("Žádost o technické podklady")}>Vyžádat podklady ke konkrétnímu modelu →</a></div></section>
<section id="mlz-partner-reference"><p className="flag">04 / Reference</p><h2>Podívejte se, jak mlžítka fungují v provozu.</h2><div className="refs">
<Link className="ref" to="/reference/6a60d9d9702abda4e28159d3"><img src={PARTNER_MEDIA.zoo} alt="Mlžítko v provozu v Zoo Praha" loading="lazy" width="900" height="500" /><div><strong>Zoo Praha · návštěvnický areál</strong><span aria-hidden="true">↗</span></div></Link>
<Link className="ref" to="/mlzitka-pro-mesta-obce"><img src={PARTNER_MEDIA.jicin} alt="Mlžítko BENDY v Jičíně" loading="lazy" width="900" height="500" /><div><strong>Jičín · BENDY na náměstí</strong><span aria-hidden="true">↗</span></div></Link></div></section>
<section><p className="flag">05 / Praktické otázky</p><h2>Než se pustíte do projektu.</h2><details><summary>Stačí vám fotka místa?</summary><p>Ano, na první rozhovor stačí fotka nebo půdorys, místo a způsob využití. Podrobnosti napojení a kotvení upřesníme při návrhu.</p></details><details><summary>Co když už máme vlastní montážní firmu?</summary><p>Rozsah rozdělíme. Vyjasníme stavební připravenost, přívody, způsob kotvení a uvedení do provozu, aby bylo jasné, kdo co zajišťuje.</p></details><details><summary>Jak je to s cenou a partnerskými podmínkami?</summary><p>Cenu, rozsah dodávky a podmínky spolupráce potvrzujeme individuálně podle projektu, počtu kusů, výbavy a rozdělení prací.</p></details><details><summary>Lze mlžit jen tehdy, když místem někdo prochází?</summary><p>Ano, podle zvoleného řešení lze mlžení spouštět pohybem. Vhodné umístění čidla a jeho nastavení navrhneme podle provozu místa.</p></details></section>
<section className="partner-contact-wrap" id="mlz-partner-kontakt" aria-labelledby="mlz-partner-contact-title">
  <div className="contact partner-contact-intro">
    <div><p className="flag">06 / Kontakt</p><h2 id="mlz-partner-contact-title">Pošlete nám místo a váš záměr.</h2><p>Napište, kde projekt řešíte a v jaké jste fázi. Fotografie nebo situační výkres nám pomohou doporučit vhodné umístění a další krok.</p></div>
    <div><address><a href="tel:+420774700390">+420 774 700 390</a><a href={mailHref}>obchod1@holmtec.cz</a></address></div>
  </div>
  <PartnerInquiryForm role={requestType} submitInquiry={submitPartnerInquiry}/>
</section>

</div></div>;
}
