import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import CinematicReferenceHero from '@/components/CinematicReferenceHero';

const ZOO_ID = '6a42491409abbf575447aaeb';
const isNativeVideo = (url = '') => /^https?:\/\//i.test(url) && /\.(mp4|webm)(\?.*)?$/i.test(url);

export default function HomeZooPrahaHero() {
  const [project, setProject] = useState(null);

  useEffect(() => {
    let active = true;
    base44.entities.Realizace.get(ZOO_ID)
      .then((record) => { if (active && record) setProject(record); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  if (!project) {
    return <section aria-label="Úvodní prezentace MLŽIDLA.cz" className="flex h-[60svh] min-h-[410px] sm:min-h-[440px] items-end bg-[#061f2b] px-6 pb-16 text-white">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-cyan-200">MLŽIDLA® / BY HOLMTEC</p>
        <h1 className="mt-5 max-w-3xl font-heading text-4xl sm:text-6xl">Ochlazení, které má tvar.</h1>
        <p className="mt-4 max-w-xl text-white/85">Nerezová mlžítka a mlžné sochy pro města, parky, školy i zahrady.</p>
        <div className="darwin-hero-actions"><Link className="darwin-hero-cta" to="/poptavka">Rychlá poptávka <span aria-hidden="true">↗</span></Link><Link className="darwin-hero-cta darwin-hero-cta--outline" to="/katalog-mlzitek">Prohlédnout katalog</Link></div>
      </div>
    </section>;
  }

  const videos = [project.video_url, ...(project.gallery_urls || []).filter(isNativeVideo)]
    .filter(isNativeVideo).filter((video, i, all) => all.indexOf(video) === i);

  return <CinematicReferenceHero
    project={project}
    videos={videos}
    title="Ochlazení, které má tvar."
    badge="Realizace ZOO Praha"
    description="Nerezová mlžítka a mlžné sochy HolmTec pro města, parky, školy i zahrady. Jemná vodní mlha v reálném prostoru ZOO Praha."
    homeMode
  />;
}
