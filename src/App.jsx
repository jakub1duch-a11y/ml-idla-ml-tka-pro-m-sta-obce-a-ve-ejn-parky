import { Toaster } from "@/components/ui/toaster";
import { lazy, Suspense } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes, Navigate, useParams, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import RouteMotion from './components/RouteMotion';
import AnalyticsRouteTracker from '@/components/common/AnalyticsRouteTracker';
import BrandLoadingContent from '@/components/common/BrandLoadingContent';
import Mlzitko from '@/pages/Mlzitko';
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
import SearchAnalytics from '@/pages/SearchAnalytics';

// R26: legacy secondary Ads bootstrap is not imported globally; verify its account/actions before re-enabling.
import Poradce from '@/pages/Poradce';
import PruvodceVyberem from '@/pages/PruvodceVyberem';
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
import SmartOvladani from '@/pages/SmartOvladani';
import ChytreReseniProProstor from '@/pages/ChytreReseniProProstor';
import PpcLanding from '@/pages/PpcLanding';
import Udrzitelnost from '@/pages/Udrzitelnost';
import Partnerstvi from '@/pages/Partnerstvi';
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
import PrezentaceMlziciProstor from '@/pages/PrezentaceMlziciProstor';
import GateARPrototype from '@/pages/GateARPrototype';
import OAuthConsent from '@/pages/OAuthConsent';
import {
  LocalizedEnHome,
  LocalizedDeHome,
  LocalizedPlHome,
  LocalizedSkHome,
  LocalizedItHome,
  LocalizedEnCatalog,
  LocalizedDeCatalog,
  LocalizedPlCatalog,
  LocalizedSkCatalog,
  LocalizedItCatalog,
  LocalizedEnCity,
  LocalizedDeCity,
  LocalizedPlCity,
  LocalizedSkCity,
  LocalizedItCity,
  LocalizedEnGarden,
  LocalizedDeGarden,
  LocalizedPlGarden,
  LocalizedSkGarden,
  LocalizedItGarden,
  LocalizedEnCustom,
  LocalizedDeCustom,
  LocalizedPlCustom,
  LocalizedSkCustom,
  LocalizedItCustom,
  LocalizedEnTechnology,
  LocalizedDeTechnology,
  LocalizedPlTechnology,
  LocalizedSkTechnology,
  LocalizedItTechnology,
  LocalizedEnSmart,
  LocalizedDeSmart,
  LocalizedPlSmart,
  LocalizedSkSmart,
  LocalizedItSmart,
  LocalizedEnReferences,
  LocalizedDeReferences,
  LocalizedPlReferences,
  LocalizedSkReferences,
  LocalizedItReferences,
  LocalizedEnContact,
  LocalizedDeContact,
  LocalizedPlContact,
  LocalizedSkContact,
  LocalizedItContact,
  LocalizedEnInquiry,
  LocalizedDeInquiry,
  LocalizedPlInquiry,
  LocalizedSkInquiry,
  LocalizedItInquiry,
  LocalizedEnAbout,
  LocalizedDeAbout,
  LocalizedPlAbout,
  LocalizedSkAbout,
  LocalizedItAbout,
  LocalizedEnFaq,
  LocalizedDeFaq,
  LocalizedPlFaq,
  LocalizedSkFaq,
  LocalizedItFaq,
} from '@/pages/LocalizedRoutes';

// Keep the AR viewer and its WASM decoder out of the public homepage bundle.
const BendyARPrototype = lazy(() => import('@/pages/BendyARPrototype'));

function PreserveLegacyRedirect({ to }) {
  const location = useLocation();
  return <Navigate to={{ pathname: to, search: location.search, hash: location.hash }} replace />;
}

function RedirectLegacyProduct() {
  const { slug } = useParams();
  return <PreserveLegacyRedirect to={slug ? `/produkt/${encodeURIComponent(slug)}` : '/katalog-mlzitek'} />;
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
        {/* Literal paths are discoverable by the Base44 SEO route scanner; mappings are checked against ROUTE_MAP. */}
        <Route path="/en" element={<LocalizedEnHome />} />
        <Route path="/de" element={<LocalizedDeHome />} />
        <Route path="/pl" element={<LocalizedPlHome />} />
        <Route path="/sk" element={<LocalizedSkHome />} />
        <Route path="/it" element={<LocalizedItHome />} />
        <Route path="/en/misting-systems" element={<LocalizedEnCatalog />} />
        <Route path="/de/nebelanlagen" element={<LocalizedDeCatalog />} />
        <Route path="/pl/systemy-mglowe" element={<LocalizedPlCatalog />} />
        <Route path="/sk/hmlove-systemy" element={<LocalizedSkCatalog />} />
        <Route path="/it/sistemi-nebulizzazione" element={<LocalizedItCatalog />} />
        <Route path="/en/urban-misting" element={<LocalizedEnCity />} />
        <Route path="/de/stadtnebel" element={<LocalizedDeCity />} />
        <Route path="/pl/systemy-mglowe-dla-miast" element={<LocalizedPlCity />} />
        <Route path="/sk/hmlove-systemy-pre-mesta" element={<LocalizedSkCity />} />
        <Route path="/it/nebulizzazione-urbana" element={<LocalizedItCity />} />
        <Route path="/en/garden-misting" element={<LocalizedEnGarden />} />
        <Route path="/de/gartennebel" element={<LocalizedDeGarden />} />
        <Route path="/pl/mgla-wodna-do-ogrodu" element={<LocalizedPlGarden />} />
        <Route path="/sk/hmlove-systemy-do-zahrady" element={<LocalizedSkGarden />} />
        <Route path="/it/nebulizzazione-giardino" element={<LocalizedItGarden />} />
        <Route path="/en/custom-misting" element={<LocalizedEnCustom />} />
        <Route path="/de/sonderanfertigung" element={<LocalizedDeCustom />} />
        <Route path="/pl/systemy-mglowe-na-zamowienie" element={<LocalizedPlCustom />} />
        <Route path="/sk/hmlove-systemy-na-mieru" element={<LocalizedSkCustom />} />
        <Route path="/it/nebulizzazione-su-misura" element={<LocalizedItCustom />} />
        <Route path="/en/how-it-works" element={<LocalizedEnTechnology />} />
        <Route path="/de/funktionsweise" element={<LocalizedDeTechnology />} />
        <Route path="/pl/jak-dziala-mgla-wodna" element={<LocalizedPlTechnology />} />
        <Route path="/sk/ako-funguje-vodna-hmla" element={<LocalizedSkTechnology />} />
        <Route path="/it/come-funziona" element={<LocalizedItTechnology />} />
        <Route path="/en/smart-control" element={<LocalizedEnSmart />} />
        <Route path="/de/smart-steuerung" element={<LocalizedDeSmart />} />
        <Route path="/pl/inteligentne-sterowanie" element={<LocalizedPlSmart />} />
        <Route path="/sk/smart-riadenie" element={<LocalizedSkSmart />} />
        <Route path="/it/controllo-smart" element={<LocalizedItSmart />} />
        <Route path="/en/projects" element={<LocalizedEnReferences />} />
        <Route path="/de/referenzen" element={<LocalizedDeReferences />} />
        <Route path="/pl/realizacje" element={<LocalizedPlReferences />} />
        <Route path="/sk/realizacie" element={<LocalizedSkReferences />} />
        <Route path="/it/progetti" element={<LocalizedItReferences />} />
        <Route path="/en/contact" element={<LocalizedEnContact />} />
        <Route path="/de/kontakt" element={<LocalizedDeContact />} />
        <Route path="/pl/kontakt" element={<LocalizedPlContact />} />
        <Route path="/sk/kontakt" element={<LocalizedSkContact />} />
        <Route path="/it/contatti" element={<LocalizedItContact />} />
        <Route path="/en/quote" element={<LocalizedEnInquiry />} />
        <Route path="/de/anfrage" element={<LocalizedDeInquiry />} />
        <Route path="/pl/wycena" element={<LocalizedPlInquiry />} />
        <Route path="/sk/cenova-ponuka" element={<LocalizedSkInquiry />} />
        <Route path="/it/preventivo" element={<LocalizedItInquiry />} />
        <Route path="/en/about" element={<LocalizedEnAbout />} />
        <Route path="/de/ueber-uns" element={<LocalizedDeAbout />} />
        <Route path="/pl/o-nas" element={<LocalizedPlAbout />} />
        <Route path="/sk/o-nas" element={<LocalizedSkAbout />} />
        <Route path="/it/chi-siamo" element={<LocalizedItAbout />} />
        <Route path="/en/faq" element={<LocalizedEnFaq />} />
        <Route path="/de/faq" element={<LocalizedDeFaq />} />
        <Route path="/pl/faq" element={<LocalizedPlFaq />} />
        <Route path="/sk/faq" element={<LocalizedSkFaq />} />
        <Route path="/it/faq" element={<LocalizedItFaq />} />
        <Route path="/" element={<Home />} />
        <Route path="/katalog-mlzitek" element={<Kolekce />} />
        <Route path="/mlzidla-mlzitka" element={<Navigate to="/katalog-mlzitek" replace />} />
        <Route path="/katalog" element={<Navigate to="/katalog-mlzitek" replace />} />
        <Route path="/mestske-mlzitka" element={<CollectionDetail forcedCollection="city" canonicalPath="/mestske-mlzitka" />} />
        <Route path="/kolekce/city" element={<Navigate to="/mestske-mlzitka" replace />} />
        <Route path="/zahradni-mlzitka" element={<CollectionDetail forcedCollection="garden" canonicalPath="/zahradni-mlzitka" />} />
        <Route path="/kolekce/garden" element={<Navigate to="/zahradni-mlzitka" replace />} />
        <Route path="/zakazkova-mlzitka" element={<CollectionDetail forcedCollection="art" canonicalPath="/zakazkova-mlzitka" />} />
        <Route path="/kolekce/art" element={<Navigate to="/zakazkova-mlzitka" replace />} />
        <Route path="/kolekce/:collection" element={<CollectionDetail />} />
        <Route path="/brand-identity" element={<BrandIdentity />} />
        <Route path="/jak-to-funguje" element={<Technologie />} />
        <Route path="/technologie" element={<Navigate to="/jak-to-funguje" replace />} />
        <Route path="/planovani-projektu" element={<ProjectPlanning />} />
        <Route path="/mlha-ve-vetru" element={<MistLab />} />
        <Route path="/obrazove-navody" element={<VisualGuides />} />
        <Route path="/mlhoviste" element={<Mlhoviste />} />
        <Route path="/mlziste" element={<Navigate to="/mlhoviste" replace />} />
        <Route path="/vodni-mlha" element={<VodniMlha />} />
        <Route path="/sloupkova-mlzitka" element={<CategoryLanding variant="sloupky" />} />
        <Route path="/mlzne-brany" element={<MlzneBrany />} />
        <Route path="/mlzici-brany" element={<Navigate to="/mlzne-brany" replace />} />
        <Route path="/atelierove-prvky" element={<CategoryLanding variant="atelier" />} />
        <Route path="/rezidencni-mlzeni" element={<RezidencniMlzeni />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/vyvoj-systemu" element={<Navigate to="/admin?tab=development" replace />} />

        {/* Kanonické a legacy produktové cesty */}
        <Route path="/produkt/tepee-vodni-mlha" element={<PreserveLegacyRedirect to="/produkt/teepee" />} />
        <Route path="/produkt/mrak" element={<PreserveLegacyRedirect to="/produkt/mlzny-mrak-1414" />} />
        <Route path="/produkt/mlzitko-mrak" element={<PreserveLegacyRedirect to="/produkt/mlzny-mrak-1414" />} />
        <Route path="/produkt/gate70" element={<PreserveLegacyRedirect to="/produkt/mlzna-brana-gate" />} />
        <Route path="/gate70" element={<PreserveLegacyRedirect to="/produkt/mlzna-brana-gate" />} />
        <Route path="/produkt/linea-solo" element={<PreserveLegacyRedirect to="/produkt/Linea-ce" />} />
        <Route caseSensitive path="/produkt/linea-ce" element={<PreserveLegacyRedirect to="/produkt/Linea-ce" />} />
        <Route path="/produkt/brana-bendy" element={<PreserveLegacyRedirect to="/produkt/mlzna-brana-steblo" />} />
        <Route path="/produkt/mlzna-spirala" element={<PreserveLegacyRedirect to="/produkt/mlzna-spirála" />} />
        <Route path="/produkt/spirala" element={<PreserveLegacyRedirect to="/produkt/mlzna-spirála" />} />
        <Route path="/produkt/:slug" element={<ProduktDetail />} />
        <Route path="/produkt2/:slug" element={<RedirectLegacyProduct />} />

        <Route path="/search-analytics" element={<SearchAnalytics />} />
        <Route path="/klientska-sekce" element={<Navigate to="/kontakt" replace />} />
        <Route path="/muj-projekt" element={<Navigate to="/kontakt" replace />} />
        <Route path="/klient" element={<Navigate to="/kontakt" replace />} />
        <Route path="/klient-prihlaseni" element={<Navigate to="/kontakt" replace />} />
        <Route path="/poradce" element={<Poradce />} />
        <Route path="/pruvodce-vyberem" element={<PruvodceVyberem />} />
        <Route path="/ai-vizualizace" element={<Navigate to="/poptavka" replace />} />
        <Route path="/ar/bendy-single" element={<Suspense fallback={<div role="status" className="min-h-[65vh] flex items-center justify-center">Načítám 3D náhled…</div>}><BendyARPrototype /></Suspense>} />
        <Route path="/ar/gate" element={<GateARPrototype />} />
        <Route path="/kalkulacka" element={<Kalkulacka />} />
        <Route path="/o-nas" element={<ONas />} />

        {/* Reference a jejich čitelné kanonické URL */}
        <Route path="/reference" element={<Reference />} />
        <Route path="/realizace" element={<Navigate to="/reference" replace />} />
        <Route path="/reference/mlzitka-pro-zoo-praha" element={<Navigate to="/blog/zoo-praha-mlzitka-sest-nerezovych-soch" replace />} />
        <Route path="/reference/mlzitko-mrak-materska-skola-siskova" element={<ReferenceDetail fixedId="6a480e05664f948152611f5f" />} />
        <Route path="/reference/mlzitko-aura-domov-palata-praha-5" element={<ReferenceDetail fixedId="6a480c0da87022c6c9559115" />} />
        <Route path="/reference/mlzitko-mrak-soukroma-zahrada" element={<ReferenceDetail fixedId="6a72947ef1579cba611a2f6b" />} />
        <Route path="/reference/bendy-jicinske-namesti" element={<ReferenceDetail fixedId="6a71d1ff57598752eed27bfb" />} />
        <Route path="/reference/bendy-linea-rodinna-zahrada" element={<ReferenceDetail fixedId="6a9fdf2f153be3ee13d70207" />} />
        <Route path="/reference/mestska-mlzna-brana-gate" element={<ReferenceDetail fixedId="6a6b8d1d553d8991f46cd6a3" />} />
        <Route path="/reference/mesto-polna-mlzitko-mrkev" element={<ReferenceDetail fixedId="6a450e035aef0b45b2a8728f" />} />
        <Route path="/reference/bendy-nemojov" element={<ReferenceDetail fixedId="6ac7164f1b394c252d836779" />} />
        <Route path="/reference/teepee-nove-mesto-na-morave" element={<ReferenceDetail fixedId="6ac7164f1b394c252d83677a" />} />
        <Route path="/reference/6a42491409abbf575447aaeb" element={<Navigate to="/blog/zoo-praha-mlzitka-sest-nerezovych-soch" replace />} />
        <Route path="/reference/6a60d9d9702abda4e28159d3" element={<Navigate to="/blog/zoo-praha-mlzitka-sest-nerezovych-soch" replace />} />
        <Route path="/reference/6a480e05664f948152611f5f" element={<Navigate to="/reference/mlzitko-mrak-materska-skola-siskova" replace />} />
        <Route path="/reference/6a480c0da87022c6c9559115" element={<Navigate to="/reference/mlzitko-aura-domov-palata-praha-5" replace />} />
        <Route path="/reference/6a72947ef1579cba611a2f6b" element={<Navigate to="/reference/mlzitko-mrak-soukroma-zahrada" replace />} />
        <Route path="/reference/6a71d1ff57598752eed27bfb" element={<Navigate to="/reference/bendy-jicinske-namesti" replace />} />
        <Route path="/reference/6a9fdf2f153be3ee13d70207" element={<Navigate to="/reference/bendy-linea-rodinna-zahrada" replace />} />
        <Route path="/reference/6a6b8d1d553d8991f46cd6a3" element={<Navigate to="/reference/mestska-mlzna-brana-gate" replace />} />
        <Route path="/reference/6a450e035aef0b45b2a8728f" element={<Navigate to="/reference/mesto-polna-mlzitko-mrkev" replace />} />
        <Route path="/reference/6ac7164f1b394c252d836779" element={<Navigate to="/reference/bendy-nemojov" replace />} />
        <Route path="/reference/6ac7164f1b394c252d83677a" element={<Navigate to="/reference/teepee-nove-mesto-na-morave" replace />} />
        <Route path="/reference/:id" element={<ReferenceDetail />} />

        {/* Blog a interaktivní články */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/zazimovani-mlzitek" element={<ZazimovaniMlzitekClanek />} />
        {mistGuides.map((guide) => (
          <Route key={guide.slug} path={`/blog/${guide.slug}`} element={<MlhaVeVetru guide={guide} />} />
        ))}
        <Route path="/blog/:slug" element={<BlogDetail />} />

        <Route path="/poptavka" element={<Poptavka />} />
        <Route path="/navrh-do-prostoru" element={<Poptavka key="space-proposal" story />} />
        <Route path="/zadost-o-podklady" element={<ZadostOPodklady />} />
        <Route path="/ppc/mlzitka-pro-mesta-obce" element={<PpcLanding variant="mesta" />} />
        <Route path="/ppc/mlzitka-namesti-parky" element={<PpcLanding variant="parky" />} />
        <Route path="/ppc/chytra-mlzitka" element={<PpcLanding variant="smart" />} />
        <Route path="/ppc/chytry-ventil-automatizace" element={<PpcLanding variant="ventil" />} />
        <Route path="/dekujeme" element={<Dekujeme />} />
        <Route path="/p/:slug" element={<CustomPageView />} />
        <Route path="/podpora" element={<Podpora />} />
        <Route path="/faq" element={<Navigate to="/podpora#caste-dotazy" replace />} />
        <Route path="/uprava-vody" element={<UpravaVody />} />
        <Route path="/mestske-ochlazovani-verejneho-prostoru" element={<MestskeOchlazovani />} />
        <Route path="/mlzitka-pro-sportoviste" element={<SeoPublicSpace variant="sport" />} />
        <Route path="/mlzitka-mestsky-mobiliar" element={<SeoPublicSpace variant="furniture" />} />

        {/* Kategorie podle typu prostoru */}
        <Route path="/mlzitka-pro-mesta-obce" element={<MestaObce />} />
        <Route path="/kategorie/mesta-obce" element={<Navigate to="/mlzitka-pro-mesta-obce" replace />} />
        <Route path="/kategorie/parky-hriste" element={<ParkyHriste />} />
        <Route path="/parky" element={<Navigate to="/kategorie/parky-hriste" replace />} />
        <Route path="/parky-a-hriste" element={<Navigate to="/kategorie/parky-hriste" replace />} />
        <Route path="/kategorie/koupaliste" element={<Koupaliste />} />
        <Route path="/kategorie/architekti" element={<Architekti />} />
        <Route path="/kategorie/komercni" element={<Komercni />} />
        <Route path="/kategorie/eventy" element={<Eventy />} />
        <Route path="/kategorie/outdoor-zahrady" element={<Outdoor />} />
        <Route path="/kategorie/art-instalace" element={<Art />} />
        <Route path="/kategorie/skoly-skolky-deti" element={<Deti />} />
        <Route path="/kategorie/:categorySlug" element={<UseCaseCategory />} />

        {/* Odborné, servisní a právní podstránky */}
        <Route path="/gdpr" element={<Gdpr />} />
        <Route path="/terms-privacy" element={<Navigate to="/gdpr" replace />} />
        <Route path="/vyhody" element={<Vyhody />} />
        <Route path="/ke-stazeni" element={<KeStazeni />} />
        <Route path="/manualy" element={<Navigate to="/ke-stazeni" replace />} />
        <Route path="/ochrana-zdravi" element={<OchranaZdravi />} />
        <Route path="/servis-udrzba" element={<ServisUdrzba />} />
        <Route path="/vraceni-zbozi" element={<VraceniZbozi />} />
        <Route path="/smart-ovladani" element={<SmartOvladani />} />
        <Route path="/chytra-mlzidla" element={<Navigate to="/smart-ovladani" replace />} />
        <Route path="/chytre-reseni-pro-prostor" element={<ChytreReseniProProstor />} />
        <Route path="/udrzitelnost" element={<Udrzitelnost />} />
        <Route path="/partnerstvi" element={<Partnerstvi />} />
        <Route path="/spoluprace" element={<Navigate to="/partnerstvi" replace />} />
        <Route path="/obchodni-podminky" element={<ObchodniPodminky />} />
        <Route path="/obchodni-nabidky" element={<ObchodniNabidky />} />
        <Route path="/obrazove-nabidky" element={<ObrazoveNabidky />} />
        <Route path="/pronajem" element={<Pronajem />} />
        <Route path="/mobilni-mlzitka" element={<MobilniMlzitkaProdej />} />
        <Route path="/mobilni-mlzitka-prodej" element={<Navigate to="/mobilni-mlzitka" replace />} />
        <Route path="/prezentace/mlzici-prostor-vysledky" element={<PrezentaceMlziciProstor />} />
        <Route path="/mlzitko" element={<Mlzitko />} />
        <Route path="/linea" element={<Linea />} />

        {/* Staré WordPress / legacy přesměrování */}
        <Route path="/domu" element={<Navigate to="/" replace />} />
        <Route path="/hello-world" element={<Navigate to="/" replace />} />
        <Route path="/category/uncategorized" element={<Navigate to="/blog" replace />} />
        <Route path="/product-category/vodni-mlzitka" element={<Navigate to="/katalog-mlzitek" replace />} />
        <Route path="/mlzidla" element={<Navigate to="/katalog-mlzitek" replace />} />
        <Route path="/mlzidla/produkt/:id" element={<Navigate to="/katalog-mlzitek" replace />} />
        <Route path="/aplikace" element={<Navigate to="/kontakt" replace />} />
        <Route path="/login" element={<Navigate to="/kontakt" replace />} />
        <Route path="/register" element={<Navigate to="/kontakt" replace />} />
        <Route path="/forgot-password" element={<Navigate to="/kontakt" replace />} />
        <Route path="/reset-password" element={<Navigate to="/kontakt" replace />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>

      <Route path="/admin" element={<Admin />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-logout" element={<AdminLogout />} />
      <Route path="/admin-forgot-password" element={<AdminForgotPassword />} />
      <Route path="/oauth/consent" element={<OAuthConsent />} />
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
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;