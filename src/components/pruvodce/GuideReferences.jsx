import React from 'react';
import { Link } from 'react-router-dom';
import { REFERENCE_MEDIA } from '@/lib/reference-media-r02';

// Informace o realizacích modelu: místo, rok, popis, ověřený záběr a odkaz na detail s videem.
export default function GuideReferences({ references }) {
  return (
    <div>
      <h4 className="text-base font-semibold text-foreground">Z realizací</h4>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {references.slice(0, 3).map((reference) => {
          const clip = (REFERENCE_MEDIA[reference.id] || []).find((scene) => scene.src);
          return (
            <li key={reference.id} className="flex flex-col border border-border bg-background p-4">
              {clip && (
                <video src={clip.src} poster={clip.poster} controls muted playsInline preload="none" aria-label={clip.title} className="mb-4 aspect-video w-full bg-secondary object-cover" />
              )}
              <p className="font-semibold text-foreground">{reference.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{[reference.location, reference.year].filter(Boolean).join(' · ')}</p>
              {reference.description && <p className="mt-3 line-clamp-3 text-sm text-foreground">{reference.description}</p>}
              <Link to={`/reference/${reference.id}`} className="ds-link-accent mt-auto inline-flex min-h-11 items-center pt-3">
                {reference.video_url && !reference.video_url.includes('drive.google.com') ? 'Video a detail realizace →' : 'Detail realizace →'}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}