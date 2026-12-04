import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { setSEO } from '@/lib/seo';
import './o-nas-r01.css';

const VIDEO = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/88e61f2bafaec4061641bffacc3cf409_MLZIDLA_O_nas_Od_nerezu_k_jemne_mlze_R02.mp4';
const POSTER = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/779157ad6d47c6dbd3b5f036cb3cb3a7_MLZIDLA_O_nas_Poster_R02.webp';
const STEPS = [
  ['Poznáme místo', 'Zjistíme, kde se lidé pohybují nebo zastavují, co má mlžení přinést a jaké jsou možnosti připojení.'],
  ['Navrhneme tvar a provoz', 'Vybereme model nebo navrhneme prvek na míru. Podle místa řešíme vodu, kotvení a způsob ovládání.'],
  ['Vyrobíme v Trutnově', 'Nerezové trubky ohýbáme, svařujeme a dokončujeme v dílně HolmTec.'],
  ['Domluvíme uvedení do provozu', 'Podle projektu se domluvíme na montáži, nastavení, údržbě a zazimování.'],
];

function AboutFilm() {
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);
  useEffect(() => {
    if (!playing || !player.current) return;
    player.current.focus();
    player.current.play()?.catch(() => {});
  }, [playing]);
  return <figure className="about-r01-film">
    {playing ? <video ref={player} controls playsInline muted preload="none" poster={POSTER} aria-label="Od nerezu k jemné mlze: dílna HolmTec a mlžítka v Zoo Praha"><source src={VIDEO} type="video/mp4"/>Video lze <a href={VIDEO}>otevřít jako MP4</a>.</video> :
    <><img src={POSTER} alt="Práce na nerezovém mlžítku v dílně HolmTec" width="960" height="540" fetchpriority="high"/><button type="button" className="about-r01-play" onClick={()=>setPlaying(true)}><Play size={16} aria-hidden="true"/> Přehrát 13s ukázku</button></>}
    <figcaption>Skutečné záběry z dílny HolmTec a Zoo Praha · bez zvuku</figcaption>
  </figure>;
}

export default function ONas() {
  useEffect(() => {
    setSEO({
      title: 'Česká výroba mlžítek a mlžných prvků | HolmTec',
      description: 'HolmTec v Trutnově navrhuje a vyrábí nerezová mlžítka a mlžné brány pod značkou MLŽIDLA.cz. Poznejte naši výrobu a skutečné realizace.',
      robots: 'index, follow',
    });
  }, []);
  return <main id="main-content" className="about-r01">
    <section className="about-r01-wrap about-r01-hero" aria-labelledby="about-r01-title">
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
    <section className="about-r01-process" aria-labelledby="about-r01-process"><div className="about-r01-wrap about-r01-section">
      <p className="about-r01-kicker">02 / JAK PRACUJEME</p><h2 id="about-r01-process">Od zadání k prvnímu mlžení.</h2>
      <ol className="about-r01-steps">{STEPS.map(([title,desc],i)=><li key={title}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
    </div></section>
    <section className="about-r01-wrap about-r01-section" aria-labelledby="about-r01-references">
      <p className="about-r01-kicker">03 / SKUTEČNÉ REALIZACE</p><h2 id="about-r01-references">Jak mlžítka zapadají do prostoru.</h2>
      <div className="about-r01-two">
        <article><h3>Zoo Praha</h3><p>Nerezové mlžné sochy v návštěvnickém areálu. Ukázku jejich provozu uvidíte ve videu nahoře.</p><Link className="about-r01-link" to="/reference/6a42491409abbf575447aaeb">Detail realizace <ArrowRight size={16} aria-hidden="true"/></Link></article>
        <article><h3>Jičín · Valdštejnovo náměstí</h3><p>Městská instalace BENDY v historickém centru. Tvar je součástí konkrétního místa, ne jen samostatný objekt.</p><Link className="about-r01-link" to="/reference/6a71d1ff57598752eed27bfb">Detail realizace <ArrowRight size={16} aria-hidden="true"/></Link></article>
      </div>
      <Link className="about-r01-link about-r01-all" to="/reference">Všechny realizace <ArrowRight size={16} aria-hidden="true"/></Link>
    </section>
    <section className="about-r01-wrap about-r01-section about-r01-final" aria-labelledby="about-r01-cta">
      <div><p className="about-r01-kicker">04 / MÁTE MÍSTO PRO MLŽÍTKO?</p><h2 id="about-r01-cta">Pošlete nám fotku nebo plánek.</h2><p>Pro první návrh stačí místo a představa, koho má mlžení osvěžit.</p><div className="about-r01-actions"><Link className="about-r01-btn" to="/poptavka">Probrat projekt <ArrowRight size={17} aria-hidden="true"/></Link><Link className="about-r01-link" to="/kontakt">Kontakt a adresa</Link></div></div>
      <address><strong>HolmTec s.r.o.</strong><br/>Horní Staré Město 698<br/>541 02 Trutnov</address>
    </section>
  </main>;
}
