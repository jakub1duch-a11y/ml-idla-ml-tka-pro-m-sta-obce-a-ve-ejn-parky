import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { CATALOG_CATEGORIES } from '@/lib/catalogCategories';
import BrandViewportVideo from '@/components/media/BrandViewportVideo';
import '@/styles/magazine-r36.css';

const PHOTO = '/media/reference-stills/r02/';
const CDN = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const RADEK_IMAGE = CDN + '625c381801bb8dfb8b5fb85eef537012_1005183160_1797528397420331__1__1_.jpg';
const PROMENADE_IMAGE = CDN + 'c4c5536216cbb86fd07c6c926b5243d7_MLZIDLA_WEB_R05_Hero_00_Home_Promenada_16x9_QHD_2560x1440_NAVRH.jpg';
const FAMILY_IMAGE = CDN + 'c38ceb25353d292104d061b775f8f099_1797618845039_4_.jpg';
// The same documentary source reviewed on /o-nas; no generated workshop scenes.
const WORKSHOP_FILM = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/88e61f2bafaec4061641bffacc3cf409_MLZIDLA_O_nas_Od_nerezu_k_jemne_mlze_R02.mp4';
const WORKSHOP_POSTER = CDN + '779157ad6d47c6dbd3b5f036cb3cb3a7_MLZIDLA_O_nas_Poster_R02.webp';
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
    <section className="mag36-story" id="jak-pracujeme" aria-labelledby="mag36-work-title" style={{scrollMarginTop:'var(--site-header-height, 82px)'}}>
      <div className="mag36-story-copy">
        <p className="mag36-kicker">Jak pracujeme · vlastní výroba HolmTec</p>
        <h2 id="mag36-work-title">Tvar je začátek. Funkce rozhoduje.</h2>
        <p>Dlouholeté zkušenosti s přesným ohýbáním trubek, svařováním a zpracováním nerezu využíváme ve vlastní dílně HolmTec v Trutnově. Nejsme omezeni jen na katalogové tvary. S architekty, městy a investory hledáme řešení i pro nové výrobky a specifická místa.</p>
        <p>Od prvního nápadu a návrhu přes posouzení vyrobitelnosti a ověření funkce až po vlastní výrobu a realizaci. Vítáme spolupráci i na nových konceptech. Připravujeme také nové varianty pítek; o jejich podobě a dostupnosti budeme informovat.</p>
        <Link to="/planovani-projektu" className="mag36-outline">Probrat vlastní projekt <ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
      <figure style={{aspectRatio:'auto',background:'transparent',overflow:'visible'}}>
        <BrandViewportVideo src={WORKSHOP_FILM} poster={WORKSHOP_POSTER} label="Od nerezu k jemné mlze – skutečné záběry z dílny HolmTec a Zoo Praha" loop={false}/>
        <figcaption style={{position:'static',background:'none',color:'var(--mag-muted)',padding:'12px 0 0',display:'block',fontWeight:400}}>Od nerezu k jemné mlze · skutečné záběry z vlastní výroby HolmTec a Zoo Praha.</figcaption>
      </figure>
    </section>
    <div className="mag36-photo-story">
      <img src={CDN+'59e4c0ca4314da714003357b5adfb0d1_linea-avenue-v13-navrh-sportovni-park-nadhled.webp'} alt="Návrhový nadhled mlhoviště ve sportovním parku" loading="lazy"/>
      <img src={PHOTO+'siskova-confirmed.webp'} alt="MRAK ve skutečné školní zahradě" loading="lazy"/>
      <img src={FAMILY_IMAGE} alt="Návrhová studie osvěžujícího prostoru pro rodinu na náměstí" loading="lazy"/>
    </div>
    <div className="mag36-human">
      <figure><img src={RADEK_IMAGE} alt="Samostojné nerezové mlžítko TÝPÍ na náměstí" loading="lazy" decoding="async"/></figure>
      <div>
        <p className="mag36-kicker">Lidé za designem · HolmTec</p>
        <h2>TÝPÍ. Samostojné řešení s vlastním charakterem.</h2>
        <p>Tři nerezové nohy vytvářejí stabilní samostojný prvek, který se hodí pro sezónní akce i pobytová místa. Podle charakteru plochy a provozu lze navrhnout také kotvení. Způsob umístění a bezpečné provedení posuzujeme pro každou instalaci.</p>
        <Link to="/produkt/teepee" className="mag36-outline">Prohlédnout TÝPÍ <ArrowRight size={17}/></Link>
      </div>
    </div>
    <div className="mag36-teepee-scene"><img src="/media/editorial/teepee-park-soumrak-r387.webp" alt="TÝPÍ a jemná mlha v návrhu večerního parku" loading="lazy" decoding="async"/><p>Inspirace pro pobytové místo i po setmění.</p></div>
    <div className="mag36-ai">
      <div><p className="mag36-kicker">Lidé · design · technologie</p><h2>Lepší návrhy začínají porozuměním.</h2><p>Umělá inteligence nám pomáhá rychleji porozumět vašemu zadání, představit různé možnosti přímo v prostoru a společně vyjasnit detaily. Místo dlouhého popisování můžeme společně pracovat s konkrétním obrazem budoucího místa.</p><p>V HolmTecu, kde MLŽIDLA navrhujeme a vyrábíme, využíváme digitální nástroje také při přípravě podkladů pro výrobu. Odborné posouzení, materiál, konstrukci a kvalitu vždy drží v rukou lidé.</p><Link to="/planovani-projektu" className="mag36-outline">Společně navrhnout prostor <ArrowRight size={17}/></Link> <Link to="/o-nas" className="mag36-outline">Od návrhu k výrobě <ArrowRight size={17}/></Link></div>
      <figure><img src={PROMENADE_IMAGE} alt="Návrhová studie mlžítka na městské promenádě" loading="lazy"/></figure>
    </div>
    <div className="mag36-future">
      <p className="mag36-kicker">Společný prostor pro nápady</p>
      <h2>Společně tvoříme krajinu zítřka.</h2>
      <p>Chceme rozvíjet řešení s architekty, krajináři, městy i školami. Od koncepce a umístění po vlastní výrobu a péči o konkrétní místo. Máte projekt nebo nápad, který posune venkovní prostor dál?</p>
      <Link to="/planovani-projektu" className="mag36-outline">Pojďme navrhnout společně <ArrowRight size={17}/></Link>
      <Link to="/o-nas" className="mag36-text-link">Poznat naši práci <ArrowUpRight size={16}/></Link>
    </div>
    <div className="mag36-quality">
      <p className="mag36-kicker">Kvalita a zpětná vazba</p>
      <h2>Co je pro vás důležité?</h2>
      <p>Zajímá nás zkušenost od prvního kontaktu až po provoz mlžítka. Pomozte nám pochopit, co funguje a co můžeme zlepšit.</p>
      <ul>
        <li><strong>Výrobek</strong>Materiál, provedení a funkce.</li>
        <li><strong>Nabídka</strong>Srozumitelnost a rozsah řešení.</li>
        <li><strong>Komunikace</strong>Průběh spolupráce a informace.</li>
        <li><strong>Dodání a péče</strong>Termín, předání a servis.</li>
      </ul>
      <Link to="/kontakt" className="mag36-outline">Sdílet zkušenost <ArrowRight size={17}/></Link>
    </div>
  </section>;
}
