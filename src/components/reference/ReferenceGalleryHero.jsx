import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import ReferenceVideoGallery from './ReferenceVideoGallery';

export default function ReferenceGalleryHero({ title, description, location, scenes, storyAnchor = 'reference-story', id }) {
  return (
    <section id={id} className="bg-[#051f2b] text-white" aria-label={`Úvod realizace – ${title}`}>
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8 lg:px-10 lg:pt-28">
        <Link to="/reference" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/85 hover:text-white"><ArrowLeft size={16} aria-hidden="true"/> Všechny realizace</Link>
        <div className="mt-4 grid min-w-0 items-center gap-7 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <header className="min-w-0">
            <p className="text-sm font-semibold text-cyan-200">{location || 'MLŽIDLA / Realizace'}</p>
            <h1 className="mt-4 break-words font-heading text-3xl font-semibold leading-tight sm:text-5xl">{title}</h1>
            <p className="mt-5 max-w-xl leading-7 text-white/85">{description}</p>
            <a href={`#${storyAnchor}`} className="mt-5 inline-flex min-h-11 items-center gap-2 underline underline-offset-4">Prozkoumat realizaci <ArrowDown size={16} aria-hidden="true"/></a>
          </header>
          <ReferenceVideoGallery scenes={scenes}/>
        </div>
      </div>
    </section>
  );
}
