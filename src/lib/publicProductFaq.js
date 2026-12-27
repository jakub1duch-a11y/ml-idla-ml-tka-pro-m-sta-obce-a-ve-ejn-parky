// Shared public product FAQs for visible copy and structured data.
const water = 'Jedna tryska M2 má orientační průtok 6,4–17,7 l/h podle tlaku. Průtok vynásobte počtem aktivních trysek. Při intervalovém provozu počítejte jen dobu, kdy mlžítko skutečně mlží.';
const wet = 'Dlažba může zvlhnout, zejména při vyšší vlhkosti nebo dlouhém mlžení. Kratší intervaly, správný směr trysek a volitelné řízení podle slunečního svitu pomáhají omezit množství vody na povrchu.';
export const SUNLIGHT_MIST_FAQ = {
  question: 'Pomůže čidlo slunečního svitu omezit zvlhčení povrchu?',
  answer: 'Ano. U SMART SUPLA lze podle technického návrhu doplnit čidlo slunečního svitu, které při poklesu intenzity světla může automaticky přerušit mlžení. Z naší zkušenosti se za teplého slunečného počasí při vhodném intervalovém režimu jemné kapky převážně odpaří a případné drobné zvlhčení po vypnutí rychle vysychá. Tím lze snížit riziko vzniku louží. Úplně suchý povrch nelze zaručit za všech podmínek; nastavení závisí na teplotě, vlhkosti, větru a místě.'
};
const lead = 'Vyrábíme na zakázku v Trutnově. Termín dodání uvedeme v nabídce podle varianty a aktuální výrobní kapacity.';
const steel = ['mlzitko-kruh','mlzitko-kapr','mlzitko-bendy'];
export function getPublicProductMaterial(product) {
  // The KRUH calculation lists 1.4301 for one working proposal, not for the full range.
  return steel.includes(String(product?.slug).toLowerCase()) ? 'Nerezová ocel pro venkovní použití' : product?.material || '';
}
const defaults = [
  { question: 'Co stačí poslat pro návrh?', answer: 'Stačí stručný popis, co chcete osvěžit. Pokud máte fotografii místa, přiložte ji k poptávce. Rozměry ani technický výkres na první poptávku nepotřebujete.' },
  { question: 'Lze mlžení ovládat automaticky?', answer: 'Ano. Časovač může střídat mlžení a pauzu. Chytré řízení nabízíme jako volitelný doplněk.' },
  { question: 'Jak vybrat vhodné provedení?', answer: 'Napište, zda má mlžítko osvěžit například průchod nebo místo k posezení. Podle toho doporučíme vhodný model a umístění.' },
];
export function getPublicProductFaq(product) {
  const slug = String(product?.slug).toLowerCase();
  const raw = Array.isArray(product?.faq_items) ? product.faq_items : [];
  const items = raw.flatMap((item) => {
    if (!item?.question?.trim() || !item?.answer?.trim()) return [];
    let q = item.question.trim(), a = item.answer.trim();
    if (/zůstává po mlžení mokrá dlažba/i.test(q)) return [{question:'Může po mlžení zvlhnout dlažba?',answer:wet}];
    if (/jak dlouho trvá výroba/i.test(q)) a = lead;
    if (/materiál/i.test(q) && steel.includes(slug)) a = 'Konstrukci vyrábíme z nerezové oceli pro venkovní použití.';
    if (/spotřeb/i.test(q) && ['mlzitko-kruh','linea-ce-gate','mlzna-brana-steblo','mlzitko-volavka'].includes(slug)) { q = 'Na čem závisí spotřeba vody?'; a = water; }
    if (slug === 'mlzitko-volavka' && /jaké jsou varianty/i.test(q)) a = 'Gracilis je menší varianta pro zahrady a klidové zóny. Vyšší Gigantea je výraznější prvek do otevřených parků a veřejných prostor.';
    if (slug === 'mlzna-brana-gate' && /jaké varianty/i.test(q)) a = 'V přehledu najdete pět katalogových provedení a referenční náhled GATE V s lomeným středem.';
    if (slug === 'mlzna-brana-gate' && /jak vybrat/i.test(q)) a = 'Porovnejte tvar a rozměry u variant. Pokud váháte, pošlete fotku místa nebo krátký popis. Rozměry prostoru nemusíte při poptávce zadávat.';
    if (slug === 'mlzna-brana-gate' && /jak zjistím cenu/i.test(q)) a = 'U vybrané brány klikněte na „Poptat cenu varianty“. Název provedení se přenese do poptávky.';
    if (slug === 'mlzitko-2-stebla' && /materiál/i.test(q)) a = 'Oba prvky STÉBLO jsou z nerezové oceli AISI 316L.';
    if (slug === 'linea-avenue' && /rozázonovat/i.test(q)) { q = 'Lze jednotlivé úseky aleje spínat samostatně?'; a = 'Ano. Ovládání lze rozdělit do provozních zón, které se spínají podle potřeby.'; }
    if (/jaká je cena/i.test(q)) a = 'Cenu uvedeme v nezávazné nabídce podle varianty, počtu kusů a případného příslušenství.';
    if (/k (?:technickému )?ověření|ověřuje se|ověřuje s technickým týmem/i.test(a)) return [];
    return [{question:q,answer:a.replace('rozkvetlho','rozkvetlého').replace('mlžiste','mlhoviště')}];
  });
  if (items.length < 3) for (const x of defaults) if (!items.some(y => y.question === x.question)) items.push(x);
  if (!items.some(x => x.question === SUNLIGHT_MIST_FAQ.question)) items.push(SUNLIGHT_MIST_FAQ);
  return items;
}
