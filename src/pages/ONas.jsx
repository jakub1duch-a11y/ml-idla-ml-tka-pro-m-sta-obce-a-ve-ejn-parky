import BrandViewportVideo from '@/components/media/BrandViewportVideo';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { setSEO } from '@/lib/seo';
import './o-nas-r01.css';
import '@/styles/darwin-editorial-2027.css';

const VIDEO = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/88e61f2bafaec4061641bffacc3cf409_MLZIDLA_O_nas_Od_nerezu_k_jemne_mlze_R02.mp4';
const POSTER = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/779157ad6d47c6dbd3b5f036cb3cb3a7_MLZIDLA_O_nas_Poster_R02.webp';
const STEPS = [
  ['Poznáme místo', 'Zjistíme, kde se lidé pohybují nebo zastavují, co má mlžení přinést a jaké jsou možnosti připojení.'],
  ['Navrhneme tvar a provoz', 'Vybereme model nebo navrhneme prvek na míru. Podle místa řešíme vodu, kotvení a způsob ovládání.'],
  ['Vyrobíme v Trutnově', 'Nerezové trubky ohýbáme, svařujeme a dokončujeme v dílně HolmTec. Technické řešení prověřujeme podle dokumentace a požadavků konkrétního projektu.'],
  ['Domluvíme uvedení do provozu', 'Podle projektu se domluvíme na montáži, nastavení, údržbě a zazimování.'],
];

function AboutFilm() {
  return <figure className="about-r01-film">
    <BrandViewportVideo src={VIDEO} poster={POSTER} label="Od nerezu k jemné mlze: dílna HolmTec a mlžítka v Zoo Praha" loop={false}/>
    <figcaption>Skutečné záběry z dílny HolmTec a Zoo Praha · bez zvuku</figcaption>
  </figure>;
}

export default function ONas() {
  useEffect(() => {
    setSEO({
      title: 'O nás – česká výroba nízkotlakých městských mlžítek | MLŽIDLA.cz',
      description: 'HolmTec v Trutnově navrhuje a vyrábí nerezová mlžítka a mlžné brány pod značkou MLŽIDLA.cz. Poznejte výrobu HolmTec, princip nízkotlakého mlžení, přípravu instalace a skutečné realizace.',
      canonicalPath: '/o-nas',
      robots: 'index, follow',
    });
  }, []);
  return <main id="main-content" className="about-r01 darwin-about">
    <section id="vyroba" className="about-r01-wrap about-r01-hero scroll-mt-28" aria-labelledby="about-r01-title">
      <div>
        <p className="about-r01-kicker">HOLMTEC · VÝROBCE ZNAČKY MLŽIDLA.CZ</p>
        <h1 id="about-r01-title">Od nerezu<br/> <em>k jemné mlze.</em></h1>
        <p className="about-r01-lead">V Trutnově navrhujeme a vyrábíme nerezová mlžítka pro náměstí, školy, parky i zahrady. Za značkou MLŽIDLA.cz stojí dílna HolmTec a její zkušenosti s přesným ohýbáním trubek.</p>
        <div className="about-r01-actions"><Link className="about-r01-btn" to="/poptavka">Probrat projekt <ArrowRight size={17} aria-hidden="true"/></Link><Link className="about-r01-btn about-r01-btn--alt" to="/reference">Naše realizace</Link></div>
      </div>
      <AboutFilm/>
    </section>
    <section className="about-r01-wrap about-r01-section" aria-labelledby="about-r01-company">
      <p className="about-r01-kicker">01 / KDO ZA TÍM STOJÍ</p>
      <h2 id="about-r01-company">Jedna dílna. Vlastní značka.</h2>
      <div className="about-r01-two">
        <article><h3>HolmTec s.r.o.</h3><p>Česká firma a výrobce. V Trutnově ohýbáme a zpracováváme nerezové trubky, navrhujeme detaily a vyrábíme i tvary na míru.</p><a className="about-r01-link" href="https://holmtec.cz">Poznat výrobní zázemí HolmTec <ArrowUpRight size={16} aria-hidden="true"/></a></article>
        <article><h3>MLŽIDLA.cz</h3><p>Produktová značka HolmTec pro nerezová mlžítka, brány a mlžné sochy. Nabízí hotové modely i návrhy podle konkrétního prostoru.</p><Link className="about-r01-link" to="/katalog-mlzitek">Prohlédnout katalog <ArrowRight size={16} aria-hidden="true"/></Link></article>
      </div>
    </section>
    <section className="darwin-about-technology" aria-labelledby="about-low-pressure-title">
      <div className="about-r01-wrap about-r01-section">
        <p className="about-r01-kicker">02 / NAŠE PRODUKTY A TECHNOLOGIE</p>
        <h2 id="about-low-pressure-title">Nízkotlaká městská mlžítka.</h2>
        <p className="about-r01-lead">Nerezové mlžné prvky pro veřejný prostor. Naše nízkotlaké řady využívají tlak vodovodního řadu, pokud odpovídá požadavkům konkrétní sestavy. Samostatné vysokotlaké čerpadlo pak není potřeba.</p>
        <div className="darwin-tech-flow" aria-label="Schematický princip mlžení">
          {['Přívod pitné vody','Filtrace a řízení','Nerezový rozvod','Mlžné trysky','Jemná vodní mlha'].map((step,index)=><div key={step}><span>0{index+1}</span><strong>{step}</strong></div>)}
        </div>
        <p>Jemné kapky se částečně odpařují a při odparu odebírají okolí teplo. Výsledný účinek závisí na teplotě, vlhkosti, proudění vzduchu a konkrétním provedení mlžítka.</p>
        <div className="darwin-resource-list"><Link to="/jak-to-funguje">Jak funguje nízkotlaké mlžení <ArrowRight size={18}/></Link><Link to="/mestske-mlzitka">Městská mlžítka a jejich provedení <ArrowRight size={18}/></Link><Link to="/kalkulacka">Orientační spotřeba a provozní náklady <ArrowRight size={18}/></Link></div>
      </div>
    </section>
    <section className="about-r01-wrap about-r01-section" aria-labelledby="about-installation-title">
      <p className="about-r01-kicker">03 / PŘÍPRAVA A INSTALACE</p>
      <h2 id="about-installation-title">Od výběru místa k uvedení do provozu.</h2>
      <p className="about-r01-lead">Každá instalace má vlastní technické podmínky. Před realizací společně posoudíme dostupnost pitné vody, tlak a průtok, podklad, kotvení, přístup pro servis a případné napájení automatizace.</p>
      <ol className="about-r01-steps">{[
        ['Návrh prostoru','Výběr modelu a polohy s ohledem na pohyb lidí, mobiliář a okolí.'],
        ['Stavební připravenost','Projektové podklady pro přípojky, kotvení a servisní přístup podle zvoleného provedení.'],
        ['Odborná montáž','Montáž a připojení odbornou realizační firmou podle schválené dokumentace.'],
        ['Předání a provoz','Ověření funkce, provozní nastavení a předání pokynů pro údržbu a zazimování.'],
      ].map(([title,desc],i)=><li key={title}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
      <div className="about-r01-two"><article><h3>Kotvení podle místa</h3><p>Skrytá zemní patka, přírubové nebo mobilní provedení podle modelu a posouzení stability. Konkrétní řešení určuje technická dokumentace.</p></article><article><h3>Ruční i chytré řízení</h3><p>Jednoduché intervalové řízení nebo vlastní řídicí technologie HolmTec s volitelnou integrací SUPLA pro vzdálenou správu. Dostupné funkce závisí na vybrané sestavě.</p></article></div>
      <p className="darwin-tech-note">Mlžítka jsou prvky pro osvěžení prostoru, nikoli certifikované herní prvky podle ČSN EN 1176. Přesné parametry a podmínky instalace potvrdíme u konkrétního projektu.</p>
      <div className="darwin-resource-list"><Link to="/ke-stazeni">Technické listy a příprava staveniště <ArrowRight size={18}/></Link><Link to="/smart-ovladani">Ovládání a automatizace <ArrowRight size={18}/></Link><Link to="/servis-udrzba">Provoz, údržba a zazimování <ArrowRight size={18}/></Link></div>
    </section>
    <section className="about-r01-process" aria-labelledby="about-r01-process"><div className="about-r01-wrap about-r01-section">
      <p className="about-r01-kicker">04 / JAK PRACUJEME</p><h2 id="about-r01-process">Od zadání k prvnímu mlžení.</h2>
      <ol className="about-r01-steps">{STEPS.map(([title,desc],i)=><li key={title}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
    </div></section>
    <section className="about-r01-wrap about-r01-section" aria-labelledby="about-r01-references">
      <p className="about-r01-kicker">05 / SKUTEČNÉ REALIZACE</p><h2 id="about-r01-references">Jak mlžítka zapadají do prostoru.</h2>
      <div className="about-r01-two">
        <article><h3>Zoo Praha</h3><p>Nerezové mlžné sochy v návštěvnickém areálu. Ukázku jejich provozu uvidíte ve videu nahoře.</p><Link className="about-r01-link" to="/reference/6a42491409abbf575447aaeb">Detail realizace <ArrowRight size={16} aria-hidden="true"/></Link></article>
        <article><h3>Jičín · Valdštejnovo náměstí</h3><p>Městská instalace BENDY v historickém centru. Tvar je součástí konkrétního místa, ne jen samostatný objekt.</p><Link className="about-r01-link" to="/reference/6a71d1ff57598752eed27bfb">Detail realizace <ArrowRight size={16} aria-hidden="true"/></Link></article>
      </div>
      <Link className="about-r01-link about-r01-all" to="/reference">Všechny realizace <ArrowRight size={16} aria-hidden="true"/></Link>
    </section>
    <section className="about-r01-wrap about-r01-section" aria-labelledby="about-care-title"><p className="about-r01-kicker">06 / PÉČE O VÁŠ PROJEKT</p><h2 id="about-care-title">Jsme tu i po realizaci.</h2><div className="darwin-resource-list"><Link to="/ke-stazeni">Technické podklady a manuály <ArrowRight size={18}/></Link><Link to="/servis-udrzba">Servis a sezónní údržba <ArrowRight size={18}/></Link><Link to="/blog">Novinky z výroby a inspirace <ArrowRight size={18}/></Link></div></section>
    <section className="about-r01-wrap about-r01-section about-r01-final" aria-labelledby="about-r01-cta">
      <div><p className="about-r01-kicker">07 / MÁTE MÍSTO PRO MLŽÍTKO?</p><h2 id="about-r01-cta">Pošlete nám fotku nebo plánek.</h2><p>Pro první návrh stačí místo a představa, koho má mlžení osvěžit.</p><div className="about-r01-actions"><Link className="about-r01-btn" to="/poptavka">Probrat projekt <ArrowRight size={17} aria-hidden="true"/></Link><Link className="about-r01-link" to="/kontakt">Kontakt a adresa</Link></div></div>
      <address><strong>HolmTec s.r.o.</strong><br/>Horní Staré Město 698<br/>541 02 Trutnov</address>
    </section>
  </main>;
}
