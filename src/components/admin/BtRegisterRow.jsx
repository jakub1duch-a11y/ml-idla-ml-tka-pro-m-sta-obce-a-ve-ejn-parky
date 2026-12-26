import React, { useState } from 'react';
import { Check, Pencil, X } from 'lucide-react';

const field = 'min-h-11 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-cyan focus:outline-none';

// Jedno podání v evidenci: čtení + úprava BT, stavu zpracování a dalšího kroku.
export default function BtRegisterRow({ item, onSave }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState({ bt: item.bt, processing: item.processing, next_step: item.next_step });
  const change = (name) => (event) => setDraft((values) => ({ ...values, [name]: event.target.value }));

  const cancel = () => {
    setDraft({ bt: item.bt, processing: item.processing, next_step: item.next_step });
    setError('');
    setEditing(false);
  };

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave(item.key, draft);
      setEditing(false);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Zápis se nepodařil.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-sm text-cyan">{item.bt || 'Bez BT'} <span className="text-white/40">· {item.received}</span></p>
          <h3 className="mt-1 text-base font-medium text-white">{item.name}{item.organization ? ` · ${item.organization}` : ''}</h3>
          <p className="mt-1 text-sm text-white/50">{item.subject}{item.email ? ` · ${item.email}` : ''}</p>
        </div>
        {!editing && (
          <button type="button" onClick={() => setEditing(true)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-3 text-sm text-white/70 hover:border-cyan hover:text-cyan">
            <Pencil size={14} aria-hidden="true" /> Upravit
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={save} className="mt-4 grid gap-3 md:grid-cols-[160px_1fr]">
          <label className="text-sm text-white/60">Číslo BT
            <input value={draft.bt} onChange={change('bt')} placeholder="BT260 000" className={`${field} mt-1`} />
          </label>
          <label className="text-sm text-white/60">Zpracování
            <input value={draft.processing} onChange={change('processing')} className={`${field} mt-1`} />
          </label>
          <label className="text-sm text-white/60 md:col-span-2">Další krok
            <textarea value={draft.next_step} onChange={change('next_step')} rows={2} className={`${field} mt-1 resize-none`} />
          </label>
          {error && <p className="text-sm text-red-300 md:col-span-2">{error}</p>}
          <div className="flex gap-2 md:col-span-2">
            <button disabled={saving} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan px-4 text-sm font-semibold text-ink disabled:opacity-60">
              <Check size={15} aria-hidden="true" /> {saving ? 'Zapisuji…' : 'Zapsat do evidence'}
            </button>
            <button type="button" onClick={cancel} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm text-white/60">
              <X size={15} aria-hidden="true" /> Zrušit
            </button>
          </div>
        </form>
      ) : (
        <dl className="mt-3 grid gap-2 text-sm md:grid-cols-[160px_1fr]">
          <dt className="text-white/40">Zpracování</dt><dd className="text-white/80">{item.processing || '—'}</dd>
          <dt className="text-white/40">Další krok</dt><dd className="text-white/80">{item.next_step || '—'}</dd>
        </dl>
      )}
    </article>
  );
}