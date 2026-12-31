# MLŽIDLA – Workspace R02 / veřejný HOME R07
Interní pravidla a přejímací brána, 31.12.2026. Aplikace MLŽIDLA Base44. Toto není aktivní konektor, schválení ani potvrzení automatizace.

## Kanonické zdroje a rozsah
Používej aktuální autorizovaný Workspace registr **Standard spolupráce R02**, listy Předávací fronta a Audit zápisů, a interní dokument **MERLIN × MUSE | Standard předávání a Karta rozhodnutí R01**. Pro HOME a produktová média navazuje interní protokol **MLŽIDLA · společný mediální workflow**, část R07, Media INDEX a schválený produktový MASTER. Identifikátory a interní odkazy musí zůstat v oprávněném Workspace; nejsou součástí frontend balíčku. Odkaz sám není přístup ani ACK. Obchodní Google zdroje ověřit jako meduna@holmtec.cz, bez automatického přidělování dalších práv nebo nového OAuth.

## Kanonické zápisy a lidské rozhodnutí
- Jeden případ: značka | BT/projekt | revize | typ, stabilní původní messageId/threadId nebo asset ID, ověřený vlastník a audit.
- MERLIN/Radek jediný pověřený koordinátor autoritativního 0_BT/CN_BT/SENT a kanonických složek. Rezervace a atomický zápis teprve po doloženém testu souběhu/replay, následném readbacku. HEKR/ATLAS připravuje kompletní balíček; specialisté zpracují pouze přidělenou revizi. Chybějící údaje doplnit k existujícímu BT bez přepsání schválených originálů. Námět není poptávka ani nový BT.
- Stav: NOVÉ → PŘEVZATO (identita, čas, revize) → ROZPRACOVÁNO → QA (důkaz) → PŘIPRAVENO/BLOKACE → KE SCHVÁLENÍ JAKUBOVI → SCHVÁLENO K PŘEDÁNÍ → PŘEVZATO MERLINEM → KE SCHVÁLENÍ RM → ODESLÁNO/NASAZENO po doložení akce. ACK vyžaduje skutečné převzetí; žádné domýšlené synchronizace.
- Jakub schvaluje konkrétní předání (příjemce, zpráva, revize). Radek/MERLIN řídí poslední obchodní kontrolu. Externí Send, produkční publish a placená generace jsou samostatná rozhodnutí. Změna ceny/přílohy ruší schválení dotčené revize. Bez souhlasu koncept, návrh nebo HOLD.
- Veřejný webový intake zapisuje pouze předem ověřený rozsah formuláře přes existující kontrakt a idempotentní klíč; nepřiděluje BT, neposílá nabídku, nemění autoritativní CRM. Testy pouze mock/syntetické bez skutečného submitu. Existující výslovně opt-in transakční potvrzení přijetí je oddělené od obchodního emailu, vyžaduje ověřený stav a schválený provozní kontrakt; neaktivovat další odesílání ani automatizaci bez schválení.

## Veřejná a interní data
- Do klientských JS/HTML/CSS, JSON manifestů, public, dist, uploadů, service worker cache, sociálních náhledů, ani veřejného MCP nepatří privátní Drive/Docs/Sheets URL/ID, zákaznické dokumenty, BT, interní kalkulace, token, API key nebo service-role privilege. Auth UI/noindex nejsou ochrana veřejně stažitelné JS.
- Interní dokument zpřístupnit jen ověřenému subjektu přes schválený opákní server-side lookup a autorizaci, nebo bezpečný HOLD („otevřete dle svého oprávnění v interním Workspace“). Nezakládat nové OAuth, secrets, veřejné složky ani nepovolovat link sharing.
- Před uvolněním skenovat skutečný dist na soukromé URL/ID, nikoli jen src; klasifikovat schválené veřejné materiály odděleně, prověřit readback a ACL bez otevírání nepotřebného obsahu. Zjištění je evidence a důvod k nápravě, ne automatické tvrzení úniku obsahu.

## HOME / motion / produkt
- R07: tmavý petrol filmový prostor a čisté světlé plochy, střídmé textury, 9 řad, stabilní nav/focus/menu přes hero, jedna hlavní CTA, plynulý přechod Tvar → Princip → Místo. Přirozený reverzibilní scroll bez hijacku a bez druhého controlleru; reduced-motion a statický poster. Canva pouze grafika, Flow produkce médií, React/Vite/GSAP/R3F jen účelné ověřené implementace.
- Zdroj: exact produktový slug + varianta + revize + originál + checksum + potvrzená práva. Katalogová fotografie, realizace, vizualizace či koncepce musí být odlišeny. Chybějící přesný model/tryška/počet → HOLD, bez vymyšlených technických tvrzení. Fotorekonstruovaný model není výrobní CAD. Saténový broušený nerez, logo 2026, slunné letní prostředí; žádná šachta.
- 2K hero minimálně skutečný nativní 2560×1440; neupscale a ne FHD mezinasazení. Mobil vlastní čitelný výřez/kompozice; WebM/MP4 deriváty a poster. Realizace pro města/obce, školky, sportoviště jako ověřená fotografie nebo jednoznačně označená návrhová architektonická vizualizace; ne garance bezpečnosti nebo účinnosti.
- QA: 320/390/1440, obousměrný scroll, menu/klávesnice/focus, real/product labels, loading/error/poster fallback, skutečný FPS/velikost/paměť, produktové identity a formát, žádný POST poptávky. Media INDEX jediná aktuální revize, starší archiv/superseded; agent musí ACK. Žádné cizí assety šablon ani placené modely bez schválených nákladů.

## Release gate
Pracuj v nové soukromé větvi, změny selektivní, hlavní revizi před merge zkontrolovat proti aktuálnímu HEAD, checkpoint a prokazatelné testy. Main není live publish. Nepublikovat bez samostatného souhlasu k přesnému checkpointu a ověřené platformě. Respektovat billing HOLD; nehradit, nezvyšovat tarif, neobcházet lock. Před produkčním uvolněním ověřit skutečné výsledky, ne zástupná metadata.
