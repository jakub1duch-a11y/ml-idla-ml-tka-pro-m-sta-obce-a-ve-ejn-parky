import { useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import RouteMotion from './components/RouteMotion';
import AnalyticsRouteTracker from '@/components/common/AnalyticsRouteTracker';
import BrandLoadingContent from '@/components/common/BrandLoadingContent';
import Mlzitko from '@/pages/Mlzitko';
import Mlzidla from '@/pages/Mlzidla';
import MlzidlaProdukt from '@/pages/MlzidlaProdukt';
import MestskeOchlazovani from '@/pages/MestskeOchlazovani';
import SeoPublicSpace from '@/pages/SeoPublicSpace';


import SiteLayout from '@/components/layout/SiteLayout';
import Home from '@/pages/Home2026';
import Kolekce from '@/pages/Kolekce';
import CollectionDetail from '@/pages/CollectionDetail';
import BrandIdentity from '@/pages/BrandIdentity';
import Kontakt from '@/pages/Kontakt';
import Connect from '@/pages/Connect';
import ProduktDetail from '@/pages/ProduktDetail';
import ProduktDetail2 from '@/pages/ProduktDetail2';
import SearchAnalytics from '@/pages/SearchAnalytics';
import CustomerPortal from '@/pages/CustomerPortal';
import AppStart from '@/pages/AppStart';

import '@/components/portal/googleAdsPortal';
import Poradce from '@/pages/Poradce';
import Kalkulacka from '@/pages/Kalkulacka';
import ONas from '@/pages/ONas';
import Reference from '@/pages/Reference';
import ReferenceDetail from '@/pages/ReferenceDetail';
import Blog from '@/pages/Blog';
import BlogDetail from '@/pages/BlogDetail';
import MlhaVeVetru from '@/pages/MlhaVeVetru';
import { mistGuides } from '@/lib/mistGuides';
import ZazimovaniMlzitekClanek from '@/pages/ZazimovaniMlzitekClanek';
import Poptavka from '@/pages/Poptavka';
import ZadostOPodklady from '@/pages/ZadostOPodklady';
import Dekujeme from '@/pages/Dekujeme';
import CustomPageView from '@/pages/CustomPageView';
import Podpora from '@/pages/Podpora';
import UpravaVody from '@/pages/UpravaVody';
import MestaObce from '@/pages/kategorie/MestaObce';
import ParkyHriste from '@/pages/kategorie/ParkyHriste';
import Koupaliste from '@/pages/kategorie/Koupaliste';
import Architekti from '@/pages/kategorie/Architekti';
import Komercni from '@/pages/kategorie/Komercni';
import Eventy from '@/pages/kategorie/Eventy';
import Outdoor from '@/pages/kategorie/Outdoor';
import Art from '@/pages/kategorie/Art';
import Deti from '@/pages/kategorie/Deti';
import UseCaseCategory from '@/pages/kategorie/UseCaseCategory';
import Gdpr from '@/pages/Gdpr';
import Admin from '@/pages/admin/Admin';
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminLogout from '@/pages/admin/AdminLogout';
import AdminForgotPassword from '@/pages/admin/AdminForgotPassword';

import { ProjectPlanning, MistLab, VisualGuides } from '@/pages/EditorialJourney';
import Technologie from '@/pages/Technologie';
import Vyhody from '@/pages/Vyhody';
import KeStazeni from '@/pages/KeStazeni';
import OchranaZdravi from '@/pages/OchranaZdravi';
import ServisUdrzba from '@/pages/ServisUdrzba';
import VraceniZbozi from '@/pages/VraceniZbozi';
import Katalog from '@/pages/Katalog';
import SmartOvladani from '@/pages/SmartOvladani';
import ChytreReseniProProstor from '@/pages/ChytreReseniProProstor';
import PpcLanding from '@/pages/PpcLanding';
import Udrzitelnost from '@/pages/Udrzitelnost';
import Partnerstvi from '@/pages/Partnerstvi';
import RedesignSpoluprace from '@/pages/RedesignSpoluprace';
import ObchodniPodminky from '@/pages/ObchodniPodminky';
import ObchodniNabidky from '@/pages/ObchodniNabidky';
import ObrazoveNabidky from '@/pages/ObrazoveNabidky';
import Pronajem from '@/pages/Pronajem';
import MobilniMlzitkaProdej from '@/pages/MobilniMlzitkaProdej';
import Mlhoviste from '@/pages/Mlhoviste';
import VodniMlha from '@/pages/VodniMlha';
import MlzneBrany from '@/pages/MlzneBrany';
import Linea from '@/pages/Linea';
import CategoryLanding from '@/pages/CategoryLanding';
import RezidencniMlzeni from '@/pages/RezidencniMlzeni';
import BendyARPrototype from '@/pages/BendyARPrototype';
import PrezentaceMlziciProstor from '@/pages/PrezentaceMlziciProstor';
import GateARPrototype from '@/pages/GateARPrototype';
import LocalizedLanding from '@/pages/LocalizedLanding';
import OAuthConsent from '@/pages/OAuthConsent';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import { getInternalSeo, isPrivateRoute } from '@/lib/seo-route-policy';
import { setSEO } from '@/lib/seo';
import { ROUTE_MAP, SUPPORTED_LOCALES } from '@/lib/i18n';

const LOCALIZED_ROUTES = Object.entries(ROUTE_MAP).flatMap(([routeKey, paths]) =>
  SUPPORTED_LOCALES.filter((locale) => locale !== 'cs').map((locale) => ({ routeKey, locale, path: paths[locale] }))
);

function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();
  const target = new URL(to, 'https://mlzidla.cz');
  for (const [k,v] of new URLSearchParams(search)) if (!target.searchParams.has(k)) target.searchParams.append(k,v);
  return <Navigate to={target.pathname + target.search + (target.hash || hash)} replace />;
}
function InternalOnly({ children }) {
  const { user } = useAuth();
  if (user?.role !== 'admin') return <Navigate to="/admin-login" replace />;
  return children;
}
function PrivateSeoGuard() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (isPrivateRoute(pathname)) setSEO(getInternalSeo(pathname));
  }, [pathname]);
  return null;
}
const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-secondary">
        <BrandLoadingContent />
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {LOCALIZED_ROUTES.map(({ routeKey, locale, path }) => (
          <Route key={`${locale}-${routeKey}`} path={path} element={<LocalizedLanding routeKey={routeKey} />} />
        ))}
        <Route path="/" element={<Home />} />
        <Route path="/katalog-mlzitek" element={<Kolekce />} />
        <Route path="/mlzidla-mlzitka" element={<LegacyRedirect to="/katalog-mlzitek" />} />
        <Route path="/mestske-mlzitka" element={<CollectionDetail forcedCollection="city" canonicalPath="/mestske-mlzitka" />} />
        <Route path="/kolekce/city" element={<LegacyRedirect to="/mestske-mlzitka" />} />
        <Route path="/zahradni-mlzitka" element={<CollectionDetail forcedCollection="garden" canonicalPath="/zahradni-mlzitka" />} />
        <Route path="/kolekce/garden" element={<LegacyRedirect to="/zahradni-mlzitka" />} />
        <Route path="/zakazkova-mlzitka" element={<CollectionDetail forcedCollection="art" canonicalPath="/zakazkova-mlzitka" />} />
        <Route path="/kolekce/art" element={<LegacyRedirect to="/zakazkova-mlzitka" />} />
        <Route path="/kolekce/:collection" element={<CollectionDetail />} />
        <Route path="/brand-identity" element={<InternalOnly><BrandIdentity /></InternalOnly>} />
        <Route path="/jak-to-funguje" element={<Technologie />} />
        <Route path="/planovani-projektu" element={<ProjectPlanning />} />
        <Route path="/mlha-ve-vetru" element={<MistLab />} />
        <Route path="/obrazove-navody" element={<VisualGuides />} />
        <Route path="/mlhoviste" element={<Mlhoviste />} />
        <Route path="/mlziste" element={<LegacyRedirect to="/mlhoviste" />} />
        <Route path="/vodni-mlha" element={<VodniMlha />} />
        <Route path="/sloupkova-mlzitka" element={<CategoryLanding variant="sloupky" />} />
        <Route path="/mlzne-brany" element={<MlzneBrany />} />
        <Route path="/atelierove-prvky" element={<CategoryLanding variant="atelier" />} />
        <Route path="/rezidencni-mlzeni" element={<RezidencniMlzeni />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/connect" element={<InternalOnly><Connect /></InternalOnly>} />
        <Route path="/vyvoj-systemu" element={<LegacyRedirect to="/admin?tab=development" />} />
        <Route path="/produkt/tepee-vodni-mlha" element={<LegacyRedirect to="/produkt/teepee" />} />
        <Route path="/produkt/teepee-vodni-mlha" element={<LegacyRedirect to="/produkt/teepee" />} />
        <Route path="/produkt/steblo-gate" element={<LegacyRedirect to="/produkt/mlzna-brana-steblo" />} />
        <Route path="/produkt/linea-gate" element={<LegacyRedirect to="/produkt/linea-CE-gate" />} />
        <Route path="/produkt/mrak" element={<LegacyRedirect to="/produkt/mlzny-mrak-1414" />} />
        <Route path="/produkt/mlzitko-mrak" element={<LegacyRedirect to="/produkt/mlzny-mrak-1414" />} />
        <Route path="/produkt/gate70" element={<LegacyRedirect to="/produkt/mlzna-brana-gate" />} />
        <Route path="/produkt/linea-solo" element={<LegacyRedirect to="/produkt/Linea-ce" />} />
        <Route caseSensitive path="/produkt/linea-ce" element={<LegacyRedirect to="/produkt/Linea-ce" />} />
        <Route path="/produkt/brana-bendy" element={<LegacyRedirect to="/produkt/mlzna-brana-steblo" />} />
        <Route path="/produkt/:slug" element={<ProduktDetail />} />
        <Route path="/produkt2/:slug" element={<ProduktDetail />} />
        <Route path="/search-analytics" element={<InternalOnly><SearchAnalytics /></InternalOnly>} />
        <Route path="/klientska-sekce" element={<LegacyRedirect to="/kontakt" />} />
        <Route path="/muj-projekt" element={<LegacyRedirect to="/kontakt" />} />
        <Route path="/klient" element={<LegacyRedirect to="/kontakt" />} />
        <Route path="/klient-prihlaseni" element={<LegacyRedirect to="/kontakt" />} />
        <Route path="/poradce" element={<Poradce />} />
        <Route path="/ai-vizualizace" element={<LegacyRedirect to="/poptavka" />} />
        <Route path="/ar/bendy-single" element={<InternalOnly><BendyARPrototype /></InternalOnly>} />
        <Route path="/ar/gate" element={<InternalOnly><GateARPrototype /></InternalOnly>} />
        <Route path="/kalkulacka" element={<Kalkulacka />} />
        <Route path="/o-nas" element={<ONas />} />
        <Route path="/reference" element={<Reference />} />
        <Route path="/realizace" element={<LegacyRedirect to="/reference" />} />
        <Route path="/reference/mlzitka-pro-zoo-praha" element={<ReferenceDetail fixedId="6a42491409abbf575447aaeb" />} />
        <Route path="/reference/ochlazovani-v-zoo-praha" element={<ReferenceDetail fixedId="6a60d9d9702abda4e28159d3" />} />
        <Route path="/reference/mlzitko-mrak-materska-skola-siskova" element={<ReferenceDetail fixedId="6a480e05664f948152611f5f" />} />
        <Route path="/reference/mlzitko-aura-domov-palata-praha-5" element={<ReferenceDetail fixedId="6a480c0da87022c6c9559115" />} />
        <Route path="/reference/mlzitko-mrak-soukroma-zahrada" element={<ReferenceDetail fixedId="6a72947ef1579cba611a2f6b" />} />
        <Route path="/reference/bendy-jicinske-namesti" element={<ReferenceDetail fixedId="6a71d1ff57598752eed27bfb" />} />
        <Route path="/reference/bendy-linea-rodinna-zahrada" element={<ReferenceDetail fixedId="6a9fdf2f153be3ee13d70207" />} />
        <Route path="/reference/mestska-mlzna-brana-gate" element={<ReferenceDetail fixedId="6a6b8d1d553d8991f46cd6a3" />} />
        <Route path="/reference/mesto-polna-mlzitko-mrkev" element={<ReferenceDetail fixedId="6a450e035aef0b45b2a8728f" />} />
        <Route path="/reference/bendy-nemojov" element={<ReferenceDetail fixedId="6ac7164f1b394c252d836779" />} />
        <Route path="/reference/teepee-nove-mesto-na-morave" element={<ReferenceDetail fixedId="6ac7164f1b394c252d83677a" />} />
        <Route path="/reference/6a42491409abbf575447aaeb" element={<LegacyRedirect to="/reference/mlzitka-pro-zoo-praha" />} />
        <Route path="/reference/6a60d9d9702abda4e28159d3" element={<LegacyRedirect to="/reference/ochlazovani-v-zoo-praha" />} />
        <Route path="/reference/:id" element={<ReferenceDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/zazimovani-mlzitek" element={<ZazimovaniMlzitekClanek />} />
        {mistGuides.map(guide => (
          <Route key={guide.slug} path={`/blog/${guide.slug}`} element={<MlhaVeVetru guide={guide} />} />
        ))}
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/poptavka" element={<Poptavka />} />
        <Route path="/zadost-o-podklady" element={<ZadostOPodklady />} />
        <Route path="/ppc/mlzitka-pro-mesta-obce" element={<PpcLanding variant="mesta" />} />
        <Route path="/ppc/mlzitka-namesti-parky" element={<PpcLanding variant="parky" />} />
        <Route path="/ppc/chytra-mlzitka" element={<PpcLanding variant="smart" />} />
        <Route path="/ppc/chytry-ventil-automatizace" element={<PpcLanding variant="ventil" />} />
        <Route path="/dekujeme" element={<Dekujeme />} />
        <Route path="/p/:slug" element={<CustomPageView />} />
        <Route path="/podpora" element={<Podpora />} />
        <Route path="/uprava-vody" element={<UpravaVody />} />
        <Route path="/mestske-ochlazovani-verejneho-prostoru" element={<MestskeOchlazovani />} />
        <Route path="/mlzitka-pro-sportoviste" element={<SeoPublicSpace variant="sport" />} />
        <Route path="/mlzitka-mestsky-mobiliar" element={<SeoPublicSpace variant="furniture" />} />
        <Route path="/mlzitka-pro-mesta-obce" element={<MestaObce />} />
        <Route path="/kategorie/mesta-obce" element={<LegacyRedirect to="/mlzitka-pro-mesta-obce" />} />
        <Route path="/kategorie/parky-hriste" element={<ParkyHriste />} />
        <Route path="/parky" element={<LegacyRedirect to="/kategorie/parky-hriste" />} />
        <Route path="/parky-a-hriste" element={<LegacyRedirect to="/kategorie/parky-hriste" />} />
        <Route path="/kategorie/koupaliste" element={<Koupaliste />} />
        <Route path="/kategorie/architekti" element={<Architekti />} />
        <Route path="/kategorie/komercni" element={<Komercni />} />
        <Route path="/kategorie/eventy" element={<Eventy />} />
        <Route path="/kategorie/outdoor-zahrady" element={<Outdoor />} />
        <Route path="/kategorie/art-instalace" element={<Art />} />
        <Route path="/kategorie/skoly-skolky-deti" element={<Deti />} />
        <Route path="/kategorie/:categorySlug" element={<UseCaseCategory />} />
        <Route path="/gdpr" element={<Gdpr />} />
        <Route path="/gate70" element={<LegacyRedirect to="/produkt/mlzna-brana-gate" />} />
        <Route path="/faq" element={<LegacyRedirect to="/podpora#caste-dotazy" />} />
        <Route path="/technologie" element={<LegacyRedirect to="/jak-to-funguje" />} />
        <Route path="/vyhody" element={<Vyhody />} />
        <Route path="/ke-stazeni" element={<KeStazeni />} />
        <Route path="/ochrana-zdravi" element={<OchranaZdravi />} />
        <Route path="/servis-udrzba" element={<ServisUdrzba />} />
        <Route path="/vraceni-zbozi" element={<VraceniZbozi />} />
        <Route path="/chytra-mlzidla" element={<LegacyRedirect to="/smart-ovladani" />} />
        <Route path="/katalog" element={<LegacyRedirect to="/katalog-mlzitek" />} />
        <Route path="/smart-ovladani" element={<SmartOvladani />} />
        <Route path="/chytre-reseni-pro-prostor" element={<ChytreReseniProProstor />} />
        <Route path="/udrzitelnost" element={<Udrzitelnost />} />
        <Route path="/partnerstvi" element={<Partnerstvi />} />
        <Route path="/spoluprace" element={<LegacyRedirect to="/partnerstvi" />} />
        <Route path="/manualy" element={<LegacyRedirect to="/ke-stazeni" />} />
        <Route path="/obchodni-podminky" element={<ObchodniPodminky />} />
        <Route path="/obchodni-nabidky" element={<ObchodniNabidky />} />
        <Route path="/obrazove-nabidky" element={<ObrazoveNabidky />} />
        <Route path="/pronajem" element={<Pronajem />} />
        <Route path="/mobilni-mlzitka" element={<MobilniMlzitkaProdej />} />
        <Route path="/mobilni-mlzitka-prodej" element={<LegacyRedirect to="/mobilni-mlzitka" />} />
        <Route path="/prezentace/mlzici-prostor-vysledky" element={<PrezentaceMlziciProstor />} />
        <Route path="/mlzitko" element={<Mlzitko />} />
        <Route path="/linea" element={<Linea />} />
        <Route path="/home2026" element={<LegacyRedirect to="/" />} />
        <Route path="/domu" element={<LegacyRedirect to="/" />} />
        <Route path="/hello-world" element={<LegacyRedirect to="/" />} />
        <Route path="/category/uncategorized" element={<LegacyRedirect to="/blog" />} />
        <Route path="/product-category/vodni-mlzitka" element={<LegacyRedirect to="/katalog-mlzitek" />} />
        <Route path="/mlzici-brany" element={<LegacyRedirect to="/mlzne-brany" />} />
        <Route path="/terms-privacy" element={<LegacyRedirect to="/gdpr" />} />
      </Route>
      <Route path="/mlzidla" element={<LegacyRedirect to="/katalog-mlzitek" />} />
      <Route path="/mlzidla/produkt/:id" element={<LegacyRedirect to="/katalog-mlzitek" />} />
      <Route path="/aplikace" element={<LegacyRedirect to="/kontakt" />} />
      <Route path="/login" element={<LegacyRedirect to="/kontakt" />} />
      <Route path="/register" element={<LegacyRedirect to="/kontakt" />} />
      <Route path="/forgot-password" element={<LegacyRedirect to="/kontakt" />} />
      <Route path="/reset-password" element={<LegacyRedirect to="/kontakt" />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-logout" element={<AdminLogout />} />
      <Route path="/admin-forgot-password" element={<AdminForgotPassword />} />
      <Route path="/oauth/consent" element={<OAuthConsent />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <RouteMotion />
          <AnalyticsRouteTracker />
          <AuthenticatedApp />
          <PrivateSeoGuard />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
