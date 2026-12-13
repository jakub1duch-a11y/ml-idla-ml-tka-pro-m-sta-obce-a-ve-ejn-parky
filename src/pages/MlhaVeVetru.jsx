import React, { useEffect } from 'react';
import { setSEO } from '@/lib/seo';
import './MlhaVeVetru.css';

export default function MlhaVeVetru() {
  useEffect(() => {
    setSEO({
      title: 'Kam vítr odnese vodní mlhu? Interaktivní ukázka | MLŽIDLA.cz',
      description: 'Změňte směr větru, teplotu a vlhkost. V půdorysu a ve 3D uvidíte, jak se mění mlha kolem mlžítka a co zvážit při výběru místa.',
      canonicalPath: '/blog/mlha-ve-vetru', image: '/aplikace/mlha-jicin.webp', robots: 'index, follow'
    });
  }, []);
  return (
    <article className="mist-story">
      <a className="mist-breadcrumb" href="/blog">← Blog a novinky</a>
      <header>
        <div>
          <small>Technologie &nbsp; / &nbsp; Interaktivní ukázka</small>
          <h1>Kam vítr odnese vodní mlhu?</h1>
          <p>U chodníku stojí mlžítko. Stačí, aby se vítr otočil, a místo kolemjdoucích může mlha zasáhnout lavičku. Vyzkoušejte si, co se stane při změně směru i rychlosti větru.</p>
          <a className="mist-start" href="/aplikace/mlha-ve-vetru.html">Spustit aplikaci <span aria-hidden="true">↗</span></a>
        </div>
        <figure>
          <img width="832" height="464" alt="Jemná mlha stoupá z nerezového mlžítka na náměstí v Jičíně" src="/aplikace/mlha-jicin.webp" />
          <figcaption>Jičín &nbsp; / &nbsp; Záběr z provozu</figcaption>
        </figure>
      </header>
      <section>
        <h2>Jeden prostor, tři situace</h2>
        <div className="mist-cases">
          <div><small>01 &nbsp; / &nbsp; Půdorys</small><h3>Otočte vítr</h3><p>Začněte s rychlostí 2 m/s. Přepněte směr z východu na západ a sledujte, na kterou stranu se mlha přesune. Šipka ukazuje, kam vítr fouká.</p></div>
          <div><small>02 &nbsp; / &nbsp; Pohled ve 3D</small><h3>Rozhlédněte se z cesty</h3><p>Přepněte na pohled z výšky očí. Otočte kameru k lavičce a zkuste střet dvou proudů. Všimněte si, jak se souvislý závoj rozpadá.</p></div>
          <div><small>03 &nbsp; / &nbsp; Počasí</small><h3>Porovnejte horko a dusno</h3><p>Nechte rychlost větru stejnou a v dalším nastavení zvyšte vlhkost. Při stejné teplotě se ve vlhčím vzduchu kapky obvykle odpařují pomaleji.</p></div>
        </div>
      </section>
      <section className="mist-copy">
        <h2>Co si ověřit přímo na místě</h2>
        <p>Na náměstí se může vzduch mezi domy stáčet jinak než v otevřeném parku. Podívejte se, kudy lidé procházejí, kde sedávají a kam se za běžného letního větru dostane mlha. Počítejte také s cestou, po které mohou chodci projít mimo mlžení.</p>
        <h3>Kdy může dlažba zvlhnout?</h3>
        <p>Při vyšší vlhkosti nebo delším mlžení může část kapek dopadnout na zem. Záleží také na typu trysky, provozním tlaku vody a povrchu. Při zkoušce na místě proto sledujte dlažbu i po několika cyklech mlžení.</p>
        <aside>Animace pracuje s modelovým počasím a ukázkou mlžítka STÉBLO. Skutečný dosah mlhy ani míru zvlhčení dlažby z ní nelze určit.</aside>
        <h3>Řešíte konkrétní prostor?</h3>
        <p>K poptávce přiložte fotku nebo situační výkres. Vyznačte lavičky, cesty a místa, která mají zůstat suchá.</p>
        <a className="mist-start" href="/poptavka?produkt=mlzitko-steblo">Poptat návrh umístění <span aria-hidden="true">→</span></a>
        <a className="mist-more" href="/produkt/mlzitko-steblo">Detail mlžítka STÉBLO</a>
      </section>
    </article>
  );
}
