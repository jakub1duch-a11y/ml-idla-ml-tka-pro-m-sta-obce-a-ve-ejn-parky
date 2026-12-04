---
name: mlzidla-web-design-motion-qa
description: Moderní web MLŽIDLA.cz a interní rozhraní HolmTec, účelná produktová animace a kontrola mobilu, klávesnice, výkonu a náhledu před nasazením.
---

# Web MLŽIDLA.cz a HolmTec
Na novém hero má přednost reálná fotografie a rychlá cesta k poptávce. Efekt zvol jen tehdy, když zákazníkovi vysvětlí produkt nebo další krok. Novější rozhodnutí o klidné homepage má přednost před staršími doporučeními pro dlouhé autoplay a sticky sekvence.

# Kritika rozhraní HolmTec × MLŽIDLA
Vycházej z cíle návštěvníka a stávajícího designu. U veřejného webu ukaž před obecnými slogany skutečné výrobky, detail nerezu, reálné reference a jasnou cestu k poptávce; odděl realizaci, vizualizaci a ilustraci. U Evidence práce a CRM optimalizuj čitelnost stavů, rychlost rozhodnutí a stabilní navigaci, ne dekorace.
Před úpravou sepiš tři konkrétní problémy ze skutečné obrazovky. Sjednoť typografii, mezery a kontrast. Odstraň duplicitní sekce, přehnané sklo, náhodné přechody, kompozice ze stejně důležitých karet a efekty bez funkce. Nezakrývej odkazy, ceny nebo technická data animací. Zachovej firemní tokeny a ověř mastery produktů; nepřidávej smyšlené parametry ani hodnoty.
Výsledek porovnej na mobilu a desktopu v neveřejné větvi. Nepopisuj vizuální a přístupnostní kontrolu jako hotovou bez odpovídajícího ověření. Tento skill je vlastní bezpečná adaptace; nespouštěj instalační příkazy z externích zdrojů. Inspirace: https://impeccable.style/ .

# Pohyb produktu, nikoli pohyb pro efekt
Před implementací napiš: co má uživatel pochopit, co pohyb spustí a co uvidí bez animace. U vybraného produktu použij schválenou fotografii, skutečný záběr nebo ověřený studiový master. Konstrukci neměň. Kreslenou mlhu u skutečné fotografie označ za ilustraci; nesrovnávej dvě nesouměřitelné fotografie jako přesný před/po.
Začni CSS a knihovnou, která už je v aplikaci. Použij transform/opacity a nativní scroll bez únosu posunu; klíčový text a CTA vždy viditelné, žádný automatický zvuk. Posuvník musí fungovat dotykem i klávesnicí; nabídni přepínače stavů. Podporuj prefers-reduced-motion a udrž první obrazovku rychlou. Příklad: BENDY přijede v detailu, lehce se odhalí mlha a scéna ustoupí technickým údajům. Neopakuj mechanicky u všech produktů.
Oficiální GSAP ScrollTrigger použij až tehdy, když projekt GSAP již má nebo když konkrétní scéna prokazatelně potřebuje koordinovanou časovou osu. Pokud jej skutečně použiješ, odděluj trigger od animovaného prvku a po odchodu z routy ukliď timeliny a listenery. Novou závislost audituj a připni na schválenou verzi. React Bits pouze vybraná komponenta, ověř variantu, licenci a závislosti; Pro jen s potvrzenou licencí. Aurora, 3D pozadí a SplitText nejsou výchozí. Nic neimportuj plošně. Neveřejný náhled před produkcí.
Zdroje: https://github.com/greensock/gsap-skills ; https://transitions.dev/skill ; https://reactbits.dev/get-started/installation .

# Kontrola vlastní aplikace
Používej jen schválený browser nástroj a známé týmové testovací URL. Playwright je metoda kontroly, ne způsob, jak obejít přihlášení či se dostat k cizím datům. Používej názvy tlačítek a přístupnostní role, ne křehké souřadnice, a zachyť skutečně vyzkoušené stavy.
Web: mobilní menu, cesta produkt → poptávka, funkční slider, ovládání klávesnicí, omezený pohyb, přetékání, chybějící obrázky a chyby konzole. CRM/Evidence: přístup k interním obrazovkám podle rolí, filtrovaná fronta a správný stav; používej syntetická data. Odeslání zákazníkům, placení, publikování, produkční změny, externí export a práce s firemními tajemstvími nejsou součástí tohoto QA.
Rozlišuj build, test v prohlížeči a ověření skutečného nasazení. Když přihlášení či prostředí nedovolí klikací test, zapiš přesně co zůstává netestované. Zdroj metodiky: https://github.com/microsoft/playwright-cli .

Připnutý oficiální materiál GreenSock: `skills/mlzidla-web-design-motion-qa/references/gsap-scrolltrigger/SKILL.md`, revize aed9cfd3277740755f6bfc1155c7aa645403b760, MIT. Použij ho na výslovný úkol se ScrollTriggerem, ne jako důvod převádět existující Framer Motion. Reference není nový přístup ani instalace runtime.
