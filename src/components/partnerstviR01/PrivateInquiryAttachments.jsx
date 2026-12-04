import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';

const canSign = role => role === 'admin';
const httpsLink = href => {
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
};

function PrivateAttachment({fileUri,label}) {
  const [download,setDownload] = useState('');
  const [waiting,setWaiting] = useState(false);
  const [error,setError] = useState('');
  const expiry = useRef();
  const active = useRef(true);
  useEffect(() => {
    active.current=true;
    return () => {active.current=false; window.clearTimeout(expiry.current);};
  },[]);
  const sign = async () => {
    setWaiting(true); setError(''); setDownload('');
    try {
      const user = await base44.auth.me();
      if (!canSign(user?.role)) throw new Error('admin_only');
      // Official Core endpoint enforces the app's authorization, in addition to this UI gate.
      const result = await base44.integrations.Core.CreateFileSignedUrl({file_uri:fileUri,expires_in:120});
      const href = httpsLink(result?.signed_url);
      if (!href) throw new Error('unsafe_or_missing_download_url');
      if (!active.current) return;
      setDownload(href);
      window.clearTimeout(expiry.current);
      expiry.current = window.setTimeout(() => setDownload(''),105000);
    } catch { if(active.current) setError('Soukromou přílohu nelze otevřít. Zkontrolujte oprávnění a zkuste to znovu.'); }
    finally { if(active.current) setWaiting(false); }
  };
  return <li className="flex flex-wrap items-center gap-2 text-sm text-white/80">
    <span className="break-all">{label}</span>
    {download ? <a href={download} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="text-cyan underline">Otevřít soubor (dočasný odkaz)</a>
      : <button type="button" disabled={waiting} onClick={sign} className="rounded border border-cyan/30 px-2 py-1 text-cyan disabled:opacity-50">{waiting?'Připravuji odkaz…':'Zpřístupnit přílohu'}</button>}
    {error && <span role="alert" className="text-amber-200">{error}</span>}
  </li>;
}

/** Mount only in the authenticated admin inquiry detail. */
export default function PrivateInquiryAttachments({ urls = [], names = [] }) {
  const items = (Array.isArray(urls) ? urls : []).flatMap((raw,i) => {
    if (typeof raw !== 'string' || !raw.startsWith('private/') || raw.includes('..') || /[\r\n]/.test(raw)) return [];
    return [{raw, label: names[i] || `Příloha ${i+1}`, index:i}];
  });
  if (!items.length) return null;
  return <div className="rounded-lg border border-white/10 bg-white/5 p-3 print:hidden">
    <h3 className="mb-1 text-sm font-semibold text-white">Soukromé přílohy poptávky</h3>
    <ul className="space-y-2">{items.map(({raw,label,index}) => <PrivateAttachment key={index} fileUri={raw} label={label}/>)}</ul>
  </div>;
}
