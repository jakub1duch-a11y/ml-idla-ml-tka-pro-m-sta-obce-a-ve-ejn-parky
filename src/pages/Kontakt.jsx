import ReviewForm from '@/components/forms/ReviewForm';
import {intake} from '@/components/forms/webIntake';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
<<<<<<< HEAD
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle, Instagram } from 'lucide-react';
=======
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
import InquiryAttachments, { uploadInquiryAttachments, useInquiryAttachments } from '@/components/forms/InquiryAttachments';

import { trackInquirySubmitted } from '@/lib/ga4';
import { GOOGLE_MAPS_URL, SEO_PAGES, setSEO } from '@/lib/seo';
import '@/components/kontaktR01/kontakt.css';

const REQUEST_TYPES = [
  { value: 'product_price', label: 'Cena produktu' },
  { value: 'volume_price', label: 'Nabídka více kusů' },
  { value: 'cooperation', label: 'Projektová spolupráce' },
  { value: 'documentation', label: 'Technické podklady' },
  { value: '3d_model', label: '3D model nebo vizualizace' },
];
const PRODUCTS = [
  'Mlžítko na míru', 'Mlžiště – chladicí zóna', 'Mlžítko OSTREV', 'Mlžítko MRAK',
  'Mlžítko AURA', 'Mlžítko SPIRÁLA', 'Mlžná brána GATE70', 'Mlžítko BENDY',
  'Mlžná brána LINEA EL70', 'Mlžítko Y-ARMIST TR60', 'Mlžítko Y-ARMIST J70', 'Mlžítko LINEA',
];
const CONTACT = {
  phone: '+420 774 700 390', phoneLink: 'tel:+420774700390',
  email: 'obchod1@holmtec.cz', emailLink: 'mailto:obchod1@holmtec.cz',
};

export default function Kontakt() {
  const attachments = useInquiryAttachments();
  const [form,setForm] = useState({
    name:'',email:'',phone:'',company:'',request_type:'',product_interest:'',qty:'',message:'',
  });
  const [sending,setSending] = useState(false);
  const [sendError,setSendError] = useState('');
  const pending = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    setSEO(SEO_PAGES.kontakt);
    const produkt = new URLSearchParams(window.location.search).get('produkt');
    if (produkt) setForm(f=>({...f,product_interest:produkt,request_type:'product_price'}));
  }, []);

  const set = key => event => setForm(values=>({...values,[key]:event.target.value}));
  const handleSubmit = async event => {
    event.preventDefault();
    if (pending.current) return;
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setSendError('Doplňte prosím jméno, telefon a krátký popis toho, co řešíte.');
      return;
    }
    pending.current = true;
    setSending(true);
    setSendError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const reqLabel = REQUEST_TYPES.find(r=>r.value===form.request_type)?.label || '';
      const msg = [
        form.request_type ? `[Typ poptávky: ${reqLabel}]` : '',
        form.product_interest ? `[Produkt: ${form.product_interest}]` : '',
        form.qty ? `[Počet/kombinace: ${form.qty}]` : '',
        form.company ? `[Firma: ${form.company}]` : '',
        form.phone ? `[Tel: ${form.phone}]` : '',
        form.message,
      ].filter(Boolean).join(' ');
      const created = await intake('contact', { ...uploaded,
        name:form.name, email:form.email, phone:form.phone.trim(),
        firma:form.company, produkt:form.product_interest, message:msg,
        service_type:form.request_type || 'contact',status:'new',
      });
      // Tracking must never turn an already-created inquiry into a form error.
      try { trackInquirySubmitted(form.request_type || 'kontakt',form.product_interest,created?.id || ''); } catch {}
      navigate('/dekujeme?zdroj=kontakt');
    } catch {
      setSendError('Poptávku se nepodařilo odeslat. Zadané údaje zůstaly ve formuláři. Můžete to zkusit znovu nebo nám napsat e-mailem.');
    } finally { pending.current=false;setSending(false); }
  };

  return <div className="mlz-contact-r01">
    <div className="mlz-contact-frame">
      <header className="mlz-contact-lead">
        <p className="mlz-contact-kicker"><span aria-hidden="true"/> Kontakt · MLŽIDLA.cz</p>
        <h1>Máte místo, které chcete <em>osvěžit?</em></h1>
        <p>Pošlete nám krátký popis, fotku nebo situační výkres. Probereme vhodné mlžítko, způsob ovládání i to, co bude potřeba připravit před instalací.</p>
      </header>

      <address className="mlz-contact-channels" aria-label="Přímé firemní kontakty">
        <a href={CONTACT.phoneLink}><Phone size={20} aria-hidden="true"/><span><small>Zavolejte nám</small><strong>{CONTACT.phone}</strong></span></a>
<<<<<<< HEAD
        <a href={CONTACT.emailLink}><Mail size={20} aria-hidden="true"/><span><small>Obchodní oddělení · HolmTec</small><strong>{CONTACT.email}</strong></span></a>
        <a href="https://wa.me/420774700390" target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true"/><span><small>WhatsApp · obchodní konzultace</small><strong>+420 774 700 390</strong></span></a>
        <a href="mailto:uctarna@holmtec.cz"><Mail size={20} aria-hidden="true"/><span><small>Účtárna HolmTec · fakturace</small><strong>uctarna@holmtec.cz</strong></span></a>
        <a href="https://www.instagram.com/mlzidla/" target="_blank" rel="noopener noreferrer"><Instagram size={20} aria-hidden="true"/><span><small>Instagram · MLŽIDLA</small><strong>@mlzidla</strong></span></a>
=======
        <a href={CONTACT.emailLink}><Mail size={20} aria-hidden="true"/><span><small>Obchodní oddělení · Obchod 1</small><strong>{CONTACT.email}</strong></span></a>
        <a href="https://wa.me/420774700390" target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true"/><span><small>WhatsApp</small><strong>Napsat zprávu</strong></span></a>
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
      </address>

      <div className="mlz-contact-grid">
        <section className="mlz-contact-panel" aria-labelledby="mlz-contact-form-title">
          <h2 id="mlz-contact-form-title">Popište svůj projekt</h2>
          <p>Stačí kde, pro koho a co chcete osvěžit. Pokud už máte vybraný produkt, připište ho.</p>
          <ReviewForm onSubmit={handleSubmit} aria-labelledby="mlz-contact-form-title" aria-busy={sending}>
            <div className="mlz-contact-fields">
              <label>Jméno a příjmení <span aria-hidden="true">*</span><input name="name" autoComplete="name" value={form.name} onChange={set('name')} required disabled={sending}/></label>
              <label>E-mail <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} required disabled={sending}/></label>
              <label>Telefon <span aria-hidden="true">*</span><input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} required disabled={sending}/></label>
              <label>Firma nebo organizace<input name="company" autoComplete="organization" value={form.company} onChange={set('company')} disabled={sending}/></label>
              <label>Čeho se dotaz týká?
                <select name="request_type" value={form.request_type} onChange={set('request_type')} disabled={sending}>
                  <option value="">Obecný dotaz / ještě nevím</option>
                  {REQUEST_TYPES.map(r=><option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </label>
              <label>Produkt, pokud už ho znáte
                <input name="product_interest" list="mlz-contact-products" value={form.product_interest} onChange={set('product_interest')} disabled={sending}/>
                <datalist id="mlz-contact-products">{PRODUCTS.map(product=><option key={product} value={product}/>)}</datalist>
              </label>
            </div>
            {form.request_type === 'volume_price' && <label>Počet kusů nebo kombinace
              <input name="qty" value={form.qty} onChange={set('qty')} disabled={sending} placeholder="Např. 2 mlžítka a 1 brána"/>
            </label>}
            <label>Co chcete řešit? <span aria-hidden="true">*</span>
              <textarea name="message" rows={4} value={form.message} onChange={set('message')} required disabled={sending} placeholder="Např. osvěžení na náměstí, přibližné rozměry a kde je přívod vody."/>
            </label>
            <InquiryAttachments attachments={attachments} disabled={sending}/>
            {sendError && <p role="alert" className="mlz-contact-error">{sendError}</p>}
            <button type="submit" className="mlz-contact-submit" disabled={sending}>{sending ? 'Odesílám poptávku…' : 'Odeslat poptávku'}</button>
            <p className="mlz-contact-form-note">* Povinné údaje. <Link to="/gdpr">Jak nakládáme s osobními údaji</Link></p>
          </ReviewForm>
        </section>

        <aside className="mlz-contact-location" aria-labelledby="mlz-contact-address-title">
          <MapPin size={22} aria-hidden="true"/>
          <h2 id="mlz-contact-address-title">Kde nás najdete</h2>
          <address><strong>HolmTec s.r.o.</strong><br/>Horní Staré Město 698<br/>541 02 Trutnov</address>
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">Otevřít v Mapách Google <ArrowUpRight size={16} aria-hidden="true"/></a>
          <p>IČO 27486893 · DIČ CZ27486893</p>
        </aside>
      </div>
    </div>
  </div>;
}
