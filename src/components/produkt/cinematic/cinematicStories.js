// Pilot R29: filmový příběh jen pro LINEA a TEEPEE. Pouze existující snímky a údaje z katalogu;
// žádná nová geometrie. Popisky říkají, co je vizualizace, studiový snímek a skutečný záběr.
import { JICIN_WIDE, TEEPEE_WIDE, GARDEN_WIDE, LINEA_DETAIL, TEEPEE_PORTRAIT } from '@/lib/verifiedProductMotion';
const M = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const F = 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/';

const LINEA_SCENE = LINEA_DETAIL.wide;
const LINEA_STUDIO = M + '6b2343180_lineasloupovemlzitko.png';
const TEEPEE_REAL = 'Skutečný záběr · Nové Město na Moravě';

const STEBLO_FILM = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/d7aba6ef718d90a865ef7ac3ad0ead0b_MLZIDLA_WEB_Hero_Loop_Desktop_16x9_10s_Tichy_R04_NAVRH.webm';
const STEBLO_POSTER = M + 'd4c0d1f2ec7980787f1752b89275e627_MLZIDLA_WEB_Clanek_Animace_Smer_Vetru_16x9_R04_NAVRH_1_.jpg';
const STEBLO_CATALOG = '/media/optimized/486dbd1bb_mlzitko-steblo-katalog2.webp';
const R02 = (name) => ({ video: `/media/reference-videos/r02/${name}.mp4`, image: `/media/reference-stills/r02/${name}.webp` });

// Doporučené pokračování pod stránkou produktu.
export const CINEMATIC_RELATED = {
  'mlzitko-steblo': [{ to: '/mlha-ve-vetru', label: 'Vyzkoušet simulátor mlhy' }],
  'mlzitko-mrak': [{ to: '/produkt/mlzny-mrak-1414', label: 'MRAK 1414' }, { to: '/mlha-ve-vetru', label: 'Mlha ve větru' }],
  'mlzny-mrak-1414': [{ to: '/produkt/mlzitko-mrak', label: 'Další provedení MRAK' }],
  'mlzitko-bendy': [
    { to: '/produkt/linea-mlzitko', label: 'Rovný sloup LINEA' },
    { to: '/mlha-ve-vetru', label: 'Mlha ve větru a simulátor' },
  ],
};

export const CINEMATIC_STORIES = {
  'aura-mlzitko': [
    { layout:'split', tone:'day', image: M + '79ce3655b_AURA700.jpg', ratio:'4/5', origin:'50% 42%', from:1, to:1.08, alt:'AURA 700 – zdrojový produktový snímek kruhového mlžítka', caption:'AURA 700 · produktový náhled' },
    { layout:'split', tone:'steel', video:'/media/optimized/feff82d99_Aura-mlzitko-video-01.webm', image:M+'3659b34c251c38ea35dd254bff878177_feff82d99_Aura-mlzitko-video-01.webp', ratio:'16/9', origin:'50% 50%', from:1, to:1.12, alt:'Detail kruhové části AURA při mlžení', caption:'AURA · záběr z provozu', kicker:'Proudění', title:'Jemná mlha nad posezením.', text:'Kruhová forma vytváří lehký vizuální prvek. Nastavení mlžení přizpůsobíme podmínkám terasy či zahrady.', cta:'Vybrat provedení', link:{to:'/mlha-ve-vetru',label:'Vyzkoušet simulátor mlhy'} },
  ],
  'ostrev-city': [
    { layout:'split', tone:'steel', image:M+'aa333bba433b3ad03e2b349c45330eaa_30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webp', video:'/media/optimized/30dac59df_Mlzitkaostev-zivaukazkamlznystrom.webm', ratio:'9/16', origin:'50% 42%', from:1, to:1.08, alt:'OSTŘEV – skutečná dílenská ukázka mlžného stromu', caption:'Ukázka v dílně HolmTec' },
    { layout:'split', tone:'day', image:M+'a73c100e9_generated_image.png', ratio:'4/5', origin:'50% 50%', from:1, to:1.1, alt:'Návrhové řešení mlžného stromu OSTŘEV v parku', caption:'Návrhové řešení · provedení dle projektu', kicker:'Místo', title:'Mlžný strom u pěší trasy.', text:'Umístění prvku plánujeme s ohledem na průchod návštěvníků, zeleň a přívod vody.', cta:'Vybrat provedení', link:{to:'/kategorie/parky-hriste',label:'Řešení pro parky'} },
  ],
  // R33 – STÉBLO: Radkem dodaný film je názorná simulace, nikoliv výrobní model či skutečná instalace.
  'mlzitko-steblo': [
    { layout: 'full', mobileContain: true, video: STEBLO_FILM, image: STEBLO_POSTER, origin: '39% 50%', from: 1, to: 1.09, alt: 'Filmová ukázka principu mlžení STÉBLO v parku', caption: 'Ilustrační film principu mlžení, konfigurace dle technických údajů' },
    { layout: 'split', tone: 'steel', image: STEBLO_CATALOG, ratio: '1/1', origin: '46% 28%', from: 1, to: 1.25, alt: 'Katalogový pohled na obloukový tvar STÉBLO', caption: 'Katalogové provedení', kicker: 'Tvar', title: 'Nerezová linie v prostoru.', text: 'Jemný oblouk se přirozeně začlení podél pěší cesty, do parku nebo na náměstí. Konkrétní výšku a rozložení trysek určuje zvolená varianta.' },
    { layout: 'split', tone: 'day', video: STEBLO_FILM, image: STEBLO_POSTER, ratio: '16/9', origin: '40% 50%', from: 1, to: 1.1, caption: 'Ilustrační simulace, konfigurace dle technických údajů', alt: 'Ukázka proudění vodní mlhy kolem STÉBLO', kicker: 'Proudění', title: 'Osvěžení podél cesty.', text: 'Vyzkoušejte, jak vítr mění chování mlhy a co dělá intervalové řízení. Pro konkrétní místo navrhneme vhodnou sestavu.', cta: 'Vybrat provedení', link: {to: '/mlha-ve-vetru', label: 'Vyzkoušet simulátor'} },
  ],
  // R33 – MRAK: doložené filmy a postery z existujícího referenčního archivu, bez záměny lokality.
  'mlzitko-mrak': [
    { layout: 'split', tone: 'day', ...R02('siskova-zahrada'), ratio: '9/16', origin: '50% 45%', from: 1, to: 1.08, alt: 'MRAK v provozu na zahradě mateřské školy Šiškova', caption: 'MŠ Šiškova · realizace' },
    { layout: 'split', tone: 'steel', image: '/media/reference-stills/r02/siskova-confirmed.webp', ratio: '4/5', origin: '50% 50%', from: 1, to: 1.12, alt: 'Mlžítko MRAK ve školní zahradě', caption: 'MŠ Šiškova · realizace', kicker: 'Místo', title: 'Osvěžení ve školní zahradě.', text: 'Vodní mlha se stává součástí venkovního prostoru. Vhodné umístění, provoz a bezpečnost je nutné řešit podle konkrétní zahrady.', link: {to:'/reference/mlzitko-mrak-materska-skola-siskova',label:'Prohlédnout realizaci'} },
    { layout: 'split', tone: 'dusk', ...R02('siskova-detail'), ratio: '9/16', origin: '48% 45%', from: 1, to: 1.12, alt: 'Detail vodní mlhy u nerezového mlžítka MRAK', caption: 'MŠ Šiškova · provoz', kicker: 'Provoz', title: 'Jemný oblak v pohybu.', text: 'Směr a intenzita mlhy závisí na prostředí a nastavení provozu. Při návrhu ověříme přívod vody i možnosti řízení.', cta:'Vybrat provedení', link: {to:'/mlha-ve-vetru',label:'Jak se mlha chová ve větru'} },
  ],
  'mlzny-mrak-1414': [
    { layout:'split', tone:'dusk', image:M+'293e84159cb485c8c7ea943e39e14797_MLZ_MRAK1414_R18_Celek_4x3_Soumrak_VIZUALIZACE_NAVRH_1_.jpg', ratio:'4/3', origin:'50% 50%', from:1, to:1, alt:'Ilustrační vizualizace mlžítka MRAK 1414 v podvečerní zahradě', caption:'Ilustrační vizualizace – konfigurace dle technických údajů', mrakHero:true },
    { layout:'split', tone:'dusk', ...R02('mrak-1414-celek'), ratio:'9/16', origin:'50% 50%', from:1, to:1.04, alt:'MRAK 1414 v zahradě v podvečerním světle', caption:'Skutečný záběr ze zahrady', kicker:'Skutečné použití', title:'Jemná mlha v zahradě.', text:'MRAK 1414 v provozu mezi zelení. Skutečný záběr zachycuje chování mlhy v konkrétních podmínkách.' },
    { layout:'split', tone:'steel', image:'/media/reference-stills/r02/mrak-related-1.webp', ratio:'3/4', origin:'50% 45%', from:1, to:1.13, alt:'MRAK 1414 v nerezovém provedení', caption:'Skutečný záběr ze zahrady', kicker:'Tvar', title:'Nerezová skulptura mezi zelení.', text:'MRAK 1414 spojuje výrazný tvar s jemným vodním mlžením. Umístění i způsob kotvení ověříme podle konkrétního místa.' },
    { layout:'split', tone:'day', ...R02('mrak-related-zahrada'), ratio:'9/16', origin:'50% 50%', from:1, to:1.1, alt:'Jemná vodní mlha MRAK 1414 v zahradě', caption:'Skutečný záběr ze zahrady', kicker:'Použití', title:'Mlha v zahradě.', text:'Poznejte tvar i chování mlhy z reálného záběru a připravte poptávku pro svůj prostor.', cta:'Vybrat provedení', link:{to:'/reference/mlzitko-mrak-soukroma-zahrada',label:'Prohlédnout realizaci'} },
  ],
  // R30B: BENDY stojí jen na skutečných záběrech z Jičína a Nemojova.
  'mlzitko-bendy': [
<<<<<<< HEAD
    { layout: 'full', video: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/005fb6f0765c4d95471d78879727a96d_bendy-jicin-hero-short.mp4', image: 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/f72bb1c7b22392d49dab2dba486a9282_bendy-jicin-hd.webp', mobileContain: true, origin: '50% 50%', from: 1, to: 1.06, alt: 'Mlžítko BENDY na Valdštejnově náměstí v Jičíně', caption: 'Jičín · Valdštejnovo náměstí' },
    { layout: 'split', tone: 'steel', cut: true, image: M + 'eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp', ratio: '4/5', origin: '36% 26%', from: 1, to: 1.7, alt: 'Nerezový oblouk mlžítka BENDY 60 s tryskou, zahrada v Nemojově', caption: 'Nemojov', kicker: 'Oblouk', title: 'Jeden ohyb z nerezu.', text: 'Plynulý ohyb nerezové trubky určuje charakter každého BENDY. BENDY RADIUS 60 a 76 představují rádiusové varianty. BENDY RAMENO je samostatná konstrukční řada.' },
=======
    { layout: 'full', video: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/005fb6f0765c4d95471d78879727a96d_bendy-jicin-hero-short.mp4', image: 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/f72bb1c7b22392d49dab2dba486a9282_bendy-jicin-hd.webp', desktopVideo:JICIN_WIDE.video, desktopImage:JICIN_WIDE.poster, mobileContain: true, origin: '50% 50%', from: 1, to: 1.06, alt: 'Mlžítko BENDY na Valdštejnově náměstí v Jičíně', caption: 'Jičín · Valdštejnovo náměstí' },
    { layout: 'split', tone: 'steel', cut: true, image: M + 'eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp', ratio: '4/5', origin: '36% 26%', from: 1, to: 1.7, alt: 'Nerezový oblouk mlžítka BENDY 60 s tryskou, zahrada v Nemojově', caption: 'Nemojov', kicker: 'Oblouk', title: 'Jeden ohyb z nerezu.', text: 'Plynulý ohyb nerezové trubky určuje charakter každého BENDY. Zahradní a městské provedení se liší geometrií a možností přizpůsobení ramena konkrétnímu prostoru.' },
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
    { layout: 'split', tone: 'dusk', ...R02('nemojov-slunce'), ratio: '9/16', origin: '50% 35%', from: 1, to: 1.2, alt: 'Jemná mlha z mlžítka BENDY v plném slunci', caption: 'Nemojov', kicker: 'Mlha', title: 'Krátce a jemně.', text: 'Za teplého slunečného počasí a při krátkých intervalech se značná část mlhy odpaří ještě ve vzduchu. Při oblačnosti nebo vyšší vlhkosti může povrch mírně zvlhnout.', link: { to: '/smart-ovladani', label: 'Možnosti řízení' } },
    { layout: 'split', tone: 'day', ...R02('nemojov-vecer'), ratio: '9/16', origin: '50% 50%', from: 1.18, to: 1, alt: 'Mlžítko BENDY ve večerním protisvětle mezi keři', caption: 'Nemojov', kicker: 'Provedení', title: 'Dvě provedení, samostatně i v řadě.', text: 'Zahradní BENDY i městský BENDY lze navrhnout pro různé prostory. Počet trysek, délku ramena a rozmístění stanovíme podle konkrétní bezpečné konfigurace.', cta: 'Vybrat provedení', link: { to: '/reference/bendy-jicinske-namesti', label: 'Realizace v Jičíně' } },
  ],
  'linea-mlzitko': [
    { layout: 'split', tone: 'day', image: LINEA_SCENE, mobileImage:LINEA_DETAIL.mobile, ratio: '16/9', mobileRatio:'9/16', origin: '50% 50%', from: 1, to: 1.03, alt: 'Skutečný detail samostatného nerezového sloupu LINEA v rodinné zahradě', caption: 'Rodinná zahrada · skutečný detail' },
    { layout: 'split', tone: 'steel', image: LINEA_STUDIO, ratio: '3/4', origin: '50% 12%', from: 1, to: 1.5, alt: 'Studiový snímek sloupu LINEA z boku', caption: 'Studiový produktový snímek', kicker: 'Tvar', title: 'Jedna svislá linie.', text: 'Rovný nerezový sloup na kotevní patce, vysoký 2 300 mm.' },
    { layout: 'split', tone: 'dusk', image: LINEA_STUDIO, ratio: '3/4', origin: '50% 12%', from: 1.5, to: 2.6, alt: 'Detail trysek v horní části sloupu LINEA', caption: 'Studiový snímek · počet trysek se řídí provedením', kicker: 'Detail', title: 'Trysky v horní části.', text: 'Mlha vychází z trysek pod vrcholem sloupu. Jejich počet se liší podle provedení, v tabulce variant jsou tři nebo čtyři.' },
    { layout: 'split', tone: 'day', ...R02('bendy-linea-zahrada'), desktopVideo:GARDEN_WIDE.video, desktopImage:GARDEN_WIDE.poster, ratio: '16/9', mobileRatio:'9/16', origin: '50% 50%', from: 1.03, to: 1, alt: 'BENDY a LINEA vedle sebe v rodinné zahradě', caption: 'Skutečný záběr · BENDY a LINEA', kicker: 'Provedení', title: 'Kulatá trubka, nebo jekl.', text: 'LINEA TR je z kulaté trubky o průměru 50, 60 nebo 76 mm. LINEA JA 70 má čtvercový profil 70 × 70 mm.', cta: 'Vybrat provedení', link: { to: '/produkt/Linea-ce', label: 'Zakřivený sloup LINEA CE' } },
  ],
  teepee: [
    { layout: 'full', mobileContain: true, video: 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/a13f227d0e858d62939e465de4c920c8_teepee-nmnm-side.mp4', image: M + '8166931455be092d9c176d38dcfc3884_teepee-nmnm-side.webp', desktopVideo:TEEPEE_WIDE.video, desktopImage:TEEPEE_WIDE.poster, mobileImage:TEEPEE_PORTRAIT, origin: '50% 50%', from: 1, to: 1.1, alt: 'TEEPEE na náměstí v Novém Městě na Moravě', caption: TEEPEE_REAL },
    { layout: 'split', tone: 'dusk', image: '/media/editorial/teepee-park-soumrak-r387.webp', ratio: '16/9', origin: '50% 50%', from: 1, to: 1.03, alt: 'Návrhová scéna TEEPEE v parku za soumraku', caption: 'Návrh umístění · večerní park', kicker: 'Místo', title: 'Samostatný prvek v prostoru.', text: 'Trojnožka může přirozeně navázat na pěší trasu nebo posezení. Umístění a způsob kotvení upřesníme podle konkrétního prostoru.' },
    { layout: 'split', tone: 'steel', image: F + '2380bf69c_3e4e2e103_img_5136.webp', ratio: '3/4', origin: '50% 55%', from: 1, to: 1.25, alt: 'Mlžítko TEEPEE na náměstí, pohled zepředu na tři nohy', caption: TEEPEE_REAL, kicker: 'Tvar', title: 'Přesně tři nohy.', text: 'Trojnožka z nerezových trubek. Výška 2 400 mm, šířka 1 600 mm.' },
    { layout: 'split', tone: 'dusk', image: F + '800a5bbca_ea3cfc2a1_img_5131.webp', ratio: '3/4', origin: '50% 30%', from: 1, to: 1.3, alt: 'Mlžítko TEEPEE z bočního podhledu', caption: TEEPEE_REAL, kicker: 'Boční pohled', title: 'Tři ramena do prostoru.', text: 'Trubky se nad hlavou rozbíhají do tří ramen.' },
    { layout: 'split', tone: 'day', image: F + '370f1cdf6_0474189f1_img_5144.webp', ratio: '3/4', origin: '50% 55%', from: 1.2, to: 1, alt: 'Mlžítko TEEPEE na náměstí před kašnou', caption: TEEPEE_REAL, kicker: 'Provedení', title: 'Dvě velikosti trubky.', text: 'TEEPEE 50: trubka 50 mm a 6 trysek. TEEPEE 60: trubka 60 mm a 10 trysek.', cta: 'Vybrat provedení', link: { to: '/reference/teepee-nove-mesto-na-morave', label: 'Realizace v Novém Městě na Moravě' } },
  ],
};