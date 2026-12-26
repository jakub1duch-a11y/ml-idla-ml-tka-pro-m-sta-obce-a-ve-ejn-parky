import React, { useEffect, useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { setSEO } from '@/lib/seo';
import ConsultationForm from '@/components/admin/ConsultationForm';
import { CalendarPlus, CalendarDays, ExternalLink, Phone, Video, MapPin, X } from 'lucide-react';

const MODE_META = {
  telefon: { label: 'Telefon', icon: Phone },
  online: { label: 'Online', icon: Video },
  osobne: { label: 'Osobně', icon: MapPin },
};

const formatWhen = (iso) => new Intl.DateTimeFormat('cs-CZ', {
  weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit',
}).format(new Date(iso));

function ConsultationRow({ item, onCancel, cancelling }) {
  const mode = MODE_META[item.mode] || MODE_META.telefon;
  const ModeIcon = mode.icon;
  return (
    <article className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-wide text-cyan">{formatWhen(item.starts_at)}</p>
          <h3 className="mt-1 text-base font-medium text-white">{item.jmeno}{item.firma ? ` · ${item.firma}` : ''}</h3>
          <p className="mt-1 text-sm text-white/50">{item.produkt || 'Obecná konzultace'} · {item.duration_min || 30} min</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/40">
            <span className="inline-flex items-center gap-1"><ModeIcon size={12} /> {mode.label}</span>
            {item.email && <span>{item.email}</span>}
            {item.telefon && <span>{item.telefon}</span>}
          </p>
          {item.note && <p className="mt-2 line-clamp-2 text-xs text-white/40">{item.note}</p>}
        </div>
        <div className="flex items-center gap-2">
          {item.google_event_link && (
            <a
              href={item.google_event_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-cyan/30 px-3 py-2 text-xs text-cyan hover:bg-cyan/10"
            >
              <ExternalLink size={13} /> Kalendář
            </a>
          )}
          {item.status === 'planned' && (
            <button
              type="button"
              onClick={() => onCancel(item)}
              disabled={cancelling === item.id}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/50 hover:border-red-400/40 hover:text-red-300"
            >
              <X size={13} /> {cancelling === item.id ? 'Ruším…' : 'Zrušit'}
            </button>
          )}
          {item.status === 'cancelled' && <span className="text-xs text-red-300/70">Zrušeno</span>}
        </div>
      </div>
    </article>
  );
}

export default function AdminConsultations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [cancelling, setCancelling] = useState('');

  const load = async () => {
    try {
      const page = await base44.entities.Consultation.filter({}, { sort: 'starts_at', limit: 200 });
      setItems(page.items || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Přehled konzultací se nepodařilo načíst.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setSEO({ title: 'Konzultace · Administrace MLŽIDLA®', robots: 'noindex, nofollow, noarchive, nosnippet' });
    load();
  }, []);

  const { upcoming, past } = useMemo(() => {
    const now = Date.now();
    return {
      upcoming: items.filter((item) => item.status === 'planned' && new Date(item.starts_at).getTime() >= now),
      past: items
        .filter((item) => item.status !== 'planned' || new Date(item.starts_at).getTime() < now)
        .sort((a, b) => new Date(b.starts_at) - new Date(a.starts_at)),
    };
  }, [items]);

  const cancel = async (item) => {
    if (!window.confirm(`Zrušit konzultaci s ${item.jmeno} (${formatWhen(item.starts_at)})? Událost zmizí i z Google Kalendáře.`)) return;
    setCancelling(item.id);
    try {
      const response = await base44.functions.invoke('scheduleConsultation', { action: 'cancel', id: item.id });
      if (response.data?.error) throw new Error(response.data.error);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Konzultaci se nepodařilo zrušit.');
    } finally {
      setCancelling('');
    }
  };

  return (
    <section className="space-y-6 p-4 text-white md:p-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-medium">
            <CalendarDays size={22} className="text-cyan" /> Konzultace
          </h1>
          <p className="mt-1 text-sm text-white/50">
            Naplánovaná jednání k poptávkám. Termíny se ukládají do Google Kalendáře (NEWpoptavky) a do CRM aktivit.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-ink hover:bg-cyan/90"
        >
          <CalendarPlus size={16} /> Naplánovat konzultaci
        </button>
      </header>

      {error && <p className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}

      {loading ? (
        <div className="flex items-center gap-3 text-sm text-white/40">
          <span className="h-4 w-4 animate-spin rounded-full border border-white/20 border-t-cyan" /> Načítám konzultace…
        </div>
      ) : (
        <>
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/40">
              Naplánováno ({upcoming.length})
            </h2>
            {upcoming.length === 0 ? (
              <p className="rounded-xl border border-dashed border-white/10 p-6 text-sm text-white/40">
                Zatím není naplánovaná žádná konzultace. Vytvořte ji tlačítkem výše — vyberete poptávku, termín a forma jednání.
              </p>
            ) : (
              <div className="space-y-3">
                {upcoming.map((item) => (
                  <ConsultationRow key={item.id} item={item} onCancel={cancel} cancelling={cancelling} />
                ))}
              </div>
            )}
          </div>

          {past.length > 0 && (
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/40">Historie ({past.length})</h2>
              <div className="space-y-3 opacity-70">
                {past.slice(0, 25).map((item) => (
                  <ConsultationRow key={item.id} item={item} onCancel={cancel} cancelling={cancelling} />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <ConsultationForm open={formOpen} onOpenChange={setFormOpen} onSaved={load} />
    </section>
  );
}