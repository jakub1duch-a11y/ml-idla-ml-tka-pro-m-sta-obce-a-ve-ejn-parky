import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { WORK_STEPS, WORKSHOP_FILM, WORKSHOP_POSTER } from './workStoryContent';
import useWorkChapter from './useWorkChapter';
import '@/styles/hekr-work-story.css';

function WorkVisual({ step, className = '' }) {
  return <figure className={'hekr-work-visual ' + className}>
    <div className="hekr-work-image"><img src={step.image} alt={step.alt} loading="lazy" decoding="async" /></div>
    <figcaption><span>{step.kind}</span>{step.caption}</figcaption>
  </figure>;
}

export default function WorkStory() {
  const { active, listRef } = useWorkChapter(WORK_STEPS.length);
  return <section className="hekr-work" id="jak-pracujeme" aria-labelledby="mag36-work-title">
    <header className="hekr-work-intro">
      <div><p className="mag36-kicker">Jak pracujeme · vlastní výroba HolmTec</p><h2 id="mag36-work-title">Tvar je začátek.<br/>Funkce rozhoduje.</h2></div>
      <div><p>Od prvního nápadu po vlastní výrobu a realizaci. Pro architekty, města i investory hledáme řešení, která respektují místo, materiál a provoz.</p><Link className="mag36-outline" to="/planovani-projektu">Probrat vlastní projekt <ArrowRight size={17} aria-hidden="true"/></Link></div>
    </header>
    <nav className="hekr-work-nav" aria-label="Kapitoly Jak pracujeme">
      {WORK_STEPS.map((step, i) => <a key={step.id} href={'#hekr-work-'+step.id} aria-current={active === i ? 'step' : undefined}><span>0{i+1}</span>{step.label}<ArrowDown size={15} aria-hidden="true"/></a>)}
    </nav>
    <div className="hekr-work-grid">
      <div className="hekr-work-stage" aria-hidden="true">
        <div className="hekr-work-frames">{WORK_STEPS.map((step,i) => <WorkVisual key={step.id} step={step} className={active === i ? 'is-active' : ''}/>)}</div>
        <div className="hekr-work-progress"><span>0{active+1} / 04</span><span className="hekr-work-progress-track">{WORK_STEPS.map((s,i)=><i key={s.id} className={i<=active?'is-active':''}/>)}</span><span>{WORK_STEPS[active].label}</span></div>
      </div>
      <ol ref={listRef} className="hekr-work-steps">
        {WORK_STEPS.map((step,i) => <li data-work-step="" id={'hekr-work-'+step.id} key={step.id} className={active===i?'is-active':''}>
          <div className="hekr-work-step-label"><span>0{i+1}</span><span>{step.label}</span></div>
          <h3>{step.title}</h3><p>{step.text}</p>
          <WorkVisual step={step} className="hekr-work-inline"/>
          {i === 3 && <Link className="hekr-work-link" to="/blog/zoo-praha-mlzitka-sest-nerezovych-soch">Skutečná realizace v Zoo Praha <ArrowRight size={17} aria-hidden="true"/></Link>}
        </li>)}
      </ol>
    </div>
    <div className="hekr-work-film"><div><p className="mag36-kicker">Dokument · skutečné záběry</p><h3>Od nerezu k jemné mlze.</h3><p>Podívejte se do dílny HolmTec a na mlžítka v Zoo Praha.</p><Link className="hekr-work-link" to="/o-nas">Poznat výrobní zázemí <ArrowRight size={17} aria-hidden="true"/></Link></div>
      <figure><video controls playsInline muted preload="none" poster={WORKSHOP_POSTER} src={WORKSHOP_FILM} aria-label="Od nerezu k jemné mlze – dílna HolmTec a Zoo Praha, bez zvuku"/><figcaption>Skutečné záběry · film bez zvuku</figcaption></figure>
    </div>
    <footer className="hekr-work-cta"><div><p className="mag36-kicker">Máte místo pro mlžítko?</p><h3>Pošlete nám fotku nebo plánek.</h3><p>Vítáme nové koncepty a připravujeme také varianty pítek. O jejich podobě a dostupnosti budeme informovat.</p></div><Link className="mag36-outline" to="/planovani-projektu">Začít návrh <ArrowRight size={17} aria-hidden="true"/></Link></footer>
  </section>;
}
