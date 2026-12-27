// Obrazový průvodce R35: v každé kapitole konkrétní existující záběr nebo snímek s uvedeným původem.
const IMG = 'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const VID = 'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/';
const r02 = (name) => ({ video: `/media/reference-videos/r02/${name}.mp4`, poster: `/media/reference-stills/r02/${name}.webp` });

export const GUIDE_HERO = { ...r02('zoo-detail'), alt: 'Detail nerezového mlžítka v Zoo Praha', caption: 'Skutečný záběr · Zoo Praha' };

export const GUIDE_CHAPTERS = [
  {
    id: 'tvar', label: 'Tvar', title: 'Tvar podle místa.',
    text: 'Oblouk BENDY doprovází cestu a náměstí. Trojnožka TEEPEE tvoří výrazný bod uprostřed plochy. Tvary porovnejte na skutečných záběrech, rozměry najdete u každého produktu.',
    media: [
      { ...r02('jicin-namesti'), alt: 'Mlžítko BENDY na náměstí v Jičíně', caption: 'Skutečný záběr · BENDY, Jičín' },
      { video: VID + 'a13f227d0e858d62939e465de4c920c8_teepee-nmnm-side.mp4', poster: IMG + '8166931455be092d9c176d38dcfc3884_teepee-nmnm-side.webp', alt: 'Mlžítko TEEPEE v Novém Městě na Moravě', caption: 'Skutečný záběr · TEEPEE' },
    ],
    links: [{ to: '/produkt/mlzitko-bendy', label: 'BENDY' }, { to: '/produkt/teepee', label: 'TEEPEE' }, { to: '/katalog-mlzitek', label: 'Celý katalog' }],
  },
  {
    id: 'mlha', label: 'Mlha', title: 'Jak vzniká mlha.',
    text: 'Voda z vodovodního řadu vede k tryskám a nízký tlak ji rozptýlí do jemné mlhy. Kam se mlha ponese, určuje vítr a okolí.',
    media: [{ ...r02('siskova-detail'), alt: 'Detail vodní mlhy z mlžítka MRAK na zahradě MŠ Šiškova', caption: 'Skutečný záběr · MRAK, MŠ Šiškova' }],
    links: [{ to: '/mlha-ve-vetru', label: 'Mlha ve větru' }, { to: '/jak-to-funguje', label: 'Technologie' }],
  },
  {
    id: 'kotveni', label: 'Kotvení', title: 'Kotvení a přívod vody.',
    text: 'Způsob kotvení se volí podle povrchu a podloží, například zemní vrut nebo patka. Přívod vody vede skrytě. Tento přehled není montážní návod.',
    media: [
      { poster: '/media/reference-stills/r02/nemojov-zemni-vrut.webp', alt: 'Zemní vrut pro kotvení mlžítka v Nemojově', caption: 'Skutečný záběr · zemní vrut, Nemojov' },
      { poster: '/media/optimized/6fed4704e_06_Detail_skryte_patky_a_privodu_vody.webp', alt: 'Návrhový detail skryté patky a přívodu vody', caption: 'Návrhový detail · skrytá patka' },
    ],
    links: [{ to: '/ke-stazeni', label: 'Technické podklady' }],
  },
  {
    id: 'rizeni', label: 'Řízení', title: 'Intervaly a chytré řízení.',
    text: 'Mlžení běží v intervalech. Volitelné řízení SUPLA přidá časové plány a ovládání z telefonu; rozsah funkcí závisí na zvolené sestavě. Chování v různém počasí si vyzkoušejte v simulátoru.',
    media: [{ poster: '/media/smart/smart-control-system.webp', alt: 'Názorná ukázka sestavy chytrého řízení mlžení', caption: 'Názorná ukázka řízení' }],
    links: [{ href: '/aplikace/mlha-ve-vetru.html?ukazka=ceske-leto', label: 'Simulátor: České léto' }, { to: '/smart-ovladani', label: 'Chytré ovládání' }],
  },
  {
    id: 'zima', label: 'Zima', title: 'Zazimování.',
    text: 'Před zimou se mlžítko odstaví podle návodu konkrétní sestavy. Postup krok za krokem shrnuje článek o zazimování.',
    media: [{ poster: IMG + '16f916538a3d1e816d152859dd59dc0e_nano-winter.webp', alt: 'Návrhová studie nerezového mlžítka v zimní zahradě', caption: 'Návrhová studie · zima' }],
    links: [{ to: '/blog/zazimovani-mlzitek', label: 'Článek o zazimování' }, { to: '/servis-udrzba', label: 'Servis a údržba' }],
  },
];