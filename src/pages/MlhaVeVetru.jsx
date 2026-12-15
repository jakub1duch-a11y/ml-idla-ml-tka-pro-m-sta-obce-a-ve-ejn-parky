import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { setSEO } from '@/lib/seo';
import { mistGuides, guideImage, guideSEO } from '@/lib/mistGuides';
import './MlhaVeVetru.css';

export default function MlhaVeVetru({ guide }) {
  useEffect(() => { setSEO(guideSEO(guide)); }, [guide]);
  const demo = `/aplikace/mlha-ve-vetru.html?ukazka=${guide.slug}#${guide.link}`;
  const related = mistGuides.filter(item => item !== guide)
    .sort((a,b) => Number(b.cat === guide.cat) - Number(a.cat === guide.cat)).slice(0,2);
  return (
    <article className="mist-story">
      <Link to="/blog">Blog a novinky</Link>
      <header>
        <div>
          <small>{guide.cat} · Interaktivní ukázka</small>
          <h1>{guide.title}</h1>
          <p>{guide.lead}</p>
          <a className="mist-start" href={demo}>{guide.button}</a>
        </div>
        <figure>
          <img width="832" height="464" alt={guide.alt} src={guideImage(guide)} />
          <figcaption>{guide.image === 'jicin' ? 'Jičín · Záběr z provozu' : guide.real ? 'Fotografie' : 'Ilustrační vizualizace'}</figcaption>
        </figure>
      </header>
      <div className="mist-copy">
        {guide.parts.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <aside>Simulace znázorňuje chování vodní mlhy na modelu STÉBLO. Skutečný dosah, vlhkost povrchu i vhodné nastavení ověříme podle podmínek na místě.</aside>
        <a className="mist-start" href={demo}>{guide.button}</a>
        <Link className="mist-more" to="/produkt/mlzitko-steblo">Detail STÉBLA</Link>
        <h2>Související články</h2>
        {related.map(item => <p key={item.slug}><Link to={'/blog/'+item.slug}>{item.title}</Link></p>)}
      </div>
    </article>
  );
}
