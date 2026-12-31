import ReviewForm from '@/components/forms/ReviewForm';
import { INQUIRY_QUICK_OPTIONS, resolveInquiryIntent } from '@/lib/inquiryIntent';
import {intake} from '@/components/forms/webIntake';
import ProjectSpaceFields,{spaceDescription} from '@/components/forms/ProjectSpaceFields';
import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import React, { useEffect, useState } from 'react';
import { ArrowRight, Loader, Mail, MapPin, Phone } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { trackInquirySubmitted } from '@/lib/ga4';
import SpaceProposalStory from '@/components/forms/SpaceProposalStory';
import { SEO_PAGES, setSEO } from '@/lib/seo';
import { peekInquiryDraft, clearInquiryDraft, operatingInquiryDescription } from '@/lib/inquiryHandoff';

// Unsaved proposal draft stays only in this tab's JS memory, never URL, storage or backend.
let storyDraft=null;
const input = 'mt-2 w-full border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none';

export default function Poptavka({ embedded = false, story = false } = {}) {
  const navigate = useNavigate();
  const attachments = useInquiryAttachments(story?storyDraft?.files||[]:[]);
  const [routeSearchParams] = useSearchParams();
  const searchParams = embedded || story ? new URLSearchParams() : routeSearchParams;
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [useGoogleContact, setUseGoogleContact] = useState(false);
  const [googleContact, setGoogleContact] = useState({ email: '', name: '', imageUrl: '' });
  const [contactConfirmed, setContactConfirmed] = useState(()=>story?Boolean(storyDraft?.contactConfirmed):false);
  const [privacyConsent, setPrivacyConsent] = useState(()=>story?Boolean(storyDraft?.privacyConsent):false);
  const arSession = searchParams.get('ar_session') || '';
  const [intent] = useState(()=> (!embedded && !story && !searchParams.size ? peekInquiryDraft() : null) || resolveInquiryIntent(searchParams));
  useEffect(()=>{ if(!embedded && !story) clearInquiryDraft(); },[embedded,story]);
  const initialProduct = intent.product;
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
  const operatingDescription = assembly ? operatingInquiryDescription(searchParams) : '';
  const assemblyDescription = assembly ? [
    'Konfigurace sestavy (orientační návrh):',
    assembly.pocet ? `Počet mlžítek: ${assembly.pocet}` : '',
    assembly.roztec ? `Rozteč: ${assembly.roztec} m` : '',
    assembly.rozmisteni ? `Rozmístění: ${assembly.rozmisteni}` : '',
    assembly.prostor ? `Typ prostoru: ${assembly.prostor}` : '',
    assembly.delka ? `Délka prostoru: ${assembly.delka} m` : '',
    assembly.sirka ? `Šířka prostoru: ${assembly.sirka} m` : '',
    assembly.lokalita ? `Lokalita: ${assembly.lokalita}` : '',
    assembly.supla ? `Řízení SUPLA: ${assembly.supla}` : '',
    assembly.voda ? `Přívod vody: ${assembly.voda}` : '',
    assembly.kotveni ? `Kotvení: ${assembly.kotveni}` : '',
    assembly.tryskyCelkem ? `Požadovaný počet trysek celkem: ${assembly.tryskyCelkem}` : '',
    assembly.trysky ? `Trysky na prvek: ${assembly.trysky}` : '',
    assembly.prutok ? `Průtok trysky: ${assembly.prutok} l/h (zadaný zákazníkem)` : '',
    assembly.cenaVody ? `Cena vody: ${assembly.cenaVody} Kč/m³ (zadaná zákazníkem)` : '',
    operatingDescription,
    'Konečné technické řešení a cenu je nutné potvrdit.',
  ].filter(Boolean).join('\n') : '';
  const [space,setSpace]=useState(()=>story&&storyDraft?storyDraft.space:{type:'',address:assembly?.lokalita||'',point:null});
  const [projectBrief,setProjectBrief]=useState(()=>story&&storyDraft?storyDraft.projectBrief:{purpose:'',dimensions:'',constraints:'',weather:'',control:'',budget:'',timing:''});
  const briefDescription=story?[['Účel / způsob využití',projectBrief.purpose],['Rozměry prostoru',projectBrief.dimensions],['Technické podmínky',projectBrief.constraints],['Oslunění, horko a vítr',projectBrief.weather],['Představa řízení mlžení',projectBrief.control],['Představa rozpočtu',projectBrief.budget],['Představa termínu',projectBrief.timing]].filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n'):'';
  const [form, setForm] = useState(() => story&&storyDraft?storyDraft.form:({
    jmeno: searchParams.get('jmeno') || '',
    email: searchParams.get('email') || '',
    telefon: searchParams.get('telefon') || '',
    firma: '',
    produkt: initialProduct,
    zprava: intent.message,
  }));

  const [storyStep,setStoryStep]=useState(()=>story&&storyDraft?storyDraft.step||0:0);
  useEffect(()=>{if(story)storyDraft={form,space,projectBrief,files:attachments.files,contactConfirmed,privacyConsent,step:storyStep};},[story,form,space,projectBrief,attachments.files,contactConfirmed,privacyConsent,storyStep]);
  useEffect(() => {
    if (embedded) return;
    setSEO(story ? SEO_PAGES.navrhDoProstoru : SEO_PAGES.poptavka);
  }, [embedded,story]);

  useEffect(() => {
    if (!embedded && window.location.hash === '#prilohy') {
      const id = requestAnimationFrame(() => document.getElementById('prilohy')?.scrollIntoView({block:'start',behavior:'instant'}));
      return () => cancelAnimationFrame(id);
    }
  }, [embedded]);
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
    if (!form.jmeno.trim() || !form.email.trim() || !contactConfirmed || !privacyConsent) {
      setError('Zkontrolujte kontaktní údaje a potvrďte obě zaškrtávací pole.');
      return;
    }
    if (!form.zprava.trim() && !space.type && !space.address.trim() && !space.point && !briefDescription && !assemblyDescription && !mrakVariantName && !attachments.files.length) {
      setError('Popište svůj projekt nebo přidejte místo či podklady.');
      return;
    }
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const created = await intake('project', {
        ...uploaded,
        ...form,
        ...(assembly ? { quantity: Math.min(100, Math.max(1, Number(assembly.pocet) || 1)), installation_location: assembly.lokalita.slice(0, 200), request_type: 'standard' } : {}),
        installation_location:space.address.trim().slice(0,200)||assembly?.lokalita?.slice(0,200)||'',
        space_type:space.type,
        selected_variant:mrakVariantName,
        use_google_contact: useGoogleContact,
        google_contact_email: googleContact.email,
        google_contact_name: googleContact.name,
        google_profile_image_url: googleContact.imageUrl,
        contact_confirmed_by_user: contactConfirmed,
        privacy_contact_consent: privacyConsent,
        service_type: form.produkt || 'general_inquiry',
        zprava: [
          form.zprava,
          spaceDescription(space),
          briefDescription,
          attachments.files.length?'Přiložené projektové podklady: '+attachments.files.length:'',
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
      if(story) storyDraft=null;
      navigate('/dekujeme?zdroj=poptavka');
    } catch (submitError) {
      console.error('Inquiry submit failed', submitError);
      const code = submitError?.response?.data?.error || submitError?.data?.error || submitError?.message || '';
      const messages = {
        google_login_required: 'Přihlášení přes Google vypršelo. Přihlaste se prosím znovu, nebo pokračujte ručním vyplněním.',
        contact_confirmation_required: 'Potvrďte prosím správnost kontaktních údajů a souhlas se zpracováním.',
        invalid_files: 'Přílohy se nepodařilo přiložit. Odeberte je a nahrajte znovu (max. 3 soubory do 12 MB).',
        too_many_requests: 'Z tohoto e-mailu přišlo v krátké době více poptávek. Zkuste to prosím za hodinu, nebo nám zavolejte.',
      };
      setError(messages[code] || 'Poptávku se nepodařilo uložit. Zkontrolujte kontaktní údaje a zkuste to znovu.');
    } finally {
      setSending(false);
    }
  };

  if (story) return <SpaceProposalStory form={form} change={change} step={storyStep} setStep={setStoryStep} projectBrief={projectBrief} setProjectBrief={setProjectBrief} space={space} setSpace={setSpace} attachments={attachments} sending={sending} error={error} contactConfirmed={contactConfirmed} setContactConfirmed={setContactConfirmed} privacyConsent={privacyConsent} setPrivacyConsent={setPrivacyConsent} onSubmit={submit} initialProduct={initialProduct} lockedProduct={Boolean(assembly||mrakVariantName)}/>;
  return (
    <div className="bg-background">
      <section className={embedded ? "mx-auto max-w-xl px-1 pb-8 pt-2" : "mx-auto max-w-7xl px-6 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-36"}>
        <div className={embedded ? "grid gap-4" : "grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"}>
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-700">Bezplatná konzultace · bez závazků</p>
            {embedded ? <h2 className="font-heading text-2xl font-bold text-foreground">Poptat mlžítko</h2> : <h1 className="font-heading text-4xl font-bold text-foreground">Poptat mlžítko</h1>}
            <p className="mt-5 leading-relaxed text-slate-600">Napište, co chcete osvěžit. Pokud máte fotku místa, přiložte ji. Technické detaily s vámi dořešíme.</p>
            <div className={embedded ? "hidden" : "mt-10 space-y-5 text-sm text-slate-700"}>
              <a href="tel:+420774700390" className="flex items-center gap-3"><Phone size={17} className="text-teal-700" />+420 774 700 390</a>
              <a href="mailto:obchod1@holmtec.cz" className="flex items-center gap-3"><Mail size={17} className="text-teal-700" />obchod1@holmtec.cz</a>
              <p className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 text-teal-700" />Trutnov, Česká republika</p>
            </div>
          </div>

          <div>
            <ReviewForm onSubmit={submit} className={embedded ? "border border-border bg-card p-4" : "border border-border bg-card p-6 lg:p-10"}>


              <div id="contact-fields" className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">Jméno a příjmení *
                  <input required autoComplete="name" value={form.jmeno} onChange={change('jmeno')} placeholder="Jan Novák" className={input} />
                </label>
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">E-mail *
                  <input required autoComplete="email" type="email" value={form.email} onChange={change('email')} placeholder="jan@firma.cz" className={input} />
                </label>
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">Firma / organizace (nepovinná)
                  <input autoComplete="organization" value={form.firma} onChange={change('firma')} className={input}/>
                </label>
                <label className="font-mono text-xs uppercase tracking-wider text-slate-500">Telefon (nepovinný)
                  <input type="tel" autoComplete="tel" value={form.telefon} onChange={change('telefon')} placeholder="+420 000 000 000" className={input} />
                </label>
              </div>
              <label className="mt-7 block font-mono text-xs uppercase tracking-wider text-slate-500">Zvolené řešení (nepovinné)
                <select value={form.produkt} onChange={change('produkt')} className={input} disabled={Boolean(assembly || mrakVariantName)}>
                  <option value="">Nechat si poradit / jiný projekt</option>
                  {INQUIRY_QUICK_OPTIONS.map(([value,label])=><option key={value} value={value}>{label}</option>)}
                  {initialProduct && !INQUIRY_QUICK_OPTIONS.some(([v])=>v===initialProduct) && <option value={initialProduct}>{initialProduct}</option>}
                </select>
              </label>
              {mrakVariantName && <p className="mt-4 rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-900">Vybraná varianta: <strong>{mrakVariantName}</strong></p>}
              {assembly && <label className="mt-4 block font-mono text-xs uppercase tracking-wider text-slate-500">Orientační konfigurace sestavy
                <textarea readOnly value={assemblyDescription} rows={Math.min(16,assemblyDescription.split('\n').length)} className={`${input} resize-y`} />
              </label>}
              <label className="mt-7 block font-mono text-xs uppercase tracking-wider text-slate-500">Popis poptávky
                <textarea required={!space.type&&!space.address.trim()&&!space.point&&!attachments.files.length&&!assemblyDescription&&!mrakVariantName} value={form.zprava} onChange={change('zprava')} rows={4} placeholder="Například: Chceme v létě osvěžit školní zahradu." className={`${input} resize-none`} />
              </label>

              <ProjectSpaceFields value={space} onChange={setSpace} attachments={attachments} disabled={sending}/>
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

              {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</p>}
              <button disabled={sending} className="ds-btn-primary mt-7 inline-flex items-center gap-2 disabled:opacity-60">
                {sending ? <><Loader size={17} className="animate-spin" /> Odesílám…</> : <>Získat návrh a cenu <ArrowRight size={16} /></>}
              </button>
              <p className="mt-5 text-xs text-slate-400">Bezplatná konzultace. Bez závazků. Kontaktní údaje můžete před odesláním upravit.</p>
            </ReviewForm>
          </div>
        </div>
      </section>
    </div>
  );
}