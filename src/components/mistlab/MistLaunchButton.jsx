import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '@/styles/mistlab.css';

export const SIMULATOR_URL = '/aplikace/mlha-ve-vetru.html#vitr';

// Výrazné CTA s vlnou větru. `to` = stránka webu, jinak odkaz na samostatný simulátor.
export default function MistLaunchButton({ to, href = SIMULATOR_URL, children = 'Spustit simulátor' }) {
  const content = <>
    <span className="mist-launch-wave" aria-hidden="true">
      <svg viewBox="0 0 64 20"><path d="M2 6c8-6 12 6 20 0s12 6 20 0 12 6 20 0" /><path d="M2 14c8-6 12 6 20 0s12 6 20 0 12 6 20 0" /></svg>
    </span>
    <span>{children}</span>
    <ArrowRight size={20} aria-hidden="true" />
  </>;
  return to
    ? <Link className="mist-launch" to={to}>{content}</Link>
    : <a className="mist-launch" href={href}>{content}</a>;
}