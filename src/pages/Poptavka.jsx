import ReviewForm from '@/components/forms/ReviewForm';
import {intake} from '@/components/forms/webIntake';
import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import React, { useEffect, useState } from 'react';
import { ArrowRight, Loader, Mail, Phone } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { trackInquirySubmitted } from '@/lib/ga4';
import { setSEO } from '@/lib/seo';
import GoogleContactBox from '@/components/forms/GoogleContactBox';

const baseProducts = ['Návrh projektu', 'Městská mlžítka', 'Zahradní mlžítka', 'Zakázkové řešení', 'Chytré řízení', 'Ještě nevím'];
const input = 'mt-2 min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-[#056667] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056667]';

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
  const initialProduct = searchParams.get('produkt') || '';
  const mrakVariantId = initialProduct === 'mlzitko-mrak' ? searchParams.get('varianta') : null;
  const mrakVariantName = mrakVariantId === 'velky'
    ? 'MLŽNÝ MRAK — Velký, h 2 400 mm (MRAK 13R 2424)'
    : mrakVariantId === 'maly'
      ? 'MLŽNÝ MRAK — Malý, h 1 600 mm (návrhové provedení)'
      : (searchParams.get('varianta') || '');
  const assembly = searchParams.get('sestava') === '1' ? {
    pocet: searchParams.get('pocet') || '',
    roztec: searchParams.get('roztec') || '',
    rozmisteni: searchParams.get('rozmisteni') || '',
    prostor: searchParams.get('prostor') || '',
    delka: searchParams.get('delka') || '',
    sirka: searchParams.get('sirka') || '',
    lokalita: searchParams.get('lokalita') || '',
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
    `Počet mlžítek: ${assembly.pocet}`,
    assembly.roztec ? `Rozteč: ${assembly.roztec} m` : '',
    `Rozmístění: ${assembly.rozmisteni}`,
    `Typ prostoru: ${assembly.prostor}`,
    assembly.delka ? `Délka prostoru: ${assembly.delka} m` : '',
    assembly.sirka ? `Šířka prostoru: ${assembly.sirka} m` : '',
    assembly.lokalita ? `Lokalita: ${assembly.lokalita}` : '',
    `Řízení SUPLA: ${assembly.supla}`,
    assembly.voda ? `Přívod vody: ${assembly.voda}` : '',
    assembly.kotveni ? `Kotvení: ${assembly.kotveni}` : '',
    assembly.tryskyCelkem ? `Požadovaný počet trysek celkem: ${assembly.tryskyCelkem}` : '',
    assembly.trysky ? `Trysky na prvek: ${assembly.trysky}` : '',
    assembly.prutok ? `Průtok trysky: ${assembly.prutok} l/h (zadaný zákazníkem)` : '',
    assembly.cenaVody ? `Cena vody: ${assembly.cenaVody} Kč/m³ (zadaná zákazníkem)` : '',
    'Konečné technické řešení a cenu je nutné potvrdit.',
  ].filter(Boolean).join('\n') : '';
  const products = initialProduct && !baseProducts.includes(initialProduct) ? [initialProduct, ...baseProducts] : baseProducts;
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
      title: 'Nezávazná poptávka | MLŽIDLA®',
      description: 'Pošlete nám fotku nebo krátký popis. Navrhneme vhodné mlžítko a jeho umístění pro váš prostor. Nezávazně a bez registrace.',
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
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await intake('project', {
        ...uploaded,
        ...form,
        ...(assembly ? { quantity: Math.min(100, Math.max(1, Number(assembly.pocet) || 1)), installation_location: assembly.lokalita.slice(0, 200), request_type: 'standard' } : {}),
        use_google_contact: useGoogleContact,
        google_contact_email: googleContact.email,
        google_contact_name: googleContact.name,
        google_profile_image_url: googleContact.imageUrl,
        contact_confirmed_by_user: contactConfirmed,
        privacy_contact_consent: privacyConsent,
        service_type: initialProduct || 'general_inquiry',
        zprava: [
          form.zprava,
          mrakVariantName ? `Vybraná varianta: ${mrakVariantName}` : '',
          assemblyDescription,
          arSession ? `AR session: ${arSession}` : '',
        ].filter(Boolean).join('\n\n'),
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
      try { trackInquirySubmitted('poptavka', form.produkt, created?.id || ''); } catch { /* Analytics must not invalidate an accepted inquiry. */ }
      navigate('/dekujeme?zdroj=poptavka');
    } catch (submitError) {
      console.error('Inquiry submit failed', submitError);
      const code = submitError?.response?.data?.error || submitError?.data?.error || submitError?.message || '';
      const messages = {
        google_login_required: 'Přihlášení přes Google vypršelo. Přihlaste se prosím znovu, nebo pokračujte ručním vyplněním.',
        contact_confirmation_required: 'Potvrďte prosím správnost kontaktních údajů a souhlas se zpracováním.',
        invalid_files: 'Přílohy se nepodařilo přiložit. Zkontrolujte formát a velikost. Poptávku můžete poslat i bez fotky.',
        'Přílohu se nepodařilo uložit. Zkuste to znovu.': 'Fotku se nepodařilo nahrát. Údaje zůstaly ve formuláři. Zkuste to znovu nebo pošlete poptávku bez fotky.',
        already_processing: 'Poptávka se ještě zpracovává. Chvíli počkejte; nemusíte ji vyplňovat znovu.',
        too_many_requests: 'Z tohoto e-mailu přišlo v krátké době více poptávek. Zkuste to prosím za hodinu, nebo nám zavolejte.',
      };
      setError(messages[code] || 'Odeslání zatím nemáme potvrzené. Údaje zůstaly ve formuláři. Zkuste to znovu nebo nám napište e-mailem.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
          <aside>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#056667]">Nezávazný návrh · bez registrace</p>
            <h1 className="max-w-lg font-heading text-3xl font-bold leading-tight text-foreground sm:text-4xl">Jaké mlžítko se hodí k vám?</h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-slate-700">Napište jednou větou, kde chcete osvěžení. Jestli máte fotku, přiložte ji. Doporučíme vhodné mlžítko nebo sestavu a jejich umístění.</p>
            <div className="mt-6 hidden max-w-md rounded-2xl bg-[#eaf7fa] px-5 py-4 text-sm leading-6 text-[#17303a] lg:block">
              <strong>Nemusíte znát typ mlžítka ani přesné rozměry.</strong>
              <p>Začneme tím, co o místě víte. Technické detaily probereme potom.</p>
            </div>
          </aside>

          <div className="min-w-0">
            <ReviewForm onSubmit={submit} className="rounded-2xl border border-[#dce5e9] bg-card p-4 shadow-sm sm:p-7">
              <fieldset disabled={sending} className="mt-4 min-w-0">
                <label htmlFor="project-description" className="block text-sm font-semibold text-foreground">Kde chcete mlžení? *</label>
                <textarea id="project-description" aria-describedby="project-help" required value={form.zprava} onChange={change('zprava')} rows={3} placeholder="Např. školní zahrada v Trutnově, slunné místo u laviček." className={input} />
                <p id="project-help" className="mt-1 text-sm text-slate-600">Stačí krátký popis. Přesné rozměry zatím nepotřebujeme.</p>

                <InquiryAttachments attachments={attachments} disabled={sending}/>

                {assembly && <div className="mb-4 rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-[#17303a]"><strong>Konfigurace sestavy převzata z produktu.</strong><pre className="mt-2 whitespace-pre-wrap font-sans text-xs">{assemblyDescription}</pre></div>}
                {mrakVariantName && <div className="mb-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-xs leading-5 text-teal-900">Vybraná varianta: <strong>{mrakVariantName}</strong>. Rozměry a výrobní parametry potvrdíme před nabídkou.</div>}

                <div id="contact-fields" className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-foreground">Jméno a příjmení *
                    <input required autoComplete="name" value={form.jmeno} onChange={change('jmeno')} placeholder="Jan Novák" className={input} />
                  </label>
                  <label className="text-sm font-semibold text-foreground">E-mail *
                    <input required autoComplete="email" type="email" value={form.email} onChange={change('email')} placeholder="jan@firma.cz" className={input} />
                  </label>
                </div>
                <p className="mt-2 text-sm text-slate-600">Na tento e-mail se ozveme k Vaší poptávce.</p>
                <details className="mt-4 rounded-xl border border-[#dce5e9] px-4 py-3">
                  <summary className="cursor-pointer text-sm font-semibold text-[#056667]">Doplnit telefon, organizaci nebo typ projektu <span className="font-normal text-slate-600">(nepovinné)</span></summary>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-foreground">Telefon
                      <input type="tel" autoComplete="tel" value={form.telefon} onChange={change('telefon')} placeholder="+420 000 000 000" className={input} />
                    </label>
                    <label className="text-sm font-semibold text-foreground">Firma / organizace
                      <input autoComplete="organization" value={form.firma} onChange={change('firma')} placeholder="Název organizace" className={input} />
                    </label>
                    <label className="text-sm font-semibold text-foreground sm:col-span-2">Typ projektu
                      <select value={form.produkt} onChange={change('produkt')} className={input}><option value="">Zatím nevybráno</option>{products.map((item) => <option key={item}>{item}</option>)}</select>
                    </label>
                  </div>
                </details>

                <div className="mt-4 space-y-1">
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-slate-700">
                    <input required type="checkbox" checked={contactConfirmed} onChange={(event) => setContactConfirmed(event.target.checked)} className="h-5 w-5 shrink-0 rounded border-slate-300 accent-[#056667]" />
                    <span>Kontaktní údaje jsou správné.</span>
                  </label>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-slate-700">
                    <input required type="checkbox" checked={privacyConsent} onChange={(event) => setPrivacyConsent(event.target.checked)} className="h-5 w-5 shrink-0 rounded border-slate-300 accent-[#056667]" />
                    <span>Souhlasím se zpracováním údajů pro vyřízení poptávky. <a href="/gdpr" className="underline" target="_blank" rel="noreferrer">Ochrana údajů</a></span>
                  </label>
                </div>
              </fieldset>

              {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
              <button type="submit" disabled={sending} className="ds-btn-primary mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 sm:w-auto disabled:opacity-60">
                {sending ? <><Loader size={17} className="animate-spin" /> Odesíláme…</> : <>Zkontrolovat a odeslat <ArrowRight size={16} aria-hidden="true" /></>}
              </button>
              <p className="mt-2 text-sm text-slate-600">Ještě uvidíte krátkou rekapitulaci. Pak poptávku potvrdíte.</p>
            </ReviewForm>
            <aside aria-label="Další možnosti kontaktu" className="mt-4 rounded-xl bg-[#eaf7fa] px-4 py-3 text-sm leading-6 text-[#17303a]">
              <p className="font-semibold">Raději přímo? Pošlete fotku e-mailem.</p>
              <div className="flex flex-wrap gap-x-6">
                <a href="mailto:obchod1@holmtec.cz?subject=Popt%C3%A1vka%20ml%C5%BE%C3%ADtka" className="inline-flex min-h-10 items-center gap-2 underline"><Mail size={16} aria-hidden="true" />obchod1@holmtec.cz</a>
                <a href="tel:+420774700390" className="inline-flex min-h-10 items-center gap-2 underline"><Phone size={16} aria-hidden="true" />+420 774 700 390</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
