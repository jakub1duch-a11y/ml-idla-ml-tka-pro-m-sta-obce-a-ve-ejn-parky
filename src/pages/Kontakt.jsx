import InquiryAttachments, { useInquiryAttachments, uploadInquiryAttachments, attachmentMessage } from '@/components/forms/InquiryAttachments';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Phone, Mail, MapPin, ArrowRight, Package, FileText, Box, Layers, Tag } from 'lucide-react';
import { trackInquirySubmitted } from '@/lib/ga4';
import { setSEO, SEO_PAGES, GOOGLE_MAPS_URL, GOOGLE_MAPS_EMBED_URL } from '@/lib/seo';

const contactInfo = [
{ icon: Phone, label: 'Telefon', value: '+420 774 700 390', href: 'tel:+420774700390' },
{ icon: Mail, label: 'Email', value: 'obchod1@holmtec.cz', href: 'mailto:obchod1@holmtec.cz' },
{ icon: MapPin, label: 'Adresa', value: "541 02 Trutnov, Horn\xED Star\xE9 M\u011Bsto 698, \u010Cesk\xE1 republika", href: null }];


const REQUEST_TYPES = [
{ value: 'product_price', label: 'Cena produktu', icon: Package, desc: 'Jednotná cena vybraného mlžítka' },
{ value: 'volume_price', label: 'Množstevní nabídka', icon: Tag, desc: 'Kombinace mlžítek, množstevní sleva' },
{ value: 'cooperation', label: 'Projektová spolupráce', icon: Layers, desc: 'Návrh, realizace, servis projektu' },
{ value: 'documentation', label: 'Projektová dokumentace', icon: FileText, desc: 'Technické výkresy, certifikáty, podklady' },
{ value: '3d_model', label: '3D vizualizace & render', icon: Box, desc: 'Modely mlžítek a mlžných produktu pro architektonické rendery' }];


const PRODUCTS = [
'Mlžítko na mířu', 'Mlžiště - chladící zóna', 'Mlžítko - OSTEV', 'Mlžítko - MRAK', 'Mlžítko - AURA', 'Mlžítko - SPIRÁLA', 'Mlžná brána GATE70', 'Mlžítko - BENDY',
'Mlžná brána - LINEA EL70', 'Mlžítko - Y-ARMIST TR60', 'Mlžítko - Y-ARMIST J70', 'Mlžítko - Linea'];


export default function Kontakt() {
  const attachments = useInquiryAttachments();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '',
    request_type: '', product_interest: '', qty: '', message: ''
  });
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setSEO(SEO_PAGES.kontakt);
    const params = new URLSearchParams(window.location.search);
    const produkt = params.get('produkt');
    if (produkt) {
      setForm((f) => ({ ...f, product_interest: produkt, request_type: 'product_price' }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true); setSendError(false);
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const reqLabel = REQUEST_TYPES.find((r) => r.value === form.request_type)?.label || '';
      const msg = [
      form.request_type ? `[Typ poptávky: ${reqLabel}]` : '',
      form.product_interest ? `[Produkt: ${form.product_interest}]` : '',
      form.qty ? `[Počet/kombinace: ${form.qty}]` : '',
      form.company ? `[Firma: ${form.company}]` : '',
      form.phone ? `[Tel: ${form.phone}]` : '',
      form.message].
      filter(Boolean).join(' ');

      const created = await base44.entities.ContactInquiry.create({
        name: form.name,
        email: form.email, phone: form.phone.trim(),
        message: msg + attachmentMessage(uploaded),
        service_type: form.request_type || 'contact',
        status: 'new'
      });
      trackInquirySubmitted(form.request_type || 'kontakt', form.product_interest, created?.id || '');
      navigate('/dekujeme?zdroj=kontakt');
    } catch { setSendError(true); } finally {
      setSending(false);
    }
  };

  const inputCls = "w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:border-slate-400 focus:outline-none transition-all";

  return (
    <div className="min-h-screen bg-white pt-28">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs font-mono tracking-widest uppercase text-slate-400 mb-4">KONTAKT</p>
          <h1 className="font-heading font-light text-4xl lg:text-6xl text-slate-900 tracking-tight mb-3">
            Popište prostor.<br /><span className="font-semibold normal-case no-underline not-italic text-secondary">Navrhneme vhodné řešení.</span>
          </h1>
          <p className="text-slate-500 max-w-lg mx-auto">Probereme místo, provozní podmínky, vhodný typ mlžítka, řízení i následný servis.
          </p>
        </motion.div>
        


        
        {form.product_interest &&
        <p className="mt-4 text-sm text-slate-500">Poptáváte: <span className="text-slate-900 font-medium">{form.product_interest}</span></p>
        }
      </div>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-10" aria-labelledby="kontakt-mlzitka">
        <h2 id="kontakt-mlzitka" className="font-heading text-2xl text-slate-900 mb-3">Kontakt na výrobce mlžítek a mlžných bran</h2>
        <p className="max-w-3xl text-slate-600 leading-relaxed">HolmTec v Trutnově připravuje nerezová městská mlžítka, mlhoviště, zahradní mlžítka a mlžné brány. Pomůžeme s výběrem výrobku pro náměstí, park, školu, terasu nebo soukromou zahradu. Při konzultaci řešíme rozměry prostoru, přívod vody, umístění, způsob ovládání a servis. Pro technický návrh nám můžete poslat fotografii místa nebo situační výkres.</p>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item) =>
            <motion.div key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 border border-slate-200">
                  <item.icon size={20} className="text-slate-700" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 tracking-widest uppercase mb-1">{item.label}</p>
                  {item.href ?
                <a href={item.href} className="text-slate-900 font-medium hover:text-slate-600 transition-colors">{item.value}</a> :

                <p className="text-slate-900 font-medium">{item.value}</p>
                }
                </div>
              </motion.div>
            )}

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <iframe title="Mapa — HolmTec Trutnov" src={GOOGLE_MAPS_EMBED_URL}
              width="100%" height="220" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all">
              <MapPin size={14} /> Najdete nás na Google
            </a>

            {/* Company registry info */}
            <p className="leading-relaxed px-2 text-[hsl(var(--card-foreground))] normal-case text-left text-base">IČO: 27486893, zapsaná v obchodním rejstříku vedeném u Krajského soudu.

            </p>

            {/* Info box */}
            








            
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">

                {/* Kontaktní údaje */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" required placeholder="Jméno a příjmení *"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputCls} />
                  <input type="email" required placeholder="Email *"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputCls} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="tel" required autoComplete="tel" placeholder="Telefon *"
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputCls} />
                  <input type="text" placeholder="Firma / organizace"
                value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                className={inputCls} />
                </div>

                {/* Produkt + množství */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-slate-400 tracking-widest uppercase block mb-1">Produkt / mlžný systém</label>
                    <input list="products-contact" type="text"
                  placeholder="Vyberte nebo napište produkt"
                  value={form.product_interest} onChange={(e) => setForm({ ...form, product_interest: e.target.value })}
                  className={inputCls} />
                    <datalist id="products-contact">
                      {PRODUCTS.map((p) => <option key={p} value={p} />)}
                    </datalist>
                  </div>
                </div>

                {/* Zpráva */}
                <textarea required rows={4} placeholder="Popište váš mlžný projekt nebo dotaz... *"
              value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={inputCls + ' resize-none'} />

                {sendError && <p role="alert" className="text-red-700 text-sm">Odeslání se nezdařilo. Zkuste to znovu.</p>}
                <InquiryAttachments attachments={attachments} disabled={sending}/>
          <button type="submit" disabled={sending}
              className="btn-inquiry-pulse w-full rounded-full bg-primary py-4 justify-center text-sm font-bold text-primary-foreground disabled:opacity-50">
                  {sending ? 'Odesílám...' : <>Odeslat poptávku <ArrowRight size={16} /></>}
                </button>
              </form>
          </motion.div>
        </div>
      </div>
    </div>);

}