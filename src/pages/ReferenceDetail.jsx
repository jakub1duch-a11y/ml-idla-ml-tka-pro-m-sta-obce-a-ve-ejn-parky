import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader, ZoomIn, PlayCircle, ShieldCheck, Droplets, Wrench } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { trackReferenceView } from '@/lib/ga4';
import { setSEO, getReferenceSEO } from '@/lib/seo';
import SiteButton from '@/components/ui/SiteButton';
import GalleryLightbox from '@/components/GalleryLightbox';
import CinematicReferenceHero from '@/components/CinematicReferenceHero';
import ReferenceMediaStory from '@/components/premium/ReferenceMediaStory';
import ReferenceGalleryHero from '@/components/reference/ReferenceGalleryHero';
import ZooKidsVideoSection from '@/components/reference/ZooKidsVideoSection';
import SiskovaVideoSection from '@/components/reference/SiskovaVideoSection';
import ReferenceVideoGallery from '@/components/reference/ReferenceVideoGallery';
import { REFERENCE_MEDIA, SISKOVA_RELATED_MEDIA, BENDY_RELATED_MEDIA, MRAK_1414_PHOTOS } from '@/lib/reference-media-r02';
import PolnaMrkevStory, { POLNA_REPORT_VIDEO } from '@/components/premium/PolnaMrkevStory';

const CATEGORY_LABELS = { mestsky: 'Městský prostor', event: 'Event', soukromy: 'Soukromý', prumyslovy: 'Průmyslový' };
const ZOO_ID = '6a42491409abbf575447aaeb';
const JICIN_ID = '6a71d1ff57598752eed27bfb';
const POLNA_ID = '6a450e035aef0b45b2a8728f';
const isPekloGateProposal = (url = '') => url.includes('MLZIDLA_Polna_Peklo_GATE_vizualizace_16x9.webp');
const JICIN_VIDEOS = [
  'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/52aaab936_MLzitko-bendy-jicin.mp4',
  'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/f2c556c74_Bendy-mlzitko-jicin.MOV',
];

function isYouTubeUrl(url) {return /(?:youtube\.com\/watch\?v=|youtu\.be\/)/i.test(url || '');}
function getYouTubeId(url) {const match = (url || '').match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/i);return match?.[1] || '';}
function isDriveVideoUrl(url) {return /drive\.google\.com\/file\/d\//i.test(url || '');}
function getDrivePreviewUrl(url) {const match = (url || '').match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);return match?.[1] ? `https://drive.google.com/file/d/${match[1]}/preview` : '';}
function isVideoFile(url) {return /\.(mp4|webm|mov|ogg)(\?|$)/i.test(url || '') || isYouTubeUrl(url) || isDriveVideoUrl(url);}
function getShortHeroText(project, isZoo) {
  if (isZoo) return 'Nerezová mlžítka pro návštěvnický provoz v pražské zoologické zahradě — funkční ochlazení, odolné provedení a čistý design.';
  const raw = (project.description || '').replace(/[#*_>`-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!raw) return 'Nerezové mlžicí řešení navržené pro konkrétní prostor, provoz a způsob využití.';
  const firstSentence = raw.match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim() || raw;
  return firstSentence.length > 190 ? `${firstSentence.slice(0, 187).trim()}…` : firstSentence;
}

function VideoSlider({ videos, poster }) {
  const [active, setActive] = useState(0);
  if (!videos.length) return null;
  const activeVideo = videos[active];
  const youtubeId = getYouTubeId(activeVideo);
  const drivePreview = getDrivePreviewUrl(activeVideo);
  return <section className="bg-[#061f2b] py-16 lg:py-24 text-white"><div className="max-w-7xl mx-auto px-6 lg:px-10"><div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9"><div><p className="font-mono text-[11px] tracking-[.18em] uppercase text-cyan mb-3">Video / v provozu</p><h2 className="font-heading text-3xl lg:text-5xl">Podívejte se na mlžítka přímo v realizaci.</h2></div><p className="max-w-lg text-white/60 leading-relaxed">Skutečný provoz nejlépe ukazuje jemnost mlhy, měřítko instalace a způsob, jakým se řešení začlení do prostoru.</p></div><div className="overflow-hidden rounded-2xl border border-white/10 bg-black">{youtubeId ? <iframe key={activeVideo} src={`https://www.youtube.com/embed/${youtubeId}`} title={`Video realizace ${active + 1}`} className="aspect-video w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> : drivePreview ? <iframe key={activeVideo} src={drivePreview} title={`Video realizace ${active + 1}`} className="aspect-video w-full" allow="autoplay; fullscreen" allowFullScreen /> : <video key={activeVideo} src={activeVideo} poster={poster} controls preload="none" playsInline className="w-full max-h-[72vh] object-contain" />}</div>{videos.length > 1 && <div className="mt-5 flex gap-3 overflow-x-auto pb-2">{videos.map((v, i) => <button key={v} onClick={() => setActive(i)} className={`shrink-0 px-5 py-3 border text-sm ${active === i ? 'bg-white text-slate-950 border-white' : 'border-white/20 text-white/70'}`}><PlayCircle size={15} className="inline mr-2" />Ukázka {i + 1}</button>)}</div>}</div></section>;
}

export default function ReferenceDetail({ fixedId }) {
  const params = useParams();const referenceId = fixedId || params.id;const [project, setProject] = useState(null);const [loading, setLoading] = useState(true);const [notFound, setNotFound] = useState(false);const [lightbox, setLightbox] = useState(null);
  useEffect(() => {base44.entities.Realizace.get(referenceId).then((p) => {if (p) {setProject(p);trackReferenceView(p.name, p.location, p.category);const seo = getReferenceSEO(p);const canonicalById = {
    '6a42491409abbf575447aaeb': '/reference/mlzitka-pro-zoo-praha',
    '6a60d9d9702abda4e28159d3': '/reference/ochlazovani-v-zoo-praha',
    '6a480e05664f948152611f5f': '/reference/mlzitko-mrak-materska-skola-siskova',
    '6a480c0da87022c6c9559115': '/reference/mlzitko-aura-domov-palata-praha-5',
    '6a72947ef1579cba611a2f6b': '/reference/mlzitko-mrak-soukroma-zahrada',
    '6a71d1ff57598752eed27bfb': '/reference/bendy-jicinske-namesti',
    '6a9fdf2f153be3ee13d70207': '/reference/bendy-linea-rodinna-zahrada',
    '6a6b8d1d553d8991f46cd6a3': '/reference/mestska-mlzna-brana-gate',
    '6a450e035aef0b45b2a8728f': '/reference/mesto-polna-mlzitko-mrkev',
    '6ac7164f1b394c252d836779': '/reference/bendy-nemojov',
    '6ac7164f1b394c252d83677a': '/reference/teepee-nove-mesto-na-morave',
  };const canonicalPath = canonicalById[referenceId] || seo.canonicalPath; const jsonLd = seo.jsonLd ? { ...seo.jsonLd, "@id": "https://mlzidla.cz" + canonicalPath + "#realizace", mainEntityOfPage: "https://mlzidla.cz" + canonicalPath } : undefined; setSEO({ ...seo, canonicalPath, jsonLd, robots: p.published === false ? "noindex, nofollow" : "index, follow" });} else setNotFound(true);}).catch(() => setNotFound(true)).finally(() => setLoading(false));}, [referenceId]);
  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader className="animate-spin" /></div>;
  if (notFound || !project) return <div className="min-h-screen flex items-center justify-center"><Link to="/reference">← Zpět na reference</Link></div>;
  const curatedScenes = REFERENCE_MEDIA[referenceId];
  const isZoo = referenceId === ZOO_ID;
  const isJicin = referenceId === JICIN_ID;
  const isPolna = referenceId === POLNA_ID;
  const isMrak1414 = referenceId === '6a72947ef1579cba611a2f6b';
  // Jičín: galerijní soubor IMG_4974.jpg je ze zahrady, nikoli z náměstí.
  // V detailu ponecháváme jen ověřenou městskou fotografii a videa Jičín.
  const allImages = isJicin
    ? [project.image_url].filter(Boolean)
    : [...new Set([project.image_url, ...(project.gallery_urls || [])].filter(Boolean).filter((u) => !isVideoFile(u)))];
  const isSchool = referenceId === '6a480e05664f948152611f5f';
  const isPalata = referenceId === '6a480c0da87022c6c9559115';
  const place = isSchool ? {
    title: 'Mlžítko MRAK v zahradě MŠ Šiškova',
    location: 'Praha 8 · Kobylisy',
    text: 'Nerezové mlžítko MRAK doplňuje zahradu mateřské školy. Záběr z místa ukazuje, kam se jemná mlha šíří mezi zelení a herními prvky.',
    detail: 'Mlžítko stojí v zeleni u herních prvků. Na videu je vidět tvar nerezového rámu i to, jak se mlha rozptyluje nad trávníkem.',
    clips: ['/media/optimized/da5bb1cbb_mlzitko-mrak-oblak.webm'],
  } : isPalata ? {
    title: 'Mlžítko AURA v domově Palata',
    location: 'Praha 5 · Smíchov',
    text: 'Mlžítko AURA je upevněné na fasádě technické budovy. Trysky směřují do záhonu a přilehlá cesta zůstává volná pro klienty domova pro zrakově postižené.',
    detail: 'Kruhová část mlžítka přesahuje nad výsadbu podél fasády. Na fotografiích je vidět její odstup od zdi i orientace trysek vůči cestě.',
    clips: [],
  } : null;
  const palataDetail = '/media/optimized/3ffb5387e_mlzitkoprodomovsenioru-2.webp';
  if (isPalata && !allImages.includes(palataDetail)) allImages.push(palataDetail);
  if (isMrak1414) {
    // Put the owner-confirmed garden photos immediately after the existing cover.
    const additions = MRAK_1414_PHOTOS.map(scene => scene.poster).filter(url => !allImages.includes(url));
    allImages.splice(1, 0, ...additions);
  }
  const selectedPosters = curatedScenes?.map(scene => scene.poster) || [];
  for (const poster of selectedPosters) if (!allImages.includes(poster)) allImages.push(poster);
  const contentImage = curatedScenes?.[0]?.poster || allImages[1] || allImages[0];
  const heroText = place?.text || getShortHeroText(project, isZoo);
  const videos = isJicin
    ? JICIN_VIDEOS
    : isPolna
      ? [POLNA_REPORT_VIDEO]
      : [...(place?.clips || []), project.video_url, ...(project.gallery_urls || []).filter(isVideoFile)].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
  const zooCopy = 'Pro Zoologickou zahradu hl. m. Prahy jsme realizovali šest nerezových mlžících soch jako funkční prvek pro ochlazení návštěvníků během horkých letních dnů. Biomorfní tvary inspirované větvením korálů vznikly jako součást širšího architektonického a krajinářského řešení. Systém byl navržen s důrazem na intenzivní veřejný provoz, odolnost, automatizaci a přirozené začlenění do prostředí areálu.';
  const stats = [
    { label: 'Rok realizace', value: project.year },
    { label: 'Lokalita', value: place?.location || (isZoo ? 'ZOO Praha · Troja' : isPolna ? 'Husovo náměstí · Polná' : project.location) },
    { label: 'Kategorie', value: CATEGORY_LABELS[project.category] || project.category },
    { label: 'Klient', value: project.client },
  ].filter((item) => item.value);
  const isTechnicalVisual = Boolean(project.concept_image_url && project.image_url === project.concept_image_url);
  return <div className="reference-detail-page min-h-screen bg-white">
 {curatedScenes ? <ReferenceGalleryHero
   key={referenceId}
   scenes={curatedScenes}
   title={place?.title || (isJicin ? 'Mlžítko BENDY na Valdštejnově náměstí v Jičíně' : isMrak1414 ? 'Rodinná soukromá zahrada – Mlžítko MRAK 1414' : project.name)}
   description={heroText}
   location={place?.location || project.location}
   storyAnchor={isZoo ? 'zoo-deti-v-provozu' : isSchool ? 'siskova-v-provozu' : 'reference-story'}
 /> : <CinematicReferenceHero
   project={project}
   videos={place || isJicin ? [] : videos}
   description={heroText}
   isTechnicalVisual={isTechnicalVisual}
   title={place?.title || (isJicin ? 'Mlžítko BENDY na Valdštejnově náměstí v Jičíně' : isMrak1414 ? 'Rodinná soukromá zahrada – Mlžítko MRAK 1414' : undefined)}
   badge={isJicin ? 'Městské mlžítko BENDY' : isMrak1414 ? 'Mlžítko MRAK 1414' : undefined}
 />}
 {isZoo && <ZooKidsVideoSection />}
 {isSchool && <SiskovaVideoSection />}
 <section className="border-b border-slate-200 bg-white"><div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4">{stats.map(({ label, value }) => <div key={label} className="py-7 lg:py-9 border-r border-slate-200 last:border-r-0 px-4 first:pl-0"><p className="font-mono text-[10px] tracking-widest uppercase text-slate-400">{label}</p><p className="mt-2 font-heading text-lg text-slate-950">{value}</p></div>)}</div></section>
 <section id="reference-story" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24"><div className="grid lg:grid-cols-[1fr_.9fr] gap-12 lg:gap-20 items-start"><div><p className="font-mono text-[11px] tracking-[.18em] uppercase text-teal-700 mb-4">O projektu</p><h2 className="font-heading text-3xl lg:text-5xl text-slate-950 mb-7">{isZoo ? 'Ochlazení, které musí fungovat v reálném veřejném provozu.' : isJicin ? 'Nerezové mlžítko BENDY pro historické náměstí v Jičíně.' : place?.title || 'Řešení navržené pro konkrétní místo.'}</h2><p className="text-lg leading-relaxed text-slate-600">{isZoo ? zooCopy : isJicin ? 'Na Valdštejnově náměstí v Jičíně je instalováno nerezové mlžítko BENDY. Zakřivený tvar doplňuje historické prostředí a jemná vodní mlha přináší osvěžení v horkých dnech. Na stránce představujeme městskou realizaci, fotografii z náměstí a video mlžítka v provozu. Zahradní instalace BENDY jsou vedené jako samostatné reference.' : place?.detail || project.description}</p><div className="mt-9 grid sm:grid-cols-3 gap-3">{[
  { Icon: ShieldCheck, title: 'Odolnost', description: project.category === 'soukromy' ? 'Nerezové provedení pro dlouhou životnost' : 'Nerezové provedení pro každodenní provoz' },
  { Icon: Droplets, title: 'Komfort', description: 'Jemná vodní mlha pro příjemnější mikroklima' },
  { Icon: Wrench, title: 'Provoz', description: 'Řešení navržené s ohledem na údržbu a servis' },
].map(({ Icon, title, description }) => <div key={title} className="border border-slate-200 p-5"><Icon size={20} className="text-teal-700" /><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm text-slate-500 leading-relaxed">{description}</p></div>)}</div></div>{contentImage && <button onClick={() => setLightbox(Math.max(0, allImages.indexOf(contentImage)))} className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-slate-100"><img src={contentImage} alt={isZoo ? 'Mlžítka v ZOO Praha' : isJicin ? 'Nerezové mlžítko BENDY na Valdštejnově náměstí v Jičíně' : `${project.name} – fotografie realizace`} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full"><ZoomIn size={18} /></span></button>}</div></section>
 {!place && <section className="bg-slate-50 border-y border-slate-200"><div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 grid lg:grid-cols-2 gap-12"><div><p className="font-mono text-[11px] tracking-[.18em] uppercase text-teal-700 mb-3">{isZoo ? 'Veřejný prostor' : isJicin ? 'Jičín · skutečná realizace' : 'Návrh a realizace'}</p><h2 className="font-heading text-3xl lg:text-4xl">{isZoo ? 'Reference, která prověřuje řešení každý den.' : isJicin ? 'BENDY jako nenápadný ochlazovací prvek historického náměstí.' : 'Od návrhu k funkčnímu ochlazení prostoru.'}</h2></div><p className="text-lg leading-relaxed text-slate-600">{isZoo ? 'Zoologická zahrada je prostředí s vysokou návštěvností, dětmi, rodinami a dlouhými pěšími trasami. Právě zde je důležitá kombinace spolehlivosti, bezpečného provozu, snadné údržby a skutečného komfortu pro návštěvníka.' : isJicin ? 'Prohlédněte si náhled projektu, fotografie a videa mlžítka BENDY na Valdštejnově náměstí v Jičíně.' : `Každou realizaci řešíme podle charakteru místa, očekávaného provozu a způsobu instalace. U projektu ${project.name} jsme spojili čisté nerezové provedení s funkčním rozmístěním mlžicích prvků tak, aby výsledné řešení přirozeně zapadlo do prostoru a bylo dlouhodobě snadno provozovatelné.`}</p></div></section>}
 {isZoo && <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20" data-analytics-section="zoo-project-team"><p className="font-mono text-[11px] tracking-[.18em] uppercase text-teal-700 mb-3">Projektový tým</p><h2 className="font-heading text-3xl lg:text-4xl text-slate-950 mb-8">Spolupráce designu, projekce, krajiny a výroby.</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{[
   ['Koncept a design', 'SKULL studio · Matěj Hájek, Pavel Krajčík'],
   ['Projektová dokumentace', 'Atelier Apris'],
   ['Zahradní realizace', 'Zahrady Ing. Jana Švejkovského'],
   ['Výroba mlžného systému', 'HolmTec s.r.o.'],
 ].map(([label, value]) => <div key={label} className="border border-slate-200 rounded-xl p-5 bg-white"><p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">{label}</p><p className="mt-3 text-sm font-semibold text-slate-900 leading-relaxed">{value}</p></div>)}</div></section>}
 {((!curatedScenes && isZoo) || isMrak1414) && <ReferenceMediaStory project={project} images={allImages} videos={videos} isZoo={isZoo} onOpenPhoto={(url) => { const index = allImages.indexOf(url); if (index >= 0) setLightbox(index); }} />}
 {isSchool && <section className="bg-[#061f2b] py-16 text-white lg:py-24" aria-labelledby="siskova-related-heading">
   <div className="mx-auto max-w-7xl px-6 lg:px-10 grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
     <div><p className="font-mono text-[11px] uppercase tracking-[.18em] text-cyan-200 mb-3">Inspirace z jiné lokality</p>
       <h2 id="siskova-related-heading" className="font-heading text-3xl lg:text-5xl">Podobné realizace MRAK</h2>
       <p className="mt-5 max-w-lg text-white/75 leading-relaxed">Záběry z jiné zahradní instalace ukazují tvar mlžítka a jemnou vodní mlhu v zeleni. Nejde o záběry z MŠ Šiškova.</p>
     </div>
     <ReferenceVideoGallery scenes={SISKOVA_RELATED_MEDIA} label="Podobná realizace MRAK v jiné zahradě" />
   </div>
 </section>}
 {referenceId === '6a9fdf2f153be3ee13d70207' && <section className="bg-[#061f2b] py-16 text-white lg:py-24" aria-labelledby="bendy-related-heading">
   <div className="mx-auto max-w-7xl px-6 lg:px-10 grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
     <div><p className="font-mono text-[11px] uppercase tracking-[.18em] text-cyan-200 mb-3">Inspirace z jiné lokality</p>
       <h2 id="bendy-related-heading" className="font-heading text-3xl lg:text-5xl">BENDY v zahradě v Nemojově</h2>
       <p className="mt-5 max-w-lg text-white/75 leading-relaxed">Další ukázky mlžítka BENDY v samostatné zahradní realizaci, za denního světla i večer.</p>
       <Link to="/reference/bendy-nemojov" className="mt-6 inline-flex min-h-11 items-center gap-2 underline underline-offset-4">Celá realizace Nemojov <ArrowRight size={16} aria-hidden="true"/></Link>
     </div>
     <ReferenceVideoGallery scenes={BENDY_RELATED_MEDIA} label="Další ukázky BENDY v Nemojově" />
   </div>
 </section>}
 {isPolna && <PolnaMrkevStory project={project} />}
 {(!curatedScenes || referenceId === '6a9fdf2f153be3ee13d70207') && <VideoSlider key={referenceId} poster={project.image_url} videos={place || isJicin ? videos : videos.filter((v) => !/\.(mp4|webm|mov|ogg)(\?|$)/i.test(v))} />}
 {referenceId === POLNA_ID && (project.gallery_urls || []).some(isPekloGateProposal) && (
   <section id="polna-peklo-gate" aria-labelledby="polna-peklo-gate-title" className="border-y border-[#CEE4EC] bg-[#F2F9FC]">
     <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:gap-10 lg:px-10 lg:py-20">
       <div className="min-w-0">
         <p className="font-mono text-[10px] font-bold uppercase tracking-[.15em] text-[#087AA3]">Další návrh pro Polnou · rybník Peklo</p>
         <h2 id="polna-peklo-gate-title" className="mt-3 font-heading text-2xl font-bold leading-tight text-[#092A41] sm:text-4xl">Mlžná brána GATE u rybníka Peklo</h2>
         <p className="mt-4 max-w-xl text-sm leading-7 text-[#415E70] sm:text-base">
           Vizualizace možného doplnění mlžné brány GATE do prostoru u rybníka Peklo v Polné.
           Štíhlejší nerezová konstrukce s vyšším průchodem je zasazena do fotografie lokality.
           Jde o koncept umístění, nikoli dokumentaci dokončené instalace.
         </p>
         <div className="mt-5 inline-flex items-center rounded-full border border-[#8DCBDC] bg-white px-3 py-1.5 text-xs font-semibold text-[#126485]">Vizualizace návrhu · nerealizováno v této referenci</div>
         <div className="mt-6 flex flex-wrap gap-3">
           <Link to="/produkt/mlzna-brana-gate" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#072E48] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#09648A]">Prohlédnout BRÁNU GATE <ArrowRight size={16} aria-hidden="true"/></Link>
           <Link to="/poptavka?produkt=mlzna-brana-gate&lokalita=polna-peklo" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#9ABFCC] bg-white px-5 py-3 text-sm font-semibold text-[#16465B] transition hover:border-[#0B83AB]">Poptat podobné řešení</Link>
         </div>
       </div>
       <figure className="min-w-0 overflow-hidden rounded-[1.5rem] border border-[#C8E1EA] bg-white shadow-[0_18px_52px_rgba(5,42,64,.08)]">
         <img src={(project.gallery_urls || []).find(isPekloGateProposal)} alt="Vizualizace návrhu nerezové mlžné brány GATE u rybníka Peklo v Polné, nikoli fotografie skutečné instalace" loading="lazy" decoding="async" className="block aspect-video h-auto w-full object-cover"/>
         <figcaption className="px-4 py-3 text-xs leading-5 text-[#546E7D]">MLŽIDLA.cz / HolmTec · návrh dalšího mlžného prvku pro lokalitu Peklo, Polná. Vizualizace, ne realizace.</figcaption>
       </figure>
     </div>
   </section>
 )}
 {allImages.length > 1 && <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24"><p className="font-mono text-[11px] tracking-[.18em] uppercase text-teal-700 mb-3">Fotogalerie</p><h2 className="font-heading text-3xl lg:text-5xl mb-10">{isZoo ? 'Mlžítka v areálu ZOO Praha' : isJicin ? 'BENDY v Jičíně – fotografie a video mlžítka' : referenceId === POLNA_ID ? 'Fotografie realizace a návrhy dalších prvků' : 'Fotografie z realizace'}</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[170px] md:auto-rows-[220px]">{allImages.slice(0, 16).map((img, i) => <motion.button key={img} onClick={() => setLightbox(i)} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className={`group relative overflow-hidden rounded-xl bg-slate-100 ${i === 0 ? 'col-span-2 row-span-2' : i === 5 ? 'col-span-2' : ''}`}><img src={img} alt={isPekloGateProposal(img) ? 'Vizualizace návrhu GATE pro rybník Peklo v Polné — nejde o hotovou instalaci' : isZoo ? `ZOO Praha – realizace mlžítek ${i + 1}` : `${project.name}${project.location ? ` – ${project.location}` : ''} – fotografie realizace ${i + 1}`} loading="lazy" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />{isPekloGateProposal(img) && <span className="absolute bottom-2 left-2 right-2 rounded-lg bg-[#062C44]/95 px-3 py-2 text-left text-xs font-semibold text-white shadow-lg">Návrh GATE · rybník Peklo (vizualizace)</span>}</motion.button>)}</div></section>}
 <section className="bg-[#061f2b] py-16 text-white lg:py-24" aria-label="Inspirace pro podobný projekt"><div className="mx-auto max-w-7xl px-6 lg:px-10"><p className="text-xs font-semibold uppercase tracking-[.22em] text-cyan-200">INSPIRACE PRO VAŠE MÍSTO</p><h2 className="mt-4 max-w-3xl font-heading text-3xl sm:text-5xl">Co říkáte na tuto realizaci?</h2><p className="mt-5 max-w-2xl leading-7 text-white/70">Zaujala vás instalace? Doporučte ji někomu, kdo plánuje úpravu zahrady, parku nebo veřejného prostoru. Pro svůj projekt můžete poptat podobné řešení.</p><div className="mt-8 flex flex-wrap gap-3"><Link to={`/poptavka?reference=${encodeURIComponent(referenceId)}`} className="inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3 font-semibold text-[#061f2b] hover:bg-cyan-100">Poptat podobné řešení <ArrowRight className="ml-3" size={18}/></Link><button type="button" onClick={()=>{if(navigator.share)navigator.share({title:project.name,url:window.location.href}).catch(()=>{});else navigator.clipboard?.writeText(window.location.href).catch(()=>{});}} className="min-h-12 rounded-full border border-white/35 px-7 py-3 font-semibold">Doporučit známému</button><Link to="/reference" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-cyan-200/60 bg-cyan-200/10 px-6 py-3 font-semibold text-cyan-100 hover:bg-cyan-200/20 focus-visible:ring-2 focus-visible:ring-cyan-200"><ArrowLeft size={18} aria-hidden="true" /> Zpět na reference – reálné mlžné projekty</Link></div></div></section>
 {project.source_url && <section className="border-y border-slate-200 bg-white"><div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"><div><p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-400">Zdroj projektu</p><p className="mt-1 text-sm text-slate-600">Reference je založena na ověřených podkladech ze sdíleného projektového archivu.</p></div><a href={project.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50">Otevřít projektový podklad <ArrowRight size={15} /></a></div></section>}
 <section className="bg-[#062d3b] py-16 lg:py-20"><div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_auto] gap-8 items-end"><div><p className="font-mono text-[11px] tracking-[.18em] uppercase text-cyan mb-4">Podobný projekt</p><h2 className="font-heading text-4xl lg:text-5xl text-white max-w-3xl">Navrhneme mlžítka pro váš veřejný prostor, park nebo návštěvnický areál.</h2><p className="mt-5 text-white/60 max-w-xl">Od prvního návrhu přes technické řešení až po výrobu, instalaci a servis.</p></div><div className="flex flex-wrap gap-3"><SiteButton to="/poptavka">Poptat řešení <ArrowRight size={18} /></SiteButton><SiteButton to="/mestske-mlzitka" variant="secondary" className="text-white">Městská mlžítka</SiteButton></div></div></section>
 {lightbox !== null && <GalleryLightbox images={allImages} initialIndex={lightbox} onClose={() => setLightbox(null)} title={project.name} subtitle={isZoo ? 'ZOO Praha · Troja' : project.location} productUsed={project.product_used || 'Fotogalerie realizace'} />}</div>;
}