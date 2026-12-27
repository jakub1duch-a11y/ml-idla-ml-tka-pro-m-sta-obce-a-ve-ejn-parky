import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { CATALOG_CATEGORIES } from '@/lib/catalogCategories';
import '@/styles/magazine-r36.css';

const PHOTO = '/media/reference-stills/r02/';
const CDN = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const COLLECTION_IMAGES = [
  { image: CDN + '7dc33255aee8e4fff84691aa205e18f8_linea-avenue-navrh-skolni-zahrada.webp', alt: 'Návrhové rozmístění sloupů LINEA ve školní zahradě' },
  { image: '/media/categories/gates.webp', alt: 'Mlžná brána GATE v prostoru' },
  { image: PHOTO + 'siskova-confirmed.webp', alt: 'Mlžná socha MRAK na zahradě mateřské školy Šiškova' },
  { image: CDN + '59e4c0ca4314da714003357b5adfb0d1_linea-avenue-v13-navrh-sportovni-park-nadhled.webp', alt: 'Návrhové řešení mlhoviště ve sportovním parku' }
];

export default function MagazineEditorialOpening() {
  return <section className="mag36" aria-label="Magazín MLŽIDLA">
    <div className="mag36-intro">
      <div>
        <p className="mag36-kicker">Magazín MLŽIDLA · design a městský prostor</p>
        <h1>Venkovní místa, ve kterých je dobře.</h1>
        <p>Design, jemná vodní mlha a české řemeslo. Příběhy realizací, nových tvarů a řešení pro místa, kde se lidé potkávají.</p>
        <a className="mag36-outline" href="#novinky">Procházet magazín <ArrowRight size={18}/></a>
      </div>
      <Link to="/blog/zoo-praha-mlzitka-sest-nerezovych-soch" className="mag36-hero-image">
        <img src={PHOTO+'zoo-deti-hero.webp'} alt="Návštěvníci včetně dětí u skutečných mlžítek v Zoo Praha" fetchPriority="high" decoding="async" />
        <span>Zoo Praha · příběh realizace <ArrowUpRight size={19}/></span>
      </Link>
    </div>
    <div className="mag36-collections">
      <div className="mag36-heading">
        <div><p className="mag36-kicker">Naše kolekce</p><h2>Tvary, které oživují prostor.</h2></div>
        <Link to="/katalog-mlzitek" className="mag36-outline">Celý katalog <ArrowRight size={17}/></Link>
      </div>
      <div className="mag36-tiles">
        {CATALOG_CATEGORIES.map((item,i)=><Link key={item.href} to={item.href} className="mag36-tile">
          <img src={COLLECTION_IMAGES[i].image} alt={COLLECTION_IMAGES[i].alt} loading="lazy" decoding="async"/>
          <span className="mag36-tile-shade"/>
          <div className="mag36-tile-copy"><span>0{i+1} / Kolekce</span><h3>{item.title}</h3><ArrowUpRight size={25} aria-hidden="true"/></div>
        </Link>)}
      </div>
    </div>
    <div className="mag36-story">
      <div className="mag36-story-copy">
        <p className="mag36-kicker">Návrh · výroba · místo</p>
        <h2>Inovace, které dávají tvar prostoru.</h2>
        <p>Od prvního ohybu nerezové trubky až po jemnou mlhu ve veřejném prostoru. Každý prvek vzniká s ohledem na charakter místa, architekturu a každodenní provoz.</p>
        <Link to="/obrazove-navody" className="mag36-outline">Jak naše mlžítka fungují <ArrowRight size={17}/></Link>
      </div>
      <figure><img src={PHOTO+'nemojov-detail.webp'} alt="BENDY – detail nerezového prvku a vodní mlhy v Nemojově" loading="lazy"/><figcaption>Nemojov · detail mlžení</figcaption></figure>
    </div>
    <div className="mag36-photo-story">
      <img src={CDN+'59e4c0ca4314da714003357b5adfb0d1_linea-avenue-v13-navrh-sportovni-park-nadhled.webp'} alt="Návrhový nadhled mlhoviště ve sportovním parku" loading="lazy"/>
      <img src={PHOTO+'siskova-confirmed.webp'} alt="MRAK ve skutečné školní zahradě" loading="lazy"/>
      <img src={PHOTO+'bendy-linea-zahrada.webp'} alt="BENDY a LINEA v zahradě" loading="lazy"/>
    </div>
    <div className="mag36-future">
      <p className="mag36-kicker">Společný prostor pro nápady</p>
      <h2>Společně tvoříme krajinu zítřka.</h2>
      <p>Chceme rozvíjet řešení s architekty, krajináři, městy i školami. Od koncepce a umístění po vlastní výrobu a péči o konkrétní místo. Máte projekt nebo nápad, který posune venkovní prostor dál?</p>
      <Link to="/planovani-projektu" className="mag36-outline">Pojďme navrhnout společně <ArrowRight size={17}/></Link>
      <Link to="/o-nas" className="mag36-text-link">Poznat naši práci <ArrowUpRight size={16}/></Link>
    </div>
  </section>;
}
