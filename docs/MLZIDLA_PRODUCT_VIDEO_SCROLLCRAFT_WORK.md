# MLŽIDLA V3 — produktové video / Scrollcraft (návrh pro Work)
Stav: koncept 29.11.2026; NEPUBLIKOVAT. Main bez změn. Navazuje na skills/mlzidla-scrollcraft-astra a skills/mlzidla-figma-motion-design a docs/MLZIDLA_VERIFIED_PRODUCT_BRAND_WORKFLOW.md.

## Storyboard a návrhy textů
| Produkt | Kapitola | Nadpis | Médium |
|---|---|---|---|
| BENDY 60 | 1 | Osvěžení v pohybu | celek v provozu |
| BENDY 60 | 2 | Jemná mlha v zeleni | detail skutečné mlhy |
| BENDY 60 | 3 | Tvar, který patří do prostoru | reálná instalace |
| GATE | 1 | Vstupte do jemné mlhy | skutečná brána |
| GATE | 2 | Osvěžení na cestě | průchod / provoz |
| MRAK | 1 | Oblak pro letní dny | skutečný MRAK |
| MRAK | 2 | Osvěžení tam, kde trávíme čas | ověřená realizace |
| AURA | 1 | Mlha v lehkém kruhu | ověřená geometrie |
| AURA | 2 | Prostor pro osvěžení | širší záběr |

Každá kapitola má vlastní střídající se texty, maximálně 3–4 kroky na sticky scénu. BENDY může mít tři oddělené video sekce; ostatní dle dostupnosti schválených záběrů. Pod nimi ponechat technické informace, varianty, montáž, galerii, CTA Navrhnout řešení. Produktový grid zůstává studiový. Neměnit ceny, parametry, canonical, H1 ani stávající formulář. Popisky hero zarovnat do bloku s rozumnou šířkou; na úzkém displeji nepřipustit velké mezery.

## Implementace
- Ověřit aktivní renderer /produkt/:slug, PdHero, ProductHero, productDetailConfig, curatedProductMedia, productMediaGuard a MASTER registry. Připojit připravený PdVideoStory pouze ke správnému rendereru, za H1 a před technickou částí, ne zdvojovat hero.
- Média výhradně ze schválené Admin → Média, dvojice produkt/varianta a MASTER. Návrhy videí nejsou již schválené. Záznamy realizací, přesnou školku a souhlasy osob včetně dětí ověřit před zveřejněním. Žádné surové nahrávky do veřejného GitHubu.
- Schéma scény: id, title, text, src, poster, approved; serverový adapter předá jen média ověřená pro konkrétní slug a variantu. Žádné univerzální náhradní video. Chybí-li schválené medium, vynechat scénu. Texty jako HTML, ne vypálené do video.
- Progresivní poster, H.264 MP4, muted/playsInline, bez zvuku, ořez bez ztráty geometrie, lazy načtení, pause mimo viewport, omezení dat. Mobil bez dlouhého pinu, přirozený scroll, žádný scroll hijack. Existující globální GSAP/Lenis neměnit.
- Work: připravit 6–12 s smyčky podle záběrů, webové kopie zmenšit (cílově 720p mobil, 1080p desktop pokud přínos), samostatný poster. Ověřit rotaci zdrojů; většina je na výšku. Na desktopu použít vertikální video vedle textu místo násilného ořezu.
- Kontrola: 320/375/430 px, desktop, klávesnice, reduced motion, data saver, offline fallback, pauza, kontrast, správné varianty, navigace a CTA, jeden H1, nezměněný katalog. npm run build, lint a relevantní kontroly; preview a schválení, teprve potom merge/publikace přes ověřený Base44 dashboard (app ID dle projektové dokumentace). Žádné deploy nyní.
- Stav: součást je izolovaný prototyp, nezapojený do veřejných tras; build a ověření integrace zůstávají pro Work. Není připravený k produkčnímu nasazení bez těchto kroků.

## Doplnění druhé série médií (29.11.)
Předběžná vizuální kontrola tří snímků z každého nového klipu: celkem 18 nahrávek v obou sériích. Zdroje zůstávají mimo veřejný GitHub.
- LINEA: samostatná zahradní sekce; návrh nadpisů „Čistá linie v zeleni“ → „Jemné osvěžení zahrady“. Dodaný klip má již vložený nadpis; pro nové HTML titulky preferovat čistý originál.
- ZOO Praha: čtyři související záběry skutečného prostoru a mlžení, kandidát na samostatnou referenci a produktový detail až po potvrzení MASTER varianty. Střídat celek a interakci návštěvníků, ne čtyři podobné sekce. Návrhy „Osvěžení na cestě za zážitky“ a „Mlha mezi stromy“. Prověřit souhlas s publikací identifikovatelných osob.
- Klip se siluetou květinového tvaru při západu slunce: výrazný kandidát na filmové hero nebo detail mlžné sochy; přesný produkt nepotvrzen, nezaměňovat s MRAK/AURA. Návrh „Mlha jako součást krajiny“.
- Dva širokoúhlé pohledy na veřejný prostor (náměstí, osázený pobytový prostor): kandidáti na atmosférické sekce Použití / městské prostory, ne na důkaz konkrétní instalace. Ověřit původ, zda jde o vizualizaci, a práva; označit jako vizualizaci, pokud se potvrdí.
- Zachovat rozlišení mezi skutečnou realizací, vizualizací a výrobkem. Před napojením všech médií ověřit přesný slug, variantu, práva a původ. Žádný merge ani nasazení do obnovení práce ve Worku.

## Upřesnění majitele – varianty MRAK
Majitel upřesnil, že první tři videa v jeho poslední sérii zobrazují MRAK 1414; v dalších je MRAK 2424 i MRAK 1413. Jde o potvrzení výskytu variant, nikoli jednoznačné mapování souborů (pořadí příloh se může lišit). Při importu identifikovat konkrétní klip a časový úsek podle MASTER; pokud jsou varianty v jednom klipu, oddělit jejich úseky nebo použít klip jako společnou referenci bez záměny produktů. Každé variantě připravit samostatný storyboard a připojit správnou realizaci. MRAK 2424 potvrzen majitelem jako přítomný v Zoo Praha. Bez změny produkce.

## Work — finální implementační a akceptační plán
Stav schválení: příprava ano, produkční nasazení odloženo do obnovení kreditů a samostatného potvrzení.
### Kapitoly a textové stavy
- BENDY 60: „Osvěžení v pohybu“ → „Jemná mlha v zeleni“ → „Nerezový tvar v reálném prostoru“. Tři odlišné scény: celek, detail, realizace Bystřice po ověření.
- GATE: „Vstupte do jemné mlhy“ → „Osvěžení na cestě“. Celek brány a skutečný provoz.
- MRAK 1414: „Oblak v zahradě“ → „Jemné osvěžení mezi rostlinami“. Použít potvrzené první tři klipy série až po identifikaci souborů.
- MRAK 1413: „Mlha v lidském měřítku“ → „Osvěžení pro společný prostor“. V záběrech Zoo před velkým MRAK 2424 dle majitele; řez oddělit od větší varianty.
- MRAK 2424: „Mlžný oblak nad prostorem“ → „Osvěžení na cestě za zážitky“. Zoo Praha; samostatná realizace i produktová kapitola.
- LINEA: „Čistá linie v zeleni“ → „Jemná mlha v zahradě“.
- AURA: „Mlha v lehkém kruhu“ → „Příjemnější chvíle venku“. Pouze po potvrzení konkrétního zdroje.
### Implementační pořadí
1. Checkout pracovní větve, zkontrolovat diff s aktuálním main; ověřit aktivní Base44 app ID, doménu a synchronizaci; neprovádět deploy.
2. Inventář příloh s SHA-256 (deduplikace), časové intervaly, orientace, původ, práva, produkt slug/variant, reference ID a schvalovatel. Původní videa ponechat beze změn, odvozené kopie nahrát do schváleného privátního mediálního workflow.
3. Vyrobit krátké smyčky a postery, ověřit ostrost, kompresi, zvuk vypnutý, žádný nepřiměřený ořez nebo deformace; 9:16 vedle textu, široké klipy přes celou šířku. Případný text ve zdroji řešit čistým originálem.
4. Doplnit existující prototyp PdVideoStory o datově řízené kapitoly, střídání nadpisů při scrollu přes GSAP ScrollTrigger nebo existující motion systém (neduplikovat globální scroll engine), přirozené sticky 3–4 kroky, cleanup na změně trasy, zkrácené mobilní sekvence. Bez ověřeného média zobrazit původní produktový detail. Obsah v HTML; jediný H1.
5. Napojit admin média a realizace podle skutečné databáze, nikoli podle domnělé entity. Zachovat stávající varianty a katalogové karty, CTA, SEO, poptávkový formulář. Při absenci přístupu neoznačovat synchronizaci jako hotovou.
6. Testy: npm run build, lint, framework:check dle package.json; ověřit 320/375/430 a 1440 px, dotyk, klávesnici, reduced motion, data saver, pauzu, návrat ze stránky, pomalé připojení, poster při chybě videa, čitelnost textů a jeden H1. Porovnat LCP/CLS a přenos média proti stávajícímu detailu. Zkontrolovat produktové varianty a odkazy na reference, CTA a poptávky.
7. Preview a lidská kontrola jednotlivých produktů, práv k médiím a MASTER; otevřený draft PR přepracovat na ready až po úspěšné kontrole. Merge a publikace až po výslovném potvrzení. Po publikaci ověřit skutečné URL na mlzidla.cz, zachovat předchozí checkpoint pro rollback.
### Co je nyní hotovo / co zbývá
Hotovo: návrh storyboardů a textů, izolovaný React prototyp, vývojová větev, draft PR #151. Zbývá: přesné mapování klipů, export webových videí, napojení adminu, implementace scrollového střídání, build, preview a schválení. Produkce beze změn.

### Mlžný efekt (doplnění zadání)
Při vstupu do kapitoly jemná průsvitná mlžná maska odhalí další video nebo nadpis: opacity a blur-to-focus, cca 600–900 ms. Při scrollu lze použít jemný parallax a prolínání bílé/mist vrstvy na okrajích; skutečné mlžení zůstává ve videu, nepřidávat falešné trysky ani měnit geometrii. Dekorativní vrstva nesmí zhoršit kontrast, CTA ani čitelnost, nesmí blokovat pointer; preferovat CSS gradient a transform/opacity, bez WebGL. Reduced motion: statický přechod; mobil snížit intenzitu. Použít střídmě mezi kapitolami, nikoli trvale přes produkt. Bez nasazení.
