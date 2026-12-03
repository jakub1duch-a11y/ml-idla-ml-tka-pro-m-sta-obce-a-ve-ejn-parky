import React, { useEffect, useMemo, useState, useRef } from 'react';
import {
  Loader, Mail, Phone, Building2, Package, MessageSquare, CheckCircle, Clock, AlertCircle,
  FileText, Printer, Sparkles, Eye, Send, Inbox, FolderOpen, ArrowRight, Image as ImageIcon,
  Table2, ExternalLink, Search,
} from 'lucide-react';

const CLIENTS_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1EvZ7JRpOHQoBZRG-ZJhC_x8fxm2_D8aj4pfZTv7iEto/edit';
import { base44 } from '@/api/base44Client';
import VisualizationStudio from '@/components/admin/VisualizationStudio';
import TeamThread from '@/components/admin/team/TeamThread';
import InquiryAiReply from '@/components/admin/InquiryAiReply';
import InquiryDetailPanel from '@/components/admin/InquiryDetailPanel';
import OfferEmailPreview from '@/components/offers/OfferEmailPreview';

const BUCKETS = {
  nove: { label: 'Nové', color: 'text-cyan border-cyan/30 bg-cyan/10', icon: AlertCircle, match: (s) => s === 'nova' || s === 'new' },
  reseni: { label: 'V řešení', color: 'text-amber-400 border-amber-400/30 bg-amber-400/10', icon: Clock, match: (s) => s === 'v_reseni' || s === 'contacted' || s === 'in_progress' },
  vyrizene: { label: 'Vyřízené', color: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10', icon: CheckCircle, match: (s) => s === 'uzavrena' || s === 'closed' },
};

const STATUS_OPTIONS = {
  Poptavka: [{ value: 'nova', label: 'Nová' }, { value: 'v_reseni', label: 'V řešení' }, { value: 'uzavrena', label: 'Vyřízená' }],
  ContactInquiry: [{ value: 'new', label: 'Nová' }, { value: 'contacted', label: 'Kontaktováno' }, { value: 'in_progress', label: 'V řešení' }, { value: 'closed', label: 'Vyřízená' }],
  WebAdvisorLead: [{ value: 'new', label: 'Nový chat' }, { value: 'contacted', label: 'Kontaktováno' }, { value: 'in_progress', label: 'V řešení' }, { value: 'closed', label: 'Vyřízený' }],
};

const OFFER_STAGES = [
  { key: 'nova_poptavka', label: 'Nová poptávka', color: 'text-white/40 border-white/10 bg-white/5', icon: Inbox },
  { key: 'koncept', label: 'Koncept', color: 'text-blue-400 border-blue-400/30 bg-blue-400/10', icon: Sparkles },
  { key: 'k_overeni', label: 'K ověření', color: 'text-amber-400 border-amber-400/30 bg-amber-400/10', icon: Eye },
  { key: 'schvaleno', label: 'Schváleno', color: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10', icon: CheckCircle },
  { key: 'odeslano', label: 'Odesláno', color: 'text-cyan border-cyan/30 bg-cyan/10', icon: Send },
];

function getBucket(status) {
  return Object.keys(BUCKETS).find((k) => BUCKETS[k].match(status)) || 'nove';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'short' });
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono uppercase tracking-wider text-white/40">{label}</span>
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${color}`}>
          <Icon size={16} />
        </div>
      </div>
      <p className="text-white text-2xl font-heading font-medium">{value}</p>
    </div>
  );
}

export default function AdminPoptavky() {
  const [items, setItems] = useState([]);
  const [projectOrders, setProjectOrders] = useState([]);
  const [offerAssets, setOfferAssets] = useState([]);
  const [draftBusy, setDraftBusy] = useState('');
  const [draftFeedback, setDraftFeedback] = useState({});
  const [canvaBusy, setCanvaBusy] = useState('');
  const [products, setProducts] = useState([]);
  const [activities, setActivities] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [actionError, setActionError] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);
  const [view, setView] = useState('dashboard'); // dashboard | board | list | studio
  const [printingItem, setPrintingItem] = useState(null);
  const [preparingConcept, setPreparingConcept] = useState(null);
  const [generatingPdf, setGeneratingPdf] = useState(null);
  const handledNotificationLink = useRef(false);

  const load = async () => {
    setLoading(true);
    const [poptavky, inquiries, advisorLeads, orders, prods, crmActivities, assets] = await Promise.all([
      base44.entities.Poptavka.list('-created_date'),
      base44.entities.ContactInquiry.list('-created_date'),
      base44.entities.WebAdvisorLead.list('-created_date'),
      base44.entities.ProjectOrder.list('-created_date', 200),
      base44.entities.Product.list(),
      base44.entities.CrmActivity.list('-created_date', 400).catch(() => []),
      base44.entities.OfferAsset.list('-created_date', 500),
    ]);
    const normalized = [
      ...poptavky.map((p) => ({
        id: p.id, entity: 'Poptavka', source: p.service_type === 'ai_misting_advisor' ? 'AI poradce 24/7' : 'Poptávka', name: p.jmeno, email: p.email, phone: p.telefon,
        company: p.firma, product: p.produkt, message: p.zprava, status: p.status, created_date: p.created_date,
        offer_status: p.offer_status || 'nova_poptavka', raw: p,
      })),
      ...inquiries.map((item) => ({
        id: item.id, entity: 'ContactInquiry', source: 'Kontakt', name: item.name, email: item.email, phone: item.phone || '',
        company: '', product: item.product_id, message: item.message, status: item.status, created_date: item.created_date,
        offer_status: 'nova_poptavka', raw: item,
      })),
      ...(advisorLeads || []).filter((lead) => !lead.inquiry_id).map((lead) => ({
        id: lead.id, entity: 'WebAdvisorLead', source: 'AI chat 24/7', name: lead.name, email: lead.email || '', phone: lead.phone,
        company: '', product: (lead.recommended_products || []).join(', ') || lead.topic || 'Poradenství k mlžítku',
        message: [lead.summary, lead.transcript].filter(Boolean).join('\n\n'), status: lead.status || 'new', created_date: lead.created_date,
        offer_status: 'nova_poptavka', raw: lead,
      })),
    ].sort((a, b) => new Date(b.created_date || 0).getTime() - new Date(a.created_date || 0).getTime());
    setItems(normalized);
    setProjectOrders(orders || []);
    setOfferAssets(assets || []);
    setProducts(prods || []);
    setActivities(crmActivities || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (handledNotificationLink.current || !items.length) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('inquiry');
    if (!id) return;
    const entity = params.get('entity') === 'contact' ? 'ContactInquiry' : 'Poptavka';
    const record = items.find((x) => x.id === id && x.entity === entity);
    if (!record) return;
    handledNotificationLink.current = true;
    setSelectedInquiry(record);
    setView('list');
    // Přímý odkaz z notifikace bezpečně otevře jen administrátorskou kartu.
    // Tisk, stažení a přípravu konceptu provádí obchodník příslušným tlačítkem.
  }, [items]);

  const setStatus = async (item, status) => {
    await base44.entities[item.entity].update(item.id, { status });
    setItems((prev) => prev.map((i) => i.id === item.id && i.entity === item.entity ? { ...i, status } : i));
  };

  const ordersByInquiry = useMemo(() => {
    const map = {};
    (projectOrders || []).forEach((o) => {
      if (!o.inquiry_id) return;
      if (!map[o.inquiry_id]) map[o.inquiry_id] = [];
      map[o.inquiry_id].push(o);
    });
    return map;
  }, [projectOrders]);

  // Stats
  const stats = useMemo(() => {
    const total = items.length;
    const draftOffers = items.filter((i) => ['koncept', 'k_overeni'].includes(i.offer_status)).length;
    const approvedOffers = items.filter((i) => i.offer_status === 'schvaleno').length;
    const sentOffers = items.filter((i) => i.offer_status === 'odeslano').length;
    const newInquiries = items.filter((i) => getBucket(i.status) === 'nove').length;
    return { total, draftOffers, approvedOffers, sentOffers, newInquiries };
  }, [items]);

  const visible = items.filter((i) => {
    if (filter !== 'all' && getBucket(i.status) !== filter) return false;
    const term = query.trim().toLocaleLowerCase('cs-CZ');
    return !term || [i.name, i.email, i.phone, i.company, i.product, i.message].some((x) => String(x || '').toLocaleLowerCase('cs-CZ').includes(term));
  });
  const currentInquiry = items.find((i) => i.id === selectedInquiry?.id && i.entity === selectedInquiry?.entity) || null;

  // Offer board: group items by offer_status
  const boardColumns = useMemo(() => {
    const cols = {};
    OFFER_STAGES.forEach((s) => { cols[s.key] = []; });
    items.forEach((item) => {
      const stage = item.offer_status || 'nova_poptavka';
      if (cols[stage]) cols[stage].push(item);
    });
    return cols;
  }, [items]);

  const addCanvaLink = async (item, projectOrder) => {
    if (!projectOrder?.id) return;
    const raw = window.prompt('Vložte odkaz na existující editovatelný design v Canvě:');
    if (!raw?.trim()) return;
    let url;
    try {
      url = new URL(raw.trim());
      if (url.protocol !== 'https:' || !['canva.com', 'www.canva.com'].includes(url.hostname)) throw Error('Neplatný odkaz.');
    } catch {
      setDraftFeedback(prev => ({ ...prev, [item.id]: 'Použijte skutečný HTTPS odkaz na design na canva.com.' }));
      return;
    }
    const existing = offerAssets.some(a => a.project_order_id === projectOrder.id && a.file_url === url.toString());
    if (existing) { setDraftFeedback(prev => ({ ...prev, [item.id]: 'Tento Canva design již k nabídce patří.' })); return; }
    setCanvaBusy(item.id);
    try {
      await base44.entities.OfferAsset.create({
        inquiry_id: item.id, inquiry_type: item.entity === 'ContactInquiry' ? 'contact' : 'poptavka',
        project_order_id: projectOrder.id, file_url: url.toString(),
        file_name: 'Canva · ' + (projectOrder.quote_number || projectOrder.project_name || 'Nabídka'),
        asset_type: 'presentation', file_type: 'text/html', title: 'Canva · editovatelný podklad',
        selected_for_offer: false, generated_by_ai: false,
      });
      await load();
      setDraftFeedback(prev => ({ ...prev, [item.id]: 'Canva odkaz uložen ke konkrétní nabídce.' }));
    } catch (e) { setDraftFeedback(prev => ({ ...prev, [item.id]: e?.message || 'Odkaz nebylo možné uložit.' })); }
    finally { setCanvaBusy(''); }
  };

  const createOfferDraft = async (item, order) => {
    if (!order?.id) return;
    setDraftBusy(item.id);
    setDraftFeedback(prev => ({ ...prev, [item.id]: '' }));
    try {
      const response = await base44.functions.invoke('createVerifiedOfferDraft', { project_order_id: order.id });
      const data = response?.data || response;
      if (!data?.ok) throw new Error(data?.error || 'Gmail draft se nepodařilo vytvořit.');
      const note = data.ready_for_manual_review
        ? 'Koncept vytvořen v Gmailu pro klienta s ověřenou PDF přílohou (neodesláno).'
        : 'Uložen interní koncept pro meduna@holmtec.cz. Klientovi není adresován: ' + (data.pdf_warning || 'Chybí ověření nabídky.');
      setDraftFeedback(prev => ({ ...prev, [item.id]: note }));
    } catch (e) {
      setDraftFeedback(prev => ({ ...prev, [item.id]: e?.response?.data?.error || e?.message || 'Vytvoření konceptu selhalo.' }));
    } finally { setDraftBusy(''); }
  };

  const getOfferInfo = (item) => {
    const orders = ordersByInquiry[item.id] || [];
    const latest = orders[0];
    return {
      orders,
      latest,
      hasOffer: orders.length > 0,
      clientReceived: latest?.status === 'sent' || latest?.status === 'viewed' || latest?.status === 'approved',
      quoteNumber: latest?.quote_number,
      status: latest?.status,
    };
  };

  const printA4 = (item) => {
    setPrintingItem(item);
    setTimeout(() => {
      window.print();
      setPrintingItem(null);
    }, 300);
  };

  const prepareConcept = async (item) => {
    setPreparingConcept(item.id);
    setActionError('');
    try {
      const inquiryType = item.entity === 'ContactInquiry' ? 'contact' : 'poptavka';
      await base44.functions.invoke('prepareOfferConcept', { inquiry_id: item.id, inquiry_type: inquiryType });
      await load();
    } catch (e) {
      console.error('Concept preparation failed', e);
      setActionError('Koncept se nepodařilo připravit: ' + (e?.message || 'neznámá chyba'));
      alert('Příprava konceptu selhala. ' + (e?.message || 'Zkontrolujte workflow.'));
    } finally {
      setPreparingConcept(null);
    }
  };

  const downloadConceptPdf = async (item) => {
    setGeneratingPdf(item.id);
    setActionError('');
    try {
      const inquiryType = item.entity === 'ContactInquiry' ? 'contact' : 'poptavka';
      const response = await base44.functions.invoke('generateOfferConceptPdf', { inquiry_id: item.id, inquiry_type: inquiryType });
      const result = response?.data || response;
      if (result?.pdf_url) {
        window.open(result.pdf_url, '_blank');
      } else if (result?.pdf_base64) {
        const binary = atob(result.pdf_base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
      }
    } catch (e) {
      console.error('PDF generation failed', e);
      setActionError('PDF nabídky se nepodařilo vytvořit: ' + (e?.message || 'neznámá chyba'));
      alert('Generování PDF nabídky selhalo.');
    } finally {
      setGeneratingPdf(null);
    }
  };

  // Board card
  const BoardCard = ({ item }) => {
    const offer = getOfferInfo(item);
    return (
      <div className="rounded-xl border border-white/8 bg-white/5 p-3 hover:border-cyan/30 transition-all">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">{item.name}</p>
            <p className="text-white/30 text-[10px] font-mono truncate">{item.email}</p>
          </div>
          <span className="text-[9px] font-mono text-white/30 shrink-0">{formatDate(item.created_date)}</span>
        </div>
        {offer.hasOffer ? (
          <div className="flex items-center gap-1.5 text-[10px] font-mono">
            <span className={`px-2 py-0.5 rounded-full border ${offer.clientReceived ? 'text-cyan border-cyan/30 bg-cyan/10' : 'text-white/40 border-white/10'}`}>
              {offer.clientReceived ? '✓ Obdrženo' : 'Neodesláno'}
            </span>
            {offer.quoteNumber && <span className="text-white/30 truncate">{offer.quoteNumber}</span>}
          </div>
        ) : (
          <p className="text-[10px] text-white/25 italic">Bez nabídky</p>
        )}
        <div className="flex gap-1 mt-2">
          <button onClick={() => setSelectedInquiry(item)} className="text-[10px] text-cyan hover:underline">Karta poptávky</button>
          <button onClick={() => printA4(item)} className="text-[10px] text-white/40 hover:text-white ml-auto">Tisk A4</button>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 print:p-0">
      {/* Print-only A4 layout */}
      {printingItem && (
        <div className="fixed inset-0 z-[200] bg-white print:block hidden">
          <div className="max-w-[210mm] mx-auto p-8 print:p-0">
            <div className="border-b-2 border-slate-900 pb-4 mb-6">
              <h1 className="text-2xl font-bold text-slate-900">MLŽIDLA® / HolmTec s.r.o.</h1>
              <p className="text-sm text-slate-500 mt-1">Poptávka — {printingItem.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-xs font-mono uppercase text-slate-400 mb-1">Klient</p>
                <p className="text-slate-900 font-medium">{printingItem.name}</p>
                <p className="text-slate-600 text-sm">{printingItem.email}</p>
                {printingItem.phone && <p className="text-slate-600 text-sm">{printingItem.phone}</p>}
                {printingItem.company && <p className="text-slate-600 text-sm">{printingItem.company}</p>}
              </div>
              <div>
                <p className="text-xs font-mono uppercase text-slate-400 mb-1">Datum</p>
                <p className="text-slate-900">{new Date(printingItem.created_date).toLocaleDateString('cs-CZ')}</p>
                {printingItem.product && <p className="text-slate-600 text-sm mt-1">Produkt: {printingItem.product}</p>}
              </div>
            </div>
            <div>
              <p className="text-xs font-mono uppercase text-slate-400 mb-2">Zpráva klienta</p>
              <div className="border border-slate-200 rounded p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{printingItem.message}</div>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-400">
              <p>Ing. Radek Meduna · MLŽIDLA® / HolmTec s.r.o. · +420 774 700 390 · meduna@holmtec.cz</p>
            </div>
          </div>
        </div>
      )}

      <InquiryDetailPanel
        item={currentInquiry}
        onClose={() => { setSelectedInquiry(null); setActionError(''); }}
        orders={currentInquiry ? (ordersByInquiry[currentInquiry.id] || []) : []}
        activities={activities}
        onPrepareOffer={prepareConcept}
        onGenerateOfferPdf={downloadConceptPdf}
        preparingOffer={preparingConcept === currentInquiry?.id}
        generatingOfferPdf={generatingPdf === currentInquiry?.id}
        error={actionError}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3 print:hidden">
        <div>
          <h2 className="text-white text-xl font-heading font-medium">Poptávky & nabídky</h2>
          <p className="text-white/40 text-xs mt-1">Přehledná správa poptávek, stav nabídek a tvorba vizualizací</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={CLIENTS_SHEET_URL} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20 transition-all">
            <Table2 size={13} /> Tabulka klientů <ExternalLink size={11} />
          </a>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Inbox },
            { id: 'board', label: 'Tabule nabídek', icon: FolderOpen },
            { id: 'list', label: 'Seznam', icon: MessageSquare },
            { id: 'studio', label: 'Vizualizace', icon: ImageIcon },
          ].map((v) => {
            const Icon = v.icon;
            return (
              <button key={v.id} onClick={() => setView(v.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${view === v.id ? 'bg-cyan text-ink' : 'border border-white/10 text-white/40 hover:text-white/70'}`}>
                <Icon size={13} /> {v.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats dashboard */}
      {view === 'dashboard' && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6 print:hidden">
            <StatCard icon={Inbox} label="Celkem poptávek" value={stats.total} color="bg-white/5 text-white/60" />
            <StatCard icon={AlertCircle} label="Nové" value={stats.newInquiries} color="bg-cyan/10 text-cyan" />
            <StatCard icon={Sparkles} label="Koncepty" value={stats.draftOffers} color="bg-blue-400/10 text-blue-400" />
            <StatCard icon={CheckCircle} label="Schváleno" value={stats.approvedOffers} color="bg-emerald-400/10 text-emerald-400" />
            <StatCard icon={Send} label="Odesláno" value={stats.sentOffers} color="bg-cyan/10 text-cyan" />
          </div>

          {/* Recent inquiries + offer status */}
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5 print:hidden">
            {/* Recent inquiries */}
            <div className="rounded-2xl border border-white/8 bg-white/3 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Nejnovější poptávky</p>
              <div className="space-y-2">
                {items.slice(0, 6).map((item) => {
                  const bucket = BUCKETS[getBucket(item.status)];
                  const StatusIcon = bucket.icon;
                  const offer = getOfferInfo(item);
                const linkedAssets = offerAssets.filter(a => a.inquiry_id === item.id || (a.project_order_id && offer.orders.some(o => o.id === a.project_order_id)));
                const canvaAssets = linkedAssets.filter(a => /canva\.com/i.test(a.file_url || ''));
                const pdfAssets = linkedAssets.filter(a => ['quote_pdf','presentation_pdf'].includes(a.asset_type));
                  return (
                    <button key={`${item.entity}-${item.id}`} onClick={() => setSelectedInquiry(item)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/3 hover:bg-white/5 hover:border-white/10 transition-all text-left">
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{item.name}</p>
                        <p className="text-white/30 text-[10px] font-mono truncate">{item.email} {item.company ? `· ${item.company}` : ''}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {offer.hasOffer && (
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${offer.clientReceived ? 'text-cyan border-cyan/30 bg-cyan/10' : 'text-amber-400 border-amber-400/30 bg-amber-400/10'}`}>
                            {offer.clientReceived ? '✓ Odesláno' : 'Koncept'}
                          </span>
                        )}
                        <span className={`flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded-full border ${bucket.color}`}>
                          <StatusIcon size={10} /> {bucket.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
                {items.length === 0 && <p className="text-center text-white/25 py-8 text-sm">Žádné poptávky.</p>}
              </div>
            </div>

            {/* Offer status summary */}
            <div className="rounded-2xl border border-white/8 bg-white/3 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Stav nabídek</p>
              <div className="space-y-3">
                {OFFER_STAGES.map((stage) => {
                  const count = boardColumns[stage.key]?.length || 0;
                  const StageIcon = stage.icon;
                  return (
                    <div key={stage.key} className="flex items-center justify-between">
                      <span className={`inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full border ${stage.color}`}>
                        <StageIcon size={12} /> {stage.label}
                      </span>
                      <span className="text-white text-lg font-heading font-medium">{count}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 pt-4 border-t border-white/8">
                <p className="text-[10px] text-white/30 leading-relaxed">
                  Nabídky se vytvářejí jako koncepty — nikdy se neodesílají automaticky. K odeslání je nutné ruční schválení.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Offer board (Kanban) */}
      {view === 'board' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 print:hidden">
          {OFFER_STAGES.map((stage) => {
            const StageIcon = stage.icon;
            const cards = boardColumns[stage.key] || [];
            return (
              <div key={stage.key} className="rounded-2xl border border-white/8 bg-white/2 p-3">
                <div className={`inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-full border ${stage.color} mb-3`}>
                  <StageIcon size={11} /> {stage.label}
                  <span className="ml-1 text-white/40">{cards.length}</span>
                </div>
                <div className="space-y-2 min-h-[100px]">
                  {cards.map((item) => <BoardCard key={item.id} item={item} />)}
                  {cards.length === 0 && <p className="text-center text-white/20 text-[10px] py-4">Prázdné</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List view */}
      {view === 'list' && (
        <>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3 print:hidden">
            <h3 className="text-white text-sm font-medium">Seznam poptávek ({items.length})</h3>
            <div className="flex flex-wrap gap-2">
              {['all', ...Object.keys(BUCKETS)].map((s) => (
                <button key={s} onClick={() => setFilter(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${filter === s ? 'bg-cyan text-ink' : 'border border-white/10 text-white/40 hover:text-white/70'}`}>
                  {s === 'all' ? 'Vše' : BUCKETS[s].label}
                </button>
              ))}
            </div>
          </div>

          <label className="mb-4 flex max-w-xl items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white/50 print:hidden">
            <Search size={17} className="shrink-0 text-cyan" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Hledat klienta, firmu, e-mail, produkt nebo zprávu…" aria-label="Hledat v poptávkách" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40" />
            <span className="shrink-0 text-xs font-mono">{visible.length}</span>
          </label>

          {loading ? (
            <div className="flex justify-center py-20"><Loader size={24} className="animate-spin text-cyan/40" /></div>
          ) : visible.length === 0 ? (
            <p className="text-center text-white/25 py-16 text-sm">Žádné poptávky.</p>
          ) : (
            <div className="space-y-2">
              {visible.map((item) => {
                const bucket = BUCKETS[getBucket(item.status)];
                const StatusIcon = bucket.icon;
                const isOpen = expanded === item.id;
                const offer = getOfferInfo(item);
                const linkedAssets = offerAssets.filter(a => a.inquiry_id === item.id || (a.project_order_id && offer.orders.some(o => o.id === a.project_order_id)));
                const canvaAssets = linkedAssets.filter(a => /canva\.com/i.test(a.file_url || ''));
                const pdfAssets = linkedAssets.filter(a => ['quote_pdf','presentation_pdf'].includes(a.asset_type));
                return (
                  <div key={`${item.entity}-${item.id}`} className="rounded-xl border border-white/8 bg-white/3 overflow-hidden">
                    <button onClick={() => setExpanded(isOpen ? null : item.id)}
                      className="w-full flex items-center gap-4 p-4 text-left hover:bg-white/3 transition-all">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <p className="text-white text-sm font-medium">{item.name}</p>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/15 text-white/40">{item.source}</span>
                          <span className={`flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${bucket.color}`}>
                            <StatusIcon size={10} /> {bucket.label}
                          </span>
                          {offer.hasOffer && (
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${offer.clientReceived ? 'text-cyan border-cyan/30 bg-cyan/10' : 'text-amber-400 border-amber-400/30 bg-amber-400/10'}`}>
                              {offer.clientReceived ? '✓ Klient obdržel' : 'Koncept nabídky'}
                            </span>
                          )}
                        </div>
                        <p className="text-white/35 text-xs font-mono truncate">{item.email} {item.company ? `· ${item.company}` : ''} {item.product ? `· ${item.product}` : ''}</p>
                      </div>
                      <p className="text-white/25 text-xs font-mono shrink-0">{formatDate(item.created_date)}</p>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 border-t border-white/8 pt-4 space-y-3">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {item.email && (
                            <a href={`mailto:${item.email}`} className="flex items-center gap-2 text-xs text-cyan hover:underline">
                              <Mail size={12} /> {item.email}
                            </a>
                          )}
                          {item.phone && (
                            <a href={`tel:${item.phone}`} className="flex items-center gap-2 text-xs text-white/50 hover:text-white">
                              <Phone size={12} /> {item.phone}
                            </a>
                          )}
                          {item.company && (
                            <div className="flex items-center gap-2 text-xs text-white/50">
                              <Building2 size={12} /> {item.company}
                            </div>
                          )}
                          {item.product && (
                            <div className="flex items-center gap-2 text-xs text-white/50">
                              <Package size={12} /> {item.product}
                            </div>
                          )}
                        </div>
                        {item.message && (
                          <div className="flex gap-2 text-xs text-white/60 bg-white/5 rounded-lg p-3">
                            <MessageSquare size={12} className="shrink-0 mt-0.5 text-white/30" />
                            <p className="leading-relaxed">{item.message}</p>
                          </div>
                        )}

                        <button onClick={() => setSelectedInquiry(item)} className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2 text-xs font-semibold text-ink hover:bg-cyan/90"><FileText size={14} /> Otevřít kartu poptávky · tisk / PDF / nabídka</button>

                        {/* Offer info */}
                        {offer.hasOffer && (
                          <div className="rounded-lg border border-cyan/20 bg-cyan/5 p-3">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <p className="text-xs text-cyan font-mono">{offer.quoteNumber || 'Nabídka bez čísla'}</p>
                              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${offer.clientReceived ? 'text-cyan border-cyan/30 bg-cyan/10' : 'text-amber-400 border-amber-400/30 bg-amber-400/10'}`}>
                                {offer.clientReceived ? '✓ Klient obdržel nabídku' : 'Nabídka neodeslána klientovi'}
                              </span>
                            </div>
                            {offer.orders.length > 1 && (
                              <p className="text-[10px] text-white/30 mt-1">Celkem {offer.orders.length} verzí nabídky</p>
                            )}
                          </div>
                        )}

                        <div className="rounded-xl border border-white/10 bg-[#111b27] p-4 space-y-3">
                          <h3 className="text-sm font-semibold text-white">Nabídky v Canvě a soubory ({linkedAssets.length})</h3>
                          {canvaAssets.length ? canvaAssets.map(asset => <div key={asset.id} className="flex flex-wrap items-center gap-2 text-xs"><span className="text-white/65 mr-auto">{asset.title || asset.file_name}</span><a href={asset.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex gap-1 items-center rounded-lg border border-cyan/30 text-cyan px-3 py-2"><ExternalLink size={12}/> Otevřít / upravit v Canvě</a></div>) : <p className="text-xs text-white/40">Zatím není přiřazen odkaz na Canva návrh. Odkaz na editaci vyžaduje oprávnění k designu.</p>}
                          {pdfAssets.map(asset => <a key={asset.id} href={asset.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center text-xs text-white/75 hover:text-cyan mr-3"><FileText size={13}/>{asset.title || asset.file_name}</a>)}
                          {offer.latest && <div className="flex flex-wrap gap-2">
                            <button type="button" disabled={canvaBusy === item.id} onClick={() => addCanvaLink(item, offer.latest)} className="inline-flex items-center gap-2 rounded-lg border border-cyan/25 px-3 py-2 text-xs text-cyan disabled:opacity-40"><ExternalLink size={13}/> {canvaBusy === item.id ? 'Ukládám Canvu…' : 'Přiřadit Canva design'}</button>
                            <button type="button" disabled={draftBusy === item.id} onClick={() => createOfferDraft(item, offer.latest)} className="inline-flex items-center gap-2 rounded-lg bg-cyan px-3 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50"><Mail size={13}/>{draftBusy === item.id ? 'Ověřuji a ukládám…' : 'Vytvořit skutečný Gmail koncept'}</button>
                            <a href="https://mail.google.com/mail/u/?authuser=meduna%40holmtec.cz#drafts" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-3 py-2 text-xs text-white/75">Otevřít Gmail koncepty ↗</a>
                          </div>}
                          {draftFeedback[item.id] && <p role="status" className="text-xs text-amber-200">{draftFeedback[item.id]}</p>}
                          <p className="text-xs text-white/35">Před vytvořením konceptu se na serveru kontroluje skutečný účet Gmail, ověření ceny a dostupnost PDF. Bez splnění podmínek je návrh adresovaný pouze interně. Nic se neodesílá.</p>
                        </div>
                        <div className="flex gap-2 flex-wrap pt-1">
                          <p className="text-xs text-white/25 font-mono mr-2 self-center">Stav:</p>
                          {STATUS_OPTIONS[item.entity].map((opt) => (
                            <button key={opt.value} onClick={() => setStatus(item, opt.value)}
                              disabled={item.status === opt.value}
                              className="px-3 py-1 rounded-full text-xs font-mono border border-white/15 text-white/50 transition-all disabled:opacity-40 disabled:border-cyan/30 disabled:text-cyan hover:text-white">
                              {opt.label}
                            </button>
                          ))}
                          {item.entity !== 'WebAdvisorLead' && <>
                            <button onClick={() => prepareConcept(item)} disabled={preparingConcept === item.id}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono border border-cyan/30 text-cyan hover:bg-cyan/10 transition-all disabled:opacity-50">
                              {preparingConcept === item.id ? <Loader size={11} className="animate-spin" /> : <Sparkles size={11} />}
                              {preparingConcept === item.id ? 'Připravuji…' : 'Připravit koncept'}
                            </button>
                            <button onClick={() => downloadConceptPdf(item)} disabled={generatingPdf === item.id}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono border border-cyan/30 text-cyan hover:bg-cyan/10 transition-all disabled:opacity-50">
                              {generatingPdf === item.id ? <Loader size={11} className="animate-spin" /> : <FileText size={11} />}
                              {generatingPdf === item.id ? 'Generuji PDF…' : 'PDF koncept'}
                            </button>
                          </>}
                          <button onClick={() => printA4(item)} className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono border border-white/15 text-white/50 hover:text-white">
                            <Printer size={11} /> Tisk A4
                          </button>
                          {item.email ? <a href={`mailto:${item.email}?subject=Re: Vaše poptávka mlzidla.cz`}
                            className="ml-auto inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-cyan text-ink hover:bg-cyan/90 transition-all">
                            Odpovědět <ArrowRight size={11} />
                          </a> : item.phone ? <a href={`tel:${item.phone}`}
                            className="ml-auto inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-cyan text-ink hover:bg-cyan/90 transition-all">
                            Zavolat <Phone size={11} />
                          </a> : null}
                        </div>

                        {offer.orders?.[0]?.id && <OfferEmailPreview
                          key={offer.orders[0].id}
                          projectId={offer.orders[0].id}
                          quoteNumber={offer.quoteNumber}
                          clientEmail={item.email}
                        />}

                        <InquiryAiReply item={item} />

                        <div className="rounded-lg border border-white/8 bg-black/10 p-3">
                          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/30">Interní komentáře k poptávce</p>
                          <TeamThread channel={`inquiry:${item.id}`} placeholder="Interní poznámka pro tým (klient ji nevidí)…" compact />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Visualization Studio */}
      {view === 'studio' && (
        <div className="max-w-4xl print:hidden">
          <VisualizationStudio products={products} />
        </div>
      )}
    </div>
  );
}