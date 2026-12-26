import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const MODES = [
  { value: 'telefon', label: 'Telefon' },
  { value: 'online', label: 'Online' },
  { value: 'osobne', label: 'Osobně' },
];

const fieldClass = 'border-white/10 bg-white/5 text-white placeholder:text-white/30';

function defaultSlot() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return { date, time: '10:00' };
}

export default function ConsultationForm({ open, onOpenChange, onSaved }) {
  const slot = defaultSlot();
  const [inquiries, setInquiries] = useState([]);
  const [form, setForm] = useState({
    poptavka_id: '', jmeno: '', email: '', telefon: '', firma: '', produkt: '',
    date: slot.date, time: slot.time, duration_min: '30', mode: 'telefon', location: '', note: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    base44.entities.Poptavka.filter({}, { sort: '-created_date', limit: 30 })
      .then((page) => setInquiries(page.items || []))
      .catch(() => setInquiries([]));
  }, [open]);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const pickInquiry = (id) => {
    const inquiry = inquiries.find((item) => item.id === id);
    setForm((prev) => ({
      ...prev,
      poptavka_id: id,
      jmeno: inquiry?.jmeno || prev.jmeno,
      email: inquiry?.email || prev.email,
      telefon: inquiry?.telefon || prev.telefon,
      firma: inquiry?.firma || prev.firma,
      produkt: inquiry?.produkt || prev.produkt,
      note: inquiry?.zprava ? inquiry.zprava.slice(0, 400) : prev.note,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    const startsAt = new Date(`${form.date}T${form.time}:00`);
    if (Number.isNaN(startsAt.getTime())) { setError('Zadejte platné datum a čas.'); return; }
    setSaving(true);
    try {
      const response = await base44.functions.invoke('scheduleConsultation', {
        action: 'create',
        poptavka_id: form.poptavka_id,
        jmeno: form.jmeno,
        email: form.email,
        telefon: form.telefon,
        firma: form.firma,
        produkt: form.produkt,
        starts_at: startsAt.toISOString(),
        duration_min: Number(form.duration_min),
        mode: form.mode,
        location: form.location,
        note: form.note,
      });
      if (response.data?.error) throw new Error(response.data.error);
      onSaved?.(response.data.consultation);
      onOpenChange(false);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Konzultaci se nepodařilo uložit.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-white/10 bg-[#0A1628] text-white">
        <DialogHeader>
          <DialogTitle className="text-white">Naplánovat konzultaci</DialogTitle>
          <DialogDescription className="text-white/50">
            Termín se zapíše do Google Kalendáře (NEWpoptavky) a do CRM aktivit. Pokud vyplníte e-mail, přijde účastníkovi pozvánka.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/70">Navázat na poptávku</Label>
            <select
              value={form.poptavka_id}
              onChange={(event) => pickInquiry(event.target.value)}
              className="h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white"
            >
              <option value="">Bez poptávky</option>
              {inquiries.map((inquiry) => (
                <option key={inquiry.id} value={inquiry.id}>
                  {inquiry.jmeno} — {inquiry.produkt || 'obecná poptávka'} ({inquiry.email})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-white/70">Jméno a příjmení *</Label>
              <Input required value={form.jmeno} onChange={(e) => set('jmeno', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">E-mail</Label>
              <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Telefon</Label>
              <Input value={form.telefon} onChange={(e) => set('telefon', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Obec / firma</Label>
              <Input value={form.firma} onChange={(e) => set('firma', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Produkt / téma</Label>
              <Input value={form.produkt} onChange={(e) => set('produkt', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Forma jednání</Label>
              <select
                value={form.mode}
                onChange={(e) => set('mode', e.target.value)}
                className="h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white"
              >
                {MODES.map((mode) => <option key={mode.value} value={mode.value}>{mode.label}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Datum *</Label>
              <Input required type="date" value={form.date} onChange={(e) => set('date', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Čas *</Label>
              <Input required type="time" value={form.time} onChange={(e) => set('time', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Délka (min)</Label>
              <Input type="number" min="15" step="15" value={form.duration_min} onChange={(e) => set('duration_min', e.target.value)} className={fieldClass} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">Místo / odkaz</Label>
              <Input value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="Např. náměstí, Jičín" className={fieldClass} />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Poznámka</Label>
            <Textarea rows={3} value={form.note} onChange={(e) => set('note', e.target.value)} className={fieldClass} />
          </div>

          {error && <p className="text-sm text-red-300">{error}</p>}

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="text-white/60 hover:text-white">
              Zrušit
            </Button>
            <Button type="submit" disabled={saving} className="bg-cyan text-ink hover:bg-cyan/90">
              {saving ? 'Ukládám…' : 'Uložit do kalendáře'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}