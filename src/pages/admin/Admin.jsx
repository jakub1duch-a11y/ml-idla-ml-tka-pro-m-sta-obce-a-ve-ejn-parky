import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ImageIcon, MessageSquare, BarChart3, LogOut, ChevronRight, Newspaper, Instagram, FileStack, FolderOpen, Megaphone, TrendingUp, LayoutDashboard, ScanLine, BriefcaseBusiness, Database, ListTodo, Activity, Users, Wand2, TerminalSquare, MessagesSquare, Sparkles, PlugZap, Bell, Send, ClipboardCheck, CalendarDays } from 'lucide-react';
import AdminTeamChat from './AdminTeamChat';
import AdminMobileNav from '@/components/admin/AdminMobileNav';
import InstallAppButton from '@/components/admin/team/InstallAppButton';
import { base44 } from '@/api/base44Client';
import { setSEO } from '@/lib/seo';
import AdminDashboard from './AdminDashboard';
import Logo from '@/components/layout/Logo';
import AdminProducts from './AdminProducts';
import AdminReferences from './AdminReferences';
import AdminPoptavky from './AdminPoptavky';
import AdminConsultations from './AdminConsultations';
import AdminBtRegister from './AdminBtRegister';
import { Table2 } from 'lucide-react';
import AdminAnalytics from './AdminAnalytics';
import AdminBlog from './AdminBlog';
import AdminInstagram from './AdminInstagram';
import AdminPages from './AdminPages';
import AdminMedia from './AdminMedia';
import AdminMarketing from './AdminMarketing';
import AdminProductAnalytics from './AdminProductAnalytics';
import AdminReferenceAnalytics from './AdminReferenceAnalytics';
import AdminAR from './AdminAR';
import AdminDatabricks from './AdminDatabricks';
import AdminTasks from './AdminTasks';
import AdminSystemDevelopment from './AdminSystemDevelopment';
import AdminProspects from './AdminProspects';
import AdminCRM from './AdminCRM';
import AdminHubSpot from './AdminHubSpot';
import AdminTerminal from './AdminTerminal';
import AdminIntegrations from './AdminIntegrations';
import { Bot } from 'lucide-react';
import ProduktovyOptimalizatorChat from '@/components/admin/ProduktovyOptimalizatorChat';
import BrandIconStudio from '@/components/admin/brand/BrandIconStudio';
import AdminDesignStudio from './AdminDesignStudio';
import AdminMcpConnect from './AdminMcpConnect';
import AdminNotifications from './AdminNotifications';
import AdminOffers from './AdminOffers';
import AdminMobileSalesHub from './AdminMobileSalesHub';
import AdminSalesHub from './AdminSalesHub';
import AdminUnifiedPipeline from './AdminUnifiedPipeline';
import AdminApprovals from './AdminApprovals';
import AdminOrders from './AdminOrders';

const AdminOutreachPilot = () => (
  <section className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-5 text-white">
    <h2 className="text-xl font-medium">Akvizice MLŽIDLA</h2>
    <p className="text-sm text-white/70">Kontakty, zdroje a koncepty jsou v jednom interním CRM. Tady se neukládají ani neposílají.</p>
    <a className="inline-flex rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-ink" href="https://holmtec-obchod.base44.app/akvizice?znacka=mlzidla" target="_blank" rel="noopener noreferrer">Otevřít frontu MLŽIDLA ↗</a>
  </section>
);

const TABS = [
  { id: 'dashboard', label: 'Obchodní přehled', icon: LayoutDashboard },
  { id: 'orders', label: 'Objednávky a výroba', icon: Package },
  { id: 'mobile-sales', label: 'Mobilní obchodní centrum', icon: BriefcaseBusiness },
  { id: 'terminal', label: 'Terminál', icon: TerminalSquare },
  { id: 'chat', label: 'Týmový chat', icon: MessagesSquare },
  { id: 'development', label: 'Vývoj systému', icon: Activity },
  { id: 'integrations', label: 'Integrace', icon: PlugZap },
  { id: 'tasks', label: 'Úkoly & tým', icon: ListTodo },
  { id: 'products', label: 'Produkty', icon: Package },
  { id: 'ai-optimalizace', label: 'AI optimalizace', icon: Wand2 },
  { id: 'brand-visuals', label: 'AI ikony & vizuály', icon: Sparkles },
  { id: 'design-studio', label: 'Design & AI Studio', icon: Sparkles },
  { id: 'product-analytics', label: 'Produktová analýza', icon: TrendingUp },
  { id: 'reference-analytics', label: 'Analýza realizací', icon: BarChart3 },
  { id: 'references', label: 'Reference', icon: ImageIcon },
  { id: 'blog', label: 'Blog', icon: Newspaper },
  { id: 'pages', label: 'Stránky', icon: FileStack },
  { id: 'media', label: 'Media', icon: FolderOpen },
  { id: 'marketing', label: 'Marketing', icon: Megaphone },
  { id: 'prospects', label: 'Nové obchodní kontakty', icon: Users },
  { id: 'crm', label: 'Kontakty a CRM', icon: BriefcaseBusiness },
  { id: 'hubspot', label: 'HubSpot CRM', icon: BriefcaseBusiness },
  { id: 'poptavky', label: 'Poptávky', icon: MessageSquare },
  { id: 'bt-register', label: 'Evidence BT', icon: Table2 },
  { id: 'consultations', label: 'Konzultace', icon: CalendarDays },
  { id: 'outreach-pilot', label: 'Akvizice ke schválení', icon: ClipboardCheck },
  { id: 'approvals', label: 'Schvalovací centrum', icon: ClipboardCheck },
  { id: 'offers', label: 'Nabídky', icon: Send },
  { id: 'sales-hub', label: 'Obchodní centrum', icon: BriefcaseBusiness },
  { id: 'unified-pipeline', label: 'Pipeline HolmTec + MLŽIDLA', icon: BarChart3 },
  { id: 'ar', label: 'AR návrhy', icon: ScanLine },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'databricks', label: 'Databricks', icon: Database },
  { id: 'instagram', label: 'Instagram', icon: Instagram },
  { id: 'chatgpt', label: 'ChatGPT / MCP', icon: Bot },
  { id: 'notifications', label: 'Notifikace', icon: Bell },
];

const TAB_GROUPS = [
  { label: 'Obchodní agenda', ids: ['dashboard', 'poptavky', 'bt-register', 'consultations', 'offers', 'outreach-pilot', 'approvals', 'orders', 'crm', 'tasks', 'unified-pipeline', 'sales-hub'] },
  { label: 'Správa webu', secondary: true, ids: ['products', 'references', 'blog', 'pages', 'media', 'marketing', 'instagram', 'analytics', 'product-analytics'] },
  { label: 'Integrace a další nástroje', secondary: true, ids: ['integrations', 'hubspot', 'prospects', 'notifications', 'mobile-sales', 'chat', 'chatgpt', 'development', 'reference-analytics', 'ai-optimalizace', 'brand-visuals', 'design-studio', 'ar', 'terminal', 'databricks'] },
];

export default function Admin() {
  const navigate = useNavigate();

  useEffect(() => {
    setSEO({ title: 'Administrace MLŽIDLA®', robots: 'noindex, nofollow, noarchive, nosnippet' });
  }, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const requestedTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(() => TABS.some((tab) => tab.id === requestedTab) ? requestedTab : 'dashboard');

  useEffect(() => {
    if (requestedTab && TABS.some((tab) => tab.id === requestedTab) && requestedTab !== activeTab) setActiveTab(requestedTab);
  }, [requestedTab]);

  const changeTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams(tabId === 'dashboard' ? {} : { tab: tabId }, { replace: true });
  };

  useEffect(() => {
    const resolveAdmin = async () => {
      try {
        const u = await base44.auth.me();
        setUser(u);
        if (!u) navigate('/admin-login', { replace: true });
      } catch {
        navigate('/admin-login', { replace: true });
      } finally {
        setLoading(false);
      }
    };
    resolveAdmin();
  }, [navigate]);

  if (loading) return (
    <div className="min-h-screen bg-ink flex items-center justify-center">
      <div className="w-6 h-6 border border-white/20 border-t-cyan rounded-full animate-spin" />
    </div>
  );

  if (!user) return null;

  // Oprávnění určuje serverem přiřazená role Base44, ne pevný seznam e-mailů.
  if (user.role !== 'admin') return (
    <div className="min-h-screen bg-ink flex items-center justify-center text-center px-6">
      <div>
        <p className="text-4xl mb-4">🔒</p>
        <h1 className="text-white text-xl font-light mb-2">Přístup odepřen</h1>
        <p className="text-white/40 text-sm">Tato stránka je dostupná pouze pro administrátory.</p>
        <a href="/" className="mt-6 inline-block text-cyan text-sm hover:underline">← Zpět na web</a>
      </div>
    </div>
  );

  const ActiveComponent = {
    dashboard: AdminDashboard,
    'outreach-pilot': AdminOutreachPilot,
    orders: AdminOrders,
    'mobile-sales': AdminMobileSalesHub,
    terminal: AdminTerminal,
    chat: AdminTeamChat,
    development: AdminSystemDevelopment,
    integrations: AdminIntegrations,
    tasks: AdminTasks,
    products: AdminProducts,
    'ai-optimalizace': ProduktovyOptimalizatorChat,
    'brand-visuals': BrandIconStudio,
    'design-studio': AdminDesignStudio,
    'product-analytics': AdminProductAnalytics,
    'reference-analytics': AdminReferenceAnalytics,
    references: AdminReferences,
    blog: AdminBlog,
    pages: AdminPages,
    media: AdminMedia,
    marketing: AdminMarketing,
    prospects: AdminProspects,
    crm: AdminCRM,
    hubspot: AdminHubSpot,
    poptavky: AdminPoptavky,
    consultations: AdminConsultations,
    'bt-register': AdminBtRegister,
    approvals: AdminApprovals,
    offers: AdminOffers,
    'sales-hub': AdminSalesHub,
    'unified-pipeline': AdminUnifiedPipeline,
    ar: AdminAR,
    analytics: AdminAnalytics,
    databricks: AdminDatabricks,
    instagram: AdminInstagram,
    chatgpt: AdminMcpConnect,
    notifications: AdminNotifications,
  }[activeTab];

  return (
    <div className="min-h-screen bg-ink flex flex-col md:flex-row">
      <AdminMobileNav tabs={TABS} groups={TAB_GROUPS} activeTab={activeTab} onChange={changeTab} />
      {/* Sidebar */}
      <div className="hidden w-64 bg-[#0d1117] border-r border-white/10 md:flex flex-col shrink-0 md:sticky md:top-0 md:h-screen">
        <div className="px-5 py-5 border-b border-white/10">
          <button type="button" onClick={() => changeTab('dashboard')} aria-label="MLŽIDLA.cz – obchodní přehled" className="block max-w-full rounded focus-visible:outline focus-visible:outline-cyan"><Logo variant="admin" tone="dark" /></button>
          <p className="mt-2 text-xs text-white/60">by HolmTec · Obchodní centrum</p>
          <p className="mt-3 text-white/80 text-xs truncate" title={user.full_name || user.email}>{user.full_name || user.email}</p>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          {TAB_GROUPS.map((group) => (
            <details key={group.label} open={!group.secondary || group.ids.includes(activeTab)} className="mb-4 last:mb-0">
              <summary className="cursor-pointer mb-2 px-3 py-1 text-xs font-medium text-white/60">{group.label}</summary>
              <div className="space-y-1">
                {group.ids.map((tabId) => TABS.find((item) => item.id === tabId)).filter(Boolean).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button key={tab.id} onClick={() => changeTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${activeTab === tab.id ? 'bg-cyan/10 text-cyan border border-cyan/20' : 'text-white/50 hover:text-white hover:bg-white/5'}`}>
                      <Icon size={16} />
                      {tab.label}
                      {activeTab === tab.id && <ChevronRight size={12} className="ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </details>
          ))}
        </nav>
        <div className="p-3 border-t border-white/8 space-y-1">
          <InstallAppButton className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all" />
          <button onClick={() => changeTab('dashboard')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-cyan/80 hover:text-cyan hover:bg-cyan/10 transition-all">
            <BriefcaseBusiness size={16} /> Obchodní centrum
          </button>
          <button onClick={() => navigate('/admin-logout')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <LogOut size={16} /> Odhlásit
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 min-w-0 overflow-auto">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <ActiveComponent />
        </motion.div>
        <div className="p-4 md:hidden">
          <InstallAppButton className="w-full flex items-center justify-center gap-2 rounded-xl border border-cyan/20 bg-cyan/10 px-3 py-3 text-sm text-cyan" />
        </div>
      </div>

    </div>
  );
}