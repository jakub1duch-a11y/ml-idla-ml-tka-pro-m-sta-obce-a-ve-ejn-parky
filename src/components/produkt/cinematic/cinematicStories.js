// Pilot R29: filmový příběh jen pro LINEA a TEEPEE. Pouze existující snímky a údaje z katalogu;
// žádná nová geometrie. Popisky říkají, co je vizualizace, studiový snímek a skutečný záběr.
const M = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const F = 'https://base44.app/api/apps/6a3ee88c10959cd3588c4d68/files/mp/public/6a3ee88c10959cd3588c4d68/';

const LINEA_SCENE = F + '945d94db3_6af16b6a9_linea---rezidencni-mlzeni.webp';
const LINEA_STUDIO = M + '6b2343180_lineasloupovemlzitko.png';
const TEEPEE_REAL = 'Skutečný záběr · Nové Město na Moravě';

const R02 = (name) => ({ video: `/media/reference-videos/r02/${name}.mp4`, image: `/media/reference-stills/r02/${name}.webp` });

// Doporučené pokračování pod stránkou produktu.
export const CINEMATIC_RELATED = {
  'mlzitko-bendy': [
    { to: '/produkt/linea-mlzitko', label: 'Rovný sloup LINEA' },
    { to: '/mlha-ve-vetru', label: 'Mlha ve větru a simulátor' },
  ],
};

export const CINEMATIC_STORIES = {
  // R30B: BENDY stojí jen na skutečných záběrech z Jičína a Nemojova.
  'mlzitko-bendy': [
    { layout: 'full', video: '/media/reference-videos/bendy-jicin-hero.mp4', image: '/media/reference-stills/r02/jicin-namesti.webp', origin: '50% 55%', from: 1.02, to: 1.16, alt: 'Mlžítko BENDY na Valdštejnově náměstí v Jičíně', caption: 'Jičín · Valdštejnovo náměstí' },
    { layout: 'split', tone: 'steel', cut: true, image: M + 'eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp', ratio: '4/5', origin: '36% 26%', from: 1, to: 1.7, alt: 'Nerezový oblouk mlžítka BENDY 60 s tryskou, zahrada v Nemojově', caption: 'Nemojov', kicker: 'Oblouk', title: 'Jeden ohyb z nerezu.', text: 'Nerezová trubka ohnutá do jediného oblouku. BENDY 60 je vysoké 1 800 mm, BENDY 76 2 000 mm.' },
    { layout: 'split', tone: 'dusk', ...R02('nemojov-slunce'), ratio: '9/16', origin: '50% 35%', from: 1, to: 1.2, alt: 'Jemná mlha z mlžítka BENDY v plném slunci', caption: 'Nemojov', kicker: 'Mlha', title: 'Krátce a jemně.', text: 'Za teplého slunečného počasí a při krátkých intervalech se značná část mlhy odpaří ještě ve vzduchu. Při oblačnosti nebo vyšší vlhkosti může povrch mírně zvlhnout.', link: { to: '/smart-ovladani', label: 'Možnosti řízení' } },
    { layout: 'split', tone: 'day', ...R02('nemojov-vecer'), ratio: '9/16', origin: '50% 50%', from: 1.18, to: 1, alt: 'Mlžítko BENDY ve večerním protisvětle mezi keři', caption: 'Nemojov', kicker: 'Provedení', title: 'Dvě velikosti, sám i v řadě.', text: 'BENDY 60 má tři trysky, BENDY 76 pět. Prvky lze skládat do dvojic nebo alejí.', cta: 'Vybrat provedení', link: { to: '/reference/bendy-jicinske-namesti', label: 'Realizace v Jičíně' } },
  ],
  'linea-mlzitko': [
    { layout: 'split', tone: 'day', image: LINEA_SCENE, ratio: '1/1', origin: '50% 40%', from: 1, to: 1.12, alt: 'Návrhová vizualizace tří sloupů LINEA na terase', caption: 'Návrhová vizualizace · provedení dle projektu' },
    { layout: 'split', tone: 'steel', image: LINEA_STUDIO, ratio: '3/4', origin: '50% 12%', from: 1, to: 1.5, alt: 'Studiový snímek sloupu LINEA z boku', caption: 'Studiový produktový snímek', kicker: 'Tvar', title: 'Jedna svislá linie.', text: 'Rovný nerezový sloup na kotevní patce, vysoký 2 300 mm.' },
    { layout: 'split', tone: 'dusk', image: LINEA_STUDIO, ratio: '3/4', origin: '50% 12%', from: 1.5, to: 2.6, alt: 'Detail trysek v horní části sloupu LINEA', caption: 'Studiový snímek · počet trysek se řídí provedením', kicker: 'Detail', title: 'Trysky v horní části.', text: 'Mlha vychází z trysek pod vrcholem sloupu. Jejich počet se liší podle provedení, v tabulce variant jsou tři nebo čtyři.' },
    { layout: 'split', tone: 'day', image: LINEA_SCENE, ratio: '1/1', origin: '50% 60%', from: 1.15, to: 1, alt: 'Návrhová vizualizace sloupů LINEA v zahradě', caption: 'Návrhová vizualizace · provedení dle projektu', kicker: 'Provedení', title: 'Kulatá trubka, nebo jekl.', text: 'LINEA TR je z kulaté trubky o průměru 50, 60 nebo 76 mm. LINEA JA 70 má čtvercový profil 70 × 70 mm.', cta: 'Vybrat provedení', link: { to: '/produkt/Linea-ce', label: 'Zakřivený sloup LINEA CE' } },
  ],
  teepee: [
    { layout: 'full', image: '/media/optimized/f0a31cb3f_08_teepee_brno_landscape.webp', origin: '50% 45%', from: 1.02, to: 1.14, caption: 'Ilustrační záběr použití' },
    { layout: 'split', tone: 'steel', image: F + '2380bf69c_3e4e2e103_img_5136.webp', ratio: '3/4', origin: '50% 55%', from: 1, to: 1.25, alt: 'Mlžítko TEEPEE na náměstí, pohled zepředu na tři nohy', caption: TEEPEE_REAL, kicker: 'Tvar', title: 'Přesně tři nohy.', text: 'Trojnožka z nerezových trubek. Výška 2 400 mm, šířka 1 600 mm.' },
    { layout: 'split', tone: 'dusk', image: F + '800a5bbca_ea3cfc2a1_img_5131.webp', ratio: '3/4', origin: '50% 30%', from: 1, to: 1.3, alt: 'Mlžítko TEEPEE z bočního podhledu', caption: TEEPEE_REAL, kicker: 'Boční pohled', title: 'Tři ramena do prostoru.', text: 'Trubky se nad hlavou rozbíhají do tří ramen.' },
    { layout: 'split', tone: 'day', image: F + '370f1cdf6_0474189f1_img_5144.webp', ratio: '3/4', origin: '50% 55%', from: 1.2, to: 1, alt: 'Mlžítko TEEPEE na náměstí před kašnou', caption: TEEPEE_REAL, kicker: 'Provedení', title: 'Dvě velikosti trubky.', text: 'TEEPEE 50: trubka 50 mm a 6 trysek. TEEPEE 60: trubka 60 mm a 10 trysek.', cta: 'Vybrat provedení', link: { to: '/reference/teepee-nove-mesto-na-morave', label: 'Realizace v Novém Městě na Moravě' } },
  ],
};