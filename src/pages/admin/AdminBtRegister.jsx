import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, RefreshCw, Table2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { setSEO } from '@/lib/seo';
import BtRegisterRow from '@/components/admin/BtRegisterRow';

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1HTy5d4oSHsJNrTC2p9gjBwkVPnia4X1VJkcS0ZzFtNM/edit';
const FILTERS = [
  { id: 'all', label: 'Vše' },
  { id: 'missing', label: 'Bez BT' },
  { id: 'assigned', label: 'S BT' },
];

export default function AdminBtRegister() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const response = await base44.functions.invoke('merlinRegister', { action: 'read' });
      setItems(response.data.items || []);
      setError('');
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Evidenci se nepodařilo načíst.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setSEO({ title: 'Evidence BT · Administrace MLŽIDLA®', robots: 'noindex, nofollow, noarchive, nosnippet' });
    load();
  }, []);

  const save = async (key, draft) => {
    const response = await base44.functions.invoke('merlinRegister', { action: 'write', key, ...draft });
    setItems((list) => list.map((item) => (item.key === key ? response.data.item : item)));
  };

  const withBt = items.filter((item) => item.bt).length;
  const tiles = [
    { label: 'Podání celkem', value: items.length },
    { label: 'S přiděleným BT', value: withBt },
    { label: 'Bez BT', value: items.length - withBt },
  ];

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === 'missing' && item.bt) return false;
      if (filter === 'assigned' && !item.bt) return false;
      return !needle || [item.bt, item.name, item.organization, item.email, item.subject].join(' ').toLowerCase().includes(needle);
    });
  }, [items, filter, query]);

  return (
    <section className="space-y-6 p-4 text-white md:p-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-medium"><Table2 size={22} className="text-cyan" aria-hidden="true" /> Evidence BT</h1>
          <p className="mt-1 text-sm text-white/50">Čte a zapisuje přímo do sešitu MERLIN a BT. Stejná data vidí a upravuje i Merlin.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={load} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm text-white/70 hover:border-cyan hover:text-cyan">
            <RefreshCw size={15} aria-hidden="true" /> Načíst znovu
          </button>
          <a href={SHEET_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan px-4 text-sm font-semibold text-ink">
            <ExternalLink size={15} aria-hidden="true" /> Otevřít tabulku
          </a>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-white/50">{tile.label}</p>
            <p className="mt-1 text-3xl font-semibold text-white">{loading ? '—' : tile.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
            className={`min-h-11 rounded-lg border px-4 text-sm ${filter === option.id ? 'border-cyan bg-cyan/10 text-cyan' : 'border-white/15 text-white/60'}`}
          >
            {option.label}
          </button>
        ))}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Hledat BT, jméno, organizaci…"
          aria-label="Hledat v evidenci"
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-white/30 focus:border-cyan focus:outline-none"
        />
      </div>

      {error && <p className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}

      {loading ? (
        <div className="flex items-center gap-3 text-sm text-white/40">
          <span className="h-4 w-4 animate-spin rounded-full border border-white/20 border-t-cyan" /> Načítám evidenci…
        </div>
      ) : visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/10 p-6 text-sm text-white/40">Žádné podání neodpovídá výběru.</p>
      ) : (
        <div className="space-y-3">
          {visible.map((item) => <BtRegisterRow key={item.key} item={item} onSave={save} />)}
        </div>
      )}
    </section>
  );
}