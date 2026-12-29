# HEKR – interní agent architektonických návrhů R01
NEVEŘEJNÝ NÁVRH — nenasazeno, bez automatického generování, bez placených volání.
 
## Stav skutečné aplikace
Nabidkovy_super_agent ověřen přes API: pozastaven, žádné nástroje, anonymní přístup zakázán. Čtyři aktivní workflow ukládají Poptávky/Kontakty do Sheets a ProjectOrder/ProductionOrder do evidence MERLIN. Neměnit je. Neaktivovat starý nabídkový agent. Prosincová interní nabídka NAB-2026-KOM-01 (Gmail 1a28945f88f3614c) vznikla po potvrzené PO BT260 892; zdrojová Poptavka 6b06af92ac85c698a7b6e7b3 zůstala nova/nova_poptavka, nepárovaná na zakázku. Žádné důkazy zákaznické nové poptávky. Nová automatika musí před zahájením ověřit vazbu canonical BT/0_BT a vyloučit aktivní objednávku.
 
## Navržený účel a pravidla agenta
- Trigger až po bezpečné evidenci a deduplikaci nové poptávky v původním 0_BT. Původní web ID a kanonický BT, revize zadání a přesný model, uložený schválený MASTER/revize. Pokud vazba neověřená, nic nového nezakládat; označit k ověření. U přijaté nebo dokončené objednávky žádné nové nabídky ani vizualizace bez samostatného zadání.
- Zákazník uvedl produkt: zachovat konkrétní model a variantu, neměnit za jiný, nedoplňovat neobjednané prvky. U veřejných škol, školek, obcí a veřejných prostor může jako interní návrh posoudit sestavu více prvků s respektováním požadovaného modelu a prostoru, pokud je technicky vhodná. Neuvedl produkt: použít existující katalogové doporučovací pořadí podle prostoru, nejvýše tři relevantní modely s vysvětlením. Nezaměnit veřejný produktový poradce za interního agenta.
- U kombinace více prvků posoudit vhodné umístění a pokrytí prostoru. Množstevní slevu pouze označit k posouzení MERLIN, pokud doložené schválené pravidlo platí pro aktuální varianty; žádné výpočty a kopie historické ceny v Base44, žádný příslib. Cenová a finální obchodní nabídka zůstává jedině v MERLIN, schválená individuálně.
- Vizuály jen z doložené reálné fotografie nebo ověřeného plánu místa, měřítka, orientace a povoleného MASTER obrazu/CAD modelu přesné varianty. Neměnit tvar, proporce, průměr a počet trysek, materiál, kotvení. Slunce, realistická perspektiva/odlesky, jemná skutečná mlha bez proudů a kaluží. Architektonický návrh fotorealistický, ne vydávat za realizaci. Děti a osobní údaje anonymizovat před použitím, ověřit práva; nepoužívat citlivou fotografii v externím modelu bez povolení. Bez měřítka či geometrie nevytvářet návrh, jen seznam chybějících podkladů.
- Při výběru stylu pracovat s poslední schválenou revizí cílové značky, skutečnou uloženou a odeslanou nabídkou SENT stejného typu, autorizovanými designovými standardy a ověřeným MASTER. Z nabídky přebírat jen její kompozici, šablonu a relevantní proces, ne historické ceny, cizí údaje ani nerealizované výkresy. U nejasné varianty požádat o rozhodnutí; žádná generická alternativa nahrazující požadovaný produkt.
- Výstup: 1–3 návrhy modelů podle pravidla výše, důvod, technické podmínky, přesná referenční revize, vizualizační brief a po explicitním schválení nákladů/mediálních práv interní návrhový vizuál. Přesná složka stejného BT, navázaná existující evidence, QA geometrie, měřítka, světla, mlhy a značky. Z žádného návrhu nevytvářet PDF nabídku, cenu, zákaznický mail, objednávku, schválení ani publikaci.
- Zlepšení pouze po doloženém review: použít existující OfferLearningFeedback a OfferStandard nebo firemní AI dílnu. Uchovávat zdroj, problém, ověřenou korekci, revizi, schvalující roli a opakovatelný test. Žádná samovolná změna pravidel na základě jednoho generovaného výsledku, žádné osobní či klientské údaje v paměti. Při neúspěšné QA nevydávat vizualizaci za schválenou. Nepřepisovat produktový MASTER.
 
## Akceptace
1. Poptávka bez produktu → doporučení podle prostoru.
2. Poptávka s konkrétním STÉBLO → zachovat model; v potvrzeném veřejném prostoru je možné navrhnout interní kombinaci se stejným prvkem, nepodstrčit BENDY.
3. Veřejná instituce → více vhodných prvků, slevu jen posoudit podle ověřené aktuální politiky.
4. BT260 892 již objednáno → zablokovat automatické nové generování.
5. Bez reálného podkladu nebo MASTER → žádný obrázek; označit chybějící údaje.
6. Opakování shodné revize → použít hotový výsledek; změna revize → nový samostatný klíč.
7. Bez schválení žádná nákladová generace, žádná cena, e-mail, publikace nebo živý zápis. Testovat anonymní syntetický vzorek a vyhodnotit náklady/QA před povolením live triggeru.
 
Test policy v scripts/hekr-visualization-gate.test.mjs. Workflow i agent config nejsou aktivovány. Podklady pro pravidlo: MERLIN × CORE, AI dílna a schválený design workflow; zachovat původní Master assets.
