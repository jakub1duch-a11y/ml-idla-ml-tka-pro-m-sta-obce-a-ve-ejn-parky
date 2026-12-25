import ReviewForm from '@/components/forms/ReviewForm';
import {intake} from '@/components/forms/webIntake';
import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import React, { useEffect, useState } from 'react';
import { ArrowRight, Loader, Mail, MapPin, Phone } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { trackInquirySubmitted } from '@/lib/ga4';
import { setSEO } from '@/lib/seo';
import { REQUEST_TYPES, quickMetadata, requestType, operatingDescription } from '@/lib/lowPressureInquiry.mjs';

const input = 'mt-2 w-full border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none';

export default function Poptavka() {
  const navigate = useNavigate();
  const attachments = useInquiryAttachments();
  const [searchParams] = useSearchParams();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [useGoogleContact, setUseGoogleContact] = useState(false);
  const [googleContact, setGoogleContact] = useState({ email: '', name: '', imageUrl: '' });
  const [contactConfirmed, setContactConfirmed] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const arSession = searchParams.get('ar_session') || '';
  const initialProduct = (searchParams.get('produkt') || '').slice(0, 200);
  const [quickType, setQuickType] = useState(() => initialProduct || searchParams.get('sestava') === '1' ? 'general' : requestType(searchParams.get('typ')));
  const [quantity, setQuantity] = useState(() => searchParams.get('pocet') || (searchParams.get('sestava') === '1' ? '' : '1'));
  const [location, setLocation] = useState(() => (searchParams.get('lokalita') || '').slice(0,200));
  const mrakVariantId = ['mlzitko-mrak','mlzny-mrak-1414','mlzny-mrak-2424','mrak'].includes(initialProduct) ? searchParams.get('varianta') : null;
  const mrakVariantName = mrakVariantId === 'velky'
    ? 'MLŽNÝ MRAK — Velký, h 2 400 mm (MRAK 13R 2424)'
    : mrakVariantId === 'maly'
      ? 'MLŽNÝ MRAK — Malý, h 1 600 mm (návrhové provedení)'
      : (searchParams.get('varianta') || '');
  const assembly = searchParams.get('sestava') === '1' ? {
    pocet: quantity,
    roztec: searchParams.get('roztec') || '',
    rozmisteni: searchParams.get('rozmisteni') || '',
    prostor: searchParams.get('prostor') || '',
    delka: searchParams.get('delka') || '',
    sirka: searchParams.get('sirka') || '',
    lokalita: location,
    supla: searchParams.get('supla') || '',
    voda: searchParams.get('voda') || '',
    kotveni: searchParams.get('kotveni') || '',
    trysky: searchParams.get('trysky_na_kus') || '',
    tryskyCelkem: searchParams.get('trysky_celkem') || '',
    prutok: searchParams.get('prutok_l_h_tryska') || '',
    cenaVody: searchParams.get('cena_vody_m3') || '',
  } : null;
  const assemblyDescription = assembly ? [
    'Konfigurace sestavy (orientační návrh):',
    `Požadovaný počet mlžítek: ${assembly.pocet}`,
    assembly.roztec ? `Rozteč: ${assembly.roztec} m` : '',
    assembly.rozmisteni ? `Rozmístění: ${assembly.rozmisteni}` : '',
    assembly.prostor ? `Typ prostoru: ${assembly.prostor}` : '',
    assembly.delka ? `Délka prostoru: ${assembly.delka} m` : '',
    assembly.sirka ? `Šířka prostoru: ${assembly.sirka} m` : '',
    assembly.lokalita ? `Lokalita: ${assembly.lokalita}` : '',
    assembly.supla ? `Požadavek na řízení SUPLA: ${assembly.supla}` : '',
    assembly.voda ? `Přívod vody: ${assembly.voda}` : '',
    assembly.kotveni ? `Kotvení: ${assembly.kotveni}` : '',
    assembly.tryskyCelkem ? `Požadovaný počet trysek celkem: ${assembly.tryskyCelkem}` : '',
    assembly.trysky ? `Požadované trysky na prvek: ${assembly.trysky}` : '',
    assembly.prutok ? `Průtok trysky: ${assembly.prutok} l/h (zadaný zákazníkem)` : '',
    assembly.cenaVody ? `Cena vody: ${assembly.cenaVody} Kč/m³ (zadaná zákazníkem)` : '',
    'Konečné technické řešení a cenu je nutné potvrdit.',
  ].filter(Boolean).join('\n') : '';
  const [form, setForm] = useState(() => ({
    jmeno: searchParams.get('jmeno') || '',
    email: searchParams.get('email') || '',
    telefon: searchParams.get('telefon') || '',
    firma: '',
    produkt: initialProduct,
    zprava: searchParams.get('zprava') || '',
  }));

  useEffect(() => {
    setSEO({
      title: 'Poptávka nízkotlakého mlžení | MLŽIDLA®',
      description: 'Vyberte trysku, rozptylovač nebo mlžnou bránu pro parky, hřiště a městský prostor. Nízkotlaké řešení navrhneme podle místa.' ,
      canonicalPath: '/poptavka',
    });
  }, []);

  const change = (name) => (event) => setForm((values) => ({ ...values, [name]: event.target.value }));

  const applyGoogleContact = (contact) => {
    setGoogleContact(contact);
    setForm((values) => ({
      ...values,
      jmeno: contact.name || values.jmeno,
      email: contact.email || values.email,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    let metadata;
    try {
      metadata = quickMetadata({type:quickType,count:quantity,location,product:initialProduct,assembly:assemblyDescription,variant:mrakVariantName,description:form.zprava,operating:operatingDescription(searchParams)});
    } catch (validationError) {
      setError(validationError.message === 'invalid_quantity' ? 'Zadejte celý počet od 1 do 100.' : 'Vyberte typ řešení nebo napište krátký popis.');
      return;
    }
    if (!contactConfirmed || !privacyConsent) { setError('Potvrďte kontaktní údaje a souhlas.'); return; }
    setSending(true);
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await intake('project', {
        ...uploaded,
        ...form,
        ...metadata,
        use_google_contact: useGoogleContact,
        google_contact_email: googleContact.email,
        google_contact_name: googleContact.name,
        google_profile_image_url: googleContact.imageUrl,
        contact_confirmed_by_user: contactConfirmed,
        privacy_contact_consent: privacyConsent,
        zprava: [metadata.zprava, arSession ? `AR session: ${arSession}` : ''].filter(Boolean).join('\n\n'),
      });

      if (arSession) {
        try {
          const matches = await base44.entities.ARSession.filter({ session_key: arSession });
          const session = matches?.[0];
          if (session?.id) await base44.entities.ARSession.update(session.id, { status: 'inquiry_sent' });
        } catch (sessionError) {
          console.warn('AR session status update skipped', sessionError);
        }
      }
      try { trackInquirySubmitted('poptavka', metadata.produkt, created?.id || ''); } catch { /* Analytics must not invalidate an accepted inquiry. */ }
      navigate('/dekujeme?zdroj=poptavka');
    } catch (submitError) {
      console.error('Inquiry submit failed', submitError);
      const code = submitError?.response?.data?.error || submitError?.data?.error || submitError?.message || '';
      const messages = {
        google_login_required: 'Přihlášení přes Google vypršelo. Přihlaste se prosím znovu, nebo pokračujte ručním vyplněním.',
        contact_confirmation_required: 'Potvrďte prosím správnost kontaktních údajů a souhlas se zpracováním.',
        invalid_quantity: 'Zadejte celý počet od 1 do 100.',
        invalid_files: 'Přílohy se nepodařilo přiložit. Odeberte je a nahrajte znovu (max. 3 soubory do 12 MB).',
        too_many_requests: 'Z tohoto e-mailu přišlo v krátké době více poptávek. Zkuste to prosím za hodinu, nebo nám zavolejte.',
      };
      setError(messages[code] || 'Poptávku se nepodařilo uložit. Zkontrolujte kontaktní údaje a zkuste to znovu.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <aside>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-700">Bezplatná konzultace · bez závazků</p>
            <h1 className="font-heading text-4xl font-bold text-foreground">Poptat nízkotlaké mlžení</h1>
            <p className="mt-5 leading-relaxed text-slate-600">Vyberte typ řešení, nebo nám napište, co chcete osvěžit. Pokud máte fotku místa, přiložte ji. Tlak, průtok, kotvení a provoz dořešíme společně.</p>
            <div className="mt-10 space-y-5 text-sm text-slate-700">
              <a href="tel:+420774700390" className="flex items-center gap-3"><Phone size={17} className="text-teal-700" />+420 774 700 390</a>
              <a href="mailto:obchod1@holmtec.cz" className="flex items-center gap-3"><Mail size={17} className="text-teal-700" />obchod1@holmtec.cz</a>
              <p className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 text-teal-700" />Trutnov, Česká republika</p>
            </div>
          </aside>

          <div>
            <ReviewForm onSubmit={submit} className="border border-border bg-card p-6 lg:p-10">


              <fieldset className="mb-7 border-b border-slate-200 pb-6">
                <legend className="mb-3 text-sm font-bold text-foreground">Co chcete poptat?</legend>
                {!initialProduct && !assembly && <div className="grid grid-cols-2 gap-2">
                  {REQUEST_TYPES.map(t => <label key={t.id} className={`min-h-12 cursor-pointer rounded-lg border p-3 text-sm font-semibold ${quickType===t.id?'border-teal-700 bg-teal-50 text-teal-900':'border-slate-200 bg-white text-slate-700'}`}>
                    <input type="radio" name="quick_type" value={t.id} aria-label="Typ poptávky" checked={quickType===t.id} onChange={()=>setQuickType(t.id)} className="mr-2 accent-teal-700" />{t.label}
                  </label>)}
                </div>}
                {initialProduct && <p className="mt-2 text-sm text-slate-700" data-review-summary="Produkt">{initialProduct}</p>}
                {(quickType!=='general'||assembly) && <label className="mt-4 block text-sm font-semibold">Požadovaný počet (ks)
                  <input aria-label="Požadovaný počet (ks)" type="number" min="1" max="100" step="1" required value={quantity} onChange={e=>setQuantity(e.target.value)} className={input}/>
                </label>}
                <label className="mt-4 block text-sm font-semibold">Lokalita (nepovinná)
                  <input value={location} onChange={e=>setLocation(e.target.value)} maxLength={200} placeholder="Např. městský park" className={input}/>
                </label>
                {assembly && <div className="mt-4 whitespace-pre-line rounded-lg bg-slate-50 p-3 text-xs" data-review-summary="Sestava (orientační)">{assemblyDescription}</div>}
                {operatingDescription(searchParams) && <p className="mt-3 whitespace-pre-line text-xs" data-review-summary="Provozní režim">{operatingDescription(searchParams)}</p>}
              </fieldset>
              <div id="contact-fields" className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">Jméno a příjmení *
                  <input required autoComplete="name" value={form.jmeno} onChange={change('jmeno')} placeholder="Jan Novák" className={input} />
                </label>
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">E-mail *
                  <input required autoComplete="email" type="email" value={form.email} onChange={change('email')} placeholder="jan@firma.cz" className={input} />
                </label>
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">Telefon (nepovinný)
                  <input type="tel" autoComplete="tel" value={form.telefon} onChange={change('telefon')} placeholder="+420 000 000 000" className={input} />
                </label>
              </div>
              {mrakVariantName && <p className="mt-4 rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-900">Vybraná varianta: <strong>{mrakVariantName}</strong></p>}
              {assembly && !mrakVariantName && <p className="mt-4 text-sm text-slate-600">Vybraná sestava je připojená k poptávce.</p>}
              <label className="mt-7 block font-mono text-xs uppercase tracking-wider text-slate-500">Popis poptávky {quickType==='general'&&!assembly ? '*' : '(nepovinný)'}
                <textarea maxLength={6000} required={quickType==='general'&&!assembly} value={form.zprava} onChange={change('zprava')} rows={4} placeholder="Například: Chceme v létě osvěžit školní zahradu." className={`${input} resize-none`} />
              </label>

              <InquiryAttachments attachments={attachments} disabled={sending}/>
              <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-slate-600">
                  <input required type="checkbox" checked={contactConfirmed} onChange={(event) => setContactConfirmed(event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300" />
                  <span>Potvrzuji, že uvedené kontaktní údaje jsou správné.</span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-slate-600">
                  <input required type="checkbox" checked={privacyConsent} onChange={(event) => setPrivacyConsent(event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300" />
                  <span>Souhlasím, aby MLŽIDLA.cz použila uvedené kontaktní údaje pro zpracování poptávky, přípravu návrhu a zaslání nabídky.</span>
                </label>
              </div>

              {error && <p className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</p>}
              <button disabled={sending} className="ds-btn-primary mt-7 inline-flex items-center gap-2 disabled:opacity-60">
                {sending ? <><Loader size={17} className="animate-spin" /> Odesílám…</> : <>Zkontrolovat poptávku <ArrowRight size={16} /></>}
              </button>
              <p className="mt-5 text-xs text-slate-400">Bezplatná konzultace. Bez závazků. Kontaktní údaje můžete před odesláním upravit.</p>
            </ReviewForm>
          </div>
        </div>
      </section>
    </div>
  );
}